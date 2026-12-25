"use client";

import Lenis from "lenis";
import { MotionConfig } from "framer-motion";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";

type Theme = "light" | "dark";

type Ctx = {
  theme: Theme;
  toggleTheme: () => void;
  scrollTo: (target: string | number | HTMLElement, opts?: { immediate?: boolean }) => void;
};

const AppContext = createContext<Ctx | null>(null);

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside <Providers>");
  return ctx;
};

/** Matches html { scroll-padding-top } in globals.css; Lenis reads that value itself. */
const NAV_OFFSET = -88;

export function Providers({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>("light");
  const lenisRef = useRef<Lenis | null>(null);

  // Read the theme the inline script chose before paint.
  useEffect(() => {
    const t = document.documentElement.getAttribute("data-theme");
    // eslint-disable-next-line react-hooks/set-state-in-effect -- syncing with the pre-paint script
    setTheme(t === "dark" ? "dark" : "light");
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next: Theme = prev === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      try {
        localStorage.setItem("theme", next);
      } catch {
        /* storage can be unavailable */
      }
      return next;
    });
  }, []);

  // Inertial smooth scrolling, skipped for people who prefer reduced motion.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ duration: 1.15, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
    lenisRef.current = lenis;
    let frame = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    };
    frame = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(frame);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const scrollTo = useCallback<Ctx["scrollTo"]>((target, opts) => {
    const el = typeof target === "string" ? document.getElementById(target) : target;
    if (el === null) return;
    const lenis = lenisRef.current;
    if (lenis) {
      lenis.resize(); // page height changes when switching views
      lenis.scrollTo(el, { immediate: opts?.immediate, force: true });
      return;
    }
    if (typeof el === "number") window.scrollTo({ top: el, behavior: opts?.immediate ? "auto" : "smooth" });
    else {
      const top = el.getBoundingClientRect().top + window.scrollY + NAV_OFFSET;
      window.scrollTo({ top, behavior: opts?.immediate ? "auto" : "smooth" });
    }
  }, []);

  const value = useMemo(() => ({ theme, toggleTheme, scrollTo }), [theme, toggleTheme, scrollTo]);

  return (
    <AppContext.Provider value={value}>
      <MotionConfig reducedMotion="user" transition={{ ease: [0.16, 1, 0.3, 1] }}>
        {children}
      </MotionConfig>
    </AppContext.Provider>
  );
}
