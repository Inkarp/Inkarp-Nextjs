import { Fragment } from"react";
import NotFound from"@/app/not-found";
import FlipbookPage from"@/components/catalystcue/FlipbookPage";
import {
  getCatalystCardBySlug,
  getCatalystPath,
  getCatalystPdfPath,
} from"@/data/catalystCue";
import { getCatalystCueContents } from"@/data/catalystCueContents";
import { buildDynamicMetadata } from"@/data/pageSeo";

function slugFromParams(params) {
  const slugParts = Array.isArray(params?.slug) ? params.slug : [];
  return decodeURIComponent(slugParts.join("/")).replace(/\.pdf$/i,"");
}

// The issue's theme is its slug ("Transformative-Tools-Aiding-Biotherapies"),
// which keeps each issue's description distinct until a written one is added.
function issueDescription(card) {
  if (card.metaDescription) return card.metaDescription;
  const theme = card.slug.replace(/-/g," ");
  return `${card.title}: ${theme}. Read this issue of CATALYSTCue, the scientific magazine by Inkarp Instruments, online.`;
}

function Lines({ lines }) {
  return lines.map((line, index) => (
    <Fragment key={line}>
      {index ? <br /> : null}
      {line}
    </Fragment>
  ));
}

// The issue's contents page and editor's letter, as printed in its PDF.
function IssueText({ text }) {
  const { contents, editor } = text;
  return (
    <>
      <h2>Contents</h2>
      {contents.map((group) => (
        <section key={group.section}>
          <h3>{group.section}</h3>
          {group.items.length ? (
            <ul>
              {group.items.map((entry) => (
                <li key={entry.title}>
                  <Lines lines={[entry.title, ...(entry.lines ?? [])]} />
                </li>
              ))}
            </ul>
          ) : null}
        </section>
      ))}
      <h2>{editor.heading}</h2>
      {editor.subheading ? <p>{editor.subheading}</p> : null}
      {editor.greeting ? <p>{editor.greeting}</p> : null}
      {editor.paragraphs.map((paragraph, index) =>
        typeof paragraph ==="string" ? (
          <p key={index}>{paragraph}</p>
        ) : (
          <ul key={index}>
            {paragraph.list.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        ),
      )}
      <p>
        <Lines lines={editor.signoff} />
      </p>
    </>
  );
}

export async function generateMetadata({ params }) {
  const resolvedParams = await params;
  const slug = slugFromParams(resolvedParams);
  const card = getCatalystCardBySlug(slug);
  if (!card) return { title:"Page not found - Inkarp Instruments", robots: { index: false, follow: true } };

  return buildDynamicMetadata({
    path: getCatalystPath(card),
    title: card.metaTitle || card.title,
    description: issueDescription(card),
    keywords: card.keywords ||"CATALYSTCue, Inkarp, Scientific Magazine",
  });
}

export default async function CatalystFlipbook({ params }) {
  const resolvedParams = await params;
  const slug = slugFromParams(resolvedParams);
  const card = getCatalystCardBySlug(slug);
  // Drawn here, not with notFound(): that sends an empty page, white until the
  // scripts have run, without the page loader.
  if (!card) return <NotFound />;
  const issueText = getCatalystCueContents(card.slug);

  return (
    <>
      {/* The reader below mounts in the browser only, so the issue's title,
          summary, contents and editor's letter are rendered here for search
          engines and screen readers. */}
      <div className="sr-only">
        <h1>{card.title}</h1>
        <p>{issueDescription(card)}</p>
        {issueText ? <IssueText text={issueText} /> : null}
      </div>
      <FlipbookPage file={getCatalystPdfPath(slug)} title={card.title} />
    </>
  );
}
