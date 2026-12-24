// Session-scoped marketing labels only. Never copy raw URLs, click IDs or free text.
const codes = /^(gy_(office|fleet|build|carpet|deep|pressure|fabric|facility|mobile|grounds|floor|equipment)|gbp|gbp_profile)$/;
export function inbound() {
  const empty = { origin: "Unknown", campaign: "" };
  try {
    const q = new URLSearchParams(location.search);
    const src = q.get("utm_source")?.toLowerCase();
    const ref = document.referrer ? new URL(document.referrer).hostname : "";
    const label = q.get("utm_campaign") || "";
    const campaign = codes.test(label) ? label : "";
    const origin = src === "google" && q.get("utm_medium") === "cpc" || q.has("gclid") ? "Google Ads"
      : src === "google" && (campaign === "gbp_profile" || campaign === "gbp") ? "Google Maps"
      : src === "instagram" || /(^|\.)instagram\.com$/.test(ref) ? "Instagram"
      : src === "facebook" || /(^|\.)facebook\.com$/.test(ref) ? "Facebook"
      : src === "chatgpt.com" || /(^|\.)(chatgpt\.com|perplexity\.ai|gemini\.google\.com|copilot\.microsoft\.com)$/.test(ref) ? "AI search"
      : /(^|\.)google\.(com|gy|co\.gy)$/.test(ref) && !src ? "Google organic" : "";
    const key = "cdcs-entry-v1";
    const saved = JSON.parse(sessionStorage.getItem(key) || "null");
    if (saved && Date.now()-saved.at < 1800000 && typeof saved.origin === "string" &&
        ["Google Ads","Google Maps","Instagram","Facebook","AI search","Google organic"].includes(saved.origin))
      return {origin:String(saved.origin),campaign:codes.test(saved.campaign)?String(saved.campaign):""};
    if (!origin) return empty;
    sessionStorage.setItem(key, JSON.stringify({origin,campaign,at:Date.now()}));
    return {origin,campaign};
  } catch { return empty; }
}
export function entryLabel() {
  const {origin,campaign}=inbound();
  return [origin,campaign].filter(Boolean).join(" / ");
}
