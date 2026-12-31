import Image from "next/image";
import { Mark } from "@/components/layout/Mark";
import s from "./Blog.module.css";

/** The post's photo, or the shop awning on sand when it has none. "whole" shows all of it, in its own shape. */
export function PostPhoto({ photo, sizes, first, whole, alt = "" }: { photo: string; sizes: string; first?: boolean; whole?: boolean; alt?: string }) {
  return (
    <span className={whole && photo ? `${s.photo} ${s.whole}` : s.photo}>
      {photo ? (
        <Image src={`/blog/photo/${photo}`} alt={alt} {...(whole ? { width: 1600, height: 960 } : { fill: true })} sizes={sizes} preload={first} fetchPriority={first ? "high" : undefined} />
      ) : (
        <Mark />
      )}
    </span>
  );
}
