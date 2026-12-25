"use client";

import { AnimatePresence, motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import { site, type CaseStudy } from "@/content/site";
import { projectHash } from "./router";
import { Arrow, Reveal, SectionHead } from "./ui";
import { DetectionVisual, SmsVisual } from "./visuals";

function ProjectCard({ p, tall, className = "" }: { p: CaseStudy; tall?: boolean; className?: string }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const [hover, setHover] = useState(false);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const cx = useSpring(mx, { stiffness: 300, damping: 28, mass: 0.5 });
  const cy = useSpring(my, { stiffness: 300, damping: 28, mass: 0.5 });
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);

  const onMove = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    mx.set(e.clientX - r.left);
    my.set(e.clientY - r.top);
  };

  return (
    <a
      ref={ref}
      href={`#${projectHash(p.slug)}`}
      className={`group block cursor-pointer md:cursor-none ${className}`}
      onPointerEnter={() => setHover(true)}
      onPointerLeave={() => setHover(false)}
      onPointerMove={onMove}
      onFocus={() => setHover(true)}
      onBlur={() => setHover(false)}
      aria-label={`${p.title}: read the case study`}
    >
      <div className={`relative overflow-hidden ${tall ? "aspect-[4/5]" : "aspect-[16/11]"}`}>
        <div className="absolute inset-0">
          {p.slug === "aids" ? (
            <DetectionVisual hovered={hover} zoom={hover} y={imgY} sizes="(min-width: 1024px) 60vw, 100vw" />
          ) : (
            <SmsVisual active rows={tall ? 4 : 3} />
          )}
        </div>

        {/* cursor label that follows the pointer */}
        <AnimatePresence>
          {hover ? (
            <motion.span
              aria-hidden="true"
              className="pointer-events-none absolute left-0 top-0 z-10 hidden -translate-x-1/2 -translate-y-1/2 md:block"
              style={{ x: cx, y: cy }}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              transition={{ duration: 0.35 }}
            >
              <span className="grid size-28 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-accent text-center text-[13px] leading-tight text-accent-ink">
                Read the
                <br />
                case study
              </span>
            </motion.span>
          ) : null}
        </AnimatePresence>
      </div>

      <div className="mt-5 flex items-start justify-between gap-6">
        <div>
          <p className="text-sm text-mute">
            {p.kicker} · {p.year}
          </p>
          <h3 className="mt-2 font-serif text-[clamp(1.9rem,3.2vw,2.9rem)] leading-[1.02] tracking-[-0.025em]">
            <span className="link-draw">{p.title}</span>
          </h3>
          <p className="mt-3 max-w-[52ch] text-mute">{p.pitch}</p>
        </div>
        <span className="mt-8 grid size-11 shrink-0 place-items-center rounded-full border border-line transition-all duration-500 group-hover:border-accent group-hover:bg-accent group-hover:text-accent-ink">
          <Arrow className="-rotate-45 transition-transform duration-500 group-hover:rotate-0" />
        </span>
      </div>
      <p className="mt-5 flex flex-wrap gap-x-4 gap-y-1 border-t border-line pt-4 text-[13px] text-mute">
        {p.stack.slice(0, 6).map((s) => (
          <span key={s}>{s}</span>
        ))}
      </p>
    </a>
  );
}

export function Work() {
  const [aids, sms] = site.projects;
  return (
    <section aria-labelledby="work-title" id="work" className="mx-auto max-w-[1440px] px-5 py-24 sm:px-8 lg:px-12 lg:py-36">
      <SectionHead
        id="work-title"
        label="Selected work"
        title="Selected work."
        intro="Two AI projects, each with a full case study: the problem, what I built, the numbers, the code and the trade-offs."
      />
      <div className="mt-14 grid grid-cols-1 gap-16 lg:mt-20 lg:grid-cols-12 lg:gap-8">
        <Reveal className="lg:col-span-7">
          <ProjectCard p={aids} />
        </Reveal>
        <Reveal className="lg:col-span-4 lg:col-start-9 lg:mt-48" delay={0.1}>
          <ProjectCard p={sms} tall />
        </Reveal>
      </div>
    </section>
  );
}
