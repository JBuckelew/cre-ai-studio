// First-party visitor identity + first-touch attribution.
// The visitor id is the client_reference_id fallback when the _ga cookie is
// unavailable (blocked, or GA not loaded yet). All storage access is wrapped
// in try/catch so a blocked localStorage never breaks checkout.

const VID_KEY = "cais_vid";
const FIRST_TOUCH_KEY = "cais_first_touch";
const FIRST_TOUCH_FIELDS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "referrer",
  "landing_path",
  "timestamp",
];

export function getVisitorId() {
  try {
    const existing = localStorage.getItem(VID_KEY);
    if (existing && /^v-[A-Za-z0-9-]{1,57}$/.test(existing)) return existing;
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
    let id = "v-";
    for (let i = 0; i < 24; i += 1) {
      id += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    localStorage.setItem(VID_KEY, id);
    return id;
  } catch (e) {
    return null;
  }
}

export function captureFirstTouch() {
  try {
    if (localStorage.getItem(FIRST_TOUCH_KEY)) return;
    const params = new URLSearchParams(window.location.search);
    const data = {
      utm_source: params.get("utm_source"),
      utm_medium: params.get("utm_medium"),
      utm_campaign: params.get("utm_campaign"),
      utm_content: params.get("utm_content"),
      referrer: document.referrer || null,
      landing_path: window.location.pathname,
      timestamp: new Date().toISOString(),
    };
    localStorage.setItem(FIRST_TOUCH_KEY, JSON.stringify(data));
  } catch (e) {}
}

export function getFirstTouch() {
  try {
    const raw = localStorage.getItem(FIRST_TOUCH_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (e) {
    return null;
  }
}

export function trackBeginCheckout(link) {
  try {
    if (typeof window.gtag !== "function") return;
    const firstTouch = getFirstTouch() || {};
    const payload = { visitor_id: getVisitorId(), link };
    FIRST_TOUCH_FIELDS.forEach((key) => {
      if (firstTouch[key] != null) payload[key] = firstTouch[key];
    });
    window.gtag("event", "begin_checkout", payload);
  } catch (e) {}
}