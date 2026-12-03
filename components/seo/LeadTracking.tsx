"use client";

import { useEffect } from "react";

import {
  LEAD_EVENTS,
  closestAnchor,
  eventNameForHref,
  formIdFromMessage,
  isAllowedGhlOrigin,
  isGhlFormSubmitMessage,
  leadEventParams,
  sendGaEvent,
} from "@/lib/leadTracking";

type GtagFn = (...args: unknown[]) => void;

function windowGtag(): unknown {
  if (typeof window === "undefined") return undefined;
  const w = window as Window & { gtag?: GtagFn };
  return w.gtag;
}

export function LeadTracking() {
  useEffect(() => {
    if (typeof window === "undefined" || typeof document === "undefined") {
      return;
    }

    let lastLeadAt = 0;
    let lastLeadKey = "";

    const onClick = (event: MouseEvent) => {
      const anchor = closestAnchor(event.target);
      if (!anchor || typeof anchor.getAttribute !== "function") return;
      const href = anchor.getAttribute("href");
      if (typeof href !== "string") return;
      const eventName = eventNameForHref(href);
      if (!eventName) return;
      sendGaEvent(windowGtag(), eventName, leadEventParams(eventName, { linkUrl: href }));
    };

    const onMessage = (event: MessageEvent) => {
      if (typeof event.origin !== "string" || !isAllowedGhlOrigin(event.origin)) {
        return;
      }
      if (!isGhlFormSubmitMessage(event.data)) return;

      const formId = formIdFromMessage(event.data);
      const key = formId || event.origin;
      const now = Date.now();
      if (key === lastLeadKey && now - lastLeadAt < 2000) return;
      lastLeadKey = key;
      lastLeadAt = now;

      sendGaEvent(
        windowGtag(),
        LEAD_EVENTS.generateLead,
        leadEventParams(LEAD_EVENTS.generateLead, {
          formId,
          method: "ghl_form",
        }),
      );
    };

    document.addEventListener("click", onClick, true);
    window.addEventListener("message", onMessage);

    return () => {
      document.removeEventListener("click", onClick, true);
      window.removeEventListener("message", onMessage);
    };
  }, []);

  return null;
}
