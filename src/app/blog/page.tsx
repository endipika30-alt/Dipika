import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PostPhoto } from "@/components/blog/PostPhoto";
import s from "@/components/blog/Blog.module.css";
import { More } from "@/components/sections/shared/More";
import base from "@/components/sections/shared/Section.module.css";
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
      <div className={`${base.wrap} ${s.head}`}>
        <h1 className={base.title}>Daily Blog</h1>
        <p className={base.lead}>
          Simple tips on digital marketing, websites and WhatsApp for small businesses, plus notes from my daily work.
          {posts.length === 0 && " The first post is coming soon."}
        </p>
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
      {page === 1 && (
        <More title="What you will find on this blog">
          <p>
            This blog is for business owners who want to understand digital marketing without difficult words. I write about SEO, Google Ads, social media, website designing, and WhatsApp for business, one small topic at a time.
          </p>
          <p>
            Some posts answer common questions. Why is my website not showing on Google? What should I post on Instagram this week? Does a small shop need a website? Other posts are notes from my daily work as a <Link href="/about">digital marketer in Delhi</Link>, including what I tried and what I learned from it.
          </p>
          <p>
            You can use these tips for your own business, even if you do the marketing yourself. If you would like help with something you read here, see my <Link href="/services">SEO, website, and WhatsApp services</Link> or <Link href="/contact">contact me</Link>. Your question may also become the topic of a new post.
          </p>
        </More>
      )}
    </>
  );
}
