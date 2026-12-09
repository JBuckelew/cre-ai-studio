// GA4 lead tracking. Fires a `generate_lead` event once a lead form submission
// has actually succeeded (entity saved / function returned OK). Mirrors the
// gtag polling + try/catch pattern in checkoutTracking.js so tracking can never
// break a form. Nothing here throws.

import { getAttribution } from "@/lib/attribution";
import { getFirstTouch, getVisitorId } from "@/lib/visitorTracking";

// Poll for window.gtag (15 tries, 300ms apart) then fire, matching
// checkoutTracking.js. The fire itself is wrapped in try/catch.
function whenGtagReady(fire) {
  const attempt = (tries) => {
    if (tries <= 0) return;
    if (typeof window !== "undefined" && typeof window.gtag === "function") {
      try {
        fire();
      } catch (e) {
        console.error("Lead tracking fire error:", e);
      }
    } else {
      setTimeout(() => attempt(tries - 1), 300);
    }
  };
  attempt(15);
}

/**
 * Flatten stored first-touch attribution into a record-friendly object.
 * Reads getAttribution() first, then getFirstTouch() as a fallback, and the
 * visitor id. Every field is a string, empty when missing. Never throws.
 */
export function getLeadAttribution() {
  try {
    const attr = getAttribution() || {};
    const ft = getFirstTouch() || {};
    return {
      first_touch_source: attr.utm_source || ft.utm_source || "",
      first_touch_medium: attr.utm_medium || ft.utm_medium || "",
      first_touch_campaign: attr.utm_campaign || ft.utm_campaign || "",
      first_touch_content: attr.utm_content || ft.utm_content || "",
      first_touch_referrer: attr.referrer || ft.referrer || "",
      first_touch_landing_page: attr.landing_page || ft.landing_path || "",
      visitor_id: getVisitorId() || "",
    };
  } catch (e) {
    return {
      first_touch_source: "",
      first_touch_medium: "",
      first_touch_campaign: "",
      first_touch_content: "",
      first_touch_referrer: "",
      first_touch_landing_page: "",
      visitor_id: "",
    };
  }
}

/**
 * Fire the GA4 `generate_lead` key event for a successful lead-form submission.
 * Call this only AFTER the record saved / the function returned OK — never on
 * form start and never in an error path. Safe to call even if gtag is not yet
 * loaded; it polls and gives up quietly. Never throws.
 *
 * @param {string} formName - snake_case form identifier (e.g. "training_inquiry")
 * @param {object} [extra]  - extra params merged into the event payload
 */
export function trackLeadSubmit(formName, extra = {}) {
  try {
    const attr = getAttribution() || {};
    whenGtagReady(() => {
      window.gtag("event", "generate_lead", {
        form_name: formName,
        lead_source: attr.utm_source || "direct",
        lead_medium: attr.utm_medium || "",
        lead_campaign: attr.utm_campaign || "",
        landing_page: attr.landing_page || "",
        ...extra,
      });
    });
  } catch (e) {
    // Never let tracking break a form.
  }
}
