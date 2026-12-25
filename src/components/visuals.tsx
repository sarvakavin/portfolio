"use client";

import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion, type MotionValue } from "framer-motion";
import { asset } from "@/lib/asset";

const EASE = [0.16, 1, 0.3, 1] as const;

/** Sample messages for the illustration only; not taken from the dataset. */
const MESSAGES: { text: string; spam: boolean }[] = [
  { text: "Congratulations! You have won a prize. Reply YES to claim.", spam: true },
  { text: "Running ten minutes late, start without me.", spam: false },
  { text: "URGENT: your account is on hold. Call this number now.", spam: true },
  { text: "Sent you the notes from today's class.", spam: false },
  { text: "Free entry to win cash every week, text WIN now.", spam: true },
  { text: "Are we still meeting at six?", spam: false },
];

/** A slow, continuous stream of messages being labelled spam or not spam. */
export function SmsVisual({ active = true, rows = 4 }: { active?: boolean; rows?: number }) {
  const reduce = useReducedMotion();
  const ROW = 64; // px per message row, including the gap
  const list = [...MESSAGES, ...MESSAGES];

  return (
    <div className="flex h-full flex-col justify-between gap-6 bg-ink p-5 text-bg sm:p-7">
      <p className="flex items-center justify-between gap-4 text-[13px] opacity-70">
        <span>Classifier output</span>
        <span>Illustration · sample messages</span>
      </p>
      <div
        aria-hidden="true"
        className="relative min-h-0 flex-1 overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,black_14%,black_86%,transparent)]"
        style={{ minHeight: rows * ROW * 0.75 }}
      >
        <motion.ul
          className="flex flex-col"
          animate={active && !reduce ? { y: [0, -MESSAGES.length * ROW] } : { y: 0 }}
          transition={{ duration: MESSAGES.length * 2.4, ease: "linear", repeat: Infinity }}
        >
          {list.map((m, i) => (
            <li key={i} className="flex items-center" style={{ height: ROW }}>
              <span className="flex w-full items-center justify-between gap-4 border border-bg/15 px-4 py-2.5 text-[14px] leading-snug">
                <span className="line-clamp-2 min-w-0">{m.text}</span>
                <span className={`shrink-0 rounded-full px-2.5 py-0.5 text-[12px] ${m.spam ? "bg-accent text-accent-ink" : "bg-bg/15"}`}>
                  {m.spam ? "Spam" : "Not spam"}
                </span>
              </span>
            </li>
          ))}
        </motion.ul>
      </div>
      <p className="font-serif text-[clamp(1.6rem,3vw,2.4rem)] leading-none tracking-[-0.02em]">
        100% <span className="text-[0.5em] tracking-normal opacity-70">precision on the test set</span>
      </p>
    </div>
  );
}

const SHOTS = [
  { src: "/images/aids-occluded.webp", label: "elephant 0.82", w: 1375, h: 676 },
  { src: "/images/aids-waterhole.webp", label: "elephant 0.91", w: 602, h: 336 },
];

/** Real detector output with a viewfinder overlay; hovering switches frames. */
export function DetectionVisual({
  hovered = false,
  sizes = "100vw",
  y,
  zoom = false,
}: {
  hovered?: boolean;
  sizes?: string;
  /** Optional parallax offset for the image layer only; the overlay stays put. */
  y?: MotionValue<string>;
  zoom?: boolean;
}) {
  const i = hovered ? 1 : 0;
  return (
    <div className="relative h-full w-full overflow-hidden bg-black">
      <motion.div className="absolute -inset-y-[9%] inset-x-0" style={y ? { y } : undefined}>
        <motion.div className="h-full w-full" animate={{ scale: zoom ? 1.04 : 1 }} transition={{ duration: 1.2, ease: EASE }}>
          {SHOTS.map((s, n) => (
            <motion.div key={s.src} className="absolute inset-0" initial={false} animate={{ opacity: n === i ? 1 : 0, scale: n === i ? 1 : 1.06 }} transition={{ duration: 0.9, ease: EASE }}>
              <Image src={asset(s.src)} alt="" width={s.w} height={s.h} sizes={sizes} className="h-full w-full object-cover" />
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 text-white">
        <span className="absolute left-4 top-4 flex items-center gap-2 text-[12px] tracking-wide">
          <span className="size-2 animate-pulse rounded-full bg-[#ff3b30]" /> Live
        </span>
        <span className="absolute right-4 top-4 text-[12px] opacity-90">YOLOv4 · 416 × 416</span>
        {[
          "left-4 top-11 border-l border-t",
          "right-4 top-11 border-r border-t",
          "bottom-11 left-4 border-b border-l",
          "bottom-11 right-4 border-b border-r",
        ].map((c) => (
          <span key={c} className={`absolute size-5 border-white/80 ${c}`} />
        ))}
        <AnimatePresence mode="wait">
          <motion.span
            key={i}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.4 }}
            className="absolute bottom-4 right-4 rounded-full bg-black/55 px-2.5 py-1 text-[12px]"
          >
            {SHOTS[i].label}
          </motion.span>
        </AnimatePresence>
        <span className="absolute bottom-4 left-4 text-[12px] opacity-90">Real output from the detector</span>
      </div>
    </div>
  );
}
