"use client";

import { motion, useInView, useMotionValue, useTransform, animate } from "framer-motion";
import { useEffect, useRef } from "react";
import { site } from "@/content/site";
import { Reveal, SectionHead } from "./ui";

/** Counts a number up when it scrolls into view; leaves non-numeric values as they are. */
function Figure({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const match = value.match(/^(\d+(?:\.\d+)?)(.*)$/);
  const target = match ? parseFloat(match[1]) : 0;
  const decimals = match && match[1].includes(".") ? match[1].split(".")[1].length : 0;
  const mv = useMotionValue(0);
  const text = useTransform(mv, (v) => `${v.toFixed(decimals)}${match ? match[2] : ""}`);

  useEffect(() => {
    if (!match || !inView) return;
    const controls = animate(mv, target, { duration: 1.6, ease: [0.16, 1, 0.3, 1] });
    return () => controls.stop();
  }, [inView, match, mv, target]);

  return <span ref={ref}>{match ? <motion.span>{text}</motion.span> : value}</span>;
}

export function Achievements() {
  const { highlights, certifications } = site.achievements;
  return (
    <section aria-labelledby="ach-title" id="achievements" className="mx-auto max-w-[1440px] px-5 py-24 sm:px-8 lg:px-12 lg:py-36">
      <SectionHead id="ach-title" label="Achievements" title="Certifications and results." />

      <div className="mt-14 grid grid-cols-1 gap-14 lg:mt-20 lg:grid-cols-12 lg:gap-8">
        <dl className="grid grid-cols-2 gap-px self-start border border-line bg-line lg:col-span-5">
          {highlights.map((h, i) => (
            <Reveal key={h.label} delay={i * 0.06} className="bg-bg p-6 sm:p-8">
              <dt className="sr-only">{h.label}</dt>
              <dd className="font-serif text-[clamp(3rem,6vw,5.2rem)] leading-none tracking-[-0.04em]">
                <Figure value={h.value} />
              </dd>
              <dd className="mt-3 text-sm text-mute">{h.label}</dd>
            </Reveal>
          ))}
        </dl>

        <div className="lg:col-span-6 lg:col-start-7">
          <h3 className="text-sm text-mute">Certifications</h3>
          <ul className="mt-4 border-t border-line">
            {certifications.map((c, i) => (
              <Reveal as="li" key={c.title} delay={i * 0.05} className="group relative border-b border-line">
                <div className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-6 gap-y-1 py-5 transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:translate-x-2">
                  <p className="font-serif text-[clamp(1.3rem,2vw,1.65rem)] leading-snug tracking-[-0.01em]">{c.title}</p>
                  <p className="text-right text-sm tabular-nums text-mute">{c.detail}</p>
                  <p className="col-span-2 text-[15px] text-mute">
                    {c.issuer}
                    {c.area === "AI" ? <span className="ml-2 rounded-full border border-accent px-2 py-px text-[12px] text-accent">AI</span> : null}
                  </p>
                </div>
                <span aria-hidden="true" className="absolute bottom-[-1px] left-0 h-px w-full origin-left scale-x-0 bg-accent transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-x-100" />
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
