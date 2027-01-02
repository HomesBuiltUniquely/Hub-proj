/* HUB interior cost calculator (calculator page and the home page).
   Seven steps, like the current hubinterior.com calculator, with a picture on every choice:
     1 Home type  2 Rooms  3 Wardrobe (door type + height)  4 Kitchen (layout + size + units)
     5 Other units (optional)  6 Board and finish  7 Details  -> the estimate (8).
   Steps 3 and 4 are skipped when no bedroom or kitchen is picked.
   Prices and factors come from content/new-site/settings/calculator.json, printed into #calcData.
   The finish picks the package: laminate = Essential, membrane = Premium, acrylic = Luxe.
   Estimate = sum of (rooms x package price) x home factor x board factor, where
     bedrooms use the wardrobe door and height factors and the kitchen the layout and size factors.
   Units (loft, TV unit, ...) are listed as "priced by your designer". Shown as a range: low to low x spread.
   Each choice gets a tick, a soft click sound and a short vibration (window.HUB.tick in site.js). */
(function () {
  const root = document.getElementById("calc");
  if (!root) return;
  const data = JSON.parse(document.getElementById("calcData").textContent);
  const $ = (s) => root.querySelector(s);
  const $$ = (s) => [...root.querySelectorAll(s)];
  const feel = () => window.HUB && window.HUB.tick && window.HUB.tick();
  const LAST = 7; // the details step; 8 is the result

  const state = { step: 1, home: null, rooms: {}, w: {}, k: { units: [] }, others: [], board: null, finish: null };
  const next = $("#calcNext"),
    back = $("#calcBack"),
    form = $("#calcForm"),
    err = $(".calc-err");

  const lakh = (v) => {
    const r = Math.round(v * 10) / 10;
    return r % 1 === 0 ? r.toFixed(0) : r.toFixed(1);
  };
  const find = (list, id) => (list || []).find((x) => x.id === id);
  const homeOf = (id) => find(data.homes, id);
  const packOf = (id) => find(data.packages, id);
  const finishOf = (id) => find(data.materials && data.materials.finishes, id);
  const kitchenSize = () => find(data.kitchen.sizes, state.k.size);
  const has = (room) => (state.rooms[room] || 0) > 0;
  // steps 3 (wardrobe) and 4 (kitchen) only apply when a bedroom or kitchen is picked
  const applies = (step) => (step === 3 ? has("bedroom") && !!data.wardrobe : step === 4 ? has("kitchen") && !!data.kitchen : true);

  function estimate(packId) {
    const pack = packOf(packId);
    const home = homeOf(state.home);
    const board = find(data.materials && data.materials.boards, state.board);
    const bf = board ? board.factor : 1;
    const lines = [];
    let total = 0;
    data.rooms.forEach((r) => {
      const n = state.rooms[r.id] || 0;
      if (!n) return;
      let f = 1,
        label = n > 1 ? `${r.label} × ${n}` : r.label;
      if (r.id === "bedroom" && data.wardrobe) {
        const T = find(data.wardrobe.types, state.w.type),
          H = find(data.wardrobe.heights, state.w.height);
        if (T) f *= T.factor;
        if (H) f *= H.factor;
        if (T) label += `, ${T.label.toLowerCase()} wardrobe${H ? " " + H.label : ""}`;
      }
      if (r.id === "kitchen" && data.kitchen) {
        const L = find(data.kitchen.layouts, state.k.layout),
          S = kitchenSize();
        if (L) f *= L.factor;
        if (S) f *= S.factor;
        if (L) label += `, ${L.label}${S && S.id !== "unsure" ? ", " + S.label.toLowerCase() : ""}`;
      }
      const v = n * (pack.prices[r.id] || 0) * home.factor * f * bf;
      total += v;
      lines.push({ label, value: v });
    });
    const unitName = (list, id) => (find(list, id) || {}).label || id;
    state.k.units.forEach((u) => lines.push({ label: "Kitchen: " + unitName(data.kitchen.units, u), value: null }));
    state.others.forEach((o) => lines.push({ label: unitName(data.others, o), value: null }));
    const low = Math.max(total, data.minimumLakh);
    return { low, high: low * data.spread, lines, belowMin: total < data.minimumLakh };
  }

  function canGo() {
    switch (state.step) {
      case 1:
        return !!state.home;
      case 2:
        return Object.values(state.rooms).some((n) => n > 0);
      case 3:
        return !!state.w.type && !!state.w.height;
      case 4:
        return !!state.k.layout && !!state.k.size;
      case 6:
        return !!state.board && !!state.finish;
      default:
        return true;
    }
  }

  function picked() {
    const home = homeOf(state.home);
    const n = Object.values(state.rooms).reduce((a, b) => a + b, 0);
    const f = finishOf(state.finish);
    const b = find(data.materials.boards, state.board);
    return `${home.label} · ${n} rooms · ${b ? b.label + " board" : ""} · ${f ? f.label + " finish" : ""}`;
  }

  function show(step, scroll = true) {
    state.step = step;
    root.dataset.step = String(step);
    $$("[data-pane]").forEach((p) => (p.hidden = +p.dataset.pane !== step));
    $$(".calc-steps li").forEach((li) => {
      const n = +li.dataset.n;
      li.classList.toggle("on", n === step);
      li.classList.toggle("done", n < step);
      li.classList.toggle("skip", !applies(n) && n > 2);
    });
    $("#calcBar").style.transform = `scaleX(${Math.min(1, step / LAST)})`;
    back.hidden = step <= 1 || step > LAST;
    next.hidden = step === 0 || step > LAST;
    next.innerHTML = step === LAST ? "See my estimate <i></i>" : step === 5 && !state.others.length ? "Skip <i></i>" : "Next <i></i>";
    next.disabled = !canGo();
    if (step === 2) paintRooms();
    if (step === LAST) $("#calcPicked").textContent = picked();
    const pane = root.querySelector(`[data-pane="${step}"]`);
    if (pane) {
      pane.classList.remove("calc-in");
      void pane.offsetWidth;
      pane.classList.add("calc-in");
    }
    const box = root.closest(".calc-modal-in");
    if (scroll && box) box.scrollTo({ top: 0, behavior: "smooth" });
    else {
      const top = root.getBoundingClientRect().top;
      if (scroll && (top < 0 || top > innerHeight * 0.5)) root.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }
  const go = (dir) => {
    let s = state.step + dir;
    while (s > 2 && s < LAST && !applies(s)) s += dir;
    show(Math.max(1, s));
  };

  /* 1. home type: suggests the rooms */
  $$('input[name="home"]').forEach((input) =>
    input.addEventListener("change", () => {
      if (state.home !== input.value) state.rooms = { ...homeOf(input.value).rooms };
      state.home = input.value;
      next.disabled = !canGo();
    }),
  );

  /* 2. rooms */
  function paintRooms() {
    $$(".calc-rooms li").forEach((li) => {
      const n = state.rooms[li.dataset.room] || 0;
      li.querySelector("output").textContent = n;
      li.classList.toggle("on", n > 0);
      li.querySelector('[data-d="-1"]').disabled = n === 0;
      li.querySelector('[data-d="1"]').disabled = n >= +li.dataset.max;
    });
    next.disabled = !canGo();
  }
  $$(".calc-rooms li").forEach((li) =>
    li.querySelectorAll("button").forEach((b) =>
      b.addEventListener("click", () => {
        const id = li.dataset.room;
        const n = Math.min(+li.dataset.max, Math.max(0, (state.rooms[id] || 0) + +b.dataset.d));
        if (n !== (state.rooms[id] || 0)) feel();
        state.rooms[id] = n;
        paintRooms();
        const out = li.querySelector("output");
        out.classList.remove("bump");
        void out.offsetWidth;
        out.classList.add("bump");
      }),
    ),
  );

  /* single choices */
  const bind = (name, set) =>
    $$(`input[name="${name}"]`).forEach((i) =>
      i.addEventListener("change", () => {
        set(i.value);
        next.disabled = !canGo();
      }),
    );
  bind("wtype", (v) => (state.w.type = v));
  bind("wheight", (v) => (state.w.height = v));
  bind("klayout", (v) => (state.k.layout = v));
  bind("ksize", (v) => (state.k.size = v));
  bind("board", (v) => (state.board = v));
  bind("finish", (v) => (state.finish = v));
  /* multiple choices */
  const many = (name) => $$(`input[name="${name}"]:checked`).map((i) => i.value);
  $$('input[name="kunit"]').forEach((i) => i.addEventListener("change", () => (state.k.units = many("kunit"))));
  $$('input[name="other"]').forEach((i) =>
    i.addEventListener("change", () => {
      state.others = many("other");
      next.innerHTML = state.others.length ? "Next <i></i>" : "Skip <i></i>";
    }),
  );

  /* details: send the lead, then show the estimate */
  function summary(e) {
    const home = homeOf(state.home);
    const name = (list, id) => (find(list, id) || {}).label || "";
    const rooms = data.rooms
      .filter((r) => state.rooms[r.id])
      .map((r) => `${r.label} ${state.rooms[r.id]}`)
      .join(", ");
    const parts = [`Rooms: ${rooms}`];
    if (applies(3)) parts.push(`Wardrobe: ${name(data.wardrobe.types, state.w.type)}, ${name(data.wardrobe.heights, state.w.height)}`);
    if (applies(4))
      parts.push(
        `Kitchen: ${name(data.kitchen.layouts, state.k.layout)}, ${name(data.kitchen.sizes, state.k.size)}${state.k.units.length ? ", units: " + state.k.units.map((u) => name(data.kitchen.units, u)).join(", ") : ""}`,
      );
    if (state.others.length) parts.push(`Other units: ${state.others.map((o) => name(data.others, o)).join(", ")}`);
    parts.push(`Board: ${name(data.materials.boards, state.board)}, finish: ${name(data.materials.finishes, state.finish)}`);
    return {
      home: home.label,
      budget: `₹${lakh(e.low)}–${lakh(e.high)} lakh (estimate)`,
      message: `Cost calculator. ${parts.join(". ")}`,
    };
  }

  async function submit() {
    err.textContent = "";
    const name = form.name.value.trim(),
      phone = form.phone.value.replace(/[\s\-()]/g, "").replace(/^(?:\+?91|0)(?=\d{10}$)/, ""),
      email = form.email.value.trim(),
      pin = form.pincode.value.trim();
    if (name.length < 2) return (err.textContent = "Please enter your name.");
    if (!/^[6-9]\d{9}$/.test(phone)) return (err.textContent = "Please enter a valid 10-digit mobile number.");
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return (err.textContent = "Please check your email, or leave it empty.");
    if (!(window.HUB_PINS || []).includes(pin)) return (err.textContent = "Sorry, we don't serve this pincode yet. Please check it or call us.");
    const e = estimate(finishOf(state.finish).pack);
    const body = new FormData();
    body.set("form-name", "calculator");
    body.set("source", "cost calculator");
    body.set("page", location.pathname);
    body.set("name", name);
    body.set("phone", phone);
    if (email) body.set("email", email);
    body.set("pincode", pin);
    if (form.whatsapp.checked) body.set("whatsapp", "yes");
    body.set("bot-field", form["bot-field"].value);
    Object.entries(summary(e)).forEach(([k, v]) => body.set(k, v));
    next.disabled = true;
    // the mobile number is confirmed by OTP first (site.js); the lead is then sent with the pass
    const pass = window.HUB && window.HUB.verifyPhone ? await window.HUB.verifyPhone(form, phone) : "";
    if (pass === null) {
      next.disabled = false;
      return;
    }
    if (pass) body.set("otp-pass", pass);
    next.innerHTML = "Calculating…";
    try {
      const res = await fetch("/api/lead/", { method: "POST", body });
      if (res.status === 422) {
        const j = await res.json().catch(() => ({}));
        next.disabled = false;
        next.innerHTML = "See my estimate <i></i>";
        return (err.textContent = j.error || "Please check your details.");
      }
    } catch (_) {
      /* network trouble: still show the estimate */
    }
    result(true);
  }

  // numbers roll up to the estimate
  function countUp(el, to, suffix) {
    const start = performance.now(),
      dur = 900;
    const stepFn = (t) => {
      const k = Math.min(1, (t - start) / dur),
        eased = 1 - Math.pow(1 - k, 3);
      el.textContent = (suffix ? "" : "₹") + lakh(to * eased) + (suffix || "");
      if (k < 1) requestAnimationFrame(stepFn);
    };
    requestAnimationFrame(stepFn);
  }

  function result(first) {
    const fin = finishOf(state.finish);
    const e = estimate(fin.pack);
    show(LAST + 1);
    if (first) {
      countUp($("#calcLow"), e.low);
      countUp($("#calcHigh"), e.high, " lakh");
      if (window.HUB && window.HUB.success) window.HUB.success($(".calc-result"));
    } else {
      $("#calcLow").textContent = `₹${lakh(e.low)}`;
      $("#calcHigh").textContent = `${lakh(e.high)} lakh`;
    }
    $("#calcFor").textContent = picked();
    const rows = $("#calcRows");
    rows.innerHTML = "";
    e.lines.forEach((l) => {
      const tr = document.createElement("tr");
      const a = document.createElement("th"),
        b = document.createElement("td");
      a.scope = "row";
      a.textContent = l.label;
      b.textContent = l.value === null ? "priced by your designer" : `from ₹${lakh(l.value)} lakh`;
      tr.append(a, b);
      rows.appendChild(tr);
    });
    if (e.belowMin) {
      const tr = document.createElement("tr");
      tr.innerHTML = `<th scope="row">Minimum project value</th><td>₹${lakh(data.minimumLakh)} lakh</td>`;
      rows.appendChild(tr);
    }
    const cmp = $("#calcCompare");
    cmp.innerHTML = "";
    data.materials.finishes.forEach((f) => {
      const x = estimate(f.pack);
      const b = document.createElement("button");
      b.type = "button";
      b.className = "calc-cp" + (f.id === state.finish ? " on" : "");
      b.setAttribute("aria-pressed", f.id === state.finish);
      b.innerHTML = `<span>${f.label}</span><b>₹${lakh(x.low)}–${lakh(x.high)} L</b>`;
      b.addEventListener("click", () => {
        feel();
        state.finish = f.id;
        const radio = root.querySelector(`input[name="finish"][value="${f.id}"]`);
        if (radio) radio.checked = true;
        result(false);
      });
      cmp.appendChild(b);
    });
  }

  next.addEventListener("click", () => {
    if (!canGo()) return;
    if (state.step === LAST) return submit();
    go(1);
  });
  back.addEventListener("click", () => go(-1));
  form.addEventListener("submit", (ev) => {
    ev.preventDefault();
    submit();
  });
  $("#calcRestart").addEventListener("click", () => show(1));

  /* start screen: the steps open after "Calculate your cost" */
  $("#calcGo").addEventListener("click", () => show(1));

  /* the calculator in a pop-up window (home page, landing page): any [data-calc-open] opens it */
  const modal = root.closest(".calc-modal");
  if (modal) {
    let lastFocus = null;
    const open = () => {
      lastFocus = document.activeElement;
      modal.hidden = false;
      document.documentElement.classList.add("calc-modal-open");
      requestAnimationFrame(() => modal.classList.add("on"));
      if (state.step === 0) show(1, false);
      modal.querySelector(".calc-modal-in").scrollTop = 0;
      setTimeout(() => modal.querySelector(".calc-modal-x").focus({ preventScroll: true }), 50);
    };
    const close = () => {
      modal.classList.remove("on");
      document.documentElement.classList.remove("calc-modal-open");
      setTimeout(() => (modal.hidden = true), 250);
      if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
    };
    document.addEventListener("click", (e) => {
      const opener = e.target.closest && e.target.closest("[data-calc-open], a[href$='/new/interior-cost-calculator/']");
      if (opener) {
        e.preventDefault();
        return open();
      }
      if (e.target === modal || (e.target.closest && e.target.closest("[data-calc-close]"))) close();
      // "Book free consultation" from the estimate: close this window first; the booking pop-up
      // opens (home and other pages), or on the landing page the page scrolls to its own form
      const book = e.target.closest && e.target.closest("[data-consult]");
      if (book && modal.contains(book)) {
        close();
        const lpForm = document.getElementById("lpForm");
        if (!(window.HUB && window.HUB.openConsult) && lpForm) {
          e.preventDefault();
          setTimeout(() => lpForm.scrollIntoView({ behavior: "smooth", block: "start" }), 260);
        }
      }
    });
    addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !modal.hidden && !document.querySelector(".otp-box")) close();
    });
  }

  show(0, false);
  // Links can preselect a home: ?home=2bhk
  const wanted = new URLSearchParams(location.search).get("home");
  const homePick = wanted && root.querySelector(`input[name="home"][value="${wanted.replace(/[^a-z0-9-]/gi, "")}"]`);
  if (homePick) {
    homePick.checked = true;
    homePick.dispatchEvent(new Event("change"));
    if (!modal) show(1, false);
  }
})();
