"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useMemo, useRef, useState } from "react";
import { site, type CaseStudy } from "@/content/site";
import { asset } from "@/lib/asset";
import { highlight } from "@/lib/highlight";
import { projectHash } from "./router";
import { Arrow, Reveal, Words } from "./ui";
import { DetectionVisual, SmsVisual } from "./visuals";

const EASE = [0.16, 1, 0.3, 1] as const;

function Block({ title, children, id }: { title: string; children: React.ReactNode; id?: string }) {
  return (
    <section aria-labelledby={id} className="grid grid-cols-1 gap-6 border-t border-line pt-6 lg:grid-cols-12 lg:gap-8">
      <h2 id={id} className="text-sm text-mute lg:col-span-3">
        {title}
      </h2>
      <div className="lg:col-span-9">{children}</div>
    </section>
  );
}

function CodeViewer({ files }: { files: NonNullable<CaseStudy["code"]> }) {
  const [active, setActive] = useState(0);
  const [copied, setCopied] = useState(false);
  const html = useMemo(() => highlight(files[active].source), [files, active]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(files[active].source);
      setCopied(true);
    } catch {
      setCopied(false);
    }
    window.setTimeout(() => setCopied(false), 1600);
  };

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const next = (active + (e.key === "ArrowRight" ? 1 : files.length - 1)) % files.length;
    setActive(next);
    document.getElementById(`code-tab-${next}`)?.focus();
  };

  return (
    <div className="border border-line bg-raised">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line px-2 py-2">
        <div role="tablist" aria-label="Source files" className="flex flex-wrap gap-1" onKeyDown={onKey}>
          {files.map((f, i) => (
            <button
              key={f.file}
              id={`code-tab-${i}`}
              role="tab"
              type="button"
              aria-selected={i === active}
              aria-controls="code-panel"
              tabIndex={i === active ? 0 : -1}
              onClick={() => setActive(i)}
              className={`min-h-10 rounded-full px-3.5 font-mono text-[13px] transition-colors ${i === active ? "bg-ink text-bg" : "text-mute hover:text-ink"}`}
            >
              {f.file}
            </button>
          ))}
        </div>
        <button type="button" onClick={copy} className="min-h-10 rounded-full border border-line px-3.5 text-[13px] transition-colors hover:border-ink">
          <span aria-live="polite">{copied ? "Copied" : "Copy code"}</span>
        </button>
      </div>
      <pre id="code-panel" role="tabpanel" aria-labelledby={`code-tab-${active}`} className="code max-h-[480px] overflow-auto p-5 font-mono text-[13px] leading-[1.7]">
        <code dangerouslySetInnerHTML={{ __html: html }} />
      </pre>
    </div>
  );
}

export function CaseStudyView({ project, onBack }: { project: CaseStudy; onBack: () => void }) {
  const coverRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: coverRef, offset: ["start end", "end start"] });
  const coverY = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);
  const idx = site.projects.findIndex((p) => p.slug === project.slug);
  const next = site.projects[(idx + 1) % site.projects.length];
  const pid = (s: string) => `${project.slug}-${s}`;

  return (
    <article aria-labelledby={pid("title")} className="mx-auto max-w-[1440px] px-5 pb-24 pt-28 sm:px-8 lg:px-12 lg:pt-36">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <button type="button" onClick={onBack} className="group inline-flex min-h-11 items-center gap-2 text-[15px] text-mute transition-colors hover:text-ink">
          <Arrow className="rotate-180 transition-transform duration-500 group-hover:-translate-x-1" /> All work
        </button>
        <p className="text-sm text-mute">
          Case study {idx + 1} of {site.projects.length}
        </p>
      </div>

      <header className="mt-12 lg:mt-16">
        <motion.p className="text-sm text-mute" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2, duration: 0.8 }}>
          {project.kicker}
        </motion.p>
        <h1 id={pid("title")} className="mt-4 max-w-[14ch] font-serif text-[clamp(3rem,8.4vw,8rem)] leading-[0.92] tracking-[-0.035em]">
          <Words text={project.title} onLoad delay={0.1} />
        </h1>
        <motion.p
          className="mt-8 max-w-[46ch] text-[clamp(1.15rem,1.7vw,1.45rem)] leading-relaxed"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45, duration: 1, ease: EASE }}
        >
          {project.pitch}
        </motion.p>

        {project.repo ? (
          <motion.a
            href={project.repo}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-8 inline-flex min-h-12 items-center gap-3 rounded-full border border-line px-6 text-[15px] font-medium transition-colors duration-500 hover:border-ink"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55, duration: 0.9, ease: EASE }}
          >
            View the code on GitHub
            <Arrow className="-rotate-45 transition-transform duration-500 group-hover:rotate-0" />
            <span className="sr-only">(opens in a new tab)</span>
          </motion.a>
        ) : null}

        <motion.dl
          className="mt-12 grid grid-cols-2 border-t border-line text-[15px] md:grid-cols-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 1 }}
        >
          {[
            ["Year", project.year],
            ["Role", project.role],
            ["Category", project.category],
            ["Status", project.status],
          ].map(([k, v]) => (
            <div key={k} className="border-b border-line py-4 pr-4">
              <dt className="text-sm text-mute">{k}</dt>
              <dd className="mt-1">{v}</dd>
            </div>
          ))}
        </motion.dl>
      </header>

      <motion.div
        ref={coverRef}
        className="relative mt-12 overflow-hidden lg:mt-16"
        initial={{ clipPath: "inset(12% 6% 12% 6%)", opacity: 0 }}
        animate={{ clipPath: "inset(0% 0% 0% 0%)", opacity: 1 }}
        transition={{ duration: 1.3, delay: 0.3, ease: [0.76, 0, 0.24, 1] }}
      >
        <div className={project.slug === "aids" ? "aspect-[4/3] sm:aspect-[16/9] lg:aspect-[21/9]" : "aspect-[4/5] sm:aspect-[16/10] lg:aspect-[21/9]"}>
          <div className="absolute inset-0">
            {project.slug === "aids" ? <DetectionVisual sizes="100vw" y={coverY} /> : <SmsVisual rows={3} />}
          </div>
        </div>
      </motion.div>

      <div className="mt-20 space-y-20 lg:mt-28 lg:space-y-28">
        <Block title="Overview" id={pid("overview")}>
          <dl className="grid grid-cols-1 gap-x-10 gap-y-10 md:grid-cols-2">
            {(
              [
                ["The problem", project.overview.problem],
                ["What I built", project.overview.solution],
                ["My role", project.overview.role],
                ["The result", project.overview.result],
              ] as const
            ).map(([k, v], i) => (
              <Reveal key={k} delay={i * 0.06}>
                <dt className="font-serif text-2xl tracking-[-0.01em]">{k}</dt>
                <dd className="mt-3 text-mute">{v}</dd>
              </Reveal>
            ))}
          </dl>
        </Block>

        <Block title="Results" id={pid("results")}>
          <dl className={`grid grid-cols-2 border-t border-ink ${project.metrics.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
            {project.metrics.map((m, i) => (
              <Reveal key={m.label} delay={i * 0.07} className="py-6 pr-4">
                <dt className="sr-only">{m.label}</dt>
                <dd className="font-serif text-[clamp(2.6rem,5vw,4.6rem)] leading-none tracking-[-0.04em]">{m.value}</dd>
                <dd className="mt-3 text-sm text-mute">{m.label}</dd>
              </Reveal>
            ))}
          </dl>
        </Block>

        <Block title="How it works" id={pid("pipeline")}>
          <ol className="grid grid-cols-1 gap-0 md:grid-cols-5 md:gap-6">
            {project.pipeline.map((s, i) => (
              <Reveal as="li" key={s.step} delay={i * 0.08} className="relative border-t border-line pb-8 pt-5 md:pb-0">
                <motion.span
                  aria-hidden="true"
                  className="absolute left-0 top-[-1px] h-px w-full origin-left bg-accent"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.2 + i * 0.15, ease: EASE }}
                />
                <h3 className="font-serif text-2xl tracking-[-0.01em]">{s.step}</h3>
                <p className="mt-2 text-[15px] text-mute">{s.detail}</p>
              </Reveal>
            ))}
          </ol>
        </Block>

        {project.gallery ? (
          <Block title="Detector output" id={pid("gallery")}>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] md:items-end">
              {project.gallery.map((g, i) => (
                <Reveal key={g.src} delay={i * 0.1}>
                  <figure className="group overflow-hidden">
                    <div className="overflow-hidden">
                      <Image
                        src={asset(g.src)}
                        alt={g.alt}
                        width={g.width}
                        height={g.height}
                        sizes="(min-width: 768px) 50vw, 100vw"
                        className="w-full transition-transform duration-[1.2s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.03]"
                      />
                    </div>
                    <figcaption className="mt-3 text-sm text-mute">{g.caption}</figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>
          </Block>
        ) : null}

        {project.code ? (
          <Block title="Code" id={pid("code")}>
            <Reveal>
              <p className="mb-6 max-w-[60ch] text-mute">Excerpts from the project report: the detection loop, the alert service and the database schema.</p>
              <CodeViewer files={project.code} />
            </Reveal>
          </Block>
        ) : null}

        {project.testing ? (
          <Block title="Testing" id={pid("testing")}>
            <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
              <div>
                {project.testing.suites.map((s) => (
                  <div key={s.name} className="mb-6">
                    <p className="flex justify-between text-[15px]">
                      <span>{s.name}</span>
                      <span className="tabular-nums">
                        {s.passed} / {s.total} passed
                      </span>
                    </p>
                    <div className="mt-2 h-2 bg-line">
                      <motion.div
                        className="h-full origin-left bg-ink"
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: s.passed / s.total }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.4, ease: EASE }}
                      />
                    </div>
                  </div>
                ))}
                <p className="text-[15px] text-mute">{project.testing.summary}</p>
              </div>
              <ul className="divide-y divide-line border-y border-line text-[15px]">
                {project.testing.checks.map((c) => (
                  <li key={c} className="flex items-start gap-3 py-3">
                    <svg viewBox="0 0 16 16" className="mt-1 size-4 shrink-0 text-accent" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                      <path d="M3 8.5l3 3 7-7" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          </Block>
        ) : null}

        <Block title="Trade-offs" id={pid("tradeoffs")}>
          <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
            {(
              [
                ["Decisions I made", project.decisions],
                ["Known limitations", project.limitations],
                ["What I'd build next", project.next],
              ] as const
            ).map(([t, items], i) => (
              <Reveal key={t} delay={i * 0.08}>
                <h3 className="font-serif text-2xl tracking-[-0.01em]">{t}</h3>
                <ul className="mt-4 space-y-3 text-[15px] text-mute">
                  {items.map((x) => (
                    <li key={x} className="border-t border-line pt-3">
                      {x}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </Block>

        <Block title="Stack">
          <p className="flex flex-wrap gap-2">
            {project.stack.map((s) => (
              <span key={s} className="rounded-full border border-line px-3.5 py-1.5 text-[14px]">
                {s}
              </span>
            ))}
          </p>
        </Block>
      </div>

      <a href={`#${projectHash(next.slug)}`} className="group mt-28 block border-t border-ink pt-8">
        <p className="text-sm text-mute">Next case study</p>
        <p className="mt-3 flex items-end justify-between gap-6 font-serif text-[clamp(2.4rem,7vw,6.5rem)] leading-[0.95] tracking-[-0.035em]">
          <span className="transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:translate-x-3">{next.title}</span>
          <span className="mb-3 grid size-14 shrink-0 place-items-center rounded-full border border-line transition-colors duration-500 group-hover:border-accent group-hover:bg-accent group-hover:text-accent-ink">
            <Arrow />
          </span>
        </p>
      </a>
    </article>
  );
}
