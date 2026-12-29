import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

/** The password is set in Vercel as BLOG_PASSWORD. It is never written in the code. */
const COOKIE = "blog_login";
const DAYS = 30;
export const MIN_PASSWORD = 12;

const password = () => process.env.BLOG_PASSWORD ?? "";
export const passwordReady = () => password().length >= MIN_PASSWORD;

const sign = (value: string, key: string) => createHmac("sha256", key).update(value).digest();
const signSession = (until: string) => sign(until, `blog-session:${password()}`).toString("base64url");

const same = (a: Buffer, b: Buffer) => a.length === b.length && timingSafeEqual(a, b);

export const isPassword = (typed: string) =>
  passwordReady() && same(sign(typed.trim(), "compare"), sign(password().trim(), "compare"));

export async function startSession() {
  const until = String(Date.now() + DAYS * 864e5);
  (await cookies()).set(COOKIE, `${until}.${signSession(until)}`, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/write",
    maxAge: DAYS * 86400,
  });
}

export async function endSession() {
  (await cookies()).delete({ name: COOKIE, path: "/write" });
}

export async function isLoggedIn() {
  if (!passwordReady()) return false;
  const [until, signature] = ((await cookies()).get(COOKIE)?.value ?? "").split(".");
  if (!until || !signature || !(Number(until) > Date.now())) return false;
  return same(Buffer.from(signature), Buffer.from(signSession(until)));
}
