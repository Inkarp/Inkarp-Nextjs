'use client';
import { useEffect, useRef, useState } from 'react';
import LeadText from '../../sections/LeadText';
import s from './core.module.css';

// Product information in the /core-preview look (preview only). The same tabs,
// in the same order, with the same words as ProductInfoTabs: the tab list sits
// in the left column under the block's heading and stays in view while the
// open tab scrolls on the right, as hairline rows instead of cards. The section
// lookup below is ProductInfoTabs' own, so the same content lands in each tab.

const TABS = [
  { key: 'overview', label: 'Overview' },
  { key: 'features', label: 'Features' },
  { key: 'applications', label: 'Applications' },
  { key: 'specs', label: 'Technical Specs' },
  { key: 'performance', label: 'Performance' },
  { key: 'compliance', label: 'Compliance' },
  { key: 'config', label: 'Configurations' },
  { key: 'docs', label: 'Documentation & Resources' },
];
const SHOW_DOCS_TAB = false; // hidden on the live pages too (ProductInfoTabs)

const SPECS_NOTE = 'Per published technical data for this model. Confirm details against the latest datasheet from Inkarp before ordering.';

function introText(sec) {
  if (sec?.body?.length) return sec.body;
  if (sec?.description) return [sec.description];
  return [];
}

function deriveAppTitle(sentence) {
  const t = sentence.toLowerCase();
  if (t.includes('pharmaceutical')) return 'Pharmaceutical labs';
  if (t.includes('chemical research') || t.includes('organic synthesis')) return 'Chemical research labs';
  if (t.includes('academic') || t.includes('teaching')) return 'Academic & teaching labs';
  if (t.includes('food and beverage') || t.includes('food & beverage')) return 'Food & beverage testing';
  if (t.includes('environmental')) return 'Environmental labs';
  if (t.includes('biotech') || t.includes('life science')) return 'Biotech & life science';
  const colonIdx = sentence.indexOf(':');
  if (colonIdx > -1) return sentence.slice(0, colonIdx).trim();
  return sentence.split('.')[0].trim();
}

const two = (n) => String(n).padStart(2, '0');

function Item({ item }) {
  if (item && typeof item === 'object') {
    return (
      <span>
        {item.title && <strong className="font-semibold text-ink">{item.title}</strong>}
        {item.title && item.text ? ' ' : null}
        {item.text}
      </span>
    );
  }
  return <span><LeadText text={item} /></span>;
}

function Bullets({ items }) {
  return (
    <ul>
      {items.map((item, i) => <li key={i}><Item item={item} /></li>)}
    </ul>
  );
}

// Titled rows: a card's title with its description and list under it.
function Rows({ items, twoUp = false }) {
  return (
    <div className={twoUp ? s.grid2 : s.rows}>
      {items.map((item, i) => (
        <div className={`${s.row} ${s.reveal}`} key={item.title ?? i}>
          <div className={s.rowHead}>
            <span>{item.title}</span>
            {item.badge ? <span className={s.badge}>{item.badge}</span> : null}
          </div>
          {item.description ? <p><LeadText text={item.description} /></p> : null}
          {item.items?.length > 0 ? <Bullets items={item.items} /> : null}
        </div>
      ))}
    </div>
  );
}

// Open-and-close rows: the title shows, the description opens under it.
function Accordion({ items }) {
  return (
    <div className={s.rows}>
      {items.map((item, i) => (
        <details className={`${s.row} ${s.reveal}`} key={item.title || i}>
          <summary>{item.title}</summary>
          {item.description ? <p><LeadText text={item.description} /></p> : null}
          {item.items?.length > 0 ? <Bullets items={item.items} /> : null}
        </details>
      ))}
    </div>
  );
}

function SpecValue({ value }) {
  if (Array.isArray(value)) {
    return (
      <ul>
        {value.map((item) => <li key={item}><span><LeadText text={item} /></span></li>)}
      </ul>
    );
  }
  return <LeadText text={value} />;
}

function groupNoteAfter(specs, index) {
  const next = specs[index + 1];
  if (next && !next.groupTitle) return null;
  for (let i = index; i >= 0; i -= 1) {
    if (specs[i].groupTitle) return specs[i].groupNote ?? null;
  }
  return null;
}

// Label / value rows, with the same titled sub-tables and extra value columns
// TechnicalSpecsTable reads.
function SpecRows({ columns, specs }) {
  const valueColumns = columns?.length > 2 ? columns.slice(1) : null;
  return (
    <dl className={s.dl}>
      {specs.map((row, index) => {
        const values = valueColumns && Array.isArray(row.values) ? row.values : null;
        const note = groupNoteAfter(specs, index);
        return (
          <div key={`${row.label}-${index}`}>
            {row.groupTitle ? (
              <div className={s.dlGroup}>
                <span className={s.eyebrow}>{row.groupTitle}</span>
                {row.groupIntro ? <p>{row.groupIntro}</p> : null}
                {row.groupColumns ? <p>{row.groupColumns.join(' / ')}</p> : null}
              </div>
            ) : null}
            <div className={`${s.dlRow} ${s.reveal}`}>
              <dt>{row.label}</dt>
              <dd>
                {values ? values.map((value, i) => (
                  <div key={i}>
                    <span className={s.badge}>{valueColumns[i]}</span>
                    <div><SpecValue value={value} /></div>
                  </div>
                )) : <SpecValue value={row.value} />}
              </dd>
            </div>
            {note ? <p className={s.note}>{note}</p> : null}
          </div>
        );
      })}
    </dl>
  );
}

function Groups({ groups }) {
  return groups.map((group, groupIndex) => {
    const objectItems = group.items?.length > 0 && group.items.every((item) => item && typeof item === 'object' && item.title);
    return (
      <div key={group.title ?? groupIndex}>
        {group.title ? <h4 className={s.subhead}>{group.title}</h4> : null}
        {group.summary ? <p className={s.summaryLine}>{group.summary}</p> : null}
        {group.description ? <p className={s.text}><LeadText text={group.description} /></p> : null}
        {group.body?.map((paragraph, i) => <p className={s.text} key={i}><LeadText text={paragraph} /></p>)}
        {group.items?.length > 0 && (objectItems ? (
          <Accordion items={group.items.map((item) => ({ title: item.title, description: item.text }))} />
        ) : (
          <div className={s.rows}>
            {group.items.map((item, i) => (
              <div className={`${s.row} ${s.reveal}`} key={typeof item === 'string' ? item : i}>
                <div className={s.rowHead}><Item item={item} /></div>
              </div>
            ))}
          </div>
        ))}
        {group.rows?.length > 0 && (
          <div className={s.tableWrap}>
            <table className={s.table}>
              {group.columns?.length > 0 && (
                <thead>
                  <tr>{group.columns.map((column) => <th key={column} scope="col">{column}</th>)}</tr>
                </thead>
              )}
              <tbody>
                {group.rows.map((row) => (
                  <tr key={row.join('|')}>
                    {row.map((cell, i) => <td key={`${i}-${cell}`}>{cell}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        {group.note ? <p className={s.note}>{group.note}</p> : null}
      </div>
    );
  });
}

function Paragraphs({ sec }) {
  return introText(sec).map((p, i) => (
    <p className={s.text} key={i}>{sec?.body?.length ? <LeadText text={p} /> : p}</p>
  ));
}

export default function CoreProductInfo({ product }) {
  const [active, setActive] = useState('overview');
  const sectionRef = useRef(null);
  const lf = product.longForm ?? {};
  const storageKey = `inkarp-product-last-tab:${product.name ?? 'product'}`;

  // The same tab memory and events as the live block, so the page's other
  // parts (in-page nav, popups) work with it unchanged.
  useEffect(() => {
    if (active === 'overview') return;
    const label = TABS.find((t) => t.key === active)?.label;
    window.sessionStorage.setItem(storageKey, JSON.stringify({ tab: active, label }));
    window.dispatchEvent(new CustomEvent('product-tab-changed', { detail: { tab: active, label } }));
  }, [active, storageKey]);

  useEffect(() => {
    const onSetTab = (event) => {
      if (event.detail?.tab) setActive(event.detail.tab);
    };
    window.addEventListener('product-set-tab', onSetTab);
    return () => window.removeEventListener('product-set-tab', onSetTab);
  }, []);

  const section = (key, eyebrow) => lf.sections?.find((x) => x.key === key || x.eyebrow === eyebrow);
  const sectionAny = (keys = [], eyebrows = []) => lf.sections?.find((x) => keys.includes(x.key) || eyebrows.includes(x.eyebrow));

  const flatOverviewSec = product.overview && typeof product.overview === 'object'
    ? { body: product.overview.body ?? [], cards: [] }
    : undefined;
  const flatPerfSec = product.performance && typeof product.performance === 'object' ? product.performance : undefined;

  const overviewSec = section('overview', 'Product overview') ?? lf.sections?.find((x) => !x.steps?.length) ?? flatOverviewSec;
  const keyFeaturesSec = section('features', 'Key Features');
  const applicationsSec = section('applications', 'Applications');
  const specsSec = section('specs', 'Technical Specs');
  const perfSec = section('performance', 'Performance') ?? flatPerfSec;
  const complianceSec = section('certs', 'Quality and safety');
  const configSec = sectionAny(['config', 'configuration'], ['Configuration', 'Configurations', 'Platform Capacity & Sample Compatibility', 'Platform Capacity / Sample Compatibility', 'Attachments', 'Platform Capacity']);
  const docsSec = sectionAny(['docs'], ['Documentation', 'Documentation & Resources', 'Documentation and Resources']);
  const solventGuideSec = section('solventGuide', 'Solvent setup guide');
  const glassSec = section('glassware', 'Glassware guide');
  const configCards = configSec?.cards ?? configSec?.metrics?.map((item) => ({ title: item.label, description: item.value })) ?? [];
  const docsCards = docsSec?.cards ?? docsSec?.resources?.map((item) => ({
    title: item.title,
    description: item.description ?? item.note ?? item.type,
  })) ?? (Array.isArray(product.docs) ? product.docs.map((item) => ({
    title: item.label ?? item.title,
    description: item.description ?? item.type ?? item.note,
  })) : []);

  const visibleTabs = TABS.filter(({ key }) => {
    switch (key) {
      case 'overview': return !!(overviewSec?.body?.length || overviewSec?.cards?.length);
      case 'features': return (product.features ?? []).length > 0;
      case 'applications': return (product.applications ?? []).length > 0;
      case 'specs': return (product.technicalSpecs ?? []).length > 0;
      case 'performance': return !!perfSec;
      case 'compliance': return !!complianceSec?.cards?.length;
      case 'config': return configCards.length > 0 || configSec?.groups?.length > 0;
      case 'docs': return SHOW_DOCS_TAB && docsCards.length > 0;
      default: return true;
    }
  });
  const safeActive = visibleTabs.some((t) => t.key === active) ? active : (visibleTabs[0]?.key ?? 'overview');
  const activeIndex = visibleTabs.findIndex((t) => t.key === safeActive);
  const activeSummary = {
    overview: overviewSec, features: keyFeaturesSec, applications: applicationsSec, specs: specsSec,
    performance: perfSec, compliance: complianceSec, config: configSec, docs: docsSec,
  }[safeActive]?.tabSummary;

  if (visibleTabs.length === 0) return null;

  // A tab picked from further down the block brings its start back into view.
  const choose = (key) => {
    setActive(key);
    const top = sectionRef.current?.getBoundingClientRect().top ?? 0;
    if (top < 0) sectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const glanceTitle = overviewSec?.glanceTitle;
  const glanceDescription = overviewSec?.glanceDescription;
  let headerTitle = overviewSec?.title ?? 'Product at a glance';
  let headerDescription = overviewSec?.description ?? '';
  if (glanceTitle) {
    headerTitle = glanceTitle;
    headerDescription = glanceDescription || headerDescription;
  } else if (glanceDescription) {
    headerTitle = overviewSec?.description || headerTitle;
    headerDescription = glanceDescription;
  }

  const content = () => {
    switch (safeActive) {
      case 'overview': {
        const intro = Array.isArray(overviewSec?.intro) ? overviewSec.intro : overviewSec?.intro ? [overviewSec.intro] : [];
        const cards = overviewSec?.cards?.slice(0, overviewSec.cardLimit ?? 4) ?? [];
        return (
          <>
            {overviewSec?.subheading ? <h3 className={s.panelTitle}>{overviewSec.subheading}</h3> : null}
            {intro.map((text, i) => <p className={s.text} key={`intro-${i}`}>{text}</p>)}
            {overviewSec?.body?.length > 0 && (
              <div className={s.rows}>
                {overviewSec.body.map((p, i) => {
                  if (p && typeof p === 'object') {
                    return <div className={`${s.row} ${s.reveal}`} key={i}><div className={s.rowHead}><Item item={{ title: p.title, text: p.text }} /></div></div>;
                  }
                  const separator = overviewSec.plainBody ? null : /:|\s+[-–—]\s+/.exec(p);
                  const heading = separator ? p.slice(0, separator.index) : null;
                  const rest = separator ? p.slice(separator.index + separator[0].length) : p;
                  return (
                    <div className={`${s.row} ${s.reveal}`} key={i}>
                      <p style={{ marginTop: 0 }}>
                        {heading && <strong className="font-semibold text-ink">{heading}</strong>}
                        {separator?.[0]}
                        {rest}
                      </p>
                    </div>
                  );
                })}
              </div>
            )}
            {overviewSec?.paragraphs?.map((text, i) => <p className={s.text} key={`paragraph-${i}`}><LeadText text={text} /></p>)}
            {cards.length > 0 && overviewSec.cardsTitle ? <h4 className={s.subhead}>{overviewSec.cardsTitle}</h4> : null}
            {cards.length > 0 && overviewSec.cardsIntro ? <p className={s.text}>{overviewSec.cardsIntro}</p> : null}
            {cards.length > 0 && <Rows items={cards} twoUp />}
          </>
        );
      }

      case 'features':
        return (
          <>
            <h3 className={s.panelTitle}>{keyFeaturesSec?.title ?? 'Built around safe, visible and repeatable evaporation'}</h3>
            <Paragraphs sec={keyFeaturesSec} />
            <Accordion
              items={(product.features ?? []).slice(0, keyFeaturesSec?.featureLimit ?? 12).map((f) => {
                if (f && typeof f === 'object') return { title: f.title ?? '', description: f.description ?? '', items: f.items };
                const colonIdx = f.indexOf(':');
                return colonIdx > -1
                  ? { title: f.slice(0, colonIdx).trim(), description: f.slice(colonIdx + 1).trim() }
                  : { title: f.trim(), description: '' };
              })}
            />
            {keyFeaturesSec?.groups?.length > 0 && <Groups groups={keyFeaturesSec.groups} />}
          </>
        );

      case 'applications':
        return (
          <>
            <h3 className={s.panelTitle}>{applicationsSec?.title ?? "Where it's used"}</h3>
            <Paragraphs sec={applicationsSec} />
            <Rows
              items={(product.applications ?? []).map((app) => (app && typeof app === 'object'
                ? { title: app.title ?? '', description: app.description ?? '' }
                : { title: deriveAppTitle(app), description: app }))}
              twoUp
            />
          </>
        );

      case 'specs':
        return (
          <>
            <h3 className={s.panelTitle}>{specsSec?.title ?? 'Technical specifications'}</h3>
            <Paragraphs sec={specsSec} />
            {specsSec?.video?.src ? (
              <video
                aria-label={specsSec.video.label}
                autoPlay
                className={s.video}
                loop
                muted
                playsInline
                poster={specsSec.video.poster}
                preload="metadata"
                src={specsSec.video.src}
              />
            ) : null}
            <SpecRows columns={specsSec?.columns} specs={product.technicalSpecs ?? []} />
            <p className={s.note}>{specsSec?.note ?? SPECS_NOTE}</p>
            {specsSec?.groups?.length > 0 && <Groups groups={specsSec.groups} />}
          </>
        );

      case 'performance': {
        const kpis = perfSec?.metrics ?? lf.stats ?? [];
        return (
          <>
            <h3 className={s.panelTitle}>{perfSec?.title ?? 'Evaporation performance'}</h3>
            {perfSec?.body?.map((p, i) => <p className={s.text} key={i}><LeadText text={p} /></p>)}
            {kpis.length > 0 && (
              <div className={s.figures}>
                {kpis.map((k) => (
                  <div className={`${s.figure} ${s.reveal}`} key={k.label}>
                    <span className={s.eyebrow}>{k.label}</span>
                    <span className={s.figureValue}>{k.value}</span>
                  </div>
                ))}
              </div>
            )}
            {perfSec?.utilityChecklist?.length > 0 && (
              <dl className={s.dl}>
                {perfSec.columnHeaders && (
                  <div className={s.dlRow}>
                    <dt className={s.badge}>{perfSec.columnHeaders.label}</dt>
                    <dd className={s.badge}>{perfSec.columnHeaders.value}</dd>
                  </div>
                )}
                {perfSec.utilityChecklist.map((row) => (
                  <div className={`${s.dlRow} ${s.reveal}`} key={row.label}>
                    <dt>{row.label}</dt>
                    <dd>{row.value}</dd>
                  </div>
                ))}
              </dl>
            )}
            {perfSec?.groups?.length > 0 && <Groups groups={perfSec.groups} />}
            {perfSec?.disclaimer ? <p className={s.note}>{perfSec.disclaimer}</p> : null}
            {(product.simulator || solventGuideSec?.cards?.length > 0) && (
              <p className={s.note}>
                Use the{' '}
                {product.simulator && <a href="#simulator">distillation simulator</a>}
                {product.simulator && solventGuideSec?.cards?.length > 0 && ' and the '}
                {solventGuideSec?.cards?.length > 0 && <a href="#solvents">solvent guide</a>}
                {' '}below to explore performance.
              </p>
            )}
          </>
        );
      }

      case 'compliance':
        return (
          <>
            <h3 className={s.panelTitle}>{complianceSec?.title ?? 'Quality, safety & certification'}</h3>
            <Paragraphs sec={complianceSec} />
            <Rows items={complianceSec?.cards ?? []} />
            <p className={s.note}>
              See the related standards and certificates in <a href="#standards">Standards &amp; certificates</a>.
            </p>
          </>
        );

      case 'config':
        return (
          <>
            <h3 className={s.panelTitle}>{configSec?.title ?? `Configure the ${product.name} around your workflow`}</h3>
            <Paragraphs sec={configSec} />
            {configCards.length > 0 && <Rows items={configCards} />}
            {configSec?.groups?.length > 0 && <Groups groups={configSec.groups} />}
            {configSec?.disclaimer ? <p className={s.note}>{configSec.disclaimer}</p> : null}
            {(product.configWizard || glassSec?.cards?.length > 0 || product.pairing) && (
              <p className={s.note}>
                Not sure which to choose?{' '}
                {product.configWizard && (
                  <>Use the <a href="#config">configuration wizard</a>{glassSec?.cards?.length > 0 || product.pairing ? ', ' : '.'}</>
                )}
                {glassSec?.cards?.length > 0 && (
                  <>the <a href="#glassware">glassware guide</a>{product.pairing ? ' or ' : '.'}</>
                )}
                {product.pairing && (
                  <>the <a href="#pairing">vacuum &amp; chiller pairing helper</a> below.</>
                )}
              </p>
            )}
          </>
        );

      case 'docs':
        return (
          <>
            <h3 className={s.panelTitle}>{docsSec?.title ?? 'Documentation & Resources'}</h3>
            <Paragraphs sec={docsSec} />
            <Rows items={docsCards} />
          </>
        );

      default:
        return null;
    }
  };

  return (
    <section className={`scroll-mt-32 ${s.section} ${s.tint}`} id="overview" ref={sectionRef}>
      <div className="mx-auto w-full max-w-[1180px] px-4 sm:px-6 lg:px-8">
        <div className={s.split}>
          <div className={s.aside}>
            <span className={s.eyebrow}>{overviewSec?.eyebrow ?? 'Product information'}</span>
            <h2 className={s.title}>{headerTitle}</h2>
            {headerDescription ? <p className={s.lead}>{headerDescription}</p> : null}
            <div aria-label="Product information" aria-orientation="vertical" className={s.tabs} role="tablist">
              {visibleTabs.map(({ key, label }, i) => (
                <button
                  aria-controls="product-info-panel"
                  aria-selected={safeActive === key}
                  className={s.tab}
                  id={`product-info-tab-${key}`}
                  key={key}
                  onClick={() => choose(key)}
                  role="tab"
                  type="button"
                >
                  <span className={s.tabNum}>{two(i + 1)}</span>
                  <span>{label}</span>
                  <span aria-hidden="true" className={s.tabArrow}>→</span>
                </button>
              ))}
            </div>
          </div>

          <div
            aria-labelledby={`product-info-tab-${safeActive}`}
            className={`${s.panel} ${s.panelIn}`}
            id="product-info-panel"
            key={safeActive}
            role="tabpanel"
            tabIndex={0}
          >
            <span className={s.eyebrow}>{two(activeIndex + 1)} / {visibleTabs[activeIndex]?.label}</span>
            {activeSummary ? <p className={s.summaryLine} style={{ marginTop: 16 }}>{activeSummary}</p> : null}
            {content()}
          </div>
        </div>
      </div>
    </section>
  );
}
