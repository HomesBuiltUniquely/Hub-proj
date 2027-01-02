import type { Metadata } from "next";
import JsonLd from "@/new-site/components/JsonLd";
import PriceSection from "@/new-site/components/PriceSection";
import Calculator from "@/new-site/components/Calculator";
import Script from "next/script";

export const metadata: Metadata = {
  "title": {
    "absolute": "Interior Cost Calculator Bengaluru | Instant Estimate | HUB"
  },
  "description": "Get a free home interior cost estimate for your 2BHK, 3BHK or villa in Bengaluru. Tell us your home and scope; a HUB designer shares an item-by-item quote.",
  "alternates": {
    "canonical": "/new/interior-cost-calculator/"
  },
  "openGraph": {
    "title": "Interior Cost Calculator Bengaluru | Instant Estimate | HUB",
    "description": "Get a free home interior cost estimate for your 2BHK, 3BHK or villa in Bengaluru. Tell us your home and scope; a HUB designer shares an item-by-item quote.",
    "type": "website",
    "url": "/new/interior-cost-calculator/",
    "images": [
      "/assets/photos/akhil-home-living-room-false-ceiling-800.webp"
    ]
  }
};

export default function Page() {
  return (
    <>
      <JsonLd data={{"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": 1, "name": "Home", "item": "https://hubinterior.com/"}, {"@type": "ListItem", "position": 2, "name": "Offerings", "item": "https://hubinterior.com/new/full-home-interiors/"}, {"@type": "ListItem", "position": 3, "name": "Interior cost estimate", "item": "https://hubinterior.com/new/interior-cost-calculator/"}]}} />
      <JsonLd data={{"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "How much do home interiors cost in Bengaluru?", "acceptedAnswer": {"@type": "Answer", "text": "With HUB, home interiors start at ₹4 lakh. A 2BHK is typically ₹4–16 lakh and a 3BHK ₹6–28 lakh before GST. Modular kitchens are ₹1.8–7 lakh and wardrobes start at ₹1,300 per sq ft. Prices as of November 2026."}}, {"@type": "Question", "name": "How do I pay for HUB interiors?", "acceptedAnswer": {"@type": "Answer", "text": "In five stages: 10% at booking, 10% at site masking, 40% when the order goes to production, 30% before dispatch from the factory and 10% before shutter installation. Zero-cost EMI is available."}}, {"@type": "Question", "name": "What budgets does HUB work with?", "acceptedAnswer": {"@type": "Answer", "text": "Home interiors from ₹4 Lakhs and above."}}, {"@type": "Question", "name": "Can I pay in EMI?", "acceptedAnswer": {"@type": "Answer", "text": "Yes, HUB offers zero-cost EMI."}}, {"@type": "Question", "name": "Where can I see designs?", "acceptedAnswer": {"@type": "Answer", "text": "At our experience centres in HBR Layout, JP Nagar and Sarjapur Road, Bengaluru."}}]}} />
      <JsonLd data={{"@context": "https://schema.org", "@type": "Service", "name": "Interior cost estimate – HUB Interior", "serviceType": "Interior cost estimate", "provider": {"@id": "https://hubinterior.com/#hub"}, "areaServed": {"@type": "City", "name": "Bengaluru"}, "description": "The cost of home interiors in Bengaluru depends on the size of your home, the rooms you include, materials, finishes and accessories. Tell HUB Interior your home type and scope, and a designer shares a free, item-by-item estimate, with zero-cost EMI options."}} />
      <main id="top">
  {/* Calculator first: the page's job is an instant estimate. The details below support it. */}
  <section className="calc-sec">
    <div className="wrap">
      <nav className="crumbs" aria-label="Breadcrumb"><a href="/new/home1/">Home</a><span>/</span><a href="/new/full-home-interiors/">Offerings</a><span>/</span>Interior cost calculator</nav>
      <div className="calc-head">
        <h1 className="h2">Home interior cost <em>calculator</em></h1>
        <p className="lead">Seven quick steps, with pictures, for a starting estimate for your Bengaluru home. A HUB designer then gives you an exact, item-by-item quote.</p>
      </div>
      <Calculator />
    </div>
  </section>
  <Script src="/assets/js/calculator.js?v=31" strategy="afterInteractive" />
  <div className="wrap">
    <section className="chapter" style={{paddingBottom: 40}}><div className="chap-head"><b>01</b><span>At a glance</span><span>Interior cost estimate</span></div><div className="split-head"><h2 className="h2">What goes into your <em>estimate</em></h2><div className="side" /></div><div className="glance"><div className="keyfacts"><b>Key facts</b><ul><li><span>Home</span><b>2BHK, 3BHK, 4BHK, villa</b></li><li><span>Scope</span><b>Kitchen, wardrobes, living, bedrooms, pooja, ceilings, painting</b></li><li><span>Budgets we work with</span><b>₹4 Lakhs and above</b></li><li><span>Payment</span><b><strong>Zero-cost EMI</strong></b></li></ul></div><div className="prose"><p className="answer-lead">The cost of home interiors in Bengaluru (Bangalore) depends on the size of your home, the rooms you include, materials, finishes and accessories. Tell HUB Interior your home type and scope, and a designer shares a free, item-by-item estimate, with <strong>zero-cost EMI</strong> options.</p><p>No two homes cost the same. An honest estimate needs your floor plan, the rooms you want done and your finish choices. That is why we give an item-by-item quote rather than a one-size price.</p></div></div></section>
  </div>
  <div className="wrap">
    <section className="chapter"><div className="chap-head"><b>02</b><span>Cost</span><span>What affects price</span></div><div className="split-head"><h2 className="h2">What decides your interior cost?</h2><div className="side" /></div><div className="tiles"><div className="tile"><span className="tn">01</span><b>Home size and rooms</b><p>Number of rooms and running feet of storage.</p></div><div className="tile"><span className="tn">02</span><b>Kitchen</b><p>Layout, countertop and accessories.</p></div><div className="tile"><span className="tn">03</span><b>Wardrobes</b><p>Size, door type and organisers.</p></div><div className="tile"><span className="tn">04</span><b>Materials</b><p>Core board: plywood, HDHMR, MDF.</p></div><div className="tile"><span className="tn">05</span><b>Finishes</b><p>Laminate, acrylic, PU, veneer, glass.</p></div><div className="tile"><span className="tn">06</span><b>Ceilings, lighting and painting</b><p>Design and fixtures.</p></div></div><PriceSection page="cost" /><div className="band" style={{marginBlock: '48px 0'}}><div><h2>Get a clear quote for your <em>interior cost estimate</em></h2></div><div style={{display: 'grid', gap: 18}}><p>A designer measures your space and gives you an item-by-item quote, free. Zero-cost EMI available.</p><div className="ctas"><a className="btn btn-red" href="#book">Get a free quote <i /></a></div></div></div></section>
    <section className="chapter" style={{paddingTop: 0}}><div className="chap-head"><b>03</b><span>Process</span><span>34 days*</span></div><div className="split-head"><h2 className="h2">From first meeting to <em>move-in</em></h2><div className="side"><p className="lead">Clear dates in writing before work starts.</p></div></div><div className="steps"><div className="step"><span className="n">01</span><h3>Meet a designer</h3><p>Share your floor plan, budget and how you live, at home or at an experience centre.</p></div><div className="step"><span className="n">02</span><h3>See it in 3D</h3><p>Walk through every room in 3D and fine-tune finishes before anything is made.</p></div><div className="step"><span className="n">03</span><h3>Fix the price</h3><p>Approve a transparent, item-by-item quote. Zero-cost EMI available.</p></div><div className="step"><span className="n">04</span><h3>Made in our factory</h3><p>Machine-cut, edge-banded and quality-checked units.</p></div><div className="step"><span className="n">05</span><h3>Install and hand over</h3><p>Our own team installs, cleans and hands over in 34 days*.</p></div></div></section>
    <section className="chapter" style={{paddingTop: 0}}><div className="chap-head"><b>04</b><span>Why HUB</span><span>The HUB promise</span></div><div className="split-head"><h2 className="h2">Why Bengaluru homeowners choose <em>HUB</em></h2><div className="side" /></div><div className="tiles"><div className="tile"><span className="tn">01</span><b>34-day delivery*</b><p>Dates fixed in writing from design sign-off.</p></div><div className="tile"><span className="tn">02</span><b>15-year warranty</b><p>On HUB woodwork and modular units.</p></div><div className="tile"><span className="tn">03</span><b>Zero-cost EMI</b><p>Spread the cost with no extra interest.</p></div><div className="tile"><span className="tn">04</span><b>Own factory</b><p>Machine-cut precision and factory finish.</p></div><div className="tile"><span className="tn">05</span><b>5,000+ homes</b><p>Designed by a team of 60+ designers since 2019.</p></div><div className="tile"><span className="tn">06</span><b>3 experience centres</b><p>HBR Layout, JP Nagar and Sarjapur Road.</p></div></div></section>
    <section className="chapter" style={{paddingTop: 0}}><div className="chap-head"><b>05</b><span>Questions</span><span>Answered</span></div><div className="split-head"><h2 className="h2">Frequently asked <em>questions</em></h2><div className="side" /></div><div className="faq"><div className="side"><p className="lead">Still deciding? Visit an experience centre in HBR Layout, JP Nagar or Sarjapur Road, or call us on +91 88988 92223.</p></div><div className="qa">{/* pfaq:start */}<details><summary>How much do home interiors cost in Bengaluru?<i /></summary><p>With HUB, home interiors start at ₹4 lakh. A 2BHK is typically ₹4–16 lakh and a 3BHK ₹6–28 lakh before GST. Modular kitchens are ₹1.8–7 lakh and wardrobes start at ₹1,300 per sq ft. Prices as of November 2026.</p></details><details><summary>How do I pay for HUB interiors?<i /></summary><p>In five stages: 10% at booking, 10% at site masking, 40% when the order goes to production, 30% before dispatch from the factory and 10% before shutter installation. Zero-cost EMI is available.</p></details>{/* pfaq:end */}<details><summary>How much do home interiors cost in Bengaluru?<i /></summary><p>It depends on size, scope and finishes. Share your details and a HUB designer gives a free, item-by-item quote.</p></details><details><summary>What budgets does HUB work with?<i /></summary><p>Home interiors from ₹4 Lakhs and above.</p></details><details><summary>Can I pay in EMI?<i /></summary><p>Yes, HUB offers zero-cost EMI.</p></details><details><summary>Where can I see designs?<i /></summary><p>At our experience centres in HBR Layout, JP Nagar and Sarjapur Road, Bengaluru.</p></details></div></div></section>
    <section style={{paddingBottom: 64}}><div className="meta-line" style={{marginBottom: 14}}>Related</div><div className="rels"><a className="rel" href="/new/full-home-interiors/">Full-home interiors <i /></a><a className="rel" href="/new/rooms/modular-kitchen/">Modular kitchens <i /></a></div></section>
  </div>
  <section className="req req-reel" id="book" aria-labelledby="bookH">
    <div className="side reel"><video data-autoplay data-src="/assets/v/hub-quote-reel.mp4" data-poster="/assets/v/hub-quote-reel-poster.jpg" muted loop playsInline preload="none" aria-label="Get your HUB quote on WhatsApp in 5 minutes" />
      <div className="t"><h2 className="display" id="bookH">Get your free <em>quote</em></h2></div></div>
    <form id="form" name="lead" method="post" action="/new/home1/" data-lead noValidate><input type="hidden" name="form-name" defaultValue="lead" /><input type="hidden" name="source" defaultValue="page form" /><input type="hidden" name="page" defaultValue="" /><p className="hp-field"><label>Leave this empty <input name="bot-field" tabIndex={-1} autoComplete="off" /></label></p><div id="formBody" className="form-body" style={{display: 'grid', gap: 30}}><h2 className="display form-h">Plan your <em>home</em></h2><p className="form-intro">A HUB designer calls you back the same day.</p><div className="fields">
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
