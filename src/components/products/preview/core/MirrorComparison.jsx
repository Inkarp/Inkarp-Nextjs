'use client';
import { useEffect, useRef } from 'react';
import SectionHeader from '../../sections/SectionHeader';
import SectionDisclaimer from '../../sections/SectionDisclaimer';
import MethodComparison from '../../sections/MethodComparison';
import s from './MirrorComparison.module.css';

// The method comparison on the reviewed layout (data/products/reviewedLayout.js):
// the same heading, rows, columns, words and disclaimer as MethodComparison,
// drawn as a mirror. The parameters run down a centre spine and the two
// approaches read out to either side in exactly the same style, so neither
// side is highlighted or presented as the weak one; the red arrows from the
// shared parameter to both values carry the emphasis. Only two-column comparisons fit a
// mirror; any other shape falls back to the standard table.

// Repairs only broken encodings (â€“, Â°, Â±); real symbols (°C, ±) stay as
// written, unlike MethodComparison's clean-up, which spells them out.
const fixText = (value = '') =>
  String(value)
    .replace(/â€“/g, '–')
    .replace(/â€”/g, '—')
    .replace(/Â(?=[°±])/g, '');

const DEFAULT_DESCRIPTION =
  'How the system compares with a basic manually controlled evaporation setup across the parameters that matter day to day.';
const DEFAULT_DISCLAIMER =
  'This is a generalised comparison with a typical basic manual setup for illustration - not a comparison with any specific competitor product. Capabilities depend on the exact equipment compared.';

function Mirror({ columns, rows, featureLabel }) {
  const ref = useRef(null);
  const [leftColumn, rightColumn] = columns;

  // Arm the reveal only when script runs and motion is welcome; without it
  // every row is simply shown.
  useEffect(() => {
    const board = ref.current;
    if (!board || typeof IntersectionObserver === 'undefined') return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    board.dataset.reveal = 'off';
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        board.dataset.reveal = 'on';
        observer.disconnect();
      },
      { threshold: 0.15 },
    );
    observer.observe(board);
    return () => observer.disconnect();
  }, []);

  return (
    <div aria-label="Method comparison" className={s.board} ref={ref} role="table">
      <span aria-hidden="true" className={s.spine} />
      <div className={s.headRow} role="row">
        <span className={`${s.head} ${s.mid}`} role="columnheader">{fixText(featureLabel ?? 'Parameter')}</span>
        <span className={`${s.head} ${s.left}`} role="columnheader">{fixText(leftColumn.label)}</span>
        <span className={`${s.head} ${s.right}`} role="columnheader">{fixText(rightColumn.label)}</span>
      </div>
      {rows.map((row, rowIndex) => (
        <div className={s.row} key={row.feature} role="row" style={{ '--i': rowIndex }}>
          <span className={`${s.param} ${s.mid}`} role="rowheader">
            {/* Like a dimension line: the name above a numbered bead on the
                centre line, with arrows out of the bead to each side's value. */}
            <span className={s.name}>{fixText(row.feature)}</span>
            <span aria-hidden="true" className={`${s.arm} ${s.armLeft}`} />
            <span aria-hidden="true" className={s.bead}>{String(rowIndex + 1).padStart(2, '0')}</span>
            <span aria-hidden="true" className={`${s.arm} ${s.armRight}`} />
          </span>
          {[leftColumn, rightColumn].map((column, index) => (
            <span className={`${s.value} ${index === 0 ? s.left : s.right}`} key={column.label} role="cell">
              <span className={s.tile}>
                <span aria-hidden="true" className={s.cellLabel}>{fixText(column.label)}</span>
                {fixText(row.values?.[index] ?? '')}
              </span>
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}

export default function MirrorComparison({ data }) {
  const { columns = [], rows = [], eyebrow, title, description, disclaimer, featureLabel } = data ?? {};
  if (!rows.length) return null;
  const tables = [{ columns, rows }, ...(data?.extraTables ?? [])];
  if (tables.some((table) => (table.columns ?? []).length !== 2)) return <MethodComparison data={data} />;

  return (
    <section id="comparison" className="scroll-mt-32 border-b border-line-light bg-parchment-alt px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
      <div className="relative mx-auto w-full max-w-[1180px]">
        <SectionHeader
          eyebrow={eyebrow ?? 'Method comparison'}
          lead={data?.lead}
          title={fixText(title ?? 'Method comparison')}
          description={fixText(description ?? DEFAULT_DESCRIPTION)}
        />

        {data?.paragraphs?.map((paragraph, index) => (
          <p className="-mt-4 mb-6 text-sm leading-7 text-ink-soft" key={index}>{fixText(paragraph)}</p>
        ))}
        <Mirror columns={columns} featureLabel={featureLabel} rows={rows} />

        {data?.extraTables?.map((table, index) => (
          <div className="mt-10" key={table.title ?? index}>
            {table.title ? <h3 className="mb-2 text-base font-semibold tracking-tight text-ink">{fixText(table.title)}</h3> : null}
            <Mirror columns={table.columns} featureLabel={table.featureLabel} rows={table.rows ?? []} />
          </div>
        ))}

        {data?.notes?.map((note, index) => (
          <p className="mt-4 text-sm leading-7 text-black" key={index}>{fixText(note)}</p>
        ))}
        <SectionDisclaimer>{fixText(disclaimer ?? DEFAULT_DISCLAIMER)}</SectionDisclaimer>
      </div>
    </section>
  );
}
