const { chromium } = require('playwright');
const sharp = require('sharp');
const fs = require('fs/promises');
const path = require('path');

(async () => {
  const root = path.resolve(__dirname, '..');
  const docs = path.join(root, 'docs', 'screenshots');
  const tmp = path.join(root, 'tmp');
  await fs.mkdir(docs, { recursive: true });
  await fs.mkdir(tmp, { recursive: true });
  const imagePath = path.join(tmp, 'sample-large.jpg');
  const fakePath = path.join(tmp, 'fake.jpg');
  await sharp({ create: { width: 1800, height: 1200, channels: 3, background: '#6d8fc7' } })
    .composite([{ input: Buffer.from('<svg width="1800" height="1200"><rect width="1800" height="1200" fill="#6d8fc7"/><circle cx="900" cy="500" r="340" fill="#f3c969"/><text x="900" y="1080" text-anchor="middle" font-size="100" fill="#14213d">MEDIA PIPELINE</text></svg>') }])
    .jpeg({ quality: 92 }).toFile(imagePath);
  await fs.writeFile(fakePath, 'This is plain text pretending to be a JPEG image.');
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 }, deviceScaleFactor: 1 });
  let badStatus = null;
  page.on('response', response => {
    if (response.url().endsWith('/api/images') && response.request().method() === 'POST') badStatus = response.status();
  });
  await page.goto('http://127.0.0.1:3000');
  await page.locator('#image').setInputFiles(fakePath);
  await page.locator('#uploadForm button[type=submit]').click();
  await page.waitForFunction(() => document.querySelector('#network').textContent.includes('HTTP 400'));
  await page.screenshot({ path: path.join(docs, '01-fake-upload-400.png'), fullPage: true });
  if (badStatus !== 400) throw new Error('Fake upload did not return HTTP 400');
  await page.locator('#image').setInputFiles(imagePath);
  await page.locator('#watermark').fill('VITALIK MEDIA');
  await page.locator('#quality').evaluate(el => { el.value = '82'; el.dispatchEvent(new Event('input', { bubbles: true })); });
  await page.locator('#uploadForm button[type=submit]').click();
  await page.waitForFunction(() => document.querySelectorAll('#gallery .item').length === 1);
  await page.screenshot({ path: path.join(docs, '02-gallery.png'), fullPage: true });
  const fullUrl = await page.locator('#gallery a').getAttribute('href');
  await page.goto('http://127.0.0.1:3000' + fullUrl);
  await page.waitForLoadState('load');
  await page.screenshot({ path: path.join(docs, '03-full-watermarked.webp.png'), fullPage: true });
  await browser.close();
  console.log('Evidence captured. Fake upload HTTP status:', badStatus);
})().catch(err => { console.error(err); process.exit(1); });
