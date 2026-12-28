import type { Metadata } from "next";
import JsonLd from "@/new-site/components/JsonLd";
import { FilmCards, FilmCount } from "@/new-site/components/home/FilmCards";

export const metadata: Metadata = {
  "title": {
    "absolute": "Interior Designers in Bengaluru | HUB Interior"
  },
  "description": "Full-home interiors, modular kitchens and wardrobes in Bengaluru. Designed in 3D, delivered in 34 days*, 15-year warranty, zero-cost EMI. 3 centres.",
  "alternates": {
    "canonical": "/new/home1/"
  },
  "openGraph": {
    "title": "Interior Designers in Bengaluru | HUB Interior",
    "description": "Full-home interiors, modular kitchens and wardrobes in Bengaluru. Designed in 3D, delivered in 34 days*, 15-year warranty, zero-cost EMI. 3 centres.",
    "type": "website",
    "url": "/",
    "images": [
      "/assets/photos/living-dining-interior-design-bengaluru-1600.webp"
    ]
  }
};

export default function Page() {
  return (
    <>
      <JsonLd data={{"@context": "https://schema.org", "@type": "HomeAndConstructionBusiness", "@id": "https://hubinterior.com/#hub", "name": "HUB Interior", "url": "https://hubinterior.com/", "logo": "https://hubinterior.com/assets/img/logo_red.png", "email": "hello@hubinterior.com", "slogan": "Homes uniquely built", "areaServed": {"@type": "City", "name": "Bengaluru"}, "sameAs": ["https://www.instagram.com/hubinterior.india", "https://www.facebook.com/hubinteriorofficial", "https://www.youtube.com/@hubinterior", "https://www.linkedin.com/company/hubinterior/"], "telephone": "+91 88988 91117", "address": {"@type": "PostalAddress", "streetAddress": "1st Floor, 6th Cross Road, 1st Stage, HBR Layout", "addressLocality": "Bengaluru", "postalCode": "560043", "addressRegion": "KA", "addressCountry": "IN"}, "department": [{"@type": "HomeAndConstructionBusiness", "name": "HUB Interior – HBR Layout", "telephone": "+91 88988 91117", "address": {"@type": "PostalAddress", "streetAddress": "1st Floor, 6th Cross Road, 1st Stage, HBR Layout", "addressLocality": "Bengaluru", "postalCode": "560043", "addressRegion": "KA", "addressCountry": "IN"}, "geo": {"@type": "GeoCoordinates", "latitude": 13.0314954, "longitude": 77.6305925}, "openingHoursSpecification": [{"@type": "OpeningHoursSpecification", "dayOfWeek": "Mo-Su", "opens": "10:00", "closes": "21:30"}]}, {"@type": "HomeAndConstructionBusiness", "name": "HUB Interior – JP Nagar", "telephone": "+91 88988 91117", "address": {"@type": "PostalAddress", "streetAddress": "Safa Heights, 2, Dr Puneeth Rajkumar Road, JP Nagar 4th Phase, Dollar Layout", "addressLocality": "Bengaluru", "postalCode": "560078", "addressRegion": "KA", "addressCountry": "IN"}, "geo": {"@type": "GeoCoordinates", "latitude": 12.9059679, "longitude": 77.5962638}, "openingHoursSpecification": [{"@type": "OpeningHoursSpecification", "dayOfWeek": "Mo-Su", "opens": "10:00", "closes": "21:30"}]}, {"@type": "HomeAndConstructionBusiness", "name": "HUB Interior – Sarjapur Road", "telephone": "+91 88988 92223", "address": {"@type": "PostalAddress", "streetAddress": "No 7 & 8, First Floor, JNR Complex, Sarjapur – Marathahalli Road, Sulikunte", "addressLocality": "Bengaluru", "postalCode": "562125", "addressRegion": "KA", "addressCountry": "IN"}, "geo": {"@type": "GeoCoordinates", "latitude": 12.8932241, "longitude": 77.7270928}, "openingHoursSpecification": [{"@type": "OpeningHoursSpecification", "dayOfWeek": "Tu-Su", "opens": "11:00", "closes": "20:00"}]}]}} />
      <JsonLd data={{"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "How long does HUB Interior take to complete a home?", "acceptedAnswer": {"@type": "Answer", "text": "HUB delivers interiors in 34 days* from design sign-off. Your designer confirms the dates in writing before work starts."}}, {"@type": "Question", "name": "What warranty does HUB give?", "acceptedAnswer": {"@type": "Answer", "text": "Every HUB home comes with a 15-year warranty. Your designer explains what it covers."}}, {"@type": "Question", "name": "Can I pay in EMI?", "acceptedAnswer": {"@type": "Answer", "text": "Yes. HUB offers zero-cost EMI on interiors."}}, {"@type": "Question", "name": "What does a full-home interior include?", "acceptedAnswer": {"@type": "Answer", "text": "Design and 3D views, modular kitchen, wardrobes, TV and pooja units, false ceiling, lighting and finishes, built and installed by one HUB team."}}, {"@type": "Question", "name": "Where can I see HUB kitchens and finishes?", "acceptedAnswer": {"@type": "Answer", "text": "At our experience centres in HBR Layout, JP Nagar and Sarjapur Road, Bengaluru."}}]}} />
      <JsonLd data={{"@context": "https://schema.org", "@type": "WebSite", "name": "HUB Interior", "url": "https://hubinterior.com/"}} />
      <JsonLd data={{"@context": "https://schema.org", "@type": "VideoObject", "name": "HUB Interior – Homes uniquely built", "description": "Brand film by HUB Interior, Bengaluru: why every home should be built around the people who live in it.", "thumbnailUrl": "https://hubinterior.com/assets/v/hub-uniquely-built-poster.jpg", "contentUrl": "https://hubinterior.com/assets/v/hub-uniquely-built-film.mp4", "duration": "PT1M12S", "uploadDate": "2026-11-04"}} />
      <div>
  <link rel="preload" as="image" href="/assets/film/000.webp" media="(min-width:760px)" /><link rel="preload" as="image" href="/assets/film-m/000.webp" media="(max-width:759px)" /><main id="top">
    <section className="walk" id="walk" aria-label="Step inside a home by HUB">
      <div className="stage">
        <picture><source media="(max-width:759px)" srcSet="/assets/film-m/000.webp" /><img className="film-first" src="/assets/film/000.webp" width={1600} height={900} alt="" fetchPriority="high" decoding="async" /></picture>
        <canvas id="film" aria-hidden="true" />
        <div className="top" /><div className="corner" id="corner" />
        <div className="leftfade" id="leftFade" />
        <div className="hero-l" id="heroL">
          <h1 className="eyebrow">Interior designers in Bengaluru</h1>
          <img className="tagimg" src="/assets/img/tagline_white.webp" alt="Homes uniquely built" width={1400} height={163} />
          <span className="rule" />
          <p>Scroll, and step inside a home we designed.</p>
          <a className="btn" href="#visit">Book a visit <i /></a>
        </div>
        <div className="unit" id="unitBox" aria-live="polite">
          <div className="swap" id="unitSwap">
            <div className="row"><b id="uNum">01</b><i /><span id="uFloor">Arrive</span></div>
            <h2 id="uName">The city slows down</h2>
            <p id="uText">Morning light, and a door that knows you are coming.</p>
          </div>
          <div className="hint" id="hint"><i />Scroll</div>
        </div>
        <div className="filmbar" aria-hidden="true"><span id="fNum">01</span><span className="track"><i id="fBar" /></span><span>04</span></div>
      </div>
    </section>
    <section className="ads" id="ads" aria-label="HUB highlights">
      <article className="ad"><img style={{objectPosition: '50% 40%'}} src="/assets/photos/kitchen-walnut-sunlit-pendant-1600.webp" srcSet="/assets/photos/kitchen-walnut-sunlit-pendant-800.webp 800w, /assets/photos/kitchen-walnut-sunlit-pendant-1600.webp 1600w" sizes="100vw" width={1600} height={2867} alt="Handleless kitchen with walnut base units, a lit open shelf and a globe pendant in evening sun" loading="lazy" decoding="async" />
        <div className="txt"><span className="eyebrow">Full-home interiors</span><h2>Move in <em>34 days*</em> after sign-off</h2><a className="btn" href="/new/experience-centres/#book">Book a consultation <i /></a></div></article>
      <article className="ad"><img src="/assets/photos/white-kitchen-curved-island-stools-1600.webp" srcSet="/assets/photos/white-kitchen-curved-island-stools-800.webp 800w, /assets/photos/white-kitchen-curved-island-stools-1600.webp 1600w, /assets/photos/white-kitchen-curved-island-stools-2400.webp 2400w" sizes="100vw" width={2400} height={1340} alt="White kitchen with a curved island and bar stools" loading="lazy" decoding="async" />
        <div className="txt"><span className="eyebrow">Modular kitchens</span><h2>Kitchens planned around how you <em>cook</em></h2><a className="btn" href="/new/rooms/modular-kitchen/">Explore kitchens <i /></a></div></article>
      <div className="ads-ui"><div className="ads-dots" /><div className="ads-ctl"><button type="button" data-ad="sound" hidden>Sound on</button><button type="button" data-ad="prev" aria-label="Previous">‹</button><button type="button" data-ad="next">Skip ›</button></div></div>
    </section>
    {/* OFFER SECTION (e.g. Diwali): add here later */}
    <section className="film-why" id="why" aria-labelledby="whyH">
      <div className="wrap fw-in">
        <div className="fw-txt"><span className="eyebrow">Our story</span><h2 className="h2" id="whyH">Why homes, <em>uniquely</em> built</h2>
          <p className="lead">Most homes in India are furnished from the same catalogue. We think a home should be built around the people who live in it: how you cook, rest, work and gather.</p>
          <button className="btn btn-line fw-play" type="button" data-film>Watch the film <i /></button></div>
        <figure className="fw-vid"><video id="whyFilm" src="/assets/v/hub-uniquely-built-film.mp4" data-poster="/assets/v/hub-uniquely-built-poster.jpg" playsInline preload="none" controls aria-label="HUB Interior brand film: Homes uniquely built" /></figure>
      </div>
    </section>
    {/* HUB IN MOTION: to add a project video, copy one <article class="fcard"> and point it at the new .mp4 and poster .jpg in assets/v/ */}
    <section className="films" id="films" aria-labelledby="filmH">
      <div className="fbg" aria-hidden="true"><div className="fbg-l" id="fbgA" /><div className="fbg-l" id="fbgB" /><div className="mist" /></div>
      <div className="wrap fwrap">
        <div className="fhead">
          <div><span className="eyebrow">Films</span><h2 className="h2 split" id="filmH">HUB in <em>motion</em></h2></div>
          <div className="fctrl"><span className="dcount"><b id="cfNum">01</b> / <span id="cfTot"><FilmCount /></span></span><div className="arrows"><button className="arrow" type="button" id="cfPrev" aria-label="Previous film"><svg viewBox="0 0 16 16"><path d="M10 3 5 8l5 5" /></svg></button><button className="arrow" type="button" id="cfNext" aria-label="Next film"><svg viewBox="0 0 16 16"><path d="m6 3 5 5-5 5" /></svg></button></div></div>
        </div>
      </div>
      <div className="cf" id="cf" aria-roledescription="carousel">
        <FilmCards />
      </div>
      <div className="cfdots" id="cfDots" aria-hidden="true" />
    </section>
    <section className="wrap" aria-label="About HUB">
      <div className="intro">
        <div className="vline" />
        <span className="eyebrow fade">Interiors by HUB</span>
        <p style={{margin: 0}}><img className="tag fade" src="/assets/img/tagline_dark.webp" alt="Homes uniquely built" width={1400} height={163} /></p>
        <p className="lead fade" style={{maxWidth: '60ch'}}>HUB Interior is a full-home interior design company in Bengaluru. We design modular kitchens, wardrobes and complete homes in 3D, build them in our own factory and deliver in 34 days*, with a 15-year warranty and zero-cost EMI. Visit us in HBR Layout, JP Nagar or Sarjapur Road.</p>
      </div>
      <div className="nums fade" role="list" data-cursor="Drag">
        <div className="num" role="listitem"><b data-count={34}>34</b><span>Day delivery, from design sign-off*</span></div>
        <div className="num" role="listitem"><b data-count={15} data-suffix="yrs">15<sup>yrs</sup></b><span>Warranty on every HUB home</span></div>
        <div className="num" role="listitem"><b>0<sup>₹</sup></b><span>Zero-cost EMI</span></div>
        <div className="num" role="listitem"><b data-count={3}>3</b><span>Experience centres in Bengaluru</span></div>
        <div className="num" role="listitem"><b data-count={7}>7</b><span>Brand partners incl. Blum, Hettich, Asian Paints</span></div>
      </div>
    </section>
    <section className="chapter" id="work" aria-labelledby="workH">
      <div className="wrap">
        <div className="chap-head"><b>01</b><span>Portfolio</span><span>Design styles</span></div>
        <div className="split-head">
          <h2 className="h2 split" id="workH">Find the style that feels like <em>you</em></h2>
          <div className="side">
            <p className="lead">Japandi, bohemian, modern or classic. Pick a look you love, and we shape it around your floor plan.</p>
            <div className="arrows"><button className="arrow" type="button" data-dir={-1} data-rail="workRail" aria-label="Previous"><svg viewBox="0 0 16 16"><path d="M10 3 5 8l5 5" /></svg></button><button className="arrow" type="button" data-dir={1} data-rail="workRail" aria-label="Next"><svg viewBox="0 0 16 16"><path d="m6 3 5 5-5 5" /></svg></button></div>
          </div>
        </div>
      </div>
      <div className="rail t3-rail" id="workRail"><article className="t3"><div className="t3-m"><img src="/assets/photos/minimal-bedroom-panelled-wall-1600.webp" srcSet="/assets/photos/minimal-bedroom-panelled-wall-800.webp 800w, /assets/photos/minimal-bedroom-panelled-wall-1600.webp 1600w" sizes="(max-width:760px) 78vw, 30vw" width={1600} height={1986} alt="Calm bedroom with panelled wardrobe wall, cove lighting and a walnut bedside table" loading="lazy" decoding="async" /></div><div className="t3-blur" /><div className="t3-txt"><span className="eyebrow">Style 01</span><h3>Japandi</h3><p>Calm panels, walnut and soft cove light.</p><a className="t3-btn" href="/new/projects/">View homes</a></div></article><article className="t3"><div className="t3-m"><img src="/assets/photos/walk-in-wardrobe-island-overhead-1600.webp" srcSet="/assets/photos/walk-in-wardrobe-island-overhead-800.webp 800w, /assets/photos/walk-in-wardrobe-island-overhead-1600.webp 1600w" sizes="(max-width:760px) 78vw, 30vw" width={1600} height={1986} alt="Walk-in wardrobe with a glass-top accessory island, dresser and lit open shelves" loading="lazy" decoding="async" /></div><div className="t3-blur" /><div className="t3-txt"><span className="eyebrow">Style 02</span><h3>Warm luxury</h3><p>Glass, stone and a lit dressing island.</p><a className="t3-btn" href="/new/projects/">View homes</a></div></article><article className="t3"><div className="t3-m"><img src="/assets/photos/blue-tall-units-oak-island-kitchen-1600.webp" srcSet="/assets/photos/blue-tall-units-oak-island-kitchen-800.webp 800w, /assets/photos/blue-tall-units-oak-island-kitchen-1600.webp 1600w" sizes="(max-width:760px) 78vw, 30vw" width={1600} height={1986} alt="Kitchen with handleless blue-grey tall units and a rounded oak island in morning sun" loading="lazy" decoding="async" /></div><div className="t3-blur" /><div className="t3-txt"><span className="eyebrow">Style 03</span><h3>Modern minimal</h3><p>Handle-less tall units and warm oak.</p><a className="t3-btn" href="/new/projects/">View homes</a></div></article><article className="t3"><div className="t3-m"><img src="/assets/photos/curved-oak-island-kitchen-taupe-1600.webp" srcSet="/assets/photos/curved-oak-island-kitchen-taupe-800.webp 800w, /assets/photos/curved-oak-island-kitchen-taupe-1600.webp 1600w" sizes="(max-width:760px) 78vw, 30vw" width={1600} height={1986} alt="Taupe modular kitchen with a curved oak island, travertine backsplash and lit glass tall units" loading="lazy" decoding="async" /></div><div className="t3-blur" /><div className="t3-txt"><span className="eyebrow">Style 04</span><h3>Contemporary</h3><p>Soft curves, taupe and travertine.</p><a className="t3-btn" href="/new/projects/">View homes</a></div></article><article className="t3"><div className="t3-m"><img src="/assets/photos/walnut-wardrobe-bronze-glass-1600.webp" srcSet="/assets/photos/walnut-wardrobe-bronze-glass-800.webp 800w, /assets/photos/walnut-wardrobe-bronze-glass-1600.webp 1600w" sizes="(max-width:760px) 78vw, 30vw" width={1600} height={2867} alt="Walnut wardrobe with bronze glass doors, LED profile lights and hanging rail" loading="lazy" decoding="async" /></div><div className="t3-blur" /><div className="t3-txt"><span className="eyebrow">Style 05</span><h3>Modern classic</h3><p>Walnut, bronze glass and soft profile light.</p><a className="t3-btn" href="/new/projects/">View homes</a></div></article><article className="t3"><div className="t3-m"><img src="/assets/photos/foyer-shoe-cabinet-walnut-1600.webp" srcSet="/assets/photos/foyer-shoe-cabinet-walnut-800.webp 800w, /assets/photos/foyer-shoe-cabinet-walnut-1600.webp 1600w" sizes="(max-width:760px) 78vw, 30vw" width={1600} height={2867} alt="Foyer with a handleless shoe cabinet, walnut wall panels and lit shoe niche" loading="lazy" decoding="async" /></div><div className="t3-blur" /><div className="t3-txt"><span className="eyebrow">Style 06</span><h3>Warm modern</h3><p>Walnut, fluted panels and hidden light.</p><a className="t3-btn" href="/new/projects/">View homes</a></div></article></div>
      <div className="wrap"><div className="railbar"><i data-bar="workRail" /></div></div>
    </section>
    <section className="chapter" id="how" aria-labelledby="howH">
      <div className="wrap">
        <div className="chap-head"><b>02</b><span>Process</span><span>34 days, start to finish</span></div>
        <div className="split-head">
          <h2 className="h2 split" id="howH">Clear from the <em>first</em> meeting</h2>
          <div className="side"><p className="lead">Point at a step to see what happens. You see the design, the price and the timeline before any work begins.</p></div>
        </div>
        <div className="proc" id="proc">
          <article className="pstep on" data-day={1} tabIndex={0}>
            <span className="ghost" aria-hidden="true">i</span>
            <div className="pt"><b>i.</b><h3>Meet a designer</h3><span className="day">Day 1</span></div>
            <div className="viz" aria-hidden="true"><svg viewBox="0 0 360 200">
                <rect className="soft" x={40} y={20} width={200} height={160} rx={6} />
                <path className="ln draw" style={{'--l': '760'} as React.CSSProperties} d="M40 20h200v160H40zM40 100h110M150 20v90M150 140v40M190 100h50M190 100v-80" />
                <path className="gd draw" style={{'--l': '120', '--d': '.5s'} as React.CSSProperties} d="M62 150h60M62 162h36" />
                <text x={58} y={48}>Living</text><text x={166} y={48}>Bed</text><text x={58} y={124}>Kitchen</text><text x={200} y={124}>Bath</text>
                <g className="pop" style={{'--d': '.9s'} as React.CSSProperties}><rect x={210} y={122} width={132} height={40} rx={20} fill="#fff" stroke="rgba(26,19,16,.12)" /><circle cx={232} cy={142} r={10} className="gold" /><text x={250} y={139} style={{fill: '#1a1310'}}>2BHK</text><text x={250} y={152}>1,150 sq ft</text></g>
                <g className="pop" style={{'--d': '1.2s'} as React.CSSProperties}><rect x={250} y={62} width={92} height={34} rx={17} fill="#2a1e18" /><text x={268} y={83} style={{fill: '#c7a873'}}>Your brief</text></g>
              </svg></div>
            <p>Share your floor plan, budget and how you live.</p>
          </article>
          <article className="pstep" data-day={5} tabIndex={0}>
            <span className="ghost" aria-hidden="true">ii</span>
            <div className="pt"><b>ii.</b><h3>See it in 3D</h3><span className="day">Day 5</span></div>
            <div className="viz" aria-hidden="true"><svg viewBox="0 0 360 200">
                <path className="soft pop" d="M180 150 290 95 180 40 70 95z" />
                <path className="ln draw" style={{'--l': '700'} as React.CSSProperties} d="M70 95 180 150 290 95M70 95V35l110-55M180 150V90M70 35l110 55 0 0M180 90l110-55V95" />
                <path className="ln draw" style={{'--l': '300', '--d': '.6s'} as React.CSSProperties} d="M110 112l40 20 40-20-40-20zM110 112v-12l40-20 40 20v12" />
                <g className="float"><circle className="gold pop" style={{'--d': '1s'} as React.CSSProperties} cx={238} cy={92} r={9} /><path className="gd draw" style={{'--l': '60', '--d': '1s'} as React.CSSProperties} d="M238 101v26" /></g>
                <g className="pop" style={{'--d': '1.3s'} as React.CSSProperties}><circle cx={300} cy={40} r={20} fill="#fff" stroke="rgba(26,19,16,.12)" /><path className="gd spin" d="M291 40a9 9 0 1 1 9 9" /><path className="gd" d="M300 49l-3 3M300 49l3 3" /></g>
                <text x={270} y={78}>360°</text>
              </svg></div>
            <p>Walk through every room before it's built.</p>
          </article>
          <article className="pstep" data-day={10} tabIndex={0}>
            <span className="ghost" aria-hidden="true">iii</span>
            <div className="pt"><b>iii.</b><h3>Fix the price</h3><span className="day">Day 10</span></div>
            <div className="viz" aria-hidden="true"><svg viewBox="0 0 360 200">
                <text x={40} y={44}>Kitchen</text><rect className="soft" x={130} y={36} width={170} height={8} rx={4} /><rect className="fill" style={{'--d': '0s', fill: '#9c7a45'} as React.CSSProperties} x={130} y={36} width={150} height={8} rx={4} /><path className="gd draw" style={{'--l': '20', '--d': '.9s'} as React.CSSProperties} d="M312 38l4 4 8-8" />
                <text x={40} y={84}>Wardrobes</text><rect className="soft" x={130} y={76} width={170} height={8} rx={4} /><rect className="fill" style={{'--d': '.25s', fill: '#9c7a45'} as React.CSSProperties} x={130} y={76} width={110} height={8} rx={4} /><path className="gd draw" style={{'--l': '20', '--d': '1.15s'} as React.CSSProperties} d="M312 78l4 4 8-8" />
                <text x={40} y={124}>Living</text><rect className="soft" x={130} y={116} width={170} height={8} rx={4} /><rect className="fill" style={{'--d': '.5s', fill: '#9c7a45'} as React.CSSProperties} x={130} y={116} width={130} height={8} rx={4} /><path className="gd draw" style={{'--l': '20', '--d': '1.4s'} as React.CSSProperties} d="M312 118l4 4 8-8" />
                <path className="ln draw" style={{'--l': '300', '--d': '.6s'} as React.CSSProperties} d="M40 150h290" />
                <g className="pop" style={{'--d': '1.6s'} as React.CSSProperties}><rect x={196} y={160} width={134} height={32} rx={16} fill="#2a1e18" /><text x={216} y={180} style={{fill: '#c7a873'}}>Price locked</text></g>
              </svg></div>
            <p>A transparent quote, finish by finish. No surprises later.</p>
          </article>
          <article className="pstep" data-day={34} tabIndex={0}>
            <span className="ghost" aria-hidden="true">iv</span>
            <div className="pt"><b>iv.</b><h3>Move in</h3><span className="day">Day 34</span></div>
            <div className="viz" aria-hidden="true"><svg viewBox="0 0 360 200">
                <path className="glow" d="M150 50h60v130h-60z" fill="rgba(199,168,115,.35)" />
                <path className="glow" d="M150 180h60l60 18H110z" fill="rgba(199,168,115,.2)" />
                <path className="ln draw" style={{'--l': '420'} as React.CSSProperties} d="M140 182V40h80v142M100 182h160" />
                <rect className="door" x={150} y={50} width={60} height={130} fill="#2a1e18" />
                <g className="pop" style={{'--d': '1.5s'} as React.CSSProperties}><circle cx={270} cy={70} r={22} fill="#fff" stroke="rgba(26,19,16,.12)" /><path className="gd" d="M262 70a6 6 0 1 1 12 0 6 6 0 0 1-12 0zM274 70h14M284 70v6M288 70v4" /></g>
                <text className="big pop" style={{'--d': '1.8s'} as React.CSSProperties} x={40} y={70}>Welcome</text><text className="big pop" style={{'--d': '1.9s'} as React.CSSProperties} x={40} y={98}>home.</text>
              </svg></div>
            <p>We build, install, clean and hand over your keys.</p>
          </article>
        </div>
        <div className="ptime" aria-hidden="true">
          <div className="clock"><svg viewBox="0 0 64 64"><circle className="bg" cx={32} cy={32} r={28} /><circle className="fg" id="clockFg" cx={32} cy={32} r={28} /></svg><div className="n"><b id="dayN">1</b><span>Day of 34</span></div></div>
          <div className="tline" id="tline"><i id="tfill" /><span style={{left: 0}} /><span style={{left: '11.8%'}} /><span style={{left: '26.5%'}} /><span style={{left: '100%'}} /><em style={{left: 0}}>Day 1</em><em style={{left: '11.8%'}}>Day 5</em><em style={{left: '26.5%'}}>Day 10</em><em style={{left: '100%'}}>Day 34 · Keys</em></div>
        </div>
      </div>
    </section>
    <section className="chapter dark" id="modules" aria-labelledby="modH">
      <div className="wrap">
        <div className="chap-head"><b>03</b><span>Only at HUB</span><span>Unique modules</span></div>
        <div className="split-head">
          <h2 className="h2 split" id="modH">Built around <em>your day</em></h2>
          <div className="side">
            <p className="lead">Small pieces that solve real mornings, pets, work and rest. Each one fits into a HUB home.</p>
            <div className="arrows"><button className="arrow" type="button" data-dir={-1} data-rail="modRail" aria-label="Previous"><svg viewBox="0 0 16 16"><path d="M10 3 5 8l5 5" /></svg></button><button className="arrow" type="button" data-dir={1} data-rail="modRail" aria-label="Next"><svg viewBox="0 0 16 16"><path d="m6 3 5 5-5 5" /></svg></button></div>
          </div>
        </div>
      </div>
      <div className="rail t3-rail" id="modRail">
        <article className="t3 "><div className="t3-m"><img src="/assets/m/lounge.webp" alt="Sofa with built-in fridge" loading="lazy" style={{objectPosition: '50% 50%'}} width={1365} height={970} /></div><div className="t3-blur" /><div className="t3-txt"><span className="eyebrow">Module 01</span><h3><em>The lazy lounge</em></h3><p>Built for the couch potato in you.</p></div></article>
        <article className="t3 "><div className="t3-m"><img src="/assets/m/breakfast.webp" alt="Cabinet that opens into a breakfast station" loading="lazy" style={{objectPosition: '38% 50%'}} width={1264} height={843} /></div><div className="t3-blur" /><div className="t3-txt"><span className="eyebrow">Module 02</span><h3><em>Breakfast station</em></h3><p>Your quick bite, your kind of morning.</p></div></article>
        <article className="t3 "><div className="t3-m"><img src="/assets/m/focus.webp" alt="Cabinet that opens into a workstation" loading="lazy" style={{objectPosition: '62% 50%'}} width={1264} height={843} /></div><div className="t3-blur" /><div className="t3-txt"><span className="eyebrow">Module 03</span><h3><em>Focus pod</em></h3><p>Comfort, fully loaded.</p></div></article>
        <article className="t3 "><div className="t3-m"><img src="/assets/m/pawside.webp" alt="Side table with a cat nook" loading="lazy" style={{objectPosition: '62% 50%'}} width={1264} height={843} /></div><div className="t3-blur" /><div className="t3-txt"><span className="eyebrow">Module 04</span><h3><em>Pawside</em></h3><p>Their little space, right by your side.</p></div></article>
        <article className="t3 "><div className="t3-m"><img src="/assets/m/denin.webp" alt="Storage unit with a dog den" loading="lazy" style={{objectPosition: '52% 50%'}} width={1264} height={843} /></div><div className="t3-blur" /><div className="t3-txt"><span className="eyebrow">Module 05</span><h3><em>Den-in</em></h3><p>A space of their own.</p></div></article>
        <article className="t3 "><div className="t3-m"><img src="/assets/m/byside.webp" alt="Wall-mounted bedside with a charging drawer" loading="lazy" style={{objectPosition: '55% 50%'}} width={1264} height={843} /></div><div className="t3-blur" /><div className="t3-txt"><span className="eyebrow">Module 06</span><h3><em>Byside</em></h3><p>Everything you need, right by your side.</p></div></article>
        <article className="t3 "><div className="t3-m"><img src="/assets/m/hideout.webp" alt="Cabinet with a robot vacuum bay" loading="lazy" style={{objectPosition: '62% 50%'}} width={1264} height={843} /></div><div className="t3-blur" /><div className="t3-txt"><span className="eyebrow">Module 07</span><h3><em>Hideout</em></h3><p>Your robot lives here when it's resting.</p></div></article>
      </div>
      <div className="wrap"><div className="railbar"><i data-bar="modRail" /></div></div>
    </section>
    <section className="chapter" aria-labelledby="proofH">
      <div className="wrap">
        <div className="chap-head"><b>04</b><span>Real homes</span><span id="proofH">Bengaluru families</span></div>
        <div className="split-head"><h2 className="h2">Homes, and the <em>people</em> in them</h2><div className="side"><p className="lead">Real Bengaluru homes we have designed, built and handed over.</p><a className="btn btn-line" href="/new/projects/">All projects <i /></a></div></div>
        <div className="stories"><a className="story" href="/new/blog/akhil-bhoo-aabharana-home-interior-bengaluru/"><div className="story-m"><img style={{objectPosition: '80% 40%'}} src="/assets/photos/akhil-home-project-cover-800.webp" srcSet="/assets/photos/akhil-home-project-cover-800.webp 800w" sizes="(max-width:760px) 80vw, 25vw" width={800} height={418} alt="Mr. Akhil, HUB Interior homeowner, at his home Bhoo Aabharana" loading="lazy" decoding="async" /></div><span className="eyebrow">Full home · Bengaluru</span><h3>Mr. Akhil's Bhoo Aabharana</h3></a><a className="story" href="/new/blog/rijul-azizam-home-interior-bengaluru/"><div className="story-m"><img style={{objectPosition: '50% 40%'}} src="/assets/photos/rijul-home-living-tv-wall-800.webp" srcSet="/assets/photos/rijul-home-living-tv-wall-800.webp 800w" sizes="(max-width:760px) 80vw, 25vw" width={800} height={800} alt="Living room with floating TV unit, Rijul home by HUB" loading="lazy" decoding="async" /></div><span className="eyebrow">Full home · Bengaluru</span><h3>The Rijul Azizam home</h3></a><a className="story" href="/new/projects/"><div className="story-m"><img style={{objectPosition: '50% 40%'}} src="/assets/photos/allen-home-tv-unit-800.webp" srcSet="/assets/photos/allen-home-tv-unit-800.webp 640w" sizes="(max-width:760px) 80vw, 25vw" width={640} height={800} alt="TV unit with wood and lit shelves, Serenity Heights by HUB" loading="lazy" decoding="async" /></div><span className="eyebrow">Apartment · Bengaluru</span><h3>Allen &amp; Ann, Serenity Heights</h3></a><a className="story" href="/new/projects/"><div className="story-m"><img style={{objectPosition: '50% 40%'}} src="/assets/photos/hub-interior-customers-george-800.webp" srcSet="/assets/photos/hub-interior-customers-george-800.webp 800w" sizes="(max-width:760px) 80vw, 25vw" width={800} height={800} alt="HUB Interior customers Mr. and Mrs. George in their kitchen" loading="lazy" decoding="async" /></div><span className="eyebrow">Villa · Bengaluru</span><h3>The Georges, Royal Tulip</h3></a></div>
      </div>
      <div className="partners" aria-label="Brand partners"><div className="partners-row"><img src="/assets/partners/partner-asian-paints.png" alt="Asian Paints" style={{height: 30}} loading="lazy" width={597} height={111} /><img src="/assets/partners/partner-blum.png" alt="Blum" style={{height: 36}} loading="lazy" width={600} height={163} /><img src="/assets/partners/partner-hettich.png" alt="Hettich" style={{height: 46}} loading="lazy" width={403} height={246} /><img src="/assets/partners/partner-ebco.png" alt="Ebco" style={{height: 54}} loading="lazy" width={403} height={300} /><img src="/assets/partners/partner-faber.png" alt="Faber" style={{height: 32}} loading="lazy" width={600} height={128} /><img src="/assets/partners/partner-elica.png" alt="Elica" style={{height: 46}} loading="lazy" width={600} height={210} /><img src="/assets/partners/partner-rehau.png" alt="Rehau" style={{height: 34}} loading="lazy" width={523} height={168} /><img src="/assets/partners/partner-asian-paints.png" alt="Asian Paints" style={{height: 30}} loading="lazy" width={597} height={111} /><img src="/assets/partners/partner-blum.png" alt="Blum" style={{height: 36}} loading="lazy" width={600} height={163} /><img src="/assets/partners/partner-hettich.png" alt="Hettich" style={{height: 46}} loading="lazy" width={403} height={246} /><img src="/assets/partners/partner-ebco.png" alt="Ebco" style={{height: 54}} loading="lazy" width={403} height={300} /><img src="/assets/partners/partner-faber.png" alt="Faber" style={{height: 32}} loading="lazy" width={600} height={128} /><img src="/assets/partners/partner-elica.png" alt="Elica" style={{height: 46}} loading="lazy" width={600} height={210} /><img src="/assets/partners/partner-rehau.png" alt="Rehau" style={{height: 34}} loading="lazy" width={523} height={168} /></div></div>
      <p className="plabel">Our material, hardware and appliance partners</p>
    </section>
    <section className="chapter" id="where" aria-labelledby="whereH" style={{paddingTop: 96}}>
      <div className="wrap">
        <div className="chap-head"><b>05</b><span>Bangalore</span><span>Visit us</span></div>
        <div className="mapwrap">
          <div style={{display: 'grid', gap: 36}}>
            <h2 className="h2 split" id="whereH">Three experience centres in <em>Bengaluru</em></h2>
            <ul className="places" id="places">
              <li><button type="button" data-p={0} aria-current="true">HBR Layout</button></li>
              <li><button type="button" data-p={1}>JP Nagar</button></li>
              <li><button type="button" data-p={2}>Sarjapur Road</button></li>
            </ul>
            <a className="btn btn-line" href="/new/experience-centres/">Addresses &amp; directions <i /></a>
          </div>
          <div className="map" id="map" aria-hidden="true">
            <svg viewBox="0 0 600 600">
              <ellipse className="ring" cx={300} cy={300} rx={215} ry={200} />
              <path className="road" d="M40 120 C180 180 260 230 300 300 S420 430 560 520" />
              <path className="road" d="M60 470 C170 400 230 360 300 300 S430 170 540 90" />
              <path className="road" d="M300 20 C290 140 300 220 300 300 S310 470 300 590" />
              <path className="road" d="M20 300 C140 290 220 300 300 300 S470 310 590 290" />
              <path className="road" d="M120 40 C200 160 380 160 470 60" />
              <path className="road" d="M110 560 C220 440 400 450 500 560" />
              <path className="road" d="M430 250 C470 330 500 380 520 470" />
              <path className="road" d="M180 380 C230 430 260 470 270 560" />
            </svg>
            <div className="peek" id="peek"><img src="/assets/m/p_lobby.webp" alt="" loading="lazy" width={1600} height={900} /></div>
          </div>
        </div>
      </div>
    </section>
    <section className="req req-reel" id="visit" aria-labelledby="bookH">
      <div className="side reel"><video data-autoplay data-src="/assets/v/hub-quote-reel.mp4" data-poster="/assets/v/hub-quote-reel-poster.jpg" muted loop playsInline preload="none" aria-label="Get your HUB quote on WhatsApp in 5 minutes" />
        <div className="t"><h2 className="display" id="bookH">Plan your <em>home</em></h2></div></div>
      <form id="form" name="lead" method="post" action="/new/home1/" data-lead noValidate><input type="hidden" name="form-name" defaultValue="lead" /><input type="hidden" name="source" defaultValue="page form" /><input type="hidden" name="page" defaultValue="" /><p className="hp-field"><label>Leave this empty <input name="bot-field" tabIndex={-1} autoComplete="off" /></label></p><div id="formBody" className="form-body" style={{display: 'grid', gap: 30}}><h2 className="display form-h">Plan your <em>home</em></h2><p className="form-intro">A HUB designer calls you back the same day.</p><div className="fields">
            <div className="f line"><label htmlFor="fName">Name</label><input id="fName" name="name" maxLength={80} required autoComplete="name" /></div>
            <div className="f line"><label htmlFor="fEmail">Email</label><input id="fEmail" name="email" maxLength={120} type="email" required autoComplete="email" /></div>
            <div className="f line"><label htmlFor="fPhone">Phone number</label><input id="fPhone" name="phone" type="tel" maxLength={14} required inputMode="tel" autoComplete="tel" /></div>
            <div className="f line"><label htmlFor="fPin">Property pincode (Bengaluru)</label><input id="fPin" name="pincode" required inputMode="numeric" maxLength={6} autoComplete="postal-code" /></div>
            <div className="f line full"><label htmlFor="fBudget">Budget for your home interiors</label><select id="fBudget" name="budget" required><option value="">Choose</option><option>₹4 - 6 Lakhs</option><option>₹6 - 8 Lakhs</option><option>₹8 - 10 Lakhs</option><option>₹10+ Lakhs</option></select></div>
          </div><p className="form-status" role="status" /><div className="form-foot"><button className="btn btn-gold" type="submit">Submit <i /></button><span className="small">By submitting, you agree to our privacy policy.</span></div></div>
        <div id="thanks" className="form-thanks" hidden style={{display: 'grid', gap: 14}}><span className="eyebrow" style={{color: 'var(--gold-l)'}}>Request received</span><h3 className="display" style={{margin: 0}}>Thank <em style={{color: 'var(--gold-l)'}}>you</em></h3><p className="lead" style={{color: 'rgba(243,236,226,.72)'}}>A HUB designer will call you shortly.</p></div></form></section>
    <section className="chapter" id="journal" aria-labelledby="jH">
      <div className="wrap">
        <div className="chap-head"><b>06</b><span>Journal</span><span>Ideas for your home</span></div>
        <div className="split-head">
          <h2 className="h2 split" id="jH">Ideas for <em>your home</em></h2>
          <div className="side"><div className="arrows"><button className="arrow" type="button" data-dir={-1} data-rail="jRail" aria-label="Previous"><svg viewBox="0 0 16 16"><path d="M10 3 5 8l5 5" /></svg></button><button className="arrow" type="button" data-dir={1} data-rail="jRail" aria-label="Next"><svg viewBox="0 0 16 16"><path d="m6 3 5 5-5 5" /></svg></button></div></div>
        </div>
      </div>
      <div className="rail t3-rail" id="jRail">
        <a className="t3" href="/new/blog/akhil-bhoo-aabharana-home-interior-bengaluru/"><div className="t3-m"><img src="/assets/photos/akhil-home-living-room-false-ceiling-800.webp" srcSet="/assets/photos/akhil-home-living-room-false-ceiling-800.webp 640w" sizes="(max-width:760px) 72vw, 360px" width={640} height={800} alt="Living room with geometric false ceiling and marble TV wall, by HUB" loading="lazy" decoding="async" /></div><div className="t3-blur" /><div className="t3-txt"><span className="eyebrow">Project story · 6 min</span><h3>Mr. Akhil's Bhoo Aabharana: A Calm, Minimal Home in Bengaluru</h3><span className="t3-btn">Read the story</span></div></a>
        <a className="t3" href="/new/blog/rijul-azizam-home-interior-bengaluru/"><div className="t3-m"><img src="/assets/photos/rijul-home-living-tv-wall-800.webp" srcSet="/assets/photos/rijul-home-living-tv-wall-800.webp 800w" sizes="(max-width:760px) 72vw, 360px" width={800} height={800} alt="Living room with floating TV unit, Rijul home by HUB" loading="lazy" decoding="async" /></div><div className="t3-blur" /><div className="t3-txt"><span className="eyebrow">Project story · 6 min</span><h3>Inside Mr. &amp; Mrs. Rijul Azizam's Black-and-White Bengaluru Home</h3><span className="t3-btn">Read the story</span></div></a>
        <a className="t3" href="/new/blog/l-shaped-vs-u-shaped-vs-island-kitchen/"><div className="t3-m"><img src="/assets/photos/kitchen-island-with-bar-stools-1600.webp" srcSet="/assets/photos/kitchen-island-with-bar-stools-800.webp 800w, /assets/photos/kitchen-island-with-bar-stools-1600.webp 1600w" sizes="(max-width:760px) 72vw, 360px" width={1600} height={1200} alt="Kitchen island with bar stools and tall units" loading="lazy" decoding="async" /></div><div className="t3-blur" /><div className="t3-txt"><span className="eyebrow">Kitchen guide · 5 min</span><h3>L-Shaped vs U-Shaped vs Island Kitchen: Which Layout Suits You?</h3><span className="t3-btn">Read the story</span></div></a>
        <a className="t3" href="/new/blog/wardrobe-design-ideas-2026/"><div className="t3-m"><img src="/assets/photos/white-wardrobe-lit-interior-800.webp" srcSet="/assets/photos/white-wardrobe-lit-interior-800.webp 533w" sizes="(max-width:760px) 72vw, 360px" width={533} height={800} alt="White wardrobe with lit interior" loading="lazy" decoding="async" /></div><div className="t3-blur" /><div className="t3-txt"><span className="eyebrow">Wardrobe ideas · 5 min</span><h3>7 Wardrobe Design Ideas for 2027 (That Make Mornings Easier)</h3><span className="t3-btn">Read the story</span></div></a>
        <a className="t3" href="/new/blog/kitchen-design-trends-2026/"><div className="t3-m"><img src="/assets/photos/blue-pink-modular-kitchen-1600.webp" srcSet="/assets/photos/blue-pink-modular-kitchen-800.webp 800w, /assets/photos/blue-pink-modular-kitchen-1600.webp 1600w" sizes="(max-width:760px) 72vw, 360px" width={1600} height={1600} alt="Blue and pink modular kitchen with copper hood" loading="lazy" decoding="async" /></div><div className="t3-blur" /><div className="t3-txt"><span className="eyebrow">Kitchen trends · 5 min</span><h3>7 Modular Kitchen Design Trends for 2027</h3><span className="t3-btn">Read the story</span></div></a>
      </div>
      <div className="wrap"><div className="railbar"><i data-bar="jRail" /></div></div>
    </section>
    <section className="chapter" aria-labelledby="fH" style={{paddingTop: 0}}>
      <div className="wrap">
        <div className="chap-head"><b>07</b><span>Questions</span><span>Answered</span></div>
        <div className="faq">
          <h2 className="h2 split" id="fH">Before you <em>begin</em></h2>
          <div className="qa"><details><summary>How long does HUB Interior take to complete a home?<i /></summary><p>HUB delivers interiors in 34 days* from design sign-off. Your designer confirms the dates in writing before work starts.</p></details><details><summary>What warranty does HUB give?<i /></summary><p>Every HUB home comes with a 15-year warranty. Your designer explains what it covers.</p></details><details><summary>Can I pay in EMI?<i /></summary><p>Yes. HUB offers zero-cost EMI on interiors.</p></details><details><summary>What does a full-home interior include?<i /></summary><p>Design and 3D views, modular kitchen, wardrobes, TV and pooja units, false ceiling, lighting and finishes, built and installed by one HUB team.</p></details><details><summary>Where can I see HUB kitchens and finishes?<i /></summary><p>At our experience centres in HBR Layout, JP Nagar and Sarjapur Road, Bengaluru.</p></details></div>
        </div>
      </div>
    </section>
  </main>
  <div className="lb" id="lb" role="dialog" aria-label="Film" aria-hidden="true"><video id="lbv" playsInline controls /><button type="button" id="lbClose">Close</button></div>
</div>
    </>
  );
}
