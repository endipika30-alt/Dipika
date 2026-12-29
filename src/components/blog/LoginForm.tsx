"use client";

import { useActionState } from "react";
import { login } from "@/app/write/actions";
import s from "./Write.module.css";

export function LoginForm() {
  const [error, action, busy] = useActionState(login, "");
  return (
    <form action={action} className={s.login}>
      <h1 className={s.title}>Log in to write</h1>
      <label htmlFor="password">Password</label>
      <input id="password" name="password" type="password" autoComplete="current-password" required autoFocus />
      <p className={s.error} role="alert">{error}</p>
      <button className={s.main_button} disabled={busy}>{busy ? "Checking…" : "Log in"}</button>
    </form>
  );
}
