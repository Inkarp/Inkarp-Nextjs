"use client";

import Image from "next/image";
import Link from "next/link";
import { useSyncExternalStore } from "react";
import { LuFlaskConical } from "react-icons/lu";
import { expoStatus, expoStatusLabel } from "@/data/expoShows";

// The minute, read on the client only (null in the server HTML), so a day
// count never bakes the build date into the page or mismatches on hydration.
export function subscribeMinute(onChange) {
  const timer = window.setInterval(onChange, 30000);
  return () => window.clearInterval(timer);
}
const minuteNow = () => Math.floor(Date.now() / 60000);

// The current minute as a timestamp, null in the server HTML.
export function useMinute() {
  const minute = useSyncExternalStore(subscribeMinute, minuteNow, () => null);
  return minute == null ? null : minute * 60000;
}

export function useExpoStatus(show) {
  const now = useMinute();
  return now == null ? null : expoStatus(show, now);
}

export function useExpoStatusLabel(show) {
  return expoStatusLabel(useExpoStatus(show));
}

// A display item's link, or null: product pages on this site open in place,
// Being's own site in a new tab.
export function ItemLink({ item, className, children, ...rest }) {
  if (!item.href) return null;
  if (/^https?:/.test(item.href)) {
    return (
      <a className={className} href={item.href} rel="noopener noreferrer" target="_blank" {...rest}>
        {children}
      </a>
    );
  }
  return (
    <Link className={className} href={item.href} {...rest}>
      {children}
    </Link>
  );
}

// The item's photo, its brand logo, or a lab icon when there is neither.
export function ItemVisual({ item, sizes = "160px", iconClassName = "size-8 text-ink-soft/60" }) {
  if (!item.image) {
    return (
      <span className="grid h-full w-full place-items-center">
        <LuFlaskConical aria-hidden="true" className={iconClassName} />
      </span>
    );
  }
  return (
    <Image
      alt={item.logo ? `${item.brand} logo` : `${item.brand} ${item.name}`}
      className={item.logo ? "object-contain p-[18%]" : "object-contain p-[6%]"}
      fill
      sizes={sizes}
      src={item.image}
    />
  );
}
