import Image from "next/image";
import { Mark } from "@/components/layout/Header";
import s from "./Blog.module.css";

/** The post's photo, or the shop awning on sand when it has none. */
export function PostPhoto({ photo, sizes, first, alt = "" }: { photo: string; sizes: string; first?: boolean; alt?: string }) {
  return (
    <span className={s.photo}>
      {photo ? <Image src={`/blog/photo/${photo}`} alt={alt} fill sizes={sizes} preload={first} /> : <Mark />}
    </span>
  );
}
