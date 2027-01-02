// The floating header and the full-screen menu. Same on every page.
export default function Header() {
  return (
    <>
      <header className="nav" id="nav">
    <button className="menu-btn" id="menuBtn" type="button" aria-expanded="false" aria-controls="menu"><b><span /><span /></b>Menu</button>
    <a className="logo" href="/new/home1/" aria-label="HUB Interior home"><img src="/assets/img/logo_white.png" alt="HUB Interior" width={68} height={17} /></a>
    <a className="inq" aria-label="Get Free Consultation" href="/new/home1/#visit" data-consult=""><span className="inq-l">Get Free Consultation</span><span className="inq-s">Get Free Consultation</span><svg width={14} height={8} viewBox="0 0 14 8" fill="none" stroke="currentColor" strokeWidth={1}><path d="M0 4h13M10 1l3 3-3 3" /></svg></a>
  </header>
  <nav className="menu" id="menu" aria-label="Main">
    <ol>
      <li><a href="/new/home1/">Home</a></li>
      <li><a href="/new/full-home-interiors/">Full-home interiors</a></li>
      <li><a href="/new/rooms/">Rooms &amp; kitchens</a></li>
      <li><a href="/new/renovation/">Renovation</a></li>
      <li><a href="/new/projects/">Projects</a></li>
      <li><a href="/new/blog/">Blog</a></li>
      <li><a href="/new/about/">About</a></li>
      <li><a href="/new/experience-centres/">Contact &amp; visit</a></li>
    </ol>
    <div className="rule" />
    <div className="meta">HBR Layout · JP Nagar · Sarjapur Road</div>
  </nav>
    </>
  );
}
