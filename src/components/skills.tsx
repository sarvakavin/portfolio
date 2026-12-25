"use client";

import { motion } from "framer-motion";
import { site } from "@/content/site";
import { Reveal, SectionHead } from "./ui";

/** Column spans for an asymmetric bento on large screens, in content order. */
const SPANS = ["lg:col-span-4 lg:row-span-2", "lg:col-span-2", "lg:col-span-2", "lg:col-span-2", "lg:col-span-2", "lg:col-span-2"];

export function Skills() {
  const total = site.skills.reduce((n, g) => n + g.items.length, 0);
  return (
    <section aria-labelledby="skills-title" id="skills" className="mx-auto max-w-[1440px] px-5 py-24 sm:px-8 lg:px-12 lg:py-36">
      <SectionHead id="skills-title" label="Skills" title="Tools I work with." intro={`${total} tools and technologies across ${site.skills.length} areas, from model to cloud.`} />

      <Reveal className="mt-14 lg:mt-20">
        <ul className="grid grid-cols-1 gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-6">
          {site.skills.map((g, i) => {
            const feature = i === 0;
            return (
              <motion.li
                key={g.group}
                className={`group relative flex flex-col justify-between gap-10 bg-bg p-6 transition-colors duration-500 hover:bg-raised sm:p-8 ${SPANS[i] ?? "lg:col-span-2"} ${feature ? "sm:col-span-2" : ""}`}
                initial="rest"
                whileHover="hover"
                animate="rest"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className={`font-serif tracking-[-0.02em] ${feature ? "text-[clamp(2.2rem,4vw,3.6rem)] leading-[0.95]" : "text-[1.75rem] leading-tight"}`}>{g.group}</h3>
                    <span className="text-sm tabular-nums text-mute">{String(g.items.length).padStart(2, "0")}</span>
                  </div>
                  <p className="mt-2 text-[15px] text-mute">{g.note}</p>
                </div>
                <ul className={`flex flex-wrap gap-x-2 gap-y-1.5 ${feature ? "text-[clamp(1.1rem,1.6vw,1.35rem)]" : "text-[15px]"}`}>
                  {g.items.map((it, j) => (
                    <motion.li
                      key={it}
                      variants={{ rest: { y: 0 }, hover: { y: -2 } }}
                      transition={{ duration: 0.4, delay: j * 0.02 }}
                      className="flex items-center gap-2"
                    >
                      {it}
                      {j < g.items.length - 1 ? (
                        <span aria-hidden="true" className="text-mute/60">
                          ·
                        </span>
                      ) : null}
                    </motion.li>
                  ))}
                </ul>
                <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-accent transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-x-100" />
              </motion.li>
            );
          })}
        </ul>
      </Reveal>
    </section>
  );
}
