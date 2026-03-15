const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch();
  const page = await browser.newPage();
  await page.goto(`file://${process.cwd()}/index.html`);
  await page.screenshot({path: 'screenshot.png', fullPage: true});
  await browser.close();
})();
