"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, type ReactNode } from "react";
import s from "./Motion.module.css";
import { startMotion } from "./motion";

/** The main part of a page, with the movement that all pages share. */
export function Motion({ className = "", page, children }: { className?: string; page?: boolean; children: ReactNode }) {
  const root = useRef<HTMLElement>(null);
  const path = usePathname();
  useEffect(() => startMotion(root.current!), [path]);
  return (
    <main ref={root} className={`${s.root} ${page ? s.page : ""} ${className}`}>
      <div className={s.progress} aria-hidden="true" />
      {children}
    </main>
  );
}
