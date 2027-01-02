import type { Metadata } from "next";
import { notFound } from "next/navigation";
import JsonLd from "@/new-site/components/JsonLd";
import ConsultBand from "@/new-site/components/ConsultBand";
import { articleHtml, formatDate, getPost, getPosts, imageSet, imageSize, inlineHtml, postJsonLd } from "@/new-site/lib/blog";

type Props = { params: Promise<{ slug: string }> };

// One page is built for every file in content/new-site/blog.
export function generateStaticParams() {
  return getPosts().map((post) => ({ slug: post.slug }));
}
// Only the posts in content/new-site/blog are built. Unknown slugs 404.
export const dynamicParams = false;
export const dynamic = "force-static";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getPost((await params).slug);
  if (!post) return {};
  return {
    title: { absolute: post.seoTitle },
    description: post.description,
    alternates: { canonical: `/new/blog/${post.slug}/` },
    openGraph: {
      title: post.seoTitle,
      description: post.description,
      url: `/new/blog/${post.slug}/`,
      type: "article",
      publishedTime: post.published,
      modifiedTime: post.updated,
      images: post.cover ? [post.cover] : undefined,
    },
  };
}

export default async function BlogPost({ params }: Props) {
  const post = getPost((await params).slug);
  if (!post) notFound();

  const cover = imageSet(post.cover);
  const coverSize = imageSize(post.cover);
  const meta = [post.category, post.readTime].filter(Boolean).join(" · ");
  // a post that was revised shows "Updated <date>", otherwise "Published <date>"
  const revised = Boolean(post.updated && post.updated !== post.published);
  const dateShown = revised ? post.updated : post.published;
  const dateLabel = revised ? "Updated" : "Published";

  return (
    <>
      {postJsonLd(post).map((data, i) => (
        <JsonLd data={data} key={i} />
      ))}
      <main id="top">
        <div className="wrap">
          <nav className="crumbs" aria-label="Breadcrumb">
            <a href="/new/home1/">Home</a>
            <span>/</span>
            <a href="/new/blog/">Blog</a>
            <span>/</span>
            {post.category}
          </nav>
          <header className="post-head">
            <span className="meta-line">
              {meta}
              {dateShown && (
                <>
                  {" "}
                  · {dateLabel} <time dateTime={dateShown}>{formatDate(dateShown)}</time>
                </>
              )}
            </span>
            <h1>{post.title}</h1>
            {post.answer && <p className="answer" dangerouslySetInnerHTML={{ __html: inlineHtml(post.answer) }} />}
            <span className="meta-line">By {post.author}</span>
          </header>
          {post.cover && (
            <figure className="cover">
              <img src={post.cover} srcSet={cover.srcSet} sizes="100vw" {...coverSize} alt={post.coverAlt} fetchPriority="high" />
            </figure>
          )}
          <div className="body">
            <aside></aside>
            {/* key points, the article, questions and related links, in that order (built in lib/blog.ts) */}
            <article className="prose" dangerouslySetInnerHTML={{ __html: articleHtml(post) }} />
          </div>
        </div>
        <ConsultBand />
      </main>
    </>
  );
}
