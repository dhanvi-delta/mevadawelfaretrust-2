"use client";

import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import {
  BatteryFull,
  BellRing,
  Calculator,
  CircleCheck,
  Database,
  Download,
  LockKeyhole,
  Mail,
  MapPin,
  Pause,
  Phone,
  Play,
  ReceiptText,
  Search,
  ShieldCheck,
  Signal,
  Smartphone,
  UserRound,
  UserRoundPen,
  Wifi,
  type LucideIcon,
} from "lucide-react";
import { flowNodes, flowSteps, type FlowNodeId, type FlowStepId } from "@/data/digitalFlow";
import { cn } from "@/lib/utils";

/** How long each step stays on screen while the demo plays. */
const STEP_MS = 4000;

const stepIcons: Record<FlowStepId, LucideIcon> = {
  search: Search,
  update: UserRoundPen,
  amount: Calculator,
  pay: Smartphone,
  receipt: ReceiptText,
};

const nodeIcons: Record<FlowNodeId, LucideIcon> = {
  crm: Database,
  notices: BellRing,
  payment: ShieldCheck,
};

/**
 * Node boxes and the connectors that join them to the phone. The diagram is a
 * fixed 576 × 480 canvas (it only shows from the sm breakpoint, where it fits),
 * so the SVG paths can use the same pixel coordinates as the boxes.
 */
const nodeLayout: Record<FlowNodeId, { top: number; path: string }> = {
  crm: { top: 52, path: "M252 172 C 328 172, 324 80, 400 80" },
  notices: { top: 212, path: "M252 240 C 328 240, 324 240, 400 240" },
  payment: { top: 372, path: "M252 308 C 328 308, 324 400, 400 400" },
};
const nodeOrder: FlowNodeId[] = ["crm", "notices", "payment"];

const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";
function subscribeReducedMotion(onChange: () => void) {
  const query = window.matchMedia(REDUCED_MOTION);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

export interface FlowSample {
  memberNo: string;
  amount: string;
  period: string;
}

export function DigitalFlowDemo({ sample }: { sample: FlowSample }) {
  const [active, setActive] = useState(0);
  /** null until the visitor presses play/pause or picks a step; then their choice wins. */
  const [userPlaying, setUserPlaying] = useState<boolean | null>(null);
  const [hovering, setHovering] = useState(false);
  const [onScreen, setOnScreen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    () => window.matchMedia(REDUCED_MOTION).matches,
    () => false,
  );

  const playing = userPlaying ?? !reducedMotion;
  const running = playing && onScreen && !hovering;

  // Only play while the section is on screen.
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting), {
      rootMargin: "0px 0px -15% 0px",
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(() => setActive((i) => (i + 1) % flowSteps.length), STEP_MS);
    return () => window.clearTimeout(timer);
  }, [running, active]);

  const step = flowSteps[active];
  const activeNode = step.node;

  return (
    <div
      ref={rootRef}
      className="mt-12 grid items-center gap-10 lg:mt-16 lg:grid-cols-[1fr_1.1fr] lg:gap-14"
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
    >
      {/* ── Steps ─────────────────────────────────────────── */}
      <div className="order-2 mx-auto w-full max-w-2xl lg:order-1 lg:max-w-none">
        <div className="mb-4 flex items-center justify-between gap-3">
          <p className="text-xs font-bold tracking-[0.16em] text-warm-gold uppercase">
            5 simple steps
          </p>
          <button
            type="button"
            onClick={() => setUserPlaying(!playing)}
            className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-full bg-white/10 px-3 text-xs font-semibold whitespace-nowrap text-pale-teal ring-1 ring-white/15 transition-colors hover:bg-white/15 hover:text-white"
          >
            {playing ? <Pause className="size-3.5" aria-hidden="true" /> : <Play className="size-3.5" aria-hidden="true" />}
            <span>{playing ? "Pause demo" : "Play demo"}</span>
          </button>
        </div>

        <ol className="relative space-y-2">
          {/* Rail behind the step icons, filled up to the current step */}
          <span aria-hidden="true" className="absolute top-7 bottom-7 left-[1.85rem] w-0.5 rounded-full bg-white/10" />
          <span
            aria-hidden="true"
            className="absolute top-7 left-[1.85rem] w-0.5 rounded-full bg-gradient-to-b from-bright-teal to-warm-gold transition-[height] duration-700 ease-out"
            style={{ height: `calc((100% - 3.5rem) * ${active / (flowSteps.length - 1)})` }}
          />

          {flowSteps.map((s, i) => {
            const Icon = stepIcons[s.id];
            const isActive = i === active;
            const isDone = i < active;
            return (
              <li key={s.id}>
                <button
                  type="button"
                  onClick={() => {
                    setActive(i);
                    setUserPlaying(false);
                  }}
                  aria-current={isActive ? "step" : undefined}
                  className={cn(
                    "relative flex w-full items-start gap-4 rounded-2xl p-3 pr-4 text-left transition-colors duration-300",
                    isActive ? "bg-white/[0.08] ring-1 ring-white/15" : "hover:bg-white/[0.04]",
                  )}
                >
                  <span
                    className={cn(
                      "relative z-10 grid size-11 shrink-0 place-items-center rounded-full transition-all duration-300",
                      isActive
                        ? "bg-gradient-to-br from-bright-teal via-teal to-deep-teal text-white shadow-[0_0_0_6px_rgba(24,183,176,0.15),0_8px_24px_rgba(24,183,176,0.35)]"
                        : isDone
                          ? "bg-[#0d4a5c] text-bright-teal ring-1 ring-bright-teal/40"
                          : "bg-[#0b3f53] text-pale-teal/70 ring-1 ring-white/15",
                    )}
                  >
                    {isDone ? <CircleCheck className="size-5" aria-hidden="true" /> : <Icon className="size-5" aria-hidden="true" />}
                  </span>

                  <span className="min-w-0 flex-1 pt-0.5">
                    <span className="flex flex-wrap items-baseline gap-x-2">
                      <span className="text-[0.7rem] font-bold text-warm-gold">0{i + 1}</span>
                      <span className={cn("font-display text-[1.02rem] font-bold", isActive ? "text-white" : "text-pale-teal/90")}>
                        {s.title}
                      </span>
                      <span lang="gu" className="text-xs font-semibold text-bright-teal">
                        {s.titleGu}
                      </span>
                    </span>
                    {/* The description opens for the current step only */}
                    <span
                      className={cn(
                        "grid transition-[grid-template-rows,opacity] duration-500",
                        isActive ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
                      )}
                    >
                      <span className="overflow-hidden">
                        <span className="block pt-1 text-sm leading-relaxed text-pale-teal/80">{s.text}</span>
                      </span>
                    </span>
                    {isActive && playing && (
                      <span aria-hidden="true" className="mt-2.5 block h-0.5 overflow-hidden rounded-full bg-white/10">
                        <span
                          key={active}
                          className="animate-step-progress block h-full origin-left rounded-full bg-gradient-to-r from-bright-teal to-warm-gold"
                          style={{ animationDuration: `${STEP_MS}ms`, animationPlayState: running ? "running" : "paused" }}
                        />
                      </span>
                    )}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>

      {/* ── Phone and the systems it talks to (illustration) ── */}
      <div className="order-1 lg:order-2" aria-hidden="true">
        <div className="relative mx-auto h-[30rem] w-full max-w-[36rem]">
          {/* Connectors */}
          <svg className="absolute inset-0 hidden size-full sm:block" viewBox="0 0 576 480" fill="none">
            {nodeOrder.map((id) => {
              const on = id === activeNode;
              return (
                <g key={id}>
                  <path d={nodeLayout[id].path} stroke="rgba(255,255,255,0.14)" strokeWidth="2" strokeDasharray="4 6" />
                  {on && (
                    <>
                      <path
                        d={nodeLayout[id].path}
                        stroke="url(#flow-gradient)"
                        strokeWidth="2.5"
                        strokeDasharray="10 6"
                        strokeLinecap="round"
                        className="animate-dash-flow"
                      />
                      {!reducedMotion && (
                        <circle r="5" fill="#e9bc70" filter="url(#flow-glow)">
                          <animateMotion dur="1.6s" repeatCount="indefinite" path={nodeLayout[id].path} />
                        </circle>
                      )}
                    </>
                  )}
                </g>
              );
            })}
            <defs>
              <linearGradient id="flow-gradient" x1="252" y1="0" x2="400" y2="0" gradientUnits="userSpaceOnUse">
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
          </svg>

          {/* System nodes */}
          {nodeOrder.map((id) => {
            const Icon = nodeIcons[id];
            const on = id === activeNode;
            return (
              <div
                key={id}
                className={cn(
                  "absolute right-0 hidden w-44 items-center gap-2.5 rounded-2xl px-3 py-2.5 backdrop-blur transition-all duration-500 sm:flex",
                  on
                    ? "bg-teal/25 ring-1 ring-bright-teal/60 shadow-[0_0_32px_rgba(24,183,176,0.35)]"
                    : "bg-white/[0.05] ring-1 ring-white/12",
                )}
                style={{ top: nodeLayout[id].top }}
              >
                <span
                  className={cn(
                    "relative grid size-9 shrink-0 place-items-center rounded-xl transition-colors duration-500",
                    on ? "bg-gradient-to-br from-bright-teal to-teal text-white" : "bg-white/10 text-pale-teal/70",
                  )}
                >
                  <Icon className="size-4.5" />
                  {on && <span className="absolute -top-1 -right-1 size-2.5 animate-ping rounded-full bg-warm-gold" />}
                </span>
                <span className="leading-tight">
                  <span className={cn("block text-[0.82rem] font-bold", on ? "text-white" : "text-pale-teal/85")}>
                    {flowNodes[id].title}
                  </span>
                  <span className="block text-[0.68rem] text-pale-teal/60">{flowNodes[id].detail}</span>
                </span>
              </div>
            );
          })}

          {/* Phone */}
          <div className="absolute top-2 left-1/2 h-[29rem] w-56 -translate-x-1/2 sm:left-7 sm:translate-x-0">
            <div aria-hidden="true" className="absolute -inset-6 rounded-[3rem] bg-bright-teal/20 blur-2xl" />
            <div className="relative h-full rounded-[2.6rem] bg-[#06202c] p-[7px] shadow-[0_30px_60px_rgba(0,0,0,0.45)] ring-1 ring-white/15">
              <div className="relative flex h-full flex-col overflow-hidden rounded-[2.15rem] bg-ivory">
                {/* Notch + status bar */}
                <div className="absolute top-2 left-1/2 h-5 w-20 -translate-x-1/2 rounded-full bg-[#06202c]" />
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
                  <span className="grid size-7 place-items-center rounded-full bg-white p-0.5">
                    <Image src="/logo/logo.png" alt="" width={24} height={24} className="size-6 rounded-full object-contain" />
                  </span>
                  <span className="leading-tight">
                    <span className="block text-[0.68rem] font-bold text-white">Mevada Welfare Trust</span>
                    <span className="block text-[0.56rem] font-medium text-pale-teal/80">Member CRM</span>
                  </span>
                </div>

                {/* Screen for the current step */}
                <div key={step.id} className="flex-1 animate-fade-up px-3.5 pt-3.5">
                  <PhoneScreen id={step.id} sample={sample} />
                </div>

                {/* Step dots */}
                <div className="flex items-center justify-between px-4 pt-2 pb-4">
                  <span className="rounded-full bg-pale-cream px-2 py-0.5 text-[0.55rem] font-bold tracking-wider text-saffron-700 uppercase">
                    Sample screen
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
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Phone screens — illustrative only, no real member data              */
/* ------------------------------------------------------------------ */

function ScreenTitle({ children }: { children: React.ReactNode }) {
  return <p className="mb-2.5 text-[0.62rem] font-bold tracking-[0.14em] text-muted uppercase">{children}</p>;
}

function Row({ label, value, strong }: { label: string; value: string; strong?: boolean }) {
  return (
    <div className="flex items-center justify-between border-b border-dashed border-line py-1.5 text-[0.66rem] last:border-0">
      <span className="text-muted">{label}</span>
      <span className={cn("font-semibold text-navy", strong && "text-[0.78rem] font-extrabold")}>{value}</span>
    </div>
  );
}

function PhoneScreen({ id, sample }: { id: FlowStepId; sample: FlowSample }) {
  switch (id) {
    case "search":
      return (
        <>
          <ScreenTitle>Find your record</ScreenTitle>
          <div className="flex items-center gap-2 rounded-xl bg-white px-3 py-2 shadow-soft ring-1 ring-teal/40">
            <Search className="size-3.5 text-teal" />
            <span className="text-[0.72rem] font-semibold text-navy">{sample.memberNo}</span>
            <span className="-ml-1.5 h-3.5 w-px animate-pulse bg-teal" />
          </div>
          <p className="mt-2 text-[0.58rem] text-muted">Member number or name</p>
          <div className="mt-3 flex items-center gap-2.5 rounded-xl bg-white p-2.5 shadow-soft ring-1 ring-line">
            <span className="grid size-8 place-items-center rounded-full bg-pale-teal text-teal">
              <UserRound className="size-4" />
            </span>
            <span className="min-w-0 flex-1 leading-tight">
              <span className="block text-[0.7rem] font-bold whitespace-nowrap text-navy">Member No. {sample.memberNo}</span>
              <span className="flex items-center gap-1 text-[0.58rem] text-muted">
                <span lang="gu">નમૂના સભાસદ</span>
                <span className="font-bold text-emerald-700">· Active</span>
              </span>
            </span>
            <CircleCheck className="size-4 shrink-0 text-emerald-600" />
          </div>
          {[0, 1].map((n) => (
            <div key={n} className="mt-2 flex items-center gap-2.5 rounded-xl bg-white/70 p-2.5 ring-1 ring-line/70">
              <span className="size-8 rounded-full bg-line/80" />
              <span className="flex-1 space-y-1.5">
                <span className="block h-1.5 w-3/4 rounded-full bg-line" />
                <span className="block h-1.5 w-1/2 rounded-full bg-line/70" />
              </span>
            </div>
          ))}
        </>
      );
    case "update":
      return (
        <>
          <ScreenTitle>My details</ScreenTitle>
          {[
            { icon: MapPin, label: "Address", value: "પાલનપુર, બનાસકાંઠા", gu: true },
            { icon: Phone, label: "Mobile", value: "98••• ••210" },
            { icon: Mail, label: "E-mail", value: "member@example.com" },
          ].map((f) => (
            <div key={f.label} className="mb-2 rounded-xl bg-white px-2.5 py-1.5 shadow-soft ring-1 ring-line">
              <span className="block text-[0.52rem] font-semibold text-muted uppercase">{f.label}</span>
              <span className="flex items-center gap-1.5 text-[0.68rem] font-semibold text-navy">
                <f.icon className="size-3 text-teal" />
                <span lang={f.gu ? "gu" : undefined} className="leading-snug">
                  {f.value}
                </span>
              </span>
            </div>
          ))}
          <div className="mt-3 grid h-8 place-items-center rounded-full bg-deep-teal text-[0.68rem] font-bold text-white">Save details</div>
          <div className="mt-2.5 flex items-center justify-center gap-1.5 rounded-full bg-emerald-50 py-1 text-[0.6rem] font-bold text-emerald-700">
            <CircleCheck className="size-3" /> Details updated
          </div>
        </>
      );
    case "amount":
      return (
        <>
          <ScreenTitle>Amount due</ScreenTitle>
          <div className="rounded-2xl bg-gradient-to-br from-navy to-deep-teal p-3.5 text-white shadow-lift">
            <p lang="gu" className="text-[0.62rem] font-semibold text-warm-gold">
              મૃત્યુ સહાય ફાળો
            </p>
            <p className="text-[0.58rem] text-pale-teal/80">{sample.period}</p>
            <p className="mt-2 font-display text-[1.6rem] leading-none font-extrabold">{sample.amount}</p>
            <p className="mt-1.5 text-[0.58rem] text-pale-teal/80">Member No. {sample.memberNo}</p>
          </div>
          <div className="mt-3 rounded-xl bg-white px-3 py-1.5 shadow-soft ring-1 ring-line">
            <Row label="Notice" value="Latest" />
            <Row label="Based on" value="Member number" />
            <Row label="Pay at" value="Online / centre" />
          </div>
        </>
      );
    case "pay":
      return (
        <>
          <ScreenTitle>Pay contribution</ScreenTitle>
          <div className="rounded-xl bg-white px-3 py-1.5 shadow-soft ring-1 ring-line">
            <Row label="Member No." value={sample.memberNo} />
            <Row label="Period" value={sample.period.replace(/\s*–\s*/, "–")} />
            <Row label="Total" value={sample.amount} strong />
          </div>
          <div className="mt-4 flex h-10 items-center justify-center gap-1.5 rounded-full bg-gold text-[0.74rem] font-extrabold text-navy shadow-[0_6px_18px_rgba(213,163,79,0.45)]">
            <LockKeyhole className="size-3.5" /> Pay {sample.amount}
          </div>
          <p className="mt-2 flex items-center justify-center gap-1 text-[0.58rem] font-semibold text-muted">
            <ShieldCheck className="size-3 text-teal" /> Secure online payment
          </p>
          <div className="mt-4 flex items-center gap-2 rounded-xl bg-pale-teal/70 p-2.5">
            <span className="size-3 animate-spin rounded-full border-2 border-teal border-t-transparent" />
            <span className="text-[0.6rem] font-semibold text-deep-teal">Connecting to payment…</span>
          </div>
        </>
      );
    case "receipt":
      return (
        <div className="text-center">
          <span className="relative mx-auto mt-1 grid size-12 place-items-center rounded-full bg-gradient-to-br from-emerald-400 to-teal text-white shadow-[0_8px_20px_rgba(7,140,145,0.35)]">
            <span className="absolute inset-0 animate-ping rounded-full bg-emerald-400/40" />
            <CircleCheck className="relative size-6" />
          </span>
          <p className="mt-2 text-[0.8rem] font-extrabold text-navy">Payment successful</p>
          <p className="text-[0.58rem] text-muted">Your digital receipt is ready</p>
          <div className="relative mt-3 rounded-xl bg-white px-3 py-1.5 text-left shadow-soft ring-1 ring-line">
            <Row label="Receipt" value="Digital" />
            <Row label="Member No." value={sample.memberNo} />
            <Row label="Amount" value={sample.amount} strong />
          </div>
          <div className="mt-3 flex h-8 items-center justify-center gap-1.5 rounded-full bg-deep-teal text-[0.66rem] font-bold text-white">
            <Download className="size-3" /> Download receipt
          </div>
        </div>
      );
  }
}
