/*
 * HUB Interior – offer pop-up ("Book a free consultation"), loaded on every page
 *
 * To change the offer (for example for a festival): edit OFFER below and
 * put the new picture in assets/photos/. Set show to false to switch it off.
 * The pop-up opens once per visit, a few seconds after the page opens.
 * The form is sent by sendLead() in site.js, like every other form.
 */
(function () {
  "use strict";

  const OFFER = {
    show: true,
    delay: 6000, // milliseconds after the page opens
    image: "assets/photos/diwali-living-dining-diyas-1600.webp",
    eyebrow: "This Diwali",
    headline: "Book your home interiors",
    left: { label: "Get", big: "25%", small: "off" },
    right: { label: "Free furniture worth", big: "₹2 Lakh" },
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
  const BUDGETS = ["4 - 6 Lakhs", "6 - 8 Lakhs", "8 - 10 Lakhs", "10+ Lakhs"];

  // Pages where the pop-up should not appear (people come here for other reasons).
  const QUIET_PAGES = /\/(careers|life-at-hub|privacy|franchise)\//;

  if (!OFFER.show || QUIET_PAGES.test(location.pathname)) return;
  if (sessionStorage.getItem("hubPop")) return;

  // <html data-root="../"> tells inner pages where the site root is.
  const root = document.documentElement.dataset.root || "";

  // All text below comes from OFFER and BUDGETS above (never from the visitor), so innerHTML is safe here.
  const box = document.createElement("div");
  box.className = "hpop";
  box.setAttribute("role", "dialog");
  box.setAttribute("aria-modal", "true");
  box.setAttribute("aria-labelledby", "popT");
  box.innerHTML = `
    <div class="hpop-card dv">
      <button class="hpop-x" type="button" aria-label="Close">×</button>
      <div class="dv-ban">
        <div class="dv-top">
          <p class="dv-eyebrow"><i></i><span>${OFFER.eyebrow}</span><i></i></p>
          <p class="dv-h">${OFFER.headline}</p>
          <div class="dv-deal">
            <div class="dv-col"><span class="dv-lbl">${OFFER.left.label}</span><strong class="dv-num">${OFFER.left.big}<em>${OFFER.left.small}</em></strong></div>
            <div class="dv-mid"><i>+</i></div>
            <div class="dv-col"><span class="dv-lbl">${OFFER.right.label}</span><strong class="dv-num">${OFFER.right.big}</strong></div>
          </div>
        </div>
        <div class="dv-img"><img src="${root + OFFER.image}" alt="" loading="lazy"><small>${OFFER.terms}</small></div>
      </div>
      <form class="hpop-f" novalidate>
        <h2 id="popT">${OFFER.title}</h2>
        <input type="hidden" name="form-name" value="lead">
        <input type="hidden" name="source" value="offer pop-up">
        <p class="hp-field"><label>Leave this empty <input name="bot-field" tabindex="-1" autocomplete="off"></label></p>
        <input name="name" required maxlength="80" autocomplete="name" placeholder="Name *" aria-label="Name">
        <input name="email" required type="email" maxlength="120" autocomplete="email" placeholder="Email *" aria-label="Email">
        <div class="dv-ph"><span>+91</span><input name="phone" required type="tel" inputmode="tel" maxlength="14" autocomplete="tel" placeholder="Phone number *" aria-label="Phone number"></div>
        <input name="pincode" required inputmode="numeric" maxlength="6" autocomplete="postal-code" placeholder="Property pincode (Bengaluru) *" aria-label="Property pincode">
        <select name="budget" required aria-label="Budget">
          <option value="">Budget for your home interiors *</option>
          ${BUDGETS.map((budget) => `<option>₹${budget}</option>`).join("")}
        </select>
        <button class="btn btn-red" type="submit">Submit</button>
        <p class="form-status" role="status"></p>
        <small>${OFFER.note}</small>
        <p class="hpop-ok" hidden>Thank you. A HUB designer will call you shortly.</p>
      </form>
    </div>`;

  function close() {
    box.classList.remove("on");
    sessionStorage.setItem("hubPop", "1");
    setTimeout(() => box.remove(), 500);
  }

  box.addEventListener("click", (event) => {
    if (event.target === box || event.target.closest(".hpop-x")) close();
  });
  addEventListener("keydown", (event) => {
    if (event.key === "Escape") close();
  });

  const form = box.querySelector("form");
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const sent = await window.HUB.sendLead(form);
    if (!sent) return;
    form.querySelectorAll("input, select, button, small, .dv-ph").forEach((element) => (element.hidden = true));
    form.querySelector(".hpop-ok").hidden = false;
    setTimeout(close, 2600);
  });

  setTimeout(() => {
    document.body.appendChild(box);
    requestAnimationFrame(() => box.classList.add("on"));
    if (innerWidth > 760) box.querySelector("input[name=name]").focus({ preventScroll: true });
  }, OFFER.delay);
})();
