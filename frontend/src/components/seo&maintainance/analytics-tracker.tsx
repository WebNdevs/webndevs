"use client";

import { useEffect } from "react";
import { trackEvent } from "@/data/analytics";

/** Delegated click listener for tel:, mailto:, and primary consultation CTAs across server components. */
export function AnalyticsClickTracker() {
  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const anchor = target?.closest("a") as HTMLAnchorElement | null;
      if (!anchor) return;

      const href = anchor.getAttribute("href") || "";
      if (href.startsWith("tel:")) {
        trackEvent("phone_click", { phone: href.slice(4) });
      } else if (href.startsWith("mailto:")) {
        trackEvent("email_click", { email: href.slice(7) });
      } else if (href === "#get-started" || href.startsWith("/contact")) {
        trackEvent("cta_click", {
          href,
          label: anchor.textContent?.trim() || "cta",
        });
      }
    };

    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, []);

  return null;
}
