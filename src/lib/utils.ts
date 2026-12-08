import { site } from "@/data/content";

/** Join class names, skipping falsy values. */
export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

const GU_DIGITS = "૦૧૨૩૪૫૬૭૮૯";

/** Convert Gujarati numerals to ASCII digits (e.g. "૭૧૫૩" → "7153"). */
export function guToAsciiDigits(value: string) {
  return value.replace(/[૦-૯]/g, (d) => String(GU_DIGITS.indexOf(d)));
}

/** Convert ASCII digits to Gujarati numerals. */
export function asciiToGuDigits(value: string | number) {
  return String(value).replace(/[0-9]/g, (d) => GU_DIGITS[Number(d)]);
}

/** Build a `tel:` href from a published (possibly Gujarati) phone string. */
export function telHref(phone: string) {
  const digits = guToAsciiDigits(phone).replace(/\D/g, "");
  if (!digits) return undefined;
  if (digits.length === 10) return `tel:+91${digits}`;
  if (digits.length === 11 && digits.startsWith("0")) return `tel:+91${digits.slice(1)}`;
  return `tel:${digits}`;
}

/** Case/diacritic-insensitive search that also understands Gujarati digits. */
export function matchesQuery(haystack: string, query: string) {
  const q = guToAsciiDigits(query).trim().toLowerCase();
  if (!q) return true;
  const h = guToAsciiDigits(haystack).toLowerCase();
  // Phone numbers are published with spaces ("98250 13096"); match them with or without.
  const compact = h.replace(/(\d)[\s.-]+(?=\d)/g, "$1");
  return q.split(/\s+/).every((part) => h.includes(part) || compact.includes(part.replace(/[\s.-]/g, "")));
}

export function formatINR(amount: number) {
  return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(amount);
}

export function isExternal(href: string) {
  return /^https?:\/\//.test(href);
}

const withoutTrailingSlash = (url: string) => url.replace(/\/+$/, "");

/**
 * True for links to the Trust's own payment portal (CRM). The portal opens in
 * the same tab: it carries this site's header and a "Main website" button back
 * (see portal-theme/), so members never feel they have left the Trust's site.
 */
export function isPaymentPortal(href: string) {
  return withoutTrailingSlash(href).startsWith(withoutTrailingSlash(site.crmUrl));
}

/** Other websites open in a new tab; this site and the payment portal open in the same one. */
export function opensInNewTab(href: string) {
  return isExternal(href) && !isPaymentPortal(href);
}

/** `target`/`rel` to spread on an <a>: set only for links that open in a new tab. */
export function newTabProps(href: string) {
  return opensInNewTab(href) ? ({ target: "_blank", rel: "noopener noreferrer" } as const) : {};
}
