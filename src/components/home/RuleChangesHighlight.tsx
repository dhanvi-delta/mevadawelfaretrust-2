import Link from "next/link";
import { ArrowRight, CalendarCheck, Vote } from "lucide-react";
import { ButtonLink } from "@/components/shared/ButtonLink";
import { Reveal } from "@/components/shared/Reveal";
import { BeforeAfter } from "@/components/rules/BeforeAfter";
import { ruleChangeIcons } from "@/components/rules/ruleChangeIcons";
import { ruleChanges, ruleChangesMeta } from "@/data/ruleChanges";
import { cn } from "@/lib/utils";

/** Homepage "new rules" panel: the four 01-01-2027 changes at a glance, linking to the full page. */
export function RuleChangesHighlight() {
  return (
    <section aria-labelledby="rule-changes-heading" className="relative border-b border-line/60 bg-ivory pt-6 pb-16 sm:pt-8 sm:pb-20">
      <div className="container-page">
        <Reveal className="relative overflow-hidden rounded-[26px] bg-gradient-to-br from-navy via-deep-teal to-[#052b3b] p-6 text-white shadow-lift sm:p-9 lg:p-11 xl:p-10">
          <div aria-hidden="true" className="pointer-events-none absolute -top-24 -right-20 size-72 rounded-full bg-gold/20 blur-3xl" />
          <div aria-hidden="true" className="pointer-events-none absolute -bottom-28 -left-20 size-72 rounded-full bg-bright-teal/15 blur-3xl" />

          <div className="relative flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.16em] text-warm-gold uppercase">
                <span className="h-0.5 w-5 rounded-full bg-gold" aria-hidden="true" />
                <span>Important · New rules</span>
              </p>
              <h2 id="rule-changes-heading" className="mt-3 text-[1.75rem] font-extrabold !text-white sm:text-[2.2rem]">
                Rule changes from {ruleChangesMeta.effectiveLabelEn}
              </h2>
              <p lang="gu" className="mt-1 text-lg font-semibold text-bright-teal">
                {ruleChangesMeta.titleGu}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-pale-teal/90 sm:text-base">
                Four important changes were approved unanimously at the General Assembly. Here is what changes — and
                what stays the same — for members, at a glance.
              </p>
            </div>

            <div className="flex shrink-0 items-center gap-3.5 self-start rounded-2xl border border-white/15 bg-white/10 px-5 py-4 backdrop-blur lg:self-auto">
              <span className="grid size-11 place-items-center rounded-xl bg-gold text-navy shadow-md">
                <CalendarCheck className="size-5.5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-[0.7rem] font-bold tracking-wider text-warm-gold uppercase">Effective from</p>
                <p className="font-display text-xl leading-tight font-extrabold text-white">{ruleChangesMeta.effectiveLabel}</p>
                <p lang="gu" className="text-xs text-pale-teal/80">
                  {ruleChangesMeta.effectiveLabelGu}થી અમલી
                </p>
              </div>
            </div>
          </div>

          {/* 5 cards: one row on wide screens, 3 + 2 on laptops, 2 per row on tablets */}
          <ol className="relative mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-6 xl:grid-cols-5 xl:gap-3">
            {ruleChanges.map((change, i) => {
              const Icon = ruleChangeIcons[change.id];
              const isLast = i === ruleChanges.length - 1;
              return (
                <li key={change.id} className={cn(isLast && "sm:col-span-2", i < 3 ? "lg:col-span-2" : "lg:col-span-3", "xl:col-span-1")}>
                  <Link
                    href={`${ruleChangesMeta.path}#${change.id}`}
                    className="group flex h-full flex-col rounded-[18px] bg-white p-5 text-navy xl:p-4 shadow-[0_10px_30px_rgba(0,0,0,0.18)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lift"
                  >
                    <div className="flex items-center justify-between">
                      <span className="grid size-11 place-items-center rounded-full bg-gradient-to-br from-bright-teal via-teal to-deep-teal text-white shadow-[0_6px_18px_rgba(7,140,145,0.3)] transition-transform duration-300 group-hover:scale-105 group-hover:rotate-[-5deg]">
                        <Icon className="size-5" aria-hidden="true" />
                      </span>
                      <span className="font-display text-3xl font-extrabold text-teal/20" aria-hidden="true">
                        0{i + 1}
                      </span>
                    </div>

                    <h3 lang="gu" className="mt-4 text-[1.08rem] font-bold text-navy">
                      {change.titleGu}
                    </h3>
                    <p className="text-xs font-semibold text-teal">{change.titleEn}</p>

                    <div className="mt-4 space-y-2.5">
                      {change.comparisons.map((cmp) => (
                        <BeforeAfter key={cmp.labelEn} comparison={cmp} />
                      ))}
                    </div>

                    <p lang="gu" className="mt-3.5 flex-1 text-[0.84rem] leading-relaxed text-muted">
                      {change.shortGu}
                    </p>

                    <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-deep-teal transition-colors group-hover:text-teal">
                      <span>Read details</span>
                      <ArrowRight className="size-3.5 transition-transform duration-200 group-hover:translate-x-1.5" aria-hidden="true" />
                    </span>
                  </Link>
                </li>
              );
            })}
          </ol>

          <div className="relative mt-8 flex flex-col gap-5 border-t border-white/10 pt-6 md:flex-row md:items-center md:justify-between">
            <p className="flex max-w-xl items-start gap-2.5 text-xs leading-relaxed text-pale-teal/85 sm:text-sm">
              <Vote className="mt-0.5 size-4 shrink-0 text-warm-gold" aria-hidden="true" />
              <span>
                Approved unanimously at the General Assembly on {ruleChangesMeta.approvedAtShort}. All members will also be
                informed by letter.
              </span>
            </p>
            <div className="flex flex-wrap gap-3">
              <ButtonLink href={ruleChangesMeta.path} variant="accent" arrow>
                Read all changes
              </ButtonLink>
              <ButtonLink href="/welfare-schemes" variant="light">
                Updated scheme rules
              </ButtonLink>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
