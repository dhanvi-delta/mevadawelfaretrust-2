import { CalendarCheck, CircleCheck, Gavel, ListChecks, Mail, Phone, Quote, ScrollText, UserRound, Vote } from "lucide-react";
import { ButtonLink } from "@/components/shared/ButtonLink";
import { PageHero } from "@/components/shared/PageHero";
import { PrintButton } from "@/components/shared/PrintButton";
import { Reveal } from "@/components/shared/Reveal";
import { BeforeAfter } from "@/components/rules/BeforeAfter";
import { RuleChangeSummaryTable } from "@/components/rules/RuleChangeSummaryTable";
import { ruleChangeIcons } from "@/components/rules/ruleChangeIcons";
import { contact } from "@/data/content";
import { changedRules, feeSlabsBefore, ruleChanges, ruleChangesMeta } from "@/data/ruleChanges";
import { membershipFees } from "@/data/schemes";
import { asciiToGuDigits } from "@/lib/utils";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Rule Changes from 1 January 2027",
  description:
    "Changes to the Mevada Welfare Trust scheme rules from 01-01-2027: death-aid contribution ₹60 (₹45 to heirs), entry fee in three age slabs, a one-time ₹10,000 Brotherhood Fund for retired members, and widow assistance of ₹12,000 a year.",
  path: ruleChangesMeta.path,
});

const facts = [
  { label: "Effective from", value: ruleChangesMeta.effectiveLabel, note: `${ruleChangesMeta.effectiveLabelGu}થી લાગુ`, gu: true },
  { label: "Approved at", value: "General Assembly", note: `${ruleChangesMeta.approvedAtShort} · unanimous` },
  { label: "Changes", value: String(changedRules.length), note: "Contribution, fee, Brotherhood Fund, widow aid" },
  { label: "Members informed", value: "By letter", note: "પત્ર દ્વારા પણ જાણ કરવામાં આવશે", gu: true },
];

const toc = [
  { id: "at-a-glance", label: "At a glance", gu: "એક નજરે" },
  ...ruleChanges.map((c, i) => ({ id: c.id, label: `${i + 1}. ${c.titleEn}`, gu: c.titleGu })),
  { id: "resolution", label: "Resolution", gu: "ઠરાવ" },
];

export default function RuleChangesPage() {
  return (
    <>
      <PageHero
        eyebrow="Rule changes"
        title={ruleChangesMeta.titleEn}
        titleGu={ruleChangesMeta.titleGu}
        breadcrumbs={[
          { name: "Welfare Scheme", path: "/welfare-schemes" },
          { name: "Rule Changes 2027", path: ruleChangesMeta.path },
        ]}
        description={`Four changes approved unanimously at the ${ruleChangesMeta.approvedAtEn}. They apply from ${ruleChangesMeta.effectiveLabelEn}.`}
      >
        <PrintButton label="Print changes" />
        <ButtonLink href="/welfare-schemes" variant="secondary" icon={<ScrollText className="size-4.5" aria-hidden="true" />}>
          Updated scheme rules
        </ButtonLink>
      </PageHero>

      {/* Key facts */}
      <section className="border-b border-line bg-white shadow-xs">
        <div className="container-page grid grid-cols-2 gap-px py-2 lg:grid-cols-4">
          {facts.map((f) => (
            <div key={f.label} className="px-3 py-6 sm:px-6">
              <p className="text-[0.72rem] font-bold tracking-wider text-muted uppercase">{f.label}</p>
              <p className="mt-1 font-display text-2xl font-extrabold text-navy sm:text-3xl">{f.value}</p>
              <p lang={f.gu ? "gu" : undefined} className="mt-1 text-xs text-muted">
                {f.note}
              </p>
            </div>
          ))}
        </div>
      </section>

      <div className="container-page grid gap-10 py-14 sm:py-16 lg:grid-cols-[16rem_1fr] lg:gap-14">
        {/* Table of contents */}
        <aside className="no-print min-w-0 lg:sticky lg:top-28 lg:self-start" aria-label="On this page">
          <p className="mb-3 text-xs font-bold tracking-[0.16em] text-gold uppercase">On this page</p>
          <nav>
            <ol className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:gap-1 lg:overflow-visible lg:pb-0">
              {toc.map((t) => (
                <li key={t.id} className="shrink-0">
                  <a
                    href={`#${t.id}`}
                    className="block rounded-xl px-3.5 py-2 text-xs font-semibold whitespace-nowrap text-navy ring-1 ring-line transition hover:bg-pale-teal hover:text-deep-teal lg:whitespace-normal lg:ring-0"
                  >
                    <span>{t.label}</span>
                    <span lang="gu" className="hidden text-[0.72rem] text-muted lg:block">
                      {t.gu}
                    </span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>
          <div className="mt-8 hidden rounded-2xl border border-gold/30 bg-pale-cream/60 p-5 lg:block">
            <p className="text-xs font-bold tracking-wider text-saffron-700 uppercase">Questions?</p>
            <p className="mt-1.5 text-xs leading-relaxed text-navy">Contact the Trust office for help with these changes.</p>
            <a href={contact.phoneHref} className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-deep-teal hover:text-teal">
              <Phone className="size-3.5" aria-hidden="true" /> {contact.phoneDisplayEn}
            </a>
          </div>
        </aside>

        <div className="min-w-0 space-y-8">
          {/* At a glance */}
          <Reveal as="section" className="card border border-line bg-white p-6 shadow-soft sm:p-8" aria-labelledby="at-a-glance">
            <div className="flex items-center gap-3">
              <span className="grid size-11 place-items-center rounded-xl bg-pale-cream">
                <ListChecks className="size-5 text-gold" aria-hidden="true" />
              </span>
              <h2 id="at-a-glance" className="text-xl font-bold text-navy sm:text-2xl">
                At a glance <span lang="gu" className="text-sm font-semibold text-muted">· એક નજરે</span>
              </h2>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              What each rule was before, and what it is from {ruleChangesMeta.effectiveLabel}. Select a rule to read the
              details.
            </p>
            <div className="mt-6">
              <RuleChangeSummaryTable linkBase="" />
            </div>
          </Reveal>

          {/* The four changes */}
          {ruleChanges.map((change, i) => {
            const Icon = ruleChangeIcons[change.id];
            return (
              <Reveal as="section" key={change.id} className="card border border-line bg-white p-6 shadow-soft sm:p-8" aria-labelledby={change.id}>
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div className="flex items-start gap-3.5">
                    <span className="grid size-12 shrink-0 place-items-center rounded-full bg-gradient-to-br from-bright-teal via-teal to-deep-teal text-white shadow-[0_6px_18px_rgba(7,140,145,0.3)]">
                      <Icon className="size-5.5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-bold tracking-[0.14em] text-gold uppercase">
                        Rule {i + 1} of {ruleChanges.length}
                        {change.unchanged && " · for comparison"}
                      </p>
                      <h2 id={change.id} className="mt-0.5 text-xl font-bold text-navy sm:text-2xl">
                        <span lang="gu">{change.titleGu}</span>{" "}
                        <span className="block text-sm font-semibold text-muted sm:inline">· {change.titleEn}</span>
                      </h2>
                    </div>
                  </div>
                  {change.presentedByEn && (
                    <p className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-full bg-pale-teal px-3 py-1 text-[0.7rem] font-bold text-deep-teal ring-1 ring-teal/20">
                      <UserRound className="size-3.5" aria-hidden="true" />
                      <span>Presented by {change.presentedByEn}</span>
                    </p>
                  )}
                </div>

                <div className={`mt-6 grid gap-3 ${change.comparisons.length > 1 ? "sm:grid-cols-2" : "sm:max-w-md"}`}>
                  {change.comparisons.map((cmp) => (
                    <BeforeAfter key={cmp.labelEn} comparison={cmp} size="lg" />
                  ))}
                </div>

                {change.id === "membership-fee" && <FeeSlabTables />}

                <div className="mt-7">
                  <h3 className="text-sm font-bold tracking-wider text-navy uppercase">What this means</h3>
                  <ul className="mt-3 space-y-2.5">
                    {change.pointsEn.map((p) => (
                      <li key={p} className="flex gap-3 text-sm leading-relaxed text-navy">
                        <CircleCheck className="mt-0.5 size-4.5 shrink-0 text-teal" aria-hidden="true" />
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <figure className="mt-7 rounded-2xl border-l-4 border-gold bg-pale-cream/50 p-5 sm:p-6">
                  <figcaption className="flex items-center gap-2 text-xs font-bold tracking-wider text-saffron-700 uppercase">
                    <Quote className="size-3.5 text-gold" aria-hidden="true" />
                    <span>{change.presentedByGu ? "In Gujarati — as reported" : "In Gujarati"}</span>
                    {change.presentedByGu && (
                      <span lang="gu" className="normal-case tracking-normal text-muted">
                        · {change.presentedByGu}
                      </span>
                    )}
                  </figcaption>
                  <div lang="gu" className="prose-gu mt-3 text-[0.9rem] leading-relaxed text-navy">
                    {change.textGu.map((p) => (
                      <p key={p.slice(0, 40)}>{p}</p>
                    ))}
                  </div>
                </figure>
              </Reveal>
            );
          })}

          {/* Resolution */}
          <Reveal
            as="section"
            className="relative overflow-hidden rounded-[1.75rem] bg-gradient-to-br from-navy via-deep-teal to-[#052b3b] p-7 text-white shadow-lift sm:p-10"
            aria-labelledby="resolution"
          >
            <div aria-hidden="true" className="pointer-events-none absolute -top-16 -right-16 size-64 rounded-full bg-gold/20 blur-3xl" />
            <div className="relative flex items-center gap-3">
              <span className="grid size-11 place-items-center rounded-xl bg-white/10 ring-1 ring-white/20">
                <Gavel className="size-5 text-warm-gold" aria-hidden="true" />
              </span>
              <h2 id="resolution" className="text-xl font-bold !text-white sm:text-2xl">
                Resolution <span lang="gu" className="text-sm font-semibold text-pale-teal/80">· ઠરાવ</span>
              </h2>
            </div>
            <p lang="gu" className="relative mt-6 text-lg leading-relaxed font-bold text-white sm:text-xl">
              “{ruleChangesMeta.effectiveStatementGu}”
            </p>
            <p lang="gu" className="relative mt-4 text-sm leading-relaxed text-pale-teal">
              {ruleChangesMeta.resolutionGu}
            </p>
            <div className="relative mt-6 grid gap-3 text-xs text-pale-teal/90 sm:grid-cols-3">
              <p className="flex items-center gap-2">
                <CalendarCheck className="size-4 shrink-0 text-warm-gold" aria-hidden="true" /> Effective {ruleChangesMeta.effectiveLabel}
              </p>
              <p className="flex items-center gap-2">
                <Vote className="size-4 shrink-0 text-warm-gold" aria-hidden="true" /> Approved unanimously, {ruleChangesMeta.approvedAtShort}
              </p>
              <p className="flex items-center gap-2">
                <Mail className="size-4 shrink-0 text-warm-gold" aria-hidden="true" /> Members informed by letter
              </p>
            </div>
            <p className="relative mt-6 border-t border-white/10 pt-4 text-xs text-pale-teal/70">
              {ruleChangesMeta.sourceEn} <span lang="gu">({ruleChangesMeta.sourceGu})</span>
            </p>
          </Reveal>

          <div className="no-print grid gap-4 sm:grid-cols-3">
            <ButtonLink href="/welfare-schemes" variant="secondary">
              Full scheme rules
            </ButtonLink>
            <ButtonLink href="/notices" variant="secondary">
              All notices
            </ButtonLink>
            <ButtonLink href="/contact" variant="secondary">
              Contact the office
            </ButtonLink>
          </div>
        </div>
      </div>
    </>
  );
}

/** Side-by-side entry-fee slab tables, as printed in the report. */
function FeeSlabTables() {
  const after = membershipFees.map((f, i) => ({ serial: asciiToGuDigits(i + 1), age: f.age, ageEn: f.ageEn, fee: f.fee }));
  const tables = [
    { title: "Earlier fee slabs", titleGu: "હાલનું ફી ધોરણ (અગાઉ)", rows: feeSlabsBefore, current: false },
    { title: `From ${ruleChangesMeta.effectiveLabel}`, titleGu: `${ruleChangesMeta.effectiveLabelGu}થી અમલમાં આવનાર ફી ધોરણ`, rows: after, current: true },
  ];
  return (
    <div className="mt-6 grid gap-5 md:grid-cols-2 [&>*]:min-w-0">
      {tables.map((t) => (
        <div key={t.title} className={`overflow-x-auto rounded-2xl border bg-white ${t.current ? "border-teal/40 ring-2 ring-teal/15" : "border-line"}`}>
          <div className={`px-4 py-3 ${t.current ? "bg-pale-teal" : "bg-mist"}`}>
            <p className={`text-xs font-bold tracking-wider uppercase ${t.current ? "text-deep-teal" : "text-muted"}`}>{t.title}</p>
            <p lang="gu" className="text-xs font-semibold text-navy">
              {t.titleGu}
            </p>
          </div>
          <table className="w-full text-sm">
            <thead className="sr-only">
              <tr>
                <th scope="col">ક્રમ</th>
                <th scope="col">ઉંમર</th>
                <th scope="col">ભરવાની થતી ફી</th>
              </tr>
            </thead>
            <tbody>
              {t.rows.map((r) => (
                <tr key={r.serial} className="border-t border-line">
                  <td lang="gu" className="w-10 px-4 py-3 text-xs font-bold text-muted">
                    {r.serial}
                  </td>
                  <td className="py-3 pr-3">
                    <span lang="gu" className="block text-xs font-bold text-navy">
                      {r.age}
                    </span>
                    <span className="text-[0.7rem] text-muted">{r.ageEn}</span>
                  </td>
                  <td lang="gu" className={`px-4 py-3 text-right font-extrabold whitespace-nowrap ${t.current ? "text-deep-teal" : "text-muted"}`}>
                    {r.fee}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ))}
    </div>
  );
}
