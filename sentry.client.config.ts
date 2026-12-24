import * as Sentry from "@sentry/nextjs";

Sentry.init({
  dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,

  // Only send errors in production
  enabled: process.env.NODE_ENV === "production",

  // Sample 100% of errors (MindM8 is low-traffic)
  tracesSampleRate: 0.1,

  // Filter out noise
  ignoreErrors: [
    // Browser extensions
    /ResizeObserver loop/,
    // Network errors from user's connection
    /Failed to fetch/,
    /NetworkError/,
    /Load failed/,
  ],
});
