import Link from "next/link";

// The events page through time, for the team: the show before (PMEC India
// 2026, the page as it was until 15 Dec 2026), the one live on /events now,
// and the one it moves on to by itself (Asia Labex, from 9 Jan 2027).
const STEPS = [
  { key: "previous", label: "Previous · PMEC India 2026", href: "/events-preview/pmec-2026" },
  { key: "now", label: "Now · Pharmalab Chem Expo", href: "/events" },
  { key: "next", label: "Next · Asia Labex", href: "/events-preview/expo-board" },
];

// Preview pages only (never on /events itself).
export default function EventsPreviewBar({ current, note }) {
  return (
    <div className="border-b border-dashed border-red/40 bg-red/[0.04]">
      <div className="mx-auto flex max-w-[1180px] flex-wrap items-center gap-x-4 gap-y-2 px-4 py-2.5 sm:px-6 lg:px-8">
        <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.16em] text-red">Preview · events page</span>
        <nav aria-label="Events page previews" className="flex flex-wrap gap-1.5">
          {STEPS.map((step) => (
            <Link
              aria-current={step.key === current ? "page" : undefined}
              className={`rounded-full border px-3 py-1 text-[12.5px] font-medium transition ${
                step.key === current ? "border-ink bg-ink text-white" : "border-line-light bg-white text-ink hover:border-ink/40"
              }`}
              href={step.href}
              key={step.key}
            >
              {step.label}
            </Link>
          ))}
        </nav>
        {note ? <p className="w-full text-[12.5px] text-ink-soft">{note}</p> : null}
      </div>
    </div>
  );
}
