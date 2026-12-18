import s from './core.module.css';

// The method comparison in the /core-preview look, beside the FAQ (reviewed
// layout, data/products/reviewedLayout.js): the same rows, columns, words and
// disclaimer as MethodComparison. Heading, intro and a key to the columns stay
// in view on the left; on the right, one hairline row per parameter with the
// columns side by side, the product's own column set dark and marked red.

// Repairs only broken encodings (â€“, Â°, Â±); real symbols (°C, ±) stay as
// written, unlike MethodComparison's clean-up, which spells them out.
const fixText = (value = '') =>
  String(value)
    .replace(/â€“/g, '–')
    .replace(/â€”/g, '—')
    .replace(/Â(?=[°±])/g, '');

const DEFAULT_DISCLAIMER =
  'This is a generalised comparison with a typical basic manual setup for illustration - not a comparison with any specific competitor product. Capabilities depend on the exact equipment compared.';

// The column the page is about: the one marked `highlight`, else the last.
const productColumn = (columns) => {
  const marked = columns.findIndex((column) => column.highlight);
  return marked >= 0 ? marked : columns.length - 1;
};

function Rows({ columns, rows, featureLabel }) {
  const own = productColumn(columns);
  const template = { gridTemplateColumns: columns.map((_, index) => (index === own ? 'minmax(0, 1.25fr)' : 'minmax(0, 1fr)')).join(' ') };
  return (
    <div className={s.cmp}>
      <div aria-hidden="true" className={s.cmpHead} style={template}>
        {columns.map((column, index) => (
          <span data-own={index === own ? '' : undefined} key={column.label}>{fixText(column.label)}</span>
        ))}
      </div>
      <dl>
        {rows.map((row) => (
          <div className={`${s.cmpRow} ${s.reveal}`} key={row.feature}>
            <dt className={s.cmpFeature}>{fixText(row.feature)}</dt>
            <div className={s.cmpValues} style={template}>
              {(row.values ?? []).map((value, index) => (
                <dd data-own={index === own ? '' : undefined} key={`${row.feature}-${index}`}>
                  <span className="sr-only">{fixText(columns[index]?.label ?? featureLabel ?? '')}: </span>
                  {fixText(value)}
                </dd>
              ))}
            </div>
          </div>
        ))}
      </dl>
    </div>
  );
}

export default function CoreComparison({ data }) {
  const { columns = [], rows = [], eyebrow, title, description, disclaimer, featureLabel } = data ?? {};
  if (!rows.length) return null;
  const own = productColumn(columns);

  return (
    <section className={`scroll-mt-32 ${s.section} ${s.tint}`} id="comparison">
      <div className="mx-auto w-full max-w-[1180px] px-4 sm:px-6 lg:px-8">
        <div className={s.split}>
          <div className={`${s.aside} ${s.asideKeep}`}>
            <span className={s.eyebrow}>{eyebrow ?? 'Method comparison'}</span>
            <h2 className={s.title}>{fixText(title ?? 'Method comparison')}</h2>
            <p className={s.lead}>
              {fixText(description ?? 'How the system compares with a basic manually controlled evaporation setup across the parameters that matter day to day.')}
            </p>
            <ul aria-label="Columns" className={s.cmpKey}>
              {columns.map((column, index) => (
                <li data-own={index === own ? '' : undefined} key={column.label}>{fixText(column.label)}</li>
              ))}
            </ul>
          </div>

          <div className={s.panel}>
            {data?.paragraphs?.map((paragraph, index) => (
              <p className={s.text} key={index}>{fixText(paragraph)}</p>
            ))}
            <Rows columns={columns} featureLabel={featureLabel} rows={rows} />

            {data?.extraTables?.map((table, index) => (
              <div key={table.title ?? index}>
                {table.title ? <h3 className={s.subhead}>{fixText(table.title)}</h3> : null}
                <Rows columns={table.columns ?? []} featureLabel={table.featureLabel} rows={table.rows ?? []} />
              </div>
            ))}

            {data?.notes?.map((note, index) => (
              <p className={s.note} key={index}>{fixText(note)}</p>
            ))}
            <p className={s.note}>
              <strong>Disclaimer: </strong>
              {fixText(disclaimer ?? DEFAULT_DISCLAIMER)}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
