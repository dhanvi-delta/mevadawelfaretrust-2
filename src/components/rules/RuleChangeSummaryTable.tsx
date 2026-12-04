import Link from "next/link";
import { ruleChangeSummary, ruleChangesMeta } from "@/data/ruleChanges";
import { NewTag, NoChangeTag } from "./BeforeAfter";

/**
 * At-a-glance "before / from 01-01-2027" table of every rule change.
 * `linkBase` is prepended to each row's section anchor ("" on the rule-changes page itself).
 */
export function RuleChangeSummaryTable({ linkBase = ruleChangesMeta.path }: { linkBase?: string }) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-line bg-white shadow-soft">
      <table className="table-clean min-w-[34rem]">
        <caption className="sr-only">Scheme rules before and after {ruleChangesMeta.effectiveLabel}</caption>
        <thead>
          <tr>
            <th scope="col">Rule</th>
            <th scope="col">Before</th>
            <th scope="col">From {ruleChangesMeta.effectiveLabel}</th>
          </tr>
        </thead>
        <tbody>
          {ruleChangeSummary.map((row) => (
            <tr key={row.labelEn}>
              <td>
                <Link href={`${linkBase}#${row.changeId}`} className="font-bold text-navy hover:text-deep-teal hover:underline">
                  {row.labelEn}
                </Link>
                <span lang="gu" className="block text-xs text-muted">
                  {row.labelGu}
                </span>
              </td>
              <td className="text-sm font-semibold text-muted">
                {row.before === null ? (
                  <span aria-label="Did not exist">—</span>
                ) : row.before === row.after ? (
                  row.before
                ) : (
                  <s className="decoration-red-400/70 decoration-2">{row.before}</s>
                )}
              </td>
              <td className="font-display text-base font-extrabold text-deep-teal">
                {row.after}
                {row.before === null && <NewTag className="ml-2 align-middle font-sans" />}
                {row.before === row.after && <NoChangeTag className="ml-2 align-middle font-sans" />}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
