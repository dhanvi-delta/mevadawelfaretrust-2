import { Sparkles } from "lucide-react";
import { ruleChangesMeta } from "@/data/ruleChanges";
import { cn } from "@/lib/utils";

/** Small gold pill marking a rule that changed with effect from 01-01-2027. */
export function AmendedBadge({ label = "Amended", className }: { label?: string; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full bg-pale-cream px-2.5 py-0.5 text-[0.68rem] font-bold whitespace-nowrap text-saffron-700 ring-1 ring-gold/40",
        className,
      )}
    >
      <Sparkles className="size-3 text-gold" aria-hidden="true" />
      {label} · from {ruleChangesMeta.effectiveLabel}
    </span>
  );
}
