"use client";

import { site } from "@/content/site";
import { Reveal, SectionHead, Words } from "./ui";

export function About() {
  const a = site.about;
  return (
    <section aria-labelledby="about-title" id="about" className="mx-auto max-w-[1440px] px-5 py-24 sm:px-8 lg:px-12 lg:py-36">
      <SectionHead id="about-title" label="About" title="A builder who likes things to work for real." />

      <div className="mt-14 grid grid-cols-1 gap-12 lg:mt-20 lg:grid-cols-12 lg:gap-8">
        <aside className="lg:sticky lg:top-28 lg:col-span-3 lg:self-start">
          <dl className="divide-y divide-line border-y border-line">
            {a.facts.map((f) => (
              <div key={f.label} className="flex justify-between gap-4 py-3.5 text-[15px] lg:block">
                <dt className="text-mute">{f.label}</dt>
                <dd className="text-right lg:mt-0.5 lg:text-left">{f.value}</dd>
              </div>
            ))}
          </dl>
        </aside>

        <div className="lg:col-span-8 lg:col-start-5">
          <p className="font-serif text-[clamp(1.75rem,3.2vw,2.75rem)] leading-[1.18] tracking-[-0.015em]">
            <Words text={a.lead} stagger={0.018} />
          </p>

          <div className="mt-12 grid grid-cols-1 gap-8 text-[17px] text-mute md:grid-cols-2 md:gap-10">
            {a.story.map((s, i) => (
              <Reveal key={i} delay={i * 0.1}>
                <p>{s}</p>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.1} className="mt-14">
            <h3 className="text-sm text-mute">What I enjoy working on</h3>
            <ul className="mt-4 flex flex-wrap gap-x-3 gap-y-2 font-serif text-[clamp(1.3rem,2vw,1.7rem)] italic leading-snug">
              {a.interests.map((it, i) => (
                <li key={it} className="flex items-center gap-3">
                  {it}
                  {i < a.interests.length - 1 ? (
                    <span aria-hidden="true" className="not-italic text-mute">
                      /
                    </span>
                  ) : null}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
