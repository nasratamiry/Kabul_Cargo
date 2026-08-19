const { spawnSync } = require("child_process");

/**
 * Production build wrapper for constrained / flaky environments.
 *
 * - Forces NODE_ENV=production
 * - Disables Next font optimization to avoid build-time Google Fonts fetch failures
 *   (common on restricted networks / SSL-inspecting proxies)
 */

const env = {
  ...process.env,
  NODE_ENV: "production",
  // Avoid build-time fetch() to fonts.googleapis.com triggered by next/font/google
  NEXT_DISABLE_FONT_OPTIMIZATION: process.env.NEXT_DISABLE_FONT_OPTIMIZATION ?? "1",
};

const nextBin = require.resolve("next/dist/bin/next");
const result = spawnSync(process.execPath, [nextBin, "build"], {
  stdio: "inherit",
  env,
});

process.exit(result.status ?? 1);

