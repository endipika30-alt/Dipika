"use server";

import { randomUUID } from "node:crypto";
import { updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { deleteFile, saveFile, storageReady } from "@/lib/blog/files";
import { allPosts, BLOG_TAG, changeList, photoFile, textFile } from "@/lib/blog/posts";
import { addWaitingPosts } from "@/lib/blog/ready";
import { endSession, isLoggedIn, isPassword, startSession } from "@/lib/blog/session";
import { makeExcerpt, makeSlug, plainText } from "@/lib/blog/text";
import { MAX_TITLE, type PostMeta, type TextNode } from "@/lib/blog/types";

export type SaveResult = { ok: true; post: PostMeta } | { ok: false; error: string };

const LOGGED_OUT = "You have been logged out. Open /write in a new tab, log in, then press the button here again.";
const ID = /^[0-9a-f-]{36}$/;

export async function login(_: string, form: FormData) {
  // A short wait makes guessing the password slow.
  await new Promise((r) => setTimeout(r, 800));
  if (!isPassword(String(form.get("password") ?? ""))) return "That password is not right. Please try again.";
  await startSession();
  redirect("/write");
}

export async function logout() {
  await endSession();
  redirect("/write");
}

export async function savePost(form: FormData): Promise<SaveResult> {
  if (!(await isLoggedIn())) return { ok: false, error: LOGGED_OUT };
  if (!storageReady()) return { ok: false, error: "Blog storage is not connected yet, so nothing can be saved." };

  const publish = form.get("publish") === "yes";
  const title = String(form.get("title") ?? "").trim().slice(0, MAX_TITLE);
  if (!title) return { ok: false, error: "Please write a title first." };

  let text: TextNode;
  try {
    text = JSON.parse(String(form.get("text")));
  } catch {
    return { ok: false, error: "The text could not be read. Please try again." };
  }
  if (text?.type !== "doc") return { ok: false, error: "The text could not be read. Please try again." };
  if (publish && !plainText(text).trim()) return { ok: false, error: "Please write some text before you publish." };

  const upload = form.get("photo");
  const newPhoto = upload instanceof File && upload.size > 0 ? Buffer.from(await upload.arrayBuffer()) : null;
  // Every photo is turned into a JPEG in the browser first. FF D8 FF is how a JPEG starts.
  if (newPhoto && newPhoto.subarray(0, 3).toString("hex") !== "ffd8ff")
    return { ok: false, error: "That photo could not be used. Please choose another one." };

  const givenId = String(form.get("id") ?? "");
  const id = ID.test(givenId) ? givenId : randomUUID();

  try {
    const before = (await allPosts()).find((p) => p.id === id);
    if (givenId && !before) return { ok: false, error: "This post was deleted. Copy your text into a new post." };

    let photo = form.get("removePhoto") === "yes" ? "" : (before?.photo ?? "");
    if (newPhoto) {
      photo = `${randomUUID()}.jpg`;
      await saveFile(photoFile(photo), newPhoto, "image/jpeg");
    }
    await saveFile(textFile(id), JSON.stringify(text), "application/json");

    const now = new Date().toISOString();
    let saved!: PostMeta;
    await changeList((posts) => {
      const old = posts.find((p) => p.id === id);
      saved = {
        id,
        // Once published the address stays the same, so shared links keep working.
        slug: old?.publishedAt ? old.slug : makeSlug(title, id, posts),
        title,
        excerpt: makeExcerpt(text),
        photo,
        status: publish ? "published" : "draft",
        publishedAt: old?.publishedAt || (publish ? now : ""),
        updatedAt: now,
      };
      return [saved, ...posts.filter((p) => p.id !== id)];
    });
    updateTag(BLOG_TAG);
    if (before?.photo && before.photo !== photo) await deleteFile(photoFile(before.photo)).catch(() => {});
    return { ok: true, post: saved };
  } catch (e) {
    console.error("Saving a blog post failed", e);
    return { ok: false, error: "It could not be saved. Your text is still here, so please try again in a minute." };
  }
}

/** Adds the posts written in advance as drafts. Published posts and other drafts are not touched. */
export async function addReadyPosts(): Promise<string> {
  if (!(await isLoggedIn())) return LOGGED_OUT;
  try {
    await addWaitingPosts();
    updateTag(BLOG_TAG);
    return "";
  } catch (e) {
    console.error("Adding the ready posts failed", e);
    return "They could not be added. Please press the button again in a minute.";
  }
}

export async function deletePost(id: string): Promise<{ ok: boolean; error?: string }> {
  if (!(await isLoggedIn())) return { ok: false, error: LOGGED_OUT };
  try {
    let gone: PostMeta | undefined;
    await changeList((posts) => {
      gone = posts.find((p) => p.id === id);
      return posts.filter((p) => p.id !== id);
    });
    updateTag(BLOG_TAG);
    if (gone) {
      await deleteFile(textFile(gone.id)).catch(() => {});
      if (gone.photo) await deleteFile(photoFile(gone.photo)).catch(() => {});
    }
    return { ok: true };
  } catch (e) {
    console.error("Deleting a blog post failed", e);
    return { ok: false, error: "It could not be deleted. Please try again in a minute." };
  }
}
