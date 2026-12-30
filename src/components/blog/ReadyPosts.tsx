"use client";

import { useActionState } from "react";
import { addReadyPosts } from "@/app/write/actions";
import s from "./Write.module.css";

export function ReadyPosts({ titles }: { titles: string[] }) {
  const [error, action, busy] = useActionState(addReadyPosts, "");
  const many = titles.length > 1;
  return (
    <form action={action} className={s.ready}>
      <h2>{many ? `${titles.length} new posts are ready` : "1 new post is ready"}</h2>
      <ul>{titles.map((t) => <li key={t}>{t}</li>)}</ul>
      <p>They will be saved as drafts, with photos. Nobody else sees a draft until you publish it.</p>
      <p className={s.error} role="alert">{error}</p>
      <button className={s.main_button} disabled={busy}>{busy ? "Adding…" : many ? `Add ${titles.length} drafts` : "Add draft"}</button>
    </form>
  );
}
