/* Pincodes HUB serves (list from the team, 4 Dec 2026). Only these are accepted. */
const HUB_PINS = "560001 560002 560003 560004 560005 560006 560007 560008 560009 560010 560011 560012 560013 560014 560015 560016 560017 560018 560019 560020 560021 560022 560023 560024 560025 560026 560027 560028 560029 560030 560031 560032 560033 560034 560035 560036 560037 560038 560039 560040 560041 560042 560043 560044 560045 560046 560047 560048 560049 560050 560051 560052 560053 560054 560055 560056 560057 560058 560059 560060 560061 560062 560063 560064 560065 560066 560067 560068 560069 560070 560071 560072 560073 560074 560075 560076 560077 560078 560079 560080 560081 560082 560083 560084 560085 560086 560087 560088 560089 560090 560091 560092 560093 560094 560095 560096 560097 560098 560099 560100 560101 560102 560103 560104 560105 560106 560107 560108 560109 560110 560111 560112 560113 560114 560115 560116 560117 560118 560119 560120 561203 562106 562107 562109 562110 562112 562114 562123 562125 562129 562130 562149 562157 562162 563163 635103".split(" ");
window.HUB_PINS = HUB_PINS;
/*
 * HUB Interior – shared script (loaded on every page)
 *
 * Sections in this file:
 *   1. Settings
 *   2. Page start
 *   3. Menu
 *   4. Reveal on scroll + number counters
 *   5. Card rails (drag and arrows)
 *   6. Videos (load and play only when on screen)
 *   7. Forms (check, send, thank you)
 *   8. Gold cursor (desktop mouse only)
 *
 * Plain JavaScript, no libraries and no build step.
 */
(function () {
  "use strict";

  /* ---------- 1. Settings ---------- */

  // LEAD CONNECTION. Full guide: src/new-site/CONNECT-LEADS.md
  // false = preview: forms only go to /api/lead (written to the server log, NOT to the CRM) and no OTP is sent.
  // true  = live: forms use the same server routes as the original website (MSG91 OTP, CRM and email),
  //         then open the same thank-you page, where the Google Ads conversion is counted.
  const LEADS_LIVE = false;
  const ROUTES = {
    preview: "/api/lead/",
    lead: "/api/contact",
    franchise: "/api/franchise-contact",
    otpSend: "/api/send-msg91-otp",
    otpResend: "/api/resend-msg91-otp",
    otpVerify: "/api/verify-msg91-otp",
  };
  const THANK_YOU = { lead: "/Form-Submit-Thank-You", franchise: "/thank-you-franchisee" };
  const OTP_DIGITS = 4; // length of the MSG91 code (the original website's forms use 4)

  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hasMouse = matchMedia("(hover: hover) and (pointer: fine)").matches;

  const $ = (selector, parent = document) => parent.querySelector(selector);
  const $$ = (selector, parent = document) => [...parent.querySelectorAll(selector)];

  /* ---------- 2. Page start ---------- */

  // Always open a page at its top (the browser otherwise restores the old scroll position).
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  if (!location.hash) window.scrollTo(0, 0);

  /* ---------- 3. Menu ---------- */

  const menuButton = $("#menuBtn");

  function setMenu(open) {
    document.body.classList.toggle("menu-open", open);
    if (menuButton) menuButton.setAttribute("aria-expanded", String(open));
  }

  if (menuButton) {
    menuButton.addEventListener("click", () => setMenu(!document.body.classList.contains("menu-open")));
    addEventListener("keydown", (event) => {
      if (event.key === "Escape") setMenu(false);
    });
    // Close the menu when a link inside it is chosen.
    $$("#menu a").forEach((link) => link.addEventListener("click", () => setMenu(false)));
  }

  /* ---------- 4. Reveal on scroll + number counters ---------- */

  // Elements with these classes fade in once, when they enter the screen (see ".in" in site.css).
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("in");
        revealObserver.unobserve(entry.target);
        $$("[data-count]", entry.target).forEach(countUp);
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -6% 0px" },
  );
  $$(".split, .fade, .t3, .nums").forEach((element) => revealObserver.observe(element));

  // <b data-count="34">34</b> counts up from 0 to 34. The real number is already in the HTML.
  function countUp(element) {
    const end = Number(element.dataset.count);
    const suffix = element.dataset.suffix || "";
    if (reduceMotion || !Number.isFinite(end)) return;

    const sup = suffix ? document.createElement("sup") : null;
    if (sup) sup.textContent = suffix;
    const startTime = performance.now();

    function frame(now) {
      const progress = Math.min(1, (now - startTime) / 1600);
      const eased = 1 - Math.pow(1 - progress, 4);
      element.textContent = Math.round(end * eased).toLocaleString("en-IN");
      if (sup) element.appendChild(sup);
      if (progress < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  /* ---------- 5b. Phone: arrows below the carousel ---------- */

  // On a phone the carousel arrows sit under the cards instead of next to the heading.
  // The same buttons are moved (so their click handlers keep working) and moved back on a wide screen.
  const phone = matchMedia("(max-width: 759px)");
  const movers = [];
  $$(".arrows").forEach((arrows) => {
    const railButton = arrows.querySelector("[data-rail]");
    const filmControls = arrows.closest(".fctrl");
    let block = arrows;
    let after = null;
    if (railButton) {
      const rail = document.getElementById(railButton.dataset.rail);
      if (!rail) return;
      const bar = rail.nextElementSibling;
      after = bar && bar.querySelector(".railbar") ? bar : rail;
    } else if (filmControls) {
      block = filmControls;
      after = document.getElementById("cfDots");
    }
    if (!after) return;
    const home = document.createComment("arrows");
    block.parentNode.insertBefore(home, block);
    const row = document.createElement("div");
    row.className = "wrap mctl";
    movers.push({ block, home, row, after });
  });
  const placeArrows = () => {
    movers.forEach(({ block, home, row, after }) => {
      if (phone.matches) {
        row.appendChild(block);
        if (!row.isConnected) after.after(row);
      } else if (row.isConnected) {
        home.after(block);
        row.remove();
      }
    });
  };
  placeArrows();
  phone.addEventListener("change", placeArrows);

  /* ---------- 5c. Landing page: hide the sticky booking button near the form or the hero ---------- */
  // On the landing page the header button opens the form on the same page
  if ($(".lp") && $("#lpForm")) $$(".nav .inq").forEach((a) => a.setAttribute("href", "#lpForm"));
  const sticky = $(".lp-sticky");
  if (sticky && "IntersectionObserver" in window) {
    const watched = [$("#lpForm"), $(".lp-copy"), $("#planForm")].filter(Boolean);
    const seen = new Set();
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? seen.add(e.target) : seen.delete(e.target)));
      sticky.classList.toggle("off", seen.size > 0);
    }, { threshold: 0.15 });
    watched.forEach((el) => io.observe(el));
  }

  /* ---------- 5. Card rails (drag and arrows) ---------- */

  // A rail is a row of cards that scrolls sideways. Touch scrolling is native;
  // this adds click-and-drag for the mouse, with a short glide on release.
  $$(".rail, .grail, .nums").forEach((rail) => {
    let dragging = false;
    let startX = 0;
    let startScroll = 0;
    let moved = 0;
    let lastX = 0;
    let lastTime = 0;
    let speed = 0;
    let glideFrame = 0;

    rail.addEventListener("pointerdown", (event) => {
      if (event.pointerType !== "mouse") return;
      cancelAnimationFrame(glideFrame);
      dragging = true;
      moved = 0;
      speed = 0;
      startX = lastX = event.clientX;
      lastTime = performance.now();
      startScroll = rail.scrollLeft;
    });

    addEventListener("pointermove", (event) => {
      if (!dragging) return;
      const distance = event.clientX - startX;
      const now = performance.now();
      moved = Math.max(moved, Math.abs(distance));
      if (moved > 4) rail.classList.add("dragging");
      speed = ((event.clientX - lastX) / Math.max(1, now - lastTime)) * 16;
      lastX = event.clientX;
      lastTime = now;
      rail.scrollLeft = startScroll - distance;
    });

    addEventListener("pointerup", () => {
      if (!dragging) return;
      dragging = false;
      function glide() {
        speed *= 0.92;
        rail.scrollLeft -= speed;
        if (Math.abs(speed) > 0.6) glideFrame = requestAnimationFrame(glide);
        else rail.classList.remove("dragging");
      }
      if (Math.abs(speed) > 1) glideFrame = requestAnimationFrame(glide);
      else setTimeout(() => rail.classList.remove("dragging"), 0);
    });

    // A drag must not count as a click on the card under the mouse.
    rail.addEventListener(
      "click",
      (event) => {
        if (moved > 4) {
          event.preventDefault();
          event.stopPropagation();
        }
      },
      true,
    );
  });

  // Arrow buttons: <button data-rail="railId" data-dir="1"> moves that rail by one card.
  $$("[data-rail]").forEach((button) => {
    button.addEventListener("click", () => {
      const rail = document.getElementById(button.dataset.rail);
      if (!rail) return;
      const card = rail.firstElementChild;
      const step = card ? card.getBoundingClientRect().width + 24 : rail.clientWidth * 0.8;
      rail.scrollBy({ left: step * Number(button.dataset.dir), behavior: "smooth" });
    });
  });

  // Thin progress bar under a rail: <i data-bar="railId">.
  const railBars = $$("[data-bar]")
    .map((bar) => [bar, document.getElementById(bar.dataset.bar)])
    .filter(([, rail]) => rail);

  function updateRailBars() {
    railBars.forEach(([bar, rail]) => {
      const maxScroll = rail.scrollWidth - rail.clientWidth;
      const visible = Math.min(1, rail.clientWidth / rail.scrollWidth);
      const position = maxScroll > 0 ? rail.scrollLeft / maxScroll : 0;
      bar.style.width = visible * 100 + "%";
      bar.style.transform = "translateX(" + position * (1 / visible - 1) * 100 + "%)";
    });
  }
  railBars.forEach(([, rail]) => rail.addEventListener("scroll", updateRailBars, { passive: true }));
  addEventListener("resize", updateRailBars);
  addEventListener("load", updateRailBars);

  // Cards lift a little under the mouse; the rest of the rail goes quiet.
  if (hasMouse) {
    $$(".t3").forEach((card) => {
      const rail = card.closest(".t3-rail");
      card.addEventListener("mouseenter", () => {
        card.classList.add("lift");
        if (rail) rail.classList.add("hovering");
      });
      card.addEventListener("mouseleave", () => card.classList.remove("lift"));
    });
    $$(".t3-rail").forEach((rail) => rail.addEventListener("mouseleave", () => rail.classList.remove("hovering")));
  }

  /* ---------- 6. Videos (load and play only when on screen) ---------- */

  // <video data-src="film.mp4" data-autoplay muted loop playsinline poster="...">
  // The file is fetched only when the video scrolls into view, so it never slows the first load.
  const videoObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const video = entry.target;
        if (entry.isIntersecting) {
          if (!video.src && video.dataset.src) video.src = video.dataset.src;
          if (!reduceMotion) video.play().catch(() => {});
        } else {
          video.pause();
        }
      });
    },
    { threshold: 0.35 },
  );
  $$("video[data-autoplay]").forEach((video) => videoObserver.observe(video));

  // Poster images are also held back until the video is close to the screen:
  // <video data-poster="poster.jpg">.
  const posterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.poster = entry.target.dataset.poster;
        posterObserver.unobserve(entry.target);
      });
    },
    { rootMargin: "600px" }
  );
  $$("video[data-poster]").forEach((video) => posterObserver.observe(video));

  // Reels: the "sound" button unmutes one reel and mutes the others.
  const soundButtons = $$(".reel-snd");
  soundButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const video = $("video", button.closest(".reel"));
      const turnOn = video.muted;
      $$(".reel video").forEach((other) => (other.muted = true));
      soundButtons.forEach((other) => other.setAttribute("aria-pressed", "false"));
      if (turnOn) {
        video.muted = false;
        video.currentTime = 0;
        video.play().catch(() => {});
        button.setAttribute("aria-pressed", "true");
      }
    });
  });

  /* ---------- 7. Forms (check, send, thank you) ---------- */

  // Choice chips (2BHK / 3BHK ...): one pressed at a time; the choice is copied to a hidden field.
  $$(".chips").forEach((group) => {
    const buttons = $$("button", group);
    const field = $("input[type=hidden]", group.parentNode);
    buttons.forEach((button) => {
      button.addEventListener("click", () => {
        buttons.forEach((other) => other.setAttribute("aria-pressed", String(other === button)));
        if (field) field.value = button.textContent.trim();
      });
    });
  });

  const RULES = {
    phone: {
      test: (value) => /^[6-9]\d{9}$/.test(value.replace(/[\s+-]/g, "").replace(/^91(?=\d{10}$)/, "")),
      message: "Enter a 10-digit mobile number.",
    },
    email: { test: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value), message: "Enter a valid email address." },
    pincode: {
      test: (value) => HUB_PINS.includes(value),
      message: "Sorry, we don't serve this pincode yet. Please check it or call us.",
    },
  };

  // Returns the first field that is empty or wrong, with a message; or null when the form is fine.
  function findProblem(form) {
    for (const field of $$("input, select, textarea", form)) {
      if (field.closest("[hidden]")) continue;
      // a required choice (budget pills): one of the group must be picked
      if (field.type === "radio") {
        if (field.required && !form.querySelector(`input[name="${field.name}"]:checked`))
          return { field, message: field.name === "budget" ? "Please pick your budget." : "Please pick one." };
        continue;
      }
      const value = field.value.trim();
      if (field.required && !value) return { field, message: "Please fill in this field." };
      const rule = RULES[field.name];
      if (value && rule && !rule.test(value)) return { field, message: rule.message };
    }
    return null;
  }


  // ---------- Mobile number check by OTP (27 Nov 2026) ----------
  // Before a lead is sent, a code goes to the visitor's mobile by SMS (MSG91, the original website's routes).
  // A small panel opens over the form to type it; the right code returns a signed pass that the form
  // sends with the lead. If OTP is not set up on the server, forms go ahead as before.
  // verifyPhone(form, phone) resolves to the pass, "" when OTP is off, or null when the visitor stops.
  let verified = null; // { phone, pass, until }: one check per visit is enough
  const postJson = (url, body) =>
    fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) }).then((r) =>
      r.json().catch(() => ({ ok: false })),
    );

  // The original routes answer { success, message }; the panel below reads { ok, error, pass }.
  const otpCall = (url, body, failed) =>
    postJson(url, body).then((res) => ({ ok: !!res.success, error: res.message || failed, pass: res.success ? "verified" : "" }));
  const otpSend = (phone, again) => otpCall(again ? ROUTES.otpResend : ROUTES.otpSend, { phone }, "We could not send the code. Please try again.");
  const otpVerify = (phone, otp) => otpCall(ROUTES.otpVerify, { phone, otp }, "That code is not right. Please try again.");
  function verifyPhone(form, rawPhone) {
    if (!LEADS_LIVE) return Promise.resolve("");
    const phone = String(rawPhone || "")
      .replace(/[\s\-()]/g, "")
      .replace(/^(?:\+?91|0)(?=\d{10}$)/, "");
    if (verified && verified.phone === phone && verified.until > Date.now()) return Promise.resolve(verified.pass);
    return new Promise((resolve) => {
      const status = $(".form-status", form) || $(".calc-err", form) || $(".lp-err", form);
      const say = (t) => status && (status.textContent = t);
      otpSend(phone)
        .then((res) => {
          if (res.off) return resolve("");
          if (!res.ok) {
            say(res.error || "We could not send the code. Please try again.");
            return resolve(null);
          }
          say("");
          openPanel();
        })
        .catch(() => {
          say("We could not send the code. Please check your connection and try again.");
          resolve(null);
        });

      function openPanel() {
        form.classList.add("otp-host");
        const box = document.createElement("div");
        box.className = "otp-box";
        box.setAttribute("role", "dialog");
        box.setAttribute("aria-modal", "true");
        box.setAttribute("aria-label", "Verify your mobile number");
        const shown = `+91 ${phone.slice(0, 5)} ${phone.slice(5)}`;
        box.innerHTML = `<div class="otp-card">
            <p class="otp-t">Verify your mobile number</p>
            <p class="otp-s">Enter the ${OTP_DIGITS}-digit code we sent to <b></b>. <button type="button" class="otp-change">Change number</button></p>
            <input class="otp-in" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="${OTP_DIGITS}" aria-label="${OTP_DIGITS}-digit code" placeholder="${"•".repeat(OTP_DIGITS)}">
            <p class="otp-err" role="alert"></p>
            <button type="button" class="btn btn-red otp-go" disabled>Verify and book <i></i></button>
            <button type="button" class="otp-again" disabled>Resend code in 30 s</button>
          </div>`;
        box.querySelector(".otp-s b").textContent = shown;
        form.appendChild(box);
        const input = box.querySelector(".otp-in"),
          go = box.querySelector(".otp-go"),
          again = box.querySelector(".otp-again"),
          err = box.querySelector(".otp-err");
        requestAnimationFrame(() => box.classList.add("on"));
        setTimeout(() => input.focus({ preventScroll: true }), 60);

        let wait = 30;
        const timer = setInterval(() => {
          wait -= 1;
          if (wait > 0) again.textContent = `Resend code in ${wait} s`;
          else {
            clearInterval(timer);
            again.textContent = "Resend code";
            again.disabled = false;
          }
        }, 1000);

        const done = (value) => {
          clearInterval(timer);
          box.classList.remove("on");
          setTimeout(() => {
            box.remove();
            form.classList.remove("otp-host");
          }, 250);
          resolve(value);
        };

        const check = () => {
          const otp = input.value.replace(/\D/g, "");
          if (otp.length !== OTP_DIGITS) return;
          go.disabled = true;
          go.firstChild.textContent = "Checking… ";
          err.textContent = "";
          otpVerify(phone, otp)
            .then((res) => {
              if (res.ok && res.pass) {
                verified = { phone, pass: res.pass, until: Date.now() + 25 * 60 * 1000 };
                tick();
                return done(res.pass);
              }
              if (res.ok && res.off) return done("");
              err.textContent = res.error || "That code is not right. Please try again.";
              input.select();
              go.disabled = false;
              go.firstChild.textContent = "Verify and book ";
            })
            .catch(() => {
              err.textContent = "We could not check the code. Please try again.";
              go.disabled = false;
              go.firstChild.textContent = "Verify and book ";
            });
        };
        input.addEventListener("input", () => {
          input.value = input.value.replace(/\D/g, "").slice(0, OTP_DIGITS);
          go.disabled = input.value.length !== OTP_DIGITS;
          if (input.value.length === OTP_DIGITS) check();
        });
        input.addEventListener("keydown", (e) => {
          if (e.key === "Enter") {
            e.preventDefault();
            check();
          }
          if (e.key === "Escape") {
            e.preventDefault();
            e.stopPropagation();
            done(null);
          }
        });
        go.addEventListener("click", check);
        again.addEventListener("click", () => {
          again.disabled = true;
          err.textContent = "";
          otpSend(phone, true).then((res) => {
            again.textContent = res.ok ? "New code sent" : "Could not resend. Try again soon.";
            setTimeout(() => {
              again.textContent = "Resend code";
              again.disabled = false;
            }, 20000);
          });
        });
        box.querySelector(".otp-change").addEventListener("click", () => {
          done(null);
          const field = form.querySelector('input[name="phone"]');
          if (field) field.focus();
        });

        // Android Chrome can read the code from the SMS by itself (Web OTP), when the SMS allows it
        if ("OTPCredential" in window) {
          const stop = new AbortController();
          box.addEventListener("remove", () => stop.abort());
          navigator.credentials
            .get({ otp: { transport: ["sms"] }, signal: stop.signal })
            .then((cred) => {
              if (cred && cred.code && box.isConnected) {
                input.value = cred.code;
                input.dispatchEvent(new Event("input"));
              }
            })
            .catch(() => {});
          setTimeout(() => stop.abort(), 5 * 60 * 1000);
        }
      }
    });
  }

  // Sends the lead's fields to the server. Used by every form here and by calculator.js (window.HUB.postLead).
  // Resolves to true, or to an error text for the visitor. Rejects when there is no connection.
  async function postLead(data) {
    const get = (name) => String(data.get(name) || "").trim();
    if (!LEADS_LIVE) {
      const res = await fetch(ROUTES.preview, { method: "POST", body: new URLSearchParams(data) });
      if (res.ok) return true;
      const answer = await res.json().catch(() => ({}));
      if (res.status === 422) return answer.error || "Please check your details.";
      throw new Error("Server answered " + res.status);
    }
    const franchise = get("form-name") === "franchise";
    const phone = get("phone").replace(/[\s\-()]/g, "").replace(/^(?:\+?91|0)(?=\d{10}$)/, "");
    const checked = !!data.get("otp-pass");
    const lead = franchise
      ? { name: get("name"), email: get("email"), phone, state: get("state"), city: get("city"), franchiseType: get("model") }
      : {
          name: get("name"),
          email: get("email"),
          phone,
          pincode: get("pincode"),
          budget: get("budget"),
          city: [get("home"), get("centre")].filter(Boolean).join(", "), // the original forms send the "interior setup" in this field
          whatsappConsent: get("whatsapp") === "yes",
          pageUrl: location.href,
          verificationStatus: checked ? "VERIFIED" : "UNVERIFIED",
          otpSuccess: checked,
          ...(get("form-name") === "calculator" ? { bhkType: get("home"), material: get("message") } : {}),
        };
    const res = await fetch(franchise ? ROUTES.franchise : ROUTES.lead, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(lead),
      keepalive: true,
    });
    const answer = await res.json().catch(() => ({}));
    if (res.status === 400) return answer.message || "Please check your details.";
    // Like the original website: any other answer counts as sent. (/api/contact sends to the CRM first and
    // answers 500 when only the email copy failed, so asking the visitor to retry would make a second lead.)
    return true;
  }

  // Live only: opens the original thank-you page, which counts the Google Ads conversion once.
  function thankYou(data) {
    if (!LEADS_LIVE) return;
    const franchise = data.get("form-name") === "franchise";
    try {
      sessionStorage.setItem("formSubmitted", "true");
      sessionStorage.removeItem("hubThankYouAdsConversionSent");
      const phone = String(data.get("phone") || "").replace(/\D/g, "").slice(-10);
      Object.entries({ userName: data.get("name"), userEmail: data.get("email"), userPhone: phone && "+91" + phone, userPincode: data.get("pincode"), userBudget: data.get("budget") }).forEach(
        ([key, value]) => value && sessionStorage.setItem(key, value),
      );
    } catch (e) {
      /* private mode: the page still opens */
    }
    setTimeout(() => location.assign(franchise ? THANK_YOU.franchise : THANK_YOU.lead), 1400);
  }

  // Sends one lead form. Shared with popup.js through window.HUB.sendLead.
  async function sendLead(form) {
    const status = $(".form-status", form);
    const submit = $("[type=submit]", form);
    const showStatus = (text) => {
      if (status) status.textContent = text;
    };

    const problem = findProblem(form);
    if (problem) {
      problem.field.focus();
      showStatus(problem.message);
      return false;
    }

    const data = new FormData(form);
    if (data.get("bot-field")) return true; // spam robots fill this hidden field; pretend it worked
    data.set("page", location.pathname);

    // confirm the mobile number by OTP before the lead goes out
    if (submit) submit.disabled = true;
    const pass = await verifyPhone(form, data.get("phone"));
    if (pass === null) {
      if (submit) submit.disabled = false;
      return false;
    }
    if (pass) data.set("otp-pass", pass);
    showStatus("Sending…");
    try {
      const answer = await postLead(data);
      if (answer !== true) {
        showStatus(answer);
        if (submit) submit.disabled = false;
        return false;
      }
      showStatus("");
      thankYou(data);
      return true;
    } catch (error) {
      showStatus("Sorry, that did not go through. Please try again or call +91 88988 92223.");
      if (submit) submit.disabled = false;
      return false;
    }
  }

  $$("form[data-lead]").forEach((form) => {
    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      const sent = await sendLead(form);
      if (!sent) return;
      const body = $(".form-body", form);
      const thanks = $(".form-thanks", form);
      const data = new FormData(form);
      if (body) body.hidden = true;
      if (thanks) {
        thanks.hidden = false;
        success(thanks, data);
      }
    });
  });

  // ---------- Booking success: blue tick, a short chime and a vibration (27 Nov 2026) ----------
  // Like a payment app: a blue circle pops in and its tick draws itself, a two-note chime plays,
  // and the phone gives a short double vibration. The sound is made in the browser (no file to load).
  let audio = null;
  const unlockAudio = () => {
    // browsers only allow sound after a tap, so the audio is switched on at the first button press
    try {
      if (!audio) audio = new (window.AudioContext || window.webkitAudioContext)();
      if (audio.state === "suspended") audio.resume();
    } catch (e) {
      audio = null;
    }
  };
  document.addEventListener("pointerdown", unlockAudio, { passive: true });
  document.addEventListener("keydown", unlockAudio);

  function chime() {
    if (!audio) return;
    const now = audio.currentTime + 0.02;
    [
      [880, 0, 0.18],
      [1318.5, 0.11, 0.42],
    ].forEach(([freq, at, length]) => {
      const tone = audio.createOscillator();
      const shimmer = audio.createOscillator();
      const gain = audio.createGain();
      tone.type = "sine";
      shimmer.type = "triangle";
      tone.frequency.value = freq;
      shimmer.frequency.value = freq * 2;
      const mix = audio.createGain();
      mix.gain.value = 0.12;
      shimmer.connect(mix).connect(gain);
      tone.connect(gain).connect(audio.destination);
      gain.gain.setValueAtTime(0.0001, now + at);
      gain.gain.exponentialRampToValueAtTime(0.16, now + at + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + at + length);
      tone.start(now + at);
      shimmer.start(now + at);
      tone.stop(now + at + length + 0.05);
      shimmer.stop(now + at + length + 0.05);
    });
  }

  const TICK =
    '<div class="ok-mark" aria-hidden="true"><span class="ok-ring"></span><svg viewBox="0 0 52 52"><circle class="ok-c" cx="26" cy="26" r="25"/><path class="ok-t" d="M15 27.5l7.2 7.2L37.5 19"/></svg></div>';

  function success(box, data) {
    if (!box) return;
    // fill in the booking details the visitor just gave (phone shown with the first digits hidden)
    if (data) {
      box.querySelectorAll("[data-sum]").forEach((slot) => {
        const key = slot.getAttribute("data-sum");
        let value = key === "time" ? new Date().toLocaleString("en-IN", { hour: "numeric", minute: "2-digit", day: "numeric", month: "short" }) : String(data.get(key) || "");
        if (key === "phone") value = value.replace(/\D/g, "").slice(-10).replace(/^(\d{5})/, "•••••");
        slot.textContent = value;
        const row = slot.closest("[data-sum-row]");
        if (row) row.hidden = !value;
      });
    }
    let holder = box.querySelector(".ok-holder");
    if (holder) holder.innerHTML = TICK;
    else box.insertAdjacentHTML("afterbegin", TICK);
    const mark = box.querySelector(".ok-mark");
    requestAnimationFrame(() => requestAnimationFrame(() => mark && mark.classList.add("on")));
    setTimeout(chime, 380); // when the tick finishes drawing
    try {
      if ("vibrate" in navigator) navigator.vibrate([14, 70, 22]);
    } catch (e) {
      /* optional */
    }
  }

  // A soft "tick" for choices: a short falling click and a tiny vibration.
  function tick() {
    try {
      if ("vibrate" in navigator) navigator.vibrate(7);
    } catch (e) {
      /* optional */
    }
    if (!audio) return;
    const now = audio.currentTime + 0.005;
    const tone = audio.createOscillator();
    const gain = audio.createGain();
    tone.type = "triangle";
    tone.frequency.setValueAtTime(1500, now);
    tone.frequency.exponentialRampToValueAtTime(720, now + 0.045);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.09, now + 0.006);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.07);
    tone.connect(gain).connect(audio.destination);
    tone.start(now);
    tone.stop(now + 0.08);
  }
  // every radio or checkbox the visitor picks gives the tick (budget, calculator, 3D form, etc.)
  document.addEventListener("change", (event) => {
    const input = event.target;
    if (input && input.matches && input.matches("input[type=radio], input[type=checkbox]") && !input.hasAttribute("switch")) tick();
  });

  // main buttons (Book consultation, Get quote, Next, Submit...) get a soft "press" click sound
  function press() {
    if (!audio) return;
    const now = audio.currentTime + 0.005;
    const tone = audio.createOscillator();
    const body = audio.createOscillator();
    const gain = audio.createGain();
    tone.type = "triangle";
    body.type = "sine";
    tone.frequency.setValueAtTime(1100, now);
    tone.frequency.exponentialRampToValueAtTime(520, now + 0.06);
    body.frequency.setValueAtTime(260, now);
    body.frequency.exponentialRampToValueAtTime(140, now + 0.09);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.13, now + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.11);
    tone.connect(gain);
    body.connect(gain);
    gain.connect(audio.destination);
    tone.start(now);
    body.start(now);
    tone.stop(now + 0.12);
    body.stop(now + 0.12);
  }

  window.HUB = Object.assign(window.HUB || {}, { sendLead, postLead, success, tick, press, verifyPhone });

  /* ---------- 8. Gold cursor (desktop mouse only) ---------- */

  // A small gold dot follows the mouse and leaves a short trail of gold light.
  // Over cards it grows and says "View"; over rails it says "Drag"; over links
  // and buttons it becomes a thin ring. It only animates while the mouse moves.
  if (hasMouse && !reduceMotion) {
    const trail = document.createElement("canvas");
    const pen = trail.getContext("2d");
    const cursor = document.createElement("div");
    const label = document.createElement("span");
    trail.className = "cur-trail";
    trail.setAttribute("aria-hidden", "true");
    cursor.className = "cur";
    cursor.setAttribute("aria-hidden", "true");
    cursor.appendChild(label);
    document.body.appendChild(trail);
    document.body.appendChild(cursor);
    document.body.classList.add("has-cursor");

    const TRAIL_MS = 420; // how long each point of the trail stays visible
    const points = [];
    let mouseX = -200;
    let mouseY = -200;
    let dotX = -200;
    let dotY = -200;
    let running = false;

    function sizeTrail() {
      const ratio = Math.min(devicePixelRatio || 1, 2);
      trail.width = innerWidth * ratio;
      trail.height = innerHeight * ratio;
      pen.setTransform(ratio, 0, 0, ratio, 0, 0);
      pen.lineCap = "round";
    }
    sizeTrail();
    addEventListener("resize", sizeTrail);

    function drawTrail(now) {
      points.push({ x: mouseX, y: mouseY, time: now });
      while (points.length && now - points[0].time > TRAIL_MS) points.shift();
      pen.clearRect(0, 0, innerWidth, innerHeight);
      for (let i = 1; i < points.length; i++) {
        const age = i / points.length; // 0 = oldest, 1 = newest
        pen.strokeStyle = "rgba(199,168,115," + (age * age * 0.85).toFixed(3) + ")";
        pen.lineWidth = 0.4 + age * 1.6;
        pen.beginPath();
        pen.moveTo(points[i - 1].x, points[i - 1].y);
        pen.lineTo(points[i].x, points[i].y);
        pen.stroke();
      }
    }

    let lastMove = 0;
    function follow(now) {
      dotX += (mouseX - dotX) * 0.22;
      dotY += (mouseY - dotY) * 0.22;
      cursor.style.transform = "translate(" + dotX + "px," + dotY + "px)";
      drawTrail(now);
      // keep going until the dot has caught up and the trail has faded
      running = now - lastMove < TRAIL_MS + 100 || Math.abs(mouseX - dotX) > 0.1 || Math.abs(mouseY - dotY) > 0.1;
      if (running) requestAnimationFrame(follow);
      else pen.clearRect(0, 0, innerWidth, innerHeight);
    }

    addEventListener(
      "pointermove",
      (event) => {
        if (event.pointerType !== "mouse") return;
        mouseX = event.clientX;
        mouseY = event.clientY;
        lastMove = performance.now();

        const target = event.target;
        const overCard = target.closest(".t3, .gcard, .story, .card, .mosaic figure, .nh");
        const overRail = target.closest(".rail, .grail, .reels, .nums, .deck, .cf");
        const text = overCard ? "View" : overRail ? "Drag" : "";
        if (text) label.textContent = text;
        cursor.classList.toggle("big", Boolean(text));
        cursor.classList.toggle(
          "ring",
          !text && Boolean(target.closest("a, button, select, input, textarea, summary, label")),
        );

        if (!running) {
          running = true;
          requestAnimationFrame(follow);
        }
      },
      { passive: true },
    );
    document.addEventListener("mouseleave", () => points.splice(0));
  }

  // ---------- Press feel: every tap on a button or link gives feedback (27 Nov 2026) ----------
  // 1. Visual: the button sinks slightly while pressed and a soft ripple spreads from the finger.
  // 2. Touch: a short vibration on Android (Vibration API). On iPhone (Safari 17.4 to 26.4) a hidden
  //    native switch is toggled, which gives the phone's own light tap; newer iPhones get the visual only.
  // Respects "reduce motion" for the ripple. No effect on mouse clicks except the visual press.
  {
    const PRESS = "a, button, [role='button'], summary, label.lp-style, .lp-meet label, .calc-homes label, .calc-packs label, .calc-sizes label";
    const RIPPLE = ".btn, .lpb, .inq, .cta-sm, .t3-btn, .lp-next, .lp-submit, .calc-nav button, .calc-cta a, button[type=submit], .hpop button";
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

    // iPhone tap: a label wrapping a hidden <input type=checkbox switch>
    let iosTap = null;
    const isIOS = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
    if (isIOS && !("vibrate" in navigator)) {
      iosTap = document.createElement("label");
      iosTap.setAttribute("aria-hidden", "true");
      iosTap.style.cssText = "position:fixed;left:-9999px;top:0;width:1px;height:1px;overflow:hidden;opacity:0;pointer-events:none";
      const sw = document.createElement("input");
      sw.type = "checkbox";
      sw.setAttribute("switch", "");
      sw.tabIndex = -1;
      iosTap.appendChild(sw);
      document.body.appendChild(iosTap);
    }
    const tap = () => {
      try {
        if ("vibrate" in navigator) navigator.vibrate(9);
        else if (iosTap) iosTap.click();
      } catch (e) {
        /* haptics are a bonus; ignore any browser refusal */
      }
    };

    document.addEventListener(
      "pointerdown",
      (e) => {
        const el = e.target.closest && e.target.closest(PRESS);
        if (!el || el.disabled || el.getAttribute("aria-disabled") === "true") return;
        // only sink elements that are not already moved by a transform (carousel cards keep theirs)
        if (getComputedStyle(el).transform === "none") el.classList.add("is-pressed");
        const release = () => {
          el.classList.remove("is-pressed");
          removeEventListener("pointerup", release);
          removeEventListener("pointercancel", release);
        };
        addEventListener("pointerup", release);
        addEventListener("pointercancel", release);
        if (e.pointerType === "touch") tap();
        // main buttons: a soft click sound
        if (el.matches(RIPPLE) && window.HUB && window.HUB.press) window.HUB.press();
        // every click: a small ring spreads from the finger or mouse
        if (!calm) {
          const dot = document.createElement("span");
          dot.className = "click-ring";
          dot.style.left = e.clientX + "px";
          dot.style.top = e.clientY + "px";
          document.body.appendChild(dot);
          setTimeout(() => dot.remove(), 600);
        }
        if (!calm && el.matches(RIPPLE)) {
          const box = el.getBoundingClientRect();
          const size = Math.max(box.width, box.height) * 2.2;
          const ring = document.createElement("span");
          ring.className = "press-ripple";
          ring.style.width = ring.style.height = size + "px";
          ring.style.left = e.clientX - box.left - size / 2 + "px";
          ring.style.top = e.clientY - box.top - size / 2 + "px";
          el.appendChild(ring);
          setTimeout(() => ring.remove(), 650);
        }
      },
      { passive: true },
    );
  }


  // ---------- Calculator links on a page that has the calculator: scroll to it instead ----------
  document.addEventListener("click", (event) => {
    const link = event.target.closest && event.target.closest('a[href$="/new/interior-cost-calculator/"]');
    const calc = document.getElementById("calc");
    if (!link || !calc || calc.closest(".calc-modal") || /interior-cost-calculator/.test(location.pathname)) return;
    event.preventDefault();
    document.body.classList.remove("menu-open");
    (calc.closest("section") || calc).scrollIntoView({ behavior: "smooth", block: "start" });
  });

  // ---------- Pincode suggestions on every form (27 Nov 2026) ----------
  // Pincode suggestions use HUB_PINS (top of this file).
  // Typing shows the matching ones, e.g. "5600" lists 560001 to 560099; tap one to fill it in.
  {
    const ready = new WeakSet();
    const setup = (input) => {
      if (ready.has(input)) return;
      ready.add(input);
      if (!input.placeholder) input.placeholder = "e.g. 560034";
      input.setAttribute("autocomplete", "off");
      input.setAttribute("aria-autocomplete", "list");
      const list = document.createElement("ul");
      list.className = "pin-list";
      list.hidden = true;
      list.setAttribute("role", "listbox");
      const parent = input.parentElement;
      if (getComputedStyle(parent).position === "static") parent.style.position = "relative";
      input.insertAdjacentElement("afterend", list);
      let active = -1;
      const place = () => {
        list.style.top = input.offsetTop + input.offsetHeight + 6 + "px";
        list.style.left = input.offsetLeft + "px";
        list.style.width = input.offsetWidth + "px";
        list.style.right = "auto";
      };
      const pick = (pin) => {
        input.value = pin;
        list.hidden = true;
        input.dispatchEvent(new Event("change", { bubbles: true }));
        if (window.HUB && window.HUB.tick) window.HUB.tick();
      };
      const paint = () => {
        const typed = input.value.replace(/\D/g, "").slice(0, 6);
        if (typed !== input.value) input.value = typed;
        const hits = typed ? HUB_PINS.filter((p) => p.startsWith(typed)) : [];
        list.innerHTML = "";
        // nothing typed, a full pincode, or no match: no list (they just type)
        if (!typed || typed.length === 6 || !hits.length) {
          list.hidden = true;
          return;
        }
        hits.slice(0, 40).forEach((p, i) => {
          const li = document.createElement("li");
          const b = document.createElement("button");
          b.type = "button";
          b.setAttribute("role", "option");
          b.innerHTML = `<span><b>${p.slice(0, typed.length)}</b>${p.slice(typed.length)}</span><span>Bengaluru</span>`;
          b.addEventListener("pointerdown", (e) => e.preventDefault()); // keep the field focused
          b.addEventListener("click", () => pick(p));
          if (i === active) b.classList.add("on");
          li.appendChild(b);
          list.appendChild(li);
        });
        place();
        list.hidden = false;
      };
      input.addEventListener("input", () => {
        active = -1;
        paint();
      });
      input.addEventListener("focus", paint);
      input.addEventListener("blur", () => setTimeout(() => (list.hidden = true), 120));
      input.addEventListener("keydown", (e) => {
        const items = [...list.querySelectorAll("button")];
        if (list.hidden || !items.length) return;
        if (e.key === "ArrowDown" || e.key === "ArrowUp") {
          e.preventDefault();
          active = (active + (e.key === "ArrowDown" ? 1 : -1) + items.length) % items.length;
          items.forEach((b, i) => b.classList.toggle("on", i === active));
          items[active].scrollIntoView({ block: "nearest" });
        } else if (e.key === "Enter" && active >= 0) {
          e.preventDefault();
          pick(items[active].textContent.slice(0, 6));
        } else if (e.key === "Escape") list.hidden = true;
      });
      paint();
    };
    document.addEventListener("focusin", (e) => {
      const t = e.target;
      if (t && t.matches && t.matches('input[name="pincode"]')) setup(t);
    });
  }

  // ---------- Every page: one section per swipe or scroll (27 Nov 2026) ----------
  // The home page and the landing page have their own rules in site.css. Every other page is
  // split here into "screens": each block of the page (a section, a carousel, a table...) starts
  // a screen; small blocks join the screen before them. Each screen is padded to fill the
  // window exactly, with its content centred, and the browser stops at the top of each screen.
  // Screens taller than the window scroll normally inside before the next one snaps in.
  {
    const main = document.querySelector("main");
    const own = document.querySelector("#walk, .lp");
    if (main && !own) {
      const probe = document.createElement("div");
      probe.style.cssText = "position:fixed;top:0;height:100vh;height:100lvh;width:0;visibility:hidden;pointer-events:none";
      document.body.appendChild(probe);
      const blocks = () => {
        const out = [];
        const take = (el) => {
          for (const c of el.children) {
            if (c.matches("script, style, template, [hidden]")) continue;
            const wrapper = c.tagName === "DIV" && c.querySelector(":scope > section, :scope > .body, :scope > .cards, :scope > .phero, :scope > .rail") && !c.matches(".rail");
            if (wrapper) take(c);
            else if (c.getBoundingClientRect().height > 0) out.push(c);
          }
        };
        take(main);
        return out;
      };
      let made = [];
      const layout = () => {
        // switch snapping off while measuring, so the browser does not jump to another stop
        const keepY = scrollY;
        document.documentElement.classList.remove("snap-pages");
        made.forEach((el) => {
          el.style.paddingTop = el.dataset.pt || "";
          el.style.paddingBottom = el.dataset.pb || "";
          el.style.minHeight = "";
          el.style.scrollMarginTop = "";
          el.classList.remove("snap-start");
        });
        made = [];
        const vh = probe.getBoundingClientRect().height || innerHeight;
        const bar = document.querySelector("header.nav");
        const navClear = bar ? Math.round(bar.getBoundingClientRect().bottom) + 24 : 0;
        const list = blocks();
        const top = (el) => el.getBoundingClientRect().top + scrollY;
        const foot = document.querySelector("footer");
        // the footer is a screen of its own (a tall phone footer scrolls through, nothing is skipped)
        if (foot) list.push(foot);
        const endY = document.documentElement.scrollHeight;
        // group blocks into screens
        const screens = [];
        let cur = null;
        list.forEach((el, i) => {
          const start = top(el);
          const next = i + 1 < list.length ? top(list[i + 1]) : endY;
          const h = next - start;
          // a block joins the screen before it when both fit in one window; a short page title
          // (blog, projects) always joins what follows it
          const title = cur && !cur.items[0].matches(".phero2") && cur.h < vh * 0.5;
          if (cur && el !== foot && (title || cur.h + h <= vh)) {
            cur.items.push(el);
            cur.h += h;
          } else {
            cur = { items: [el], h };
            screens.push(cur);
          }
        });
        // a short screen left at the end of a run joins the screen before it
        for (let k = screens.length - 1; k > 0; k--) {
          const sc = screens[k];
          if (sc.items[0] !== foot && sc.h < vh * 0.5 && screens[k - 1].items[0] !== foot) {
            screens[k - 1].items.push(...sc.items);
            screens[k - 1].h += sc.h;
            screens.splice(k, 1);
          }
        }
        // a snap stop sits just below the floating menu bar (a scroll margin, so no extra white space)
        const stop = (el) => {
          if (!made.includes(el)) {
            el.dataset.pt = el.style.paddingTop;
            el.dataset.pb = el.style.paddingBottom;
            made.push(el);
          }
          el.classList.add("snap-start");
          const own = parseFloat(getComputedStyle(el).paddingTop) || 0;
          if (el !== foot && navClear > own) el.style.scrollMarginTop = navClear - own + "px";
        };
        // short screens get only a little breathing room, never a screen of empty space
        screens.forEach((sc) => {
          const first = sc.items[0];
          const last = sc.items[sc.items.length - 1];
          [first, last].forEach((el) => {
            if (!made.includes(el)) {
              el.dataset.pt = el.style.paddingTop;
              el.dataset.pb = el.style.paddingBottom;
              made.push(el);
            }
          });
          first.classList.add("snap-start");
          // a screen taller than the window gets a stop at each block, so a swipe never skips content
          if (sc.h > vh) sc.items.forEach(stop);
          if (first === foot) return; // the footer keeps its own spacing
          const extra = Math.max(0, Math.floor(vh - sc.h));
          const pt = parseFloat(getComputedStyle(first).paddingTop) || 0;
          const pb = parseFloat(getComputedStyle(last).paddingBottom) || 0;
          if (first.matches(".phero2, .calc-sec") && sc.items.length === 1) {
            // the hero keeps its own look and simply fills the window (whatever the gap after it)
            first.style.minHeight = vh + "px";
            return;
          }
          stop(first);
          const room = Math.min(extra, Math.round(vh * 0.08));
          const addTop = 0;
          const addBottom = Math.floor(room / 2);
          if (addTop) first.style.paddingTop = pt + addTop + "px";
          if (addBottom) last.style.paddingBottom = pb + addBottom + "px";
        });
        if (!document.querySelector(".snap-end")) {
          const end = document.createElement("i");
          end.className = "snap-end";
          end.setAttribute("aria-hidden", "true");
          (foot || main).after(end);
        }
        document.documentElement.classList.add("snap-pages");
        scrollTo({ top: keepY, behavior: "instant" });
      };
      let timer = 0;
      const again = () => {
        clearTimeout(timer);
        timer = setTimeout(layout, 150);
      };
      const start = () => {
        layout();
        if (document.fonts && document.fonts.ready) document.fonts.ready.then(again);
      };
      if (document.readyState === "complete") start();
      else addEventListener("load", start);
      let lastW = innerWidth;
      addEventListener("resize", () => {
        // phones change height when the address bar hides; only redo the layout when the width changes
        if (innerWidth !== lastW) {
          lastW = innerWidth;
          again();
        }
      });
    }
  }

  // ---------- Computers: one section per scroll, driven by the wheel (1 Dec 2026) ----------
  // CSS "mandatory" snapping fights mouse wheels and trackpads: a short scroll is pulled back, so the
  // page seems to move by itself. With a mouse or trackpad the page now moves one section per wheel
  // gesture with a smooth glide; sections taller than the screen (the walkthrough, long sections)
  // scroll normally inside first. Phones keep the CSS swipe snapping.
  {
    const fine = matchMedia("(min-width: 760px) and (hover: hover) and (pointer: fine)");
    const root = document.documentElement;
    const wanted = () => fine.matches && (document.getElementById("walk") || document.querySelector(".lp") || root.classList.contains("snap-pages"));
    let els = [];
    const collect = () => {
      els = [];
      for (const el of document.querySelectorAll("body *")) {
        const a = getComputedStyle(el).scrollSnapAlign;
        if (!a || a === "none" || a.includes("end")) continue;
        let p = el.parentElement,
          inner = false;
        while (p && p !== document.body) {
          const c = getComputedStyle(p);
          if (/(auto|scroll|hidden)/.test(c.overflowX + c.overflowY)) {
            inner = true;
            break;
          }
          p = p.parentElement;
        }
        if (!inner && el.getBoundingClientRect().height > 0) els.push(el);
      }
      const foot = document.querySelector("footer");
      if (foot && !els.includes(foot)) els.push(foot);
    };
    const stops = () => {
      const max = root.scrollHeight - innerHeight;
      const ys = els.map((el) => Math.max(0, Math.min(max, Math.round(el.getBoundingClientRect().top + scrollY - (parseFloat(el.style.scrollMarginTop) || 0))))).concat([0, max]);
      return [...new Set(ys)].sort((a, b) => a - b).filter((y, i, a) => i === 0 || y - a[i - 1] > 4);
    };
    let busy = false,
      lastWheel = 0,
      quietUntil = 0;
    const glide = (to) => {
      const from = scrollY,
        d = to - from,
        t0 = performance.now(),
        dur = Math.min(900, 520 + Math.abs(d) * 0.12);
      busy = true;
      const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
      const step = (now) => {
        const k = Math.min(1, (now - t0) / dur);
        scrollTo(0, Math.round(from + d * ease(k)));
        if (k < 1) requestAnimationFrame(step);
        else {
          busy = false;
          quietUntil = performance.now() + 220;
        }
      };
      requestAnimationFrame(step);
    };
    // where to go for one step down (+1) or up (-1); null means "let the page scroll normally"
    const target = (dir) => {
      const s = stops(),
        y = scrollY,
        vh = innerHeight;
      let i = 0;
      for (let k = 0; k < s.length; k++) if (s[k] <= y + 2) i = k;
      const top = s[i],
        next = s[i + 1];
      if (dir > 0) {
        if (next === undefined) return null;
        if (next - top > vh + 4 && y + vh < next - 2) return null; // inside a tall section
        return next;
      }
      if (y > top + 2) return null; // inside a tall section, not at its top yet
      if (i === 0) return null;
      const prev = s[i - 1];
      return Math.max(prev, top - vh); // land at the end of a tall section, or the top of a short one
    };
    const blocked = () => root.classList.contains("calc-modal-open") || document.querySelector(".hpop.on, .otp-box, .lb.on, body.menu-open");
    let ready = false;
    const start = () => {
      if (ready || !wanted()) return;
      ready = true;
      collect();
      root.classList.add("pager");
      addEventListener(
        "wheel",
        (e) => {
          if (!root.classList.contains("pager") || e.ctrlKey || blocked() || Math.abs(e.deltaY) < Math.abs(e.deltaX)) return;
          const now = performance.now();
          const gap = now - lastWheel;
          lastWheel = now;
          if (busy || now < quietUntil) {
            e.preventDefault();
            quietUntil = Math.max(quietUntil, now + 120); // let trackpad momentum die out first
            return;
          }
          const to = target(Math.sign(e.deltaY));
          if (to === null) return; // normal scrolling inside a tall section
          e.preventDefault();
          if (gap < 40 && Math.abs(e.deltaY) < 4) return; // tail end of a flick
          glide(to);
        },
        { passive: false },
      );
      addEventListener("keydown", (e) => {
        if (!root.classList.contains("pager") || blocked() || busy) return;
        const t = e.target;
        if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT|BUTTON)$/.test(t.tagName))) return;
        const dir = ["PageDown", "ArrowDown", " "].includes(e.key) ? 1 : ["PageUp", "ArrowUp"].includes(e.key) ? -1 : 0;
        if (!dir || (e.key === " " && e.shiftKey)) return;
        const to = target(dir);
        if (to === null) return;
        e.preventDefault();
        glide(to);
      });
    };
    // the page layout (site.js "Every page" section) settles after load; start after it
    const boot = () => setTimeout(start, 900);
    if (document.readyState === "complete") boot();
    else addEventListener("load", boot);
    addEventListener("resize", () => {
      if (ready) setTimeout(collect, 400);
    });
  }
})();
