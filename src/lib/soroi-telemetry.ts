import { analytics } from "@soroi/sdk/analytics";
import { createSoroi } from "@soroi/sdk/client";
import { errors } from "@soroi/sdk/errors";

// Soroi Errors and Analytics through @soroi/sdk. The project key is public: every browser sees it.
// The project and site ids keep the reports in the existing Errors project and Analytics site.
const SOROI_KEY = "pk_a3e2ed09055aa9b984b89279d9fc98a6";
const ERRORS_PROJECT = "disc-kaarel-dev";
const ANALYTICS_SITE = "59df448e-b4e4-4b3a-9ec2-cc8632d0f7b5";

// Runs once in the browser, before React hydrates. Only production builds report.
export function startSoroiTelemetry() {
  if (!import.meta.env.PROD || typeof window === "undefined") return;
  createSoroi({
    publicKey: SOROI_KEY,
    environment: "production",
    use: [errors({ project: ERRORS_PROJECT }), analytics({ site: ANALYTICS_SITE })],
  });
}
