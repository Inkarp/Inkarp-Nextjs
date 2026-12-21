'use client';
import { useMemo, useState } from 'react';
import LeadText from '../../sections/LeadText';
import s from './core.module.css';

// The FAQ of every product page (the look reviewed on Hei-VAP Core): the same questions,
// search, categories and closing line as FAQSection. Heading, intro, search
// and categories stay in view on the left; the questions open on the right.

const CATEGORIES = [
  { key: 'all', label: 'All' },
  { key: 'capability', label: 'Capability' },
  { key: 'glassware', label: 'Glassware & accessories' },
  { key: 'safety', label: 'Safety' },
  { key: 'service', label: 'Service' },
  { key: 'pricing', label: 'Pricing' },
];

// FAQSection's own sorting, so each question lands in the same category.
function getCategory(faq) {
  const text = `${faq.question} ${faq.answer}`.toLowerCase();
  if (text.includes('price') || text.includes('cost') || text.includes('quote')) return 'pricing';
  if (text.includes('glassware') || text.includes('condenser') || text.includes('pump') || text.includes('chiller')) return 'glassware';
  if (text.includes('safe') || text.includes('heat') || text.includes('protection') || text.includes('lock')) return 'safety';
  if (text.includes('install') || text.includes('service') || text.includes('india') || text.includes('demo')) return 'service';
  return 'capability';
}

export default function CoreFAQ({ faqs = [], productName, intro, title }) {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const enriched = useMemo(() => faqs.map((faq) => ({ ...faq, category: getCategory(faq) })), [faqs]);

  if (!faqs.length) return null;

  const query = search.trim().toLowerCase();
  const filtered = enriched.filter((faq) => (category === 'all' || faq.category === category)
    && (!query || faq.question.toLowerCase().includes(query) || faq.answer.toLowerCase().includes(query)));

  return (
    <section className={`scroll-mt-32 ${s.section} ${s.white}`} id="faq">
      <div className="mx-auto w-full max-w-[1180px] px-4 sm:px-6 lg:px-8">
        <div className={s.split}>
          <div className={`${s.aside} ${s.asideKeep}`}>
            <span className={s.eyebrow}>FAQ</span>
            <h2 className={s.title}>{title ?? 'Frequently asked questions'}</h2>
            <p className={s.lead}>{intro ?? 'Direct answers for product capability, configuration, pricing, installation and service discussions.'}</p>
            <label className={s.search}>
              <span className="sr-only">Search questions</span>
              <input onChange={(e) => setSearch(e.target.value)} placeholder="Search questions..." type="search" value={search} />
            </label>
            <div aria-label="Filter questions by category" className={s.filters} role="group">
              {CATEGORIES.map((item) => (
                <button aria-pressed={category === item.key} className={s.filter} key={item.key} onClick={() => setCategory(item.key)} type="button">
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <div className={s.panel}>
            {filtered.length > 0 ? (
              <div className={s.rows} style={{ marginTop: 0 }}>
                {filtered.map((faq) => (
                  <details className={`${s.row} ${s.reveal}`} key={`${faq.category}-${faq.question}`}>
                    <summary>{faq.question}</summary>
                    <p><LeadText text={faq.answer} /></p>
                  </details>
                ))}
              </div>
            ) : (
              <div className={s.empty}>
                <p>No questions match your search.</p>
                <div>
                  <button onClick={() => { setSearch(''); setCategory('all'); }} type="button">Clear filters</button>
                  <a href="#booking">Ask us directly</a>
                </div>
              </div>
            )}

            <div className={s.ask}>
              <p>
                <strong>Have a question not listed here?</strong>
                Contact Inkarp for detailed technical discussions about {productName ?? 'this product'} and configurations.
              </p>
              <a className={s.askLink} href="#booking">Ask Inkarp →</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
