// Copies the redesigned payment screens (portal-theme/pay-online.html) to public/portal-preview/
// when `npm run dev` starts, so the website's Pay Online buttons can open them on this computer
// (see .env.development). The copy is git-ignored and never deployed: the live site keeps
// sending members to the real portal, https://crm.mevadawelfaretrust.com/.
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";

const source = new URL("../portal-theme/", import.meta.url);
const target = new URL("../public/portal-preview/", import.meta.url);

rmSync(target, { recursive: true, force: true });
mkdirSync(target, { recursive: true });

for (const file of ["pay-online.html", "profile-update.html", "pay-flow.css", "pay-flow.js", "mwt-portal.css"]) {
  const text = readFileSync(new URL(file, source), "utf8");
  // Links to the main website stay on the local site, so the round trip can be tried.
  writeFileSync(new URL(file, target), text.replaceAll("https://mevadawelfaretrust.com/", "/"));
}
cpSync(new URL("assets/", source), new URL("assets/", target), { recursive: true });

console.log("Payment screens preview: /portal-preview/pay-online.html");
console.log("Member update preview: /portal-preview/profile-update.html");
