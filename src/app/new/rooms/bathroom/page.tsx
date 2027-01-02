import type { Metadata } from "next";
import JsonLd from "@/new-site/components/JsonLd";

export const metadata: Metadata = {
  "title": {
    "absolute": "Bathroom Vanity & Storage Design in Bengaluru | HUB Interior"
  },
  "description": "Bathroom vanities, wash-basin units, mirror cabinets and storage designed by HUB Interior for Bengaluru homes, with moisture-resistant materials.",
  "alternates": {
    "canonical": "/new/rooms/bathroom/"
  },
  "openGraph": {
    "title": "Bathroom Vanity & Storage Design in Bengaluru | HUB Interior",
    "description": "Bathroom vanities, wash-basin units, mirror cabinets and storage designed by HUB Interior for Bengaluru homes, with moisture-resistant materials.",
    "type": "website",
    "url": "/new/rooms/bathroom/",
    "images": [
      "/assets/photos/akhil-home-wash-basin-unit-800.webp"
    ]
  }
};

export default function Page() {
  return (
    <>
      <JsonLd data={{"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": 1, "name": "Home", "item": "https://hubinterior.com/"}, {"@type": "ListItem", "position": 2, "name": "Rooms", "item": "https://hubinterior.com/new/rooms/"}, {"@type": "ListItem", "position": 3, "name": "Bathroom", "item": "https://hubinterior.com/new/rooms/bathroom/"}]}} />
      <JsonLd data={{"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "Which material is best for bathroom vanities?", "acceptedAnswer": {"@type": "Answer", "text": "BWP plywood or PVC board, with sealed edges."}}, {"@type": "Question", "name": "How long does it take?", "acceptedAnswer": {"@type": "Answer", "text": "HUB delivers interiors in 34 days* from design sign-off."}}, {"@type": "Question", "name": "What warranty do I get?", "acceptedAnswer": {"@type": "Answer", "text": "A 15-year warranty."}}]}} />
      <JsonLd data={{"@context": "https://schema.org", "@type": "Service", "name": "Bathroom – HUB Interior", "serviceType": "Bathroom", "provider": {"@id": "https://hubinterior.com/#hub"}, "areaServed": {"@type": "City", "name": "Bengaluru"}, "description": "HUB Interior designs bathroom vanities, wash-basin units, mirror cabinets and storage for Bengaluru homes, using moisture-resistant materials, LED mirrors and soft-close fittings, planned with the rest of your interiors."}} />
      <main id="top">
  <section className="phero2">
    <div className="ph-img"><img src="/assets/photos/akhil-home-wash-basin-unit-800.webp" srcSet="/assets/photos/akhil-home-wash-basin-unit-800.webp 640w" sizes="100vw" width={640} height={800} alt="Wash basin unit with LED mirror and glass display, by HUB Interior" fetchPriority="high" /></div>
    <div className="ph-shade" />
    <div className="wrap ph-in">
      <nav className="crumbs light" aria-label="Breadcrumb"><a href="/new/home1/">Home</a><span>/</span><a href="/new/rooms/">Rooms</a><span>/</span>Bathroom</nav>
      <h1>Bathroom and vanity design in <em>Bengaluru</em></h1>
      <div className="ctas"><a className="btn btn-red" href="#book">Get a free quote <i /></a></div>
    </div>
  </section>
  <div className="wrap">
    <section className="chapter" style={{paddingBottom: 40}}><div className="chap-head"><b>01</b><span>At a glance</span><span>Bathroom</span></div><div className="split-head"><h2 className="h2">Wet zones, built <em>right</em></h2><div className="side" /></div><div className="glance"><div className="keyfacts"><b>Key facts</b><ul><li><span>Includes</span><b>Vanity, mirror cabinet, LED mirror, tall storage</b></li><li><span>Materials</span><b>BWP plywood, acrylic or PVC, quartz tops</b></li><li><span>Delivery</span><b>Within <strong>34 days*</strong></b></li></ul></div><div className="prose"><p className="answer-lead">HUB Interior designs bathroom vanities, wash-basin units, mirror cabinets and storage for Bengaluru (Bangalore) homes, using moisture-resistant materials, LED mirrors and soft-close fittings, planned with the rest of your interiors.</p><p>Bathrooms are the wettest part of a home, so materials matter more than anywhere else: boiling-water-proof plywood, edge-sealed shutters and quartz or solid-surface tops.</p></div></div></section>
  </div>
  <section className="chapter dark"><div className="wrap"><div className="chap-head"><b>02</b><span>Materials</span><span>Moisture-proof</span></div><div className="split-head"><h2 className="h2">Bathroom <em>materials</em></h2><div className="side" /></div><h3 className="tblh">Materials for wet areas</h3><p className="lead" style={{maxWidth: '70ch', marginBottom: 16}} /><div className="tbl"><table><thead><tr><th>Element</th><th>Recommended</th></tr></thead><tbody><tr><td>Vanity carcass</td><td>BWP plywood or PVC board</td></tr><tr><td>Shutters</td><td>Acrylic, PVC or laminate with sealed edges</td></tr><tr><td>Top</td><td>Quartz or solid surface</td></tr><tr><td>Hardware</td><td>Stainless steel, soft-close</td></tr></tbody></table></div></div></section>
  <div className="wrap">
    <section className="chapter" style={{paddingTop: 0}}><div className="chap-head"><b>03</b><span>Process</span><span>34 days*</span></div><div className="split-head"><h2 className="h2">From first meeting to <em>move-in</em></h2><div className="side"><p className="lead">Clear dates in writing before work starts.</p></div></div><div className="steps"><div className="step"><span className="n">01</span><h3>Meet a designer</h3><p>Share your floor plan, budget and how you live, at home or at an experience centre.</p></div><div className="step"><span className="n">02</span><h3>See it in 3D</h3><p>Walk through every room in 3D and fine-tune finishes before anything is made.</p></div><div className="step"><span className="n">03</span><h3>Fix the price</h3><p>Approve a transparent, item-by-item quote. Zero-cost EMI available.</p></div><div className="step"><span className="n">04</span><h3>Made in our factory</h3><p>Machine-cut, edge-banded and quality-checked units.</p></div><div className="step"><span className="n">05</span><h3>Install and hand over</h3><p>Our own team installs, cleans and hands over in 34 days*.</p></div></div></section>
    <section className="chapter" style={{paddingTop: 0}}><div className="chap-head"><b>04</b><span>Why HUB</span><span>The HUB promise</span></div><div className="split-head"><h2 className="h2">Why Bengaluru homeowners choose <em>HUB</em></h2><div className="side" /></div><div className="tiles"><div className="tile"><span className="tn">01</span><b>34-day delivery*</b><p>Dates fixed in writing from design sign-off.</p></div><div className="tile"><span className="tn">02</span><b>15-year warranty</b><p>On HUB woodwork and modular units.</p></div><div className="tile"><span className="tn">03</span><b>Zero-cost EMI</b><p>Spread the cost with no extra interest.</p></div><div className="tile"><span className="tn">04</span><b>Own factory</b><p>Machine-cut precision and factory finish.</p></div><div className="tile"><span className="tn">05</span><b>5,000+ homes</b><p>Designed by a team of 60+ designers since 2019.</p></div><div className="tile"><span className="tn">06</span><b>3 experience centres</b><p>HBR Layout, JP Nagar and Sarjapur Road.</p></div></div></section>
    <section className="chapter" style={{paddingTop: 0}}><div className="chap-head"><b>05</b><span>Questions</span><span>Answered</span></div><div className="split-head"><h2 className="h2">Frequently asked <em>questions</em></h2><div className="side" /></div><div className="faq"><div className="side"><p className="lead">Still deciding? Visit an experience centre in HBR Layout, JP Nagar or Sarjapur Road, or call us on +91 88988 92223.</p></div><div className="qa"><details><summary>Which material is best for bathroom vanities?<i /></summary><p>BWP plywood or PVC board, with sealed edges.</p></details><details><summary>How long does it take?<i /></summary><p>HUB delivers interiors in 34 days* from design sign-off.</p></details><details><summary>What warranty do I get?<i /></summary><p>A 15-year warranty.</p></details></div></div></section>
    <section style={{paddingBottom: 64}}><div className="meta-line" style={{marginBottom: 14}}>Related</div><div className="rels"><a className="rel" href="/new/renovation/">Renovation <i /></a><a className="rel" href="/new/rooms/dining/">Dining wash-basin units <i /></a></div></section>
  </div>
  <section className="req" id="book" aria-labelledby="bookH">
    <div className="side"><img src="/assets/photos/akhil-home-wash-basin-unit-800.webp" srcSet="/assets/photos/akhil-home-wash-basin-unit-800.webp 640w" sizes="50vw" width={640} height={800} alt="Wash basin unit with LED mirror and glass display, by HUB Interior" loading="lazy" decoding="async" />
      <div className="t"><h2 className="display" id="bookH">Get your free <em>quote</em></h2></div></div>
    <form id="form" name="lead" method="post" action="/new/home1/" data-lead noValidate><input type="hidden" name="form-name" defaultValue="lead" /><input type="hidden" name="source" defaultValue="page form" /><input type="hidden" name="page" defaultValue="" /><p className="hp-field"><label>Leave this empty <input name="bot-field" tabIndex={-1} autoComplete="off" /></label></p><div id="formBody" className="form-body" style={{display: 'grid', gap: 30}}><p className="form-intro">A HUB designer calls you back the same day.</p><div className="fields">
          <div className="f line"><label htmlFor="fName">Name</label><input id="fName" name="name" maxLength={80} required autoComplete="name" /></div>
          <div className="f line"><label htmlFor="fEmail">Email</label><input id="fEmail" name="email" maxLength={120} type="email" required autoComplete="email" /></div>
          <div className="f line"><label htmlFor="fPhone">Phone number</label><input id="fPhone" name="phone" type="tel" maxLength={14} required inputMode="tel" autoComplete="tel" /></div>
          <div className="f line"><label htmlFor="fPin">Property pincode (Bengaluru)</label><input id="fPin" name="pincode" required inputMode="numeric" maxLength={6} autoComplete="postal-code" /></div>
          <div className="f line full"><label htmlFor="fBudget">Budget for your home interiors</label><select id="fBudget" name="budget" required><option value="">Choose</option><option>₹4 - 6 Lakhs</option><option>₹6 - 8 Lakhs</option><option>₹8 - 10 Lakhs</option><option>₹10+ Lakhs</option></select></div>
        </div><p className="form-status" role="status" /><div className="form-foot"><button className="btn btn-gold" type="submit">Submit <i /></button><span className="small">By submitting, you agree to our privacy policy.</span></div></div>
      <div id="thanks" className="form-thanks" hidden style={{display: 'grid', gap: 14}}><span className="eyebrow" style={{color: 'var(--gold-l)'}}>Request received</span><h3 className="display" style={{margin: 0}}>Thank <em style={{color: 'var(--gold-l)'}}>you</em></h3><p className="lead" style={{color: 'rgba(243,236,226,.72)'}}>A HUB designer will call you shortly.</p></div></form></section>
  <div className="wrap"><p className="small" style={{padding: '28px 0'}}>Reviewed by the HUB Interior design team · Last updated 3 November 2026 · *34-day delivery from design sign-off; T&amp;C apply.</p></div>
</main>
    </>
  );
}
