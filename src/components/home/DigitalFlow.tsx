import Image from "next/image";
import { ArrowRight, CirclePlay, CodeXml, Hash, PhoneCall, Smartphone, Sparkles, Wifi, type LucideIcon } from "lucide-react";
import { DigitalFlowDemo, type FlowSample } from "@/components/home/DigitalFlowDemo";
import { ButtonLink } from "@/components/shared/ButtonLink";
import { PaymentSafety } from "@/components/shared/PaymentSafety";
import { Reveal } from "@/components/shared/Reveal";
import { contact, site } from "@/data/content";
import { flowNeeds } from "@/data/digitalFlow";
import { deathAidNotices } from "@/data/notices";

/** Member number used on the sample phone screens; its amount comes from the latest notice's slab table. */
const SAMPLE_MEMBER_NO = 425;

function sampleFromLatestNotice(): FlowSample {
  const notice = deathAidNotices.find((n) => n.table);
  const slab = notice?.table?.slabs.find((s) => SAMPLE_MEMBER_NO >= s.from && SAMPLE_MEMBER_NO <= s.to);
  return {
    memberNo: String(SAMPLE_MEMBER_NO).padStart(4, "0"),
    amount: slab?.amount ?? null,
    period: notice?.period ?? "",
  };
}

const needIcons: LucideIcon[] = [Hash, Smartphone, Wifi];

const deltaServices = ["Website", "Member CRM", "Online payment", "Digital receipts"];

export function DigitalFlow() {
  return (
    // overflow-clip, not overflow-hidden: the glows below reach past the edges, and a hidden-overflow
    // section can still be scrolled, so jumping to the payment steps slid its top (and heading) out of view.
    <section
      aria-labelledby="digital-flow-heading"
      className="relative overflow-clip bg-gradient-to-b from-navy via-[#06314a] to-[#052b3b] py-20 text-white sm:py-24"
    >
      {/* Digital grid, fading out towards the edges */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 [background-image:linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:44px_44px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]"
      />
      <div aria-hidden="true" className="pointer-events-none absolute -top-32 -left-32 size-[28rem] rounded-full bg-teal/25 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-40 -bottom-40 size-[30rem] rounded-full bg-gold/10 blur-3xl" />

      <div className="container-page relative">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="inline-flex items-center gap-2 rounded-full bg-white/[0.07] px-3.5 py-1.5 text-sm font-bold text-warm-gold ring-1 ring-white/12">
            <Sparkles className="size-4" aria-hidden="true" />
            <span lang="gu">ડિજિટલ સેવા</span>
            <span className="text-xs tracking-[0.14em] text-pale-teal/80 uppercase">· Digital services</span>
          </p>
          <h2
            id="digital-flow-heading"
            lang="gu"
            className="mt-5 text-[2.1rem] font-extrabold tracking-normal text-white sm:text-[2.9rem]"
          >
            ઘરે બેઠા{" "}
            <span className="bg-gradient-to-r from-bright-teal via-[#7fdcd2] to-warm-gold bg-clip-text text-transparent">
              ઓનલાઇન ફાળો
            </span>{" "}
            ભરો
          </h2>
          <p className="mt-1 text-lg font-semibold text-bright-teal sm:text-xl">
            Pay your contribution online, from home — in 5 simple steps
          </p>
          <p lang="gu" className="mt-4 text-lg leading-relaxed text-pale-teal sm:text-[1.2rem]">
            નીચે જુઓ કે ટ્રસ્ટના CRM સોફ્ટવેરમાં ફાળો કેવી રીતે ભરાય છે. દરેક પગલું ધીમે ધીમે ચાલે છે — ‘આગળ’ અને ‘પાછળ’ બટનથી તમારી
            ઝડપે જુઓ.
          </p>
          <p className="mt-1.5 text-base leading-relaxed text-pale-teal/70">
            Watch how a contribution is paid through the Trust&apos;s CRM software. Each step plays slowly — use Back and Next to
            go at your own pace.
          </p>
        </Reveal>

        {/* What to keep ready */}
        <Reveal className="mx-auto mt-8 max-w-3xl" delay={80}>
          <p className="text-center text-sm font-bold text-warm-gold">
            <span lang="gu">શરૂ કરતાં પહેલાં તૈયાર રાખો</span>
            <span className="font-semibold text-warm-gold/70"> · Keep ready</span>
          </p>
          <ul className="mt-3 flex flex-wrap justify-center gap-2.5">
            {flowNeeds.map((need, i) => {
              const Icon = needIcons[i];
              return (
                <li
                  key={need.en}
                  className="inline-flex items-center gap-2.5 rounded-2xl bg-white/[0.07] py-2 pr-4 pl-2 ring-1 ring-white/12"
                >
                  <span className="grid size-9 place-items-center rounded-xl bg-bright-teal/20 text-bright-teal">
                    <Icon className="size-[1.1rem]" aria-hidden="true" />
                  </span>
                  <span className="text-left leading-tight">
                    <span lang="gu" className="block text-base leading-snug font-bold text-white">
                      {need.gu}
                    </span>
                    <span className="block text-xs text-pale-teal/65">{need.en}</span>
                  </span>
                </li>
              );
            })}
          </ul>
        </Reveal>

        <DigitalFlowDemo sample={sampleFromLatestNotice()} />

        {/* Ready? Go to the portal, try a practice run first, or call for help */}
        <Reveal className="mt-12" delay={60}>
          <div className="relative mx-auto flex max-w-4xl flex-col items-center gap-5 overflow-hidden rounded-[28px] bg-gradient-to-r from-gold/20 via-gold/10 to-bright-teal/15 p-6 text-center ring-1 ring-gold/35 sm:p-8 md:flex-row md:text-left">
            <div className="flex-1">
              <p lang="gu" className="text-2xl leading-snug font-extrabold text-white sm:text-[1.7rem]">
                તૈયાર છો? હમણાં જ ફાળો ભરો
              </p>
              <p className="text-base text-pale-teal/80">Ready? Pay your contribution now.</p>
              <a
                href={contact.phoneHref}
                className="mt-3 inline-flex items-center gap-2 rounded-full text-base font-semibold text-pale-teal transition-colors hover:text-white"
              >
                <PhoneCall className="size-5 text-warm-gold" aria-hidden="true" />
                <span>
                  <span lang="gu">મદદ જોઈએ? ફોન કરો</span>{" "}
                  <span className="font-bold whitespace-nowrap text-white">{contact.phoneDisplayEn}</span>
                </span>
              </a>
            </div>
            <div className="flex w-full shrink-0 flex-col gap-3 sm:w-auto">
              <a
                href={site.crmUrl}
                className="btn-shimmer hover-lift-sm inline-flex h-16 items-center justify-between gap-3 rounded-full bg-gold pr-5 pl-7 text-navy shadow-[0_8px_28px_rgba(213,163,79,0.45)] hover:bg-warm-gold"
              >
                <span className="flex flex-col items-start leading-tight">
                  <span lang="gu" className="text-lg leading-tight font-extrabold">
                    ઓનલાઇન ફાળો ભરો
                  </span>
                  <span className="text-xs font-bold text-navy/70">Pay online now</span>
                </span>
                <span className="grid size-9 place-items-center rounded-full bg-navy text-warm-gold">
                  <ArrowRight className="size-5" aria-hidden="true" />
                </span>
              </a>
              {/* A plain link: the practice page is a static page, not part of the app's routes. */}
              <a
                href={site.practicePayUrl}
                className="hover-lift-sm inline-flex h-16 items-center justify-between gap-3 rounded-full bg-white/[0.08] pr-5 pl-7 text-white ring-1 ring-white/25 transition-colors hover:bg-white/[0.14]"
              >
                <span className="flex flex-col items-start leading-tight">
                  <span lang="gu" className="text-lg leading-tight font-bold">
                    પહેલાં પ્રેક્ટિસ કરો
                  </span>
                  <span className="text-xs font-semibold text-pale-teal/75">Try a practice run · no real payment</span>
                </span>
                <span className="grid size-9 place-items-center rounded-full bg-white/10 text-warm-gold">
                  <CirclePlay className="size-5" aria-hidden="true" />
                </span>
              </a>
            </div>
          </div>
        </Reveal>

        <Reveal className="mx-auto mt-5 max-w-4xl" delay={80}>
          <PaymentSafety tone="dark" id="home-payment-safety" />
        </Reveal>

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
                <p className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-xs font-bold tracking-[0.16em] text-warm-gold uppercase">
                  <CodeXml className="size-3.5" aria-hidden="true" />
                  <span lang="gu" className="tracking-normal whitespace-nowrap normal-case">
                    સોફ્ટવેર બનાવનાર
                  </span>
                  <span className="whitespace-nowrap">· Designed &amp; developed by</span>
                </p>
                <h3 className="mt-1.5 text-xl font-bold text-white sm:text-[1.4rem]">{site.developer.name}</h3>
                <p lang="gu" className="mt-1.5 max-w-2xl text-base leading-relaxed text-pale-teal/90">
                  આ વેબસાઇટ અને ટ્રસ્ટનું સભાસદ CRM — સભાસદ શોધથી લઈને ઓનલાઇન ચુકવણી અને ડિજિટલ રસીદ સુધી.
                </p>
                <p className="mt-0.5 max-w-2xl text-[0.94rem] leading-relaxed text-pale-teal/70">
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
