"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronDown, PhoneCall, PlayCircle, ShieldCheck } from "lucide-react";
import { contact, site } from "@/data/content";
import { flowSteps, payStepHref } from "@/data/digitalFlow";
import { paymentHost, paymentSafety } from "@/data/safety";
import { openPayStep } from "@/lib/payStepLink";
import { asciiToGuDigits, cn } from "@/lib/utils";

const MENU_ID = "pay-online-menu";

/**
 * The gold "Pay Online" button in the header. It opens a panel with the
 * payment portal on top and, below it, the five steps of paying online;
 * each step opens the animated guide on the homepage at that step.
 */
export function PayOnlineMenu() {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  /** When hover last opened the panel: a click right after it should keep it open, not close it. */
  const hoverOpenedAt = useRef(0);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        rootRef.current?.querySelector<HTMLButtonElement>("button")?.focus();
      }
    };
    const onPointerDown = (e: PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  useEffect(() => () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
  }, []);

  const cancelClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
  };

  return (
    <div
      ref={rootRef}
      className="relative hidden sm:block"
      // Hover opens it for mouse users only: on touch a tap would open it and the click would close it again.
      onPointerEnter={(e) => {
        if (e.pointerType !== "mouse") return;
        cancelClose();
        if (!open) hoverOpenedAt.current = e.timeStamp;
        setOpen(true);
      }}
      onPointerLeave={(e) => {
        if (e.pointerType !== "mouse") return;
        closeTimer.current = setTimeout(() => setOpen(false), 180);
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) setOpen(false);
      }}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-controls={MENU_ID}
        onClick={(e) => {
          if (open && e.timeStamp - hoverOpenedAt.current < 800) return;
          setOpen(!open);
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowDown") {
            e.preventDefault();
            setOpen(true);
            setTimeout(() => document.querySelector<HTMLAnchorElement>(`#${MENU_ID} a`)?.focus(), 30);
          }
        }}
        className="btn-shimmer hover-lift-sm inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-full bg-gold pr-3.5 pl-5 text-xs font-bold text-navy shadow-[0_4px_16px_rgba(213,163,79,0.4)] hover:bg-warm-gold"
      >
        <span>Pay Online</span>
        <ChevronDown aria-hidden="true" className={cn("size-4 transition-transform duration-200", open && "rotate-180")} />
      </button>

      {open && (
        <div
          id={MENU_ID}
          className="absolute top-full right-0 z-50 mt-2.5 w-[23rem] origin-top-right animate-menu-in rounded-3xl border border-line bg-white p-2 shadow-[0_24px_60px_-12px_rgba(7,54,74,0.35)]"
        >
          {/* Straight to the portal (same tab: it links back to this site) */}
          <a
            href={site.crmUrl}
            className="group flex items-center gap-3 rounded-2xl bg-gradient-to-r from-gold to-warm-gold px-4 py-3 text-navy transition-shadow hover:shadow-[0_8px_22px_rgba(213,163,79,0.45)]"
          >
            <span className="flex-1 leading-tight">
              <span lang="gu" className="block text-[1.05rem] leading-snug font-extrabold">
                ઓનલાઇન ફાળો ભરો
              </span>
              <span className="block text-xs font-bold text-navy/70">Open the payment portal</span>
            </span>
            <span className="grid size-9 place-items-center rounded-full bg-navy text-warm-gold transition-transform group-hover:translate-x-0.5">
              <ArrowRight className="size-4.5" aria-hidden="true" />
            </span>
          </a>
          <p className="flex gap-2 px-3 pt-2.5 text-xs leading-snug text-muted">
            <ShieldCheck className="mt-px size-4 shrink-0 text-teal" aria-hidden="true" />
            <span>
              <span lang="gu">સત્તાવાર પોર્ટલ</span> · Official portal: <b className="text-navy">{paymentHost}</b>
              <span lang="gu" className="block">{paymentSafety.neverAsks.gu}.</span>
            </span>
          </p>

          <p className="flex items-center gap-1.5 px-3 pt-3.5 pb-1.5 text-xs font-bold text-deep-teal">
            <PlayCircle className="size-4" aria-hidden="true" />
            <span lang="gu">ફાળો કેવી રીતે ભરવો? પગલાં જુઓ</span>
            <span className="font-semibold text-muted">· How to pay</span>
          </p>
          <ol>
            {flowSteps.map((step, i) => {
              const Icon = step.icon;
              return (
                <li key={step.id}>
                  <Link
                    href={payStepHref(i + 1)}
                    onClick={(e) => {
                      openPayStep(e, i + 1);
                      setOpen(false);
                    }}
                    className="group flex items-center gap-3 rounded-2xl px-3 py-2 transition-colors hover:bg-mist focus-visible:bg-mist"
                  >
                    <span
                      lang="gu"
                      className="grid size-9 shrink-0 place-items-center rounded-full bg-pale-teal text-base leading-none font-bold text-deep-teal transition-colors group-hover:bg-deep-teal group-hover:text-white"
                    >
                      {asciiToGuDigits(i + 1)}
                    </span>
                    <span className="min-w-0 flex-1 leading-tight">
                      <span lang="gu" className="block text-[0.98rem] leading-snug font-semibold text-navy">
                        {step.titleGu}
                      </span>
                      <span className="block text-xs text-muted">{step.title}</span>
                    </span>
                    <Icon className="size-4.5 shrink-0 text-teal/60 transition-colors group-hover:text-teal" aria-hidden="true" />
                  </Link>
                </li>
              );
            })}
          </ol>

          <a
            href={contact.phoneHref}
            className="mt-1.5 flex items-center gap-2 rounded-2xl border-t border-line px-3 pt-3 pb-2 text-sm text-ink/80 transition-colors hover:text-deep-teal"
          >
            <PhoneCall className="size-4 text-gold" aria-hidden="true" />
            <span lang="gu">મદદ માટે ફોન કરો</span>
            <span className="ml-auto font-bold whitespace-nowrap text-navy">{contact.phoneDisplayEn}</span>
          </a>
        </div>
      )}
    </div>
  );
}
