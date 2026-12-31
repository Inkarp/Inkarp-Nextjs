import Link from "next/link";

/**
 * Says what a list of results is for: the words typed, the spelling searched for
 * instead (with a way back to the words typed), or the closest products.
 * That way back is a link (`exactHref`) or a button (`onExact`); left out when
 * neither is given.
 */
export default function SearchMatchNote({ closest, correctedTo, exactHref, onExact, query }) {
  if (closest) {
    return (
      <>
        No product matches all of <strong className="font-semibold text-ink">{query}</strong>. These come closest.
      </>
    );
  }
  if (!correctedTo) {
    return (
      <>
        Showing results for <strong className="font-semibold text-ink">{query}</strong>
      </>
    );
  }
  const exactLabel = `Search only for ${query}`;
  const exactClass = "font-semibold text-red underline-offset-4 outline-none hover:underline focus-visible:underline";
  return (
    <>
      Showing results for <strong className="font-semibold text-ink">{correctedTo}</strong>
      {exactHref ? (
        <>. <Link className={exactClass} href={exactHref} prefetch={false} scroll={false}>{exactLabel}</Link></>
      ) : onExact ? (
        <>. <button className={exactClass} onClick={onExact} type="button">{exactLabel}</button></>
      ) : null}
    </>
  );
}
