"use client";

import { EditorContent, useEditor, useEditorState, type Editor as TextEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Link from "next/link";
import { useEffect, useRef, useState, useTransition } from "react";
import { savePost } from "@/app/write/actions";
import { safeLink } from "@/lib/blog/text";
import { MAX_TITLE, type PostMeta, type TextNode } from "@/lib/blog/types";
import { shrinkPhoto } from "./shrinkPhoto";
import blog from "./Blog.module.css";
import s from "./Write.module.css";

type Unsaved = { title: string; text: TextNode; basedOn: string };

const extensions = [
  StarterKit.configure({
    heading: { levels: [2] },
    code: false,
    codeBlock: false,
    strike: false,
    underline: false,
    horizontalRule: false,
    link: { openOnClick: false, defaultProtocol: "https" },
  }),
];

/** Writing page. Unsaved words are kept in this browser, so a closed tab or lost network loses nothing. */
export function Editor({ post: opened, text }: { post: PostMeta | null; text: TextNode | null }) {
  const [post, setPost] = useState(opened);
  const [title, setTitle] = useState(opened?.title ?? "");
  const [photo, setPhoto] = useState<{ blob: Blob; url: string } | null>(null);
  const [photoRemoved, setPhotoRemoved] = useState(false);
  const [message, setMessage] = useState<{ kind: "error" | "saved" | "live" | "restored"; text: string } | null>(null);
  const [busy, start] = useTransition();
  const photoInput = useRef<HTMLInputElement>(null);
  const titleNow = useRef(title);
  const key = `blog-unsaved-${post?.id ?? "new"}`;

  function keep(doc: TextNode) {
    try {
      localStorage.setItem(key, JSON.stringify({ title: titleNow.current, text: doc, basedOn: post?.updatedAt ?? "" }));
    } catch {}
  }

  const editor = useEditor({
    extensions,
    content: text ?? undefined,
    immediatelyRender: false,
    editorProps: {
      // Posts have one size of heading, so headings of any size copied from a document become that one.
      transformPastedHTML: (html) => html.replace(/<(\/?)h[1-6](?=[\s>])/gi, "<$1h2"),
      attributes: { class: `${blog.text} ${s.text}`, "aria-label": "Post text", role: "textbox", "aria-multiline": "true" },
    },
    onUpdate: ({ editor }) => keep(editor.getJSON() as TextNode),
  });

  // Bring back words that were typed but never saved. Once, when the page opens.
  const checked = useRef(false);
  useEffect(() => {
    if (!editor || checked.current) return;
    checked.current = true;
    try {
      const kept = JSON.parse(localStorage.getItem(key) ?? "null") as Unsaved | null;
      if (!kept || kept.basedOn !== (opened?.updatedAt ?? "")) return;
      titleNow.current = kept.title;
      setTitle(kept.title);
      editor.commands.setContent(kept.text, { emitUpdate: false });
      setMessage({ kind: "restored", text: "Your unsaved writing is back." });
    } catch {}
  }, [editor, key, opened]);

  async function choosePhoto(file?: File) {
    if (!file) return;
    try {
      const blob = await shrinkPhoto(file);
      if (photo) URL.revokeObjectURL(photo.url);
      setPhoto({ blob, url: URL.createObjectURL(blob) });
      setMessage(null);
    } catch {
      setMessage({ kind: "error", text: "This photo type does not open here. Please choose a JPG or PNG photo." });
    }
  }

  function save(publish: boolean) {
    if (!editor) return;
    setMessage(null);
    start(async () => {
      const form = new FormData();
      form.set("id", post?.id ?? "");
      form.set("title", title);
      form.set("text", JSON.stringify(editor.getJSON()));
      form.set("publish", publish ? "yes" : "no");
      if (photo) form.set("photo", photo.blob, "photo.jpg");
      else if (photoRemoved) form.set("removePhoto", "yes");
      try {
        const result = await savePost(form);
        if (!result.ok) return setMessage({ kind: "error", text: result.error });
        try {
          localStorage.removeItem(key);
        } catch {}
        setPost(result.post);
        setPhoto(null);
        setPhotoRemoved(false);
        // Reloading this page should open the saved post, not a blank one.
        window.history.replaceState(null, "", `/write/edit?id=${result.post.id}`);
        setMessage(publish ? { kind: "live", text: "Your post is live." } : { kind: "saved", text: "Draft saved. Only you can see it." });
      } catch {
        setMessage({ kind: "error", text: "No connection. Your text is still here, so please try again." });
      }
    });
  }

  const live = post?.status === "published";
  const shownPhoto = photo?.url ?? (post?.photo && !photoRemoved ? `/blog/photo/${post.photo}` : "");

  return (
    <div className={s.editor}>
      <h1 className={s.hidden}>{post ? "Edit post" : "New post"}</h1>

      <textarea
        className={s.titleBox}
        aria-label="Title"
        placeholder="Title"
        rows={1}
        maxLength={MAX_TITLE}
        value={title}
        onChange={(e) => {
          titleNow.current = e.target.value.replace(/\n/g, " ");
          setTitle(titleNow.current);
          if (editor) keep(editor.getJSON() as TextNode);
        }}
        onKeyDown={(e) => {
          if (e.key === "Enter" && !e.nativeEvent.isComposing) {
            e.preventDefault();
            editor?.commands.focus("start");
          }
        }}
      />

      <input
        ref={photoInput}
        type="file"
        accept="image/*"
        hidden
        onChange={(e) => {
          void choosePhoto(e.target.files?.[0]);
          e.target.value = "";
        }}
      />
      {shownPhoto ? (
        <div className={s.photo}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={shownPhoto} alt="Photo for this post" />
          <div>
            <button type="button" className={s.quiet} onClick={() => photoInput.current?.click()}>Change photo</button>
            <button
              type="button"
              className={s.quiet}
              onClick={() => {
                setPhoto(null);
                setPhotoRemoved(true);
              }}
            >
              Remove photo
            </button>
          </div>
        </div>
      ) : (
        <button type="button" className={s.addPhoto} onClick={() => photoInput.current?.click()}>Add a photo</button>
      )}

      {editor && <Toolbar editor={editor} />}
      <EditorContent editor={editor} />

      <div className={s.bar}>
        <p className={message?.kind === "error" ? s.error : undefined} role="status">
          {message?.text}{" "}
          {message?.kind === "live" && post && <Link href={`/blog/${post.slug}`} target="_blank">See your post</Link>}
        </p>
        <div>
          <button type="button" className={s.quiet} disabled={busy || !editor} onClick={() => save(false)}>
            {live ? "Move to drafts" : "Save draft"}
          </button>
          <button type="button" className={s.main_button} disabled={busy || !editor} onClick={() => save(true)}>
            {busy ? "Saving…" : live ? "Update post" : "Publish"}
          </button>
        </div>
      </div>
    </div>
  );
}

function Toolbar({ editor }: { editor: TextEditor }) {
  const [linking, setLinking] = useState(false);
  const [address, setAddress] = useState("");
  const [problem, setProblem] = useState("");
  const on = useEditorState({
    editor,
    selector: ({ editor }) => ({
      heading: editor.isActive("heading"),
      bold: editor.isActive("bold"),
      bullets: editor.isActive("bulletList"),
      numbers: editor.isActive("orderedList"),
      link: editor.isActive("link"),
      selected: !editor.state.selection.empty,
    }),
  });

  const tools: [string, boolean, () => void][] = [
    ["Heading", on.heading, () => editor.chain().focus().toggleHeading({ level: 2 }).run()],
    ["Bold", on.bold, () => editor.chain().focus().toggleBold().run()],
    ["Bullets", on.bullets, () => editor.chain().focus().toggleBulletList().run()],
    ["Numbers", on.numbers, () => editor.chain().focus().toggleOrderedList().run()],
    [
      "Link",
      on.link,
      () => {
        if (on.link) editor.chain().focus().extendMarkRange("link").unsetLink().run();
        else setLinking(!linking);
      },
    ],
  ];

  function addLink() {
    const typed = address.trim();
    const href = safeLink(/^[a-z]+:/i.test(typed) ? typed : `https://${typed}`);
    if (!typed || !href) return setProblem("Please paste a web address.");
    if (on.selected) editor.chain().focus().setLink({ href }).run();
    else
      editor.chain().focus().insertContent([{ type: "text", text: typed, marks: [{ type: "link", attrs: { href } }] }, { type: "text", text: " " }]).run();
    setLinking(false);
    setAddress("");
    setProblem("");
  }

  return (
    <div className={s.tools}>
      <div role="toolbar" aria-label="Text style">
        {tools.map(([label, active, run]) => (
          // Keeps the selected words selected while a button is pressed.
          <button key={label} type="button" aria-pressed={active} onMouseDown={(e) => e.preventDefault()} onClick={run}>{label}</button>
        ))}
      </div>
      {linking && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            addLink();
          }}
        >
          <input aria-label="Web address" placeholder="Paste a web address" value={address} onChange={(e) => setAddress(e.target.value)} autoFocus />
          <button>Add link</button>
          <span className={s.error} role="alert">{problem}</span>
        </form>
      )}
    </div>
  );
}
