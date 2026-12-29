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
  const title = later ? `Daily Blog: News, Trends and Answers, page ${page} | Dipika` : "Daily Blog: News, Trends and Simple Answers | Dipika";
  const description = "Clear, simple posts on trending topics, news, social media and everyday questions, written by Dipika in Delhi.";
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
          Trending topics, news and everyday questions, explained in simple words.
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
            This blog is for anyone who searches for something and wants a clear answer. I write about topics people are talking about now: news, social media updates, festivals and events, technology, online business, and useful everyday information.
          </p>
          <p>
            Each post takes one question and answers it in simple words. What has changed on Instagram? What is the new WhatsApp rule? When are the long weekends this year? When a post is about news, I share where the information comes from, so you can check it yourself.
          </p>
          <p>
            I&rsquo;m Dipika, a <Link href="/about">digital marketer in Delhi</Link>, so you will also find posts about growing a business online. If you need help with your own business, start with my <Link href="/">digital marketing website</Link>, or go straight to my <Link href="/services">SEO, website, and WhatsApp services</Link>. You can also read <Link href="/why-me">why businesses work with me</Link> and <Link href="/process">how I work, step by step</Link>.
          </p>
          <p>
            Is there a topic you want me to write about? <Link href="/contact">Send me your question</Link>, and it may become the next post.
          </p>
        </More>
      )}
    </>
  );
}
