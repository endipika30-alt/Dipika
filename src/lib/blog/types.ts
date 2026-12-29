/** What the blog list needs to know about a post. */
export type PostMeta = {
  id: string;
  slug: string;
  title: string;
  /** First lines of the text, for the list, Google and link previews. */
  excerpt: string;
  /** File name of the photo, or "" when there is none. */
  photo: string;
  status: "draft" | "published";
  /** When it was first published. "" for a draft that never was. */
  publishedAt: string;
  updatedAt: string;
};

/** Text as the editor saves it. */
export type TextNode = {
  type: string;
  text?: string;
  attrs?: Record<string, unknown>;
  marks?: { type: string; attrs?: Record<string, unknown> }[];
  content?: TextNode[];
};

export const MAX_TITLE = 160;
