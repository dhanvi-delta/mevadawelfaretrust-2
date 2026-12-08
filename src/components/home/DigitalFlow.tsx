import Image from "next/image";
import { CodeXml, Sparkles } from "lucide-react";
import { DigitalFlowDemo, type FlowSample } from "@/components/home/DigitalFlowDemo";
import { ButtonLink } from "@/components/shared/ButtonLink";
import { Reveal } from "@/components/shared/Reveal";
import { site } from "@/data/content";
import { deathAidNotices } from "@/data/notices";
import { formatINR } from "@/lib/utils";

/** Member number used on the sample phone screens; its amount comes from the latest notice's slab table. */
const SAMPLE_MEMBER_NO = 425;

function sampleFromLatestNotice(): FlowSample {
  const notice = deathAidNotices.find((n) => n.table);
  const slab = notice?.table?.slabs.find((s) => SAMPLE_MEMBER_NO >= s.from && SAMPLE_MEMBER_NO <= s.to);
  return {
    memberNo: String(SAMPLE_MEMBER_NO).padStart(4, "0"),
    amount: slab ? formatINR(slab.amount) : "—",
    period: notice?.period ?? "",
  };
}

const deltaServices = ["Website", "Member CRM", "Online payment", "Digital receipts"];

export function DigitalFlow() {
  return (
    <section
      aria-labelledby="digital-flow-heading"
      className="relative overflow-hidden bg-gradient-to-b from-navy via-[#06314a] to-[#052b3b] py-20 text-white sm:py-24"
    >
      {/* Digital grid, fading out towards the edges */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 [background-image:linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:44px_44px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]"
      />
      <div aria-hidden="true" className="pointer-events-none absolute -top-32 -left-32 size-[28rem] rounded-full bg-teal/25 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-40 -bottom-40 size-[30rem] rounded-full bg-gold/10 blur-3xl" />

      <div className="container-page relative">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="inline-flex items-center gap-2 rounded-full bg-white/[0.07] px-3.5 py-1.5 text-xs font-bold tracking-[0.14em] text-warm-gold uppercase ring-1 ring-white/12">
            <Sparkles className="size-3.5" aria-hidden="true" />
            <span>Digital services</span>
            <span lang="gu" className="font-semibold tracking-normal text-pale-teal normal-case">
              · ડિજિટલ સેવા
            </span>
          </p>
          <h2
            id="digital-flow-heading"
            className="mt-5 text-[1.95rem] font-extrabold tracking-tight text-white sm:text-[2.6rem]"
          >
            Your contribution,{" "}
            <span className="bg-gradient-to-r from-bright-teal via-[#7fdcd2] to-warm-gold bg-clip-text text-transparent">
              fully digital
            </span>
          </h2>
          <p lang="gu" className="mt-2 text-lg font-semibold text-bright-teal">
            ઘરે બેઠા ઓનલાઇન — પાંચ સરળ પગલાં
          </p>
          <p className="mt-3 text-base leading-relaxed text-pale-teal/80 sm:text-lg">
            The Trust&apos;s CRM software links every member record, notice and payment. Follow a contribution from your
            phone to the Trust — no paperwork, no trip to a centre.
          </p>
        </Reveal>

        <DigitalFlowDemo sample={sampleFromLatestNotice()} />

        {/* Developer credit */}
        <Reveal className="mt-14 lg:mt-16" delay={80}>
          <div className="relative overflow-hidden rounded-[26px] bg-white/[0.05] p-6 ring-1 ring-white/12 backdrop-blur sm:p-8">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 w-1/2 bg-gradient-to-l from-bright-teal/10 to-transparent"
            />
            <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:gap-10">
              <a
                href={site.developer.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-shimmer hover-lift-sm inline-flex w-fit shrink-0 items-center rounded-2xl bg-white px-5 py-3.5 shadow-[0_8px_28px_rgba(0,0,0,0.3)] ring-1 ring-gold/40 hover:ring-gold"
              >
                <Image
                  src="/images/delta-infosoft-logo.webp"
                  alt={site.developer.name}
                  width={480}
                  height={131}
                  sizes="176px"
                  className="h-12 w-auto"
                />
                <span className="sr-only"> (opens in a new tab)</span>
              </a>

              <div className="flex-1">
                <p className="inline-flex items-center gap-1.5 text-xs font-bold tracking-[0.16em] text-warm-gold uppercase">
                  <CodeXml className="size-3.5" aria-hidden="true" />
                  Designed &amp; developed by
                </p>
                <h3 className="mt-1.5 text-xl font-bold text-white sm:text-[1.4rem]">{site.developer.name}</h3>
                <p className="mt-1.5 max-w-2xl text-[0.94rem] leading-relaxed text-pale-teal/80">
                  The team behind this website and the Trust&apos;s member CRM — from searching a member record to online
                  payment and digital receipts.
                </p>
                <ul className="mt-3.5 flex flex-wrap gap-2" aria-label="What Delta Infosoft built for the Trust">
                  {deltaServices.map((service) => (
                    <li
                      key={service}
                      className="rounded-full bg-white/[0.07] px-3 py-1 text-xs font-semibold text-pale-teal ring-1 ring-white/12"
                    >
                      {service}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-3 lg:flex-col lg:items-stretch">
                <ButtonLink href={site.crmUrl} variant="accent">
                  Open member portal
                </ButtonLink>
                <ButtonLink href={site.developer.url} variant="light">
                  Visit Delta Infosoft
                </ButtonLink>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
