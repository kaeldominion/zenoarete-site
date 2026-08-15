"use client";
import { useEffect } from "react";

declare global {
  interface Window {
    fbq: (...args: unknown[]) => void;
  }
}

/**
 * Meta pixel events for the outbound paths that still exist.
 *
 * Booking is no longer an outbound link, so InitiateCheckout cannot be bound
 * to an href any more. It is bound to the Book controls instead, which open
 * the Nusa Nova panel in place. The listener is delegated from the document
 * because the widget's own floating Book control is injected by a script that
 * has not necessarily run yet when this effect does.
 */
export default function PixelTracker() {
  useEffect(() => {
    document.querySelectorAll("a").forEach((link) => {
      const href = link.href || "";
      if (href.includes("airbnb.com")) {
        link.addEventListener("click", () =>
          window.fbq?.("track", "Lead", { content_name: "Book on Airbnb" })
        );
      } else if (href.includes("wa.me")) {
        link.addEventListener("click", () =>
          window.fbq?.("trackCustom", "WhatsAppClick")
        );
      }
    });

    const onClick = (event: MouseEvent) => {
      const target = (event.target as HTMLElement | null)?.closest("button");
      if (!target) return;
      const label = (target.textContent || "").toLowerCase();
      if (label.includes("book")) {
        window.fbq?.("track", "InitiateCheckout", { content_name: "Book Direct" });
      } else if (target.getAttribute("aria-label")?.toLowerCase().includes("whatsapp")) {
        window.fbq?.("trackCustom", "WhatsAppClick");
      }
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
  return null;
}
