// Renders brochure/index.html to a print PDF (8.5 x 11 in, 4 pages).
// Run: node brochure/build.cjs [--previews]   (needs Playwright + Chromium)
const { chromium } = require("playwright");
const path = require("node:path");

(async () => {
  const dir = __dirname;
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 816, height: 1056 }, deviceScaleFactor: 2 });
  await page.goto("file://" + path.join(dir, "index.html"), { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  await page.pdf({
    path: path.join(dir, "ashton-innovations-brochure.pdf"),
    width: "8.5in",
    height: "11in",
    printBackground: true,
    margin: { top: 0, right: 0, bottom: 0, left: 0 },
  });
  if (process.argv.includes("--previews")) {
    await page.emulateMedia({ media: "print" });
    const pages = await page.$$(".page");
    for (let i = 0; i < pages.length; i++) {
      await pages[i].screenshot({ path: path.join(dir, `preview-page-${i + 1}.png`) });
    }
  }
  await browser.close();
})();
