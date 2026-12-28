import { useLayoutEffect, useRef } from "react";

/**
 * For forms whose thank-you message replaces the whole form. The page gets
 * much shorter at that moment, and on a phone the visitor would be left looking
 * at the footer. Put the returned ref on the thank-you box: as soon as it
 * replaces the form, the page moves to it, before the footer is ever shown.
 */
export default function useShowWhenSent(sent) {
  const ref = useRef(null);

  useLayoutEffect(() => {
    if (sent) ref.current?.scrollIntoView({ behavior: "instant", block: "center" });
  }, [sent]);

  return ref;
}
