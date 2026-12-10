import type { ReactNode } from "react";
import { KeyRound, ReceiptText, ShieldCheck, type LucideIcon } from "lucide-react";
import { paymentHost, paymentSafety } from "@/data/safety";
import { cn } from "@/lib/utils";

interface PaymentSafetyProps {
  /** "dark" on navy sections (home page payment steps), "light" on white pages. */
  tone?: "light" | "dark";
  /** Unique per page, for the heading link. */
  id?: string;
  className?: string;
}

/**
 * Safety advice beside the Pay buttons: where to pay, what the Trust never asks for, and what to do
 * if money is taken but no receipt comes. Three tips side by side when there is room (the first wider, so the web address fits on one line), else stacked.
 */
export function PaymentSafety({ tone = "light", id = "payment-safety", className }: PaymentSafetyProps) {
  const dark = tone === "dark";
  const dot = paymentHost.indexOf(".") + 1;
  const hostStart = paymentHost.slice(0, dot);
  const hostRest = paymentHost.slice(dot);
  const tips: { icon: LucideIcon; gu: string; en: ReactNode }[] = [
    {
      icon: ShieldCheck,
      gu: paymentSafety.official.gu,
      en: (
        <>
          <span
            className={cn(
              "my-1 inline-block max-w-full rounded-lg px-2 py-0.5 font-bold tracking-tight",
              dark ? "bg-white/10 text-white" : "bg-pale-teal text-navy",
            )}
          >
            {/* Break only after "crm." when the column is narrow, never mid-word. */}
            {hostStart}
            <wbr />
            {hostRest}
          </span>
          <span className="block">{paymentSafety.official.en}</span>
        </>
      ),
    },
    { icon: KeyRound, gu: paymentSafety.neverAsks.gu, en: paymentSafety.neverAsks.en },
    {
      icon: ReceiptText,
      gu: paymentSafety.noReceipt.gu,
      en: (
        <>
          {paymentSafety.noReceipt.en}{" "}
          <a
            href={paymentSafety.officePhone.href}
            className={cn(
              "font-bold whitespace-nowrap underline underline-offset-2",
              dark ? "text-white hover:text-warm-gold" : "text-deep-teal hover:text-teal",
            )}
          >
            {paymentSafety.officePhone.display}
          </a>
        </>
      ),
    },
  ];

  return (
    <section
      aria-labelledby={id}
      className={cn(
        "@container rounded-[24px] p-5 sm:p-6",
        dark ? "bg-white/[0.05] ring-1 ring-white/12" : "border border-line bg-white shadow-soft",
        className,
      )}
    >
      <h3
        id={id}
        className={cn("flex flex-wrap items-center gap-x-2 gap-y-0.5 text-lg font-bold", dark ? "text-white" : "text-navy")}
      >
        <ShieldCheck className={cn("size-5.5", dark ? "text-warm-gold" : "text-teal")} aria-hidden="true" />
        <span lang="gu">{paymentSafety.title.gu}</span>
        <span className={cn("text-sm font-semibold", dark ? "text-pale-teal/70" : "text-muted")}>
          · {paymentSafety.title.en}
        </span>
      </h3>
      <ul className="mt-4 grid gap-3 @3xl:grid-cols-[1.3fr_1fr_1fr]">
        {tips.map(({ icon: Icon, gu, en }) => (
          <li
            key={gu}
            className={cn("flex gap-3 rounded-2xl p-4", dark ? "bg-white/[0.05] ring-1 ring-white/10" : "bg-mist")}
          >
            <span
              className={cn(
                "grid size-10 shrink-0 place-items-center rounded-xl",
                dark ? "bg-bright-teal/20 text-bright-teal" : "bg-white text-teal shadow-soft",
              )}
            >
              <Icon className="size-5" aria-hidden="true" />
            </span>
            <span className="min-w-0 leading-snug">
              <span lang="gu" className={cn("block text-base leading-snug font-bold", dark ? "text-white" : "text-navy")}>
                {gu}
              </span>
              <span className={cn("mt-0.5 block text-[0.82rem] leading-relaxed", dark ? "text-pale-teal/75" : "text-muted")}>
                {en}
              </span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
