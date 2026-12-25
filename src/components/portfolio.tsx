"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { site } from "@/content/site";
import { About } from "./about";
import { Achievements } from "./achievements";
import { Beyond } from "./beyond";
import { CaseStudyView } from "./case-study";
import { Contact } from "./contact";
import { Experience } from "./experience";
import { Hero } from "./hero";
import { Nav } from "./nav";
import { useApp } from "./providers";
import { PROJECT_PREFIX, RouterContext, type Route } from "./router";
import { Skills } from "./skills";
import { Work } from "./work";

const parse = (hash: string): { route: Route; section?: string } => {
  const h = decodeURIComponent(hash.replace(/^#/, ""));
  if (h.startsWith(PROJECT_PREFIX)) {
    const slug = h.slice(PROJECT_PREFIX.length);
    if (site.projects.some((p) => p.slug === slug)) return { route: { view: "project", slug } };
  }
  return { route: { view: "home" }, section: h || undefined };
};

const setHash = (hash: string, push: boolean) => {
  try {
    const url = hash ? `#${hash}` : window.location.pathname + window.location.search;
    if (push) window.history.pushState(null, "", url);
    else window.history.replaceState(null, "", url);
  } catch {
    /* some sandboxed frames refuse history changes; routing still works in memory */
  }
};

const CURTAIN_MS = 650;

export function Portfolio() {
  const { scrollTo } = useApp();
  const reduce = useReducedMotion();
  const [route, setRoute] = useState<Route>({ view: "home" });
  const [curtain, setCurtain] = useState<string | null>(null);
  const routeRef = useRef(route);
  const pendingSection = useRef<string | undefined>(undefined);

  useEffect(() => {
    routeRef.current = route;
  }, [route]);

  const sameRoute = (a: Route, b: Route) => a.view === b.view && (a.view === "home" || (b.view === "project" && a.slug === b.slug));

  /** Change view behind a curtain, then land on the right scroll position. */
  const apply = useCallback(
    (next: { route: Route; section?: string }, animate: boolean) => {
      const current = routeRef.current;
      if (sameRoute(current, next.route)) {
        if (next.section) scrollTo(next.section);
        return;
      }
      pendingSection.current = next.section ?? (next.route.view === "home" ? "work" : undefined);

      const label = next.route.view === "project" ? site.projects.find((p) => p.slug === (next.route as { slug: string }).slug)?.title ?? "" : site.name;
      if (!animate || reduce) {
        setRoute(next.route);
        return;
      }
      setCurtain(label);
      window.setTimeout(() => {
        setRoute(next.route);
        window.setTimeout(() => setCurtain(null), 380);
      }, CURTAIN_MS);
    },
    [reduce, scrollTo],
  );

  // Once the old view has left and the new one is mounted, land on the right spot.
  const runPendingScroll = useCallback(() => {
    const section = pendingSection.current;
    pendingSection.current = undefined;
    // The incoming view mounts a frame or two after the old one leaves; wait for it.
    let tries = 0;
    const land = () => {
      if (routeRef.current.view === "project" || section === "top" || !section) {
        scrollTo(0, { immediate: true });
        return;
      }
      if (document.getElementById(section)) scrollTo(section, { immediate: true });
      else if (tries++ < 30) requestAnimationFrame(land);
    };
    requestAnimationFrame(land);
  }, [scrollTo]);

  // Initial hash (deep link) and back/forward navigation.
  useEffect(() => {
    const first = parse(window.location.hash);
    // Deep link straight into a case study: the static HTML is always the home view.
    // eslint-disable-next-line react-hooks/set-state-in-effect -- reads the URL once after hydration
    if (first.route.view === "project") setRoute(first.route);
    else if (first.section) window.setTimeout(() => scrollTo(first.section!, { immediate: true }), 50);

    const onHash = () => apply(parse(window.location.hash), true);
    window.addEventListener("popstate", onHash);
    return () => window.removeEventListener("popstate", onHash);
  }, [apply, scrollTo]);

  const go = useCallback(
    (hash: string) => {
      const target = parse(`#${hash}`);
      const isProject = target.route.view === "project";
      if (hash === "top") {
        setHash("", false);
        if (routeRef.current.view === "home") scrollTo(0);
        else apply({ route: { view: "home" }, section: "top" }, true);
        return;
      }
      setHash(hash, isProject || routeRef.current.view === "project");
      apply(target, true);
    },
    [apply, scrollTo],
  );

  // Route every in-page link through go(), so no link ever jumps or breaks.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as HTMLElement).closest?.("a[href^='#']") as HTMLAnchorElement | null;
      if (!a) return;
      const hash = a.getAttribute("href")!.slice(1);
      if (hash === "main") return; // skip link keeps native focus behaviour
      e.preventDefault();
      go(hash || "top");
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [go]);

  const ctx = useMemo(() => ({ route, go }), [route, go]);
  const project = route.view === "project" ? site.projects.find((p) => p.slug === route.slug) : undefined;

  const backToWork = () => {
    setHash("work", true);
    apply({ route: { view: "home" }, section: "work" }, true);
  };

  return (
    <RouterContext.Provider value={ctx}>
      <a href="#main" className="sr-only z-[90] rounded-full bg-ink px-4 py-2 text-bg focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
        Skip to content
      </a>
      <Nav />

      <AnimatePresence mode="wait" initial={false} onExitComplete={runPendingScroll}>
        <motion.main
          id="main"
          tabIndex={-1}
          key={project ? `p-${project.slug}` : "home"}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.25 } }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="outline-none"
        >
          {project ? (
            <CaseStudyView project={project} onBack={backToWork} />
          ) : (
            <>
              <Hero />
              <About />
              <Experience />
              <Work />
              <Skills />
              <Achievements />
              <Beyond />
            </>
          )}
        </motion.main>
      </AnimatePresence>

      <Contact onTop={() => go("top")} />

      {/* page-transition curtain */}
      <AnimatePresence>
        {curtain !== null ? (
          <motion.div
            key="curtain"
            aria-hidden="true"
            className="fixed inset-0 z-[80] flex items-end bg-ink px-5 pb-10 text-bg sm:px-8 lg:px-12"
            initial={{ clipPath: "inset(100% 0 0 0)" }}
            animate={{ clipPath: "inset(0% 0 0 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: CURTAIN_MS / 1000, ease: [0.76, 0, 0.24, 1] }}
          >
            <motion.p
              className="font-serif text-[clamp(2.4rem,7vw,6rem)] leading-[0.95] tracking-[-0.035em]"
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            >
              {curtain}
            </motion.p>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </RouterContext.Provider>
  );
}
