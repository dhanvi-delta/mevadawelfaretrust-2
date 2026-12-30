// Builds the website's practice copy of the payment page, served at /pay-online-practice
// (next.config.ts rewrites that address to public/pay-online-practice/index.html).
//
// Source: portal-theme/ (the payment page designed for the CRM). The copy turns on practice
// mode: a "practice only, no real payment" banner, no receipt at the end, and a button to the
// real portal. It runs on the page's sample data and never takes money.
//
// The copy is committed, so the live site does not depend on this script running on Vercel.
// `npm run dev` runs it on start; after changing portal-theme/, commit the regenerated files.
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";

const BASE = "/pay-online-practice/";
const source = new URL("../portal-theme/", import.meta.url);
const target = new URL("../public/pay-online-practice/", import.meta.url);

/** Replaces `find` (must occur exactly `count` times) or stops the build with a clear message. */
function replace(text, find, replacement, count = 1, file = "pay-online.html") {
  const found = text.split(find).length - 1;
  if (found !== count) {
    throw new Error(`practice-page: expected ${count}× ${JSON.stringify(find)} in ${file}, found ${found}`);
  }
  return text.replaceAll(find, replacement);
}

// Links to the main website stay on this site (www, previews), not the bare domain.
const siteLinks = (text) => text.replaceAll("https://mevadawelfaretrust.com/", "/");

// Git on Windows may check files out with CRLF line endings; the matching below expects LF.
let html = readFileSync(new URL("pay-online.html", source), "utf8").replaceAll("\r\n", "\n");
html = replace(
  html,
  "<!DOCTYPE html>\n",
  "<!DOCTYPE html>\n<!-- Practice copy made by scripts/practice-page.mjs from portal-theme/pay-online.html. Edit the source, not this file. -->\n",
);
html = replace(
  html,
  '<meta name="viewport" content="width=device-width, initial-scale=1">',
  '<meta name="viewport" content="width=device-width, initial-scale=1">\n  <meta name="robots" content="noindex, nofollow">',
);
html = replace(html, "<title>", "<title>પ્રેક્ટિસ (સાચી ચુકવણી નથી): ");
html = replace(html, '<body class="mwt-portal pf">', '<body class="mwt-portal pf pf-practice">');
// Absolute paths: the page is served at /pay-online-practice (no trailing slash).
html = replace(html, 'href="mwt-portal.css"', `href="${BASE}mwt-portal.css"`);
html = replace(html, 'href="pay-flow.css"', `href="${BASE}pay-flow.css"`);
html = replace(html, 'src="pay-flow.js"', `src="${BASE}pay-flow.js"`);
html = html.replaceAll('src="assets/', `src="${BASE}assets/`);
html = siteLinks(html);

rmSync(target, { recursive: true, force: true });
mkdirSync(target, { recursive: true });
writeFileSync(new URL("index.html", target), html);
for (const file of ["pay-flow.css", "pay-flow.js", "mwt-portal.css"]) {
  writeFileSync(new URL(file, target), siteLinks(readFileSync(new URL(file, source), "utf8")));
}
mkdirSync(new URL("assets/", target), { recursive: true });
for (const file of ["logo.png", "delta-infosoft-logo.webp"]) {
  cpSync(new URL(`assets/${file}`, source), new URL(`assets/${file}`, target));
}

// The sample member update page (village search), served at /pay-online-practice/member-update.html.
const update = readFileSync(new URL("profile-update.html", source), "utf8")
  .replaceAll('href="mwt-portal.css"', `href="${BASE}mwt-portal.css"`)
  .replaceAll('src="assets/', `src="${BASE}assets/`);
writeFileSync(new URL("member-update.html", target), siteLinks(update));

console.log("Practice payment page: /pay-online-practice");
