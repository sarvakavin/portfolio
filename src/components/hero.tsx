"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { site } from "@/content/site";
import { asset } from "@/lib/asset";
import { Arrow, Button, Clock, Words } from "./ui";

const EASE = [0.16, 1, 0.3, 1] as const;

function Portrait() {
  const p = site.portrait;
  return (
    <motion.figure
      className="relative w-full overflow-hidden bg-surface"
      initial={{ clipPath: "inset(100% 0 0 0)" }}
      animate={{ clipPath: "inset(0% 0 0 0)" }}
      transition={{ duration: 1.4, delay: 0.35, ease: [0.76, 0, 0.24, 1] }}
    >
      {p ? (
        <motion.div
          initial={{ scale: 1.25 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.8, delay: 0.35, ease: EASE }}
          className="aspect-[27/40]"
        >
          <Image
            src={asset(p.src)}
            alt={p.alt}
            width={p.width}
            height={p.height}
            priority
            sizes="(min-width: 1024px) 340px, 70vw"
            className="h-full w-full object-cover"
          />
        </motion.div>
      ) : (
        <div className="grid aspect-[27/40] place-items-center font-serif text-[9rem] italic leading-none text-mute">SS</div>
      )}
      <figcaption className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/55 to-transparent px-4 pb-3 pt-10 text-[13px] text-white/90">
        <span>{site.location}</span>
        <span className="flex items-center gap-1.5">
          <Clock timeZone={site.timezone} /> IST
        </span>
      </figcaption>
    </motion.figure>
  );
}

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const nameX = useTransform(scrollYProgress, [0, 1], ["0%", "-6%"]);
  const portraitY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0.25]);

  return (
    <section
      ref={ref}
      id="top"
      aria-labelledby="hero-title"
      className="relative mx-auto max-w-[1440px] overflow-hidden px-5 pb-20 pt-28 sm:px-8 lg:px-12 lg:pb-28 lg:pt-36"
    >
      {/* soft warm light behind the portrait */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-10 -z-10 size-[42rem] rounded-full blur-3xl"
        style={{ background: "radial-gradient(closest-side, var(--glow), transparent)" }}
      />

      <motion.div
        className="flex flex-wrap items-center justify-between gap-3 text-sm text-mute"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.2 }}
      >
        <p>{site.hero.eyebrow}</p>
        <p className="flex items-center gap-2.5">
          <span className="relative flex size-2" aria-hidden="true">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60" />
            <span className="relative inline-flex size-2 rounded-full bg-accent" />
          </span>
          {site.availability}
        </p>
      </motion.div>

      <h1 id="hero-title" className="mt-8 font-serif leading-[0.86] tracking-[-0.045em] lg:mt-10">
        <motion.span style={{ x: nameX }} className="block text-[15.5vw] lg:text-[clamp(3.6rem,10.6vw,10.2rem)]">
          <Words text="Sarvesswaran" onLoad delay={0.1} stagger={0} />
        </motion.span>
        <span className="block text-[15.5vw] italic text-mute lg:hidden" aria-hidden="true">
          <Words text="S." onLoad delay={0.2} />
        </span>
        <span className="sr-only"> S.</span>
      </h1>

      <div className="mt-6 grid grid-cols-1 gap-10 lg:mt-0 lg:grid-cols-12 lg:gap-8">
        <div className="flex items-end gap-6 lg:col-span-8 lg:gap-10">
          <span className="hidden font-serif text-[clamp(3.6rem,10.6vw,10.2rem)] italic leading-[0.86] tracking-[-0.04em] text-mute lg:block" aria-hidden="true">
            <Words text="S." onLoad delay={0.25} />
          </span>
          <div className="max-w-xl pb-2 lg:pb-6">
            <motion.p
              className="text-[clamp(1.15rem,1.6vw,1.4rem)] leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.1, delay: 0.55, ease: EASE }}
            >
              {site.hero.intro}
            </motion.p>
            <motion.div
              className="mt-8 flex flex-wrap gap-3"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.1, delay: 0.7, ease: EASE }}
            >
              <Button href="#work">
                See selected work <Arrow className="transition-transform duration-500 group-hover:translate-x-1" />
              </Button>
              <Button href="#contact" variant="ghost">
                Get in touch
              </Button>
            </motion.div>
          </div>
        </div>

        <motion.div style={{ y: portraitY }} className="mx-auto w-[min(72vw,340px)] lg:col-span-4 lg:-mt-40 lg:ml-auto lg:mr-0">
          <Portrait />
        </motion.div>
      </div>

      <motion.dl style={{ opacity: fade }} className="mt-16 grid grid-cols-1 border-t border-line sm:grid-cols-3 lg:mt-20 lg:w-2/3">
        {site.hero.facts.map((f, i) => (
          <motion.div
            key={f.label}
            className="border-b border-line py-5 sm:border-b-0 sm:pr-6"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.85 + i * 0.1, ease: EASE }}
          >
            <dt className="sr-only">{f.label}</dt>
            <dd className="font-serif text-[clamp(2.2rem,3.6vw,3.2rem)] leading-none tracking-[-0.03em]">{f.value}</dd>
            <dd className="mt-2 text-sm text-mute">{f.label}</dd>
          </motion.div>
        ))}
      </motion.dl>
    </section>
  );
}
