/* Renders assets/resume/resume.src.html to Fazal_Karim_Resume.pdf.
   Run from the repo root:  node assets/resume/build.cjs
   Needs a Playwright chromium, which this machine has under
   D:/Projects/portfolio/node_modules. */
const path = require('path');
const { chromium } = require('D:/Projects/portfolio/node_modules/playwright');

const ROOT = path.resolve(__dirname, '..', '..');
const SRC = 'file:///' + path.join(__dirname, 'resume.src.html').replace(/\\/g, '/');
const OUT = path.join(ROOT, 'Fazal_Karim_Resume.pdf');

(async () => {
  const browser = await chromium.launch({ headless: true, channel: 'chrome' });
  const page = await browser.newPage();
  await page.goto(SRC, { waitUntil: 'networkidle' });
  // the @page rule in the source owns size and margins
  await page.pdf({ path: OUT, format: 'A4', printBackground: true, preferCSSPageSize: true });
  await browser.close();
  const { size } = require('fs').statSync(OUT);
  console.log(`wrote ${OUT}  ${(size / 1024).toFixed(1)}KB`);
})();
