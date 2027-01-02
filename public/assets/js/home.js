/*
 * HUB Interior – home page script (index.html only; site.js runs first)
 *
 * Sections in this file:
 *   1. Headings that rise word by word
 *   2. Hero film (scroll to walk through a home)
 *   3. Portfolio filter
 *   4. Process (the 34-day steps)
 *   5. Drag helper for the two carousels
 *   6. Reviews deck
 *   7. Films coverflow + lightbox
 *   8. Experience-centre map
 *   9. Form tabs
 *  10. Film / offer slider under the hero
 *  11. "Watch the film" button
 *
 * Plain JavaScript, no libraries and no build step.
 */
(function () {
  "use strict";

  const $ = (selector) => document.querySelector(selector);
  const $$ = (selector) => [...document.querySelectorAll(selector)];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const reduceMotion = reduce;

  /* ---------- 1. Headings that rise word by word ---------- */
  // Each word of a ".split" heading is wrapped in a mask so it can slide up into view.
  $$(".split").forEach((el) => {
    const walkN = (n) => {
      [...n.childNodes].forEach((c) => {
        if (c.nodeType === 3) {
          const frag = document.createDocumentFragment();
          c.textContent.split(/(\s+)/).forEach((t) => {
            if (!t) return;
            if (/^\s+$/.test(t)) {
              frag.appendChild(document.createTextNode(" "));
              return;
            }
            const w = document.createElement("span");
            w.className = "w";
            const i = document.createElement("span");
            i.textContent = t;
            w.appendChild(i);
            frag.appendChild(w);
          });
          c.replaceWith(frag);
        } else if (c.nodeType === 1 && !c.classList.contains("w")) walkN(c);
      });
    };
    walkN(el);
    el.querySelectorAll(".w>span").forEach((s, i) => (s.style.transitionDelay = i * 70 + "ms"));
  });
  /* ---------- 2. Hero film (scroll to walk through a home) ----------
     The film is a set of still frames in assets/film/ (phones: assets/film-m/).
     The first frame is a normal <img> in the HTML, so the page shows at once.
     The other frames load quietly in the background after the page has loaded,
     and the canvas draws the frame that matches the scroll position. */

  const FILM_SECONDS = 13.5; // length of the walkthrough the chapter times below refer to
  const CHAPTERS = [
    {
      at: 0,
      number: "01",
      label: "Arrive",
      title: "The city slows down",
      text: "Morning light, and a door that knows you are coming.",
    },
    {
      at: 3.0,
      number: "02",
      label: "Step in",
      title: "Everything goes quiet",
      text: "The doors open. The noise stays outside.",
    },
    {
      at: 5.9,
      number: "03",
      label: "Breathe",
      title: "Stone, wood and something alive",
      text: "Honed travertine, warm oak, and an olive tree at the heart of the room.",
    },
    {
      at: 10.6,
      number: "04",
      label: "Live",
      title: "Made for your evenings",
      text: "A kitchen that opens into the sofa, the lamp and the people you come home to.",
    },
  ];

  const walk = $("#walk");
  const canvas = $("#film");
  const context = canvas.getContext("2d", { alpha: false });
  const isPhone = innerWidth < 760;
  const FRAME_FOLDER = isPhone ? "/assets/film-m/" : "/assets/film/"; // absolute, so it works at any page address
  const FRAME_COUNT = isPhone ? 108 : 162;
  // ?v=2: sharper upright phone frames (26 Nov 2026); the number makes phones fetch the new files
  const frameUrl = (index) => FRAME_FOLDER + String(index).padStart(3, "0") + ".webp?v=2";

  const frames = new Array(FRAME_COUNT); // Image objects
  const ready = new Uint8Array(FRAME_COUNT); // 1 when that frame has loaded
  let targetFrame = 0; // where the scroll says we should be
  let currentFrame = 0; // eased position that is actually drawn
  let drawnFrame = -1;

  // Load order: every 12th frame first, then every 6th, 3rd, and finally all.
  // The film is usable after the first pass and gets smoother as more arrive.
  const loadQueue = [];
  const queued = new Uint8Array(FRAME_COUNT);
  for (const step of [12, 6, 3, 1]) {
    for (let index = 0; index < FRAME_COUNT; index += step) {
      if (!queued[index]) {
        queued[index] = 1;
        loadQueue.push(index);
      }
    }
  }
  let queuePosition = 0;
  let loadingNow = 0;

  function loadMoreFrames() {
    while (loadingNow < 6 && queuePosition < loadQueue.length) {
      const index = loadQueue[queuePosition++];
      if (frames[index]) continue;
      const image = new Image();
      image.decoding = "async";
      image.onload = () => {
        ready[index] = 1;
        loadingNow--;
        if (Math.abs(index - currentFrame) < 8) {
          drawnFrame = -1; // a closer frame arrived: redraw
          requestTick();
        }
        loadMoreFrames();
      };
      image.onerror = () => {
        loadingNow--;
        loadMoreFrames();
      };
      image.src = frameUrl(index);
      frames[index] = image;
      loadingNow++;
    }
  }

  // The nearest frame that has already loaded.
  function nearestReadyFrame(index) {
    for (let distance = 0; distance < FRAME_COUNT; distance++) {
      if (ready[index - distance]) return frames[index - distance];
      if (ready[index + distance]) return frames[index + distance];
    }
    return null;
  }

  function resizeCanvas() {
    const density = Math.min(devicePixelRatio || 1, 2);
    canvas.width = Math.round(canvas.clientWidth * density);
    canvas.height = Math.round(canvas.clientHeight * density);
    drawnFrame = -1;
    requestTick();
  }

  // Draw a frame so it covers the canvas (like CSS object-fit: cover).
  function drawFrame(index) {
    const image = nearestReadyFrame(index);
    if (!image) return;
    const scale = Math.max(canvas.width / image.naturalWidth, canvas.height / image.naturalHeight);
    const width = image.naturalWidth * scale;
    const height = image.naturalHeight * scale;
    context.drawImage(image, (canvas.width - width) / 2, (canvas.height - height) / 2, width, height);
    canvas.classList.add("on"); // fades the canvas in over the first-frame <img>
  }

  const heroText = $("#heroL");
  const leftFade = $("#leftFade");
  const corner = $("#corner");
  const chapterBox = $("#unitBox");
  const chapterSwap = $("#unitSwap");
  const scrollHint = $("#hint");
  const filmBar = $("#fBar");
  const filmNumber = $("#fNum");
  let chapterIndex = 0;

  function showChapter(index) {
    if (index === chapterIndex) return;
    chapterIndex = index;
    const chapter = CHAPTERS[index];
    filmNumber.textContent = chapter.number;
    chapterSwap.classList.add("out");
    setTimeout(() => {
      $("#uNum").textContent = chapter.number;
      $("#uFloor").textContent = chapter.label;
      $("#uName").textContent = chapter.title;
      $("#uText").textContent = chapter.text;
      chapterSwap.classList.remove("out");
    }, 300);
  }

  const clamp = (value) => Math.min(1, Math.max(0, value));

  function readScroll() {
    const box = walk.getBoundingClientRect();
    const progress = clamp(-box.top / (box.height - innerHeight));
    targetFrame = progress * (FRAME_COUNT - 1);
  }

  // One animation step. It runs only while the film is moving, then stops by itself.
  let ticking = false;
  function requestTick() {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(tick);
    }
  }

  function tick() {
    // Phones play a little slower so each swipe shows its part of the film (the gate opening, then each room).
    currentFrame += (targetFrame - currentFrame) * (isPhone ? 0.075 : 0.16);
    if (Math.abs(targetFrame - currentFrame) < 0.05) currentFrame = targetFrame;

    const frame = Math.round(currentFrame);
    if (frame !== drawnFrame) {
      drawFrame(frame);
      drawnFrame = frame;
    }

    const seconds = (currentFrame / (FRAME_COUNT - 1)) * FILM_SECONDS;
    let chapter = 0;
    CHAPTERS.forEach((item, index) => {
      if (seconds >= item.at) chapter = index;
    });
    showChapter(chapter);

    // The hero text fades out during the first 1.5 s; the chapter box fades in after it.
    const heroOut = clamp(seconds / 1.5);
    const heroEased = heroOut * heroOut * (3 - 2 * heroOut);
    heroText.style.opacity = 1 - heroEased;
    heroText.style.translate = -36 * heroEased + "px 0";
    heroText.style.pointerEvents = heroEased > 0.5 ? "none" : "auto";
    leftFade.style.opacity = 1 - heroEased;
    corner.style.opacity = heroEased;

    const boxIn = clamp((seconds - 1.2) / 0.6);
    chapterBox.style.opacity = boxIn;
    chapterBox.style.translate = "0 " + 14 * (1 - boxIn) + "px";
    scrollHint.style.opacity = boxIn * Math.max(0, 1 - (seconds - 1.2) / 1.2);
    filmBar.style.transform = "scaleX(" + currentFrame / (FRAME_COUNT - 1) + ")";

    ticking = false;
    if (currentFrame !== targetFrame) requestTick();
  }

  // People who asked for less motion or less data get the still first frame only.
  const saveData = navigator.connection && navigator.connection.saveData;
  if (reduceMotion || saveData) {
    walk.style.height = "100vh";
    walk.querySelectorAll(".walk-stop").forEach((stop) => stop.remove());
  } else {
    addEventListener(
      "scroll",
      () => {
        readScroll();
        requestTick();
      },
      { passive: true },
    );
    addEventListener("resize", resizeCanvas);
    resizeCanvas();
    // Start fetching frames only after the page has finished loading and the browser is idle,
    // or straight away if the visitor starts to scroll.
    let framesStarted = false;
    function startFrames() {
      if (framesStarted) return;
      framesStarted = true;
      loadMoreFrames();
    }
    addEventListener("scroll", startFrames, { once: true, passive: true });
    addEventListener("load", () => {
      if ("requestIdleCallback" in window) requestIdleCallback(startFrames, { timeout: 2500 });
      else setTimeout(startFrames, 1200);
    });
  }

  /* ---------- 3. Portfolio filter ---------- */
  $$(".pill[data-f]").forEach((p) =>
    p.addEventListener("click", () => {
      $$(".pill[data-f]").forEach((x) => x.setAttribute("aria-pressed", x === p));
      const f = p.dataset.f;
      $("#workRail").scrollTo({ left: 0, behavior: "smooth" });
    }),
  );
  /* ---------- 4. Process (the 34-day steps) ----------
     One step is open at a time: on hover, focus or tap, and it moves on by itself while on screen. */
  const steps = $$(".pstep"),
    clockFg = $("#clockFg"),
    dayN = $("#dayN"),
    tfill = $("#tfill"),
    tdots = $$("#tline span");
  const procEl = document.getElementById("proc");
  const DAYS = [1, 5, 10, 34],
    POS = [0, 0.118, 0.265, 1];
  let pIdx = 0,
    pHover = false,
    pTimer = null,
    dayShown = 1,
    dayAnim = null;
  function rollDay(to) {
    cancelAnimationFrame(dayAnim);
    const from = dayShown,
      t0 = performance.now();
    (function f(t) {
      const k = Math.min(1, (t - t0) / 900),
        e = 1 - Math.pow(1 - k, 3);
      dayShown = Math.round(from + (to - from) * e);
      dayN.textContent = dayShown;
      if (k < 1) dayAnim = requestAnimationFrame(f);
    })(t0);
  }
  function openStep(i) {
    pIdx = i;
    steps.forEach((st, j) => {
      const on = j === i;
      if (on && !st.classList.contains("on")) {
        st.classList.remove("on");
        void st.offsetWidth;
      }
      st.classList.toggle("on", on);
    });
    clockFg.style.strokeDashoffset = 176 * (1 - DAYS[i] / 34);
    if (innerWidth <= 640 && !pHover) {
      procEl.scrollTo({ left: steps[i].offsetLeft - procEl.offsetLeft - 0, behavior: "smooth" });
    }
    tfill.style.transform = "scaleX(" + POS[i] + ")";
    tdots.forEach((d, j) => d.classList.toggle("done", j <= i));
    rollDay(DAYS[i]);
  }
  steps.forEach((st, i) => {
    st.addEventListener("mouseenter", () => {
      pHover = true;
      openStep(i);
    });
    st.addEventListener("focus", () => openStep(i));
    st.addEventListener("click", () => openStep(i));
  });
  $("#proc").addEventListener("mouseleave", () => {
    pHover = false;
  });
  const pio = new IntersectionObserver(
    (es) => {
      const vis = es[0].isIntersecting;
      clearInterval(pTimer);
      if (vis) {
        openStep(pIdx);
        if (!reduce)
          pTimer = setInterval(() => {
            if (!pHover) openStep((pIdx + 1) % steps.length);
          }, 3800);
      }
    },
    { threshold: 0.45 },
  );
  pio.observe($("#proc"));
  /* phones: the step you swipe to is the one that plays */
  let pst = null;
  procEl.addEventListener(
    "scroll",
    () => {
      if (innerWidth > 640) return;
      clearTimeout(pst);
      pst = setTimeout(() => {
        const x = procEl.scrollLeft;
        let best = 0,
          bd = 1e9;
        steps.forEach((st, i) => {
          const d = Math.abs(st.offsetLeft - procEl.offsetLeft - x);
          if (d < bd) {
            bd = d;
            best = i;
          }
        });
        if (best !== pIdx) {
          pHover = true;
          openStep(best);
          setTimeout(() => (pHover = false), 6000);
        }
      }, 120);
    },
    { passive: true },
  );
  /* ---------- 5. Drag helper for the two carousels ----------
     Cards follow the pointer or trackpad, then settle on the nearest card. */
  function dragFollow(el, stepPx, lay, snap, items, pick, skipSel) {
    let down = false,
      sx = 0,
      sy = 0,
      off = 0,
      moved = 0,
      lastX = 0,
      lastT = 0,
      vel = 0,
      horiz = null,
      wOff = 0,
      wT = null;
    el.addEventListener("dragstart", (e) => e.preventDefault());
    el.addEventListener("pointerdown", (e) => {
      if (skipSel && e.target.closest(skipSel)) return;
      down = true;
      horiz = null;
      sx = lastX = e.clientX;
      sy = e.clientY;
      lastT = performance.now();
      off = 0;
      moved = 0;
      vel = 0;
    });
    addEventListener(
      "pointermove",
      (e) => {
        if (!down) return;
        const dx = e.clientX - sx,
          dy = e.clientY - sy;
        if (horiz === null && (Math.abs(dx) > 6 || Math.abs(dy) > 6)) horiz = Math.abs(dx) > Math.abs(dy);
        if (!horiz) return;
        moved = Math.max(moved, Math.abs(dx));
        el.classList.add("drag");
        const t = performance.now();
        vel = (e.clientX - lastX) / Math.max(1, t - lastT);
        lastX = e.clientX;
        lastT = t;
        off = -dx / stepPx();
        lay(off);
      },
      { passive: true },
    );
    const end = () => {
      if (!down) return;
      down = false;
      if (!horiz) {
        return;
      }
      el.classList.remove("drag");
      const flick = Math.abs(vel) > 0.5 ? -Math.sign(vel) * 0.45 : 0;
      let n = Math.max(-2, Math.min(2, Math.round(off + flick)));
      if (n === 0 && moved > 40) n = off > 0 ? 1 : -1;
      snap(n);
    };
    addEventListener("pointerup", end);
    addEventListener("pointercancel", end);
    items.forEach((c, i) =>
      c.addEventListener("click", (e) => {
        if (moved > 6) {
          moved = 0;
          return;
        }
        if (skipSel && e.target.closest(skipSel)) return;
        pick(i);
      }),
    );
    el.addEventListener(
      "wheel",
      (e) => {
        if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
        e.preventDefault();
        el.classList.add("drag");
        wOff += e.deltaX / stepPx();
        wOff = Math.max(-1.4, Math.min(1.4, wOff));
        lay(wOff);
        clearTimeout(wT);
        wT = setTimeout(() => {
          el.classList.remove("drag");
          const n = Math.round(wOff);
          wOff = 0;
          snap(n);
        }, 140);
      },
      { passive: false },
    );
  }
  /* ---------- 6. Reviews deck (fanned cards) ---------- */
  if ($("#deck")) {
    const cards = $$(".rcard"),
      deck = $("#deck"),
      NC = cards.length;
    let dIdx = 0,
      dTimer = null,
      dHold = false;
    $("#dTot").textContent = String(NC).padStart(2, "0");
    function layDeck(off = 0) {
      const narrow = innerWidth < 700;
      cards.forEach((c, i) => {
        let d = i - dIdx - off;
        while (d > NC / 2) d -= NC;
        while (d < -NC / 2) d += NC;
        const a = Math.abs(d);
        const x = d * (narrow ? 14 : 30),
          r = d * (narrow ? 4 : 6),
          sc = 1 - Math.min(a, 3) * 0.07;
        c.style.transform = `translateX(${x}%) rotate(${r}deg) scale(${sc})`;
        c.style.zIndex = 20 - Math.round(a * 2);
        c.style.opacity = a > 2.5 ? 0 : Math.max(0, 1 - Math.min(a, 2) * 0.18 - (a > 2 ? (a - 2) * 1.3 : 0));
        c.style.filter =
          a > 0.02 ? `saturate(${1 - Math.min(a, 2) * 0.25}) brightness(${1 - Math.min(a, 2) * 0.06})` : "none";
        c.style.pointerEvents = a > 2 ? "none" : "auto";
        c.setAttribute("aria-hidden", a < 0.5 ? "false" : "true");
      });
      const cur = (((dIdx + Math.round(off)) % NC) + NC) % NC;
      $("#dNum").textContent = String(cur + 1).padStart(2, "0");
    }
    function go(n) {
      dIdx = (n + NC) % NC;
      layDeck();
    }
    $("#dPrev").addEventListener("click", () => go(dIdx - 1));
    $("#dNext").addEventListener("click", () => go(dIdx + 1));
    dragFollow(
      deck,
      () => cards[0].offsetWidth * (innerWidth < 700 ? 0.14 : 0.3),
      (off) => layDeck(off),
      (n) => go(dIdx + n),
      cards,
      (i) => {
        if (i !== dIdx) go(i);
      },
    );
    deck.addEventListener("mouseenter", () => (dHold = true));
    deck.addEventListener("mouseleave", () => (dHold = false));
    addEventListener("resize", layDeck);
    layDeck();
    const dio = new IntersectionObserver(
      (es) => {
        clearInterval(dTimer);
        if (es[0].isIntersecting && !reduce)
          dTimer = setInterval(() => {
            if (!dHold) go(dIdx + 1);
          }, 5200);
      },
      { threshold: 0.4 },
    );
    dio.observe(deck);
  }
  /* ---------- 7. Films coverflow + lightbox ---------- */
  if ($("#cf")) {
    const fcs = $$(".fcard"),
      cf = $("#cf"),
      NF = fcs.length,
      fA = $("#fbgA"),
      fB = $("#fbgB");
    let fIdx = 0,
      fTimer = null,
      fHold = false,
      bgFlip = false;
    $("#cfTot").textContent = String(NF).padStart(2, "0");
    const dots = $("#cfDots");
    fcs.forEach(() => dots.appendChild(document.createElement("i")));
    function layCF(off = 0) {
      if (!Number.isFinite(off)) off = 0; // a drag measured before the cards have a width gives NaN
      const narrow = innerWidth < 700;
      fcs.forEach((c, i) => {
        let d = i - fIdx - off;
        while (d > NF / 2) d -= NF;
        while (d < -NF / 2) d += NF;
        const a = Math.abs(d),
          k = Math.min(a, 1);
        const x = d * (narrow ? 78 : 66),
          rz = -Math.min(a, 3) * (narrow ? 120 : 160),
          ry = -Math.max(-3, Math.min(3, d)) * (narrow ? 18 : 24),
          sc = 1 - k * 0.1;
        c.style.transform = `translateX(${x}%) translateZ(${rz}px) rotateY(${ry}deg) scale(${sc})`;
        c.style.zIndex = 20 - Math.round(a * 2);
        c.style.opacity = a > 2.5 ? 0 : a <= 1 ? 1 - k * 0.45 : Math.max(0, 0.55 - (a > 2 ? (a - 2) * 1.1 : 0));
        c.style.filter = a > 0.02 ? `brightness(${1 - k * 0.3}) saturate(${1 - k * 0.2})` : "none";
        c.style.pointerEvents = a > 2 ? "none" : "auto";
        c.classList.toggle("on", a < 0.5);
        const v = c.querySelector("video");
        if (a < 0.5) {
          v.preload = "auto";
          if (!reduce && cfVisible && v.paused) v.play().catch(() => {});
        } else if (!v.paused) {
          v.pause();
        }
      });
      const cur = (((fIdx + Math.round(off)) % NF) + NF) % NF;
      $("#cfNum").textContent = String(cur + 1).padStart(2, "0");
      [...dots.children].forEach((d, i) => d.classList.toggle("on", i === cur));
      if (cur !== bgIdx) {
        bgIdx = cur;
        const url = `url("${fcs[cur].dataset.poster}")`;
        bgFlip = !bgFlip;
        const on = bgFlip ? fA : fB,
          off2 = bgFlip ? fB : fA;
        on.style.backgroundImage = url;
        on.classList.add("on");
        off2.classList.remove("on");
      }
    }
    let bgIdx = -1;
    function goF(n) {
      fIdx = (n + NF) % NF;
      layCF();
    }
    let cfVisible = false;
    $("#cfPrev").addEventListener("click", () => goF(fIdx - 1));
    $("#cfNext").addEventListener("click", () => goF(fIdx + 1));
    dragFollow(
      cf,
      () => fcs[0].offsetWidth * (innerWidth < 700 ? 0.78 : 0.66),
      (off) => layCF(off),
      (n) => goF(fIdx + n),
      fcs,
      (i) => {
        if (i !== fIdx) goF(i);
      },
      ".watch",
    );
    cf.addEventListener("mouseenter", () => (fHold = true));
    cf.addEventListener("mouseleave", () => (fHold = false));
    addEventListener("keydown", (e) => {
      if (!cfVisible || $("#lb").classList.contains("on")) return;
      if (e.key === "ArrowRight") goF(fIdx + 1);
      if (e.key === "ArrowLeft") goF(fIdx - 1);
    });
    addEventListener("resize", layCF);
    const fio = new IntersectionObserver(
      (es) => {
        cfVisible = es[0].isIntersecting;
        clearInterval(fTimer);
        layCF();
        if (cfVisible && !reduce)
          fTimer = setInterval(() => {
            if (!fHold) goF(fIdx + 1);
          }, 6000);
      },
      { threshold: 0.35 },
    );
    fio.observe(cf);
    layCF();
  }
  if ($("#lb")) {
    const lb = $("#lb"),
      lbv = $("#lbv");
    $$(".watch").forEach((b) =>
      b.addEventListener("click", (e) => {
        e.stopPropagation();
        const card = b.closest(".fcard");
        const v = card.querySelector("video");
        const full = card.dataset.full; // the brand film card opens the full film, with sound
        lbv.src = full || v.getAttribute("src");
        lbv.poster = v.poster;
        lbv.muted = !full;
        lbv.loop = !full;
        lb.classList.add("on");
        lb.setAttribute("aria-hidden", "false");
        lbv.play().catch(() => {});
      }),
    );
    function closeLB() {
      lb.classList.remove("on");
      lb.setAttribute("aria-hidden", "true");
      lbv.pause();
    }
    $("#lbClose").addEventListener("click", closeLB);
    lb.addEventListener("click", (e) => {
      if (e.target === lb) closeLB();
    });
    addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeLB();
    });
  }
  /* ---------- 8. Experience-centre map ----------
     Rough positions of the three centres on the drawn map. */
  const PL = [
    { n: "HBR Layout", x: 340, y: 170, img: "/assets/m/p_lobby.webp", q: "HUB+Interior+HBR+Layout+Bengaluru" },
    { n: "JP Nagar", x: 230, y: 420, img: "/assets/m/p_kitchen.webp", q: "HUB+Interior+JP+Nagar+Bengaluru" },
    { n: "Sarjapur Road", x: 450, y: 430, img: "/assets/m/p_kl.webp", q: "HUB+Interior+Sarjapur+Road+Bengaluru" },
  ];
  const pdir = $("#pdir");
  const svg = $("#map svg"),
    peek = $("#peek"),
    pimg = peek.querySelector("img"),
    NS = "http://www.w3.org/2000/svg";
  const pins = PL.map((p) => {
    const g = document.createElementNS(NS, "g");
    g.setAttribute("class", "pin");
    g.setAttribute("transform", `translate(${p.x} ${p.y})`);
    g.innerHTML = `<circle class="halo" r="14"/><circle class="dot" r="4.5"/><text x="20" y="4">${p.n}</text>`;
    svg.appendChild(g);
    return g;
  });
  function place(i) {
    $$("#places button").forEach((b, j) => b.setAttribute("aria-current", j === i));
    pins.forEach((g, j) => g.classList.toggle("on", j === i));
    const p = PL[i];
    pimg.src = p.img;
    if (pdir) {
      pdir.href = "https://www.google.com/maps/dir/?api=1&destination=" + p.q;
      pdir.setAttribute("aria-label", "Directions to HUB Interior, " + p.n);
    }
    peek.style.left = Math.min(58, Math.max(2, p.x / 6 - 44)) + "%";
    peek.style.top = Math.min(64, Math.max(2, p.y / 6 - 38)) + "%";
    peek.classList.add("on");
  }
  $$("#places button").forEach((b) => {
    const i = +b.dataset.p;
    ["mouseenter", "focus", "click"].forEach((ev) => b.addEventListener(ev, () => place(i)));
  });
  place(0);
  /* ---------- 9. Form tabs ---------- */
  $$(".tabs button").forEach((b) =>
    b.addEventListener("click", () => $$(".tabs button").forEach((x) => x.setAttribute("aria-selected", x === b))),
  );
})();

/* ---------- 10. Film / offer slider under the hero (section #ads) ----------
   Add a slide: copy one <article class="ad"> in index.html.
   Video slides play to the end; photo slides stay for 7 seconds. */
(function () {
  const box = document.getElementById("ads");
  if (!box) return;
  const slides = [...box.querySelectorAll(".ad")],
    dots = box.querySelector(".ads-dots"),
    snd = box.querySelector('[data-ad="sound"]');
  let i = 0,
    timer = null;
  slides.forEach((s, k) => {
    const b = document.createElement("button");
    b.type = "button";
    b.setAttribute("aria-label", "Show slide " + (k + 1));
    b.onclick = () => go(k);
    dots.appendChild(b);
  });
  function go(k) {
    clearTimeout(timer);
    const old = slides[i].querySelector("video");
    if (old) old.pause();
    i = (k + slides.length) % slides.length;
    slides.forEach((s, j) => s.classList.toggle("on", j === i));
    [...dots.children].forEach((d, j) => d.setAttribute("aria-current", j === i));
    const v = slides[i].querySelector("video");
    if (v) {
      if (!v.src) v.src = v.dataset.src;
      v.currentTime = 0;
      v.play().catch(() => {});
      v.onended = () => go(i + 1);
      snd.hidden = false;
    } else {
      snd.hidden = true;
      timer = setTimeout(() => go(i + 1), 7000);
    }
  }
  box.querySelector('[data-ad="prev"]').onclick = () => go(i - 1);
  box.querySelector('[data-ad="next"]').onclick = () => go(i + 1);
  snd.onclick = () => {
    const v = slides[i].querySelector("video");
    if (!v) return;
    v.muted = !v.muted;
    snd.textContent = v.muted ? "Sound on" : "Sound off";
  };
  let sx = null;
  box.addEventListener("pointerdown", (e) => (sx = e.clientX));
  box.addEventListener("pointerup", (e) => {
    if (sx === null) return;
    const d = e.clientX - sx;
    if (Math.abs(d) > 50) go(i + (d < 0 ? 1 : -1));
    sx = null;
  });
  /* only start playing when the slider is on screen */
  new IntersectionObserver(
    (es) =>
      es.forEach((e) => {
        const v = slides[i].querySelector("video");
        if (e.isIntersecting) {
          if (!box.dataset.started) {
            box.dataset.started = 1;
            go(0);
          } else if (v) v.play().catch(() => {});
        } else if (v) v.pause();
      }),
    { threshold: 0.35 },
  ).observe(box);
})();

/* ---------- 11. "Watch the film" button: plays the brand film with sound ---------- */
(function () {
  const b = document.querySelector("[data-film]"),
    v = document.getElementById("whyFilm");
  if (!b || !v) return;
  b.addEventListener("click", () => {
    v.preload = "auto";
    v.muted = false;
    v.play().catch(() => {});
    v.scrollIntoView({ behavior: "smooth", block: "center" });
  });
})();
