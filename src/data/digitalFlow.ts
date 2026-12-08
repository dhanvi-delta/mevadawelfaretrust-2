import { BellRing, Calculator, Database, ReceiptText, Search, ShieldCheck, Smartphone, UserRoundPen, type LucideIcon } from "lucide-react";

/**
 * The member's digital journey through the Trust's CRM software, as described
 * in the Trust's own member message (memberUpdateMessageGu in content.ts):
 * search your record by member number or name, update address / mobile /
 * e-mail, pay the death-aid contribution online and get a digital receipt.
 * The "check the amount" step is the contribution lookup on this website.
 *
 * Gujarati comes first everywhere it is shown; English supports it.
 * Used by the homepage demo (DigitalFlow) and the "Pay Online" menus.
 */
export type FlowStepId = "search" | "update" | "amount" | "pay" | "receipt";

/** Where each step's data goes, drawn as the glowing node it connects to. */
export type FlowNodeId = "crm" | "notices" | "payment";

export interface FlowStep {
  id: FlowStepId;
  titleGu: string;
  title: string;
  textGu: string;
  text: string;
  icon: LucideIcon;
  node: FlowNodeId;
}

export const flowSteps: FlowStep[] = [
  {
    id: "search",
    titleGu: "સભાસદ શોધો",
    title: "Find your record",
    textGu: "તમારો સભાસદ નંબર અથવા નામ લખીને ટ્રસ્ટના CRM સોફ્ટવેરમાં તમારી માહિતી શોધો.",
    text: "Search the Trust's CRM software by your member number or name.",
    icon: Search,
    node: "crm",
  },
  {
    id: "update",
    titleGu: "વિગત અપડેટ કરો",
    title: "Update your details",
    textGu: "તમારું સરનામું, મોબાઇલ નંબર અને ઇ-મેલ તપાસો અને જરૂર હોય તો સુધારો.",
    text: "Check your address, mobile number and e-mail, and correct them if needed.",
    icon: UserRoundPen,
    node: "crm",
  },
  {
    id: "amount",
    titleGu: "ફાળાની રકમ જુઓ",
    title: "Check the amount due",
    textGu: "છેલ્લી નોટિસ મુજબ તમારા સભાસદ નંબર પર કેટલો ફાળો ભરવાનો છે તે જુઓ.",
    text: "See the death-aid contribution due for your member number from the latest notice.",
    icon: Calculator,
    node: "notices",
  },
  {
    id: "pay",
    titleGu: "ઓનલાઇન ફાળો ભરો",
    title: "Pay online",
    textGu: "કલેકશન સેન્ટર ગયા વગર, ઘરે બેઠા ઓનલાઇન ફાળો ભરો.",
    text: "Pay your contribution from home instead of visiting a collection centre.",
    icon: Smartphone,
    node: "payment",
  },
  {
    id: "receipt",
    titleGu: "ડિજિટલ રસીદ મેળવો",
    title: "Get a digital receipt",
    textGu: "ચુકવણી પછી ડિજિટલ રસીદ મેળવો — તેને સાચવી કે પ્રિન્ટ કરી શકો.",
    text: "Receive a digital receipt, recorded against your member number, to save or print.",
    icon: ReceiptText,
    node: "crm",
  },
];

export const flowNodes: Record<FlowNodeId, { titleGu: string; detailGu: string; detail: string; icon: LucideIcon }> = {
  crm: { titleGu: "ટ્રસ્ટ CRM", detailGu: "સભાસદ રેકોર્ડ", detail: "Member records", icon: Database },
  notices: { titleGu: "ટ્રસ્ટ નોટિસ", detailGu: "ફાળાની રકમ", detail: "Amount due", icon: BellRing },
  payment: { titleGu: "ઓનલાઇન ચુકવણી", detailGu: "સુરક્ષિત", detail: "Secure checkout", icon: ShieldCheck },
};

/** What a member needs before starting (shown above the demo). */
export const flowNeeds = [
  { gu: "તમારો સભાસદ નંબર", en: "Your member number" },
  { gu: "મોબાઇલ ફોન અથવા કમ્પ્યુટર", en: "A phone or computer" },
  { gu: "ઇન્ટરનેટ", en: "Internet" },
] as const;

/* ------------------------------------------------------------------
   Links that open the homepage demo at a given step, from any page.
   /#pay-step-3 opens step 3. On the homepage itself the menus fire an
   event instead, so the same link can be clicked again and again.
------------------------------------------------------------------- */
export const PAY_STEPS_ID = "pay-steps";
export const PAY_STEP_EVENT = "mwt:pay-step";
export const payStepHref = (step: number) => `/#pay-step-${step}`;
