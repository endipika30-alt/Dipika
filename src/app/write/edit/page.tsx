import { notFound, redirect } from "next/navigation";
import { connection } from "next/server";
import { Editor } from "@/components/blog/Editor";
import { storageReady } from "@/lib/blog/files";
import { allPosts, readText } from "@/lib/blog/posts";
import { isLoggedIn } from "@/lib/blog/session";

export default async function EditPage({ searchParams }: { searchParams: Promise<{ id?: string }> }) {
  await connection();
  if (!(await isLoggedIn()) || !storageReady()) redirect("/write");
  const { id } = await searchParams;
  if (!id) return <Editor post={null} text={null} />;
  const post = (await allPosts()).find((p) => p.id === id);
  if (!post) notFound();
  return <Editor post={post} text={await readText(post.id)} />;
}
