"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/** Tells the page loader (pageLoaderScript.js) that this page is in place and working. */
export default function PageLoaderSignal() {
  const pathname = usePathname();

  useEffect(() => {
    window.__pageLoader?.arrive();
  }, [pathname]);

  return null;
}
