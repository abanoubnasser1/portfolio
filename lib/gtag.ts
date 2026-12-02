type Gtag = (command: "event", eventName: string, params?: Record<string, unknown>) => void;

export function trackEvent(eventName: string, params?: Record<string, unknown>) {
  if (typeof window === "undefined") return;
  const gtag = (window as Window & { gtag?: Gtag }).gtag;
  gtag?.("event", eventName, params);
}
