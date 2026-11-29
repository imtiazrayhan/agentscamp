declare global {
  interface Window {
    trimstats?: (...args: unknown[]) => void;
  }
}

/** Fire a TrimStats custom event; no-op during SSR or when the script never loaded (blocked / dev). */
export function track(
  name: string,
  params?: Record<string, string | number | boolean>,
) {
  if (typeof window === "undefined" || typeof window.trimstats !== "function") return;
  window.trimstats("event", name, params);
}
