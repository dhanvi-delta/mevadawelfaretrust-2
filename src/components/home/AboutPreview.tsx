import Image from "next/image";
import { CheckCircle2, CalendarCheck, Users } from "lucide-react";
import { ButtonLink } from "@/components/shared/ButtonLink";
import { Reveal } from "@/components/shared/Reveal";
import { purposeGu, site, verifiedStats } from "@/data/content";
import { cn } from "@/lib/utils";

const points = [
  "Any man or woman of a Ghanghar Mevada Suthar family aged 18 to 50 can join",
  "₹60 contribution per member for each member's death; ₹45 reaches the heirs (from 01-01-2027)",
  "Contributions continue for 25 years — after that the Trust pays on the member's behalf and benefits continue",
  "Run by an elected executive committee; final decisions rest with the committee",
];

/** General Assembly 2026 photos (also in the gallery): the gathering, the next generation, the shared meal */
const aboutPhotos = [
  {
    src: "/gallery/2026/photo-29.jpg",
    alt: "Members seated together under the decorated pandal at the General Assembly 2026",
    caption: "સાધારણ સભા ૨૦૨૬",
    position: "center 60%",
  },
  {
    src: "/gallery/2026/photo-34.jpg",
    alt: "Young women and families seated in the audience at the General Assembly 2026",
    caption: "ઉપસ્થિત બહેનો",
    position: "center 70%",
  },
  {
    src: "/gallery/2026/photo-65.jpg",
    alt: "Members and families being served at the community lunch after the General Assembly 2026",
    caption: "ભોજન સમારંભ",
    position: "center 55%",
  },
];

const members = verifiedStats.find((s) => s.label === "Member numbers allotted");

export function AboutPreview() {
  return (
    <section className="relative overflow-hidden bg-white py-20 sm:py-24 border-b border-line/60" aria-labelledby="about-heading">
      <div className="container-page grid items-center gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
        {/* Left Column: Text + Gujarati Purpose Quote + 4 Points + CTAs */}
        <Reveal className="order-1">
          {/* Gold eyebrow with short gold dash */}
          <p className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.16em] text-gold uppercase mb-3">
            <span className="h-0.5 w-5 rounded-full bg-gold" aria-hidden="true" />
            <span>About the Trust</span>
          </p>

          <h2 id="about-heading" className="text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
            A community standing together in difficult times
          </h2>

          <blockquote
            lang="gu"
            className="mt-6 rounded-2xl border-l-4 border-gold bg-pale-cream/60 p-5 text-[0.98rem] text-navy shadow-xs"
          >
            <p className="mb-1.5 text-xs font-bold tracking-wider text-saffron-700 uppercase">હેતુ</p>
            {purposeGu}
          </blockquote>

          {/* 4 key points as a teal-check list */}
          <ul className="mt-6 space-y-3">
            {points.map((p) => (
              <li key={p} className="flex gap-3 text-muted">
                <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-teal" aria-hidden="true" />
                <span className="text-[0.94rem] leading-relaxed">{p}</span>
              </li>
            ))}
          </ul>

          {/* Two CTAs: one filled teal pill, one outlined pill */}
          <div className="mt-8 flex flex-wrap gap-4">
            <ButtonLink href="/about" variant="primary" arrow>
              Read more about us
            </ButtonLink>
            <ButtonLink href="/trustees" variant="secondary">
              Meet the committee
            </ButtonLink>
          </div>
        </Reveal>

        {/* Right Column: a bright mosaic of three General Assembly 2026 photos in the asymmetric frame */}
        <Reveal className="relative order-2 mx-auto w-full max-w-xl lg:max-w-none" delay={120}>
          {/* Faint leaf-branch outline at its left */}
          <div className="pointer-events-none absolute -top-8 -left-8 z-20 hidden text-teal/40 sm:block" aria-hidden="true">
            <svg width="64" height="64" viewBox="0 0 64 64" fill="none" stroke="currentColor">
              <path d="M8 56 C 8 32, 32 8, 56 8 C 56 32, 32 56, 8 56 Z" strokeWidth="2" />
              <path d="M8 56 L38 26" strokeWidth="1.75" />
              <path d="M22 42 Q 30 34 38 36" strokeWidth="1.5" />
            </svg>
          </div>

          {/* Large teal gradient wave shape behind it that bleeds off the right edge */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-10 -right-20 -bottom-10 w-[120%] -z-10 rounded-l-[140px] bg-gradient-to-r from-pale-teal/80 via-teal/15 to-transparent opacity-85"
          />
          {/* Gold dot grid peeking out behind the top-right corner */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-6 -right-6 -z-10 hidden size-32 rounded-3xl opacity-60 [background-image:radial-gradient(var(--color-gold)_1.5px,transparent_1.5px)] [background-size:14px_14px] sm:block"
          />

          {/* White frame: asymmetric corners (48px top-left, 120px bottom-right), photos as rounded tiles inside */}
          <div className="grid grid-cols-2 gap-2.5 rounded-tl-[48px] rounded-tr-[28px] rounded-bl-[28px] rounded-br-[120px] bg-white p-2.5 shadow-[0_22px_50px_rgba(7,54,74,0.16)] ring-1 ring-line sm:gap-3 sm:p-3">
            {aboutPhotos.map((photo, i) => (
              <figure
                key={photo.src}
                className={cn(
                  "group relative overflow-hidden bg-pale-teal",
                  i === 0
                    ? "col-span-2 aspect-[16/10] rounded-tl-[40px] rounded-tr-[20px] rounded-b-[18px]"
                    : "aspect-[4/3]",
                  i === 1 && "rounded-[18px]",
                  i === 2 && "rounded-[18px] rounded-br-[108px]",
                )}
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes={i === 0 ? "(min-width: 1024px) 42vw, (min-width: 640px) 36rem, 92vw" : "(min-width: 1024px) 21vw, (min-width: 640px) 18rem, 46vw"}
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  style={{ objectPosition: photo.position }}
                />
                {/* Soft bottom shade so the caption chip reads on any photo */}
                <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-navy/55 to-transparent" />
                <figcaption
                  lang="gu"
                  className={cn(
                    "absolute rounded-full bg-white/90 px-2.5 py-0.5 text-[0.7rem] font-semibold text-navy shadow-soft backdrop-blur sm:text-xs",
                    // Bottom-left of tile 2 sits under the Registered badge, so its caption goes top-right
                    i === 0 && "right-3 bottom-2.5 sm:right-4 sm:bottom-3",
                    i === 1 && "top-2.5 right-2.5 sm:top-3 sm:right-3",
                    i === 2 && "bottom-2.5 left-2.5 sm:bottom-3 sm:left-3",
                  )}
                >
                  {photo.caption}
                </figcaption>
              </figure>
            ))}
          </div>

          {/* Members highlight chip, gently floating at the top-right corner */}
          <div className="animate-float absolute -top-5 right-3 z-10 flex items-center gap-2.5 rounded-2xl border border-line bg-white/95 py-2 pr-4 pl-2 shadow-lift backdrop-blur-md sm:-right-4">
            <span className="grid size-9 place-items-center rounded-xl bg-gradient-to-br from-bright-teal via-teal to-deep-teal text-white">
              <Users className="size-4.5" aria-hidden="true" />
            </span>
            <span className="leading-tight">
              <span className="block font-display text-lg font-extrabold text-navy">{members?.value.toLocaleString("en-IN")}</span>
              <span className="block text-[0.68rem] font-semibold text-muted">{members?.label}</span>
            </span>
          </div>

          {/* Registration highlight badge card */}
          <div className="absolute -bottom-6 -left-3 z-10 max-w-[15rem] rounded-2xl border border-line bg-white/95 p-4 shadow-lift backdrop-blur-md sm:-left-6">
            <div className="flex items-center gap-2">
              <span className="grid size-7 place-items-center rounded-lg bg-pale-cream text-saffron-700">
                <CalendarCheck className="size-4 text-gold" aria-hidden="true" />
              </span>
              <p className="text-xs font-bold tracking-wider text-saffron-700 uppercase">Registered</p>
            </div>
            <p className="mt-1.5 font-display text-2xl font-extrabold text-navy">{site.registeredOn}</p>
            <p className="mt-0.5 text-xs text-muted">Reg. No. {site.registrationNo}</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
