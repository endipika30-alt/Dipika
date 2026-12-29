"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

const moved: Record<string, string> = {
  "#about": "/about",
  "#services": "/services",
  "#why": "/why-me",
  "#process": "/process",
  "#contact": "/contact",
};

/** The site used to be one long page. This sends old links such as /#services to the new page. */
export function OldLinks() {
  const router = useRouter();
  useEffect(() => {
    const go = () => {
      const page = moved[location.hash];
      if (page) router.replace(page);
    };
    go();
    addEventListener("hashchange", go);
    return () => removeEventListener("hashchange", go);
  }, [router]);
  return null;
}
