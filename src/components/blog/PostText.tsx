import { Fragment, type ReactNode } from "react";
import { safeLink } from "@/lib/blog/text";
import type { TextNode } from "@/lib/blog/types";

/** Draws saved text. Only the kinds listed here are shown, so nothing unsafe can get through. */
export function PostText({ node }: { node: TextNode }): ReactNode {
  const inside = node.content?.map((child, i) => <PostText key={i} node={child} />);
  switch (node.type) {
    case "text":
      return (node.marks ?? []).reduce<ReactNode>((words, mark) => {
        if (mark.type === "bold") return <strong>{words}</strong>;
        if (mark.type === "italic") return <em>{words}</em>;
        if (mark.type === "link") {
          const href = safeLink(mark.attrs?.href);
          return href ? <a href={href} rel="noopener">{words}</a> : words;
        }
        return words;
      }, node.text);
    case "paragraph":
      return inside ? <p>{inside}</p> : null;
    case "heading":
      return <h2>{inside}</h2>;
    case "bulletList":
      return <ul>{inside}</ul>;
    case "orderedList":
      return <ol start={Number(node.attrs?.start) || 1}>{inside}</ol>;
    case "listItem":
      return <li>{inside}</li>;
    case "blockquote":
      return <blockquote>{inside}</blockquote>;
    case "hardBreak":
      return <br />;
    default:
      return <Fragment>{inside}</Fragment>;
  }
}
