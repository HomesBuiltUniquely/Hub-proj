// The "Plan your home with a HUB designer" band shown at the end of blog pages.
export default function ConsultBand() {
  return (
    <section className="wrap">
      <div className="band">
        <div>
          <h2>
            Plan your home with a <em>HUB designer</em>
          </h2>
        </div>
        <div style={{ display: "grid", gap: 18 }}>
          <p>Free consultation. See your rooms in 3D and get a clear quote before work starts.</p>
          <div className="ctas">
            <a className="btn btn-red" href="/new/home1/#visit" data-consult="">
              Book a consultation <i></i>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
