import Image from "next/image";
import type { ReactNode } from "react";
import s from "./Motion.module.css";

type Name = "target" | "browser" | "design" | "chat" | "megaphone" | "phone" | "laptop" | "clipboard" | "shop" | "lens" | "mail";

/** The start of a page: headline and text on the left, a large floating 3D drawing on the right. */
export function Opening({ art, children }: { art: Name; children: ReactNode }) {
  return (
    <div className={s.opening} data-pointer>
      <div>{children}</div>
      <div className={s.art} aria-hidden="true">
        <Image src={`/home/${art}.webp`} alt="" width={800} height={800} sizes="(min-width: 900px) 380px, 240px" preload />
      </div>
    </div>
  );
}
