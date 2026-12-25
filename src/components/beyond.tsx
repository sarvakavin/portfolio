"use client";

import { site } from "@/content/site";
import { Reveal, SectionHead } from "./ui";

export function Beyond() {
  const b = site.beyond;
  const hasHobbies = b.hobbies.length > 0;
  return (
    <section aria-labelledby="beyond-title" id="beyond" className="mx-auto max-w-[1440px] px-5 py-24 sm:px-8 lg:px-12 lg:py-36">
      <SectionHead id="beyond-title" label="Beyond work" title="How I learn and work." intro={b.intro} />

      <div className={`mt-14 grid grid-cols-1 gap-px border border-line bg-line lg:mt-20 ${hasHobbies ? "lg:grid-cols-3" : "lg:grid-cols-12"}`}>
        <Reveal className={`bg-bg p-6 sm:p-10 ${hasHobbies ? "" : "lg:col-span-7"}`}>
          <h3 className="font-serif text-[clamp(1.9rem,3vw,2.6rem)] leading-tight tracking-[-0.02em]">
            Working with AI, <em>carefully</em>.
          </h3>
          <ol className="mt-8 grid grid-cols-1 gap-px bg-line sm:grid-cols-2">
            {b.workflow.map((w) => (
              <li key={w.step} className="bg-bg py-5 sm:pr-6 [&:nth-child(even)]:sm:pl-6">
                <p className="text-lg">{w.step}</p>
                <p className="mt-1 text-[15px] text-mute">{w.detail}</p>
              </li>
            ))}
          </ol>
        </Reveal>

        <Reveal delay={0.08} className={`flex flex-col justify-between gap-10 bg-surface p-6 sm:p-10 ${hasHobbies ? "" : "lg:col-span-5"}`}>
          <div>
            <h3 className="font-serif text-[clamp(1.9rem,3vw,2.6rem)] leading-tight tracking-[-0.02em]">Exploring next</h3>
            <ul className="mt-6 space-y-4">
              {b.exploring.map((x) => (
                <li key={x} className="border-t border-line pt-4 text-lg">
                  {x}
                </li>
              ))}
            </ul>
          </div>
          <p className="text-[15px] text-mute">Six certifications so far, including three in generative AI, and a 110-hour employability program.</p>
        </Reveal>

        {hasHobbies ? (
          <Reveal delay={0.16} className="bg-bg p-6 sm:p-10">
            <h3 className="font-serif text-[clamp(1.9rem,3vw,2.6rem)] leading-tight tracking-[-0.02em]">Off the clock</h3>
            <ul className="mt-6 space-y-4">
              {b.hobbies.map((h) => (
                <li key={h.title} className="border-t border-line pt-4">
                  <p className="text-lg">{h.title}</p>
                  <p className="text-[15px] text-mute">{h.detail}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        ) : null}
      </div>
    </section>
  );
}
