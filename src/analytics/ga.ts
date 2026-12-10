export type AnalyticsEventParams = Record<string, string | number | boolean>;

interface WindowWithGtag extends Window {
  gtag?: (
    command: "event" | "config" | "js",
    target: string | Date,
    params?: AnalyticsEventParams,
  ) => void;
}

/**
 * Fires a zero-PII Google Analytics 4 event when `window.gtag` is active.
 * Safely no-ops on local dev, preview URLs, unconfigured builds, or ad-blocked browsers.
 */
export function trackEvent(eventName: string, params?: AnalyticsEventParams): void {
  if (typeof window === "undefined") return;
  const gtag = (window as WindowWithGtag).gtag;
  if (typeof gtag !== "function") return;

  try {
    gtag("event", eventName, params);
  } catch {
    // Non-blocking: analytics must never break landing interactions.
  }
}
