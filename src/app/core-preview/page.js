import Image from "next/image";
import catalog from "@/data/principals/heidolph/rotary-evaporators.json";
import { Tour, Spin } from "./motion";
import s from "./core.module.css";

export const metadata = {
  title: "Hei-VAP Core | Product preview",
  robots: { index: false, follow: false },
};
const p = catalog.categories[0].products.find(
  (item) => item.slug === "hei-vap-core-rotary-evaporator",
);
const sections = p.longForm.sections;
const group = (name) => sections.find((item) => item.eyebrow === name);
const quote =
  "mailto:" +
  p.serviceMap.contactEmail +
  "?subject=Quote%20request%20for%20Hei-VAP%20Core";

function Rows({ items }) {
  return items.map(({ title, description, question, answer }) => (
    <details key={title || question}>
      <summary>{title || question}</summary>
      <p>{description || answer}</p>
    </details>
  ));
}

export default function Page() {
  return (
    <main className={s.page} id="top">
      <header>
        <a href="#top">
          <Image src="/InkarpLogo.svg" width={116} height={48} alt="Inkarp" />
        </a>
        <nav>
          <a href="#cycle">How it works</a>
          <a href="#features">Features</a>
          <a href="#specs">Specifications</a>
          <a href="#faq">FAQ</a>
        </nav>
        <a className={s.pill} href="#contact">
          Request a quote ↗
        </a>
      </header>
      <section className={s.hero}>
        <div>
          <small>Heidolph &nbsp; / &nbsp; Rotary evaporator</small>
          <h1>
            Hei-VAP
            <br />
            <em>Core</em>
          </h1>
          <p>
            Concentrate samples and recover solvents with independent controls
            for rotation speed and bath temperature.
          </p>
          <div className={s.actions}>
            <a className={s.pill} href="#cycle">
              Explore the cycle ↓
            </a>
            <Spin />
          </div>
        </div>
        <div className={s.stage}>
          <div className={s.ring} />
          <Image
            priority
            unoptimized
            src={p.image}
            alt={p.name}
            width={800}
            height={800}
          />
        </div>
      </section>
      <div className={s.stats}>
        {p.heroHighlights.slice(0, 3).map(({ label, value }) => (
          <div key={label}>
            <small>{label}</small>
            {value}
          </div>
        ))}
      </div>
      <Tour steps={group("Evaporation workflow").steps} src={p.image} />
      <section id="features" className={s.split}>
        <div>
          <small>01 / Instrument</small>
          <h2>At the controls</h2>
          <p>{p.overview}</p>
        </div>
        <div>
          <Rows items={p.features} />
        </div>
      </section>
      <section className={s.apps}>
        <small>02 / Applications</small>
        <h2>In the lab</h2>
        <div>
          {p.applications.map((a) => (
            <article key={a.title}>
              <h3>{a.title}</h3>
              <p>{a.description}</p>
            </article>
          ))}
        </div>
      </section>
      <section className={s.split}>
        <div>
          <small>03 / Configuration</small>
          <h2>Build your setup</h2>
          <p>
            Choose a hand lift or motor lift, then match the glassware, vacuum
            pump and chiller to your samples.
          </p>
        </div>
        <div>
          {[
            "Glassware guide",
            "Vacuum and chiller pairing",
            "Quality and safety",
          ].map((name) => (
            <div key={name}>
              <h3>{name}</h3>
              <Rows items={group(name).cards} />
            </div>
          ))}
        </div>
      </section>
      <section id="specs" className={s.specs}>
        <small>04 / Technical data</small>
        <h2>Specifications</h2>
        <dl>
          {p.technicalSpecs.map((item) => (
            <div key={item.label}>
              <dt>{item.label}</dt>
              <dd>{item.value}</dd>
            </div>
          ))}
        </dl>
      </section>
      <section className={s.split} id="faq">
        <div>
          <small>05 / Support</small>
          <h2>Common questions</h2>
        </div>
        <div>
          <Rows items={p.faqs} />
        </div>
      </section>
      <footer id="contact">
        <small>Inkarp / Distribution & service in India</small>
        <h2>Request a quote</h2>
        <p>
          Email your sample volume, solvents and preferred lift. You can also
          request data sheets, operating instructions and certificates.
        </p>
        <a className={s.pill} href={quote}>
          {p.serviceMap.contactEmail} ↗
        </a>
        <a href="#top">Back to top ↑</a>
      </footer>
    </main>
  );
}
