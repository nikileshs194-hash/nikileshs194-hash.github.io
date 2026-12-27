(() => {
  const C = window.CONTENT, $ = s => document.querySelector(s), still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const el = (tag, cls, html) => { const n = document.createElement(tag); if (cls) n.className = cls; if (html != null) n.innerHTML = html; return n; };
  const esc = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;"), rich = s => esc(s).replace(/\*(.+?)\*/g, "<em>$1</em>");
  const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), ss = (a, b, x) => { x = cl((x - a) / (b - a)); return x * x * (3 - 2 * x); }, mix = (a, b, t) => a + (b - a) * t;
  const io = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2, fmt = (n, d = 0) => n.toLocaleString("en-IN", { minimumFractionDigits: d, maximumFractionDigits: d }), two = n => String(n).padStart(2, "0");

  /* ---------- words ---------- */
  document.querySelectorAll("[data-t]").forEach(n => n.textContent = C[n.dataset.t]);
  const goal = C.journey[C.journey.length - 1]; $("#open").textContent = `Open to ${goal.name}. ${goal.place}.`;
  $("#title").innerHTML = C.title.map(esc).join("<br>"); $("#quote").textContent = C.quote;
  document.querySelectorAll("[data-resume]").forEach(a => C.resume ? a.href = C.resume : a.remove());
  $("#doorT").textContent = C.door.title; $("#doorP").textContent = C.door.text;
  const stats = C.stats.map(s => { const d = el("div", "stat", `<b></b><p>${esc(s.label)}</p>`); $("#stats").append(d); return { ...s, d0: s.d, d, b: d.firstChild }; });
  $("#lead").innerHTML = rich(C.about.lead).split(/(<em>.*?<\/em>|\s+)/).filter(x => x.trim()).map(w => w.startsWith("<em>") ? "<em>" + w.slice(4, -5).split(" ").map(x => `<span>${x}</span>`).join(" ") + "</em>" : `<span>${w}</span>`).join(" ").replace(/ (<span>[,.])/g, "$1");
  const words = [...$("#lead").querySelectorAll("span")];
  $("#bioP").textContent = C.about.text;
  C.about.meta.forEach(([a, b]) => $("#meta").append(el("div", "", `<dt>${esc(a)}</dt><dd>${esc(b)}</dd>`)));
  C.work.forEach(w => $("#wList").append(el("li", "", `${esc(w.name)}. ${esc(w.text)}`)));
  C.skills.forEach(s => $("#sList").append(el("li", "", esc(s[0]))));
  C.legend.forEach((l, i) => $("#legend").append(el("li", "", `${esc(l)}, ${C.skills.filter(s => s[1] === i).length}`)));
  C.numbers.forEach(n => $("#nList").append(el("li", "", `${fmt(n.n, n.d)}${n.suffix} ${esc(n.label)}`)));
  $("#pHead").textContent = C.awardsTitle;
  C.awards.forEach(([t, p], i) => $("#pList").append(el("li", "", `<p>${esc(t)}<small>${esc(p)}</small></p>`)));
 const outs = w => [w.live && ["Live site", w.live], w.link && ["Code", w.link]].filter(Boolean).map(([t, u]) => `<a href="${u}" target="_blank" rel="noopener" aria-label="${esc(w.name)}: ${t.toLowerCase()}">${t} ↗</a>`).join("");
  $("#close").innerHTML = C.close.map(rich).join("<br>");
  const ways = [C.email && ["Email me", "mailto:" + C.email], C.links.LinkedIn && ["LinkedIn", C.links.LinkedIn], ["GitHub", C.links.GitHub], C.resume && ["Resume", C.resume]].filter(Boolean);
  $("#cta").href = ways[0][1]; $("#cta span").textContent = ways[0][0];
  $("#also").innerHTML = ways.slice(1).map(w => `<a href="${w[1]}" target="_blank" rel="noopener">${w[0]}</a>`).join("");
  const clock = () => $("#clock").textContent = "Mysore, " + new Date().toLocaleTimeString("en-IN", { timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit" }) + " IST"; clock(); setInterval(clock, 15000);

  /* ---------- at a glance ---------- */
  const row = (a, b, c) => `<div class="row${c == null ? " two" : ""}"><b>${esc(a)}</b><div>${b}</div>${c == null ? "" : `<div class="out">${c}</div>`}</div>`;
  $("#sheet").innerHTML = `<header><button data-print>Print or save as PDF</button><button class="x" data-shut>Close</button></header><h2 id="gName">${esc(C.name)}</h2><p class="role">${esc(C.title.join(" "))}. ${esc(C.quote)}</p><p class="ways">${[C.email && [C.email, "mailto:" + C.email], C.links.LinkedIn && ["LinkedIn", C.links.LinkedIn], ["GitHub", C.links.GitHub], C.resume && ["Resume", C.resume]].filter(Boolean).map(w => `<a href="${w[1]}" target="_blank" rel="noopener">${esc(w[0])}</a>`).join("")}</p>
    <h3>Projects</h3>${C.work.map(w => row(w.name, `${esc(w.text)}<small>${esc(w.stack)}</small>`, outs(w))).join("")}
    <h3>Education and leadership</h3>${C.journey.filter(j => j.at < 2026.5).map(j => row(j.when, `${esc(j.name)}<small>${esc(j.place)}. ${esc(j.text)}</small>`)).join("")}
    <h3>${esc(C.awardsTitle)}</h3>${C.awards.map(([t, p]) => row(t, esc(p))).join("")}
    <h3>Skills</h3>${C.legend.map((l, i) => row(l, C.skills.filter(s => s[1] === i).map(s => esc(s[0])).join(", "))).join("")}
    <h3>Numbers you can check</h3>${C.numbers.map(n => row(fmt(n.n, n.d) + n.suffix, `${esc(n.label)}<small>${n.src[1] ? `<a href="${n.src[1]}" target="_blank" rel="noopener">${esc(n.src[0])}</a>` : esc(n.src[0])}</small>`)).join("")}`;
  const G = $("#glance"), show = () => { if (!G.open) { G.showModal(); G.scrollTop = 0; document.documentElement.style.overflow = "hidden"; } };
  document.addEventListener("click", e => { if (e.target.closest("[data-glance]")) show(); if (e.target.closest("[data-shut]") || e.target === G) G.close(); if (e.target.closest("[data-print]")) print(); });
  G.addEventListener("close", () => { document.documentElement.style.overflow = ""; if (location.hash === "#glance") history.replaceState(null, "", location.pathname); });
  if (location.hash === "#glance") show();
  const bar = $("#bar"); let was = scrollY; addEventListener("scroll", () => { const y = scrollY; if (Math.abs(y - was) < 6) return; const on = y < was && y > innerHeight; bar.classList.toggle("on", on); bar.inert = !on; was = y; }, { passive: true });

  /* ---------- core project cards ---------- */
  const F = (s, i, h, tag = "div", c = "") => `<${tag} class="f ${c} ${[0, 1, 2].filter(x => x >= s).map(x => "f" + x).join(" ")}" style="--i:${i}">${h}</${tag}>`;
  const lm = [[100,250],[66,226],[52,196],[74,176],[104,172],[66,146],[62,100],[60,70],[59,42],[92,140],[91,88],[90,54],[90,24],[118,143],[119,94],[120,62],[121,34],[143,152],[146,112],[148,86],[150,62]];
  const chain = [[0,1,2,3,4],[0,5,6,7,8],[9,10,11,12],[13,14,15,16],[0,17,18,19,20],[5,9,13,17]], line = c => "M" + c.map(i => lm[i].join(" ")).join("L");
  const screen = (f, chips, big, text) => `<img class="f f0 f1 f2 screen" src="assets/work/${f}.webp" alt="" loading="lazy" width="1440" height="900">` + F(1, 3, chips.map(x => `<span>${x}</span>`).join(""), "div", "also2 over") + F(2, 2, `<b>${big}</b><span>${text}</span>`, "div", "dark");
  const gauge = (n, w, v, c = "") => `<div class="${c}"><small>${n}</small><i style="--w:${w}"></i><b>${v}</b></div>`;
  const demo = {
    aaroh: `<div class="trade">${F(0, 0, "Kannada accuracy", "p")}${F(0, 1, gauge("Light model", .65, "65%") + gauge("Larger model", .82, "82%", "hi"))}${F(1, 2, "Writing speed, tokens a second", "p")}${F(1, 3, gauge("Light model", 1, "13.8", "hi") + gauge("Larger model", .464, "6.4"))}</div>` + F(2, 3, "<b>0</b><span>internet needed. Aaroh measures this trade-off, then picks for the school.</span>", "div", "dark"),
    gigpilot: screen("gigpilot", ["Demand", "Travel time", "Rain", "Your own trips"], "10%", "better or more, or it tells the rider to stay put. Screen shows simulated data."),
    jeevan: `<div class="sense">${F(0, 0, ["Rainfall", "Humidity", "Soil moisture", "Elevation", "Slope", "Drainage"].map(x => `<span>${x}</span>`).join(""), "div", "also2")}${F(1, 2, ["XGBoost", "Gradient boosting", "Random forest"].map(x => `<span>${x}</span>`).join(""), "div", "three")}${F(2, 3, ["Very low", "Low", "Moderate", "High"].map(x => `<span>${x}</span>`).join(""), "div", "risk")}</div>` + F(2, 5, "<b>12 hours</b><span>ahead, from readings fetched live</span>", "div", "dark"),
    movie: screen("moviebuddy", ["Mood", "Language", "Length", "Platform"], "3,000", "titles it can choose from, and nothing outside them"),
    saarthi: `<ol class="flow">${[["Search", "finds pages"], ["Classify", "keeps official sites"], ["Read", "opens each page"], ["Check", "drops weak ones"], ["Rank", "best first"], ["Answer", "with its sources"]].map(([a, b], i) => F(i < 2 ? 0 : i < 5 ? 1 : 2, i, `<b>${a}</b><small>${b}</small>`, "li")).join("")}</ol>` + F(2, 4, "<b>Official</b><span>sites only: government and public college pages</span>", "div", "dark"),
    vyom: screen("vyom-map", ["English", "Telugu", "Kannada"], "32 zones", "across Hyderabad, with 95 well-known busy places"),
    course: screen("coursehub", ["Seat limits", "Credit limits", "Waitlists", "Clash checks"], "8", "semesters of courses in one dashboard"),
    api: `<ul class="calls">${[["GET", "/products"], ["GET", "/products/{id}"], ["POST", "/products"], ["PUT", "/products/{id}"], ["DELETE", "/products/{id}"]].map(([m, p], i) => F(i < 2 ? 0 : i < 4 ? 1 : 2, i, `<b>${m}</b><span>${p}</span>`, "li")).join("")}</ul>` + F(2, 3, "<b>5</b><span>endpoints cover the whole life of a product record</span>", "div", "dark"),
    policy: F(0, 0, "nuclear energy<span>Trace it</span>", "div", "search") + `<div class="trail">${[["2022-23", 0], ["2023-24", 0], ["Interim 24-25", 0], ["2024-25", 2], ["2025-26", 2], ["2026-27", 1]].map(([y, n], i) => F(1, i, `<u>${n || ""}</u><small>${y}</small>`, "div", n ? "hit" : "")).join("")}</div>` + F(2, 3, ["small modular reactors", "Bharat Small Reactors", "atomic", "NPCIL"].map(x => `<span>${x}</span>`).join(""), "div", "also2") + F(2, 6, "<b>3 of 6</b><span>speeches mention nuclear energy. The other three are marked as silent.</span>", "div", "dark"),
    sachet: `<div class="brains">${[["Accounting", 8], ["Market", 3], ["Context", 4], ["Behaviour", 4]].map(([n, k], r) => `<div>${F(0, r, n, "p")}<span>${Array.from({ length: k }, (_, i) => `<u style="--i:${r * 4 + i}"></u>`).join("")}</span></div>`).join("")}</div>` + F(1, 6, "Claims not found on the cited page are dropped.", "p") + F(2, 2, "<b>70 : 30</b><div class='mix'></div><span>agents and model</span>", "div", "dark"),
    sign: `<svg class="hand" viewBox="30 5 150 262" aria-hidden="true"><path d="M100 250L70 232L64 150M100 250L92 145M104 250L118 146M108 250L142 154M80 200L130 200M82 225L124 225"/>${chain.slice(0, 5).map(c => `<path d="${line(c)}"/>`).join("")}${chain.map(c => `<path class="bone f f1 f2" d="${line(c)}"/>`).join("")}${lm.map((p, i) => `<circle class="f f1 f2" style="--i:${i}" cx="${p[0]}" cy="${p[1]}" r="4.6"/>`).join("")}</svg><div class="read">${F(2, 4, "B", "b")}<div class="vote">${Array.from({ length: 15 }, (_, i) => `<i style="--i:${i}"></i>`).join("")}</div>${F(1, 8, "A letter counts once it leads in 10 of the last 15 frames.", "p")}</div>` + F(2, 6, "<b>96%</b><span>of letters right on 10,163 test images</span>", "div", "dark")
  };
  const cases = C.core.map((p, i) => {
    const d = el("article", "case", `<div><p class="mono">${esc(p.kind)}</p><h2>${esc(p.name)}</h2><p class="tag">${esc(p.tag)}</p><div class="steps">${p.steps.map(s => `<div><p class="mono">${esc(s[0])}</p><p>${esc(s[1])}</p></div>`).join("")}</div><div class="dash"><i></i><i></i><i></i></div><p class="stack">${esc(p.stack)}</p>${p.live ? `<a class="ghost" href="${p.live}" target="_blank" rel="noopener">Live site<i>↗</i></a>` : ""}${p.link ? `<a class="ghost" href="${p.link}" target="_blank" rel="noopener">Code<i>↗</i></a>` : `<p class="closed">Code not public yet</p>`}</div><div class="card" aria-hidden="true">${demo[p.id]}</div>`);
    $("#cores").append(d); const b = el("button", "", esc(p.name)); b.onclick = () => toCase(i); $("#tabs").append(b);
    return { d, b, card: d.querySelector(".card"), steps: [...d.querySelectorAll(".steps>div")], dash: [...d.querySelectorAll(".dash i")] };
  });

  /* ---------- dial ---------- */
  const NS = (t, a) => { const n = document.createElementNS("http://www.w3.org/2000/svg", t); for (const k in a) n.setAttribute(k, a[k]); return n; };
  const Y = C.years, ang = y => (-145 + 290 * (y - Y[0]) / (Y[Y.length - 1] - Y[0])) * Math.PI / 180, at = (y, r) => [220 + r * Math.sin(ang(y)), 220 - r * Math.cos(ang(y))];
  const dial = $("#dial"), arc = `M${at(Y[0], 158)}A158 158 0 1 1 ${at(Y[Y.length - 1], 158)}`;
  dial.append(NS("path", { d: arc, fill: "none", stroke: "#ffffff66", "stroke-width": 1.2 }));
  const prog = NS("path", { d: arc, fill: "none", stroke: "#fff", "stroke-width": 7, pathLength: 1, "stroke-dasharray": "0 2" }); dial.append(prog);
  Y.forEach(y => { const [a, b] = at(y, 178), [c, d] = at(y, 190), [e, f] = at(y, 208); dial.append(NS("line", { x1: a, y1: b, x2: c, y2: d, stroke: "#10203a" })); const t = NS("text", { x: e, y: f }); t.textContent = y; dial.append(t); });
  const dots = C.journey.map(j => { const [x, y] = at(j.at, 158), c = NS("circle", { cx: x, cy: y, r: 5, stroke: "#10203a", fill: "#dbe9fb" }); dial.append(c); return c; });
  const hand = NS("line", { stroke: "#10203a", "stroke-width": 1.2 }), knob = NS("circle", { r: 8, fill: "#10203a" }); dial.append(hand, knob);
  const stops = C.journey.map(j => { const d = el("div", "", `<p class="mono">${esc(j.when)}</p><h3>${esc(j.name)}</h3><p><strong>${esc(j.place)}</strong></p><p>${esc(j.text)}</p>`); $("#stops").append(d); return d; });

  /* ---------- layout ---------- */
  let step = -1;
  const PACE = 1.35, GAP = .26; $("#workS").style.height = 240 + 100 * GAP * (C.work.length - 1) + "vh";
  let vw, vh, A, small, full, per = .55, tall = 1, dirty = true; const door = $("#door"), note = $("#note"), wires = $("#wires"), T = {};
  const top = s => $(s).getBoundingClientRect().top + scrollY;
  function layout() {
    vw = document.documentElement.clientWidth; vh = $("#hall").clientHeight; small = vw <= 800 || vw <= vh; dirty = true;
    full = !small && vh >= 740; per = full ? .55 : .75; step = -1; $("#coreS").classList.toggle("full", full); $("#coreS").style.height = 200 + 100 * per * cases.length + "vh";
    const h = small ? vh * .44 : vh * .65, w = small ? Math.min(vw * .66, h * .74) : Math.min(vw * .26, h * .64);
    A = { w, h, x: (vw - w) / 2, y: small ? vh * .27 : vh * .13 };
    Object.assign(note.style, { left: A.x + w * .13 + "px", top: A.y + h * .19 + "px", width: w * .78 + "px", height: h * .75 + "px" });
    const e = parseFloat(getComputedStyle($(".nav")).paddingLeft), pos = small ? [[e, .1], [vw * .54, .1], [e, .76], [vw * .54, .76]] : [[vw * .08, .15], [vw * .73, .15], [vw * .1, .59], [vw * .73, .59]];
    stats.forEach((s, i) => { s.d.style.left = pos[i][0] + "px"; s.d.style.top = pos[i][1] * vh + "px"; });
    wires.innerHTML = small ? "" : stats.map((s, i) => { const L = i % 2 === 0, y0 = pos[i][1] * vh + 34, y1 = A.y + h * (i < 2 ? .3 : .62), x1 = L ? A.x - 12 : A.x + w + 12, x0 = L ? A.x - vw * .075 : A.x + w + vw * .075, xm = mix(x0, x1, .42); return `<g><path pathLength="1" stroke-dasharray="1" d="M${x0} ${y0}H${xm}L${x1} ${y1}"/><circle cx="${x1}" cy="${y1}" r="3.5"/></g>`; }).join("");
    ["story", "workS", "coreS", "skillS", "journeyS", "proofS", "contactS"].forEach(k => T[k] = top("#" + k)); tall = Math.max(1, document.documentElement.scrollHeight - innerHeight); resizeBalls();
  }
  const toCase = i => go(T.coreS + (per * (i + (full ? .5 : .8)) - .1) * vh);
  const go = y => scrollTo({ top: y, behavior: still ? "auto" : "smooth" });
  const spot = { top: () => 0, about: () => T.story + 3.65 / PACE * vh, work: () => T.workS + 1.05 * vh, projects: () => T.coreS + .2 * vh, skills: () => T.skillS + .3 * vh, journey: () => T.journeyS + .3 * vh, contact: () => T.contactS };
  document.addEventListener("click", e => { const m = e.target.closest("[data-case]"); if (m) return toCase(+m.dataset.case); const a = e.target.closest('a[href^="#"]'), f = a && spot[a.hash.slice(1)]; if (f) { e.preventDefault(); go(f()); } });

  /* ---------- scenes, driven by a smoothed scroll position ---------- */
  const N = C.work.length, order = C.reel.map(n => C.work.findIndex(w => w.name === n)).filter(i => i >= 0), reel = new Reel(C.work, order); let shown = -1, stop = -1, num = -1, mx = 0, sx = 0;
  addEventListener("pointermove", e => mx = e.clientX / innerWidth - .5, { passive: true });
  const swap = [...$("#plate").children]; swap.forEach(n => n.classList.add("swap"));
  function plate(i) {
    if (i === shown) return; const first = shown < 0; shown = i; swap.forEach(n => n.classList.add("go"));
    setTimeout(() => { const w = C.work[shown]; $("#wKind").textContent = w.kind; $("#wName").textContent = w.name; $("#wText").textContent = w.text; $("#wNum").textContent = `${shown + 1} / ${N}`; $("#wStack").textContent = w.stack; $("#wLinks").innerHTML = `<button data-case="${C.core.findIndex(c => c.name === w.name)}">Full story</button>` + outs(w); $("#prev").disabled = shown === 0; $("#next").disabled = shown === N - 1; swap.forEach(n => n.classList.remove("go")); }, first ? 0 : 200);
  }
  const jump = d => go(T.workS + (1 + GAP * cl(shown + d, 0, N - 1)) * vh); $("#prev").onclick = () => jump(-1); $("#next").onclick = () => jump(1);
  /* numbers count up on their own clock, so a paused scroll never shows a half-finished figure */
  function count(n, o, d) { const id = n.run = (n.run || 0) + 1, t = performance.now(), put = c => n.textContent = fmt(o.n * c, d) + o.suffix; if (still) return put(1); (function up() { if (n.run !== id) return; const k = cl((performance.now() - t) / 800); put(1 - Math.pow(1 - k, 3)); if (k < 1) requestAnimationFrame(up); })(); }
  function story(p) {
    const shut = io(cl((p - .35) / .75)), open = io(cl((p - 2.05) / .75)), k = shut * (1 - open);
    const c0 = 28 * (1 - ss(-.12, 0, p)); $("#story .stage").style.setProperty("--r", c0 + "px"); const r = mix(c0, A.w / 2, cl(k * 1.15)), b = mix(0, 6, k);
    door.style.clipPath = `inset(${A.y * k}px ${(vw - A.x - A.w) * k}px ${(vh - A.y - A.h) * k}px ${A.x * k}px round ${r}px ${r}px ${b}px ${b}px)`;
    const g = ss(4.4, 4.95, p); $("#story .stage").style.setProperty("--dusk", ss(4.4, 4.9, p)); door.style.opacity = 1 - g; door.style.visibility = g < 1 ? "" : "hidden";
    note.style.opacity = 1 - ss(1.72, 2, p); note.style.transform = `translateY(${-ss(1.72, 2, p) * 24}px) scale(${mix(small ? 1.4 : 1.8, 1, shut)})`;
    $("#pale").style.opacity = ss(1.85, 2.15, p);
    const box = $("#aboutBox"), av = ss(2.45, 2.8, p); box.style.visibility = av > 0 && g < 1 ? "visible" : "hidden"; box.style.opacity = av;
    $("#arch").style.transform = `translateY(${(1 - ss(2.45, 3, p)) * 40}px)`;
    words.forEach((w, i) => w.style.opacity = still ? 1 : mix(.12, 1, cl((p - 2.6) / .75 * (words.length + 5) - i, 0, 5) / 5));
    $("#bioP").style.opacity = ss(3.2, 3.45, p); $("#meta").style.opacity = ss(3.35, 3.6, p);
    const out = 1 - ss(1.8, 2.1, p);
    stats.forEach((s, i) => { const a = ss(.6 + i * .06, .95 + i * .06, p) * out, lit = a > .05; s.d.style.opacity = a; if (lit !== s.lit) { s.lit = lit; if (lit) count(s.b, s, s.d0); } });
    [...wires.children].forEach((q, i) => { const d = ss(.95 + i * .05, 1.35 + i * .05, p); q.firstChild.style.strokeDashoffset = 1 - d; q.lastChild.style.opacity = ss(.95, 1, d); q.style.opacity = out; });
    $("#hint").style.opacity = ss(1.25, 1.45, p) * out;
  }
  function curve(sec, y) { const t = (T[sec.id] - y) / vh; if (t <= 0 || t >= 1) { sec.style.clipPath = ""; return; } const k = 1 - t, R = Math.max(vw, vh * .8) * (.62 + 7 * k * k * k); sec.style.clipPath = `circle(${R}px at 50% ${R}px)`; }
  const rises = [...document.querySelectorAll(".rise")];

  const here = [["about", "story"], ["work", "workS"], ["projects", "coreS"], ["skills", "skillS"], ["journey", "journeyS"], ["contact", "contactS"]], marks = [...document.querySelectorAll(".bar nav a")]; let sec = "";
  let cur = scrollY, last = -1, t0 = performance.now();
  function frame(now) {
    const raw = now - t0, dt = Math.min(.05, raw / 1000); t0 = now; const y = scrollY; cur += (y - cur) * (still ? 1 : 1 - Math.exp(-dt * (small ? 24 : 16))); if (Math.abs(y - cur) < .4) cur = y; sx += (mx - sx) * .05;
    const time = still ? 0 : now / 1000, moved = cur !== last || dirty; last = cur; dirty = false;
    if (moved) { $("#far").style.transform = `scaleX(${cl(y / tall)})`; const at = here.filter(h => y > T[h[1]] - vh * .4).pop()?.[0] || ""; if (at !== sec) { sec = at; marks.forEach(a => a.hash === "#" + at ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current")); } }
    if (y < vh || (y > T.workS - vh && y < T.coreS)) reel.pace(raw);
    if (y < vh) { reel.host($("#reel")); const sp = .5, L = order.length * sp, list = order.map((k, i) => ({ i: k, a: ((i * sp - time * .11 - .62 + L / 2) % L + L) % L - L / 2 + sx * .05, d: .95, e: 1 })); reel.draw({ R: 3.6, C: .4, fill: small ? .46 : .235, O: small ? .5 : .43, cull: 1.2 }, list, time); }
    if (moved && y > T.story - vh && y < T.workS + vh) story((cur - T.story) / vh * PACE);
    if (y > T.workS - vh && y < T.coreS + vh * .1) {
      reel.host($("#hall")); const p = (cur - T.workS) / vh, z = io(cl((p + .45) / 1.1)), q = cl((p - 1) / GAP, 0, N - 1), i0 = Math.floor(q), f = cl((q - i0 - .3) / .7), pos = cl(i0 + f * f * (3 - 2 * f), 0, N - 1);
      const sp = .66, list = C.work.map((_, i) => { const a = (i - pos) * sp, side = cl(Math.abs(a) / sp); return { i, a: a + sx * .04, d: mix(1, .55, side), e: i === 0 ? 1 : ss(.3, .8, p) }; });
      reel.draw({ R: 2.6, C: mix(4.6, 1.4, z), C0: 1.4, fill: small ? .86 : .47, O: mix(.05, small ? .12 : .13, z), L: -.54, cull: 1.35 }, list, time);
      plate(Math.round(pos)); const v = ss(.5, .85, p); $("#plate").style.opacity = v; $("#wNum").style.opacity = v; $("#plate").inert = v < .5; $("#hall .tl").style.opacity = $("#hall .tc").style.opacity = v;
    }
    if (y > T.coreS - vh && y < T.skillS + vh) { const s = Math.min(cases.length * 3 - 1, Math.floor(Math.max(0, (cur - T.coreS) / vh + .1) / (per / 3))); if (s !== step) { step = s; const c = Math.floor(s / 3), k = s % 3; $("#cNum").textContent = `${c + 1} / ${cases.length}`; const tb = $("#tabs"), on = cases[c].b; tb.scrollTo({ left: on.offsetLeft - (tb.clientWidth - on.offsetWidth) / 2, behavior: still ? "auto" : "smooth" }); cases.forEach((o, i) => { o.d.classList.toggle("on", i === c); o.b.classList.toggle("on", i === c); const m = i === c ? k : i < c ? 2 : -1; o.card.className = "card" + (m < 0 ? "" : " s1 s2"); o.steps.forEach((x, j) => x.classList.toggle("on", j === (m < 0 ? 0 : m))); o.dash.forEach((x, j) => x.classList.toggle("on", j <= m)); }); } }
    if (y > T.skillS - vh && y < T.journeyS + vh) balls(dt, y > T.skillS - vh * .45);
    if (y > T.journeyS - vh && y < T.proofS + vh) {
      const J = C.journey, p = cl((cur - T.journeyS) / vh / 1.4) * (J.length - 1), i = Math.min(J.length - 2, Math.floor(p)), f = p - i, e = f * f * (3 - 2 * f), yr = mix(J[i].at, J[i + 1].at, e), k = Math.round(p);
      prog.setAttribute("stroke-dasharray", `${(yr - Y[0]) / (Y[Y.length - 1] - Y[0])} 2`); const [x, w] = at(yr, 158), [u, v] = at(yr, 112); for (const [a, b] of [["x1", u], ["y1", v], ["x2", x], ["y2", w]]) hand.setAttribute(a, b); knob.setAttribute("cx", x); knob.setAttribute("cy", w);
      $("#year").textContent = J[k].big;
      if (k !== stop) { stop = k; stops.forEach((s, j) => s.classList.toggle("on", j === k)); }
    }
    if (y > T.proofS - vh) { const M = C.numbers, p = cl((cur - T.proofS) / vh / 1.4 + .02, 0, .999) * M.length, i = Math.floor(p), o = M[i]; $("#nBar").style.transform = `scaleX(${p / M.length})`; if (i !== num) { num = i; count($("#nBig"), o, o.d); $("#nSrc").innerHTML = o.src[1] ? `Check it: <a href="${o.src[1]}" target="_blank" rel="noopener">${esc(o.src[0])}</a>` : `Source: ${esc(o.src[0])}`; $("#nLab").textContent = o.label; } }
    if (moved) rises.forEach(s => curve(s, y));
    requestAnimationFrame(frame);
  }

  /* ---------- balls ---------- */
  const cv = $("#balls"), g = cv.getContext("2d"); let bw = 0, bh = 0, B = [], hold = null, px = 0, py = 0, lx = 0, ly = 0, near = false, dropped = false;
  function resizeBalls() {
    const d = Math.min(devicePixelRatio, 2), w = cv.clientWidth, h = cv.clientHeight; if (w === bw && h === bh) return; const re = w !== bw; bw = w; bh = h; cv.width = w * d; cv.height = h * d; g.setTransform(d, 0, 0, d, 0, 0);
    if (re) { const s = small ? .72 : cl(w / 1440, .78, 1.3); g.font = "500 15px Geist, sans-serif"; B = C.skills.map(([t, k], i) => { const fs = small ? 12.5 : 15 * Math.min(s, 1.15), r = Math.max(g.measureText(t).width * fs / 15 / 2 + 11, 44 * s) + (i * 7 % 5) * 2.4 * s; return { t, k, r, fs, x: 60 + (i * 197.3 % Math.max(60, w - 120)), y: -80 - i * 62, vx: 0, vy: 0, a: 0 }; }); const fit = Math.min(small ? 1 : 1.5, Math.sqrt((small ? .46 : .4) * w * h / B.reduce((q, b) => q + Math.PI * b.r * b.r, 0))); B.forEach(b => { b.r *= fit; b.fs *= Math.min(fit, 1.25); }); dropped = false; }
  }
  function balls(dt, start) {
    if (start) dropped = true; if (!dropped) return; const sub = 3, h = Math.min(dt, .033) / sub;
    for (let s = 0; s < sub; s++) {
      for (const b of B) { b.vy += 1900 * h; if (b === hold) { b.vx = (px - b.x) * 16; b.vy = (py - b.y) * 16; } else if (near) { const dx = b.x - px, dy = b.y - py, q = Math.hypot(dx, dy) || 1, R = b.r + 46; if (q < R) { const f = (R - q) * 60 * h * 8; b.vx += dx / q * f + (px - lx) * .9; b.vy += dy / q * f + (py - ly) * .9; } } const v = Math.hypot(b.vx, b.vy); if (v > 2400) { b.vx *= 2400 / v; b.vy *= 2400 / v; } b.ox = b.x; b.oy = b.y; b.x += b.vx * h; b.y += b.vy * h; }
      for (let it = 0; it < 5; it++) { for (let i = 0; i < B.length; i++) { const a = B[i]; for (let j = i + 1; j < B.length; j++) { const b = B[j], dx = b.x - a.x, dy = b.y - a.y, m = a.r + b.r; if (Math.abs(dx) > m || Math.abs(dy) > m) continue; const q = Math.hypot(dx, dy) || 1; if (q < m) { const o = (m - q) / q * .5, ax = dx * o, ay = dy * o; if (a !== hold) { a.x -= ax; a.y -= ay; } if (b !== hold) { b.x += ax; b.y += ay; } } } } for (const b of B) { b.x = cl(b.x, b.r + 6, bw - b.r - 6); if (b.y > bh - b.r - 8) b.y = bh - b.r - 8; } }
      for (const b of B) { const kx = (b.x - b.ox) / h, ky = (b.y - b.oy) / h; b.vx = kx * .992; b.vy = ky * .992; if (Math.abs(b.vx) + Math.abs(b.vy) < 14) b.vx *= .8; b.a += (cl(b.vx / 900, -.35, .35) - b.a) * .05; }
    }
    lx = px; ly = py; g.clearRect(0, 0, bw, bh); g.textAlign = "center"; g.textBaseline = "middle";
    for (const b of B) { if (b.y < -b.r) continue; g.beginPath(); g.arc(b.x, b.y, b.r - .8, 0, 7); g.fillStyle = ["#171822", "#a4c5f3", "#fbf7ec"][b.k]; g.fill(); if (b.k === 2) { g.strokeStyle = "#12131d26"; g.lineWidth = 1; g.stroke(); } g.save(); g.translate(b.x, b.y); g.rotate(b.a); g.font = `500 ${b.fs}px Geist, sans-serif`; g.fillStyle = b.k ? "#12131d" : "#fff"; g.fillText(b.t, 0, 1); g.restore(); }
  }
  const pt = e => { const r = cv.getBoundingClientRect(); px = e.clientX - r.left; py = e.clientY - r.top; };
  cv.addEventListener("pointermove", e => { pt(e); near = !hold && e.pointerType === "mouse"; });
  cv.addEventListener("pointerdown", e => { pt(e); lx = px; ly = py; hold = B.find(b => Math.hypot(b.x - px, b.y - py) < b.r) || null; if (hold) cv.setPointerCapture(e.pointerId); });
  ["pointerup", "pointercancel"].forEach(n => cv.addEventListener(n, () => hold = null)); cv.addEventListener("pointerleave", () => near = false);

  layout(); new ResizeObserver(layout).observe(document.body); addEventListener("resize", layout); document.fonts.ready.then(() => { bw = 0; layout(); });
  if (!still && scrollY < 40) { const h = $(".hero"); h.classList.add("pre"); Promise.race([$(".me").decode().catch(() => {}), new Promise(r => setTimeout(r, 2500))]).then(() => setTimeout(() => h.classList.remove("pre"), 120)); }
  story(0); requestAnimationFrame(frame);
})();
