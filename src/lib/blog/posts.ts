import "server-only";
import { unstable_cache } from "next/cache";
import { changedMeanwhile, readFileBytes, saveFile, storageReady } from "./files";
import type { PostMeta, TextNode } from "./types";

export const BLOG_TAG = "blog";
const LIST = "blog/list.json";
export const textFile = (id: string) => `blog/text/${id}.json`;
export const photoFile = (name: string) => `blog/photos/${name}`;

async function readList(): Promise<{ posts: PostMeta[]; etag?: string }> {
  const file = await readFileBytes(LIST);
  return file ? { posts: JSON.parse(file.bytes.toString("utf8")), etag: file.etag } : { posts: [] };
}

/** Every post, drafts too, straight from storage. Only for the private pages. */
export async function allPosts() {
  return (await readList()).posts;
}

/** Changes the list. If it was saved from another tab at the same moment, reads it again and retries. */
export async function changeList(change: (posts: PostMeta[]) => PostMeta[]) {
  for (let attempt = 1; ; attempt++) {
    const { posts, etag } = await readList();
    try {
      await saveFile(LIST, JSON.stringify(change(posts)), "application/json", etag);
      return;
    } catch (e) {
      if (!changedMeanwhile(e) || attempt === 3) throw e;
    }
  }
}

export async function readText(id: string): Promise<TextNode | null> {
  const file = await readFileBytes(textFile(id));
  return file ? JSON.parse(file.bytes.toString("utf8")) : null;
}

// Visitors get remembered copies, so storage is only read again after something is saved.
const rememberedList = unstable_cache(
  async () =>
    (await readList()).posts
      .filter((p) => p.status === "published")
      .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt)),
  ["blog-list"],
  { tags: [BLOG_TAG] },
);
const rememberedText = unstable_cache(readText, ["blog-text"], { tags: [BLOG_TAG] });

export async function publishedPosts() {
  return storageReady() ? rememberedList() : [];
}

export async function publishedPost(slug: string) {
  const post = (await publishedPosts()).find((p) => p.slug === slug);
  const text = post && (await rememberedText(post.id));
  return post && text ? { post, text } : null;
}

export const postDate = (iso: string) =>
  new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Kolkata" }).format(
    new Date(iso),
  );
