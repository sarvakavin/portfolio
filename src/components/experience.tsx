"use client";

import Image from "next/image";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { useRef, useState } from "react";
import { site, type TimelineItem } from "@/content/site";
import { asset } from "@/lib/asset";
import { Reveal, SectionHead } from "./ui";

const EASE = [0.16, 1, 0.3, 1] as const;

function Entry({ item, open, onToggle }: { item: TimelineItem; open: boolean; onToggle: () => void }) {
  const panelId = `tl-${item.id}`;
  return (
    <li className="relative border-b border-line pl-8 sm:pl-12">
      {/* node on the rail */}
      <span
        aria-hidden="true"
        className={`absolute left-0 top-[2.15rem] size-[11px] -translate-x-[5px] rounded-full border transition-colors duration-500 ${
          open ? "border-accent bg-accent" : "border-ink/40 bg-bg"
        }`}
      />
      <h3>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={onToggle}
          className="group grid w-full grid-cols-1 items-baseline gap-x-8 gap-y-1 py-6 text-left sm:grid-cols-[10rem_minmax(0,1fr)_auto]"
        >
          <span className="text-sm tabular-nums text-mute">{item.period}</span>
          <span>
            <span className="block font-serif text-[clamp(1.6rem,2.6vw,2.3rem)] leading-tight tracking-[-0.02em] transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:translate-x-1.5">
              {item.title}
            </span>
            <span className="mt-1 block text-[15px] text-mute">{item.org}</span>
          </span>
          <span className="mt-2 flex items-center gap-3 text-sm sm:mt-0">
            <span className="text-mute">{item.kind}</span>
            {item.highlight ? <span className="rounded-full bg-accent px-2.5 py-0.5 text-[13px] text-accent-ink">{item.highlight}</span> : null}
            <span className="relative ml-1 size-3.5" aria-hidden="true">
              <span className="absolute left-0 top-1/2 h-px w-full bg-current" />
              <motion.span className="absolute left-1/2 top-0 h-full w-px bg-current" animate={{ scaleY: open ? 0 : 1 }} transition={{ duration: 0.4 }} />
            </span>
          </span>
        </button>
      </h3>

      <AnimatePresence initial={false}>
        {open ? (
          <motion.div
            id={panelId}
            key="panel"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.7, ease: EASE }}
            className="overflow-hidden"
          >
            <div className="grid grid-cols-1 gap-8 pb-10 sm:grid-cols-[10rem_minmax(0,1fr)] sm:gap-x-8">
              <div className="hidden sm:block" />
              <div className={`grid grid-cols-1 gap-8 ${item.image ? "md:grid-cols-[minmax(0,1fr)_15rem]" : ""}`}>
                <div>
                  <p className="text-lg">{item.summary}</p>
                  {item.points ? (
                    <ul className="mt-5 space-y-3 text-mute">
                      {item.points.map((p) => (
                        <li key={p} className="relative pl-6">
                          <span aria-hidden="true" className="absolute left-0 top-[0.8em] h-px w-3 bg-current" />
                          {p}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                  {item.tags ? (
                    <p className="mt-6 flex flex-wrap gap-2">
                      {item.tags.map((t) => (
                        <span key={t} className="rounded-full border border-line px-3 py-1 text-[13px]">
                          {t}
                        </span>
                      ))}
                    </p>
                  ) : null}
                </div>
                {item.image ? (
                  <motion.figure
                    initial={{ opacity: 0, rotate: -2, y: 16 }}
                    animate={{ opacity: 1, rotate: 0, y: 0 }}
                    transition={{ duration: 0.9, delay: 0.15, ease: EASE }}
                    className="self-start"
                  >
                    <Image
                      src={asset(item.image.src)}
                      alt={item.image.alt}
                      width={item.image.width}
                      height={item.image.height}
                      sizes="240px"
                      className="w-full border border-line shadow-[0_24px_60px_-30px_rgba(0,0,0,0.45)]"
                    />
                    <figcaption className="mt-2 text-[13px] text-mute">Internship certificate</figcaption>
                  </motion.figure>
                ) : null}
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </li>
  );
}

export function Experience() {
  const [open, setOpen] = useState<Set<string>>(() => new Set(["aws"]));
  const listRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 75%", "end 60%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  const toggle = (id: string) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  return (
    <section aria-labelledby="exp-title" id="experience" className="mx-auto max-w-[1440px] px-5 py-24 sm:px-8 lg:px-12 lg:py-36">
      <SectionHead
        id="exp-title"
        label="Experience"
        title="Experience and education."
        intro="Open any entry for the detail. My AWS Academy internship comes first: 10 weeks on the AWS curriculum, finished with a Grade A."
      />

      <Reveal className="mt-14 lg:mt-20 lg:pl-[25%]">
        <div className="relative">
          <div aria-hidden="true" className="absolute bottom-0 left-0 top-0 w-px bg-line" />
          <motion.div aria-hidden="true" className="absolute bottom-0 left-0 top-0 w-px origin-top bg-accent" style={{ scaleY: progress }} />
          <ol ref={listRef} className="border-t border-line">
            {site.timeline.map((item) => (
              <Entry key={item.id} item={item} open={open.has(item.id)} onToggle={() => toggle(item.id)} />
            ))}
          </ol>
        </div>
      </Reveal>
    </section>
  );
}
