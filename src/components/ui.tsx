"use client";

import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const EASE = [0.16, 1, 0.3, 1] as const;

/** Fades and lifts its children into view once, when scrolled to. */
export function Reveal({
  children,
  delay = 0,
  y = 28,
  className,
  as = "div",
}: {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  as?: "div" | "li" | "section" | "article";
}) {
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 1, delay, ease: EASE }}
    >
      {children}
    </Tag>
  );
}

/** Splits text into words that rise from a mask, one after another. */
export function Words({
  text,
  className,
  delay = 0,
  stagger = 0.045,
  onLoad = false,
}: {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
  onLoad?: boolean;
}) {
  const words = text.split(" ");
  const anim = { y: "0%", opacity: 1 };
  return (
    <span className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((w, i) => (
          <span key={`${w}-${i}`} className="inline-block overflow-hidden pb-[0.08em] align-bottom">
            <motion.span
              className="inline-block will-change-transform"
              initial={{ y: "105%", opacity: 0 }}
              {...(onLoad ? { animate: anim } : { whileInView: anim, viewport: { once: true, margin: "0px 0px -10% 0px" } })}
              transition={{ duration: 1.05, delay: delay + i * stagger, ease: EASE }}
            >
              {w}
              {i < words.length - 1 ? "\u00a0" : ""}
            </motion.span>
          </span>
        ))}
      </span>
    </span>
  );
}

/** Section opening: a small label and a large serif title on an asymmetric grid. */
export function SectionHead({
  id,
  label,
  title,
  intro,
}: {
  id: string;
  label: string;
  title: string;
  intro?: string;
}) {
  return (
    <div className="grid grid-cols-1 gap-6 border-t border-line pt-6 lg:grid-cols-12 lg:gap-8">
      <p className="flex items-center gap-2.5 self-start text-sm text-mute lg:col-span-3 lg:pt-5">
        <span className="size-1.5 rounded-full bg-accent" aria-hidden="true" />
        {label}
      </p>
      <div className="lg:col-span-9">
        <h2 id={id} className="font-serif text-[clamp(2.6rem,6.4vw,5.6rem)] leading-[0.95] tracking-[-0.03em]">
          <Words text={title} />
        </h2>
        {intro ? (
          <Reveal delay={0.15}>
            <p className="mt-6 max-w-[58ch] text-lg text-mute">{intro}</p>
          </Reveal>
        ) : null}
      </div>
    </div>
  );
}

/** Local time in a given IANA zone; renders a placeholder until mounted. */
export function Clock({ timeZone }: { timeZone: string }) {
  const [now, setNow] = useState<string>("");
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-IN", { timeZone, hour: "2-digit", minute: "2-digit", hour12: true });
    const tick = () => setNow(fmt.format(new Date()));
    tick();
    const id = window.setInterval(tick, 20_000);
    return () => window.clearInterval(id);
  }, [timeZone]);
  return (
    <time suppressHydrationWarning className="tabular-nums">
      {now || "--:--"}
    </time>
  );
}

/** Pulls its child gently toward the pointer. Off for touch and reduced motion. */
export function Magnetic({ children, strength = 0.28 }: { children: React.ReactNode; strength?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 18, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 220, damping: 18, mass: 0.4 });

  const move = (e: React.PointerEvent) => {
    if (reduce || e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * strength);
    y.set((e.clientY - (r.top + r.height / 2)) * strength);
  };
  const leave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.span ref={ref} className="inline-block" style={{ x: sx, y: sy }} onPointerMove={move} onPointerLeave={leave}>
      {children}
    </motion.span>
  );
}

/** Pill button / link used for calls to action. */
export function Button({
  href,
  onClick,
  children,
  variant = "solid",
  ariaLabel,
}: {
  href?: string;
  onClick?: () => void;
  children: React.ReactNode;
  variant?: "solid" | "ghost";
  ariaLabel?: string;
}) {
  const cls =
    "group relative inline-flex min-h-12 items-center gap-3 overflow-hidden rounded-full px-6 text-[15px] font-medium transition-colors duration-500 " +
    (variant === "solid"
      ? "bg-ink text-bg hover:text-accent-ink"
      : "border border-line text-ink hover:border-ink");
  const inner = (
    <>
      {variant === "solid" ? (
        <span
          aria-hidden="true"
          className="absolute inset-0 translate-y-full rounded-full bg-accent transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:translate-y-0"
        />
      ) : null}
      <span className="relative flex items-center gap-3">{children}</span>
    </>
  );
  return (
    <Magnetic>
      {href ? (
        <a href={href} className={cls} aria-label={ariaLabel}>
          {inner}
        </a>
      ) : (
        <button type="button" onClick={onClick} className={cls} aria-label={ariaLabel}>
          {inner}
        </button>
      )}
    </Magnetic>
  );
}

export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" className={`size-4 ${className}`} fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M3 8h10M9 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
