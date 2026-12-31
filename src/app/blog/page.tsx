import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PostPhoto } from "@/components/blog/PostPhoto";
import s from "@/components/blog/Blog.module.css";
import { Opening } from "@/components/layout/Art";
import { Cards, Invite } from "@/components/sections/shared/Blocks";
import { More } from "@/components/sections/shared/More";
import base from "@/components/sections/shared/Section.module.css";
import { postDate, publishedPosts } from "@/lib/blog/posts";
import { pageData, shareImage, StructuredData } from "@/lib/seo";
import { site } from "@/lib/site";

type Props = { searchParams: Promise<{ page?: string }> };

const PER_PAGE = 13;

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const page = Number((await searchParams).page ?? 1);
  const later = Number.isInteger(page) && page > 1;
  const url = later ? `/blog?page=${page}` : "/blog";
  const title = later ? `Daily Blog: News, Trends and Answers, page ${page} | Dipika` : "Daily Blog: News, Trends and Simple Answers | Dipika";
  const description = "Daily updates in simple words. Read about news, social media, festivals, technology and online business on Dipika's blog.";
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
      <StructuredData data={pageData("/blog", "Blog")} />
      <div className={`${base.wrap} ${s.head}`}>
        <Opening
          art="lens"
          chips={[["chat", "WhatsApp"], ["search", "Google"], ["calendar", "Festivals"], ["shop", "Business Tips"]]}
        >
          <h1 className={base.title}>Daily Blog</h1>
          <p className={base.lead}>
            Daily updates on news, social media and more, in simple words.
            {posts.length === 0 && " The first post is coming soon."}
          </p>
        </Opening>
      </div>
      {shown.length > 0 && (
        <div className={`${base.wrap} ${s.list}`}>
          <ul>
            {shown.map((post, i) => {
              const newest = page === 1 && i === 0;
              return (
                <li key={post.id} data-reveal className={newest ? s.newest : undefined}>
                  <Link data-pointer data-card="flat" className={s.card} href={`/blog/${post.slug}`}>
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
              {page > 1 ? <Link href={page === 2 ? "/blog" : `/blog?page=${page - 1}`}>Newer Posts</Link> : <span />}
              {page < last && <Link href={`/blog?page=${page + 1}`}>Older Posts</Link>}
            </nav>
          )}
        </div>
      )}
      {page === 1 && (
        <Cards
          label="Topics"
          title="Something Useful for Everyone"
          lead="Business tips and everyday updates, all in short posts that are easy to read."
          items={[
            ["chat", "WhatsApp and Instagram", "New features, rules, and tips that you can use on your own phone."],
            ["search", "Google and Websites", "What changes on Google mean for your website, without technical words."],
            ["calendar", "Festivals and Dates", "Holidays, events, and important dates to plan ahead."],
            ["shop", "Small Business Tips", "Simple marketing ideas that a local shop or a new brand can try."],
          ]}
        />
      )}
      {page === 1 && (
        <More title="What You Will Find on This Blog">
          <p>
            Welcome to my blog! Here I share daily updates in simple words. You can read about news, social media, festivals, technology, online business, and other useful things.
          </p>
          <p>
            Every post is short and easy to understand. If something new happens on WhatsApp, Instagram, or Google, I tell you what changed and what it means for you. For news, I also add the link where I read it.
          </p>
          <p>
            I&rsquo;m Dipika, a <Link href="/about">Digital Marketer in Delhi</Link>. I also help businesses grow online. You can visit my <Link href="/">home page</Link>, see my <Link href="/services">SEO, Website, and WhatsApp API Services</Link>, read <Link href="/why-me">why you should work with me</Link>, or see <Link href="/process">how I work, step by step</Link>.
          </p>
          <p>
            Is there a topic you would like to read about? <Link href="/contact">Send me a message</Link>. I may write about it in my next post.
          </p>
        </More>
      )}
      <Invite art="chat"
        title="Want Me to Write About Your Question?"
        text="Send me the topic or question on WhatsApp. If it can help others too, I may answer it in a new post."
        about="Hi Dipika, I read your blog and have a question: "
      />
    </>
  );
}
