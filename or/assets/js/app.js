/* ===== OR Study Hub — shared JS (no build step, works from file://) ===== */
(function () {
  "use strict";
  const PAGES = [
    ["index.html", "Dashboard"], ["syllabus.html", "Syllabus & Coverage"],
    ["unit-1.html", "Unit 1 · Linear Programming"], ["unit-2.html", "Unit 2 · Network & Inventory"],
    ["unit-3.html", "Unit 3 · Game Theory"], ["unit-4.html", "Unit 4 · Queuing Theory"],
    ["pyq.html", "Solved PYQs"], ["pyq-analysis.html", "PYQ Analysis"],
    ["formula-sheet.html", "Formula Sheet"], ["practice.html", "Practice"],
    ["revision.html", "Last-Minute Revision"], ["references.html", "References"]
  ];
  // Master topic list (drives progress tracker + dashboard). Keep ids in sync with section ids.
  const TOPICS = window.OR_TOPICS = [
    ["u1-intro", 1, "Basic LPP & applications"], ["u1-form", 1, "Components & formulation"],
    ["u1-simul", 1, "Solution by simultaneous equations"], ["u1-graph", 1, "Graphical method"],
    ["u1-defs", 1, "Feasible / basic / BFS / degenerate"], ["u1-convex", 1, "Convex sets"],
    ["u1-simplex", 1, "Simplex method"], ["u1-bigm", 1, "Charnes' Big-M method"],
    ["u1-dual", 1, "Duality theory"], ["u1-trans", 1, "Transportation problem"],
    ["u1-assign", 1, "Assignment problem"],
    ["u2-floyd", 2, "Shortest path – Floyd"], ["u2-maxflow", 2, "Maximal flow – Ford-Fulkerson"],
    ["u2-network", 2, "Network construction"], ["u2-cpm", 2, "CPM, floats & critical path"],
    ["u2-pert", 2, "PERT & probability"], ["u2-crash", 2, "Cost analysis & crashing"],
    ["u2-inv", 2, "Inventory basics"], ["u2-eoq", 2, "Deterministic EOQ"],
    ["u2-prob", 2, "Probabilistic models"], ["u2-safety", 2, "Safety & buffer stock"],
    ["u3-intro", 3, "Game theory basics"], ["u3-saddle", 3, "Saddle point & pure strategy"],
    ["u3-minimax", 3, "Minimax–Maximin theorems"], ["u3-mixed", 3, "Games without saddle point"],
    ["u3-dominance", 3, "Principle of dominance"], ["u3-graph", 3, "Graphical method"],
    ["u4-intro", 4, "Queue basics & notation"], ["u4-poisson", 4, "Poisson arrivals & departures"],
    ["u4-mm1", 4, "(M/M/1):(∞/FIFO)"], ["u4-mm1n", 4, "(M/M/1):(N/FIFO)"], ["u4-mmc", 4, "M/M/c (supplementary)"]
  ];
  const STATES = ["Not started", "Learning", "Completed", "Needs revision"];
  const LS = {
    get: (k, d) => { try { const v = localStorage.getItem("orhub:" + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
    set: (k, v) => { try { localStorage.setItem("orhub:" + k, JSON.stringify(v)); } catch (e) { } }
  };
  window.ORHub = { LS, STATES, TOPICS };
  const here = location.pathname.split("/").pop() || "index.html";

  // ---------- theme ----------
  document.documentElement.dataset.theme = LS.get("theme", "light");

  function el(tag, attrs, html) { const e = document.createElement(tag); if (attrs) for (const k in attrs) e.setAttribute(k, attrs[k]); if (html != null) e.innerHTML = html; return e; }

  // ---------- sidebar + topbar ----------
  function buildChrome() {
    const side = el("nav", { id: "sidebar" });
    side.innerHTML = '<div class="brand">📘 OR Study Hub</div><div class="sub">MAKAUT · OEC-IT701A · Sem VII</div>';
    PAGES.forEach(([href, name], i) => {
      if (i === 2) side.appendChild(el("div", { class: "group" }, "Units"));
      if (i === 6) side.appendChild(el("div", { class: "group" }, "Exam prep"));
      const a = el("a", { href }, name); if (href === here) a.className = "active"; side.appendChild(a);
      if (href === here) {
        const toc = el("div", { class: "toc" });
        document.querySelectorAll(".content > section[id] > h2, .content > section.topic > h2").forEach(h => {
          const s = h.parentElement; toc.appendChild(el("a", { href: "#" + s.id }, h.dataset.short || h.firstChild.textContent.trim()));
        });
        side.appendChild(toc);
      }
    });
    document.body.prepend(side);
    const main = document.querySelector("main");
    const top = el("div", { class: "topbar" });
    const title = document.querySelector("h1") ? document.querySelector("h1").textContent : "";
    top.innerHTML = '<button class="btn" id="menuBtn" aria-label="Menu">☰</button>' +
      '<div class="crumbs"><a href="index.html">Home</a> › ' + (PAGES.find(p => p[0] === here) || ["", title])[1] + '<span id="crumbTopic"></span></div>' +
      '<input id="searchBox" type="search" placeholder="Search topics, formulas, PYQs… ( / )">' +
      '<button class="btn" id="themeBtn" title="Toggle theme">🌓</button><div id="searchResults"></div>';
    main.prepend(top);
    document.getElementById("menuBtn").onclick = () => document.body.classList.toggle("nav-open");
    document.getElementById("themeBtn").onclick = () => {
      const t = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
      document.documentElement.dataset.theme = t; LS.set("theme", t);
      document.querySelectorAll(".plot").forEach(p => p._render && p._render());
    };
    // breadcrumb tracks visible topic
    const crumb = document.getElementById("crumbTopic");
    const secs = [...document.querySelectorAll("section.topic[id]")];
    if (secs.length && "IntersectionObserver" in window) {
      const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) crumb.textContent = " › " + e.target.querySelector("h2").firstChild.textContent.trim(); }), { rootMargin: "-10% 0px -80% 0px" });
      secs.forEach(s => io.observe(s));
    }
  }

  // ---------- progress tracker ----------
  function buildProgress() {
    document.querySelectorAll("section.topic[id]").forEach(s => {
      const h = s.querySelector("h2"); if (!h) return;
      const sel = el("select", { class: "status-sel", title: "Your progress" });
      STATES.forEach((st, i) => sel.appendChild(el("option", { value: i }, st)));
      sel.value = LS.get("p:" + s.id, 0);
      sel.onchange = () => LS.set("p:" + s.id, +sel.value);
      h.appendChild(sel);
    });
  }

  // ---------- step-by-step solvers ----------
  function buildSteps(root) {
    (root || document).querySelectorAll(".steps:not([data-ready])").forEach(box => {
      box.dataset.ready = 1;
      const steps = [...box.querySelectorAll(":scope > .step")]; if (!steps.length) return;
      let i = 0;
      const bar = el("div", { class: "stepbar" });
      const prev = el("button", { class: "btn" }, "◀ Previous"), next = el("button", { class: "btn primary" }, "Next step ▶");
      const all = el("button", { class: "btn" }, "Show all"), cnt = el("span", { class: "cnt" });
      bar.append(prev, next, all, cnt); box.appendChild(bar);
      const show = () => {
        steps.forEach((s, k) => s.classList.toggle("on", k === i)); // CSS .steps.all shows every step
        cnt.textContent = box.classList.contains("all") ? "All " + steps.length + " steps" : "Step " + (i + 1) + " / " + steps.length;
        prev.disabled = i === 0; next.disabled = i === steps.length - 1;
        typeset(box);
      };
      prev.onclick = () => { if (i > 0) { i--; show(); } };
      next.onclick = () => { if (i < steps.length - 1) { i++; show(); } };
      all.onclick = () => { box.classList.toggle("all"); all.textContent = box.classList.contains("all") ? "One at a time" : "Show all"; show(); };
      show();
    });
  }

  // ---------- MathJax helper ----------
  function typeset(node) {
    if (window.MathJax && MathJax.typesetPromise) { MathJax.typesetPromise(node ? [node] : undefined).catch(() => { }); }
  }
  window.ORHub.typeset = typeset;
  document.addEventListener("toggle", e => { if (e.target.tagName === "DETAILS" && e.target.open) typeset(e.target); }, true);

  // ---------- search ----------
  function buildSearch() {
    const box = document.getElementById("searchBox"), out = document.getElementById("searchResults");
    const idx = (window.SEARCH_INDEX || []).slice();
    // add current page sections live (in case index is stale)
    document.querySelectorAll("section[id]").forEach(s => {
      const h = s.querySelector("h2,h3"); if (!h) return;
      if (!idx.some(r => r.u === here + "#" + s.id)) idx.push({ t: h.textContent.trim(), u: here + "#" + s.id, p: document.title, x: s.textContent.replace(/\s+/g, " ").slice(0, 3000) });
    });
    const esc = s => s.replace(/[&<>]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]));
    const run = () => {
      const q = box.value.trim().toLowerCase(); if (q.length < 2) { out.style.display = "none"; return; }
      const words = q.split(/\s+/);
      const res = idx.map(r => {
        const T = r.t.toLowerCase(), X = (r.x || "").toLowerCase(); let sc = 0;
        for (const w of words) { if (T.includes(w)) sc += 5; else if (X.includes(w)) sc += 1; else return null; }
        return [sc, r];
      }).filter(Boolean).sort((a, b) => b[0] - a[0]).slice(0, 25);
      out.innerHTML = res.length ? res.map(([, r]) => {
        const X = r.x || ""; const p = X.toLowerCase().indexOf(words[0]);
        const snip = p >= 0 ? "…" + esc(X.slice(Math.max(0, p - 50), p + 90)) + "…" : "";
        return '<a href="' + r.u + '"><b>' + esc(r.t) + '</b><small>' + esc(r.p || "") + '</small><small>' + snip.replace(new RegExp(words[0].replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "ig"), m => "<mark>" + m + "</mark>") + '</small></a>';
      }).join("") : '<a>No results</a>';
      out.style.display = "block";
    };
    box.addEventListener("input", run);
    box.addEventListener("focus", run);
    document.addEventListener("click", e => { if (!out.contains(e.target) && e.target !== box) out.style.display = "none"; });
    out.addEventListener("click", () => { out.style.display = "none"; document.body.classList.remove("nav-open"); });
    document.addEventListener("keydown", e => { if (e.key === "/" && document.activeElement.tagName !== "INPUT" && document.activeElement.tagName !== "TEXTAREA") { e.preventDefault(); box.focus(); } if (e.key === "Escape") out.style.display = "none"; });
  }

  // ---------- prev / next topic buttons ----------
  function buildPrevNext() {
    const secs = [...document.querySelectorAll("section.topic[id]")];
    secs.forEach((s, i) => {
      const nav = el("div", { class: "prevnext" });
      nav.innerHTML = (i > 0 ? '<a class="btn" href="#' + secs[i - 1].id + '">◀ ' + secs[i - 1].querySelector("h2").firstChild.textContent.trim() + '</a>' : "<span></span>") +
        (i < secs.length - 1 ? '<a class="btn" href="#' + secs[i + 1].id + '">' + secs[i + 1].querySelector("h2").firstChild.textContent.trim() + ' ▶</a>' : "<span></span>");
      s.appendChild(nav);
    });
  }

  // ======================= DIAGRAMS =======================
  const css = v => getComputedStyle(document.documentElement).getPropertyValue(v).trim();

  // Network diagram: <div class="net" data-net='{"w":600,"h":260,"nodes":[["1",40,130],...],"edges":[["1","2","A=3","c"],...]}'>
  // node: [id,x,y, topLabel?]  edge flags: c=critical, d=dummy(dashed); edge label at midpoint; optional 5th = label offset y
  function drawNets(root) {
    (root || document).querySelectorAll(".net:not([data-ready])").forEach(div => {
      div.dataset.ready = 1;
      let cfg; try { cfg = JSON.parse(div.dataset.net); } catch (e) { div.textContent = "Diagram data error"; return; }
      const W = cfg.w || 640, H = cfg.h || 280, R = cfg.r || 17, N = {};
      cfg.nodes.forEach(n => N[n[0]] = n);
      let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" xmlns="http://www.w3.org/2000/svg" class="netsvg">' +
        '<defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0L10,5L0,10z" fill="currentColor"/></marker></defs>';
      cfg.edges.forEach(e => {
        const a = N[e[0]], b = N[e[1]]; if (!a || !b) return;
        const dx = b[1] - a[1], dy = b[2] - a[2], L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L;
        const bend = e[5] || 0; // curvature
        const x1 = a[1] + ux * R, y1 = a[2] + uy * R, x2 = b[1] - ux * (R + 2), y2 = b[2] - uy * (R + 2);
        const crit = (e[3] || "").includes("c"), dum = (e[3] || "").includes("d"), und = (e[3] || "").includes("u");
        const col = crit ? "#e03131" : "currentColor";
        const mx = (x1 + x2) / 2 - uy * bend, my = (y1 + y2) / 2 + ux * bend;
        s += '<path d="M' + x1 + ',' + y1 + ' Q' + mx + ',' + my + ' ' + x2 + ',' + y2 + '" fill="none" stroke="' + col + '" stroke-width="' + (crit ? 3 : 1.6) + '"' + (dum ? ' stroke-dasharray="6 4"' : '') + (und ? '' : ' marker-end="url(#ah)"') + ' style="color:' + col + '"/>';
        if (e[2]) {
          const off = e[4] != null ? e[4] : -8;
          const lx = (x1 + 2 * mx + x2) / 4, ly = (y1 + 2 * my + y2) / 4;
          s += '<text x="' + lx + '" y="' + (ly + off) + '" font-size="13" text-anchor="middle" fill="' + (crit ? "#e03131" : "currentColor") + '" font-weight="' + (crit ? 700 : 500) + '">' + e[2] + '</text>';
        }
      });
      cfg.nodes.forEach(n => {
        s += '<circle cx="' + n[1] + '" cy="' + n[2] + '" r="' + R + '" fill="var(--panel)" stroke="currentColor" stroke-width="1.8"/>' +
          '<text x="' + n[1] + '" y="' + (n[2] + 5) + '" font-size="14" font-weight="700" text-anchor="middle" fill="currentColor">' + n[0] + '</text>';
        if (n[3]) s += '<text x="' + n[1] + '" y="' + (n[2] - R - 6) + '" font-size="11.5" text-anchor="middle" fill="#1c7ed6" font-weight="600">' + n[3] + '</text>';
      });
      s += "</svg>";
      div.innerHTML = s + (cfg.cap ? '<div class="cap">' + cfg.cap + "</div>" : "");
      div.classList.add("fig");
    });
  }

  // half-plane polygon clipping (Sutherland–Hodgman). constraint a*x+b*y (op) c
  function clip(poly, a, b, c, op) {
    const inside = p => op === "<=" ? a * p[0] + b * p[1] <= c + 1e-9 : a * p[0] + b * p[1] >= c - 1e-9;
    const out = [];
    for (let i = 0; i < poly.length; i++) {
      const P = poly[i], Q = poly[(i + 1) % poly.length], ip = inside(P), iq = inside(Q);
      if (ip) out.push(P);
      if (ip !== iq) { const fp = a * P[0] + b * P[1] - c, fq = a * Q[0] + b * Q[1] - c, t = fp / (fp - fq); out.push([P[0] + t * (Q[0] - P[0]), P[1] + t * (Q[1] - P[1])]); }
    }
    return out;
  }
  window.ORHub.clip = clip;
  const r2 = v => Math.round(v * 100) / 100;

  // LP plot: <div class="plot lp" data-lp='{"cons":[[1,1,50,"<="],...],"names":["x1+x2≤50",...],"obj":[4,3],"sense":"max","xmax":30,"ymax":60,"opt":[0,20]}'>
  function drawLP(div) {
    const cfg = JSON.parse(div.dataset.lp);
    const X = cfg.xmax, Y = cfg.ymax;
    let poly = [[0, 0], [X, 0], [X, Y], [0, Y]];
    cfg.cons.forEach(c => { if (c[3] === "=") { poly = clip(poly, c[0], c[1], c[2], "<="); poly = clip(poly, c[0], c[1], c[2], ">="); } else poly = clip(poly, c[0], c[1], c[2], c[3]); });
    const fg = css("--text"), grid = css("--border");
    const pal = ["#1c7ed6", "#e8590c", "#2f9e44", "#ae3ec9", "#f08c00", "#0ca678", "#c2255c"];
    const traces = [];
    if (poly.length > 2) traces.push({ x: poly.map(p => p[0]).concat(poly[0][0]), y: poly.map(p => p[1]).concat(poly[0][1]), fill: "toself", fillcolor: "rgba(59,91,219,0.18)", line: { width: 0 }, name: "Feasible region", hoverinfo: "skip" });
    cfg.cons.forEach((c, i) => {
      const [a, b, k] = c; let xs, ys;
      if (Math.abs(b) < 1e-12) { xs = [k / a, k / a]; ys = [0, Y]; } else { xs = [0, X]; ys = [k / b, (k - a * X) / b]; }
      traces.push({ x: xs, y: ys, mode: "lines", line: { color: pal[i % pal.length], width: 2 }, name: (cfg.names && cfg.names[i]) || (a + "x₁+" + b + "x₂ " + c[3] + " " + k) });
    });
    // corner points of the feasible region (inside the drawing box & not on artificial box edge unless on axes)
    const corners = poly.filter(p => !((Math.abs(p[0] - X) < 1e-6) || (Math.abs(p[1] - Y) < 1e-6)));
    if (cfg.obj && corners.length) {
      traces.push({
        x: corners.map(p => p[0]), y: corners.map(p => p[1]), mode: "markers+text", type: "scatter", marker: { size: 9, color: fg },
        text: corners.map(p => "(" + r2(p[0]) + ", " + r2(p[1]) + ")"), textposition: "top right", textfont: { color: fg, size: 12 }, name: "Corner points",
        hovertext: corners.map(p => "Z = " + r2(cfg.obj[0] * p[0] + cfg.obj[1] * p[1])), hoverinfo: "text"
      });
    }
    if (cfg.opt && cfg.obj) {
      const z = cfg.obj[0] * cfg.opt[0] + cfg.obj[1] * cfg.opt[1], [c1, c2] = cfg.obj;
      let xs, ys; if (Math.abs(c2) < 1e-12) { xs = [z / c1, z / c1]; ys = [0, Y]; } else { xs = [0, X]; ys = [z / c2, (z - c1 * X) / c2]; }
      traces.push({ x: xs, y: ys, mode: "lines", line: { dash: "dash", color: "#e03131", width: 2 }, name: "Objective line Z = " + r2(z) });
      traces.push({ x: [cfg.opt[0]], y: [cfg.opt[1]], mode: "markers", marker: { size: 15, color: "#e03131", symbol: "star" }, name: "Optimum (" + r2(cfg.opt[0]) + ", " + r2(cfg.opt[1]) + ")" });
    }
    const layout = {
      margin: { l: 50, r: 10, t: 30, b: 45 }, paper_bgcolor: "rgba(0,0,0,0)", plot_bgcolor: "rgba(0,0,0,0)", font: { color: fg },
      xaxis: { range: [0, X], title: cfg.xl || "x₁", gridcolor: grid, zerolinecolor: fg }, yaxis: { range: [0, Y], title: cfg.yl || "x₂", gridcolor: grid, zerolinecolor: fg },
      legend: { orientation: "h", y: -0.18 }, title: { text: cfg.title || "", font: { size: 14 } }
    };
    if (poly.length < 3) layout.annotations = [{ x: X / 2, y: Y / 2, text: "No common feasible region → infeasible", showarrow: false, font: { size: 15, color: "#e03131" } }];
    Plotly.react(div, traces, layout, { displaylogo: false, responsive: true });
  }

  // Game graphical method: <div class="plot game" data-game='{"m":[[1,0,4,1],[-1,1,-2,5]]}'>  (2×n → A's p ; m×2 → B's q)
  function drawGame(div) {
    const M = JSON.parse(div.dataset.game).m, fg = css("--text"), grid = css("--border");
    const twoRows = M.length === 2;
    const lines = twoRows ? M[0].map((_, j) => [M[0][j], M[1][j], "B" + (j + 1)]) : M.map((r, i) => [r[0], r[1], "A" + (i + 1)]);
    // value along p in [0,1] where line = a*p + b*(1-p) (p = prob of first strategy)
    const f = (l, p) => l[0] * p + l[1] * (1 - p);
    const env = p => { const v = lines.map(l => f(l, p)); return twoRows ? Math.min(...v) : Math.max(...v); };
    // candidate points: 0,1 and all pairwise intersections
    const cand = [0, 1];
    for (let i = 0; i < lines.length; i++) for (let j = i + 1; j < lines.length; j++) {
      const d = (lines[i][0] - lines[i][1]) - (lines[j][0] - lines[j][1]); if (Math.abs(d) > 1e-12) { const p = (lines[j][1] - lines[i][1]) / d; if (p > 0 && p < 1) cand.push(p); }
    }
    let best = cand[0]; cand.forEach(p => { if (twoRows ? env(p) > env(best) + 1e-12 : env(p) < env(best) - 1e-12) best = p; });
    const pal = ["#1c7ed6", "#e8590c", "#2f9e44", "#ae3ec9", "#f08c00", "#0ca678"];
    const traces = lines.map((l, i) => ({ x: [0, 1], y: [l[1], l[0]], mode: "lines+text", name: l[2], line: { color: pal[i % 6], width: 2 }, text: [l[2], ""], textposition: "middle left" }));
    const ps = cand.slice().sort((a, b) => a - b);
    traces.push({ x: ps, y: ps.map(env), mode: "lines", name: twoRows ? "Lower envelope (A's guaranteed gain)" : "Upper envelope (B's maximum loss)", line: { color: "#e03131", width: 5 }, opacity: .55 });
    traces.push({ x: [best], y: [env(best)], mode: "markers+text", marker: { size: 13, color: "#e03131", symbol: "star" }, text: [(twoRows ? "maximin" : "minimax") + " V=" + r2(env(best))], textposition: "top center", name: "Optimal point" });
    Plotly.react(div, traces, {
      margin: { l: 50, r: 10, t: 20, b: 50 }, paper_bgcolor: "rgba(0,0,0,0)", plot_bgcolor: "rgba(0,0,0,0)", font: { color: fg },
      xaxis: { range: [-0.02, 1.02], title: twoRows ? "p₁ = P(A plays A1)   (left axis: A2, right axis: A1)" : "q₁ = P(B plays B1)   (left axis: B2, right axis: B1)", gridcolor: grid },
      yaxis: { title: "Expected payoff to A", gridcolor: grid, zerolinecolor: fg }, legend: { orientation: "h", y: -0.25 }
    }, { displaylogo: false, responsive: true });
  }

  function drawPlots(root) {
    if (!window.Plotly) { (root || document).querySelectorAll(".plot").forEach(d => { if (!d.dataset.ready) d.innerHTML = '<p class="box warn">Graph needs internet (Plotly CDN). Connect once and reload.</p>'; }); return; }
    (root || document).querySelectorAll(".plot.lp:not([data-ready]), .plot.game:not([data-ready])").forEach(d => {
      d.dataset.ready = 1; d._render = () => { try { d.classList.contains("lp") ? drawLP(d) : drawGame(d); } catch (e) { d.textContent = "Plot error: " + e.message; } }; d._render();
    });
  }
  window.ORHub.refresh = function (node) { buildSteps(node); drawNets(node); drawPlots(node); typeset(node); };

  document.addEventListener("DOMContentLoaded", () => {
    buildChrome(); buildProgress(); buildSteps(); buildPrevNext(); drawNets(); buildSearch();
    if (window.Plotly) drawPlots(); else window.addEventListener("load", () => drawPlots());
    if (location.hash) setTimeout(() => { const t = document.getElementById(location.hash.slice(1)); if (t) t.scrollIntoView(); }, 300);
  });
})();
