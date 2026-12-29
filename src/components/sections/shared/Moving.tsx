"use client";

import type { ReactNode } from "react";
import { useSectionMotion } from "./useSectionMotion";

/** Gives a drawing its motion in sections that have no motion of their own. */
export function Moving({ children }: { children: ReactNode }) {
  const root = useSectionMotion<HTMLDivElement>();
  return <div ref={root}>{children}</div>;
}
