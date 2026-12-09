import Image from "next/image";
import { MapPin, Phone } from "lucide-react";
import type { OfficeBearer } from "@/types";
import { telHref } from "@/lib/utils";

export function OfficeBearerCard({ person, priority = false }: { person: OfficeBearer; priority?: boolean }) {
  const tel = telHref(person.phone);
  return (
    <article className="card group relative flex h-full flex-col items-center p-6 text-center rounded-[20px] bg-gradient-to-br from-white via-white to-pale-teal/20 border border-line shadow-[0_14px_40px_rgba(7,54,74,0.08)] hover-lift hover:shadow-lift">
      {/* Photo frame: a 4:5 portrait box with an even teal-gold border on every side */}
      <div className="mb-5 rounded-[1.4rem] bg-gradient-to-br from-teal/40 via-gold/35 to-teal/15 p-[3px] shadow-soft">
        <div className="rounded-[1.25rem] bg-white p-1.5">
          <div className="aspect-[4/5] w-44 overflow-hidden rounded-2xl bg-pale-teal">
            <Image
              src={person.photo}
              alt={`Portrait of ${person.name}, ${person.roleEn}`}
              width={176}
              height={220}
              sizes="176px"
              preload={priority}
              className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
            />
          </div>
        </div>
      </div>

      {/* Role badge */}
      <span className="inline-flex items-center rounded-full bg-pale-teal px-3 py-1 text-[0.72rem] font-bold tracking-wider text-deep-teal uppercase ring-1 ring-teal/20">
        {person.roleEn}
      </span>

      {/* Person Name (Gujarati) */}
      <h3 lang="gu" className="mt-3 text-lg font-bold text-navy !leading-snug">
        {person.name}
      </h3>

      {/* Person Role (Gujarati) */}
      <p lang="gu" className="mt-1 mb-4 text-[0.95rem] font-semibold text-gold">
        {person.role}
      </p>

      {/* Village and tap-to-call button, pinned to the card's foot so rows line up */}
      <div className="mt-auto flex w-full flex-col items-center gap-2 border-t border-line/80 pt-4 text-[0.95rem]">
        <span lang="gu" className="inline-flex items-center gap-1.5 text-muted">
          <MapPin className="size-4 text-teal" aria-hidden="true" />
          <span>{person.village}</span>
        </span>

        {tel ? (
          <a
            href={tel}
            lang="gu"
            className="inline-flex items-center gap-1.5 rounded-full bg-deep-teal/10 px-3.5 py-1.5 font-bold text-deep-teal transition-all duration-200 hover:bg-deep-teal hover:text-white"
          >
            <Phone className="size-4" aria-hidden="true" />
            <span>{person.phone}</span>
          </a>
        ) : (
          // Empty slot the height of the call button, so cards without a phone keep the same footer.
          <span aria-hidden="true" lang="gu" className="invisible inline-flex items-center gap-1.5 px-3.5 py-1.5 font-bold">
            <Phone className="size-4" />
            <span>૦</span>
          </span>
        )}
      </div>
    </article>
  );
}
