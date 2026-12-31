import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { PostPhoto } from "@/components/blog/PostPhoto";
import { PostText } from "@/components/blog/PostText";
import s from "@/components/blog/Blog.module.css";
import { Invite } from "@/components/sections/shared/Blocks";
import base from "@/components/sections/shared/Section.module.css";
import { postDate, publishedPost, publishedPosts } from "@/lib/blog/posts";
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
    // Google cuts titles after about 60 letters, so a long one leaves out the name.
    title: post.title.length > 50 ? post.title : `${post.title} | ${site.name}`,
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

  // The posts closest to this one in the list, so older posts get links too.
  const posts = await publishedPosts();
  const at = posts.findIndex((p) => p.id === post.id);
  const others = [...posts.slice(at + 1), ...posts.slice(0, at)].slice(0, 3);

  return (
    <>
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
      <aside className={s.author} aria-label="About the writer">
        {site.photo && <Image className="no-save" draggable={false} src={site.photo} alt="" width={176} height={176} sizes="88px" />}
        <div>
          <p>Written by</p>
          <p><strong>{site.name}</strong></p>
          <p>Digital Marketer in Delhi with {site.years} years of experience. <Link href="/about">Read more about me</Link> or see my <Link href="/services">services</Link>.</p>
        </div>
      </aside>
    </article>
    {others.length > 0 && (
      <section className={`${base.wrap} ${s.list} ${s.others}`} aria-labelledby="others-title">
        <h2 id="others-title">Read Next</h2>
        <ul>
          {others.map((other) => (
            <li key={other.id} data-reveal>
              <Link data-pointer data-card="flat" className={s.card} href={`/blog/${other.slug}`}>
                <PostPhoto photo={other.photo} sizes="(min-width: 1080px) 30vw, (min-width: 640px) 45vw, 90vw" />
                <div>
                  <time className={s.date} dateTime={other.publishedAt}>{postDate(other.publishedAt)}</time>
                  <h3>{other.title}</h3>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    )}
    <Invite art="mail" title="Need Help with Your Own Marketing?" text="I help businesses with Digital Marketing, websites, and WhatsApp. Tell me what you want to improve." />
    </>
  );
}
