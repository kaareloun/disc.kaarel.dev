// Soroi Analytics and Soroi Errors. The site id and the DSN are public: every browser sees them.
const ANALYTICS_SITE = "59df448e-b4e4-4b3a-9ec2-cc8632d0f7b5";
const ERRORS_DSN = "";

// <script> entries for the root route's head(). Only production builds report.
export function soroiTelemetryScripts() {
  if (!import.meta.env.PROD) return [];
  const scripts: Record<string, string | boolean>[] = [];
  if (ERRORS_DSN) {
    scripts.push({
      src: "https://errors.soroi.dev/hibi.js",
      defer: true,
      "data-dsn": ERRORS_DSN,
      "data-environment": "production",
    });
  }
  if (ANALYTICS_SITE) {
    scripts.push({
      src: "https://analytics.soroi.dev/script.js",
      defer: true,
      "data-site": ANALYTICS_SITE,
    });
  }
  return scripts;
}
