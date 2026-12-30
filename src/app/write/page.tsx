import Link from "next/link";
import { connection } from "next/server";
import { LoginForm } from "@/components/blog/LoginForm";
import { PostRow } from "@/components/blog/PostRow";
import { ReadyPosts } from "@/components/blog/ReadyPosts";
import { storageReady } from "@/lib/blog/files";
import { allPosts, postDate } from "@/lib/blog/posts";
import { waitingPosts } from "@/lib/blog/ready";
import { isLoggedIn, MIN_PASSWORD, passwordReady } from "@/lib/blog/session";
import s from "@/components/blog/Write.module.css";

export default async function WritePage() {
  // Read the settings on every visit, not once while the site is being built.
  await connection();
  if (!passwordReady())
    return (
      <>
        <h1 className={s.title}>One step left</h1>
        <p>Set your blog password in Vercel first. Name it BLOG_PASSWORD and use at least {MIN_PASSWORD} letters or numbers.</p>
      </>
    );
  if (!(await isLoggedIn())) return <LoginForm />;
  if (!storageReady())
    return (
      <>
        <h1 className={s.title}>One step left</h1>
        <p>Your password works. Now connect a private Blob store to this project in Vercel, so your posts have a place to be saved.</p>
      </>
    );

  const posts = (await allPosts()).sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
  const waiting = await waitingPosts(posts);
  return (
    <>
      <div className={s.head}>
        <h1 className={s.title}>Your posts</h1>
        <Link className={s.main_button} href="/write/edit">Write a new post</Link>
      </div>
      {waiting.length > 0 && <ReadyPosts titles={waiting.map((p) => p.title)} />}
      {posts.length === 0 ? (
        <p>You have no posts yet. Press &ldquo;Write a new post&rdquo; to start your first one.</p>
      ) : (
        <ul className={s.rows}>
          {posts.map((p) => (
            <PostRow key={p.id} post={p} date={postDate(p.publishedAt || p.updatedAt)} />
          ))}
        </ul>
      )}
    </>
  );
}
