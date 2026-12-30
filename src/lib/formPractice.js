import { AsyncLocalStorage } from "node:async_hooks";

// Practice runs: a form is sent through the live site's own code to see that it
// works, without an enquiry coming out of it. Nothing is emailed, and what
// would be saved goes to scratch collections that are emptied straight away.
//
// A request asks for one with this header. The daily checks use it: the
// server's own (formWatch.js) and the real browser's
// (.github/scripts/form-check.mjs). It gives a visitor nothing they could not
// do by sending the form, so it is not a secret.
export const PRACTICE_HEADER = "x-form-check";

const runs = (globalThis._formPractice ??= new AsyncLocalStorage());

// Only looked up during a practice run, never written.
const READ_ONLY = new Set(["institutions", "finderOptions"]);

/** The practice run this code is part of: { emails, problems }, or undefined for a real enquiry. */
export function practiceRun() {
  return runs.getStore();
}

export function practiceDb(db, run) {
  return {
    collection(name) {
      if (READ_ONLY.has(name)) return db.collection(name);
      const scratch = db.collection(`practice_${name}`);
      run.scratch.set(name, scratch);
      return scratch;
    },
  };
}

/** Wraps a form's POST, so the same code also answers practice runs. */
export function withPractice(handler) {
  return async function formRoute(request, context) {
    if (!request.headers.get(PRACTICE_HEADER)) return handler(request, context);

    const run = { emails: 0, problems: [], scratch: new Map() };
    const response = await runs.run(run, () => handler(request, context));
    const answer = await response.json().catch(() => ({}));
    await Promise.allSettled([...run.scratch.values()].map((collection) => collection.deleteMany({})));
    return Response.json(
      { ...answer, practice: { emails: run.emails, problems: run.problems } },
      { status: response.status }
    );
  };
}
