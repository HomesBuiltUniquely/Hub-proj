import type { Metadata } from "next";
import JsonLd from "@/new-site/components/JsonLd";
import ConsultBand from "@/new-site/components/ConsultBand";
import { getPosts, imageSet, imageSize } from "@/new-site/lib/blog";
import { SITE_URL } from "@/new-site/lib/site";

export const metadata: Metadata = {
  title: { absolute: "Interior Design Blog: Ideas & Home Stories | HUB Interior" },
  description:
    "Kitchen layouts, material guides, wardrobe ideas, 2027 design trends and real Bengaluru home stories from the HUB Interior design team.",
  alternates: { canonical: "/new/blog/" },
  openGraph: { title: "Interior Design Blog: Ideas & Home Stories | HUB Interior", url: "/new/blog/", type: "website" },
};

// The blog list. Cards are built from the posts in content/new-site/blog, so a new post appears here by itself.
export default function BlogIndex() {
  const posts = getPosts();
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
            { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_URL}/new/blog/` },
          ],
        }}
      />
      <main id="top">
        <div className="wrap">
          <nav className="crumbs" aria-label="Breadcrumb">
            <a href="/new/home1/">Home</a>
            <span>/</span>Blog
          </nav>
          <section className="phero">
            <h1>
              Ideas for <em>your home</em>
            </h1>
            <div className="side">
              <p className="answer">
                Practical guides and real project stories from the HUB Interior design team in Bengaluru (Bangalore): kitchen layouts,
                wardrobe ideas, trends and homes we have built.
              </p>
            </div>
          </section>
          <div className="cards" style={{ paddingBottom: 40 }}>
            {posts.map((post) => {
              const { small } = imageSet(post.cover);
              const size = imageSize(small);
              return (
                <a className="card" href={`/new/blog/${post.slug}/`} key={post.slug}>
                  <div className="im">
                    <img src={small} sizes="(max-width:760px) 100vw, 33vw" {...size} alt={post.coverAlt} loading="lazy" decoding="async" />
                  </div>
                  <span className="eyebrow">{post.cardLabel}</span>
                  <h3>{post.title}</h3>
                  <p>{post.excerpt}</p>
                </a>
              );
            })}
          </div>
        </div>
        <ConsultBand />
      </main>
    </>
  );
}
