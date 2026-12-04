import { MoveRight } from "lucide-react";
import type { RuleComparison } from "@/data/ruleChanges";
import { cn } from "@/lib/utils";

/** "Before → Now" value pair. The old value is struck through; screen readers hear "Before … now …". */
export function BeforeAfter({ comparison, size = "sm", className }: { comparison: RuleComparison; size?: "sm" | "lg"; className?: string }) {
  const lg = size === "lg";
  const hasBefore = comparison.before !== "—";
  return (
    <div className={cn("rounded-xl bg-mist ring-1 ring-line", lg ? "p-4 sm:p-5" : "px-3 py-2.5", className)}>
      <p className={cn("font-bold text-muted", lg ? "text-xs tracking-wider uppercase" : "text-[0.66rem] tracking-wide uppercase")}>
        {comparison.labelEn}
      </p>
      {lg && (
        <p lang="gu" className="text-xs font-semibold text-teal">
          {comparison.labelGu}
        </p>
      )}
      <p className={cn("flex flex-wrap items-center", lg ? "mt-3 gap-x-3 gap-y-1" : "mt-1 gap-x-2")}>
        <span className="sr-only">Before: </span>
        {hasBefore ? (
          <s className={cn("font-semibold text-muted decoration-red-400/70 decoration-2", lg ? "text-lg" : "text-sm")}>{comparison.before}</s>
        ) : (
          <span className={cn("font-semibold text-muted", lg ? "text-lg" : "text-sm")}>None</span>
        )}
        <MoveRight className={cn("shrink-0 text-gold", lg ? "size-5" : "size-4")} aria-hidden="true" />
        <span className="sr-only">From 01-01-2027: </span>
        <span className={cn("font-display font-extrabold text-deep-teal", lg ? "text-2xl sm:text-[1.7rem]" : "text-lg")}>{comparison.after}</span>
      </p>
    </div>
  );
}
