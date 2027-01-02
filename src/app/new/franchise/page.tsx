import type { Metadata } from "next";
import JsonLd from "@/new-site/components/JsonLd";

export const metadata: Metadata = {
  "title": {
    "absolute": "Interior Design Franchise in India | HUB Interior"
  },
  "description": "Own a HUB Interior franchise: FOFO and FOCO models, a proven 34-day home interior service and a family of brands behind you. Enquire today.",
  "alternates": {
    "canonical": "/new/franchise/"
  },
  "openGraph": {
    "title": "Interior Design Franchise in India | HUB Interior",
    "description": "Own a HUB Interior franchise: FOFO and FOCO models, a proven 34-day home interior service and a family of brands behind you. Enquire today.",
    "type": "website",
    "url": "/new/franchise/",
    "images": [
      "/assets/photos/hub-interior-office-bengaluru-1600.webp"
    ]
  }
};

export default function Page() {
  return (
    <>
      <JsonLd data={{"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": 1, "name": "Home", "item": "https://hubinterior.com/"}, {"@type": "ListItem", "position": 2, "name": "Franchise", "item": "https://hubinterior.com/new/franchise/"}]}} />
      <main id="top">
  <section className="phero2" style={{minHeight: 'min(78vh,760px)'}}>
    <div className="ph-img"><img src="/assets/photos/hub-interior-office-bengaluru-1600.webp" srcSet="/assets/photos/hub-interior-office-bengaluru-800.webp 800w, /assets/photos/hub-interior-office-bengaluru-1600.webp 1600w, /assets/photos/hub-interior-office-bengaluru-2400.webp 2400w" sizes="100vw" width={2400} height={1500} alt="HUB Interior design studio office in Bengaluru" fetchPriority="high" /></div><div className="ph-shade" />
    <div className="wrap ph-in"><nav className="crumbs light" aria-label="Breadcrumb"><a href="/new/home1/">Home</a><span>/</span>Franchise</nav>
      <h1>Become a HUB <em>franchise partner</em></h1>
      <div className="ctas"><a className="btn btn-red" href="#franchise-form">Enquire about a franchise <i /></a></div></div>
  </section>
  <div className="wrap" style={{paddingTop: 32}}>
    <div className="body"><aside /><div className="prose"><p className="answer-lead">HUB Interior offers two franchise models, FOFO (franchise owned and operated) and FOCO (franchise owned, company operated), backed by our <strong>34-day</strong> Fast Track Interior service and our family of brands.</p></div></div>
    <div className="body"><aside /><article className="prose"><h2>Why partner with HUB?</h2><p><strong>HUB Interior offers a proven interior business model, a family of brands and our 34-day Fast Track Interior service.</strong></p>
        <ul><li>A brand customers already trust in Bengaluru (Bangalore)</li><li>Products for every budget: Homes Under Budget, Hubsolute, Affices (commercial) and Home &amp; Merry</li><li>Our in-house ERP, Hubster, design support and training</li></ul>
        <h2>Franchise models</h2><table><tbody><tr><th>Model</th><th>Who runs it</th><th>Best for</th></tr><tr><td>FOFO</td><td>Franchise owned, franchise operated</td><td>Tier 2 cities</td></tr><tr><td>FOCO</td><td>Franchise owned, company operated</td><td>Metro and Tier 1 cities</td></tr></tbody></table>
        <p>Investment, area and return details are shared by our franchise team on request.</p></article></div><section className="req" id="franchise-form" style={{marginTop: 56, borderRadius: 'var(--r)', overflow: 'hidden'}}><div className="side"><img src="/assets/photos/hub-interior-office-bengaluru-1600.webp" srcSet="/assets/photos/hub-interior-office-bengaluru-800.webp 800w, /assets/photos/hub-interior-office-bengaluru-1600.webp 1600w, /assets/photos/hub-interior-office-bengaluru-2400.webp 2400w" sizes="50vw" width={2400} height={1500} alt="HUB Interior design studio office in Bengaluru" loading="lazy" decoding="async" /><div className="t"><span className="price">HUB franchise</span><h2 className="display">Join our <em>network</em></h2><p>Share your details and our franchise team will call you.</p></div></div>
      <form id="form" name="franchise" method="post" action="/new/home1/" data-lead noValidate><input type="hidden" name="form-name" defaultValue="franchise" /><input type="hidden" name="source" defaultValue="page form" /><input type="hidden" name="page" defaultValue="" /><p className="hp-field"><label>Leave this empty <input name="bot-field" tabIndex={-1} autoComplete="off" /></label></p><div id="formBody" className="form-body" style={{display: 'grid', gap: 30}}><div className="fields">
            <div className="f line"><label htmlFor="frN">Name</label><input id="frN" name="name" maxLength={80} required autoComplete="name" /></div>
            <div className="f line"><label htmlFor="frE">Email</label><input id="frE" name="email" maxLength={120} required type="email" autoComplete="email" /></div>
            <div className="f line"><label htmlFor="frP">Phone</label><input id="frP" name="phone" type="tel" maxLength={14} required inputMode="tel" autoComplete="tel" /></div>
            <div className="f line"><label htmlFor="frM">Model</label><select id="frM" name="model" required><option value="">Choose</option><option>FOFO – Franchise Owned, Franchise Operated</option><option>FOCO – Franchise Owned, Company Operated</option></select></div>
            <div className="f line"><label htmlFor="frS">State</label><input id="frS" name="state" maxLength={60} required /></div>
            <div className="f line"><label htmlFor="frC">City / town</label><input id="frC" name="city" maxLength={60} required /></div>
          </div><p className="form-status" role="status" /><div className="form-foot"><button className="btn btn-gold" type="submit">Submit <i /></button></div></div>
        <div id="thanks" className="form-thanks" hidden style={{display: 'grid', gap: 14}}><h3 className="display" style={{margin: 0}}>Thank <em style={{color: 'var(--gold-l)'}}>you</em></h3><p className="lead" style={{color: 'rgba(243,236,226,.72)'}}>Our franchise team will contact you.</p></div></form></section>
  </div>
</main>
    </>
  );
}
