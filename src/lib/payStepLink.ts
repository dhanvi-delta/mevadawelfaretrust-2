import type { MouseEvent } from "react";
import { PAY_STEP_EVENT, payStepHref } from "@/data/digitalFlow";

/**
 * Click handler for links to /#pay-step-N (the "Pay Online" menus).
 * On the homepage it tells the demo to show that step without a reload, which
 * also works when the same step is clicked twice. Elsewhere the link navigates
 * normally and the demo reads the hash when the homepage loads.
 */
export function openPayStep(event: MouseEvent, step: number) {
  if (window.location.pathname !== "/") return;
  event.preventDefault();
  window.history.replaceState(null, "", payStepHref(step));
  window.dispatchEvent(new CustomEvent<number>(PAY_STEP_EVENT, { detail: step }));
}
