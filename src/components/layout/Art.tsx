import Image from "next/image";
import type { ReactNode } from "react";
import { Icon, type IconName } from "./Icon";
import s from "./Motion.module.css";

type Name = "target" | "browser" | "design" | "chat" | "megaphone" | "phone" | "laptop" | "clipboard" | "shop" | "lens" | "mail";

/** The start of a page: headline and text on the left, a large floating 3D drawing on the right.
 *  "chips" are up to five small labels around the drawing. The drawing is then larger. */
export function Opening({ art, chips, children }: { art: Name; chips?: [IconName, string][]; children: ReactNode }) {
  return (
    <div className={`${s.opening} ${chips ? s.full : ""}`} data-pointer>
      <div>{children}</div>
      <div className={s.art} aria-hidden="true">
        <Image src={`/home/${art}.webp`} alt="" width={800} height={800} sizes="(min-width: 900px) 380px, 240px" preload fetchPriority="high" />
        {chips?.map(([icon, text]) => <span key={text}><i><Icon name={icon} /></i>{text}</span>)}
      </div>
    </div>
  );
}
