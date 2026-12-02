import assert from "node:assert/strict";
import test from "node:test";

import {
  GA_MEASUREMENT_ID,
  LEAD_EVENTS,
  closestAnchor,
  eventNameForHref,
  formIdFromMessage,
  isAllowedGhlOrigin,
  isGhlFormSubmitMessage,
  leadEventParams,
  sendGaEvent,
} from "./leadTracking";

test("eventNameForHref maps tel: and mailto: case-insensitively", () => {
  assert.equal(eventNameForHref("tel:9529207535"), LEAD_EVENTS.clickToCall);
  assert.equal(eventNameForHref(" TEL:952-920-7535"), LEAD_EVENTS.clickToCall);
  assert.equal(eventNameForHref("mailto:ocrmail@hhs.gov"), LEAD_EVENTS.clickToEmail);
  assert.equal(eventNameForHref("MAILTO:hello@example.com"), LEAD_EVENTS.clickToEmail);
  assert.equal(eventNameForHref("/contact"), null);
  assert.equal(eventNameForHref("https://www.levittchiropracticcenter.com/"), null);
  assert.equal(eventNameForHref(""), null);
  assert.equal(eventNameForHref("telephone:9529207535"), null);
});

test("isAllowedGhlOrigin allowlists HighLevel hosts only", () => {
  assert.equal(isAllowedGhlOrigin("https://api.leadconnectorhq.com"), true);
  assert.equal(isAllowedGhlOrigin("https://stcdn.leadconnectorhq.com"), true);
  assert.equal(isAllowedGhlOrigin("https://link.msgsndr.com"), true);
  assert.equal(isAllowedGhlOrigin("https://services.msgsndr.com"), true);
  assert.equal(isAllowedGhlOrigin("https://forms.gohighlevel.com"), true);
  assert.equal(isAllowedGhlOrigin("https://www.levittchiropracticcenter.com"), false);
  assert.equal(isAllowedGhlOrigin("https://evil-leadconnectorhq.com"), false);
  assert.equal(isAllowedGhlOrigin("https://leadconnectorhq.com.evil.com"), false);
  assert.equal(isAllowedGhlOrigin("not a url"), false);
  assert.equal(isAllowedGhlOrigin(""), false);
});

test("isGhlFormSubmitMessage accepts known submit shapes and rejects chrome", () => {
  assert.equal(isGhlFormSubmitMessage({ type: "form_submit", source: "ghl-form" }), true);
  assert.equal(isGhlFormSubmitMessage({ type: "form-submit" }), true);
  assert.equal(isGhlFormSubmitMessage({ event: "formSubmitted" }), true);
  assert.equal(isGhlFormSubmitMessage({ action: "generate_lead" }), true);
  assert.equal(isGhlFormSubmitMessage({ event_name: "generate_lead" }), true);
  assert.equal(isGhlFormSubmitMessage({ eventName: "leadCollected" }), true);
  assert.equal(isGhlFormSubmitMessage(["form_submit", "gOVyxQpZhEh5JDPGljU0"]), true);
  assert.equal(isGhlFormSubmitMessage("form_submit"), true);

  assert.equal(isGhlFormSubmitMessage(["iframeLoaded"]), false);
  assert.equal(isGhlFormSubmitMessage(["fetch-query-params"]), false);
  assert.equal(isGhlFormSubmitMessage(["fetch-sticky-contacts"]), false);
  assert.equal(
    isGhlFormSubmitMessage(["set-sticky-contacts", "_ud", "{}", "loc", ""]),
    false,
  );
  assert.equal(isGhlFormSubmitMessage(["modify-parent-url", "/thanks"]), false);
  assert.equal(isGhlFormSubmitMessage({ type: "iframeLoaded" }), false);
  assert.equal(isGhlFormSubmitMessage({ event: "resize" }), false);
  assert.equal(isGhlFormSubmitMessage(null), false);
  assert.equal(isGhlFormSubmitMessage(undefined), false);
  assert.equal(isGhlFormSubmitMessage(42), false);
  assert.equal(isGhlFormSubmitMessage({}), false);
});

test("formIdFromMessage reads formId / form_id / id", () => {
  assert.equal(formIdFromMessage({ type: "form_submit", formId: "abc" }), "abc");
  assert.equal(formIdFromMessage({ type: "form_submit", form_id: "xyz" }), "xyz");
  assert.equal(formIdFromMessage({ type: "form_submit", id: "JKf5DJnpikVe68RzfV0T" }), "JKf5DJnpikVe68RzfV0T");
  assert.equal(formIdFromMessage(["form_submit", "abc"]), undefined);
});

test("leadEventParams include the measurement id and expected fields", () => {
  const call = leadEventParams(LEAD_EVENTS.clickToCall, { linkUrl: "tel:9529207535" });
  assert.equal(call.send_to, GA_MEASUREMENT_ID);
  assert.equal(call.event_category, "engagement");
  assert.equal(call.link_url, "tel:9529207535");

  const mail = leadEventParams(LEAD_EVENTS.clickToEmail, { linkUrl: "mailto:a@b.c" });
  assert.equal(mail.send_to, GA_MEASUREMENT_ID);
  assert.equal(mail.link_url, "mailto:a@b.c");

  const lead = leadEventParams(LEAD_EVENTS.generateLead, {
    formId: "gOVyxQpZhEh5JDPGljU0",
    method: "ghl_form",
  });
  assert.equal(lead.send_to, GA_MEASUREMENT_ID);
  assert.equal(lead.event_category, "lead");
  assert.equal(lead.method, "ghl_form");
  assert.equal(lead.form_id, "gOVyxQpZhEh5JDPGljU0");
});

test("sendGaEvent uses a typeof-function guard and does not throw", () => {
  assert.equal(sendGaEvent(undefined, LEAD_EVENTS.clickToCall, {}), false);
  assert.equal(sendGaEvent(null, LEAD_EVENTS.clickToCall, {}), false);
  assert.equal(sendGaEvent("gtag", LEAD_EVENTS.clickToCall, {}), false);

  const calls: unknown[] = [];
  const gtag = (...args: unknown[]) => {
    calls.push(args);
  };
  const params = leadEventParams(LEAD_EVENTS.clickToCall, { linkUrl: "tel:9529207535" });
  assert.equal(sendGaEvent(gtag, LEAD_EVENTS.clickToCall, params), true);
  assert.equal(calls.length, 1);
  assert.deepEqual(calls[0], ["event", "click_to_call", params]);
});

test("closestAnchor walks from a text node and ignores non-elements", () => {
  assert.equal(closestAnchor(null), null);
  assert.equal(closestAnchor("a" as unknown as EventTarget), null);
});
