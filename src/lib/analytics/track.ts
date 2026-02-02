import { AnalyticsEvent } from "./events";

interface AnalyticsProvider {
  track: (eventName: string, props?: Record<string, unknown>) => void;
  page: (name?: string, props?: Record<string, unknown>) => void;
}

// Console logger for development
const consoleProvider: AnalyticsProvider = {
  track: (eventName, props) => {
    if (process.env.NODE_ENV === "development") {
      console.info(`[Analytics] Track: ${eventName}`, props);
    }
  },
  page: (name, props) => {
    if (process.env.NODE_ENV === "development") {
      console.info(`[Analytics] Page view: ${name || "unknown"}`, props);
    }
  },
};

// PostHog-like adapter (example)
function createPostHogAdapter(): AnalyticsProvider | null {
  const provider = process.env.NEXT_PUBLIC_ANALYTICS_PROVIDER;
  const key = process.env.NEXT_PUBLIC_ANALYTICS_KEY;

  if (provider !== "posthog" || !key) {
    return null;
  }

  // In a real implementation, you'd initialize PostHog here
  // For this demo, we'll just use console logging
  return {
    track: (eventName, props) => {
      console.info(`[PostHog] Track: ${eventName}`, props);
      // posthog.capture(eventName, props);
    },
    page: (name, props) => {
      console.info(`[PostHog] Page view: ${name}`, props);
      // posthog.capture('$pageview', { ...props, $current_url: name });
    },
  };
}

let provider: AnalyticsProvider = consoleProvider;

// Initialize provider on client side
if (typeof window !== "undefined") {
  const externalProvider = createPostHogAdapter();
  if (externalProvider) {
    provider = externalProvider;
  }
}

export function track(
  eventName: AnalyticsEvent | string,
  props?: Record<string, unknown>
): void {
  try {
    provider.track(eventName, {
      ...props,
      timestamp: new Date().toISOString(),
    });
  } catch (err) {
    console.warn("[Analytics] Failed to track event:", err);
  }
}

export function trackPageView(
  pageName?: string,
  props?: Record<string, unknown>
): void {
  try {
    provider.page(pageName || window.location.pathname, {
      ...props,
      url: window.location.href,
      referrer: document.referrer,
    });
  } catch (err) {
    console.warn("[Analytics] Failed to track page view:", err);
  }
}
