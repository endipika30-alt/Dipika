"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { startMotion } from "./motion";

export function Motion({ className, children }: { className: string; children: ReactNode }) {
  const root = useRef<HTMLElement>(null);
  useEffect(() => startMotion(root.current!), []);
  return <main ref={root} className={className}>{children}</main>;
}
