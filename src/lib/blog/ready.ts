import "server-only";
import { readFile } from "node:fs/promises";
import path from "node:path";
import ready from "../../../content/ready-posts/posts.json";
import { readFileBytes, saveFile } from "./files";
import { allPosts, changeList, photoFile, textFile } from "./posts";
import { makeExcerpt, makeSlug } from "./text";
import type { PostMeta, TextNode } from "./types";

/**
 * Posts written in advance, kept in content/ready-posts. A button on /write adds them as drafts.
 * Each one is offered only once, so a draft that was deleted does not come back.
 */
type ReadyPost = { id: string; title: string; photo: string; text: TextNode };
const posts = ready as ReadyPost[];
/** The most drafts that one press of the button adds. */
const AT_ONCE = 15;
const ADDED = "blog/ready-added.json";

const plain = (title: string) => title.toLowerCase().replace(/[^\p{L}\p{M}\p{N}]/gu, "");

async function addedBefore(): Promise<string[]> {
  const file = await readFileBytes(ADDED);
  return file ? JSON.parse(file.bytes.toString("utf8")) : [];
}

const inBlog = (post: ReadyPost, blog: PostMeta[]) => blog.some((p) => p.id === post.id || plain(p.title) === plain(post.title));

/** The posts that are not in the blog yet. */
export async function waitingPosts(blog: PostMeta[]) {
  const open = posts.filter((p) => !inBlog(p, blog));
  if (open.length === 0) return [];
  const added = await addedBefore();
  return open.filter((p) => !added.includes(p.id)).slice(0, AT_ONCE);
}

export async function addWaitingPosts() {
  const waiting = await waitingPosts(await allPosts());
  if (waiting.length === 0) return;

  await Promise.all(
    waiting.map(async (p) => {
      const photo = await readFile(path.join(process.cwd(), "content/ready-posts", path.basename(p.photo)));
      await saveFile(photoFile(`${p.id}.jpg`), photo, "image/jpeg");
      await saveFile(textFile(p.id), JSON.stringify(p.text), "application/json");
    }),
  );

  await changeList((blog) => {
    // The list on /write shows the newest first. Put these below the ready drafts that are still
    // waiting there, so that Dipika can publish from the top down.
    const older = blog.filter((b) => b.status === "draft" && posts.some((p) => p.id === b.id)).map((b) => Date.parse(b.updatedAt) - 1000);
    const start = Math.min(Date.now(), ...older);
    const drafts: PostMeta[] = [];
    for (const [i, p] of waiting.entries()) {
      if (inBlog(p, blog)) continue;
      drafts.push({
        id: p.id,
        slug: makeSlug(p.title, p.id, [...drafts, ...blog]),
        title: p.title,
        excerpt: makeExcerpt(p.text),
        photo: `${p.id}.jpg`,
        status: "draft",
        publishedAt: "",
        // One second apart, so the list on /write keeps their order.
        updatedAt: new Date(start - i * 1000).toISOString(),
      });
    }
    return [...drafts, ...blog];
  });
  await saveFile(ADDED, JSON.stringify([...new Set([...(await addedBefore()), ...waiting.map((p) => p.id)])]), "application/json");
}
