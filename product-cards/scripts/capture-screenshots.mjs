import { chromium } from 'playwright';
import { mkdir } from 'node:fs/promises';

const baseURL = process.env.BASE_URL ?? 'http://127.0.0.1:3000';
const outputDir = new URL('../screenshots/', import.meta.url);
await mkdir(outputDir, { recursive: true });

const browser = await chromium.launch({ headless: true });
try {
  for (const width of [375, 768, 1280]) {
    const page = await browser.newPage({ viewport: { width, height: 900 }, deviceScaleFactor: 1 });
    await page.goto(baseURL, { waitUntil: 'networkidle' });
    await page.screenshot({ path: new URL(`products-${width}px.png`, outputDir).pathname, fullPage: false });
    await page.close();
  }
} finally {
  await browser.close();
}
