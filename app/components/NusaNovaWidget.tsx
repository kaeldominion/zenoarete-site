"use client";

import { useEffect } from "react";

/** Villa Zeno Arete's managed property in the Nusa Nova admin. */
export const PROPERTY_ID = "31000000-0000-4000-8000-000000000002";

// Overridable so the integration can be exercised against a local or preview
// Nusa Nova. The panel is served from wherever this script came from, so
// pointing this at localhost also points the panel there — without it the only
// place to test a change to this integration is production.
const EMBED_SRC =
  process.env.NEXT_PUBLIC_NUSANOVA_EMBED_SRC || "https://www.nusanova.co/embed/v1.js";

declare global {
  interface Window {
    __nusanovaEmbedLoaded?: boolean;
    NusaNova?: {
      open: (villaId?: string) => void;
      close: () => void;
    };
  }
}

/**
 * Loads the Nusa Nova booking widget once for the whole site.
 *
 * The loader renders its own floating Book and WhatsApp controls and the modal
 * they open, so nothing here draws booking UI. That is deliberate: every
 * property's widget should look and behave the same, and anything rebuilt on
 * this side would drift from it. Allowed domains, theme, accent and whether
 * the WhatsApp control appears are all configured per property in the Nusa
 * Nova admin.
 */
export default function NusaNovaWidget() {
  useEffect(() => {
    if (document.querySelector(`script[src="${EMBED_SRC}"]`)) return;
    const script = document.createElement("script");
    script.src = EMBED_SRC;
    script.defer = true;
    script.setAttribute("data-nusanova-property", PROPERTY_ID);
    document.body.appendChild(script);
  }, []);

  return null;
}

/** Opens the booking panel, for the site's own Book controls. */
export function openBooking() {
  // The script is deferred, so a very early click can land before it runs.
  // Poll briefly rather than dropping the click on the floor.
  let tries = 0;
  const attempt = () => {
    if (window.NusaNova) {
      window.NusaNova.open();
      return;
    }
    if (tries++ < 40) window.setTimeout(attempt, 100);
  };
  attempt();
}
