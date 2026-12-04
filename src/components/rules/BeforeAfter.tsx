import { MoveRight } from "lucide-react";
import type { RuleComparison } from "@/data/ruleChanges";
import { cn } from "@/lib/utils";

/**
 * "Before → Now" value pair. The old value is struck through; screen readers hear "Before … now …".
 * When before and after are equal, the value is shown once with a "No change" tag; when there was
 * nothing before (`before: null`), it is shown once with a "New" tag.
 */
export function BeforeAfter({ comparison, size = "sm", className }: { comparison: RuleComparison; size?: "sm" | "lg"; className?: string }) {
  const lg = size === "lg";
  const isNew = comparison.before === null;
  const unchanged = comparison.before === comparison.after;
  const valueClass = cn("font-display font-extrabold text-deep-teal", lg ? "text-2xl sm:text-[1.7rem]" : "text-lg xl:text-[1.05rem]");
  const rowClass = cn("flex flex-wrap items-center", lg ? "mt-3 gap-x-3 gap-y-1" : "mt-1 gap-x-2 xl:gap-x-1.5");
  return (
    <div className={cn("rounded-xl bg-mist ring-1 ring-line", lg ? "p-4 sm:p-5" : "px-3 py-2.5 xl:px-2.5", className)}>
      <p className={cn("font-bold text-muted", lg ? "text-xs tracking-wider uppercase" : "text-[0.66rem] tracking-wide uppercase")}>
        {comparison.labelEn}
      </p>
      {lg && (
        <p lang="gu" className="text-xs font-semibold text-teal">
          {comparison.labelGu}
        </p>
      )}
      {isNew ? (
        <p className={rowClass}>
          <span className="sr-only">New from 01-01-2027: </span>
          <span className={valueClass}>{comparison.after}</span>
          <NewTag />
        </p>
      ) : unchanged ? (
        <p className={rowClass}>
          <span className={valueClass}>{comparison.after}</span>
          <NoChangeTag />
        </p>
      ) : (
        <p className={rowClass}>
          <span className="sr-only">Before: </span>
          <s className={cn("font-semibold text-muted decoration-red-400/70 decoration-2", lg ? "text-lg" : "text-sm")}>{comparison.before}</s>
          <MoveRight className={cn("shrink-0 text-gold", lg ? "size-5" : "size-4")} aria-hidden="true" />
          <span className="sr-only">From 01-01-2027: </span>
          <span className={valueClass}>{comparison.after}</span>
        </p>
      )}
    </div>
  );
}

/** Small teal pill for rules that stay the same. */
export function NoChangeTag({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full bg-pale-teal px-2 py-0.5 text-[0.62rem] font-bold tracking-wider whitespace-nowrap text-deep-teal uppercase ring-1 ring-teal/25",
        className,
      )}
    >
      No change
    </span>
  );
}

/** Small gold pill for something that did not exist before 01-01-2027. */
export function NewTag({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full bg-pale-cream px-2 py-0.5 text-[0.62rem] font-bold tracking-wider whitespace-nowrap text-saffron-700 uppercase ring-1 ring-gold/40",
        className,
      )}
    >
      New
    </span>
  );
}
