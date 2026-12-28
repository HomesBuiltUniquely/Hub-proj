import type { Metadata } from "next";
import JsonLd from "@/new-site/components/JsonLd";

export const metadata: Metadata = {
  "title": {
    "absolute": "About HUB Interior | Bengaluru Interior Designers"
  },
  "description": "HUB Interior, founded 2019 as Homes Under Budget: 5,000+ homes, 60+ designers, 34-day delivery*, 15-year warranty. Our story, mission and team.",
  "alternates": {
    "canonical": "/new/about/"
  },
  "openGraph": {
    "title": "About HUB Interior | Bengaluru Interior Designers",
    "description": "HUB Interior, founded 2019 as Homes Under Budget: 5,000+ homes, 60+ designers, 34-day delivery*, 15-year warranty. Our story, mission and team.",
    "type": "website",
    "url": "/new/about/",
    "images": [
      "/assets/photos/hub-interior-team-800.webp"
    ]
  }
};

export default function Page() {
  return (
    <>
      <JsonLd data={{"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": 1, "name": "Home", "item": "https://hubinterior.com/"}, {"@type": "ListItem", "position": 2, "name": "About", "item": "https://hubinterior.com/about/"}]}} />
      <main id="top">
  <section className="phero2" style={{minHeight: 'min(78vh,760px)'}}>
    <div className="ph-img"><video data-autoplay data-src="/assets/v/hub-uniquely-built-film.mp4" data-poster="/assets/v/hub-uniquely-built-poster.jpg" muted loop playsInline preload="none" aria-label="HUB Interior brand film: Homes uniquely built" /></div><div className="ph-shade" />
    <div className="wrap ph-in"><nav className="crumbs light" aria-label="Breadcrumb"><a href="/new/home1/">Home</a><span>/</span>About</nav>
      <h1>About <em>HUB Interior</em></h1>
      <div className="ctas"><a className="btn btn-red" href="/new/projects/">See our homes <i /></a><a className="btn" href="/new/experience-centres/">Visit us</a></div></div>
  </section>
  <div className="wrap" style={{paddingTop: 72}}>
    <div className="body"><aside /><div className="prose"><p className="answer-lead">HUB Interior is a Bengaluru (Bangalore) interior design company that has designed more than 5,000 homes since 2019. We design <strong>in 3D</strong>, build in our own factory and deliver in <strong>34 days*</strong> with a <strong>15-year warranty</strong> and <strong>zero-cost EMI</strong>, from experience centres in <strong>HBR Layout, JP Nagar and Sarjapur Road</strong>.</p></div></div>
    <div className="facts" role="list">
      <div role="listitem"><b>34</b><span>Day delivery*</span></div>
      <div role="listitem"><b>15<sup>yrs</sup></b><span>Warranty</span></div>
      <div role="listitem"><b>0<sup>₹</sup></b><span>Zero-cost EMI</span></div>
      <div role="listitem"><b>3</b><span>Experience centres in Bengaluru</span></div>
    </div><div className="body"><aside /><article className="prose"><h2>Who we are</h2><p><strong>HUB Interior is a full-home interior design company in Bengaluru, founded in 2019 as Homes Under Budget.</strong> We design and build tailor-made interiors, from modular kitchens to luxury villas, around how each family lives.</p>
        <p>Every home is planned in 3D, made in our own factory and installed by our own team. We deliver in 34 days*, give a 15-year warranty and offer zero-cost EMI. HUB has designed more than 5,000 homes with a team of 60+ designers.</p>
        <h2>Our journey</h2><table><tbody><tr><th>Year</th><th>Milestone</th></tr><tr><td><strong>2019</strong></td><td><strong>First experience centre.</strong> Our story began with our first experience centre in Banaswadi.</td></tr><tr><td><strong>2020</strong></td><td><strong>Insta Home.</strong> Introduced Insta Home, making interiors quicker and more accessible.</td></tr><tr><td><strong>2021</strong></td><td><strong>HUB Store.</strong> Launched the HUB Store: curated products and solutions under one roof.</td></tr><tr><td><strong>2022</strong></td><td><strong>Sarjapur.</strong> Opened our second experience centre, on Sarjapur Road.</td></tr><tr><td><strong>2023</strong></td><td><strong>Hubster ERP &amp; HUB for Business.</strong> Launched our in-house ERP, Hubster, and HUB for Business for B2B clients.</td></tr><tr><td><strong>2024</strong></td><td><strong>34-day Fast Track.</strong> Introduced 34-day Fast Track Interiors and moved to a larger experience centre in HBR Layout.</td></tr><tr><td><strong>2025</strong></td><td><strong>HUB Interior.</strong> Rebranded from Homes Under Budget to HUB Interior and opened our JP Nagar experience centre.</td></tr></tbody></table>
        <h2>Mission</h2><p>To make interiors stress-free, on time and truly personal, by combining creativity, precision and customer-first service at every step.</p>
        <h2>Vision</h2><p>To be the most trusted interior designer in Bengaluru and beyond, creating "Homes Uniquely Built" for every customer, with end-to-end solutions from interiors and furnishings to appliances and decor.</p>
        <h2>Our values</h2><ul><li><strong>Integrity:</strong> honesty, transparency and respect in everything we do.</li><li><strong>Customer first:</strong> every decision starts with the comfort and happiness of our customers.</li><li><strong>Innovation:</strong> smart solutions, modern techniques and premium materials.</li><li><strong>Excellence:</strong> homes that are timeless, functional and precise.</li><li><strong>Teamwork:</strong> our Hubsters collaborate to deliver beyond expectations.</li><li><strong>Uniquely built:</strong> homes connected to each family's lifestyle, culture and dreams.</li></ul>
        <h2>The HUB brand family</h2><p>HUB Interior sits within a family of focused brands, including Homes Under Budget, Hubsolute, Affices (commercial interiors) and Home &amp; Merry.</p>
        <h2>Core team</h2></article></div><div className="cards"><div className="card"><div className="im"><img src="/assets/photos/hub-interior-event-speaker-1600.webp" srcSet="/assets/photos/hub-interior-event-speaker-800.webp 800w, /assets/photos/hub-interior-event-speaker-1600.webp 1600w" sizes="(max-width:760px) 100vw, 33vw" width={1600} height={1067} alt="HUB Interior team member speaking at an event" loading="lazy" decoding="async" /></div><span className="eyebrow">Founder</span><h3>Ranjith P Raj</h3></div><div className="card"><div className="im"><img src="/assets/photos/hub-interior-event-host-1600.webp" srcSet="/assets/photos/hub-interior-event-host-800.webp 800w, /assets/photos/hub-interior-event-host-1600.webp 1600w" sizes="(max-width:760px) 100vw, 33vw" width={1600} height={1067} alt="HUB Interior team member hosting an event" loading="lazy" decoding="async" /></div><span className="eyebrow">Co-Founder</span><h3>Susmita</h3></div><div className="card"><div className="im"><img src="/assets/photos/hub-interior-designer-1600.webp" srcSet="/assets/photos/hub-interior-designer-800.webp 800w, /assets/photos/hub-interior-designer-1600.webp 1600w" sizes="(max-width:760px) 100vw, 33vw" width={1600} height={1030} alt="HUB Interior designer at the studio" loading="lazy" decoding="async" /></div><span className="eyebrow">Associate Director</span><h3>Ebez Alex</h3></div></div>
  </div><section className="wrap"><div className="band"><div><h2>Come and see a HUB home in <em>person</em></h2></div><div style={{display: 'grid', gap: 18}}><p>Walk through full-size kitchens, bedrooms and wardrobes at our experience centres in HBR Layout, JP Nagar and Sarjapur Road.</p><div className="ctas"><a className="btn btn-red" href="/new/experience-centres/#book">Book a consultation <i /></a></div></div></div></section>
</main>
    </>
  );
}
