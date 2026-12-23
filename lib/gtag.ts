type Gtag = (command: "event", eventName: string, params?: Record<string, unknown>) => void;

// Sends an event to Google Analytics. Never pass names, phone numbers, emails
// or free text: only ids and fixed choices.
export function trackEvent(eventName: string, params?: Record<string, unknown>) {
  if (typeof window === "undefined") return;
  // Read the page now: the event may be sent after the visitor moved on.
  send(eventName, { page_path: window.location.pathname, ...params }, 20);
}

// The Analytics script loads after the page, so early events wait for it (up to 10 seconds).
function send(eventName: string, params: Record<string, unknown>, retries: number) {
  const gtag = (window as Window & { gtag?: Gtag }).gtag;
  if (gtag) gtag("event", eventName, params);
  else if (retries > 0) setTimeout(() => send(eventName, params, retries - 1), 500);
}
