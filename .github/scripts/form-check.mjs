// Checks the live site's forms from outside. Run by ../workflows/form-check.yml.
//
//   node form-check.mjs quick   the site answers, and says it can save and email
//   node form-check.mjs full    also fills in and sends the forms in a real browser
//
// Nothing it sends becomes an enquiry: every request asks for a practice run
// (src/lib/formPractice.js), and it stops if the site does not know those.
//
// Ends with 0 when all is well, 1 when something is wrong, and 75 when this
// machine gets no answer at all, so that another machine can try.

const SITE = process.env.SITE ?? "https://inkarp.co.in";
const MODE = process.argv[2] ?? "quick";
const PRODUCT = "/products/hei-vap-core-rotary-evaporator";
const PAGES = ["/contact-us", "/service", "/careers", "/webinars", "/quote", "/solution-finder", PRODUCT];
const PRACTICE = { "x-form-check": "outside" };
const FORM_ADDRESS = /\/api\/(forms|careers\/submit|catalogue\/request-otp|solution-finder)$/;

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const problems = [];
const wrong = (message) => {
  problems.push(message);
  console.log(`::error::${message}`);
};

async function get(path) {
  let last;
  // A deploy or restart takes a few seconds; that is not an outage.
  for (let tries = 0; tries < 3; tries += 1) {
    if (tries) await wait(15_000);
    try {
      last = await fetch(SITE + path, { signal: AbortSignal.timeout(60_000), cache: "no-store" });
      if (last.ok || last.status === 404) return last;
    } catch (error) {
      last ??= { ok: false, status: 0, reason: error.cause?.code ?? error.name };
    }
  }
  return last;
}

const NAMES = { database: "the database", email: "the mail server", settings: "a setting (password or key)" };

const health = await get("/api/form-health");
if (!health.status) {
  console.log(`This machine gets no answer from ${SITE} (${health.reason}).`);
  if (process.env.LAST_MACHINE) wrong(`${SITE} does not answer from three different machines: the website looks down.`);
  process.exit(process.env.LAST_MACHINE ? 1 : 75);
}
const state = health.ok ? await health.json() : null;
if (health.status === 404) console.log("The version now live has no form check yet, so only the pages are looked at.");
else if (!state) wrong(`The website answers with error ${health.status}: it is not working, and neither are its forms.`);
else if (!state.ok) {
  wrong(`The forms are not working properly. Failing: ${state.failing.map((name) => NAMES[name] ?? name).join(", ")}.`);
} else console.log("The database and the mail server work.");

if (state || health.status === 404) {
  await Promise.all(
    PAGES.map(async (path) => {
      const page = await get(path);
      if (page.ok) console.log(`${page.status} ${path}`);
      else wrong(`The page ${path} answers with error ${page.status || page.reason}.`);
    })
  );
}

if (MODE === "full" && state?.practice) await tryFormsInBrowser();

console.log(problems.length ? `${problems.length} problem(s).` : "All is well.");
process.exit(problems.length ? 1 : 0);

async function tryFormsInBrowser() {
  const { chromium } = await import("playwright-core");
  const browser = await chromium.launch({ channel: "chrome" });

  // Fills every field a visitor can see, whatever they are, so a field added to
  // a form later needs nothing here.
  async function fill(form) {
    // Twice: some lists (city) fill up only after another one is chosen (state).
    for (let round = 0; round < 2; round += 1) {
      for (const field of await form.locator("input, select, textarea").all()) {
        if (!(await field.isVisible()) || !(await field.isEnabled()) || !(await field.isEditable().catch(() => true))) continue;
        const { tag, type, name, value } = await field.evaluate((el) => ({
          tag: el.tagName,
          type: el.type,
          name: `${el.name} ${el.id} ${el.placeholder ?? ""}`.toLowerCase(),
          value: el.value,
        }));
        if (["radio", "checkbox", "file", "submit", "button"].includes(type) || value) continue;
        if (tag === "SELECT") {
          const option = await field.evaluate((el) => [...el.options].find((one) => one.value && !one.disabled)?.value);
          if (option) await field.selectOption(option);
        } else if (/gst/.test(name)) await field.fill("27AAPFU0939F1ZV");
        else if (type === "email" || /email/.test(name)) await field.fill("form-check@inkarp.co.in");
        else if (type === "tel" || /phone|mobile|contact ?number/.test(name)) await field.fill("9876543210");
        else if (type === "date") await field.fill("2026-01-05");
        else if (type === "number") await field.fill("5");
        else await field.fill("Form check");
      }
    }
  }

  const button = (page, name) => page.getByRole("button", { name }).locator("visible=true").first();
  const formWith = (page, field) => page.locator("form").filter({ has: page.locator(field) }).locator("visible=true").first();

  // Opens a form, fills it in and presses its button.
  const simple = (path, field, { open, before, done = /thank|received|success|submitted/i } = {}) => ({
    done,
    async send(page) {
      await page.goto(SITE + path);
      if (open) await button(page, open).click();
      const form = formWith(page, field);
      await form.waitFor();
      await before?.(page, form);
      await fill(form);
      await form.locator("[type=submit]").first().click();
    },
  });

  const forms = {
    "Contact form": simple("/contact-us", "[name=jobTitle]", {
      before: (page) => page.locator("label").filter({ has: page.locator("[name=inquiryType]") }).first().click(),
    }),
    "Service & installation request": simple("/service", "[name=serialNumber]"),
    "Career application": simple("/careers", "[name=role]", {
      before: (page, form) =>
        form.locator("input[type=file]").setInputFiles({
          name: "form-check.pdf",
          mimeType: "application/pdf",
          buffer: Buffer.from("Form check"),
        }),
    }),
    "Webinar registration": {
      ...simple("/webinars", "[name=companyName]", { open: /^Register$/ }),
      // Nothing to register for between two webinars.
      skip: async (page) => {
        await page.goto(`${SITE}/webinars`);
        return (await page.getByRole("button", { name: /^Register$/ }).count()) === 0 && "no webinar is open for registration";
      },
    },
    "Product quote request": simple(PRODUCT, "[name=gstNumber]"),
    "Multi-product quote request": {
      ...simple("/quote", "[name=lastName]", { done: /we have your request/i }),
      prepare: async (page) => {
        await page.goto(SITE + PRODUCT);
        await button(page, /^Add to Quote List/i).click();
        await page.waitForFunction(() => localStorage.getItem("ikp_quote_basket")?.includes("slug"));
      },
    },
    "Catalogue download": simple(PRODUCT, "[autocomplete=email], [name=email]", {
      open: /^Download Catalogue$/,
      done: /verify your email/i,
    }),
    "Solution Finder": {
      done: /recommend|report/i,
      async send(page) {
        await page.goto(`${SITE}/solution-finder`);
        const wizard = page.locator(".solution-wizard");
        const next = () => wizard.getByRole("button", { name: /^Continue/ }).click();
        await wizard.locator("#institution-search").fill("Form check");
        await next();
        const choices = wizard.locator(".grid.gap-8 > div");
        await choices.nth(0).locator("button").first().click();
        await choices.nth(1).locator("button").first().click();
        await next();
        await wizard.locator(".p-5 .grid button").first().click();
        await next();
        await wizard.locator("input[type=email]").fill("form-check@inkarp.co.in");
        await wizard.getByRole("button", { name: /^Generate recommendations/ }).click();
      },
    },
  };

  async function tryForm({ prepare, skip, send, done }) {
    const context = await browser.newContext({ viewport: { width: 1366, height: 900 }, reducedMotion: "reduce" });
    context.setDefaultTimeout(20_000);
    try {
      const page = await context.newPage();
      // Every form asks for a practice run; visitor statistics stay clean.
      await page.route("**/api/**", (route) => route.continue({ headers: { ...route.request().headers(), ...PRACTICE } }));
      await page.route(/\/api\/(track|search-log)|googletagmanager|google-analytics/, (route) => route.abort());

      const skipped = await skip?.(page);
      if (skipped) return `not tried, ${skipped}`;
      await prepare?.(page);

      const answered = page.waitForResponse(
        (response) => response.request().method() === "POST" && FORM_ADDRESS.test(new URL(response.url()).pathname),
        { timeout: 60_000 }
      );
      answered.catch(() => {});
      await send(page);
      const response = await answered;
      const answer = await response.json().catch(() => ({}));
      if (!answer.practice) throw Object.assign(new Error("The website did not treat this as a practice run."), { stop: true });
      if (!answer.success) throw new Error(`The website answered ${response.status()}: ${answer.message ?? "no reason given"}`);
      if (answer.practice.problems.length) throw new Error(`Did not work: ${answer.practice.problems.join(", ")}`);
      if (!answer.practice.emails) throw new Error("No email was written.");
      await page.getByText(done).locator("visible=true").first().waitFor();
      return "works";
    } finally {
      await context.close();
    }
  }

  for (const [name, form] of Object.entries(forms)) {
    let result;
    for (let tries = 0; tries < 2; tries += 1) {
      try {
        result = await tryForm(form);
        break;
      } catch (error) {
        result = null;
        const reason = error.message.split("\n")[0].slice(0, 250);
        console.log(`${name}: ${reason}`);
        if (tries || error.stop) {
          wrong(`${name}: a visitor can't send it. ${reason}`);
          await tellSite(name, reason);
        }
        if (error.stop) return browser.close();
      }
    }
    if (result) console.log(`${name}: ${result}`);
  }
  await browser.close();
}

// The site emails the details at once; the failed run here is the second notice.
async function tellSite(form, reason) {
  await fetch(`${SITE}/api/form-problem`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ form, problem: `The daily test in a real browser could not send this form. ${reason}` }),
  }).catch(() => {});
}
