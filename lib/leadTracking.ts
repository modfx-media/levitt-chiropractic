/**
 * Pure helpers for on-site lead events (GA4 G-VSMZZ4S2JN).
 * No DOM writes. Safe to import from a client component.
 */

export const GA_MEASUREMENT_ID = "G-VSMZZ4S2JN";

export const LEAD_EVENTS = {
  clickToCall: "click_to_call",
  clickToEmail: "click_to_email",
  generateLead: "generate_lead",
} as const;

export type LeadEventName =
  (typeof LEAD_EVENTS)[keyof typeof LEAD_EVENTS];

const GHL_SUBMIT_TOKENS = [
  "form_submit",
  "form-submit",
  "formsubmitted",
  "form-submitted",
  "submit_form",
  "submit-form",
  "generate_lead",
  "generate-lead",
  "leadcollected",
  "lead_collected",
  "lead-collected",
] as const;

const GHL_HOST_SUFFIXES = [
  "leadconnectorhq.com",
  "msgsndr.com",
  "gohighlevel.com",
] as const;

function normalizeHref(href: string): string {
  return href.replace(/^\s+/, "").toLowerCase();
}

/** Returns the GA4 event name for a tel: or mailto: href, otherwise null. */
export function eventNameForHref(href: string): "click_to_call" | "click_to_email" | null {
  if (typeof href !== "string" || href.length === 0) return null;
  const trimmed = normalizeHref(href);
  if (trimmed.indexOf("tel:") === 0) return LEAD_EVENTS.clickToCall;
  if (trimmed.indexOf("mailto:") === 0) return LEAD_EVENTS.clickToEmail;
  return null;
}

export function isAllowedGhlOrigin(origin: string): boolean {
  if (typeof origin !== "string" || origin.length === 0) return false;
  let hostname = "";
  try {
    hostname = new URL(origin).hostname.toLowerCase();
  } catch {
    return false;
  }
  if (!hostname) return false;
  for (let i = 0; i < GHL_HOST_SUFFIXES.length; i++) {
    const host = GHL_HOST_SUFFIXES[i];
    if (hostname === host || hostname.slice(-(host.length + 1)) === "." + host) {
      return true;
    }
  }
  return false;
}

function tokenFromUnknown(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const t = value.trim().toLowerCase().replace(/\s+/g, "_");
  return t.length > 0 ? t : null;
}

function isSubmitToken(token: string): boolean {
  for (let i = 0; i < GHL_SUBMIT_TOKENS.length; i++) {
    if (token === GHL_SUBMIT_TOKENS[i]) return true;
  }
  return false;
}

function objectHasSubmitSignal(data: Record<string, unknown>): boolean {
  const keys = ["type", "event", "action", "name", "eventType", "event_name", "eventName"];
  for (let i = 0; i < keys.length; i++) {
    const token = tokenFromUnknown(data[keys[i]]);
    if (token && isSubmitToken(token)) return true;
  }
  if (data.source === "ghl-form" && data.type != null) {
    const token = tokenFromUnknown(data.type);
    if (token && isSubmitToken(token)) return true;
  }
  return false;
}

/**
 * True when a window "message" payload looks like a HighLevel form submit.
 * Does not treat iframe chrome (iframeLoaded, fetch-query-params,
 * set-sticky-contacts, modify-parent-url) as a lead.
 */
export function isGhlFormSubmitMessage(data: unknown): boolean {
  if (data == null) return false;
  if (typeof data === "string") {
    const token = tokenFromUnknown(data);
    return token ? isSubmitToken(token) : false;
  }
  if (Array.isArray(data)) {
    if (data.length === 0) return false;
    const token = tokenFromUnknown(data[0]);
    return token ? isSubmitToken(token) : false;
  }
  if (typeof data === "object") {
    return objectHasSubmitSignal(data as Record<string, unknown>);
  }
  return false;
}

export function formIdFromMessage(data: unknown): string | undefined {
  if (data == null || typeof data !== "object") return undefined;
  const record = (Array.isArray(data) ? null : data) as Record<string, unknown> | null;
  if (!record) return undefined;
  const raw = record.formId ?? record.form_id ?? record.id;
  return typeof raw === "string" && raw.trim() ? raw.trim() : undefined;
}

export function leadEventParams(
  eventName: LeadEventName,
  details?: { linkUrl?: string; formId?: string; method?: string },
): Record<string, string> {
  const params: Record<string, string> = {
    send_to: GA_MEASUREMENT_ID,
  };
  if (eventName === LEAD_EVENTS.clickToCall || eventName === LEAD_EVENTS.clickToEmail) {
    params.event_category = "engagement";
    if (details && typeof details.linkUrl === "string" && details.linkUrl) {
      params.link_url = details.linkUrl;
    }
  }
  if (eventName === LEAD_EVENTS.generateLead) {
    params.event_category = "lead";
    params.method = (details && details.method) || "ghl_form";
    if (details && typeof details.formId === "string" && details.formId) {
      params.form_id = details.formId;
    }
  }
  return params;
}

export function sendGaEvent(
  gtag: unknown,
  eventName: LeadEventName,
  params: Record<string, string>,
): boolean {
  if (typeof gtag !== "function") return false;
  if (typeof eventName !== "string" || eventName.length === 0) return false;
  gtag("event", eventName, params);
  return true;
}

export function closestAnchor(target: EventTarget | null): HTMLAnchorElement | null {
  if (target == null || typeof target !== "object") return null;
  const node = target as Node;
  if (typeof node.nodeType !== "number") return null;
  let el: Element | null = null;
  if (node.nodeType === 1) {
    el = node as Element;
  } else if (typeof (node as Node).parentElement !== "undefined") {
    el = node.parentElement;
  }
  if (el == null || typeof el.closest !== "function") return null;
  return el.closest("a");
}
