'use client';

import { useEffect, useRef, useState } from 'react';
import SectionDisclaimer from './SectionDisclaimer';
import WorkflowDiagram from './WorkflowDiagram';
import styles from './WorkflowStage.module.css';

/**
 * The workflow section as a stage you scroll through (chosen 15 Dec 2026 from
 * preview A, /products-preview/watch-it-run). The drawing of the instrument
 * (WorkflowDiagram, when the product has one) stays on screen and runs; the
 * step you are reading lights its part and the rail under the drawing. On
 * wide screens the drawing holds beside the steps, on phones at the top of
 * the screen while the steps pass under it. Every word and figure is the
 * page's own (workflow steps, performance metrics).
 */

// Figures with a unit in a step's words ("10 to 280 rpm", "4.5 L", "-10 to
// +40 °C") are set in bold. A bare number is left alone, as it is usually a
// model or a count ("Model 4200", "21 CFR Part 11"); so is one inside a word
// ("NP80"). No lookbehind, for older Safari: the character before the figure
// is matched and kept as plain text instead.
const UNIT =
  'rpm|×\\s?g|x\\s?g|°C|ºC|°F|°|deg|mbar|bar|psi|kPa|MPa|Pa|mPa·s|mPas|cP|Ncm|Nm|N|' +
  'mL|ml|µL|μL|nL|L|m³|nm|µm|μm|mm|cm⁻¹|cm²|cm|m|inch|' +
  'GHz|MHz|kHz|Hz|kg|mg|µg|μg|g|kW|W|kV|mV|V|mA|µA|μA|nA|A|MΩ·cm|' +
  'minutes|min|seconds|sec|s|hours|h|ppm|ppb|%';
const FIGURE = new RegExp(
  `(^|[^\\p{L}\\p{N}])([~±+−-]?\\d+(?:[.,]\\d+)*(?:\\s*(?:to|–|—|-)\\s*[+−-]?\\d+(?:[.,]\\d+)*)?\\s?(?:${UNIT})(?:\\/(?:h|min|s))?)(?![\\p{L}\\p{N}])`,
  'gu',
);

function StepText({ text }) {
  const words = String(text ?? '');
  const parts = [];
  let from = 0;
  for (const match of words.matchAll(FIGURE)) {
    const start = match.index + match[1].length;
    if (start > from) parts.push(words.slice(from, start));
    parts.push(<strong className={styles.figure} key={start}>{match[2]}</strong>);
    from = start + match[2].length;
  }
  if (from < words.length) parts.push(words.slice(from));
  return parts;
}

// The rail under the drawing keeps to the step numbers where the names would
// not fit: on phones past five steps or a name of more than 12 letters, on
// wide screens past five steps or a word of more than 12 letters. Without a
// drawing, wide screens list the steps down the side, names and all.
const fitsPhoneRail = (steps) => steps.length <= 5 && steps.every((step) => String(step.title).length <= 12);
const fitsWideRail = (steps) =>
  steps.length <= 5 && steps.every((step) => String(step.title).split(/\s+/).every((word) => word.length <= 12));

// `compact` (core-style preview only): shorter steps, about two to a screen,
// so the section takes less scrolling. Live pages don't pass it.
export default function WorkflowStage({ section = {}, metrics, diagram = null, compact = false }) {
  const steps = section.steps ?? [];
  const figures = metrics ?? section.metrics ?? [];
  const [active, setActive] = useState(0);
  const listRef = useRef(null);

  // The step in the middle band of the screen is the one running.
  useEffect(() => {
    const list = listRef.current;
    if (!list) return undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(Number(entry.target.dataset.step));
        }
      },
      { rootMargin: '-45% 0px -45% 0px' },
    );
    for (const step of list.querySelectorAll('[data-step]')) observer.observe(step);
    return () => observer.disconnect();
  }, [steps.length]);

  if (!steps.length) return null;
  const current = steps[active] ?? steps[0];

  return (
    <section className={styles.stage} data-compact={compact ? '' : undefined} id="workflow">
      <div className="mx-auto max-w-[1180px] px-4 sm:px-6 lg:px-8">
        {section.eyebrow ? (
          <p className={styles.eyebrow}>
            <span aria-hidden="true" />
            {section.eyebrow}
          </p>
        ) : null}
        {section.title ? <h2 className={styles.title}>{section.title}</h2> : null}
        {section.description ? <p className={styles.description}>{section.description}</p> : null}

        <div className={styles.grid} data-drawing={diagram ? '' : undefined}>
          <div className={styles.side}>
            <div className={styles.sticky}>
              {diagram ? (
                <WorkflowDiagram className={styles.drawing} kind={diagram} stepNumber={active + 1} stepTitle={current?.title} />
              ) : null}
              <ol
                aria-hidden="true"
                className={styles.rail}
                data-phone-names={fitsPhoneRail(steps) ? '' : undefined}
                data-wide-names={!diagram || fitsWideRail(steps) ? '' : undefined}
              >
                {steps.map((step, index) => (
                  <li data-done={index < active ? '' : undefined} data-on={index === active ? '' : undefined} key={index}>
                    <span className={styles.railNumber}>{String(index + 1).padStart(2, '0')}</span>
                    <span className={styles.railName}>{step.title}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <div className={styles.story}>
            <ol className={styles.steps} ref={listRef}>
              {steps.map((step, index) => (
                <li className={styles.step} data-on={index === active ? '' : undefined} data-step={index} key={index}>
                  <span aria-hidden="true" className={styles.stepNumber}>
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h3 className={styles.stepTitle}>{step.title}</h3>
                  {step.description ? (
                    <p className={styles.stepText}>
                      <StepText text={step.description} />
                    </p>
                  ) : null}
                </li>
              ))}
            </ol>

            {figures.length ? (
              <dl className={styles.metrics}>
                {figures.map((metric) => (
                  <div key={metric.label}>
                    <dt>{metric.label}</dt>
                    <dd>{metric.value}</dd>
                  </div>
                ))}
              </dl>
            ) : null}
            <SectionDisclaimer>{section.disclaimer}</SectionDisclaimer>
          </div>
        </div>
      </div>
    </section>
  );
}
