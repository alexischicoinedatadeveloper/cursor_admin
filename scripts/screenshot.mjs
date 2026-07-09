import { chromium } from "playwright";
import { mkdir } from "fs/promises";

const OUT_DIR = "/opt/cursor/artifacts/screenshots";

async function main() {
  await mkdir(OUT_DIR, { recursive: true });
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });

  await page.goto("http://localhost:5173", { waitUntil: "networkidle" });
  await page.waitForSelector(".stats-grid", { timeout: 15000 });

  await page.screenshot({
    path: `${OUT_DIR}/dashboard-overview.png`,
    fullPage: false,
  });

  await page.screenshot({
    path: `${OUT_DIR}/dashboard-full.png`,
    fullPage: true,
  });

  await page.evaluate(() => window.scrollTo(0, 600));
  await page.waitForTimeout(500);
  await page.screenshot({
    path: `${OUT_DIR}/dashboard-spend-usage.png`,
    fullPage: false,
  });

  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await page.waitForTimeout(500);
  await page.screenshot({
    path: `${OUT_DIR}/dashboard-audit-logs.png`,
    fullPage: false,
  });

  await browser.close();
  console.log("Screenshots saved to", OUT_DIR);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
