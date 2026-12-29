"use client";

import Link from "next/link";
import { useState, useTransition } from "react";
import { deletePost } from "@/app/write/actions";
import type { PostMeta } from "@/lib/blog/types";
import s from "./Write.module.css";

export function PostRow({ post, date }: { post: PostMeta; date: string }) {
  const [asking, setAsking] = useState(false);
  const [error, setError] = useState("");
  const [busy, start] = useTransition();
  const live = post.status === "published";

  return (
    <li>
      <div className={s.rowText}>
        <Link href={`/write/edit?id=${post.id}`}>{post.title}</Link>
        <span>{live ? `Published ${date}` : `Draft, saved ${date}`}</span>
        <span className={s.error} role="alert">{error}</span>
      </div>
      <div className={s.rowButtons}>
        {asking ? (
          <>
            <span>Delete for good?</span>
            <button
              className={s.quiet}
              disabled={busy}
              onClick={() =>
                start(async () => {
                  const result = await deletePost(post.id);
                  if (!result.ok) setError(result.error ?? "");
                  setAsking(false);
                })
              }
            >
              {busy ? "Deleting…" : "Yes, delete"}
            </button>
            <button className={s.quiet} disabled={busy} onClick={() => setAsking(false)}>Keep it</button>
          </>
        ) : (
          <>
            {live && <Link className={s.quiet} href={`/blog/${post.slug}`} target="_blank">View</Link>}
            <Link className={s.quiet} href={`/write/edit?id=${post.id}`}>Edit</Link>
            <button className={s.quiet} onClick={() => setAsking(true)} aria-label={`Delete ${post.title}`}>Delete</button>
          </>
        )}
      </div>
    </li>
  );
}
