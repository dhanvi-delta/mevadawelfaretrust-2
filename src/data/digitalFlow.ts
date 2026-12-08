/**
 * The member's digital journey through the Trust's CRM software, as described
 * in the Trust's own member message (memberUpdateMessageGu in content.ts):
 * search your record by member number or name, update address / mobile /
 * e-mail, pay the death-aid contribution online and get a digital receipt.
 * The "check the amount" step is the contribution lookup on this website.
 */
export type FlowStepId = "search" | "update" | "amount" | "pay" | "receipt";

/** Where each step's data goes, drawn as the glowing node it connects to. */
export type FlowNodeId = "crm" | "notices" | "payment";

export interface FlowStep {
  id: FlowStepId;
  title: string;
  titleGu: string;
  text: string;
  node: FlowNodeId;
}

export const flowSteps: FlowStep[] = [
  {
    id: "search",
    title: "Find your record",
    titleGu: "સભાસદ શોધો",
    text: "Search the Trust's CRM software by your member number or name.",
    node: "crm",
  },
  {
    id: "update",
    title: "Update your details",
    titleGu: "વિગત અપડેટ કરો",
    text: "Keep your latest address, mobile number and e-mail on record.",
    node: "crm",
  },
  {
    id: "amount",
    title: "Check the amount due",
    titleGu: "ફાળાની રકમ જુઓ",
    text: "See the death-aid contribution due for your member number from the latest notice.",
    node: "notices",
  },
  {
    id: "pay",
    title: "Pay online",
    titleGu: "ઓનલાઇન ફાળો ભરો",
    text: "Pay your contribution from home instead of visiting a collection centre.",
    node: "payment",
  },
  {
    id: "receipt",
    title: "Get a digital receipt",
    titleGu: "ડિજિટલ રસીદ મેળવો",
    text: "Receive a digital receipt, recorded against your member number.",
    node: "crm",
  },
];

export const flowNodes: Record<FlowNodeId, { title: string; detail: string }> = {
  crm: { title: "Trust CRM", detail: "Member records" },
  notices: { title: "Trust notices", detail: "Amount due" },
  payment: { title: "Online payment", detail: "Secure checkout" },
};
