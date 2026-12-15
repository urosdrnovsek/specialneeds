'use strict';
// Renders dist/icon.svg to the PNG icons that home screens need (Safari's "Add to Home Screen"
// does not use SVG icons): apple-touch-icon.png (180), icon-192.png and icon-512.png.
//   node scripts/make-icons.cjs   (run after changing icon.svg; the PNGs are committed)
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require('playwright');
const dist = path.resolve(__dirname, '../dist');
(async () => {
  const svg = fs.readFileSync(path.join(dist, 'icon.svg'), 'utf8');
  const browser = await chromium.launch(
    process.env.CHROMIUM_PATH
      ? { executablePath: process.env.CHROMIUM_PATH }
      : fs.existsSync('/usr/bin/chromium')
        ? { executablePath: '/usr/bin/chromium' }
        : {}
  );
  for (const [name, size] of [
    ['apple-touch-icon.png', 180],
    ['icon-192.png', 192],
    ['icon-512.png', 512]
  ]) {
    const page = await browser.newPage({ viewport: { width: size, height: size } });
    await page.setContent(
      `<style>html,body{margin:0;background:#fffdf7}svg{display:block;width:${size}px;height:${size}px}</style>${svg}`
    );
    await page.screenshot({ path: path.join(dist, name), omitBackground: false });
    await page.close();
    console.log(`${name} ${size}×${size}`);
  }
  await browser.close();
})();
