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

  // Where lead forms are sent. "/" works with Netlify Forms.
  // To send leads to the CRM instead, put the CRM's HTTPS address here
  // and add that address to "connect-src" in the _headers file.
  const LEAD_ENDPOINT = "/api/lead/";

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
      test: (value) => /^56\d{4}$/.test(value),
      message: "Enter a 6-digit Bengaluru pincode (starts with 56).",
    },
  };

  // Returns the first field that is empty or wrong, with a message; or null when the form is fine.
  function findProblem(form) {
    for (const field of $$("input, select, textarea", form)) {
      const value = field.value.trim();
      if (field.required && !value) return { field, message: "Please fill in this field." };
      const rule = RULES[field.name];
      if (value && rule && !rule.test(value)) return { field, message: rule.message };
    }
    return null;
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

    if (submit) submit.disabled = true;
    showStatus("Sending…");
    try {
      const response = await fetch(LEAD_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(data).toString(),
      });
      if (!response.ok) throw new Error("Server answered " + response.status);
      showStatus("");
      return true;
    } catch (error) {
      showStatus("Sorry, that did not go through. Please try again or call +91 88988 91117.");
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
      if (body) body.hidden = true;
      if (thanks) thanks.hidden = false;
    });
  });

  window.HUB = { sendLead };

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
})();
