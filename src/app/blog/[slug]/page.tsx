import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { PostPhoto } from "@/components/blog/PostPhoto";
import { PostText } from "@/components/blog/PostText";
import s from "@/components/blog/Blog.module.css";
import base from "@/components/sections/shared/Section.module.css";
import { postDate, publishedPost } from "@/lib/blog/posts";
import { postData, shareImage, StructuredData } from "@/lib/seo";
import { site } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

async function find(params: Props["params"]) {
  await connection();
  let { slug } = await params;
  try {
    slug = decodeURIComponent(slug).normalize("NFC");
  } catch {
    notFound();
  }
  return (await publishedPost(slug)) ?? notFound();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { post } = await find(params);
  const url = `/blog/${encodeURIComponent(post.slug)}`;
  return {
    title: `${post.title} | ${site.name}`,
    description: post.excerpt,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      locale: "en_IN",
      siteName: site.name,
      title: post.title,
      description: post.excerpt,
      url,
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt,
      images: post.photo ? [`/blog/photo/${post.photo}`] : [shareImage],
    },
  };
}

export default async function PostPage({ params }: Props) {
  const { post, text } = await find(params);
  const link = `${site.url}/blog/${encodeURIComponent(post.slug)}`;

  return (
    <article className={`${base.wrap} ${s.article}`}>
      <StructuredData data={postData(post, link)} />
      <Link className={s.back} href="/blog">All Posts</Link>
      <h1 className={base.title}>{post.title}</h1>
      <time className={s.date} dateTime={post.publishedAt}>{postDate(post.publishedAt)}</time>
      {post.photo && <PostPhoto photo={post.photo} alt={post.title} sizes="(min-width: 800px) 46rem, 90vw" first whole />}
      <div className={s.text}><PostText node={text} /></div>
      <div className={s.end}>
        <a className={`${base.button} ${s.share}`} href={`https://wa.me/?text=${encodeURIComponent(`${post.title}\n${link}`)}`}>
          Share on WhatsApp
        </a>
        <Link className={s.back} href="/contact">Let&rsquo;s Connect</Link>
      </div>
    </article>
  );
}
