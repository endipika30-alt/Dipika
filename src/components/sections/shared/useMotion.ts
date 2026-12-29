"use client";

import { useEffect, useRef } from "react";

type Animate = (el: HTMLElement) => () => void;

/**
 * Loads an animation once the page is drawn and the browser is free, so it never slows the first view.
 * Visitors who prefer reduced motion do not download it at all.
 */
export function useMotion<T extends HTMLElement>(load: () => Promise<Animate>) {
  const root = useRef<T>(null);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let gone = false;
    let stop: (() => void) | undefined;
    const start = () =>
      load()
        .then((animate) => {
          if (!gone && root.current) stop = animate(root.current);
        })
        .catch(() => {}); // Without the animation the section is simply still.

    // Safari has no requestIdleCallback.
    const idle = "requestIdleCallback" in window;
    const id = idle ? requestIdleCallback(start, { timeout: 1500 }) : setTimeout(start, 200);
    return () => {
      gone = true;
      if (idle) cancelIdleCallback(id as number);
      else clearTimeout(id);
      stop?.();
    };
  }, [load]);

  return root;
}
