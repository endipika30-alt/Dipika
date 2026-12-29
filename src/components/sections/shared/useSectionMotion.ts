"use client";

import { useMotion } from "./useMotion";

const loadMotion = () => import("./animateSection").then((m) => m.animateSection);

/** Scroll motion shared by the sections. See animateSection for the data- attributes it reads. */
export function useSectionMotion<T extends HTMLElement>() {
  return useMotion<T>(loadMotion);
}
