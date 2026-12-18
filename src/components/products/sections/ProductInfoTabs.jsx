'use client';
import { useEffect, useRef, useState } from 'react';
import {
  FiInfo, FiZap, FiGrid, FiBarChart2, FiTrendingUp,
  FiShield, FiSliders, FiFileText, FiMonitor, FiTool,
  FiTarget, FiSun, FiLayers, FiSettings,
  FiMove, FiThermometer, FiDollarSign,
  FiAward, FiCheckCircle, FiBookOpen, FiDroplet, FiCoffee,
  FiWind, FiClock, FiDownload, FiBook, FiActivity,
  FiRotateCw, FiPackage, FiVolume2,
} from 'react-icons/fi';
import SectionHeader from './SectionHeader';
import LeadText from './LeadText';
import TechnicalSpecsTable from '../TechnicalSpecsTable';
import styles from './ProductInfoTabs.module.css';

/* ── Datasheet backdrop (reviewed layout) ───────────────
   Dot grid, a graduated scale on the top edge and a faint control dial
   whose red arc stands for the LED ring. Drawn, decorative only. */
const DIAL_C = 220;
const dialPoint = (r, deg) => {
  const a = (deg * Math.PI) / 180;
  return [Number((DIAL_C + r * Math.cos(a)).toFixed(2)), Number((DIAL_C + r * Math.sin(a)).toFixed(2))];
};
const DIAL_TICKS = Array.from({ length: 60 }, (_, i) => {
  const major = i % 5 === 0;
  const [x1, y1] = dialPoint(major ? 170 : 178, i * 6);
  const [x2, y2] = dialPoint(major ? 194 : 190, i * 6);
  return { major, x1, y1, x2, y2 };
});
const LED_R = 162;
const LED_CIRC = 2 * Math.PI * LED_R;
// A 90° arc over the top of the dial (205° to 295°), the part that shows above
// the tab panel.
const LED_START = 205;
const LED_DASH = `${(LED_CIRC * (90 / 360)).toFixed(1)} ${LED_CIRC.toFixed(1)}`;

function DatasheetBackdrop() {
  return (
    <div aria-hidden="true" className={styles.backdrop}>
      <div className={styles.scale} />
      <svg className={styles.dial} focusable="false" viewBox="0 0 440 440">
        <circle className={styles.ring} cx={DIAL_C} cy={DIAL_C} r={200} />
        <circle className={styles.ring} cx={DIAL_C} cy={DIAL_C} r={150} />
        <circle className={styles.ringDashed} cx={DIAL_C} cy={DIAL_C} r={118} />
        {DIAL_TICKS.map((t, i) => (
          <line className={t.major ? styles.tickMajor : styles.tick} key={i} x1={t.x1} x2={t.x2} y1={t.y1} y2={t.y2} />
        ))}
        <circle
          className={styles.led}
          cx={DIAL_C}
          cy={DIAL_C}
          r={LED_R}
          strokeDasharray={LED_DASH}
          transform={`rotate(${LED_START} ${DIAL_C} ${DIAL_C})`}
        />
      </svg>
    </div>
  );
}

/* ── Tab config ─────────────────────────────────────── */
const TABS = [
  { key: 'overview',     label: 'Overview',                  Icon: FiInfo       },
  { key: 'features',     label: 'Features',                  Icon: FiZap        },
  { key: 'applications', label: 'Applications',              Icon: FiGrid       },
  { key: 'specs',        label: 'Technical Specs',           Icon: FiBarChart2  },
  { key: 'performance',  label: 'Performance',               Icon: FiTrendingUp },
  { key: 'compliance',   label: 'Compliance',                Icon: FiShield     },
  { key: 'config',       label: 'Configurations',            Icon: FiSliders    },
  { key: 'docs',         label: 'Documentation & Resources', Icon: FiFileText   },
];

// The "Documentation & Resources" tab is hidden on every product page for now
// (30 Nov 2026). Its content stays in the product data; set to true to bring
// the tab back.
const SHOW_DOCS_TAB = false;

/* ════════════════════════════════════════════════════════
   ICON RESOLUTION
   ════════════════════════════════════════════════════════ */

/* Paragraph(s) shown under a tab heading: prefers `body` (array), falls back to `description` (string) */
function introText(sec) {
  if (sec?.body?.length) return sec.body;
  if (sec?.description) return [sec.description];
  return [];
}

function resolveIcon(text, rules, fallback = FiSettings) {
  const t = (text ?? '').toLowerCase();
  for (const rule of rules) {
    if (rule.match(t)) return rule.icon;
  }
  return fallback;
}

/* Shared by Features tab AND Overview card resolution */
const FEATURE_ICON_RULES = [
  { match: (t) => t.includes('display'),                                                     icon: FiMonitor     },
  { match: (t) => t.includes('precision'),                                                   icon: FiTarget      },
  { match: (t) => t.includes('knob') || t.includes('control') || t.includes('tuning'),      icon: FiSliders     },
  { match: (t) => t.includes('operation') || t.includes('simplif'),                         icon: FiSliders     },
  { match: (t) => t.includes('led') || t.includes('light'),                                 icon: FiSun         },
  { match: (t) => t.includes('immersion') || t.includes('inclination') || t.includes('adjustable'), icon: FiMove },
  { match: (t) => t.includes('standby') || t.includes('heat warning') || t.includes('residual'),    icon: FiThermometer },
  { match: (t) => t.includes('lift'),                                                        icon: FiMove        },
  { match: (t) => t.includes('glassware') || t.includes('space-saving'),                   icon: FiLayers      },
  { match: (t) => t.includes('safety') || t.includes('visibility'),                        icon: FiShield      },
  { match: (t) => t.includes('setup') || t.includes('flexible') || t.includes('adapt'),   icon: FiTool        },
  { match: (t) => t.includes('cost'),                                                        icon: FiDollarSign  },
];

const APPLICATION_ICON_RULES = [
  { match: (t) => t.includes('pharmaceutical'),                                               icon: FiTarget   },
  { match: (t) => t.includes('chemical research') || t.includes('organic synthesis'),        icon: FiActivity },
  { match: (t) => t.includes('academic') || t.includes('teaching'),                          icon: FiBookOpen },
  { match: (t) => t.includes('food and beverage') || t.includes('food & beverage'),          icon: FiCoffee  },
  { match: (t) => t.includes('environmental'),                                                icon: FiDroplet },
  { match: (t) => t.includes('biotech') || t.includes('life science'),                       icon: FiActivity },
];

/* category-based (exact equality on category string) */
const COMPLIANCE_ICON_RULES = [
  { match: (t) => t === 'certifications', icon: FiAward       },
  { match: (t) => t === 'safety',         icon: FiShield      },
  { match: (t) => t === 'quality',        icon: FiCheckCircle },
];

const CONFIG_ICON_RULES = [
  { match: (t) => t.includes('lift'),      icon: FiMove   },
  { match: (t) => t.includes('glassware'), icon: FiLayers },
  { match: (t) => t.includes('coating'),   icon: FiShield },
  { match: (t) => t.includes('accessor'),  icon: FiTool   },
];

/* Stats/KPI row: solvent evaporation rates, drive specs, etc. */
const METRIC_ICON_RULES = [
  { match: (t) => t.includes('torque trend'),                                                icon: FiTrendingUp },
  { match: (t) => t.includes('torque'),                                                       icon: FiZap        },
  { match: (t) => t.includes('viscosity'),                                                    icon: FiActivity   },
  { match: (t) => t.includes('gear') || t.includes('rpm') || t.includes('rotation') || t.includes('rotary') || t.includes('speed'), icon: FiRotateCw },
  { match: (t) => t.includes('toluene') || t.includes('acetone') || t.includes('ethanol') || t.includes('methanol') || t.includes('water') || t.includes('volume') || t.includes('capacity') || t.includes('flask'), icon: FiDroplet },
  { match: (t) => t.includes('usb') || t.includes('rs232') || t.includes('interface') || t.includes('plc') || t.includes('automation') || t.includes('lab 4.0') || t.includes('touch') || t.includes('display'), icon: FiMonitor },
  { match: (t) => t.includes('program') || t.includes('method') || t.includes('favourites') || t.includes('cleaning'), icon: FiSliders },
  { match: (t) => t.includes('protection') || /\bip\d{2}\b/.test(t),                          icon: FiShield     },
  { match: (t) => t.includes('weight'),                                                        icon: FiPackage    },
  { match: (t) => t.includes('shaft') || t.includes('chuck') || t.includes('kera-disk') || t.includes('plate'), icon: FiTool },
  { match: (t) => t.includes('power') || t.includes('voltage') || t.includes('input'),        icon: FiZap        },
  { match: (t) => t.includes('temperature') || t.includes('heating') || t.includes('bath'),   icon: FiThermometer },
  { match: (t) => t.includes('acoustic') || t.includes('pressure'),                            icon: FiVolume2    },
  { match: (t) => t.includes('warranty'),                                                      icon: FiAward      },
  { match: (t) => t.includes('stir'),                                                          icon: FiRotateCw   },
];

const DOCS_ICON_RULES = [
  { match: (t) => t.includes('brochure'),                                icon: FiDownload    },
  { match: (t) => t.includes('data sheet'),                              icon: FiFileText    },
  { match: (t) => t.includes('operating') || t.includes('instructions'), icon: FiBook        },
  { match: (t) => t.includes('safety'),                                  icon: FiShield      },
  { match: (t) => t.includes('chiller'),                                 icon: FiThermometer },
  { match: (t) => t.includes('vacuum'),                                  icon: FiWind        },
  { match: (t) => t.includes('declaration') || t.includes('conformity'), icon: FiAward      },
  { match: (t) => t.includes('nrtl'),                                    icon: FiAward       },
  { match: (t) => t.includes('continuous'),                              icon: FiClock       },
];

/* Derives a short display title from a plain application sentence */
function deriveAppTitle(sentence) {
  const t = sentence.toLowerCase();
  if (t.includes('pharmaceutical'))                               return 'Pharmaceutical labs';
  if (t.includes('chemical research') || t.includes('organic synthesis')) return 'Chemical research labs';
  if (t.includes('academic') || t.includes('teaching'))          return 'Academic & teaching labs';
  if (t.includes('food and beverage') || t.includes('food & beverage')) return 'Food & beverage testing';
  if (t.includes('environmental'))                                return 'Environmental labs';
  if (t.includes('biotech') || t.includes('life science'))       return 'Biotech & life science';
  const colonIdx = sentence.indexOf(':');
  if (colonIdx > -1) return sentence.slice(0, colonIdx).trim();
  return sentence.split('.')[0].trim();
}

/* ════════════════════════════════════════════════════════
   CARD COMPONENTS
   ════════════════════════════════════════════════════════ */

function IconCard({ title, description, items, icon: IconProp, badge }) {
  const Icon = IconProp ?? FiSettings;
  return (
    <div className="border border-line-light bg-parchment p-3.5 transition hover:border-red/30">
      <div className="mb-2 flex items-center gap-2">
        <span className="flex h-7 w-7 shrink-0 items-center justify-center bg-red/8 text-red">
          <Icon className="h-3.5 w-3.5" />
        </span>
        {badge && (
          <span className="ml-auto text-[10px] font-bold uppercase tracking-wide text-ink bg-parchment-alt px-2 py-0.5">
            {badge}
          </span>
        )}
      </div>
      <h3 className="font-semibold text-[13px] leading-snug text-black">{title}</h3>
      {description && <p className="mt-1 text-xs leading-5 text-black">{description}</p>}
      {items?.length > 0 && (
        <ul className="mt-2 space-y-1">
          {items.map((item, i) => (
            <li key={i} className="flex gap-2 text-xs leading-5 text-black">
              <span className="mt-1.5 h-1 w-1 shrink-0 bg-ink-soft" />
              <span><LeadText text={item} /></span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function PlainCard({ title, description, items }) {
  return (
    <div className="border border-line-light bg-parchment p-5 transition hover:border-line-light">
      <h3 className="font-semibold text-sm text-black mb-1">{title}</h3>
      {description && <p className="text-sm leading-6 text-black">{description}</p>}
      {items?.length > 0 && (
        <ul className="mt-2 space-y-1.5">
          {items.map((item, i) => (
            <li key={i} className="flex gap-2 text-xs text-black">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-ink-soft" />
              <span><LeadText text={item} /></span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function KPIRow({ kpis }) {
  if (!kpis?.length) return null;
  return (
    <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {kpis.map((k) => {
        const Icon = resolveIcon(k.label, METRIC_ICON_RULES, FiBarChart2);
        return (
          <div key={k.label} className="border border-line-light bg-parchment p-4 text-center transition hover:border-red/30">
            <span className="mx-auto mb-2 flex h-8 w-8 items-center justify-center bg-red/8 text-red">
              <Icon className="h-4 w-4" />
            </span>
            <div className="text-2xl font-semibold tracking-tight text-ink">{k.value}</div>
            <div className="mt-1 text-xs font-semibold uppercase tracking-widest text-black">{k.label}</div>
          </div>
        );
      })}
    </div>
  );
}

/* Titled tables, lists and paragraphs from a source document, in its order
   (e.g. operating modes, safety systems, a variants table). */
function ContentGroups({ groups }) {
  return (
    <div className="mt-6 space-y-6">
      {groups.map((group, groupIndex) => (
        <div key={group.title ?? groupIndex}>
          {group.title ? <h4 className="mb-2 text-sm font-semibold text-ink">{group.title}</h4> : null}
          {group.summary && (
            <p className="mb-3 border-l-2 border-red pl-3 text-sm leading-6 text-ink-soft">{group.summary}</p>
          )}
          {group.description && (
            <p className="mb-3 text-sm leading-7 text-black"><LeadText text={group.description} /></p>
          )}
          {group.body?.map((paragraph, paragraphIndex) => (
            <p className="mb-3 text-sm leading-7 text-black" key={paragraphIndex}><LeadText text={paragraph} /></p>
          ))}
          {/* A group holding both a list and a table shows the list first. */}
          {group.rows?.length > 0 && group.items?.length > 0 && (
            <ul className="mb-4 space-y-1.5">
              {group.items.map((item, itemIndex) => (
                <li className="flex gap-2 text-sm leading-6 text-black" key={itemIndex}>
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-red" />
                  {item && typeof item === 'object' ? (
                    <span>
                      {item.title && <strong className="font-semibold text-ink">{item.title}</strong>}
                      {item.title && item.text ? ' ' : null}
                      {item.text}
                    </span>
                  ) : <span><LeadText text={item} /></span>}
                </li>
              ))}
            </ul>
          )}
          {group.rows?.length > 0 && (
            <div className="overflow-x-auto border border-line-light">
              <table className="w-full min-w-[420px] border-collapse text-left text-sm">
                {group.columns?.length > 0 && (
                  <thead>
                    <tr className="bg-parchment-alt text-[11px] font-semibold uppercase tracking-wide text-ink-soft">
                      {group.columns.map((column) => <th className="px-4 py-2.5" key={column} scope="col">{column}</th>)}
                    </tr>
                  </thead>
                )}
                <tbody className="divide-y divide-line-light">
                  {group.rows.map((row) => (
                    <tr key={row.join('|')}>
                      {row.map((cell, index) => (
                        <td className={`px-4 py-2.5 text-black ${index === 0 ? 'font-medium' : ''}`} key={`${index}-${cell}`}>{cell}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          {group.items?.length > 0 && !group.rows?.length && (
            <ul className="space-y-1.5">
              {group.items.map((item, itemIndex) => (
                <li className="flex gap-2 text-sm leading-6 text-black" key={typeof item === 'string' ? item : itemIndex}>
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-red" />
                  {item && typeof item === 'object' ? (
                    <span>
                      {item.title && <strong className="font-semibold text-ink">{item.title}</strong>}
                      {item.title && item.text ? ' ' : null}
                      {item.text}
                    </span>
                  ) : <span><LeadText text={item} /></span>}
                </li>
              ))}
            </ul>
          )}
          {group.note && (
            <p className="mt-4 border border-line-light bg-parchment-alt p-4 text-xs leading-6 text-black">
              {group.note}
            </p>
          )}
        </div>
      ))}
    </div>
  );
}


/* A product video beside the specification table (opt-in: the specs
   section's `video` — { src, poster, label, note }). It plays muted on a loop;
   with reduced motion it waits on its first frame with controls instead. */
function SpecsVideo({ video, className = '' }) {
  const ref = useRef(null);
  useEffect(() => {
    const player = ref.current;
    if (!player || !window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    player.pause();
    player.controls = true;
  }, []);
  return (
    <figure className={`border border-line-light bg-white xl:sticky xl:top-32 ${className}`}>
      <video
        aria-label={video.label}
        autoPlay
        className="block aspect-video w-full bg-parchment-alt object-cover"
        loop
        muted
        playsInline
        poster={video.poster}
        preload="metadata"
        ref={ref}
        src={video.src}
      />
      {video.note ? <figcaption className="px-4 py-3 text-xs leading-5 text-ink-soft">{video.note}</figcaption> : null}
    </figure>
  );
}


/* ════════════════════════════════════════════════════════
   MAIN COMPONENT
   ════════════════════════════════════════════════════════ */

export default function ProductInfoTabs({ product, datasheet = false }) {
  const [active, setActive] = useState('overview');
  const lf = product.longForm ?? {};
  const storageKey = `inkarp-product-last-tab:${product.name ?? 'product'}`;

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

  const section = (key, eyebrow) => lf.sections?.find((s) => s.key === key || s.eyebrow === eyebrow);
  const sectionAny = (keys = [], eyebrows = []) =>
    lf.sections?.find((s) => keys.includes(s.key) || eyebrows.includes(s.eyebrow));

  // Flat-schema fallback: products without `longForm.sections` (e.g. the
  // newer Mettler Toledo pages) carry the same content as top-level fields
  // instead (`overview`, `performance`, `docs`). Synthesize an equivalent
  // section shape from those so the tabs show real content, not placeholders.
  const flatOverviewSec = product.overview && typeof product.overview === 'object'
    ? { body: product.overview.body ?? [], cards: [] }
    : undefined;
  const flatPerfSec = product.performance && typeof product.performance === 'object'
    ? product.performance
    : undefined;

  // Fall back to the first prose section — never the workflow section, whose
  // `steps` belong to the process cycle rather than the Overview tab.
  const overviewSec      = section('overview', 'Product overview')
    ?? lf.sections?.find((s) => !s.steps?.length)
    ?? flatOverviewSec;
  const keyFeaturesSec   = section('features', 'Key Features');
  const applicationsSec  = section('applications', 'Applications');
  const specsSec         = section('specs', 'Technical Specs');
  const perfSec          = section('performance', 'Performance') ?? flatPerfSec;
  const complianceSec    = section('certs', 'Quality and safety');
  const configSec        = sectionAny(['config', 'configuration'], ['Configuration', 'Configurations', 'Platform Capacity & Sample Compatibility', 'Platform Capacity / Sample Compatibility', 'Attachments', 'Platform Capacity']);
  const docsSec          = sectionAny(['docs'], ['Documentation', 'Documentation & Resources', 'Documentation and Resources']);
  const solventGuideSec  = section('solventGuide', 'Solvent setup guide');
  const glassSec         = section('glassware', 'Glassware guide');
  const configCards = configSec?.cards ?? configSec?.metrics?.map((item) => ({
    title: item.label,
    description: item.value,
  })) ?? [];
  const docsCards = docsSec?.cards ?? docsSec?.resources?.map((item) => ({
    title: item.title,
    description: item.description ?? item.note ?? item.type,
  })) ?? (Array.isArray(product.docs) ? product.docs.map((item) => ({
    title: item.label ?? item.title,
    description: item.description ?? item.type ?? item.note,
  })) : []);

  // A tab is only offered when it has something to show. Products carry very
  // different section sets, so an unconditional tab opens onto a bare heading
  // (e.g. the Labstation I size-configuration page had four empty tabs).
  const visibleTabs = TABS.filter(({ key }) => {
    switch (key) {
      case 'overview':     return !!(overviewSec?.body?.length || overviewSec?.cards?.length);
      case 'features':     return (product.features ?? []).length > 0;
      case 'applications': return (product.applications ?? []).length > 0;
      case 'specs':        return (product.technicalSpecs ?? []).length > 0;
      case 'performance':  return !!perfSec;
      case 'compliance':   return !!complianceSec?.cards?.length;
      case 'config':       return configCards.length > 0 || configSec?.groups?.length > 0;
      case 'docs':         return SHOW_DOCS_TAB && docsCards.length > 0;
      default:             return true;
    }
  });
  // Fall back to the first tab that actually exists — 'overview' itself can be hidden.
  const safeActive = visibleTabs.some((t) => t.key === active)
    ? active
    : (visibleTabs[0]?.key ?? 'overview');

  // One line saying what the open tab covers, when the content supplies one.
  const sectionForTab = {
    overview: overviewSec,
    features: keyFeaturesSec,
    applications: applicationsSec,
    specs: specsSec,
    performance: perfSec,
    compliance: complianceSec,
    config: configSec,
    docs: docsSec,
  };
  const activeSummary = sectionForTab[safeActive]?.tabSummary;

  /* ── Tab content ─────────────────────────────────── */
  const renderContent = () => {
    switch (safeActive) {

      /* ── 1. OVERVIEW ─────────────────────────────── */
      case 'overview':
        return (
          <div>
            {overviewSec?.subheading ? (
              <h3 className="text-lg font-semibold tracking-tight text-ink mb-4">{overviewSec.subheading}</h3>
            ) : null}
            {/* `intro` is one paragraph, or several when a source document has more than one before its bullets. */}
            {(Array.isArray(overviewSec?.intro) ? overviewSec.intro : overviewSec?.intro ? [overviewSec.intro] : []).map((text, i) => (
              <p key={`intro-${i}`} className="mb-5 text-sm leading-7 text-black">{text}</p>
            ))}
            {overviewSec?.body?.map((p, i) => {
              // `{ title, text }` items keep a source document's bold lead-in
              // exactly, with no separator character added between the two.
              if (p && typeof p === 'object') {
                return (
                  <p key={i} className="mb-4 flex items-start gap-3 text-sm leading-7 text-black">
                    <span className="mt-0.5 inline-flex size-6 shrink-0 items-center justify-center bg-parchment-alt text-red">
                      <FiCheckCircle aria-hidden="true" className="text-sm" />
                    </span>
                    <span>
                      {p.title && <strong className="font-semibold text-ink">{p.title}</strong>}
                      {p.title && p.text ? ' ' : null}
                      {p.text}
                    </span>
                  </p>
                );
              }
              // Match separator dashes without splitting hyphenated words.
              // `plainBody` keeps verbatim prose whole, where a mid-sentence
              // dash would otherwise turn half a sentence into a bold heading.
              const separator = overviewSec.plainBody ? null : /:|\s+[-\u2013\u2014]\s+/.exec(p);
              const heading = separator ? p.slice(0, separator.index) : null;
              const rest = separator ? p.slice(separator.index + separator[0].length) : p;
              return (
                <p key={i} className="mb-4 flex items-start gap-3 text-sm leading-7 text-black">
                  <span className="mt-0.5 inline-flex size-6 shrink-0 items-center justify-center bg-parchment-alt text-red">
                    <FiCheckCircle aria-hidden="true" className="text-sm" />
                  </span>
                  <span>
                    {heading && <strong className="font-semibold text-ink">{heading}</strong>}
                    {separator?.[0]}
                    {rest}
                  </span>
                </p>
              );
            })}
            {/* Prose a source document places after its overview bullets. */}
            {overviewSec?.paragraphs?.map((text, i) => (
              <p key={`paragraph-${i}`} className="mb-4 text-sm leading-7 text-black"><LeadText text={text} /></p>
            ))}
            {overviewSec?.cards?.length > 0 && overviewSec.cardsTitle ? (
              <h4 className="mt-6 text-sm font-semibold text-ink">{overviewSec.cardsTitle}</h4>
            ) : null}
            {overviewSec?.cards?.length > 0 && overviewSec.cardsIntro ? (
              <p className="mt-6 text-sm leading-6 text-ink-soft">{overviewSec.cardsIntro}</p>
            ) : null}
            {overviewSec?.cards?.length > 0 && (
              // Three cards sit in one row of three, so no empty fourth slot.
              <div className={`mt-5 grid gap-2.5 ${Math.min(overviewSec.cards.length, overviewSec.cardLimit ?? 4) === 3 ? 'md:grid-cols-3' : 'sm:grid-cols-2 lg:grid-cols-4'}`}>
                {overviewSec.cards.slice(0, overviewSec.cardLimit ?? 4).map((c) => (
                  <IconCard
                    key={c.title}
                    {...c}
                    icon={resolveIcon(c.title, FEATURE_ICON_RULES)}
                  />
                ))}
              </div>
            )}
          </div>
        );

      /* ── 2. FEATURES ─────────────────────────────── */
      case 'features':
        return (
          <div>
            <h3 className="text-lg font-semibold tracking-tight text-ink mb-4">
              {keyFeaturesSec?.title ?? 'Built around safe, visible and repeatable evaporation'}
            </h3>
            {introText(keyFeaturesSec).map((p, i) => (
              <p key={i} className="mb-5 text-sm leading-7 text-black">{keyFeaturesSec?.body?.length ? <LeadText text={p} /> : p}</p>
            ))}
            <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
              {/* Twelve by default; a section can opt in to more (`featureLimit`) when its source document lists more. */}
              {(product.features ?? []).slice(0, keyFeaturesSec?.featureLimit ?? 12).map((f, i) => {
                const isObject = f && typeof f === 'object';
                const colonIdx = isObject ? -1 : f.indexOf(':');
                const title       = isObject ? (f.title ?? '') : (colonIdx > -1 ? f.slice(0, colonIdx).trim() : f.trim());
                const description = isObject ? (f.description ?? '') : (colonIdx > -1 ? f.slice(colonIdx + 1).trim() : '');
                return (
                  <IconCard
                    key={isObject ? title || i : f}
                    title={title}
                    description={description}
                    items={isObject ? f.items : undefined}
                    icon={resolveIcon(title, FEATURE_ICON_RULES)}
                  />
                );
              })}
            </div>
            {keyFeaturesSec?.groups?.length > 0 && <ContentGroups groups={keyFeaturesSec.groups} />}
          </div>
        );

      /* ── 3. APPLICATIONS ─────────────────────────── */
      case 'applications':
        return (
          <div>
            <h3 className="text-lg font-semibold tracking-tight text-ink mb-4">
              {applicationsSec?.title ?? "Where it's used"}
            </h3>
            {introText(applicationsSec).map((p, i) => (
              <p key={i} className="mb-5 text-sm leading-7 text-black">{applicationsSec?.body?.length ? <LeadText text={p} /> : p}</p>
            ))}
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {(product.applications ?? []).map((app, i) => {
                const isObject = app && typeof app === 'object';
                const title = isObject ? (app.title ?? '') : deriveAppTitle(app);
                const description = isObject ? (app.description ?? '') : app;
                return (
                  <IconCard
                    key={i}
                    title={title}
                    description={description}
                    icon={resolveIcon(description, APPLICATION_ICON_RULES)}
                  />
                );
              })}
            </div>
          </div>
        );

      /* ── 4. SPECS ────────────────────────────────── */
      case 'specs':
        return (
          <div>
            <h3 className="text-lg font-semibold tracking-tight text-ink mb-4">
              {specsSec?.title ?? 'Technical specifications'}
            </h3>
            {introText(specsSec).map((p, i) => (
              <p key={i} className="mb-5 text-sm leading-7 text-black">{specsSec?.body?.length ? <LeadText text={p} /> : p}</p>
            ))}
            {/* With a product video, the table and the video sit side by side on wide screens (video first on narrow ones). */}
            {specsSec?.video?.src ? (
              <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_380px] xl:items-start">
                <div className="order-2 min-w-0 xl:order-1">
                  <TechnicalSpecsTable
                    columns={specsSec?.columns}
                    note={specsSec?.note ?? "Per published technical data for this model. Confirm details against the latest datasheet from Inkarp before ordering."}
                    specs={product.technicalSpecs ?? []}
                  />
                </div>
                <SpecsVideo className="order-1 mx-auto w-full max-w-xl xl:order-2" video={specsSec.video} />
              </div>
            ) : (
              <TechnicalSpecsTable
                columns={specsSec?.columns}
                note={specsSec?.note ?? "Per published technical data for this model. Confirm details against the latest datasheet from Inkarp before ordering."}
                specs={product.technicalSpecs ?? []}
              />
            )}
            {/* A second spec table in the source document (other columns), and lines after it. */}
            {specsSec?.groups?.length > 0 && <ContentGroups groups={specsSec.groups} />}
          </div>
        );

      /* ── 5. PERFORMANCE ──────────────────────────── */
      case 'performance':
        return (
          <div>
            <h3 className="text-lg font-semibold tracking-tight text-ink mb-4">
              {perfSec?.title ?? 'Evaporation performance'}
            </h3>
            {perfSec?.body?.map((p, i) => (
              <p key={i} className="mb-4 text-sm leading-7 text-black"><LeadText text={p} /></p>
            ))}
            <KPIRow kpis={perfSec?.metrics ?? lf.stats ?? []} />
            {perfSec?.utilityChecklist?.length > 0 && (
              <div className="mt-6 overflow-hidden border border-line-light bg-parchment">
                <dl className="divide-y divide-line-light">
                  {perfSec.columnHeaders && (
                    <div className="grid bg-parchment-alt px-5 py-2.5 text-[11px] font-semibold uppercase tracking-wide text-ink-soft sm:grid-cols-[0.45fr_0.55fr]">
                      <dt>{perfSec.columnHeaders.label}</dt>
                      <dd>{perfSec.columnHeaders.value}</dd>
                    </div>
                  )}
                  {perfSec.utilityChecklist.map((row) => (
                    <div key={row.label} className="grid px-5 py-3 text-sm sm:grid-cols-[0.45fr_0.55fr]">
                      <dt className="font-medium text-black">{row.label}</dt>
                      <dd className="text-black">{row.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}
            {perfSec?.groups?.length > 0 && <ContentGroups groups={perfSec.groups} />}
            {perfSec?.disclaimer && (
              <p className="mt-5 border border-line-light bg-parchment-alt p-4 text-xs leading-6 text-black">
                {perfSec.disclaimer}
              </p>
            )}
            {(product.simulator || solventGuideSec?.cards?.length > 0) && (
              <p className="mt-4 text-xs text-ink-soft">
                Use the{' '}
                {product.simulator && (
                  <a href="#simulator" className="font-semibold text-ink underline hover:text-red">distillation simulator</a>
                )}
                {product.simulator && solventGuideSec?.cards?.length > 0 && ' and the '}
                {solventGuideSec?.cards?.length > 0 && (
                  <a href="#solvents" className="font-semibold text-ink underline hover:text-red">solvent guide</a>
                )}
                {' '}below to explore performance.
              </p>
            )}
          </div>
        );

      /* ── 6. COMPLIANCE ───────────────────────────── */
      case 'compliance':
        return (
          <div>
            <h3 className="text-lg font-semibold tracking-tight text-ink mb-4">
              {complianceSec?.title ?? 'Quality, safety & certification'}
            </h3>
            {introText(complianceSec).map((p, i) => (
              <p key={i} className="mb-5 text-sm leading-7 text-black">{complianceSec?.body?.length ? <LeadText text={p} /> : p}</p>
            ))}
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {(complianceSec?.cards ?? []).map((c) => (
                <IconCard
                  key={c.title}
                  {...c}
                  icon={resolveIcon(c.category ?? '', COMPLIANCE_ICON_RULES)}
                />
              ))}
            </div>
            <p className="mt-4 text-xs text-ink-soft">
              See the related standards and certificates in{' '}
              <a href="#standards" className="font-semibold text-ink underline hover:text-red">Standards &amp; certificates</a>.
            </p>
          </div>
        );

      /* ── 7. CONFIGURATIONS ───────────────────────── */
      case 'config':
        return (
          <div>
            <h3 className="text-lg font-semibold tracking-tight text-ink mb-4">
              {configSec?.title ?? `Configure the ${product.name} around your workflow`}
            </h3>
            {introText(configSec).map((p, i) => (
              <p key={i} className="mb-5 text-sm leading-7 text-black">{configSec?.body?.length ? <LeadText text={p} /> : p}</p>
            ))}
            <div className="grid gap-3 sm:grid-cols-2">
              {configCards.map((c) => (
                <IconCard
                  key={c.title}
                  {...c}
                  icon={resolveIcon(c.title, CONFIG_ICON_RULES)}
                />
              ))}
            </div>
            {configSec?.groups?.length > 0 && <ContentGroups groups={configSec.groups} />}
            {configSec?.disclaimer && (
              <p className="mt-5 border border-line-light bg-parchment-alt p-4 text-xs leading-6 text-black">
                {configSec.disclaimer}
              </p>
            )}
            {(product.configWizard || glassSec?.cards?.length > 0 || product.pairing) && (
              <p className="mt-4 text-xs text-ink-soft">
                Not sure which to choose?{' '}
                {product.configWizard && (
                  <>Use the <a href="#config" className="font-semibold text-ink underline hover:text-red">configuration wizard</a>{glassSec?.cards?.length > 0 || product.pairing ? ', ' : '.'}</>
                )}
                {glassSec?.cards?.length > 0 && (
                  <>the <a href="#glassware" className="font-semibold text-ink underline hover:text-red">glassware guide</a>{product.pairing ? ' or ' : '.'}</>
                )}
                {product.pairing && (
                  <>the <a href="#pairing" className="font-semibold text-ink underline hover:text-red">vacuum &amp; chiller pairing helper</a> below.</>
                )}
              </p>
            )}
          </div>
        );

      /* ── 8. DOCS ─────────────────────────────────── */
      case 'docs': {
        return (
          <div>
            <h3 className="text-lg font-semibold tracking-tight text-ink mb-2">
              {docsSec?.title ?? 'Documentation & Resources'}
            </h3>
            {(introText(docsSec).length ? introText(docsSec) : ['Product and compliance documents for internal evaluation, purchase and safety review. Request any from Inkarp.']).map((p, i) => (
              <p key={i} className="mb-5 text-sm leading-7 text-black">{docsSec?.body?.length ? <LeadText text={p} /> : p}</p>
            ))}
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {docsCards.map((c) => {
                const DocIcon = resolveIcon(c.title, DOCS_ICON_RULES);
                return (
                  <div key={c.title} className="flex items-start gap-3 border border-line-light bg-parchment p-4 transition hover:border-line-light">
                    <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center bg-parchment-alt">
                      <DocIcon className="h-4 w-4 text-red" />
                    </div>
                    <div>
                      <div className="font-semibold text-sm text-black">{c.title}</div>
                      <div className="text-xs text-black mt-0.5">{c.description}</div>
                      {/* Every page with this tab carries the quote form (#booking). */}
                      <a
                        href="#booking"
                        className="mt-2 inline-block text-xs font-semibold text-ink underline hover:text-red"
                      >
                        Request →
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
            {docsSec?.ctaLabel && (
              <a
                className="mt-6 inline-flex items-center gap-2 border border-rose-200 bg-rose-50 px-5 py-2.5 text-sm font-semibold text-rose-700 transition hover:-translate-y-0.5 hover:bg-rose-100"
                href="#booking"
              >
                {docsSec.ctaLabel}
                <span aria-hidden="true">→</span>
              </a>
            )}
          </div>
        );
      }

      default:
        return null;
    }
  };

  // Nothing to tab through at all — skip the section rather than render an
  // empty header and an empty card.
  if (visibleTabs.length === 0) return null;

  // A source document's "at a Glance" lines are this block's heading and description:
  // they replace the "Product Information" heading and its one-line summary, so the
  // block doesn't show two headings and two descriptions. Only lines the content
  // supplies are used; a missing one is never filled in.
  const glanceTitle = overviewSec?.glanceTitle;
  const glanceDescription = overviewSec?.glanceDescription;
  let headerTitle = overviewSec?.title ?? 'Product at a glance';
  let headerDescription = overviewSec?.description ?? '';
  if (glanceTitle) {
    headerTitle = glanceTitle;
    headerDescription = glanceDescription || headerDescription;
  } else if (glanceDescription) {
    // Free-form docs keep the glance heading in `description` ("L-EOS™ at a Glance").
    headerTitle = overviewSec?.description || headerTitle;
    headerDescription = glanceDescription;
  }

  return (
    <section id="overview" className={`scroll-mt-32 border-b border-line-light bg-parchment px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16${datasheet ? ' relative' : ''}`}>
      {datasheet ? <DatasheetBackdrop /> : null}
      {/* Full width, like the hero above it (same px-4/6/8 padding), so the
          two line up edge to edge instead of this section sitting narrower. */}
      <div className={datasheet ? 'relative w-full' : 'w-full'}>

        <SectionHeader
          number="01"
          eyebrow={overviewSec?.eyebrow ?? 'Product information'}
          title={headerTitle}
          description={headerDescription}
        />

        {/* Pill tabs */}
        <div aria-label="Product information" className="mb-6 flex flex-wrap gap-2" role="tablist">
          {visibleTabs.map(({ key, label, Icon }) => (
            <button
              aria-controls="product-info-panel"
              aria-selected={safeActive === key}
              id={`product-info-tab-${key}`}
              key={key}
              onClick={() => setActive(key)}
              role="tab"
              type="button"
              className={`flex w-full items-center gap-1.5 border px-4 py-2 text-xs font-semibold transition sm:inline-flex sm:w-auto ${
                safeActive === key
                  ? 'border-black bg-red text-white'
                  : 'border-line-light bg-parchment text-black hover:border-line-light hover:text-black'
              }`}
            >
              <Icon aria-hidden="true" className={`h-3.5 w-3.5 ${safeActive === key ? '' : 'text-red'}`} />
              {label}
            </button>
          ))}
        </div>

        {/* Content card */}
        <div
          aria-labelledby={`product-info-tab-${safeActive}`}
          className="min-h-[300px] border border-line-light bg-white p-4 sm:p-6"
          id="product-info-panel"
          role="tabpanel"
          tabIndex={0}
        >
          {activeSummary && (
            <p className="mb-5 border-l-2 border-red pl-3 text-sm leading-6 text-ink-soft">
              {activeSummary}
            </p>
          )}
          {renderContent()}
        </div>

      </div>
    </section>
  );
}
