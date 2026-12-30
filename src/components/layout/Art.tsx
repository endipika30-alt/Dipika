import Image from "next/image";
import s from "./Motion.module.css";

/** A 3D drawing that floats beside a page's headline. Hidden on phones, where there is no room. */
export function Art({ name }: { name: "target" | "browser" | "design" | "chat" | "megaphone" }) {
  return (
    <div className={s.art} aria-hidden="true">
      <Image src={`/home/${name}.webp`} alt="" width={480} height={480} sizes="300px" />
    </div>
  );
}
