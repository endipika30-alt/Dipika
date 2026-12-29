import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PostPhoto } from "@/components/blog/PostPhoto";
import s from "@/components/blog/Blog.module.css";
import { Moving } from "@/components/sections/shared/Moving";
import base from "@/components/sections/shared/Section.module.css";
import { LaptopGraphArt } from "@/components/sections/shared/SectionArt";
import art from "@/components/sections/shared/SectionArt.module.css";
import { postDate, publishedPosts } from "@/lib/blog/posts";
import { shareImage } from "@/lib/seo";
import { site } from "@/lib/site";

type Props = { searchParams: Promise<{ page?: string }> };

const PER_PAGE = 13;

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const page = Number((await searchParams).page ?? 1);
  const later = Number.isInteger(page) && page > 1;
  const url = later ? `/blog?page=${page}` : "/blog";
  const title = later ? `Digital Marketing Blog, page ${page} | Dipika, Delhi` : "Digital Marketing Blog for Small Businesses | Dipika, Delhi";
  const description = "Simple tips on digital marketing, websites and WhatsApp for small businesses in Delhi, plus notes from Dipika's daily work.";
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { type: "website", locale: "en_IN", siteName: site.name, title, description, url, images: [shareImage] },
  };
}

export default async function BlogPage({ searchParams }: Props) {
  const page = Number((await searchParams).page ?? 1);
  const posts = await publishedPosts();
  const last = Math.max(1, Math.ceil(posts.length / PER_PAGE));
  if (!Number.isInteger(page) || page < 1 || page > last) notFound();
  const shown = posts.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  return (
    <>
      <div className={`${base.wrap} ${s.head} ${art.row}`}>
        <div>
          <h1 className={base.title}>Daily Blog</h1>
          <p className={base.lead}>
            Simple tips on digital marketing, websites and WhatsApp for small businesses, plus notes from my daily work.
            {posts.length === 0 && " The first post is coming soon."}
          </p>
        </div>
        <Moving><LaptopGraphArt /></Moving>
      </div>
      {shown.length > 0 && (
        <div className={`${base.wrap} ${s.list}`}>
          <ul>
            {shown.map((post, i) => {
              const newest = page === 1 && i === 0;
              return (
                <li key={post.id} className={newest ? s.newest : undefined}>
                  <Link className={s.card} href={`/blog/${post.slug}`}>
                    <PostPhoto
                      photo={post.photo}
                      first={newest}
                      sizes={newest ? "(min-width: 800px) 55vw, 90vw" : "(min-width: 1080px) 30vw, (min-width: 640px) 45vw, 90vw"}
                    />
                    <div>
                      <time className={s.date} dateTime={post.publishedAt}>{postDate(post.publishedAt)}</time>
                      <h2>{post.title}</h2>
                      <p>{post.excerpt}</p>
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
          {last > 1 && (
            <nav className={s.pages} aria-label="Blog pages">
              {page > 1 ? <Link href={page === 2 ? "/blog" : `/blog?page=${page - 1}`}>Newer posts</Link> : <span />}
              {page < last && <Link href={`/blog?page=${page + 1}`}>Older posts</Link>}
            </nav>
          )}
        </div>
      )}
    </>
  );
}
