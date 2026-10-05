// Regenerates the social preview image, app icon and the Case Manager Information Sheet PDF.
// Run from the project root after changing site-config.js:
//   npx http-server -p 8765 -s .   (in another terminal)
//   node scripts/build-assets.mjs
// Requires the `playwright` package (npm i -D playwright).
import { chromium } from "playwright";
const BASE = process.env.BASE_URL || "http://localhost:8765/";
const browser = await chromium.launch();

const og = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await og.goto(BASE + "scripts/og-card.html", { waitUntil: "networkidle" });
await og.screenshot({ path: "assets/img/og-image.png" });

const icon = await browser.newPage({ viewport: { width: 180, height: 180 } });
await icon.setContent(`<style>html,body{margin:0}</style><img src="${BASE}assets/img/favicon.svg" width="180" height="180">`);
await icon.waitForTimeout(300);
await icon.screenshot({ path: "assets/img/apple-touch-icon.png" });

const sheet = await browser.newPage();
await sheet.goto(BASE + "case-manager-sheet.html", { waitUntil: "networkidle" });
await sheet.emulateMedia({ media: "print" });
await sheet.pdf({ path: "downloads/glory-group-home-case-manager-sheet.pdf", format: "Letter", printBackground: true, preferCSSPageSize: true });

await browser.close();
console.log("Built og-image.png, apple-touch-icon.png and the case manager sheet PDF.");
