"use client";

import { createContext, useContext } from "react";

/**
 * The site is one page. Case studies are separate views addressed by a plain
 * hash (#work-aids), so deep links, the back button and static hosting all work
 * without a server.
 */
export type Route = { view: "home" } | { view: "project"; slug: string };

export const PROJECT_PREFIX = "work-";

export type RouterCtx = {
  route: Route;
  /** Go to a section id ("about") or a project hash ("work-aids"). */
  go: (hash: string) => void;
};

export const RouterContext = createContext<RouterCtx | null>(null);

export const useRouter = () => {
  const ctx = useContext(RouterContext);
  if (!ctx) throw new Error("useRouter must be used inside <Portfolio>");
  return ctx;
};

export const projectHash = (slug: string) => `${PROJECT_PREFIX}${slug}`;
