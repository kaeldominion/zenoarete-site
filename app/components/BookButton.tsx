"use client";

import { openBooking } from "./NusaNovaWidget";

/**
 * A Book control that opens the Nusa Nova panel in place, rather than sending
 * the visitor to a third-party booking engine and losing them mid-journey.
 *
 * Takes the site's own button classes so it is indistinguishable from the
 * links it replaced.
 */
export default function BookButton({
  className,
  children,
}: {
  className: string;
  children: React.ReactNode;
}) {
  return (
    <button type="button" className={className} onClick={openBooking}>
      {children}
    </button>
  );
}
