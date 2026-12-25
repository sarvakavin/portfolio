"use client";

import { useState } from "react";
import { site } from "@/content/site";
import { Arrow, Clock, Magnetic, Words } from "./ui";

export function Contact({ onTop }: { onTop: () => void }) {
  const [copied, setCopied] = useState(false);
  const c = site.contact;
  const links = [...c.links, ...(c.github ? [{ label: "GitHub", href: c.github, display: c.github.replace(/^https?:\/\/(www\.)?/, "") }] : [])];

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(c.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <footer id="contact" aria-labelledby="contact-title" className="bg-ink text-bg">
      <div className="mx-auto max-w-[1440px] px-5 pb-10 pt-24 sm:px-8 lg:px-12 lg:pt-36">
        <p className="flex items-center gap-2.5 text-sm opacity-70">
          <span className="size-1.5 rounded-full bg-accent" aria-hidden="true" />
          Contact
        </p>
        <h2 id="contact-title" className="mt-8 font-serif text-[clamp(3.4rem,11vw,10rem)] leading-[0.9] tracking-[-0.045em]">
          <Words text="Let's talk." />
        </h2>
        <p className="mt-8 max-w-[44ch] text-lg opacity-75">
          I&apos;m looking for entry-level roles in cloud, DevOps and AI engineering. The quickest way to reach me is email.
        </p>

        <div className="mt-12 flex flex-wrap items-center gap-4">
          <a href={`mailto:${c.email}`} className="link-draw font-serif text-[clamp(1.6rem,3.6vw,3rem)] leading-tight tracking-[-0.02em]">
            {c.email}
          </a>
          <Magnetic>
            <button
              type="button"
              onClick={copy}
              className="min-h-11 rounded-full border border-bg/25 px-5 text-[14px] transition-colors hover:border-bg"
            >
              <span aria-live="polite">{copied ? "Copied" : "Copy email"}</span>
            </button>
          </Magnetic>
        </div>

        <ul className={`mt-16 grid grid-cols-1 border-t border-bg/20 ${links.length >= 3 ? "sm:grid-cols-3" : "sm:grid-cols-2"}`}>
          {links.map((l) => (
            <li key={l.label} className="border-b border-bg/20">
              <a
                href={l.href}
                {...(l.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="group flex items-center justify-between gap-4 py-5 pr-4"
              >
                <span>
                  <span className="block text-sm opacity-60">{l.label}</span>
                  <span className="mt-1 block text-lg">{l.display}</span>
                </span>
                <Arrow className="-rotate-45 opacity-60 transition-all duration-500 group-hover:rotate-0 group-hover:opacity-100" />
              </a>
            </li>
          ))}
        </ul>

        <div className="mt-20 flex flex-wrap items-center justify-between gap-4 text-sm opacity-60">
          <p suppressHydrationWarning>
            © {new Date().getFullYear()} {site.name}
          </p>
          <p>
            {site.location} · <Clock timeZone={site.timezone} /> IST
          </p>
          <button type="button" onClick={onTop} className="link-draw min-h-11">
            Back to top
          </button>
        </div>
      </div>
    </footer>
  );
}
