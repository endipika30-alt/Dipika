"use client";

import type { ReactNode } from "react";
import { useSectionMotion } from "@/components/sections/shared/useSectionMotion";

/** Lets the [data-stagger] lists inside rise in while scrolling. */
export function Rise({ children }: { children: ReactNode }) {
  return <div ref={useSectionMotion<HTMLDivElement>()}>{children}</div>;
}
