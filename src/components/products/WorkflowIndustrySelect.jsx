"use client";

import { useRouter } from "next/navigation";
import { FiChevronDown } from "react-icons/fi";
import WorkflowIcon from "@/components/home/WorkflowIcon";
import { workflowIndustries } from "@/data/homeShowcase";

/**
 * Phones: the nine workflow industries as one dropdown instead of a stack of
 * buttons. Picking an industry opens its workflow page, or calls `onSelect`
 * when the page switches industries in place (the /workflows explorer).
 */
export default function WorkflowIndustrySelect({ activeCat, className = "", onSelect }) {
  const router = useRouter();

  return (
    <div className={className}>
      <label
        className="mb-2 block font-mono text-[11px] font-semibold uppercase tracking-wide text-ink-soft"
        htmlFor="workflow-industry"
      >
        Industry
      </label>
      <div className="relative">
        <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-red">
          <WorkflowIcon cat={activeCat} className="h-4 w-4" />
        </span>
        <select
          className="w-full appearance-none border border-red/40 bg-white py-3 pl-10 pr-10 text-sm font-semibold text-ink transition focus:border-red focus:outline-none focus-visible:ring-2 focus-visible:ring-red/30"
          id="workflow-industry"
          onChange={(event) =>
            onSelect ? onSelect(event.target.value) : router.push(`/workflows/${event.target.value}`)
          }
          value={activeCat}
        >
          {workflowIndustries.map((item) => (
            <option key={item.cat} value={item.cat}>
              {item.industry}
            </option>
          ))}
        </select>
        <FiChevronDown
          aria-hidden="true"
          className="pointer-events-none absolute right-3.5 top-1/2 size-4 -translate-y-1/2 text-red"
        />
      </div>
    </div>
  );
}
