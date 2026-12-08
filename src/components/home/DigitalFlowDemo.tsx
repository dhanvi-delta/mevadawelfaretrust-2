"use client";

import Image from "next/image";
import { useEffect, useReducer, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from "react";
import {
  BatteryFull,
  ChevronLeft,
  ChevronRight,
  CircleCheck,
  CreditCard,
  Download,
  Hand,
  Landmark,
  LoaderCircle,
  LockKeyhole,
  Mail,
  MapPin,
  Pause,
  PencilLine,
  Phone,
  Play,
  QrCode,
  ReceiptText,
  RotateCcw,
  Search,
  ShieldCheck,
  Signal,
  UserRound,
  Wifi,
} from "lucide-react";
import { PAY_STEP_EVENT, PAY_STEPS_ID, flowNodes, flowSteps, type FlowNodeId, type FlowStepId } from "@/data/digitalFlow";
import { asciiToGuDigits as gu, cn, formatINR } from "@/lib/utils";

/* ------------------------------------------------------------------
   Timeline
   Every step plays like a short film: the phone screen acts out the
   step (typing, a finger tapping, loading, success) while the guide
   card says in Gujarati and English what to do at that moment.
   All times are milliseconds from the start of the step.
------------------------------------------------------------------- */

interface Beat {
  at: number;
  gu: string;
  en: string;
}

interface StepTimeline {
  duration: number;
  /** When data starts to flow between the phone and the Trust system. */
  send: number;
  /** Data comes from the system to the phone (the amount due) rather than the other way. */
  fromSystem?: boolean;
  beats: Beat[];
}

const timeline: Record<FlowStepId, StepTimeline> = {
  search: {
    duration: 8500,
    send: 2300,
    beats: [
      { at: 0, gu: "તમારો સભાસદ નંબર લખો", en: "Type your member number" },
      { at: 1900, gu: "હવે ‘શોધો’ બટન દબાવો", en: "Now tap the ‘Search’ button" },
      { at: 3300, gu: "તમારું નામ અને નંબર તપાસો", en: "Check that your name and number are right" },
    ],
  },
  update: {
    duration: 9000,
    send: 3500,
    beats: [
      { at: 0, gu: "સરનામું, મોબાઇલ અને ઇ-મેલ તપાસો", en: "Check your address, mobile and e-mail" },
      { at: 1300, gu: "ખોટું હોય તો સુધારો — અહીં મોબાઇલ નંબર", en: "Correct anything that is wrong — here, the mobile number" },
      { at: 3000, gu: "‘સાચવો’ બટન દબાવો", en: "Tap the ‘Save’ button" },
      { at: 4300, gu: "બસ! તમારી વિગત સચવાઈ ગઈ", en: "Done — your details are saved" },
    ],
  },
  amount: {
    duration: 9000,
    send: 300,
    fromSystem: true,
    beats: [
      { at: 0, gu: "છેલ્લી નોટિસ મુજબ તમારી રકમ દેખાશે", en: "Your amount is shown from the latest notice" },
      { at: 2600, gu: "આટલો ફાળો ભરવાનો છે", en: "This is the contribution you need to pay" },
      { at: 5400, gu: "રકમ તપાસીને ‘હવે ભરો’ દબાવો", en: "Check the amount, then tap ‘Pay now’" },
    ],
  },
  pay: {
    duration: 9500,
    send: 2700,
    beats: [
      { at: 0, gu: "ચુકવણીની રીત પસંદ કરો — અહીં UPI", en: "Choose how to pay — here, UPI" },
      { at: 1900, gu: "સોનેરી ‘ભરો’ બટન દબાવો", en: "Tap the gold ‘Pay’ button" },
      { at: 3000, gu: "થોડી સેકન્ડ રાહ જુઓ — પેજ બંધ ન કરો", en: "Wait a few seconds — don't close the page" },
      { at: 5600, gu: "ચુકવણી સફળ થઈ!", en: "Payment successful!" },
    ],
  },
  receipt: {
    duration: 9000,
    send: 400,
    beats: [
      { at: 0, gu: "તમારી ડિજિટલ રસીદ તૈયાર છે", en: "Your digital receipt is ready" },
      { at: 2900, gu: "‘રસીદ ડાઉનલોડ કરો’ દબાવો", en: "Tap ‘Download receipt’ to save or print it" },
      { at: 4400, gu: "બસ, તમારો ફાળો ભરાઈ ગયો!", en: "That's it — your contribution is paid!" },
    ],
  },
};

const TICK_MS = 50;
const STEP_COUNT = flowSteps.length;
const durationOf = (index: number) => timeline[flowSteps[index].id].duration;

interface DemoState {
  active: number;
  /** Time into the current step. */
  t: number;
  /** Plays every step in turn. null until the visitor chooses; then their choice wins. */
  auto: boolean | null;
  paused: boolean;
}

type DemoAction =
  | { type: "tick"; dt: number; auto: boolean }
  | { type: "go"; index: number }
  | { type: "play" }
  | { type: "pause" }
  | { type: "restart" };

const initialState: DemoState = { active: 0, t: 0, auto: null, paused: false };

/**
 * Picking a step (list, Back/Next, the "Pay Online" menus) plays that step
 * once and then waits for the visitor, so nobody is rushed. "Play" moves on
 * through every step by itself.
 */
function reducer(state: DemoState, action: DemoAction): DemoState {
  switch (action.type) {
    case "tick": {
      const duration = durationOf(state.active);
      const t = state.t + action.dt;
      if (t < duration) return { ...state, t };
      if (action.auto) return { ...state, active: (state.active + 1) % STEP_COUNT, t: 0 };
      return state.t === duration ? state : { ...state, t: duration };
    }
    case "go":
      return { active: Math.min(Math.max(action.index, 0), STEP_COUNT - 1), t: 0, auto: false, paused: false };
    case "play":
      return state.t >= durationOf(state.active)
        ? { active: (state.active + 1) % STEP_COUNT, t: 0, auto: true, paused: false }
        : { ...state, auto: true, paused: false };
    case "pause":
      return { ...state, paused: true };
    case "restart":
      return { active: 0, t: 0, auto: true, paused: false };
  }
}

const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";
function subscribeReducedMotion(onChange: () => void) {
  const query = window.matchMedia(REDUCED_MOTION);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

export interface FlowSample {
  memberNo: string;
  /** Contribution due for memberNo in the latest notice, or null if that notice has no slab table. */
  amount: number | null;
  period: string;
}

export function DigitalFlowDemo({ sample }: { sample: FlowSample }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  const [onScreen, setOnScreen] = useState(false);
  const [seen, setSeen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const phoneRef = useRef<HTMLDivElement>(null);

  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    () => window.matchMedia(REDUCED_MOTION).matches,
    () => false,
  );

  const auto = state.auto ?? !reducedMotion;
  const step = flowSteps[state.active];
  const plan = timeline[step.id];
  const finished = !auto && state.t >= plan.duration;
  const running = onScreen && !state.paused && !finished && (auto || !reducedMotion);
  const playingAll = auto && !state.paused;
  /** Time on the phone screens. With reduced motion every screen shows its final state at once. */
  const t = reducedMotion ? Infinity : state.t;

  // Play only while the demo is on screen; the first sighting starts the entrance.
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setOnScreen(entry.isIntersecting);
        if (entry.isIntersecting) setSeen(true);
      },
      { rootMargin: "0px 0px -15% 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!running) return;
    let last = performance.now();
    const timer = window.setInterval(() => {
      const now = performance.now();
      // Capped, so a throttled background tab does not skip a whole step.
      dispatch({ type: "tick", dt: Math.min(now - last, 250), auto });
      last = now;
    }, TICK_MS);
    return () => window.clearInterval(timer);
  }, [running, auto]);

  // Open a step from a /#pay-step-N link or from the "Pay Online" menus on this page.
  useEffect(() => {
    let scrollTimer = 0;
    const show = (stepNo: number) => {
      if (!Number.isInteger(stepNo) || stepNo < 1 || stepNo > STEP_COUNT) return;
      dispatch({ type: "go", index: stepNo - 1 });
      window.clearTimeout(scrollTimer);
      // After the router's own hash scroll, bring the phone and guide into view.
      scrollTimer = window.setTimeout(() => {
        rootRef.current?.scrollIntoView({
          behavior: window.matchMedia(REDUCED_MOTION).matches ? "auto" : "smooth",
          block: "start",
        });
      }, 80);
    };
    const fromHash = () => {
      const match = /^#pay-step-(\d+)$/.exec(window.location.hash);
      if (match) show(Number(match[1]));
    };
    const onStep = (event: Event) => show((event as CustomEvent<number>).detail);
    const hashTimer = window.setTimeout(fromHash, 0);
    window.addEventListener("hashchange", fromHash);
    window.addEventListener(PAY_STEP_EVENT, onStep);
    return () => {
      window.clearTimeout(hashTimer);
      window.clearTimeout(scrollTimer);
      window.removeEventListener("hashchange", fromHash);
      window.removeEventListener(PAY_STEP_EVENT, onStep);
    };
  }, []);

  const go = (index: number) => dispatch({ type: "go", index });

  /** From the step list: on small screens the phone sits above the list, so bring it back into view. */
  const pickFromList = (index: number) => {
    go(index);
    const phone = phoneRef.current?.getBoundingClientRect();
    if (phone && phone.bottom < 80) {
      rootRef.current?.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
    }
  };

  let beatIndex = 0;
  plan.beats.forEach((b, i) => {
    if (state.t >= b.at) beatIndex = i;
  });
  if (reducedMotion) beatIndex = plan.beats.length - 1;
  const beat = plan.beats[beatIndex];
  const progress = reducedMotion ? 1 : Math.min(1, state.t / plan.duration);
  const isLast = state.active === STEP_COUNT - 1;

  const entrance = (animation: string, delay = 0) => ({
    className: seen ? animation : "opacity-0",
    style: { animationDelay: `${delay}ms` } as CSSProperties,
  });

  return (
    <div
      ref={rootRef}
      id={PAY_STEPS_ID}
      className="mt-12 grid gap-8 lg:mt-14 xl:grid-cols-[minmax(0,1fr)_38rem] xl:grid-rows-[auto_1fr] xl:gap-x-12 xl:gap-y-6"
    >
      {/* ── Phone and the Trust systems it talks to (illustration) ── */}
      <div aria-hidden="true" className="xl:sticky xl:top-28 xl:col-start-2 xl:row-span-2 xl:row-start-1 xl:self-start">
        <FlowDiagram
          stepId={step.id}
          t={t}
          sample={sample}
          active={state.active}
          plan={plan}
          reducedMotion={reducedMotion}
          entrance={entrance}
          phoneRef={phoneRef}
        />
      </div>

      {/* ── Guide: what to do now, and the controls ── */}
      <div
        className={cn(
          "relative mx-auto w-full max-w-2xl overflow-hidden rounded-[28px] bg-white/[0.06] p-5 ring-1 ring-white/12 backdrop-blur sm:p-6 xl:col-start-1 xl:row-start-1 xl:max-w-none",
          entrance("animate-fade-up", 150).className,
        )}
        style={entrance("animate-fade-up", 150).style}
      >
        <div aria-hidden="true" className="pointer-events-none absolute -top-16 -right-16 size-48 rounded-full bg-bright-teal/15 blur-3xl" />

        <div className="relative flex flex-wrap items-center justify-between gap-3">
          <p className="inline-flex items-baseline gap-2 rounded-full bg-gold/15 px-3.5 py-1.5 ring-1 ring-gold/35">
            <span lang="gu" className="text-base leading-none font-bold text-warm-gold">
              પગલું {gu(state.active + 1)} / {gu(STEP_COUNT)}
            </span>
            <span className="text-xs leading-none font-semibold text-warm-gold/75">
              Step {state.active + 1} of {STEP_COUNT}
            </span>
          </p>
          <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-pale-teal/70">
            <span
              className={cn(
                "size-2 rounded-full",
                running ? "animate-pulse bg-bright-teal" : "bg-pale-teal/40",
              )}
              aria-hidden="true"
            />
            {playingAll ? (
              <>
                <span lang="gu">ચાલુ છે</span> · Playing
              </>
            ) : (
              <>
                <span lang="gu">તમારી ઝડપે</span> · At your pace
              </>
            )}
          </p>
        </div>

        <div className="relative mt-4 min-h-[7.5rem]">
          <p className="inline-flex items-center gap-1.5 text-xs font-bold tracking-[0.12em] text-bright-teal uppercase">
            <Hand className="size-4" aria-hidden="true" />
            <span lang="gu" className="tracking-normal normal-case">
              હવે શું કરવું?
            </span>
            <span>· What to do now</span>
          </p>

          {reducedMotion ? (
            <ol className="mt-2 space-y-2">
              {plan.beats.map((b, i) => (
                <li key={b.at} className="flex gap-3">
                  <span lang="gu" className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-full bg-white/10 text-sm font-bold text-warm-gold">
                    {gu(i + 1)}
                  </span>
                  <span>
                    <span lang="gu" className="block text-lg leading-snug font-bold text-white">
                      {b.gu}
                    </span>
                    <span className="block text-sm text-pale-teal/70">{b.en}</span>
                  </span>
                </li>
              ))}
            </ol>
          ) : (
            <div key={`${step.id}-${beatIndex}`} className="mt-1.5 animate-fade-up">
              <p lang="gu" className="text-[1.5rem] leading-snug font-bold text-white sm:text-[1.7rem]">
                {beat.gu}
              </p>
              <p className="mt-0.5 text-base text-pale-teal/75 sm:text-lg">{beat.en}</p>
            </div>
          )}

          {!reducedMotion && (
            <div className="mt-3 flex gap-1.5" aria-hidden="true">
              {plan.beats.map((b, i) => (
                <span
                  key={b.at}
                  className={cn(
                    "h-1.5 rounded-full transition-all duration-500",
                    i === beatIndex ? "w-6 bg-warm-gold" : i < beatIndex ? "w-1.5 bg-warm-gold/60" : "w-1.5 bg-white/20",
                  )}
                />
              ))}
            </div>
          )}
        </div>

        {/* Progress through all five steps */}
        <div className="relative mt-5 grid grid-cols-5 gap-1.5" aria-hidden="true">
          {flowSteps.map((s, i) => (
            <span key={s.id} className="h-2 overflow-hidden rounded-full bg-white/12">
              <span
                className={cn(
                  "block h-full rounded-full bg-gradient-to-r from-bright-teal to-warm-gold",
                  i === state.active && !reducedMotion ? "transition-[width] duration-100 ease-linear" : "transition-[width] duration-500",
                )}
                style={{ width: `${i < state.active ? 100 : i === state.active ? progress * 100 : 0}%` }}
              />
            </span>
          ))}
        </div>

        <div className="relative mt-5 grid grid-cols-3 gap-2.5 sm:gap-3">
          <ControlButton
            onClick={() => go(state.active - 1)}
            disabled={state.active === 0}
            gu="પાછળ"
            en="Back"
            icon={<ChevronLeft className="size-5" aria-hidden="true" />}
          />
          <ControlButton
            primary
            onClick={() => dispatch({ type: playingAll ? "pause" : "play" })}
            gu={playingAll ? "થોભો" : "ચલાવો"}
            en={playingAll ? "Pause" : "Play"}
            icon={
              playingAll ? <Pause className="size-5" aria-hidden="true" /> : <Play className="size-5" aria-hidden="true" />
            }
          />
          <ControlButton
            onClick={() => (isLast ? dispatch({ type: "restart" }) : go(state.active + 1))}
            gu={isLast ? "ફરી જુઓ" : "આગળ"}
            en={isLast ? "Watch again" : "Next"}
            icon={
              isLast ? <RotateCcw className="size-5" aria-hidden="true" /> : <ChevronRight className="size-5" aria-hidden="true" />
            }
            iconAfter={!isLast}
          />
        </div>

        {/* Read out step changes the visitor makes; autoplay stays quiet. */}
        <p className="sr-only" aria-live="polite">
          {auto ? "" : `પગલું ${gu(state.active + 1)} / ${gu(STEP_COUNT)}: ${step.titleGu}. Step ${state.active + 1} of ${STEP_COUNT}: ${step.title}.`}
        </p>
      </div>

      {/* ── The five steps ── */}
      <div className="mx-auto w-full max-w-2xl xl:col-start-1 xl:row-start-2 xl:max-w-none">
        <ol aria-label="ઓનલાઇન ફાળો ભરવાનાં પગલાં — Steps to pay online" className="space-y-2">
          {flowSteps.map((s, i) => {
            const isActive = i === state.active;
            const isDone = i < state.active;
            const Icon = s.icon;
            return (
              <li
                key={s.id}
                className={cn("relative", entrance("animate-fade-up", 250 + i * 90).className)}
                style={entrance("animate-fade-up", 250 + i * 90).style}
              >
                {/* Line down to the next step, filled once this step is done */}
                {i < STEP_COUNT - 1 && (
                  <span aria-hidden="true" className="absolute top-[3.875rem] -bottom-[1.375rem] left-[2.3rem] w-0.5 overflow-hidden rounded-full bg-white/12">
                    <span
                      className={cn(
                        "block h-full origin-top bg-gradient-to-b from-bright-teal to-warm-gold transition-transform duration-700 ease-out",
                        isDone ? "scale-y-100" : "scale-y-0",
                      )}
                    />
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => pickFromList(i)}
                  aria-current={isActive ? "step" : undefined}
                  className={cn(
                    "relative flex w-full items-start gap-4 rounded-2xl p-3.5 text-left transition-colors duration-300",
                    isActive ? "bg-white/[0.09] ring-1 ring-white/20" : "hover:bg-white/[0.05]",
                  )}
                >
                  <span
                    className={cn(
                      "relative z-10 grid size-12 shrink-0 place-items-center rounded-full transition-all duration-500",
                      isActive
                        ? "bg-gradient-to-br from-bright-teal via-teal to-deep-teal text-white shadow-[0_0_0_6px_rgba(24,183,176,0.16),0_8px_24px_rgba(24,183,176,0.4)]"
                        : isDone
                          ? "bg-[#0d4a5c] text-bright-teal ring-1 ring-bright-teal/45"
                          : "bg-[#0b3f53] text-pale-teal/70 ring-1 ring-white/15",
                    )}
                  >
                    {isActive && !reducedMotion && (
                      <span aria-hidden="true" className="absolute inset-0 animate-ping rounded-full bg-bright-teal/25 [animation-duration:2.2s]" />
                    )}
                    {isDone ? <CircleCheck className="relative size-6" aria-hidden="true" /> : <Icon className="relative size-6" aria-hidden="true" />}
                  </span>

                  <span className="min-w-0 flex-1">
                    <span className="flex flex-wrap items-baseline gap-x-2 text-xs font-bold text-warm-gold">
                      <span lang="gu" className="leading-normal">
                        પગલું {gu(i + 1)}
                      </span>
                      <span className="text-warm-gold/70">Step {i + 1}</span>
                      {isDone && (
                        <span className="rounded-full bg-bright-teal/15 px-2 py-0.5 text-[0.68rem] text-bright-teal">
                          <span lang="gu">થઈ ગયું</span> · Done
                        </span>
                      )}
                    </span>
                    <span
                      lang="gu"
                      className={cn("block text-lg leading-snug font-bold sm:text-xl", isActive ? "text-white" : "text-pale-teal/90")}
                    >
                      {s.titleGu}
                    </span>
                    <span className="block text-sm font-semibold text-pale-teal/65">{s.title}</span>
                    {/* The description opens for the current step only */}
                    <span
                      className={cn(
                        "grid transition-[grid-template-rows,opacity] duration-500",
                        isActive ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
                      )}
                    >
                      <span className="overflow-hidden">
                        <span lang="gu" className="block pt-2 text-base leading-relaxed text-pale-teal">
                          {s.textGu}
                        </span>
                        <span className="block pt-0.5 text-sm leading-relaxed text-pale-teal/65">{s.text}</span>
                      </span>
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}

function ControlButton({
  onClick,
  disabled,
  primary,
  gu: labelGu,
  en,
  icon,
  iconAfter,
}: {
  onClick: () => void;
  disabled?: boolean;
  primary?: boolean;
  gu: string;
  en: string;
  icon: ReactNode;
  iconAfter?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={cn(
        "flex h-16 items-center justify-center gap-2 rounded-2xl px-2 transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-35",
        primary
          ? "bg-gold text-navy shadow-[0_6px_20px_rgba(213,163,79,0.35)] hover:bg-warm-gold enabled:active:scale-[0.97]"
          : "bg-white/10 text-white ring-1 ring-white/15 enabled:hover:bg-white/[0.16] enabled:active:scale-[0.97]",
        iconAfter && "flex-row-reverse",
      )}
    >
      {icon}
      <span className="flex flex-col items-center leading-tight">
        <span lang="gu" className="text-[1.05rem] leading-tight font-bold">
          {labelGu}
        </span>
        <span className={cn("text-[0.7rem] font-semibold", primary ? "text-navy/70" : "text-pale-teal/70")}>{en}</span>
      </span>
    </button>
  );
}

/* ------------------------------------------------------------------
   Diagram: the phone on the left, the Trust systems on the right.
   A fixed 608 × 528 canvas from the md breakpoint (where it fits), so
   the SVG connectors use the same pixel coordinates as the boxes.
   Below md only the phone shows, with a chip naming the system.
------------------------------------------------------------------- */

const PHONE_X = 284;
const NODE_X = 384;
const nodeOrder: FlowNodeId[] = ["crm", "notices", "payment"];
const nodeY: Record<FlowNodeId, number> = { crm: 96, notices: 264, payment: 432 };
const portY: Record<FlowNodeId, number> = { crm: 196, notices: 264, payment: 332 };
const connector = (id: FlowNodeId) =>
  `M${PHONE_X} ${portY[id]} C ${PHONE_X + 58} ${portY[id]}, ${NODE_X - 58} ${nodeY[id]}, ${NODE_X} ${nodeY[id]}`;

function FlowDiagram({
  stepId,
  t,
  sample,
  active,
  plan,
  reducedMotion,
  entrance,
  phoneRef,
}: {
  stepId: FlowStepId;
  t: number;
  sample: FlowSample;
  active: number;
  plan: StepTimeline;
  reducedMotion: boolean;
  entrance: (animation: string, delay?: number) => { className: string; style: CSSProperties };
  phoneRef: React.RefObject<HTMLDivElement | null>;
}) {
  const activeNode = flowSteps[active].node;
  const sent = t >= plan.send;
  const received = t >= plan.send + 900;
  const ActiveIcon = flowNodes[activeNode].icon;

  return (
    <>
      <div className="relative mx-auto h-[33rem] w-full max-w-[38rem]">
        {/* Connectors */}
        <svg className="absolute inset-0 hidden h-full w-full md:block" viewBox="0 0 608 528" fill="none">
          <defs>
            <linearGradient id="flow-gradient" x1={PHONE_X} y1="0" x2={NODE_X} y2="0" gradientUnits="userSpaceOnUse">
              <stop stopColor="#18b7b0" />
              <stop offset="1" stopColor="#e9bc70" />
            </linearGradient>
            <filter id="flow-glow" x="-200%" y="-200%" width="500%" height="500%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          {nodeOrder.map((id, i) => {
            const on = id === activeNode;
            const flowing = on && sent;
            const { className, style } = entrance("animate-fade-in", 500 + i * 140);
            return (
              <g key={id} className={className} style={style}>
                <path d={connector(id)} stroke="rgba(255,255,255,0.14)" strokeWidth="2" strokeDasharray="4 6" />
                {on && (
                  <path
                    d={connector(id)}
                    stroke="url(#flow-gradient)"
                    strokeWidth="2.5"
                    strokeDasharray="10 6"
                    strokeLinecap="round"
                    className={cn("transition-opacity duration-500", flowing ? "animate-dash-flow" : "opacity-35")}
                    style={plan.fromSystem ? { animationDirection: "reverse" } : undefined}
                  />
                )}
                {flowing && !reducedMotion && (
                  <circle r="5.5" fill="#e9bc70" filter="url(#flow-glow)">
                    <animateMotion
                      dur="1.3s"
                      repeatCount="indefinite"
                      path={connector(id)}
                      keyPoints={plan.fromSystem ? "1;0" : "0;1"}
                      keyTimes="0;1"
                      calcMode="linear"
                    />
                  </circle>
                )}
                <circle cx={PHONE_X} cy={portY[id]} r="4" fill={on ? "#18b7b0" : "rgba(255,255,255,0.22)"} />
                <circle cx={NODE_X} cy={nodeY[id]} r="4" fill={on ? "#e9bc70" : "rgba(255,255,255,0.22)"} />
              </g>
            );
          })}
        </svg>

        {/* Trust systems */}
        <p
          className={cn(
            "absolute top-5 right-0 hidden w-56 text-center text-[0.68rem] font-bold tracking-[0.14em] text-pale-teal/55 uppercase md:block",
            entrance("animate-fade-in", 450).className,
          )}
          style={entrance("animate-fade-in", 450).style}
        >
          <span lang="gu" className="tracking-normal normal-case">
            ટ્રસ્ટની સિસ્ટમ
          </span>{" "}
          · Trust systems
        </p>
        {nodeOrder.map((id, i) => {
          const node = flowNodes[id];
          const Icon = node.icon;
          const on = id === activeNode;
          const { className, style } = entrance("animate-slide-left", 550 + i * 140);
          return (
            <div key={id} className={cn("absolute right-0 hidden w-56 md:block", className)} style={{ ...style, top: nodeY[id] - 32 }}>
              <div
                className={cn(
                  "relative flex h-16 items-center gap-3 rounded-2xl px-3 backdrop-blur transition-all duration-500",
                  on
                    ? "scale-[1.04] bg-teal/25 shadow-[0_0_36px_rgba(24,183,176,0.38)] ring-1 ring-bright-teal/65"
                    : "bg-white/[0.05] ring-1 ring-white/12",
                )}
              >
                <span
                  className={cn(
                    "relative grid size-10 shrink-0 place-items-center rounded-xl transition-colors duration-500",
                    on ? "bg-gradient-to-br from-bright-teal to-teal text-white" : "bg-white/10 text-pale-teal/70",
                  )}
                >
                  <Icon className="size-5" />
                  {on && sent && !received && <span className="absolute -top-1 -right-1 size-3 animate-ping rounded-full bg-warm-gold" />}
                </span>
                <span className="min-w-0 leading-tight">
                  <span lang="gu" className={cn("block text-[0.95rem] leading-snug font-bold", on ? "text-white" : "text-pale-teal/85")}>
                    {node.titleGu}
                  </span>
                  <span className="block text-[0.7rem] whitespace-nowrap text-pale-teal/60">
                    <span lang="gu">{node.detailGu}</span> · {node.detail}
                  </span>
                </span>
                {on && received && (
                  <span className="absolute -top-2 -right-2 grid size-6 animate-pop-in place-items-center rounded-full bg-emerald-500 text-white shadow-[0_0_0_3px_#06314a]">
                    <CircleCheck className="size-4" />
                  </span>
                )}
              </div>
            </div>
          );
        })}

        {/* Phone */}
        <div
          ref={phoneRef}
          className={cn(
            "absolute top-2 left-1/2 h-[32rem] w-64 -translate-x-1/2 md:left-6 md:translate-x-0",
            entrance("animate-rise-in", 0).className,
          )}
          style={entrance("animate-rise-in", 0).style}
        >
          <div className="h-full animate-soft-float">
            <div className="absolute -inset-6 rounded-[3rem] bg-bright-teal/20 blur-2xl" />
            <div className="relative h-full rounded-[2.7rem] bg-[#06202c] p-[7px] shadow-[0_30px_60px_rgba(0,0,0,0.45)] ring-1 ring-white/15">
              <div className="relative flex h-full flex-col overflow-hidden rounded-[2.25rem] bg-ivory">
                {/* Notch + status bar */}
                <div className="absolute top-2 left-1/2 z-30 h-5 w-20 -translate-x-1/2 rounded-full bg-[#06202c]" />
                <div className="flex items-center justify-between bg-navy px-5 pt-2.5 pb-1 text-[0.6rem] font-semibold text-white">
                  <span>10:30</span>
                  <span className="flex items-center gap-1">
                    <Signal className="size-2.5" />
                    <Wifi className="size-2.5" />
                    <BatteryFull className="size-3" />
                  </span>
                </div>
                {/* App bar */}
                <div className="flex items-center gap-2 bg-gradient-to-r from-navy to-deep-teal px-3.5 pt-2 pb-3">
                  <span className="grid size-8 place-items-center rounded-full bg-white p-0.5">
                    <Image src="/logo/logo.png" alt="" width={28} height={28} className="size-7 rounded-full object-contain" />
                  </span>
                  <span className="leading-tight">
                    <span lang="gu" className="block text-[0.78rem] leading-tight font-bold text-white">
                      મેવાડા વેલફેર ટ્રસ્ટ
                    </span>
                    <span className="block text-[0.58rem] font-medium text-pale-teal/80">Member CRM</span>
                  </span>
                </div>

                {/* Screen for the current step */}
                <div key={stepId} className="relative flex-1 animate-screen-in overflow-hidden px-3.5 pt-3">
                  <PhoneScreen id={stepId} t={t} sample={sample} />
                </div>

                {/* Footer: sample label + step dots */}
                <div className="flex items-center justify-between px-4 pt-2 pb-4">
                  <span className="rounded-full bg-pale-cream px-2 py-0.5 text-[0.58rem] font-bold text-saffron-700">
                    <span lang="gu">નમૂના સ્ક્રીન</span> · Sample
                  </span>
                  <span className="flex gap-1">
                    {flowSteps.map((s, i) => (
                      <span
                        key={s.id}
                        className={cn("h-1.5 rounded-full transition-all duration-500", i === active ? "w-4 bg-teal" : "w-1.5 bg-line")}
                      />
                    ))}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Small screens: which Trust system this step talks to */}
      <div className="mt-3 flex justify-center md:hidden">
        <span className="inline-flex items-center gap-2 rounded-full bg-white/[0.07] px-4 py-2 ring-1 ring-white/15">
          <span className="text-xs text-pale-teal/70">
            <span lang="gu">{plan.fromSystem ? "માહિતી અહીંથી" : "માહિતી જાય છે"}</span>
          </span>
          <span className={cn("grid size-6 place-items-center rounded-full", sent ? "bg-bright-teal text-white" : "bg-white/10 text-pale-teal")}>
            <ActiveIcon className="size-3.5" />
          </span>
          <span lang="gu" className="text-sm font-bold text-white">
            {flowNodes[activeNode].titleGu}
          </span>
          {received ? (
            <CircleCheck className="size-4 animate-pop-in text-emerald-400" />
          ) : (
            sent && <span className="size-2 animate-ping rounded-full bg-warm-gold" />
          )}
        </span>
      </div>
    </>
  );
}

/* ------------------------------------------------------------------
   Phone screens: illustrative only, no real member data.
   Each screen is drawn from `t`, the time into its step; Infinity
   (reduced motion) shows the finished screen without the finger.
------------------------------------------------------------------- */

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const easeOut = (p: number) => 1 - (1 - p) ** 3;
function typed(text: string, t: number, from: number, every: number) {
  return text.slice(0, Math.max(0, Math.min(text.length, Math.floor((t - from) / every) + 1)));
}

/** A finger that moves in, taps at `at`, and leaves. Its tip sits on the parent's anchor point. */
function Finger({ t, at, className }: { t: number; at: number; className: string }) {
  const show = t >= at - 750 && t < at + 650;
  const press = t >= at && t < at + 220;
  const ripple = t >= at && t < at + 700;
  return (
    <span
      className={cn(
        "pointer-events-none absolute z-20 transition-[opacity,translate] duration-500 ease-out",
        show ? "translate-x-0 translate-y-0 opacity-100" : "translate-x-5 translate-y-6 opacity-0",
        className,
      )}
    >
      {ripple && <span className="absolute -top-3.5 -left-3.5 size-7 animate-tap-ripple rounded-full bg-white/80 ring-2 ring-teal/70" />}
      <svg
        viewBox="0 0 24 24"
        className={cn(
          "relative -mt-0.5 -ml-3.5 block size-8 drop-shadow-[0_4px_6px_rgba(7,54,74,0.35)] transition-transform duration-150",
          press && "scale-90",
        )}
        fill="#fff"
        stroke="#07364a"
        strokeWidth="1.3"
        strokeLinejoin="round"
        strokeLinecap="round"
      >
        <path d="M9 3a1.5 1.5 0 0 1 3 0v7.6a1.3 1.3 0 0 1 2.6 0v.8a1.3 1.3 0 0 1 2.6 0v.8a1.3 1.3 0 0 1 2.6.1V17a5 5 0 0 1-5 5h-2.6a5 5 0 0 1-3.9-1.9l-3.6-4.6a1.5 1.5 0 0 1 2.3-1.9L9 15.6Z" />
        <path d="M12 10.6v2.6M14.6 11.4v2.2M17.2 12.2v1.8" fill="none" />
      </svg>
    </span>
  );
}

function ScreenTitle({ gu: titleGu, en }: { gu: string; en: string }) {
  return (
    <div className="mb-2.5">
      <p lang="gu" className="text-[0.98rem] leading-tight font-bold text-navy">
        {titleGu}
      </p>
      <p className="text-[0.58rem] font-semibold tracking-[0.12em] text-muted uppercase">{en}</p>
    </div>
  );
}

function Row({ gu: labelGu, en, value, strong, show = true }: { gu: string; en: string; value: ReactNode; strong?: boolean; show?: boolean }) {
  return (
    <div
      className={cn(
        "flex items-center justify-between gap-2 border-b border-dashed border-line py-1.5 last:border-0",
        show ? "animate-fade-up" : "opacity-0",
      )}
    >
      <span className="leading-tight">
        <span lang="gu" className="block text-[0.68rem] leading-tight text-ink/75">
          {labelGu}
        </span>
        <span className="block text-[0.52rem] text-muted">{en}</span>
      </span>
      <span className={cn("text-right text-[0.7rem] font-semibold whitespace-nowrap text-navy", strong && "text-[0.85rem] font-extrabold")}>
        {value}
      </span>
    </div>
  );
}

function Spinner({ className }: { className?: string }) {
  return <LoaderCircle className={cn("animate-spin", className)} />;
}

const confetti = Array.from({ length: 14 }, (_, i) => {
  const angle = (i / 14) * Math.PI * 2 + 0.3;
  const distance = 46 + (i % 3) * 12;
  return {
    x: Math.round(Math.cos(angle) * distance),
    y: Math.round(Math.sin(angle) * distance * 0.8 + 16),
    r: (i % 2 ? 1 : -1) * (140 + i * 25),
    color: ["#d5a34f", "#18b7b0", "#e9bc70", "#10b981", "#078c91"][i % 5],
    delay: (i % 4) * 45,
  };
});

function PhoneScreen({ id, t, sample }: { id: FlowStepId; t: number; sample: FlowSample }) {
  const live = Number.isFinite(t);
  const amountText = sample.amount === null ? "—" : formatINR(sample.amount);

  switch (id) {
    case "search": {
      const query = typed(sample.memberNo, t, 500, 280);
      const typing = live && t < 2300;
      const loading = live && t >= 2350 && t < 3300;
      const pressed = live && t >= 2300 && t < 2520;
      return (
        <>
          <ScreenTitle gu="સભાસદ શોધો" en="Find member" />
          <p className="mb-1 text-[0.62rem] text-muted">
            <span lang="gu">સભાસદ નંબર અથવા નામ</span> · No. or name
          </p>
          <div
            className={cn(
              "flex h-10 items-center gap-2 rounded-xl bg-white px-3 shadow-soft ring-1 transition-shadow duration-300",
              typing ? "ring-2 ring-teal" : "ring-line",
            )}
          >
            <Search className="size-4 text-teal" />
            <span className="text-[0.85rem] font-bold tracking-wider text-navy">{query}</span>
            {typing && <span className="-ml-1.5 h-4 w-px animate-caret bg-teal" />}
          </div>
          <div className="relative mt-2.5">
            <div
              className={cn(
                "flex h-10 items-center justify-center gap-1.5 rounded-full bg-deep-teal text-white transition-transform duration-150",
                pressed && "scale-95 brightness-110",
              )}
            >
              {loading ? <Spinner className="size-4" /> : <Search className="size-3.5" />}
              <span lang="gu" className="text-[0.85rem] leading-none font-bold">
                {loading ? "શોધી રહ્યા છીએ…" : "શોધો"}
              </span>
              {!loading && <span className="text-[0.62rem] font-semibold text-pale-teal/80">· Search</span>}
            </div>
            {live && <Finger t={t} at={2300} className="top-1/2 left-[62%]" />}
          </div>

          {loading &&
            [0, 1].map((n) => (
              <div key={n} className="mt-2.5 flex animate-pulse items-center gap-2.5 rounded-xl bg-white/70 p-2.5 ring-1 ring-line/70">
                <span className="size-9 rounded-full bg-line" />
                <span className="flex-1 space-y-1.5">
                  <span className="block h-2 w-3/4 rounded-full bg-line" />
                  <span className="block h-2 w-1/2 rounded-full bg-line/70" />
                </span>
              </div>
            ))}

          {t >= 3300 && (
            <>
              <div className="mt-3 flex animate-fade-up items-center gap-2.5 rounded-xl bg-white p-2.5 shadow-lift ring-2 ring-emerald-400/70">
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-pale-teal text-teal">
                  <UserRound className="size-5" />
                </span>
                <span className="min-w-0 flex-1 leading-tight">
                  <span lang="gu" className="block text-[0.8rem] leading-tight font-bold whitespace-nowrap text-navy">
                    સભાસદ નં. {sample.memberNo}
                  </span>
                  <span lang="gu" className="block text-[0.65rem] leading-snug text-muted">
                    નમૂના સભાસદ
                  </span>
                  <span className="mt-0.5 inline-block rounded-full bg-emerald-50 px-1.5 text-[0.55rem] font-bold text-emerald-700">
                    <span lang="gu">સક્રિય</span> · Active
                  </span>
                </span>
                <CircleCheck className="size-5 shrink-0 text-emerald-600" />
              </div>
              {t >= 4000 && (
                <p className="mt-2.5 flex animate-pop-in items-center justify-center gap-1 text-[0.68rem] font-bold text-emerald-700">
                  <CircleCheck className="size-3.5" />
                  <span lang="gu">માહિતી મળી ગઈ</span> · Found
                </p>
              )}
            </>
          )}
        </>
      );
    }

    case "update": {
      const editing = t >= 1300;
      const typing = live && t >= 1300 && t < 3000;
      const newMobile = typed("98765 43210", t, 1700, 100);
      const saving = live && t >= 3550 && t < 4300;
      const saved = t >= 4300;
      const pressed = live && t >= 3500 && t < 3720;
      return (
        <>
          <ScreenTitle gu="મારી વિગત" en="My details" />
          <Field icon={MapPin} gu="સરનામું" en="Address">
            <span lang="gu">પાલનપુર, બનાસકાંઠા</span>
          </Field>
          <Field icon={Phone} gu="મોબાઇલ" en="Mobile" focused={typing} edited={editing && !typing}>
            {editing ? (
              <>
                <span className="tracking-wide">{newMobile}</span>
                {typing && <span className="ml-px inline-block h-3.5 w-px animate-caret bg-teal align-middle" />}
              </>
            ) : (
              <span className="tracking-wide">98••• ••210</span>
            )}
          </Field>
          <Field icon={Mail} gu="ઇ-મેલ" en="E-mail">
            member@example.com
          </Field>

          <div className="relative mt-3">
            <div
              className={cn(
                "flex h-10 items-center justify-center gap-1.5 rounded-full text-white transition-all duration-300",
                saved ? "bg-emerald-600" : "bg-deep-teal",
                pressed && "scale-95",
              )}
            >
              {saving ? <Spinner className="size-4" /> : saved ? <CircleCheck className="size-4" /> : null}
              <span lang="gu" className="text-[0.85rem] leading-none font-bold">
                {saving ? "સચવાય છે…" : saved ? "સચવાઈ ગયું" : "સાચવો"}
              </span>
              <span className="text-[0.62rem] font-semibold text-white/75">· {saving ? "Saving" : saved ? "Saved" : "Save"}</span>
            </div>
            {live && <Finger t={t} at={3500} className="top-1/2 left-[60%]" />}
          </div>
          {saved && (
            <div className="mt-2.5 flex animate-fade-up items-center justify-center gap-1.5 rounded-full bg-emerald-50 py-1.5 text-[0.66rem] font-bold text-emerald-700 ring-1 ring-emerald-200">
              <CircleCheck className="size-3.5" /> <span lang="gu">વિગત અપડેટ થઈ</span> · Updated
            </div>
          )}
        </>
      );
    }

    case "amount": {
      const shown = sample.amount === null ? amountText : formatINR(Math.round(sample.amount * easeOut(clamp01((t - 500) / 1500))));
      const highlight = t >= 2600;
      const opening = live && t >= 6300;
      const pressed = live && t >= 6200 && t < 6420;
      return (
        <>
          <ScreenTitle gu="ભરવાનો ફાળો" en="Amount due" />
          <div
            className={cn(
              "relative rounded-2xl bg-gradient-to-br from-navy to-deep-teal p-3.5 text-white shadow-lift",
              highlight && live && "animate-ring-pulse",
            )}
          >
            {highlight && (
              <span className="absolute -top-2 right-2 animate-pop-in rounded-full bg-gold px-2 py-0.5 text-[0.55rem] font-extrabold text-navy shadow">
                <span lang="gu">ભરવાની રકમ</span>
              </span>
            )}
            <p lang="gu" className="text-[0.72rem] leading-tight font-semibold text-warm-gold">
              મૃત્યુ સહાય ફાળો
            </p>
            <p className="text-[0.58rem] text-pale-teal/80">{sample.period}</p>
            <p className="mt-2 font-display text-[1.85rem] leading-none font-extrabold tabular-nums">{shown}</p>
            <p lang="gu" className="mt-1.5 text-[0.62rem] leading-tight text-pale-teal/85">
              સભાસદ નં. {sample.memberNo}
            </p>
          </div>
          <div className="mt-2.5 rounded-xl bg-white px-3 py-1 shadow-soft ring-1 ring-line">
            <Row gu="નોટિસ" en="Notice" value={<span lang="gu">છેલ્લી · Latest</span>} show={t >= 2100} />
            <Row gu="આધાર" en="Based on" value={<span lang="gu">સભાસદ નંબર</span>} show={t >= 2350} />
            <Row gu="ક્યાં ભરશો" en="Pay at" value={<span lang="gu">ઓનલાઇન / સેન્ટર</span>} show={t >= 2600} />
          </div>
          <div className="relative mt-3">
            <div
              className={cn(
                "flex h-10 items-center justify-center gap-1.5 rounded-full bg-gold text-navy shadow-[0_6px_18px_rgba(213,163,79,0.45)] transition-transform duration-150",
                pressed && "scale-95",
              )}
            >
              {opening && <Spinner className="size-4" />}
              <span lang="gu" className="text-[0.85rem] leading-none font-extrabold">
                {opening ? "ખુલે છે…" : "હવે ભરો"}
              </span>
              <span className="text-[0.62rem] font-bold text-navy/70">· {opening ? "Opening" : "Pay now"}</span>
            </div>
            {live && <Finger t={t} at={6200} className="top-1/2 left-[62%]" />}
          </div>
        </>
      );
    }

    case "pay": {
      const picked = t >= 1100;
      const processing = live && t >= 3000;
      const success = t >= 5600;
      const pressed = live && t >= 2700 && t < 2920;
      return (
        <>
          <ScreenTitle gu="ઓનલાઇન ચુકવણી" en="Pay online" />
          <div className="rounded-xl bg-white px-3 py-1 shadow-soft ring-1 ring-line">
            <Row gu="સભાસદ નં." en="Member No." value={sample.memberNo} />
            <Row gu="સમયગાળો" en="Period" value={sample.period.replace(/\s*–\s*/, "–")} />
            <Row gu="કુલ રકમ" en="Total" value={amountText} strong />
          </div>

          <p className="mt-2.5 mb-1.5 text-[0.62rem] text-muted">
            <span lang="gu">ચુકવણીની રીત</span> · Pay with
          </p>
          <div className="grid grid-cols-3 gap-1.5">
            {[
              { icon: QrCode, gu: "UPI", en: "UPI" },
              { icon: CreditCard, gu: "કાર્ડ", en: "Card" },
              { icon: Landmark, gu: "નેટ બેંકિંગ", en: "Net banking" },
            ].map((m, i) => {
              const selected = picked && i === 0;
              return (
                <div
                  key={m.en}
                  className={cn(
                    "relative flex h-14 flex-col items-center justify-center rounded-xl bg-white text-center ring-1 transition-all duration-300",
                    selected ? "bg-pale-teal ring-2 ring-teal" : "ring-line",
                  )}
                >
                  <m.icon className={cn("size-4", selected ? "text-teal" : "text-muted")} />
                  <span lang="gu" className="mt-0.5 text-[0.6rem] leading-tight font-bold text-navy">
                    {m.gu}
                  </span>
                  {selected && (
                    <CircleCheck className="absolute -top-1.5 -right-1.5 size-4 animate-pop-in rounded-full bg-white text-teal" />
                  )}
                  {i === 0 && live && <Finger t={t} at={1100} className="top-[55%] left-[58%]" />}
                </div>
              );
            })}
          </div>

          <div className="relative mt-3">
            <div
              className={cn(
                "flex h-11 items-center justify-center gap-1.5 rounded-full bg-gold text-navy shadow-[0_6px_18px_rgba(213,163,79,0.45)] transition-transform duration-150",
                pressed && "scale-95",
              )}
            >
              <LockKeyhole className="size-4" />
              <span className="text-[0.85rem] leading-none font-extrabold">
                {amountText} <span lang="gu">ભરો</span>
              </span>
              <span className="text-[0.62rem] font-bold text-navy/70">· Pay</span>
            </div>
            {live && <Finger t={t} at={2700} className="top-1/2 left-[64%]" />}
          </div>
          <p className="mt-2 flex items-center justify-center gap-1 text-[0.6rem] font-semibold text-muted">
            <ShieldCheck className="size-3.5 text-teal" /> <span lang="gu">સુરક્ષિત ચુકવણી</span> · Secure
          </p>

          {/* Processing, then success */}
          {processing && (
            <div className="absolute inset-0 z-30 flex animate-fade-in flex-col items-center justify-center bg-ivory/95 px-5 text-center backdrop-blur-sm">
              {success ? (
                <>
                  <span className="grid size-16 animate-pop-in place-items-center rounded-full bg-gradient-to-br from-emerald-400 to-teal text-white shadow-[0_10px_24px_rgba(7,140,145,0.35)]">
                    <CircleCheck className="size-8" />
                  </span>
                  <p lang="gu" className="mt-3 animate-fade-up text-[1.05rem] leading-tight font-extrabold text-navy">
                    ચુકવણી સફળ!
                  </p>
                  <p className="text-[0.66rem] text-muted">Payment successful</p>
                </>
              ) : (
                <>
                  <span className="relative grid size-16 place-items-center">
                    <span className="absolute inset-0 animate-spin rounded-full border-4 border-teal/15 border-t-teal" />
                    <LockKeyhole className="size-6 text-deep-teal" />
                  </span>
                  <p lang="gu" className="mt-3 text-[0.95rem] leading-tight font-bold text-navy">
                    ચુકવણી થઈ રહી છે…
                  </p>
                  <p className="text-[0.64rem] text-muted">Processing payment</p>
                  <span className="mt-3 block h-1.5 w-36 overflow-hidden rounded-full bg-line">
                    <span
                      className="block h-full rounded-full bg-gradient-to-r from-teal to-gold transition-[width] duration-100 ease-linear"
                      style={{ width: `${clamp01((t - 3000) / 2600) * 100}%` }}
                    />
                  </span>
                  <p className="mt-3 rounded-full bg-pale-cream px-2.5 py-1 text-[0.6rem] font-bold text-saffron-700">
                    <span lang="gu">પેજ બંધ ન કરો</span> · Don&apos;t close
                  </p>
                </>
              )}
            </div>
          )}
        </>
      );
    }

    case "receipt": {
      const downloaded = t >= 3900;
      const pressed = live && t >= 3600 && t < 3820;
      return (
        <div className="text-center">
          <div className="relative mx-auto mt-1 size-14">
            {live &&
              confetti.map((c, i) => (
                <span
                  key={i}
                  className="absolute top-1/2 left-1/2 h-2.5 w-1.5 animate-confetti rounded-[1px]"
                  style={
                    {
                      background: c.color,
                      "--x": `${c.x}px`,
                      "--y": `${c.y}px`,
                      "--r": `${c.r}deg`,
                      animationDelay: `${250 + c.delay}ms`,
                    } as CSSProperties
                  }
                />
              ))}
            <svg viewBox="0 0 52 52" className="relative size-14 drop-shadow-[0_8px_16px_rgba(7,140,145,0.35)]">
              <circle cx="26" cy="26" r="25" className="animate-pop-in fill-emerald-500" />
              <path
                d="M15 27l7 7 15-15"
                fill="none"
                stroke="#fff"
                strokeWidth="4.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                pathLength={1}
                strokeDasharray="1"
                className="animate-draw [animation-delay:300ms]"
              />
            </svg>
          </div>
          <p lang="gu" className="mt-2 animate-fade-up text-[1.05rem] leading-tight font-extrabold text-navy [animation-delay:400ms]">
            ચુકવણી સફળ!
          </p>
          <p className="animate-fade-up text-[0.62rem] text-muted [animation-delay:450ms]">Payment successful</p>

          {t >= 900 && (
            <div className="relative mt-2.5 animate-fade-up rounded-xl bg-white px-3 pt-2 pb-1 text-left shadow-lift ring-1 ring-line">
              <div className="flex items-center justify-between border-b border-line pb-1.5">
                <span className="leading-tight">
                  <span lang="gu" className="block text-[0.75rem] leading-tight font-bold text-navy">
                    ડિજિટલ રસીદ
                  </span>
                  <span className="block text-[0.52rem] text-muted">Digital receipt</span>
                </span>
                <ReceiptText className="size-4 text-teal" />
              </div>
              <Row gu="સભાસદ નં." en="Member No." value={sample.memberNo} show={t >= 1100} />
              <Row gu="રકમ" en="Amount" value={amountText} strong show={t >= 1300} />
              <Row
                gu="સ્થિતિ"
                en="Status"
                value={
                  <span className="text-emerald-700">
                    <span lang="gu">ભરાઈ ગયું</span> · Paid
                  </span>
                }
                show={t >= 1500}
              />
            </div>
          )}

          <div className="relative mt-2.5">
            <div
              className={cn(
                "flex h-10 items-center justify-center gap-1.5 rounded-full text-white transition-all duration-300",
                downloaded ? "bg-emerald-600" : "bg-deep-teal",
                pressed && "scale-95",
              )}
            >
              {downloaded ? <CircleCheck className="size-4" /> : <Download className="size-4" />}
              <span lang="gu" className="text-[0.8rem] leading-none font-bold">
                {downloaded ? "રસીદ સચવાઈ" : "રસીદ ડાઉનલોડ કરો"}
              </span>
            </div>
            {live && <Finger t={t} at={3600} className="top-1/2 left-[64%]" />}
          </div>
        </div>
      );
    }
  }
}

function Field({
  icon: Icon,
  gu: labelGu,
  en,
  focused,
  edited,
  children,
}: {
  icon: typeof MapPin;
  gu: string;
  en: string;
  focused?: boolean;
  edited?: boolean;
  children: ReactNode;
}) {
  return (
    <div
      className={cn(
        "relative mb-2 rounded-xl bg-white px-2.5 py-1.5 shadow-soft transition-shadow duration-300",
        focused ? "ring-2 ring-teal" : "ring-1 ring-line",
      )}
    >
      <span className="flex items-baseline gap-1">
        <span lang="gu" className="text-[0.62rem] leading-tight font-semibold text-ink/70">
          {labelGu}
        </span>
        <span className="text-[0.5rem] font-semibold text-muted uppercase">{en}</span>
      </span>
      <span className="flex min-h-5 items-center gap-1.5 text-[0.74rem] font-semibold text-navy">
        <Icon className="size-3.5 shrink-0 text-teal" />
        <span className="leading-snug">{children}</span>
      </span>
      {edited && (
        <span className="absolute top-1.5 right-2 inline-flex animate-pop-in items-center gap-0.5 rounded-full bg-pale-cream px-1.5 text-[0.52rem] font-bold text-saffron-700">
          <PencilLine className="size-2.5" />
          <span lang="gu">સુધાર્યું</span>
        </span>
      )}
    </div>
  );
}
