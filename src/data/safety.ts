import { contact } from "@/data/content";

/**
 * The address members should see in the browser when they pay online. Keep it in step with
 * `site.crmUrl` (content.ts) if the payment portal ever moves.
 */
export const paymentHost = "crm.mevadawelfaretrust.com";

/** Safety advice shown beside the Pay buttons (PaymentSafety) and, in short, in the footer and menus. */
export const paymentSafety = {
  title: { gu: "સુરક્ષિત ચુકવણી માટે ધ્યાન રાખો", en: "Pay safely" },
  official: {
    gu: "ઓનલાઇન ફાળો ફક્ત ટ્રસ્ટના પોર્ટલ પર ભરો",
    en: "Pay online only on the Trust's portal. Don't pay through any other link.",
  },
  neverAsks: {
    gu: "ટ્રસ્ટ ક્યારેય OTP, UPI PIN કે પાસવર્ડ માંગતું નથી",
    en: "The Trust never asks for your OTP, UPI PIN or password — not by phone, SMS or WhatsApp.",
  },
  noReceipt: {
    gu: "પૈસા કપાયા પણ રસીદ ન મળી? ફરી ન ભરો",
    en: "Money debited but no receipt? Don't pay again — call the office:",
  },
  officePhone: { display: contact.phoneDisplayEn, href: contact.phoneHref },
} as const;
