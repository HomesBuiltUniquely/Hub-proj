/*
 * HUB Interior – home page script (index.html only; site.js runs first)
 *
 * Sections in this file:
 *   1. Headings that rise word by word
 *   2. Walkthrough (scroll to walk through the showroom)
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
  /* ---------- 2. Walkthrough (scroll to walk through the showroom) ----------
     220 pictures from the original film in assets/film/ (phones: assets/film-m/).
     How it stays smooth:
       - The scroll position alone decides the picture. Nothing plays by itself.
       - FILM.at says where on the scroll each picture sits, so the camera keeps one even speed.
       - FILM.move holds the camera move between two pictures (scale, shift), so the picture also moves
         a little between frames instead of jumping from one to the next.
       - Pictures are decoded ahead of time around the current position, never while scrolling. */
  const FILM = {"at":[0.0,0.0014,0.0028,0.0043,0.0057,0.0072,0.0086,0.0102,0.0118,0.014,0.0167,0.0203,0.0233,0.026,0.0284,0.031,0.0336,0.0364,0.0392,0.0423,0.0456,0.0494,0.0537,0.0576,0.0612,0.0648,0.0685,0.0723,0.0761,0.08,0.0838,0.0878,0.0918,0.096,0.1003,0.1048,0.1092,0.1136,0.1178,0.1219,0.126,0.1302,0.1344,0.1389,0.1437,0.1491,0.1537,0.1577,0.1611,0.1645,0.1677,0.1709,0.1741,0.1776,0.1813,0.1852,0.1894,0.1939,0.1987,0.2038,0.2092,0.2151,0.2212,0.2274,0.2338,0.2405,0.2482,0.2568,0.267,0.2759,0.2837,0.2901,0.2949,0.299,0.3027,0.3065,0.3102,0.3139,0.3176,0.3216,0.326,0.3311,0.3361,0.3406,0.3447,0.3486,0.3525,0.3555,0.3578,0.3595,0.3611,0.3626,0.3641,0.3655,0.3669,0.3683,0.3697,0.3713,0.3732,0.3758,0.3786,0.3816,0.3847,0.3877,0.3907,0.3937,0.3967,0.3997,0.4028,0.4058,0.4088,0.4118,0.4148,0.4179,0.4209,0.4239,0.4269,0.4299,0.4328,0.4353,0.4372,0.4389,0.4405,0.4421,0.4439,0.4455,0.447,0.4484,0.4498,0.4512,0.4526,0.4541,0.4555,0.4569,0.4583,0.4597,0.4612,0.4626,0.464,0.4654,0.467,0.4688,0.4711,0.4737,0.4778,0.4841,0.4934,0.5024,0.511,0.5192,0.5274,0.5357,0.5439,0.5524,0.5609,0.5694,0.5777,0.5861,0.5946,0.6029,0.6112,0.6194,0.6276,0.6357,0.6439,0.652,0.66,0.6689,0.679,0.691,0.701,0.7099,0.7177,0.7254,0.7328,0.7401,0.7473,0.7543,0.7612,0.7678,0.7741,0.78,0.7856,0.7912,0.7967,0.8022,0.8077,0.8131,0.8185,0.824,0.8306,0.8382,0.8477,0.8559,0.8631,0.8695,0.8757,0.882,0.8882,0.8944,0.9007,0.9067,0.9128,0.9188,0.925,0.9313,0.9377,0.9443,0.951,0.9577,0.9645,0.9713,0.9781,0.9843,0.9893,0.9923,0.9945,0.9962,0.998,1.0],"move":[[1.004,0.0004,-0.0017],[1.0037,0.0005,-0.0017],[1.0045,0.0007,-0.0019],[1.005,0.0008,-0.002],[1.0064,0.0012,-0.0026],[1.0062,0.0011,-0.0025],[1.0071,0.0013,-0.0027],[1.0071,0.0014,-0.0027],[1.0085,0.0014,-0.003],[1.0079,0.0015,-0.0033],[1.0271,0.0049,-0.0097],[1.0096,0.0015,-0.004],[1.0106,0.0019,-0.0041],[1.0108,0.0019,-0.0041],[1.0128,0.0023,-0.005],[1.0114,0.0019,-0.0047],[1.0128,0.0023,-0.0053],[1.0118,0.002,-0.0045],[1.0147,0.0031,-0.0061],[1.0152,0.0031,-0.0057],[1.0149,0.0027,-0.0057],[1.0226,0.0016,-0.0098],[1.0176,0.0032,-0.0065],[1.0145,0.0027,-0.0061],[1.0175,0.0037,-0.0061],[1.013,0.0018,-0.0053],[1.0166,0.0025,-0.0066],[1.012,0.0006,-0.006],[1.0208,0.0052,-0.0067],[1.0229,0.0056,-0.0055],[1.0127,-0.0002,-0.0064],[1.0135,0.0009,-0.006],[1.0127,-0.0008,-0.0057],[1.0152,0.0011,-0.0057],[1.0145,-0.0005,-0.0063],[1.0152,-0.0001,-0.0064],[1.0228,0.0044,-0.0051],[1.0141,-0.0002,-0.0059],[1.0164,0.0009,-0.0056],[1.0173,0.0012,-0.0055],[1.0175,0.0013,-0.0047],[1.0143,-0.0006,-0.0055],[1.0178,0.0017,-0.0049],[1.0172,0.0008,-0.0051],[1.0317,-0.0001,-0.0085],[1.0177,0.0018,-0.0049],[1.0152,0.0007,-0.0041],[1.0152,0.0007,-0.0037],[1.0144,0.0005,-0.0029],[1.0131,-0.0006,-0.003],[1.0153,0.0011,-0.0027],[1.0165,0.0013,-0.0024],[1.0176,0.0014,-0.0021],[1.0186,0.001,-0.0025],[1.0205,0.0013,-0.0023],[1.0224,0.0013,-0.0018],[1.0238,0.0007,-0.0015],[1.0259,0.0007,-0.0024],[1.0267,0.0004,-0.002],[1.0284,0.0001,-0.0019],[1.03,0.0001,-0.0028],[1.0312,-0.0004,-0.0025],[1.0309,-0.0011,-0.0022],[1.032,-0.0023,-0.0004],[1.0328,-0.0001,-0.0026],[1.0324,-0.0012,-0.0016],[1.0328,-0.0016,-0.0026],[1.0,0.0,0.0],[1.0397,-0.0013,-0.0027],[1.0379,-0.0024,-0.0018],[1.0367,-0.0061,-0.0016],[1,0,0],[1,0,0],[1,0,0],[1,0,0],[1,0,0],[1,0,0],[1,0,0],[1,0,0],[1,0,0],[1.0297,-0.0014,0.002],[1.0228,-0.0026,0.0008],[1.019,-0.0025,-0.0002],[1.0156,-0.0026,0.0002],[1.0136,-0.0032,-0.0002],[1.024,-0.0051,0.0003],[1.0126,-0.001,0.0006],[1.0081,-0.0019,-0.0004],[1.0071,-0.0021,0.0001],[1.0065,-0.0017,-0.0001],[1.0056,-0.0018,-0.0001],[1.005,-0.0015,-0.0001],[1.006,-0.0008,0.0004],[1.0049,-0.0007,0.0003],[1.0036,-0.0009,0.0002],[1.0031,-0.0005,0.0001],[1.0025,-0.0005,0.0003],[1.0016,-0.0001,0.0001],[1.0,0.0,0.0],[1.0,0.0,0.0],[1.0,0.0,0.0],[1.0,0.0,0.0],[1.0,0.0,0.0],[1.0,0.0,0.0],[1.0,0.0,0.0],[1.0,0.0,0.0],[1.0,0.0,0.0],[1.0,0.0,0.0],[1.0,0.0,0.0],[1.0,0.0,0.0],[1.0,0.0,0.0],[1.0,0.0,0.0],[1.0,0.0,0.0],[1.0,0.0,0.0],[1.0,0.0,0.0],[1.0,0.0,0.0],[1.0,0.0,0.0],[1.0,0.0,0.0],[1.0,0.0,0.0],[1.0068,0.0001,0.0004],[1.0069,0.0001,-0.0002],[1.0087,-0.0003,-0.0002],[1.0121,0.0008,-0.0002],[1.0045,-0.0009,-0.0001],[1.0078,-0.0004,-0.0],[0.9999,0.0001,-0.0006],[0.9992,-0.0,-0.0007],[1.0003,0.0002,-0.0006],[1.003,0.0003,-0.0004],[1.0011,0.0001,-0.0005],[1.0071,-0.0001,-0.0001],[1.0027,0.0003,-0.0003],[1.0054,0.0,-0.0002],[1.0052,-0.0002,-0.0003],[1.0044,-0.0001,-0.0],[1.0034,-0.0,-0.0003],[1.0021,0.0,-0.0003],[1.0014,-0.0005,-0.0003],[1.0013,0.0001,-0.0006],[1.0005,-0.0002,-0.0003],[1.0002,0.0,-0.0004],[1.0317,-0.0012,-0.0005],[1.0239,-0.0007,-0.0001],[1.0207,-0.0003,0.0004],[0.9967,-0.0112,-0.0006],[1.0047,-0.043,0.0015],[1.002,-0.0245,-0.0007],[1.0018,-0.0256,0.0001],[0.9987,-0.0255,-0.0006],[0.998,-0.0253,0.0011],[1.0005,-0.0254,-0.0006],[0.999,-0.0251,0.0002],[1.0016,-0.0261,-0.0006],[1.0026,-0.0272,0.0011],[1.0023,-0.0263,-0.0004],[1.0016,-0.0251,-0.0002],[1.0015,-0.0262,0.0007],[1.0002,-0.0255,-0.0005],[1.0006,-0.0246,-0.0001],[1.0009,-0.0251,-0.0003],[1.0025,-0.0259,0.0008],[1.0056,-0.0246,0.0005],[1.0044,-0.0236,0.0003],[1.004,-0.0247,-0.0001],[1.0044,-0.0241,0.0007],[1.0033,-0.0233,-0.0007],[1.0047,-0.0232,0.0004],[1.0015,-0.0255,-0.0003],[1.0072,-0.0536,0.0011],[1.0088,-0.0204,-0.0],[1.0087,-0.0206,0.0008],[1.0086,-0.0207,0.0004],[1.0086,-0.02,0.001],[1.0089,-0.0199,-0.0002],[1.0082,-0.02,0.0009],[1.009,-0.0194,0.0006],[1.0089,-0.0197,0.001],[1.009,-0.0199,0.0003],[1.008,-0.0183,0.0004],[1.0085,-0.0186,0.0009],[1.0008,-0.0138,-0.0001],[0.9999,-0.014,-0.0001],[0.9997,-0.0146,0.0],[1.0011,-0.0139,0.0005],[1.0009,-0.014,-0.0003],[1.0013,-0.0137,0.0001],[1.0009,-0.0135,0.0],[0.9993,-0.0147,0.0005],[1.0007,-0.0135,-0.0003],[1.0007,-0.0134,0.0001],[1.0008,-0.0139,-0.0003],[1.0049,-0.028,0.001],[1.0,-0.0142,-0.0005],[1.0013,-0.0149,-0.0003],[1.0066,-0.0193,-0.0005],[1.0055,-0.0192,0.0007],[1.0055,-0.0196,-0.0005],[1.004,-0.0168,0.0002],[1.0019,-0.0199,0.0],[1.0034,-0.0169,0.0004],[1.0033,-0.0159,-0.0002],[1.0009,-0.015,-0.0],[1.0047,-0.0173,0.0],[1.0035,-0.0155,0.0005],[0.9998,-0.0136,-0.0002],[1.0032,-0.0198,0.0001],[1.0049,-0.0189,0.0001],[1.0025,-0.016,0.0005],[1.0049,-0.0175,-0.0002],[1.0022,-0.0158,0.0002],[1.0069,-0.0172,0.0002],[1.0046,-0.0171,0.0008],[1.0058,-0.0165,0.0001],[1.0034,-0.0157,0.0001],[1.0113,-0.0014,-0.0],[1.0112,-0.0003,-0.0001],[1.0092,-0.0001,-0.0],[1.0116,-0.0,-0.0002],[1.0122,0.0001,-0.0]]};
  const walk = $("#walk");
  const canvas = $("#film");
  const context = canvas.getContext("2d", { alpha: false });
  const isPhone = innerWidth < 760;
  const COUNT = FILM.at.length;
  const frameUrl = (i) => (isPhone ? "/assets/film-m/" : "/assets/film/") + String(i).padStart(3, "0") + ".webp?v=3";

  const heroText = $("#heroL");
  const leftFade = $("#leftFade");
  const corner = $("#corner");
  const secondText = $("#unitBox");
  const clamp = (v) => Math.min(1, Math.max(0, v));
  const soft = (v) => v * v * (3 - 2 * v);

  /* --- loading: small files first as blobs, then decoded in a window around the current picture --- */
  const files = new Array(COUNT); // downloaded picture files
  const asked = new Uint8Array(COUNT);
  const bitmaps = new Map(); // decoded pictures near the current one
  const decoding = new Set();
  const AHEAD = isPhone ? 18 : 12;
  let loading = 0;
  let here = 0; // picture index now

  function nextToLoad() {
    for (let i = 0; i < COUNT; i += 10) if (!asked[i]) return i; // a rough set first, so any position shows something
    for (let d = 0; d < COUNT; d++) {
      if (here + d < COUNT && !asked[here + d]) return here + d;
      if (here - d >= 0 && !asked[here - d]) return here - d;
    }
    return -1;
  }
  function load() {
    while (loading < 8) {
      const i = nextToLoad();
      if (i < 0) return;
      asked[i] = 1;
      loading++;
      fetch(frameUrl(i), { priority: "low" })
        .then((r) => (r.ok ? r.blob() : Promise.reject()))
        .then((b) => {
          files[i] = b;
          decodeAround();
        })
        .catch(() => {})
        .then(() => {
          loading--;
          load();
        });
    }
  }
  const decode =
    "createImageBitmap" in window
      ? (blob) => createImageBitmap(blob)
      : (blob) => {
          const img = new Image();
          img.src = URL.createObjectURL(blob);
          return img.decode().then(() => img);
        };
  function decodeAround() {
    for (let d = 0; d <= AHEAD; d++) {
      for (const i of d ? [here + d, here - d] : [here]) {
        if (decoding.size >= 4) return;
        if (i < 0 || i >= COUNT || !files[i] || bitmaps.has(i) || decoding.has(i)) continue;
        decoding.add(i);
        decode(files[i])
          .then((bmp) => {
            bitmaps.set(i, bmp);
            if (Math.abs(i - here) < 12) {
              dirty = true;
              wake();
            }
          })
          .catch(() => {})
          .then(() => {
            decoding.delete(i);
            tidy();
            decodeAround();
          });
      }
    }
    // the exact pictures are not here yet: use the nearest downloaded one meanwhile
    if (!nearest(here, 6) && decoding.size < 4) {
      for (let d = AHEAD + 1; d < COUNT; d++) {
        const i = files[here - d] ? here - d : files[here + d] ? here + d : -1;
        if (i < 0) continue;
        if (!bitmaps.has(i) && !decoding.has(i)) {
          decoding.add(i);
          decode(files[i])
            .then((bmp) => {
              bitmaps.set(i, bmp);
              dirty = true;
              wake();
            })
            .catch(() => {})
            .then(() => decoding.delete(i));
        }
        return;
      }
    }
  }
  function tidy() {
    if (bitmaps.size <= AHEAD * 2 + 6) return;
    const far = [...bitmaps.keys()].sort((a, b) => Math.abs(b - here) - Math.abs(a - here));
    while (bitmaps.size > AHEAD * 2 + 6) {
      const i = far.shift();
      const bmp = bitmaps.get(i);
      if (bmp.close) bmp.close();
      bitmaps.delete(i);
    }
  }
  function nearest(i, reach) {
    for (let d = 0; d <= reach; d++) {
      if (bitmaps.has(i - d)) return bitmaps.get(i - d);
      if (bitmaps.has(i + d)) return bitmaps.get(i + d);
    }
    return null;
  }

  /* --- drawing --- */
  let size = { w: 0, h: 0 };
  let top = 0;
  let length = 1;
  function measure() {
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    const density = Math.min(devicePixelRatio || 1, 2);
    top = walk.getBoundingClientRect().top + scrollY;
    length = Math.max(1, walk.offsetHeight - canvas.parentElement.offsetHeight);
    // phones change the window height when the address bar hides: only touch the canvas when its size really changed
    if (Math.round(w * density) === size.w && Math.round(h * density) === size.h) return;
    size = { w: Math.round(w * density), h: Math.round(h * density) };
    canvas.width = size.w;
    canvas.height = size.h;
    dirty = true;
    wake();
  }
  const SPARE = 1.035; // the picture is a touch larger than the screen, so small camera moves never show an edge
  function draw(position) {
    let k = Math.min(Math.floor(position), COUNT - 2);
    const f = position - k;
    const move = FILM.move[k];
    let part = f;
    let index = k;
    if (f >= 0.5) {
      index = k + 1;
      part = f - 1;
    }
    let image = bitmaps.get(index);
    let scale = 1;
    let x = 0;
    let y = 0;
    if (image) {
      scale = Math.pow(move[0], part);
      x = move[1] * part;
      y = move[2] * part;
    } else {
      image = nearest(index, COUNT);
      if (!image) return;
    }
    const iw = image.width || image.naturalWidth;
    const ih = image.height || image.naturalHeight;
    const s = Math.max(size.w / iw, size.h / ih) * SPARE * scale;
    const unit = (ih * s) / scale;
    context.drawImage(image, (size.w - iw * s) / 2 + x * unit, (size.h - ih * s) / 2 + y * unit, iw * s, ih * s);
    if (!shown) {
      shown = true;
      canvas.classList.add("on");
    }
  }
  let shown = false;

  // scroll share (0 to 1) -> picture position
  function pictureAt(p) {
    const at = FILM.at;
    let lo = 0;
    let hi = COUNT - 1;
    while (hi - lo > 1) {
      const mid = (lo + hi) >> 1;
      if (at[mid] <= p) lo = mid;
      else hi = mid;
    }
    return lo + clamp((p - at[lo]) / (at[hi] - at[lo] || 1));
  }

  /* --- one step per screen refresh, only while something changes --- */
  let now = 0; // eased scroll share
  let dirty = true;
  let awake = false;
  let last = 0;
  function wake() {
    if (awake) return;
    awake = true;
    last = 0;
    requestAnimationFrame(tick);
  }
  // A finger already scrolls smoothly, so phones follow it closely; a mouse wheel jumps, so computers ease more.
  const FOLLOW = matchMedia("(pointer: coarse)").matches ? 55 : 120; // milliseconds
  function tick(time) {
    const wanted = clamp((scrollY - top) / length);
    const dt = last ? Math.min(time - last, 50) : 16;
    last = time;
    const before = now;
    now += (wanted - now) * (1 - Math.exp(-dt / FOLLOW));
    if (Math.abs(wanted - now) < 0.00015) now = wanted;
    if (now !== before || dirty) {
      dirty = false;
      const position = pictureAt(now);
      const index = Math.round(position);
      if (index !== here) {
        here = index;
        decodeAround();
      }
      draw(position);
      // Two headings only: the first on the street, the second once the doors are open.
      const out = soft(clamp(now / 0.13));
      heroText.style.opacity = 1 - out;
      heroText.style.transform = "translate3d(0," + -20 * out + "px,0)";
      heroText.style.visibility = out === 1 ? "hidden" : "visible";
      leftFade.style.opacity = 1 - out;
      const second = soft(clamp((now - 0.44) / 0.05)) * (1 - soft(clamp((now - 0.66) / 0.06)));
      secondText.style.opacity = second;
      secondText.style.transform = "translate3d(0," + 16 * (1 - second) + "px,0)";
      corner.style.opacity = second;
    }
    if (now !== wanted || dirty) requestAnimationFrame(tick);
    else awake = false;
  }

  // People who asked for less motion or less data get the still first picture only.
  const saveData = navigator.connection && navigator.connection.saveData;
  if (reduceMotion || saveData) {
    walk.style.height = "100vh";
  } else {
    addEventListener("scroll", wake, { passive: true });
    addEventListener("resize", measure);
    addEventListener("load", measure);
    measure();
    load();
    wake();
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
