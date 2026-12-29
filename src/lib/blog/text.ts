import type { PostMeta, TextNode } from "./types";

const BLOCKS = new Set(["paragraph", "heading", "bulletList", "orderedList", "listItem", "blockquote", "horizontalRule"]);

export function safeLink(href: unknown) {
  return typeof href === "string" && /^(https?:\/\/|mailto:|tel:)/i.test(href) ? href : "";
}

/** The plain words of a post. */
export function plainText(node: TextNode): string {
  if (node.type === "text") return node.text ?? "";
  if (node.type === "hardBreak") return " ";
  const inside = (node.content ?? []).map(plainText).join("");
  return BLOCKS.has(node.type) ? `${inside} ` : inside;
}

export function makeExcerpt(doc: TextNode, max = 170) {
  // Headings make poor summaries, so use the paragraphs when there are any.
  const paragraphs = (doc.content ?? []).filter((n) => n.type !== "heading");
  const words = (plainText({ type: "doc", content: paragraphs }) || plainText(doc)).replace(/\s+/g, " ").trim();
  if (words.length <= max) return words;
  const cut = words.slice(0, max);
  return `${cut.slice(0, cut.lastIndexOf(" ") > 80 ? cut.lastIndexOf(" ") : max).replace(/[\s,.;:]+$/, "")}…`;
}

/** The post's web address, from its title. Works for Hindi titles too. */
export function makeSlug(title: string, id: string, posts: PostMeta[]) {
  const base =
    title
      .normalize("NFC")
      .toLowerCase()
      .replace(/['’]/g, "")
      .replace(/[^\p{L}\p{M}\p{N}]+/gu, "-")
      .replace(/^-|-$/g, "")
      .slice(0, 70)
      .replace(/-$/, "") || "post";
  const taken = new Set(posts.filter((p) => p.id !== id).map((p) => p.slug));
  // "photo" is used by the photos' own address.
  if (base === "photo") taken.add(base);
  let slug = base;
  for (let n = 2; taken.has(slug); n++) slug = `${base}-${n}`;
  return slug;
}
