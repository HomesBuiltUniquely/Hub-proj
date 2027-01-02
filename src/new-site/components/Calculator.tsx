import { getCalculator } from "@/new-site/lib/settings";

/*
  Interior cost calculator, seven steps like the current hubinterior.com calculator, with a picture
  on every choice:
    1 Home type  2 Rooms  3 Wardrobe (door type + height)  4 Kitchen (layout + size + units)
    5 Other units  6 Material and finish  7 Your details  -> the estimate.
  Steps 3 and 4 are skipped when no bedroom or kitchen is picked.
  The markup is rendered here; /assets/js/calculator.js runs the steps, the maths, the ticks and sounds.
  Prices and factors live in content/new-site/settings/calculator.json (editable without code).
*/

type Pic = { id: string; label: string; line?: string; img?: string; points?: string[] };

function PicCards({ name, items, multi = false, cols = 4 }: { name: string; items: Pic[]; multi?: boolean; cols?: number }) {
  return (
    <div className={`calc-pics c${cols}`}>
      {items.map((it) => (
        <label className="calc-pic" key={it.id}>
          <input type={multi ? "checkbox" : "radio"} name={name} value={it.id} />
          <span className="calc-pic-in">
            {it.img && <img src={it.img} alt="" width={640} height={480} loading="lazy" decoding="async" />}
            <b>{it.label}</b>
            {it.line && <small>{it.line}</small>}
            {it.points && it.points.length > 0 && (
              <ul>
                {it.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
            )}
          </span>
        </label>
      ))}
    </div>
  );
}

function Chips({ name, items }: { name: string; items: { id: string; label: string }[] }) {
  return (
    <div className="calc-chips">
      {items.map((it) => (
        <label key={it.id} className="calc-chip">
          <input type="radio" name={name} value={it.id} />
          <span>{it.label}</span>
        </label>
      ))}
    </div>
  );
}

export const CALC_STEPS = ["Home", "Rooms", "Wardrobe", "Kitchen", "Other units", "Finish", "Details"];

export default function Calculator() {
  const c = getCalculator();
  const k = c.kitchen;
  const w = c.wardrobe;
  const m = c.materials;

  return (
    <div className="calc" id="calc" data-step="0">
      <script type="application/json" id="calcData" dangerouslySetInnerHTML={{ __html: JSON.stringify(c) }} />

      {/* 0. Start: the steps open only after "Calculate your cost" */}
      <div className="calc-start" data-pane="0">
        <div className="calc-start-pics" aria-hidden="true">
          <img src="/assets/calc/start-1.webp" alt="" width={720} height={960} loading="lazy" decoding="async" />
          <img src="/assets/calc/start-2.webp" alt="" width={720} height={960} loading="lazy" decoding="async" />
          <img src="/assets/calc/start-3.webp" alt="" width={720} height={960} loading="lazy" decoding="async" />
        </div>
        <div className="calc-start-txt">
          <p className="calc-q">What will your home cost?</p>
          <ul className="calc-start-list">
            <li>Seven quick steps, with a picture for every choice</li>
            <li>Rooms, wardrobes, kitchen, units, board and finish</li>
            <li>A starting estimate in about a minute</li>
          </ul>
          <button type="button" className="btn btn-red calc-go" id="calcGo">
            Calculate your cost <i />
          </button>
          <p className="calc-small">Free. Prices as of November 2026. A HUB designer then gives you an exact quote.</p>
        </div>
      </div>

      <div className="calc-progress" aria-hidden="true">
        <span id="calcBar" />
      </div>
      <ol className="calc-steps" aria-label="Steps">
        {CALC_STEPS.map((label, i) => (
          <li key={label} data-n={i + 1}>
            <span className="calc-dot">{i + 1}</span>
            <span className="calc-sl">{label}</span>
          </li>
        ))}
      </ol>

      {/* 1. Home type */}
      <fieldset className="calc-pane" data-pane="1" hidden>
        <legend className="calc-q">Select your home type</legend>
        <p className="calc-hint">We suggest the rooms for it next. You can change them.</p>
        <PicCards name="home" cols={3} items={c.homes.map((h) => ({ id: h.id, label: h.label, img: h.img, line: h.line }))} />
      </fieldset>

      {/* 2. Rooms */}
      <fieldset className="calc-pane" data-pane="2" hidden>
        <legend className="calc-q">Which rooms would you like to design?</legend>
        <p className="calc-hint">Set the number of each. Zero leaves a room out.</p>
        <ul className="calc-rooms">
          {c.rooms.map((r) => (
            <li key={r.id} data-room={r.id} data-max={r.max}>
              {r.img && <img src={r.img} alt="" width={640} height={480} loading="lazy" decoding="async" />}
              <span className="calc-rl">
                <b>{r.label}</b>
                <small>{r.covers}</small>
              </span>
              <span className="calc-count">
                <button type="button" data-d="-1" aria-label={`Fewer: ${r.label}`}>
                  −
                </button>
                <output aria-live="polite">0</output>
                <button type="button" data-d="1" aria-label={`More: ${r.label}`}>
                  +
                </button>
              </span>
            </li>
          ))}
        </ul>
      </fieldset>

      {/* 3. Wardrobe */}
      {w && (
        <fieldset className="calc-pane" data-pane="3" hidden>
          <legend className="calc-q">Select wardrobe type</legend>
          <p className="calc-hint">Pick the doors you like. Your designer can mix them later.</p>
          <PicCards name="wtype" items={w.types} cols={3} />
          <p className="calc-sub">Height, floor to top</p>
          <Chips name="wheight" items={w.heights} />
        </fieldset>
      )}

      {/* 4. Kitchen */}
      {k && (
        <fieldset className="calc-pane" data-pane="4" hidden>
          <legend className="calc-q">Select the layout of your kitchen</legend>
          <p className="calc-hint">Pick the shape closest to your kitchen.</p>
          <PicCards name="klayout" items={k.layouts} cols={5} />
          <p className="calc-sub">Kitchen size</p>
          <div className="calc-sizes4">
            {k.sizes.map((z) => (
              <label key={z.id} className="calc-size">
                <input type="radio" name="ksize" value={z.id} />
                <span>
                  <b>{z.label}</b>
                  <small>{z.line}</small>
                </span>
              </label>
            ))}
          </div>
          <p className="calc-sub">Units you need (pick any)</p>
          <PicCards name="kunit" items={k.units} multi />
        </fieldset>
      )}

      {/* 5. Other units */}
      {c.others && (
        <fieldset className="calc-pane" data-pane="5" hidden>
          <legend className="calc-q">Choose other units</legend>
          <p className="calc-hint">Pick any you would like. Leave all empty to skip.</p>
          <PicCards name="other" items={c.others} multi />
        </fieldset>
      )}

      {/* 6. Material and finish */}
      {m && (
        <fieldset className="calc-pane" data-pane="6" hidden>
          <legend className="calc-q">Select material and finish</legend>
          <p className="calc-hint">The board inside the cabinets, and the finish you see and touch.</p>
          <p className="calc-sub">Board</p>
          <PicCards name="board" items={m.boards} />
          <p className="calc-sub">Finish</p>
          <PicCards name="finish" items={m.finishes} cols={3} />
        </fieldset>
      )}

      {/* 7. Details (the estimate is sent to the lead API with the answers) */}
      <form className="calc-pane" data-pane="7" id="calcForm" noValidate hidden>
        <p className="calc-q">Get your free estimate</p>
        <p className="calc-hint">Tell us where to send it. A HUB designer calls you to refine it. No spam.</p>
        <p className="calc-picked" id="calcPicked" />
        <p className="hp-field">
          <label>
            Leave this empty <input name="bot-field" tabIndex={-1} autoComplete="off" />
          </label>
        </p>
        <div className="calc-fields">
          <label className="calc-f">
            <span>Name</span>
            <input name="name" maxLength={80} required autoComplete="name" />
          </label>
          <label className="calc-f">
            <span>Mobile number</span>
            <input name="phone" type="tel" maxLength={14} required inputMode="tel" autoComplete="tel" />
          </label>
          <label className="calc-f">
            <span>Email (optional)</span>
            <input name="email" type="email" maxLength={120} autoComplete="email" />
          </label>
          <label className="calc-f">
            <span>Property pincode (Bengaluru)</span>
            <input name="pincode" inputMode="numeric" maxLength={6} required autoComplete="postal-code" />
          </label>
          <label className="calc-check">
            <input type="checkbox" name="whatsapp" value="yes" defaultChecked />
            <span>Send my estimate on WhatsApp</span>
          </label>
        </div>
        <p className="calc-err" role="alert" />
        <p className="calc-small">
          By continuing you agree to our <a href="/new/privacy/">privacy policy</a>.
        </p>
      </form>

      {/* Result */}
      <div className="calc-result" data-pane="8" hidden>
        <div className="ok-holder" />
        <p className="calc-eyebrow">Your starting estimate</p>
        <p className="calc-big" aria-live="polite">
          <span id="calcLow">₹0</span>
          <span className="calc-to">–</span>
          <span id="calcHigh">₹0 lakh</span>
        </p>
        <p className="calc-for" id="calcFor" />
        <table className="calc-break">
          <caption>What it covers</caption>
          <tbody id="calcRows" />
        </table>
        <p className="calc-sub">Compare finishes</p>
        <div className="calc-compare" id="calcCompare" />
        <p className="calc-note">
          {c.note.replace(/ Calibrated.*$/, "")} A designer gives you an exact, item-by-item quote after measuring your home.
        </p>
        <div className="calc-cta">
          <a className="btn btn-red" href="/new/home1/#visit" data-consult="">
            Book free consultation <i />
          </a>
          <button type="button" className="btn btn-line" id="calcRestart">
            Change answers
          </button>
        </div>
      </div>

      <div className="calc-nav">
        <button type="button" className="calc-back" id="calcBack" hidden>
          Back
        </button>
        <button type="button" className="btn btn-red calc-next" id="calcNext" disabled>
          Next <i />
        </button>
      </div>
    </div>
  );
}

/* The calculator in a pop-up window, opened by any button with data-calc-open (home page, landing page). */
export function CalcModal() {
  return (
    <div className="calc-modal" id="calcModal" role="dialog" aria-modal="true" aria-label="Interior cost calculator" hidden>
      <div className="calc-modal-in">
        <button type="button" className="calc-modal-x" data-calc-close="" aria-label="Close the calculator">
          ×
        </button>
        <Calculator />
      </div>
    </div>
  );
}
