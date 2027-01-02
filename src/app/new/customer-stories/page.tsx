import type { Metadata } from "next";
import JsonLd from "@/new-site/components/JsonLd";

export const metadata: Metadata = {
  "title": {
    "absolute": "HUB Interior Reviews & Customer Stories | Bengaluru"
  },
  "description": "Real HUB Interior customers and their homes in Bengaluru: project stories, video reviews and Google reviews for each experience centre.",
  "alternates": {
    "canonical": "/new/customer-stories/"
  },
  "openGraph": {
    "title": "HUB Interior Reviews & Customer Stories | Bengaluru",
    "description": "Real HUB Interior customers and their homes in Bengaluru: project stories, video reviews and Google reviews for each experience centre.",
    "type": "website",
    "url": "/new/customer-stories/",
    "images": [
      "/assets/photos/rijul-family-project-cover-800.webp"
    ]
  }
};

export default function Page() {
  return (
    <>
      <JsonLd data={{"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": 1, "name": "Home", "item": "https://hubinterior.com/"}, {"@type": "ListItem", "position": 2, "name": "Customer stories", "item": "https://hubinterior.com/new/customer-stories/"}]}} />
      <main id="top">
  <section className="phero2" style={{minHeight: 'min(78vh,760px)'}}>
    <div className="ph-img"><img src="/assets/photos/rijul-family-project-cover-800.webp" srcSet="/assets/photos/rijul-family-project-cover-800.webp 800w" sizes="100vw" width={800} height={418} alt="Mr. and Mrs. Rijul Azizam with family at their home" fetchPriority="high" /></div><div className="ph-shade" />
    <div className="wrap ph-in"><nav className="crumbs light" aria-label="Breadcrumb"><a href="/new/home1/">Home</a><span>/</span>Customer stories</nav>
      <h1>Customer <em>stories</em></h1>
      <div className="ctas"><a className="btn btn-red" href="/new/experience-centres/#book">Get a free quote <i /></a></div></div>
  </section>
  <div className="wrap" style={{paddingTop: 32}}>
    <div className="body"><aside /><div className="prose"><p className="answer-lead">Real HUB Interior homes and the families who live in them, from apartments in Bengaluru (Bangalore) to villas at Royal Tulip. Read their stories and see Google reviews for each of our experience centres.</p><ul className="factstrip"><li><b>34 days*</b><span>Delivery</span></li><li><b>15 years</b><span>Warranty</span></li><li><b>Zero-cost</b><span>EMI</span></li><li><b>3</b><span>Experience centres</span></li></ul></div></div>
    <div className="cards"><a className="card" href="/new/blog/akhil-bhoo-aabharana-home-interior-bengaluru/"><div className="im"><img src="/assets/photos/akhil-home-project-cover-800.webp" srcSet="/assets/photos/akhil-home-project-cover-800.webp 800w" sizes="(max-width:760px) 100vw, 33vw" width={800} height={418} alt="Mr. Akhil, HUB Interior homeowner, at his home Bhoo Aabharana" loading="lazy" decoding="async" /></div><span className="eyebrow">Project story</span><h3>Mr. Akhil's Bhoo Aabharana</h3></a><a className="card" href="/new/blog/rijul-azizam-home-interior-bengaluru/"><div className="im"><img src="/assets/photos/rijul-family-project-cover-800.webp" srcSet="/assets/photos/rijul-family-project-cover-800.webp 800w" sizes="(max-width:760px) 100vw, 33vw" width={800} height={418} alt="Mr. and Mrs. Rijul Azizam with family at their home" loading="lazy" decoding="async" /></div><span className="eyebrow">Project story</span><h3>The Rijul Azizam home</h3></a><a className="card" href="/new/projects/"><div className="im"><img src="/assets/photos/allen-ann-residence-project-cover-800.webp" srcSet="/assets/photos/allen-ann-residence-project-cover-800.webp 800w" sizes="(max-width:760px) 100vw, 33vw" width={800} height={429} alt="Mr. Allen and Mrs. Ann at their Serenity Heights apartment" loading="lazy" decoding="async" /></div><span className="eyebrow">Project story</span><h3>Allen &amp; Ann, Serenity Heights</h3></a><a className="card" href="/new/projects/"><div className="im"><img src="/assets/photos/george-family-project-cover-800.webp" srcSet="/assets/photos/george-family-project-cover-800.webp 800w" sizes="(max-width:760px) 100vw, 33vw" width={800} height={418} alt="Mr. and Mrs. George at their Royal Tulip home" loading="lazy" decoding="async" /></div><span className="eyebrow">Project story</span><h3>The Georges, Royal Tulip villa</h3></a></div><div className="body"><aside /><article className="prose"><h2>Read our Google reviews</h2><ul><li><a href="https://www.google.com/maps/search/?api=1&query=HUB+Interior+HBR+Layout+Bengaluru" rel="noopener">HBR Layout reviews on Google</a></li><li><a href="https://www.google.com/maps/search/?api=1&query=HUB+Interior+JP+Nagar+Bengaluru" rel="noopener">JP Nagar reviews on Google</a></li><li><a href="https://www.google.com/maps/search/?api=1&query=HUB+Interior+Sarjapur+Road+Bengaluru" rel="noopener">Sarjapur Road reviews on Google</a></li></ul></article></div>
  </div><section className="wrap"><div className="band"><div><h2>Plan your home with a <em>HUB designer</em></h2></div><div style={{display: 'grid', gap: 18}}><p>Free consultation. See your rooms in 3D and get a clear quote before work starts.</p><div className="ctas"><a className="btn btn-red" href="/new/experience-centres/#book">Book a consultation <i /></a></div></div></div></section>
</main>
    </>
  );
}
