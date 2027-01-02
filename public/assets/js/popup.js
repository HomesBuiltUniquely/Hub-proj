/*
 * HUB Interior – offer pop-up ("Book a free consultation"), loaded on every page
 *
 * To change the offer (for example for a festival or sale): edit OFFER below, or the
 * offer in the admin screen, and put the new picture in assets/photos/. Set show to false to switch it off.
 * Leave right.big empty for a single offer (e.g. "Flat 25% off"); fill it for two offers side by side.
 * "until" is the last day of the offer (YYYY-MM-DD, India time): after that day the pop-up stops showing.
 * "valid" is the small line under the offer, e.g. "Valid till 31 December 2026".
 * The pop-up opens a few seconds after the website opens, and again every 3 minutes after it is closed
 * (also across pages). It stops for the visit once the person has sent the form.
 * The form is sent by sendLead() in site.js, like every other form.
 */
(function () {
  "use strict";

  const OFFER = {
    show: true,
    delay: 3000, // milliseconds after the website opens
    every: 180000, // show again this long after it was closed (3 minutes)
    image: "assets/photos/offer-black-friday-kitchen-1600.webp",
    until: "2026-12-31", // last day of the offer; empty = no end date
    eyebrow: "Black Friday Sale",
    headline: "Book your home interiors",
    left: { label: "Flat", big: "25%", small: "off" },
    right: { label: "", big: "" }, // empty = single offer
    valid: "Valid till 31 December 2026",
    terms: "*T&C apply",
    title: "Fill your details to unlock the offer",
    note: "By submitting, you agree to our Privacy Policy and Terms & Conditions.",
  };
  // Settings saved in the admin screen replace the defaults above.
  // Every value is escaped, because it is placed into the page as HTML further down.
  const saved = document.getElementById("hub-offer");
  if (saved) {
    const esc = (value) =>
      typeof value === "string"
        ? value.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c])
        : value && typeof value === "object"
          ? Object.fromEntries(Object.entries(value).map(([k, v]) => [k, esc(v)]))
          : value;
    try {
      Object.assign(OFFER, esc(JSON.parse(saved.textContent)));
      OFFER.image = String(OFFER.image || "").replace(/^\//, "");
    } catch (error) {
      /* keep the defaults */
    }
  }

  // Offer over? After the "until" day (end of day, India time) the pop-up no longer opens by itself,
  // and the consultation buttons open the form without the offer banner.
  let expired = false;
  if (OFFER.until && /^\d{4}-\d{2}-\d{2}$/.test(OFFER.until)) {
    const end = new Date(OFFER.until + "T23:59:59+05:30");
    if (Date.now() > end.getTime()) {
      expired = true;
      OFFER.show = false;
    }
  }

  // Pages where the pop-up should not appear (people come here for other reasons).
  const QUIET_PAGES = /\/(book-free-consultation|careers|life-at-hub|privacy|franchise)\//;

  // <html data-root="../"> tells inner pages where the site root is.
  const root = document.documentElement.dataset.root || "";

  // One offer (e.g. "Flat 25% off") or two offers side by side with a "+" between them.
  const left = OFFER.left || {};
  const right = OFFER.right || {};
  const leftCol = `<div class="dv-col"><span class="dv-lbl">${left.label || ""}</span><strong class="dv-num">${left.big || ""}${left.small ? `<em>${left.small}</em>` : ""}</strong></div>`;
  const deal = right.big
    ? `<div class="dv-deal">${leftCol}<div class="dv-mid"><i>+</i></div><div class="dv-col"><span class="dv-lbl">${right.label || ""}</span><strong class="dv-num">${right.big}</strong></div></div>`
    : `<div class="dv-deal dv-solo">${leftCol}</div>`;

  // All text below comes from OFFER above (never from the visitor), so innerHTML is safe here.
  const box = document.createElement("div");
  box.className = "hpop";
  box.setAttribute("role", "dialog");
  box.setAttribute("aria-modal", "true");
  box.setAttribute("aria-labelledby", "popT");
  box.innerHTML = `
    <div class="hpop-card dv${expired ? " dv-plain" : ""}">
      <button class="hpop-x" type="button" aria-label="Close">×</button>
      ${expired ? "" : `<div class="dv-ban">
        <div class="dv-top">
          <p class="dv-eyebrow"><i></i><span>${OFFER.eyebrow}</span><i></i></p>
          <p class="dv-h">${OFFER.headline}</p>
          ${deal}
          ${OFFER.valid ? `<p class="dv-valid">${OFFER.valid}</p>` : ""}
        </div>
        <div class="dv-img"><img src="${root + OFFER.image}" alt="" loading="lazy"><small>${OFFER.terms}</small></div>
      </div>`}
      <form class="hpop-f" novalidate>
        <h2 id="popT">${expired ? "Book your free consultation" : OFFER.title}</h2>
        <input type="hidden" name="form-name" value="lead">
        <input type="hidden" name="source" value="offer pop-up">
        <p class="hp-field"><label>Leave this empty <input name="bot-field" tabindex="-1" autocomplete="off"></label></p>
        <input name="name" required maxlength="80" autocomplete="name" placeholder="Name *" aria-label="Name">
        <div class="dv-ph"><span>+91</span><input name="phone" required type="tel" inputmode="tel" maxlength="14" autocomplete="tel" placeholder="Phone number *" aria-label="Phone number"></div>

        <input name="pincode" required inputmode="numeric" maxlength="6" autocomplete="postal-code" placeholder="Property pincode (Bengaluru) *" aria-label="Property pincode">
        <fieldset class="hpop-budget"><legend>Your budget *</legend>
          <label><input type="radio" name="budget" value="₹4–6 Lakh" required><span>₹4–6 Lakh</span></label>
          <label><input type="radio" name="budget" value="₹6–8 Lakh"><span>₹6–8 Lakh</span></label>
          <label><input type="radio" name="budget" value="₹8–12 Lakh"><span>₹8–12 Lakh</span></label>
          <label><input type="radio" name="budget" value="₹12 Lakh+"><span>₹12 Lakh+</span></label>
        </fieldset>
        <button class="btn btn-red" type="submit">Submit</button>
        <p class="form-status" role="status"></p>
        <small>${OFFER.note}</small>
        <div class="hpop-ok" hidden><b>Booking confirmed</b><span>A HUB designer will call you shortly.</span></div>
      </form>
    </div>`;

  // Repeat timer: the time the pop-up was last closed is kept for the visit (sessionStorage),
  // so moving to another page doesn't restart the 3 minutes.
  let timer = 0;
  const EVERY = Number(OFFER.every) >= 30000 ? Number(OFFER.every) : 180000; // never less than 30 seconds
  const leadSent = () => sessionStorage.getItem("hubLeadSent") === "1";
  function schedule(wait) {
    clearTimeout(timer);
    if (!OFFER.show || QUIET_PAGES.test(location.pathname) || leadSent()) return;
    timer = setTimeout(autoOpen, Math.max(wait, 1000));
  }
  function autoOpen() {
    if (leadSent()) return;
    // don't interrupt someone typing in another form, or a tab in the background: try again shortly
    const active = document.activeElement;
    const typing = active && /^(INPUT|TEXTAREA|SELECT)$/.test(active.tagName) && !box.contains(active);
    if (document.hidden || typing || document.body.classList.contains("menu-open")) return schedule(15000);
    if (!box.isConnected) open();
  }
  function close() {
    box.classList.remove("on");
    sessionStorage.setItem("hubPopAt", String(Date.now()));
    setTimeout(() => box.remove(), 500);
    schedule(EVERY);
  }
  function open() {
    if (box.isConnected && box.classList.contains("on")) return;
    // a fresh form each time it opens (it may have been sent before)
    const f = box.querySelector("form");
    f.reset();
    f.querySelectorAll("input, select, button, small, .dv-ph, .hpop-budget").forEach((el) => {
      if (el.type !== "hidden" && !el.closest(".hp-field")) el.hidden = false;
    });
    f.querySelector(".hpop-ok").hidden = true;
    const old = f.querySelector(".ok-mark");
    if (old) old.remove();
    document.body.appendChild(box);
    requestAnimationFrame(() => box.classList.add("on"));
    if (innerWidth > 760) box.querySelector("input[name=name]").focus({ preventScroll: true });
  }
  window.HUB = window.HUB || {};
  window.HUB.openConsult = open;

  // Every "Book free consultation" button opens this pop-up instead of leaving the page.
  // (The landing page itself stays as it is: ads send people there.)
  if (!/\/book-free-consultation\//.test(location.pathname)) {
    document.addEventListener("click", (event) => {
      const link = event.target.closest && event.target.closest('a[href*="/book-free-consultation"], [data-consult]');
      if (!link || event.metaKey || event.ctrlKey || event.shiftKey) return;
      event.preventDefault();
      document.body.classList.remove("menu-open");
      open();
    });
  }

  box.addEventListener("click", (event) => {
    if (event.target === box || event.target.closest(".hpop-x")) close();
  });
  addEventListener("keydown", (event) => {
    if (event.key === "Escape") close();
  });

  const form = box.querySelector("form");
  // picking a budget clears the "Please pick your budget" note
  form.addEventListener("change", (event) => {
    if (event.target.name === "budget") form.querySelector(".form-status").textContent = "";
  });
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const sent = await window.HUB.sendLead(form);
    if (!sent) return;
    sessionStorage.setItem("hubLeadSent", "1"); // they've booked: no more pop-ups this visit
    form.querySelectorAll("input, select, button, small, .dv-ph, .hpop-budget").forEach((element) => (element.hidden = true));
    const ok = form.querySelector(".hpop-ok");
    ok.hidden = false;
    if (window.HUB.success) window.HUB.success(ok);
    setTimeout(close, 3200);
  });

  // The offer opens by itself a few seconds after the website opens, then every 3 minutes
  // after it is closed (not on the quiet pages, and not once the form has been sent).
  const lastClosed = Number(sessionStorage.getItem("hubPopAt") || 0);
  schedule(lastClosed ? lastClosed + EVERY - Date.now() : OFFER.delay);
})();
