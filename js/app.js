/* =====================================================================
   OOPs With JAVA — Main SPA Controller
   Built by 26CE064 | ragnoblade07@gmail.com
   Self-contained vanilla JS, works 100% offline via file:// or static host.
   ===================================================================== */
(function () {
  "use strict";

  const DATA = window.OOP_DATA || {};
  const UNITS = DATA.theoryUnits || [];
  const PRACTICALS = DATA.practicals || [];
  const CHEATSHEET = DATA.cheatsheetTabs || [];
  const META = DATA.meta || { author: "26CE064", email: "ragnoblade07@gmail.com" };
  const Store = window.HubStore;
  const HL = window.JavaHL;
  const V = window.OOPVisuals || {
    getDiagram: () => null,
    getMeta: () => ({ diff: "Core", mins: 3, tldr: null }),
    hasInteractiveLab: () => false,
    mountInteractiveLab: () => {},
    mountAccessLab: () => {},
    progressRing: (pct) => `<strong>${pct}%</strong>`
  };

  // Flatten all theory topics with unit reference for quick lookup/navigation
  const ALL_TOPICS = [];
  const TOPIC_MAP = {};
  UNITS.forEach((u) => {
    u.topics.forEach((t) => {
      const entry = { ...t, unit: u };
      ALL_TOPICS.push(entry);
      TOPIC_MAP[t.id] = entry;
    });
  });

  const PRAC_MAP = {};
  PRACTICALS.forEach((p) => { PRAC_MAP[p.id] = p; PRAC_MAP[p.number] = p; });

  // App UI State (ephemeral)
  const ui = {
    route: "home",               // home | theory | practicals
    activeTopicId: ALL_TOPICS[0]?.id || null,
    activePracId: null,          // null = dashboard, "p1".."p14" = workspace
    activeWsTab: "partB",        // partB | partA | details
    activeFileIdx: 0,
    sidebarFilter: "all",        // all | pending | bookmarked
    openUnits: new Set(UNITS.map((u) => u.id)),
    pracFilter: "all",           // all | completed | pending | bookmarked
    pracExtraFilter: "all",      // all | milestone | CO1..CO6
    activeSheetTab: CHEATSHEET[0]?.id || "pillars",
    searchActiveIdx: -1,
    lastSearchItems: []
  };

  /* -------------------- DOM Helpers -------------------- */
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function escHtml(s) {
    return String(s ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function stripTags(html) {
    return String(html || "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  }

  let toastTimer = null;
  function toast(msg) {
    const el = $("#toast");
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { el.hidden = true; }, 2200);
  }

  async function copyText(text, btn, defaultLabel = "Copy Code") {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        throw new Error("fallback");
      }
    } catch (_) {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); } catch (__) {}
      document.body.removeChild(ta);
    }
    if (btn) {
      btn.classList.add("copied");
      btn.textContent = "Copied!";
      setTimeout(() => {
        btn.classList.remove("copied");
        btn.textContent = defaultLabel;
      }, 1500);
    }
    toast("Copied to clipboard");
  }

  /* -------------------- Metrics & Progress -------------------- */
  function getMetrics() {
    const totalTopics = ALL_TOPICS.length;
    const studiedCount = ALL_TOPICS.filter((t) => Store.isStudied(t.id)).length;
    const totalPracs = PRACTICALS.length;
    const donePracs = PRACTICALS.filter((p) => Store.isPracDone(p.id)).length;
    const theoryPct = totalTopics ? Math.round((studiedCount / totalTopics) * 100) : 0;
    const pracPct = totalPracs ? Math.round((donePracs / totalPracs) * 100) : 0;

    let totalQuizQ = 0, answeredQuizQ = 0, correctQuizQ = 0;
    ALL_TOPICS.forEach((t) => {
      (t.quiz || []).forEach((q, i) => {
        totalQuizQ++;
        const ans = Store.getQuizAnswer(t.id, i);
        if (ans !== null) {
          answeredQuizQ++;
          if (ans === q.answer) correctQuizQ++;
        }
      });
    });

    const totalPartA = PRACTICALS.reduce((s, p) => s + (p.partA?.length || 0), 0);
    const totalViva = PRACTICALS.reduce((s, p) => s + (p.viva?.length || 0), 0);
    const bookmarkedTopics = ALL_TOPICS.filter((t) => Store.isTopicBookmarked(t.id));
    const bookmarkedPracs = PRACTICALS.filter((p) => Store.isPracBookmarked(p.id));

    return {
      totalTopics, studiedCount, theoryPct,
      totalPracs, donePracs, pracPct,
      totalQuizQ, answeredQuizQ, correctQuizQ,
      totalPartA, totalViva,
      bookmarkedTopics, bookmarkedPracs
    };
  }

  function updateGlobalProgressUI() {
    const m = getMetrics();
    const overall = Math.round(((m.theoryPct + m.pracPct) / 2));
    const combo = $("#top-pct-combo");
    if (combo) combo.textContent = `${overall}%`;
    if (!$("#progress-popover").hidden) renderProgressPopover();
  }

  /* -------------------- Theme (Light & Dark, Persisted) -------------------- */
  function applyTheme(theme) {
    const mode = theme === "light" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", mode);
    Store.setTheme(mode);
    const btn = $("#theme-toggle");
    if (btn) btn.setAttribute("aria-label", mode === "dark" ? "Switch to light mode" : "Switch to dark mode");
    applyScrollEffects();
  }

  /* -------------------- Routing -------------------- */
  function resolvePracSub(sub) {
    if (!sub) return null;
    const raw = String(sub).trim().toLowerCase();
    if (PRAC_MAP[raw]) return PRAC_MAP[raw];
    const numMatch = raw.match(/^p?0*(\d+)$/);
    if (numMatch && PRAC_MAP[Number(numMatch[1])]) return PRAC_MAP[Number(numMatch[1])];
    return null;
  }

  function navigate(hash, push = true) {
    const clean = (hash || "#home").replace(/^#/, "");
    const parts = clean.split("/");
    let main = (parts[0] || "home").toLowerCase();
    const sub = parts[1] || null;
    let normalizedHash = clean;

    // Normalize singular #practical and #practical/* to #practicals/*
    if (main === "practical") {
      main = "practicals";
      const matched = resolvePracSub(sub);
      normalizedHash = matched ? `practicals/${matched.id}` : "practicals";
      if (window.location.hash !== `#${normalizedHash}`) {
        history.replaceState(null, "", `#${normalizedHash}`);
      }
      push = false;
    }

    if (main === "theory") {
      ui.route = "theory";
      if (sub && TOPIC_MAP[sub]) {
        ui.activeTopicId = sub;
      } else {
        if (sub) toast(`Topic "${sub}" not found — showing latest topic`);
        if (Store.get().lastTopicId && TOPIC_MAP[Store.get().lastTopicId]) {
          ui.activeTopicId = Store.get().lastTopicId;
        }
      }
      if (ui.activeTopicId) {
        ui.openUnits.add(TOPIC_MAP[ui.activeTopicId].unit.id);
        Store.setLastTopic(ui.activeTopicId);
      }
    } else if (main === "practicals") {
      ui.route = "practicals";
      const matched = resolvePracSub(sub);
      if (matched) {
        if (ui.activePracId !== matched.id) {
          ui.activeWsTab = "partB";
          ui.activeFileIdx = 0;
        }
        ui.activePracId = matched.id;
        Store.setLastPrac(matched.id);
      } else {
        if (sub) toast(`Practical "${sub}" not found — showing all practicals`);
        ui.activePracId = null;
      }
    } else {
      ui.route = "home";
    }

    if (push && window.location.hash !== `#${normalizedHash}`) {
      history.pushState(null, "", `#${normalizedHash}`);
    }

    closeMobileNav();
    closeMobileSidebar();
    syncNavChrome();
    renderActiveView();
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function syncNavChrome() {
    document.body.classList.toggle("is-home", ui.route === "home");
    $$(".nav-tab").forEach((btn) => {
      if (btn.dataset.route) {
        const active = btn.dataset.route === ui.route;
        btn.classList.toggle("active", active);
        if (active) btn.setAttribute("aria-current", "page");
        else btn.removeAttribute("aria-current");
      }
    });
    $("#view-home").hidden = ui.route !== "home";
    $("#view-theory").hidden = ui.route !== "theory";
    $("#view-practicals").hidden = ui.route !== "practicals";
    $("#sidebar-mobile-btn").hidden = ui.route !== "theory";
  }

  function renderActiveView() {
    updateGlobalProgressUI();
    if (ui.route === "home") renderHome();
    else if (ui.route === "theory") renderTheory();
    else if (ui.route === "practicals") renderPracticals();
  }

  /* -------------------- Reusable Renderers -------------------- */
  function renderTable(table) {
    const isAccess = /access|modifier/i.test(table.caption || "") && table.headers.length >= 4;
    const rowsHtml = table.rows
      .map(
        (r) =>
          `<tr>${r
            .map((cell) => {
              const raw = String(cell);
              const plain = stripTags(raw).toUpperCase();
              let cls = "";
              if (isAccess && (plain === "YES" || plain === "NO")) {
                cls = plain === "YES" ? ' class="yes"' : ' class="no"';
              }
              return `<td${cls}>${raw}</td>`;
            })
            .join("")}</tr>`
      )
      .join("");
    return `
      <div class="table-wrap">
        <table class="data-table">
          ${table.caption ? `<caption>${escHtml(table.caption)}</caption>` : ""}
          <thead><tr>${table.headers.map((h) => `<th>${h}</th>`).join("")}</tr></thead>
          <tbody>${rowsHtml}</tbody>
        </table>
      </div>`;
  }

  function renderSimpleCodeBlock(filename, code, withLineNumbers = false, runCmd = null) {
    const body = withLineNumbers
      ? `<table class="code-lines">${HL.highlightJavaLines(code)}</table>`
      : `<pre class="code-pre"><code>${HL.highlightJava(code)}</code></pre>`;
    return `
      <div class="code-card">
        <div class="code-head">
          <div class="code-file-info">
            <span class="window-dots" aria-hidden="true"><i></i><i></i><i></i></span>
            <span>${escHtml(filename)}</span>
          </div>
          <div class="code-actions">
            ${runCmd ? `<button type="button" class="copy-btn" data-copy-cmd="${escHtml(runCmd)}" title="Copy compile &amp; run command">Copy javac/java</button>` : ""}
            <button type="button" class="copy-btn" data-copy-code>Copy Code</button>
          </div>
        </div>
        <div class="code-scroll">${body}</div>
      </div>`;
  }

  /* -------------------- HOME VIEW (Clean Focused Hero + Memory Color Guide) -------------------- */
  const clamp = (v, lo = 0, hi = 1) => Math.max(lo, Math.min(hi, v));
  const REDUCED_MOTION = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const UNIT_COLORS = ["cyan", "violet", "amber", "green", "pink"];
  let quoteWords = [];

  const MEMORY_KEY_INLINE = `
    <div class="study-color-key" aria-label="Color memory legend">
      <span class="sck-lbl">Color Guide:</span>
      <span class="mk-pill cyan"><i></i>Concept / TL;DR</span>
      <span class="mk-pill violet"><i></i>Analogy / Visual</span>
      <span class="mk-pill amber"><i></i>Exam Trap / Rule</span>
      <span class="mk-pill green"><i></i>Correct / Verified</span>
      <span class="mk-pill pink"><i></i>Steps / Viva</span>
    </div>`;

  function renderHome() {
    const m = getMetrics();

    const unitCards = UNITS.map((u, idx) => {
      const done = u.topics.filter((t) => Store.isStudied(t.id)).length;
      const c = UNIT_COLORS[idx % UNIT_COLORS.length];
      return `
        <button type="button" class="hi-unit-card" data-c="${c}" data-open-topic="${u.topics[0].id}">
          <div class="hi-unit-top"><span>UNIT ${u.number}</span><span>${done}/${u.topics.length}</span></div>
          <h3>${escHtml(u.title)}</h3>
          <p>${escHtml(u.summary)}</p>
        </button>`;
    }).join("");

    const labNodes = PRACTICALS.map((p) => {
      const done = Store.isPracDone(p.id);
      const isMs = Boolean(p.milestone);
      return `
        <button type="button" class="hi-lab-node ${done ? "done" : ""} ${isMs ? "milestone" : ""}" data-open-prac="${p.id}" title="P${p.number}: ${escHtml(p.title)}">
          P${String(p.number).padStart(2, "0")}
          <small>${isMs ? p.milestone.replace("Milestone ", "M") : escHtml(p.shortLabel)}</small>
        </button>`;
    }).join("");

    $("#view-home").innerHTML = `
      <!-- SECTION 1: HERO -->
      <section id="hero" aria-label="OOPs With JAVA Overview">
        <div class="bg" aria-hidden="true">
          <div class="pin">
            <div class="vframe">
              <div class="fallback"></div>
            </div>
          </div>
        </div>

        <div id="copy">
          <a href="#practicals" class="tag liquid-glass in" style="--y:10px;--d:.5s;--t:0s" data-goto-route="practicals">
            <span class="tag-badge">New</span>
            <span>CEUE203 &middot; 14 MiniBank Labs &middot; Interactive</span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="9 18 15 12 9 6"/></svg>
          </a>

          <h1 class="in" style="--t:.1s">Every concept.<br>One clear <span class="serif">overview.</span></h1>

          <p class="hero-sub in" style="--t:.2s">OOPs With JAVA gives you one live view of theory units, MiniBank labs,<br> and viva prep, so you spend less time hunting through PDFs.</p>

          <div class="cta-row in" style="--t:.3s">
            <button type="button" class="cta-primary" data-goto-route="theory">
              <span>Start Theory</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
            </button>
            <button type="button" class="cta-secondary" data-goto-route="practicals">
              <span class="cta-circle" aria-hidden="true">
                <svg width="10" height="10" viewBox="0 0 12 12" fill="currentColor"><polygon points="2.5,1 10.5,6 2.5,11"/></svg>
              </span>
              <span>Open 14 MiniBank labs</span>
            </button>
          </div>

          <div class="meta-line in" style="--t:.36s">
            <span><span class="tick">&#10003;</span>7 units &middot; 49 topics &middot; 98 quizzes</span>
            <span><span class="tick">&#10003;</span>100% offline &middot; localStorage</span>
          </div>

          <div class="memory-key in" style="--y:18px;--d:.65s;--t:.42s" aria-label="Color-coded study system">
            <span class="memory-key-lbl">Memory Color System &mdash; same color, same meaning everywhere</span>
            <div class="memory-key-pills">
              <span class="mk-pill cyan"><i></i>Key Concept / TL;DR</span>
              <span class="mk-pill violet"><i></i>Analogy &amp; Visuals</span>
              <span class="mk-pill amber"><i></i>Exam Trap / Must Know</span>
              <span class="mk-pill green"><i></i>Correct &amp; Allowed</span>
              <span class="mk-pill pink"><i></i>Steps, Milestones &amp; Viva</span>
            </div>
          </div>
        </div>

        <div class="fade" aria-hidden="true"></div>
      </section>

      <!-- SECTION 2: WORD-BY-WORD SCROLL REVEAL -->
      <section id="reviews" class="quote" aria-label="Course overview statement">
        <div class="quote-inner">
          <div class="open-q" aria-hidden="true">&ldquo;</div>
          <p id="words" aria-label="OOPs With JAVA turns seven dense lecture units and fourteen lab practicals into one clear view, so semester exams and MiniBank vivas feel effortless."></p>
          <div class="author-row">
            <div class="avatar-ring" aria-hidden="true">
              <svg width="50" height="50" viewBox="0 0 56 56" fill="none">
                <circle cx="28" cy="21" r="9.5" fill="#737373"/>
                <path d="M10 50c2-11 9.5-17 18-17s16 6 18 17" fill="#737373"/>
              </svg>
            </div>
            <div class="author-info">
              <strong>26CE064</strong>
              <span>B.Tech Computer Engineering &middot; CSPIT, CHARUSAT</span>
            </div>
          </div>

          <div class="stats-row">
            <div>
              <div class="stat-num">7 &rarr; 1</div>
              <div class="stat-lbl">Lecture PDFs unified into one hub</div>
            </div>
            <div>
              <div class="stat-num">14</div>
              <div class="stat-lbl">MiniBank labs with viva answers</div>
            </div>
            <div>
              <div class="stat-num">49</div>
              <div class="stat-lbl">Topics with quizzes &amp; diagrams</div>
            </div>
          </div>
        </div>
      </section>

      <!-- COMPACT COLOR-CODED SYLLABUS & LAB DIRECTORY -->
      <section class="home-index" aria-label="Quick index to units and practicals">
        <div class="hi-head">
          <h2>Theory <span class="serif c-violet" style="font-size:1.12em;">units</span></h2>
          <p>${UNITS.length} units &middot; ${m.totalTopics} topics &middot; populated from attached CE Dept notes</p>
        </div>
        <div class="hi-units">${unitCards}</div>

        <div class="hi-head" style="margin-top:40px;">
          <h2>MiniBank <span class="serif c-pink" style="font-size:1.12em;">practical rail</span></h2>
          <p>Checkpoints: M1 (P08) &middot; M2 (P12) &middot; M3 Final (P14)</p>
        </div>
        <div class="hi-labs-grid">${labNodes}</div>
      </section>
    `;

    // Build word-by-word reveal spans
    const wordsEl = $("#words");
    const sentence = "OOPs With JAVA turns seven dense lecture units and fourteen lab practicals into *one clear view,* so semester exams and MiniBank vivas feel effortless.";
    quoteWords = [];
    let inSerif = false;
    sentence.split(" ").forEach((raw, idx) => {
      if (idx > 0) wordsEl.appendChild(document.createTextNode(" "));
      let cls = "w";
      let clean = raw;
      if (raw.startsWith("*")) { inSerif = true; clean = clean.slice(1); }
      if (inSerif) cls += " serif";
      if (raw.endsWith("*")) { inSerif = false; clean = clean.slice(0, -1); }
      if (clean.endsWith(",*")) { inSerif = false; clean = clean.replace(",*", ","); }
      const sp = document.createElement("span");
      sp.className = cls;
      sp.setAttribute("aria-hidden", "true");
      sp.textContent = clean;
      if (REDUCED_MOTION) { sp.style.opacity = "1"; }
      wordsEl.appendChild(sp);
      quoteWords.push(sp);
    });
    const closeQ = document.createElement("span");
    closeQ.className = "close-q";
    closeQ.setAttribute("aria-hidden", "true");
    closeQ.textContent = "\u201D";
    wordsEl.appendChild(closeQ);

    // Events
    $$("[data-goto-route]", $("#view-home")).forEach((b) =>
      b.addEventListener("click", (e) => { e.preventDefault(); navigate(`#${b.dataset.gotoRoute}`); })
    );
    $$("[data-open-topic]", $("#view-home")).forEach((b) =>
      b.addEventListener("click", () => navigate(`#theory/${b.dataset.openTopic}`))
    );
    $$("[data-open-prac]", $("#view-home")).forEach((b) =>
      b.addEventListener("click", () => navigate(`#practicals/${b.dataset.openPrac}`))
    );

    applyScrollEffects();
  }

  function applyScrollEffects() {
    document.body.classList.toggle("scrolled", window.scrollY > 36);
    if (ui.route !== "home" || REDUCED_MOTION) return;

    const hero = $("#hero");
    const copy = $("#copy");
    if (hero && copy) {
      const r = hero.getBoundingClientRect();
      const t = clamp(-r.top / Math.max(1, r.height), 0, 1);
      copy.style.transform = `translateY(${(-140 * t).toFixed(2)}px)`;
      copy.style.opacity = (1 - clamp(t / 0.65, 0, 1)).toFixed(3);
    }

    const wordsEl = $("#words");
    if (wordsEl && quoteWords.length) {
      const rect = wordsEl.getBoundingClientRect();
      const ih = window.innerHeight;
      let pr = clamp((ih - rect.top) / (ih * 0.3 + rect.height), 0, 1);
      if (window.scrollY + ih >= document.documentElement.scrollHeight - 4) pr = 1;
      const isLight = document.documentElement.getAttribute("data-theme") === "light";
      const n = quoteWords.length;
      for (let i = 0; i < n; i++) {
        const local = clamp((pr - i / n) * n, 0, 1);
        const sp = quoteWords[i];
        sp.style.opacity = (0.22 + 0.78 * local).toFixed(3);
        if (sp.classList.contains("serif")) {
          sp.style.color = "var(--neon-violet)";
        } else if (isLight) {
          sp.style.color = `hsl(0 0% ${Math.round(58 - 54 * local)}%)`;
        } else {
          sp.style.color = `hsl(0 0% ${Math.round(35 + 65 * local)}%)`;
        }
      }
    }
  }

  let rafPending = false;
  function onScrollRaf() {
    if (rafPending) return;
    rafPending = true;
    requestAnimationFrame(() => {
      rafPending = false;
      applyScrollEffects();
    });
  }

  /* -------------------- THEORY MODE -------------------- */
  function renderTheory() {
    const topic = TOPIC_MAP[ui.activeTopicId] || ALL_TOPICS[0];
    if (!topic) return;
    ui.activeTopicId = topic.id;
    const tIdx = ALL_TOPICS.findIndex((t) => t.id === topic.id);
    const prevT = tIdx > 0 ? ALL_TOPICS[tIdx - 1] : null;
    const nextT = tIdx < ALL_TOPICS.length - 1 ? ALL_TOPICS[tIdx + 1] : null;

    const studied = Store.isStudied(topic.id);
    const bookmarked = Store.isTopicBookmarked(topic.id);
    const savedNote = Store.getTopicNote(topic.id);
    const collapsed = Store.get().sidebarCollapsed;
    const tMeta = V.getMeta(topic.id);
    const diffCls = tMeta.diff === "Beginner" ? "badge-diff-beginner" : tMeta.diff === "Exam Favorite" ? "badge-diff-exam" : "badge-diff-core";
    const svgDiagram = V.getDiagram(topic.id);
    const hasLab = V.hasInteractiveLab(topic.id);
    const clsBase = topic.code ? topic.code.filename.split("/").pop().replace(/\.java$/, "") : null;
    const runCmd = topic.code && !topic.code.filename.includes("/") ? `javac ${topic.code.filename} && java ${clsBase}` : null;

    // Build unit-wise sidebar
    const sidebarHtml = UNITS.map((u) => {
      const filteredTopics = u.topics.filter((t) => {
        if (ui.sidebarFilter === "pending") return !Store.isStudied(t.id);
        if (ui.sidebarFilter === "bookmarked") return Store.isTopicBookmarked(t.id);
        return true;
      });
      if (ui.sidebarFilter !== "all" && filteredTopics.length === 0) return "";
      const done = u.topics.filter((t) => Store.isStudied(t.id)).length;
      const isOpen = ui.openUnits.has(u.id) || ui.sidebarFilter !== "all";
      return `
        <div class="unit-group ${isOpen ? "open" : ""}" data-unit-id="${u.id}">
          <button type="button" class="unit-toggle" data-toggle-unit="${u.id}" aria-expanded="${isOpen}">
            <span class="unit-toggle-left">
              <svg class="unit-caret" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>
              <span class="unit-toggle-title">U${u.number}: ${escHtml(u.shortTitle)}</span>
            </span>
            <span class="badge" style="font-size:10.5px;padding:1px 6px;">${done}/${u.topics.length}</span>
          </button>
          <div class="unit-topics">
            ${filteredTopics
              .map((t) => {
                const isAct = t.id === topic.id;
                const isDone = Store.isStudied(t.id);
                const isBm = Store.isTopicBookmarked(t.id);
                return `
                  <button type="button" class="topic-link ${isAct ? "active" : ""} ${isDone ? "studied" : ""}" data-select-topic="${t.id}">
                    <span class="topic-status" aria-hidden="true">${isDone ? "✓" : ""}</span>
                    <span class="topic-link-title">${escHtml(t.title)}</span>
                    ${isBm ? `<span class="topic-bm" title="Bookmarked">★</span>` : ""}
                  </button>`;
              })
              .join("")}
          </div>
        </div>`;
    }).join("") || `<div class="empty-state" style="padding:18px;font-size:12.5px;">No topics match this filter.</div>`;

    // Quiz block
    const quizList = topic.quiz || [];
    const quizAnswered = quizList.filter((_, i) => Store.getQuizAnswer(topic.id, i) !== null).length;
    const quizCorrect = quizList.filter((q, i) => Store.getQuizAnswer(topic.id, i) === q.answer).length;
    const quizHtml = quizList.length
      ? `
      <div class="quiz-box">
        <div class="quiz-head">
          <div>
            <h2 style="font-size:16.5px;">Mini Self-Check Quiz</h2>
            <p style="font-size:12.5px;color:var(--text-muted);">Instant feedback &amp; explanations — progress saved locally</p>
          </div>
          <div style="display:flex;align-items:center;gap:8px;">
            <span class="badge ${quizAnswered === quizList.length ? "badge-green" : "badge-blue"}" id="quiz-score-badge">
              Score: ${quizCorrect}/${quizList.length}
            </span>
            ${quizAnswered > 0 ? `<button type="button" class="btn btn-sm" id="reset-quiz-btn">Retry</button>` : ""}
          </div>
        </div>
        ${quizList
          .map((q, qi) => {
            const chosen = Store.getQuizAnswer(topic.id, qi);
            const answered = chosen !== null;
            const letters = ["A", "B", "C", "D"];
            return `
              <div class="quiz-card" data-qi="${qi}">
                <div class="quiz-q"><span class="badge" style="margin-right:6px;">${escHtml(q.type || "MCQ")}</span>${escHtml(q.q)}</div>
                ${q.code ? `<pre class="quiz-code">${HL.highlightJava(q.code)}</pre>` : ""}
                <div class="quiz-options">
                  ${q.options
                    .map((opt, oi) => {
                      let cls = "quiz-opt";
                      if (answered) {
                        if (oi === q.answer) cls += " correct";
                        else if (oi === chosen) cls += " wrong";
                      }
                      return `<button type="button" class="${cls}" data-q-idx="${qi}" data-opt-idx="${oi}" ${answered ? "disabled" : ""}>
                        <span class="opt-letter">${letters[oi] || oi + 1}</span>
                        <span>${escHtml(opt)}</span>
                      </button>`;
                    })
                    .join("")}
                </div>
                ${answered ? `<div class="quiz-exp ${chosen === q.answer ? "ok" : "bad"}"><strong>${chosen === q.answer ? "Correct!" : "Not quite."}</strong> ${q.explanation}</div>` : ""}
              </div>`;
          })
          .join("")}
      </div>`
      : "";

    // Exam revision box
    const examHtml = topic.examBox
      ? `
      <div class="exam-box">
        <h3>Exam Revision Box (High-Yield)</h3>
        <ul class="prose-list">${(topic.examBox.bullets || []).map((b) => `<li>${b}</li>`).join("")}</ul>
        ${(topic.examBox.questions || []).length
          ? `<div class="exam-q-list">${topic.examBox.questions
              .map(
                (q) => `
              <details class="qa-item">
                <summary><span><span class="badge badge-blue" style="margin-right:6px;">${escHtml(q.type)}</span>${escHtml(q.q)}</span></summary>
                <div class="qa-answer">${q.a}</div>
              </details>`
              )
              .join("")}</div>`
          : ""}
      </div>`
      : "";

    // Related practicals chips
    const relPracHtml = (topic.relatedPracticals || []).length
      ? `
      <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;padding-top:6px;">
        <span style="font-size:12.5px;font-weight:700;color:var(--text-muted);">Practice in Lab:</span>
        ${topic.relatedPracticals
          .map((n) => {
            const p = PRAC_MAP[n];
            return p ? `<button type="button" class="btn btn-sm" data-goto-prac="${p.id}">P${String(p.number).padStart(2, "0")}: ${escHtml(p.shortLabel)} →</button>` : "";
          })
          .join("")}
      </div>`
      : "";

    $("#view-theory").innerHTML = `
      <div class="theory-layout ${collapsed ? "sidebar-collapsed" : ""}" id="theory-layout">
        <aside class="theory-sidebar" id="theory-sidebar" aria-label="Theory syllabus units">
          <div class="sidebar-head">
            <div class="sidebar-title-text">
              <strong>Theory Units</strong>
              <span>${UNITS.length} units • ${ALL_TOPICS.length} topics</span>
            </div>
            <button type="button" class="icon-btn sm desktop-only" id="collapse-sidebar-btn" title="${collapsed ? "Expand sidebar" : "Collapse sidebar"}" aria-label="Toggle sidebar width">
              ${collapsed ? "»" : "«"}
            </button>
            <button type="button" class="icon-btn sm mobile-only" id="close-mobile-sidebar-btn" title="Close unit sidebar" aria-label="Close unit sidebar">&times;</button>
          </div>
          <div class="sidebar-filter-bar">
            <button type="button" class="sfilter-btn ${ui.sidebarFilter === "all" ? "active" : ""}" data-sfilter="all">All</button>
            <button type="button" class="sfilter-btn ${ui.sidebarFilter === "pending" ? "active" : ""}" data-sfilter="pending">Pending</button>
            <button type="button" class="sfilter-btn ${ui.sidebarFilter === "bookmarked" ? "active" : ""}" data-sfilter="bookmarked">Saved</button>
          </div>
          <div class="sidebar-body">${sidebarHtml}</div>
        </aside>

        <article class="topic-article">
          <div class="topic-head">
            <div class="topic-breadcrumb">
              <button type="button" class="btn-inline" id="back-home-from-theory">Home</button>
              <span>/</span>
              <span>Unit ${topic.unit.number}: ${escHtml(topic.unit.shortTitle)}</span>
              <span>/</span>
              <span class="badge badge-blue">${tIdx + 1} / ${ALL_TOPICS.length}</span>
            </div>
            <h1>${escHtml(topic.title)}</h1>
            <div class="topic-source-note">
              <span class="badge ${diffCls}">${escHtml(tMeta.diff)}</span>
              <span class="badge">~${tMeta.mins} min read</span>
              <span class="badge">${escHtml(topic.sourceRef)}</span>
              ${(topic.tags || []).map((tag) => `<span class="badge">${escHtml(tag)}</span>`).join("")}
            </div>
          </div>

          <div class="action-bar">
            <label class="check-toggle ${studied ? "checked" : ""}" id="studied-label">
              <input type="checkbox" id="studied-checkbox" ${studied ? "checked" : ""}>
              <span>${studied ? "Studied" : "Mark as Studied"}</span>
            </label>
            <button type="button" class="bm-toggle ${bookmarked ? "active" : ""}" id="topic-bm-btn">
              <span>${bookmarked ? "★ Bookmarked" : "☆ Bookmark for Revision"}</span>
            </button>
            <button type="button" class="btn btn-sm" id="jump-notes-btn">Personal Notes${savedNote ? " •" : ""}</button>
            <div style="margin-left:auto;display:flex;gap:6px;">
              <button type="button" class="btn btn-sm" ${prevT ? `data-select-topic="${prevT.id}"` : "disabled"}>← Prev</button>
              <button type="button" class="btn btn-sm" ${nextT ? `data-select-topic="${nextT.id}"` : "disabled"}>Next →</button>
            </div>
          </div>

          ${MEMORY_KEY_INLINE}

          ${tMeta.tldr
            ? `<div class="tldr-card">
                <div class="tldr-label">⚡ Understand in 10 Seconds (TL;DR)</div>
                <p>${tMeta.tldr}</p>
              </div>`
            : ""}

          <div class="content-block">
            <h2><span class="block-accent cyan"></span>Simple Explanation</h2>
            <div class="prose">${(topic.explanation || []).map((p) => `<p>${p}</p>`).join("")}</div>
            ${topic.keyPoints?.length ? `<ul class="prose-list">${topic.keyPoints.map((k) => `<li>${k}</li>`).join("")}</ul>` : ""}
            ${topic.analogy
              ? `<div class="callout analogy"><div class="callout-title">${escHtml(topic.analogy.title)}</div><p>${topic.analogy.text}</p></div>`
              : ""}
            ${svgDiagram
              ? svgDiagram
              : topic.diagram
              ? `<div class="diagram-box"><div style="font-size:12px;font-weight:700;color:var(--neon-violet);margin-bottom:6px;">${escHtml(topic.diagram.caption)}</div><pre>${escHtml(topic.diagram.ascii)}</pre></div>`
              : ""}
            ${hasLab ? `<div id="interactive-lab-mount"></div>` : ""}
          </div>

          ${topic.code
            ? `<div class="content-block">
                <h2><span class="block-accent green"></span>Minimal Standalone Java Example</h2>
                ${renderSimpleCodeBlock(topic.code.filename, topic.code.source, false, runCmd)}
                <div class="console-card">
                  <div class="console-head"><span>Terminal — Expected Output</span><span>java ${escHtml(topic.code.filename.replace(/\.java$/, ""))}</span></div>
                  <pre class="console-body">${escHtml(topic.code.output)}</pre>
                </div>
              </div>`
            : ""}

          ${(topic.tables || []).length
            ? `<div class="content-block">
                <h2><span class="block-accent violet"></span>Key Comparison Tables &amp; Rules</h2>
                ${topic.tables.map(renderTable).join("")}
              </div>`
            : ""}

          ${examHtml}
          ${quizHtml}

          <details class="notes-panel" id="topic-notes-panel" ${savedNote ? "open" : ""}>
            <summary>
              <span>Personal Revision Notes</span>
              <span class="badge" id="topic-note-status">${savedNote ? "Saved locally" : "Click to add"}</span>
            </summary>
            <div class="notes-body">
              <textarea class="notes-textarea" id="topic-note-input" placeholder="Write your own summary, mnemonic, professor tip, or exam doubt here…">${escHtml(savedNote)}</textarea>
              <div class="notes-meta"><span>Auto-saves to your browser's localStorage</span><span>Per-topic private note</span></div>
            </div>
          </details>

          ${relPracHtml}

          <div class="topic-pager">
            ${prevT ? `<button type="button" class="btn" data-select-topic="${prevT.id}">← ${escHtml(prevT.title)}</button>` : "<span></span>"}
            ${nextT ? `<button type="button" class="btn btn-primary" data-select-topic="${nextT.id}">${escHtml(nextT.title)} →</button>` : ""}
          </div>
        </article>
      </div>
    `;

    // Bind events
    $("#back-home-from-theory")?.addEventListener("click", () => navigate("#home"));
    $("#close-mobile-sidebar-btn")?.addEventListener("click", closeMobileSidebar);
    $("#collapse-sidebar-btn")?.addEventListener("click", () => {
      if (window.innerWidth <= 860) {
        closeMobileSidebar();
      } else {
        const next = !Store.get().sidebarCollapsed;
        Store.setSidebarCollapsed(next);
        $("#theory-layout").classList.toggle("sidebar-collapsed", next);
        $("#collapse-sidebar-btn").textContent = next ? "»" : "«";
      }
    });
    $$("[data-sfilter]", $("#view-theory")).forEach((b) =>
      b.addEventListener("click", () => {
        ui.sidebarFilter = b.dataset.sfilter;
        renderTheory();
      })
    );
    $$("[data-toggle-unit]", $("#view-theory")).forEach((btn) =>
      btn.addEventListener("click", () => {
        const id = btn.dataset.toggleUnit;
        const grp = btn.closest(".unit-group");
        if (ui.openUnits.has(id)) {
          ui.openUnits.delete(id);
          grp.classList.remove("open");
          btn.setAttribute("aria-expanded", "false");
        } else {
          ui.openUnits.add(id);
          grp.classList.add("open");
          btn.setAttribute("aria-expanded", "true");
        }
      })
    );
    $$("[data-select-topic]", $("#view-theory")).forEach((b) =>
      b.addEventListener("click", () => navigate(`#theory/${b.dataset.selectTopic}`))
    );
    $$("[data-goto-prac]", $("#view-theory")).forEach((b) =>
      b.addEventListener("click", () => navigate(`#practicals/${b.dataset.gotoPrac}`))
    );

    $("#studied-checkbox")?.addEventListener("change", (e) => {
      Store.setStudied(topic.id, e.target.checked);
      toast(e.target.checked ? "Marked as studied!" : "Marked as pending");
      updateGlobalProgressUI();
      renderTheory();
    });
    $("#topic-bm-btn")?.addEventListener("click", () => {
      const now = Store.toggleTopicBookmark(topic.id);
      toast(now ? "Added to bookmarks" : "Removed from bookmarks");
      renderTheory();
    });
    $("#jump-notes-btn")?.addEventListener("click", () => {
      const panel = $("#topic-notes-panel");
      panel.open = true;
      panel.scrollIntoView({ behavior: "smooth", block: "center" });
      setTimeout(() => $("#topic-note-input")?.focus(), 200);
    });

    // Quiz clicks
    $$(".quiz-opt", $("#view-theory")).forEach((btn) =>
      btn.addEventListener("click", () => {
        const qi = Number(btn.dataset.qIdx);
        const oi = Number(btn.dataset.optIdx);
        Store.setQuizAnswer(topic.id, qi, oi);
        renderTheory();
      })
    );
    $("#reset-quiz-btn")?.addEventListener("click", () => {
      Store.resetTopicQuiz(topic.id);
      renderTheory();
    });

    // Notes auto-save
    let noteTimer = null;
    $("#topic-note-input")?.addEventListener("input", (e) => {
      clearTimeout(noteTimer);
      $("#topic-note-status").textContent = "Saving…";
      noteTimer = setTimeout(() => {
        Store.setTopicNote(topic.id, e.target.value);
        $("#topic-note-status").textContent = e.target.value.trim() ? "Saved locally" : "Empty";
      }, 280);
    });

    // Copy buttons & interactive mini-lab mount
    if (hasLab) {
      V.mountInteractiveLab(topic.id, $("#interactive-lab-mount"));
    }
    if (topic.code) {
      const copyBtn = $("#view-theory [data-copy-code]");
      copyBtn?.addEventListener("click", () => copyText(topic.code.source, copyBtn));
      const cmdBtn = $("#view-theory [data-copy-cmd]");
      cmdBtn?.addEventListener("click", () => copyText(cmdBtn.dataset.copyCmd, cmdBtn, "Copy javac/java"));
    }
  }

  /* -------------------- PRACTICALS MODE -------------------- */
  function renderPracticals() {
    if (ui.activePracId && PRAC_MAP[ui.activePracId]) {
      renderPracticalWorkspace(PRAC_MAP[ui.activePracId]);
    } else {
      renderPracticalDashboard();
    }
  }

  function renderPracticalDashboard() {
    const m = getMetrics();
    const list = PRACTICALS.filter((p) => {
      const done = Store.isPracDone(p.id);
      const bm = Store.isPracBookmarked(p.id);
      if (ui.pracFilter === "completed" && !done) return false;
      if (ui.pracFilter === "pending" && done) return false;
      if (ui.pracFilter === "bookmarked" && !bm) return false;
      if (ui.pracExtraFilter === "milestone" && !p.milestone) return false;
      if (ui.pracExtraFilter.startsWith("CO") && !p.co.includes(ui.pracExtraFilter)) return false;
      return true;
    });

    const cardsHtml = list.length
      ? list
          .map((p) => {
            const done = Store.isPracDone(p.id);
            const bm = Store.isPracBookmarked(p.id);
            return `
              <div class="prac-card ${done ? "completed" : ""}" data-card-id="${p.id}">
                <div class="prac-card-top">
                  <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                    <span class="prac-num">P${String(p.number).padStart(2, "0")}</span>
                    <span class="badge">${escHtml(p.co)}</span>
                    ${p.milestone ? `<span class="badge badge-amber">${escHtml(p.milestone)}</span>` : ""}
                  </div>
                  <div class="prac-card-icons">
                    <button type="button" class="prac-mini-btn ${bm ? "bm" : ""}" data-toggle-pbm="${p.id}" title="Bookmark practical" aria-label="Toggle bookmark for Practical ${p.number}">${bm ? "★" : "☆"}</button>
                    <button type="button" class="prac-mini-btn ${done ? "done" : ""}" data-toggle-pdone="${p.id}" title="Mark completed" aria-label="Toggle completion for Practical ${p.number}">${done ? "✓" : "○"}</button>
                  </div>
                </div>
                <h3>${escHtml(p.title)}</h3>
                <p class="prac-card-aim">${escHtml(p.aim)}</p>
                <div class="tag-row">
                  ${p.conceptTags.slice(0, 4).map((t) => `<span class="badge badge-blue">${escHtml(t)}</span>`).join("")}
                </div>
                <div class="prac-card-foot">
                  <span style="font-size:12px;color:var(--text-muted);">${p.partA.length} Part A + MiniBank • <code>${escHtml(p.gitTag)}</code></span>
                  <button type="button" class="btn btn-sm ${done ? "" : "btn-accent"}" data-open-ws="${p.id}">Open Lab →</button>
                </div>
              </div>`;
          })
          .join("")
      : `<div class="empty-state" style="grid-column:1/-1;"><h3>No practicals match this filter</h3><p>Try switching back to All or clearing the CO filter.</p></div>`;

    $("#view-practicals").innerHTML = `
      <div class="prac-hero">
        <div>
          <span class="hero-eyebrow" style="margin-bottom:8px;">2026-27 ODD • CEUE203 Practical List</span>
          <h1>Practical Help Dashboard</h1>
          <p>All 14 Java OOP labs (Part A practice programs + Part B <strong>MiniBank</strong> semester project), walkthroughs, common bugs, and click-to-reveal viva answers.</p>
        </div>
        <div class="prac-hero-meter">
          <div class="prac-hero-meter-head"><span>Practicals Completed</span><strong>${m.donePracs} / ${m.totalPracs} (${m.pracPct}%)</strong></div>
          <div class="progress-bar" style="height:10px;"><div class="progress-bar-fill amber" style="width:${m.pracPct}%"></div></div>
        </div>
      </div>

      <div class="filter-toolbar">
        <div class="filter-pills" role="group" aria-label="Filter practicals by status">
          <button type="button" class="filter-pill ${ui.pracFilter === "all" ? "active" : ""}" data-pfilter="all">All (${PRACTICALS.length})</button>
          <button type="button" class="filter-pill ${ui.pracFilter === "completed" ? "active" : ""}" data-pfilter="completed">Completed (${m.donePracs})</button>
          <button type="button" class="filter-pill ${ui.pracFilter === "pending" ? "active" : ""}" data-pfilter="pending">Pending (${m.totalPracs - m.donePracs})</button>
          <button type="button" class="filter-pill ${ui.pracFilter === "bookmarked" ? "active" : ""}" data-pfilter="bookmarked">Bookmarked (${m.bookmarkedPracs.length})</button>
        </div>
        <select id="prac-extra-filter" class="filter-select" aria-label="Filter by milestone or CO">
          <option value="all" ${ui.pracExtraFilter === "all" ? "selected" : ""}>All Milestones &amp; COs</option>
          <option value="milestone" ${ui.pracExtraFilter === "milestone" ? "selected" : ""}>Milestones Only (M1–M3)</option>
          <option value="CO1" ${ui.pracExtraFilter === "CO1" ? "selected" : ""}>CO1</option>
          <option value="CO2" ${ui.pracExtraFilter === "CO2" ? "selected" : ""}>CO2</option>
          <option value="CO3" ${ui.pracExtraFilter === "CO3" ? "selected" : ""}>CO3</option>
          <option value="CO4" ${ui.pracExtraFilter === "CO4" ? "selected" : ""}>CO4</option>
          <option value="CO5" ${ui.pracExtraFilter === "CO5" ? "selected" : ""}>CO5</option>
          <option value="CO6" ${ui.pracExtraFilter === "CO6" ? "selected" : ""}>CO6</option>
        </select>
      </div>

      <div class="prac-grid">${cardsHtml}</div>
    `;

    $$("[data-pfilter]", $("#view-practicals")).forEach((b) =>
      b.addEventListener("click", () => {
        ui.pracFilter = b.dataset.pfilter;
        renderPracticalDashboard();
      })
    );
    $("#prac-extra-filter")?.addEventListener("change", (e) => {
      ui.pracExtraFilter = e.target.value;
      renderPracticalDashboard();
    });
    $$("[data-open-ws]", $("#view-practicals")).forEach((b) =>
      b.addEventListener("click", () => navigate(`#practicals/${b.dataset.openWs}`))
    );
    $$("[data-toggle-pdone]", $("#view-practicals")).forEach((b) =>
      b.addEventListener("click", (e) => {
        e.stopPropagation();
        const id = b.dataset.togglePdone;
        const next = !Store.isPracDone(id);
        Store.setPracDone(id, next);
        toast(next ? "Practical marked completed!" : "Marked as pending");
        updateGlobalProgressUI();
        renderPracticalDashboard();
      })
    );
    $$("[data-toggle-pbm]", $("#view-practicals")).forEach((b) =>
      b.addEventListener("click", (e) => {
        e.stopPropagation();
        const now = Store.togglePracBookmark(b.dataset.togglePbm);
        toast(now ? "Bookmarked practical" : "Bookmark removed");
        renderPracticalDashboard();
      })
    );
  }

  function renderPracticalWorkspace(p) {
    const idx = PRACTICALS.findIndex((x) => x.id === p.id);
    const prevP = idx > 0 ? PRACTICALS[idx - 1] : null;
    const nextP = idx < PRACTICALS.length - 1 ? PRACTICALS[idx + 1] : null;
    const done = Store.isPracDone(p.id);
    const bm = Store.isPracBookmarked(p.id);
    const note = Store.getPracNote(p.id);
    const activeFile = p.files[ui.activeFileIdx] || p.files[0];

    let tabBody = "";
    if (ui.activeWsTab === "partB") {
      const evoHtml = `
        <div class="evo-strip" aria-label="MiniBank lab progression">
          <span class="evo-label">MiniBank Growth:</span>
          ${PRACTICALS.map((pr) => {
            const cls = pr.number === p.number ? "current" : pr.number < p.number ? "built" : "";
            return `<button type="button" class="evo-node ${cls}" data-nav-prac="${pr.id}" title="P${pr.number}: ${escHtml(pr.title)}">P${String(pr.number).padStart(2, "0")}</button>`;
          }).join("")}
        </div>`;

      const trioHtml = `
        <div class="quick-trio">
          <div class="trio-card">
            <small>1. Goal</small>
            <p>${escHtml(p.shortLabel)} — ${p.requirements.length} project steps + ${p.partA.length} Part A drills</p>
          </div>
          <div class="trio-card amber">
            <small>2. Key OOP Focus</small>
            <p>${escHtml(p.conceptTags.slice(0, 4).join(" · "))}</p>
          </div>
          <div class="trio-card green">
            <small>3. Done Check</small>
            <p>Commit &amp; tag <code>${escHtml(p.gitTag)}</code>${p.milestone ? " (" + escHtml(p.milestone) + ")" : ""} after verifying console output</p>
          </div>
        </div>`;

      const singleRunCmd = p.files.length === 1 && !activeFile.name.includes("/") && activeFile.name.endsWith(".java")
        ? `javac ${activeFile.name} && java ${activeFile.name.replace(/\.java$/, "")}`
        : null;

      tabBody = `
        ${evoHtml}
        ${trioHtml}
        ${MEMORY_KEY_INLINE}

        <div class="content-block">
          <h2><span class="block-accent cyan"></span>Exact Aim &amp; Project Requirements (Part B — MiniBank)</h2>
          <div class="callout aim" style="margin-top:6px;">
            <div class="callout-title">Official Lab Statement • ${escHtml(p.co)} / ${escHtml(p.po)}</div>
            <p>${escHtml(p.aim)}</p>
          </div>
          <ol class="prose-list" style="margin-top:12px;">
            ${p.requirements.map((r) => `<li>${escHtml(r)}</li>`).join("")}
          </ol>
        </div>

        <div class="content-block">
          <h2><span class="block-accent pink"></span>Approach &amp; Step-by-Step Logic</h2>
          <ol class="step-list">${p.algorithm.map((s) => `<li><div>${s}</div></li>`).join("")}</ol>
        </div>

        <div class="content-block">
          <h2><span class="block-accent green"></span>Complete, Well-Commented Java Solution</h2>
          <div class="code-card">
            ${p.files.length > 1
              ? `<div class="file-tabs" role="tablist">
                  ${p.files.map((f, i) => `<button type="button" class="file-tab ${i === ui.activeFileIdx ? "active" : ""}" data-file-idx="${i}">${escHtml(f.name)}</button>`).join("")}
                </div>`
              : ""}
            <div class="code-head">
              <div class="code-file-info">
                <span class="window-dots" aria-hidden="true"><i></i><i></i><i></i></span>
                <span>${escHtml(activeFile.name)}</span>
              </div>
              <div class="code-actions">
                ${singleRunCmd ? `<button type="button" class="copy-btn" data-copy-ws-cmd="${escHtml(singleRunCmd)}">Copy javac/java</button>` : ""}
                ${p.files.length > 1 ? `<button type="button" class="copy-btn" id="copy-all-files-btn">Copy All Files</button>` : ""}
                <button type="button" class="copy-btn" id="copy-active-file-btn">Copy Code</button>
              </div>
            </div>
            <div class="code-scroll">
              <table class="code-lines">${HL.highlightJavaLines(activeFile.code)}</table>
            </div>
          </div>
        </div>

        <div class="content-block">
          <h2><span class="block-accent"></span>Sample Input &amp; Expected Output</h2>
          <div class="console-card">
            <div class="console-head"><span>Terminal / Console Window</span><span>JDK 17+ • git tag ${escHtml(p.gitTag)}</span></div>
            <pre class="console-body"><span class="console-label">Sample Input</span>\n${escHtml(p.sampleInput)}\n\n<span class="console-label">Expected Output</span>\n${escHtml(p.expectedOutput)}</pre>
          </div>
        </div>

        <div class="content-block">
          <h2><span class="block-accent cyan"></span>Key Code Walkthrough</h2>
          <div class="walkthrough-grid">
            ${p.walkthrough.map((w) => `<div class="walk-card"><h4>${escHtml(w.title)}</h4><p>${escHtml(w.text)}</p></div>`).join("")}
          </div>
        </div>

        <div class="content-block">
          <h2><span class="block-accent amber"></span>Common Mistakes &amp; Debugging Tips</h2>
          <div class="mistake-list">
            ${p.commonMistakes.map((m) => `<div class="mistake-card"><strong>⚠ ${escHtml(m.title)}</strong><span>Fix: ${escHtml(m.fix)}</span></div>`).join("")}
          </div>
        </div>

        <div class="content-block viva-section">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:10px;">
            <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
              <h2 style="margin:0;"><span class="block-accent pink"></span>Lab Viva Prep (Click to Reveal)</h2>
              <span class="badge badge-pink" id="viva-counter">0/${p.viva.length} revealed</span>
            </div>
            <div style="display:flex;gap:6px;">
              <button type="button" class="btn btn-sm" id="reveal-all-viva">Reveal All</button>
              <button type="button" class="btn btn-sm" id="hide-all-viva">Hide All</button>
            </div>
          </div>
          <div class="exam-q-list" id="viva-list">
            ${p.viva
              .map(
                (v, i) => `
              <details class="qa-item viva-item">
                <summary><span><span class="badge badge-pink" style="margin-right:7px;">Q${i + 1}</span>${escHtml(v.q)}</span></summary>
                <div class="qa-answer">${v.a}</div>
              </details>`
              )
              .join("")}
          </div>
        </div>
      `;
    } else if (ui.activeWsTab === "partA") {
      tabBody = `
        <div class="content-block">
          <h2><span class="block-accent amber"></span>Part A — Practice Programs (Hour 1)</h2>
          <p class="prose" style="margin-bottom:14px;">Exact practice problems from your CEUE203 Practical List. Work these in your <code>lab-${String(p.number).padStart(2, "0")}/</code> folder before MiniBank (Advanced Learners problem is for home).</p>
          ${p.partA
            .map(
              (pa, i) => `
            <div class="part-a-card">
              <div class="part-a-head">
                <h3>${escHtml(pa.title)}</h3>
                <span class="badge ${pa.level.includes("Advanced") ? "badge-info" : "badge-amber"}">${escHtml(pa.level)}</span>
              </div>
              <ul class="sub-reqs">${pa.requirements.map((r) => `<li>${escHtml(r)}</li>`).join("")}</ul>
              <div style="font-size:13px;color:var(--success);font-weight:600;">Expected: ${escHtml(pa.expectedOutput)}</div>
              <div class="code-card">
                <div class="code-head">
                  <div class="code-file-info"><span class="window-dots" aria-hidden="true"><i></i><i></i><i></i></span><span>Solution — Part A #${i + 1}</span></div>
                  <button type="button" class="copy-btn" data-copy-parta="${i}">Copy Code</button>
                </div>
                <div class="code-scroll"><table class="code-lines">${HL.highlightJavaLines(pa.code)}</table></div>
              </div>
            </div>`
            )
            .join("")}
        </div>
      `;
    } else {
      tabBody = `
        <div class="content-block">
          <h2><span class="block-accent"></span>Official Lab Details, Supplementary Work &amp; Rubrics</h2>
          <div class="info-grid">
            <div class="info-box"><h4>CO / PO Mapping</h4><p><strong>${escHtml(p.co)}</strong><br>${escHtml(p.po)}</p></div>
            <div class="info-box"><h4>Tools &amp; Environment</h4><p>${escHtml(p.tools)}</p></div>
            <div class="info-box"><h4>Engagement Hours</h4><p>${escHtml(p.hours)}</p></div>
            <div class="info-box"><h4>Dataset / Test Data</h4><p>${escHtml(p.dataset)}</p></div>
            <div class="info-box"><h4>Applications</h4><p>${escHtml(p.applications)}</p></div>
            <div class="info-box"><h4>Learning Outcome</h4><p>${escHtml(p.learningOutcome)}</p></div>
          </div>
          <div class="info-grid" style="margin-top:12px;">
            <div class="info-box">
              <h4>Supplementary Problems</h4>
              <ul>${p.supplementary.map((s) => `<li>${escHtml(s)}</li>`).join("")}</ul>
            </div>
            <div class="info-box">
              <h4>Post-Laboratory Work</h4>
              <p>${escHtml(p.postLab)}</p>
            </div>
          </div>
          <div class="callout exam" style="margin-top:12px;">
            <div class="callout-title">Evaluation Rubrics (Practical / Viva)</div>
            <p>${escHtml(p.rubrics)}</p>
          </div>
        </div>
      `;
    }

    const relTopicsHtml = (p.relatedTopics || []).length
      ? `
      <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;">
        <span style="font-size:12.5px;font-weight:700;color:var(--text-muted);">Revise Theory:</span>
        ${p.relatedTopics
          .map((tid) => {
            const t = TOPIC_MAP[tid];
            return t ? `<button type="button" class="btn btn-sm" data-goto-topic="${tid}">U${t.unit.number}: ${escHtml(t.title.slice(0, 32))}${t.title.length > 32 ? "…" : ""}</button>` : "";
          })
          .join("")}
      </div>`
      : "";

    $("#view-practicals").innerHTML = `
      <div class="prac-ws">
        <div class="ws-topbar">
          <button type="button" class="btn btn-sm" id="back-to-prac-dash">← All Practicals</button>
          <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;">
            <label class="check-toggle ${done ? "checked" : ""}">
              <input type="checkbox" id="ws-done-checkbox" ${done ? "checked" : ""}>
              <span>${done ? "Completed" : "Mark Completed"}</span>
            </label>
            <button type="button" class="bm-toggle ${bm ? "active" : ""}" id="ws-bm-btn">${bm ? "★ Bookmarked" : "☆ Bookmark"}</button>
            <button type="button" class="btn btn-sm" ${prevP ? `data-nav-prac="${prevP.id}"` : "disabled"}>← Prev</button>
            <button type="button" class="btn btn-sm" ${nextP ? `data-nav-prac="${nextP.id}"` : "disabled"}>Next →</button>
          </div>
        </div>

        <div class="ws-title">
          <div style="display:flex;flex-wrap:wrap;align-items:center;gap:7px;">
            <span class="prac-num">Practical ${String(p.number).padStart(2, "0")}</span>
            <span class="badge">${escHtml(p.co)} • ${escHtml(p.po)}</span>
            <span class="badge">git tag: ${escHtml(p.gitTag)}</span>
            ${p.milestone ? `<span class="badge badge-amber">Checkpoint: ${escHtml(p.milestone)}</span>` : ""}
          </div>
          <h1>${escHtml(p.title)}</h1>
          <div class="ws-meta-strip">
            ${p.conceptTags.map((t) => `<span class="badge badge-blue">${escHtml(t)}</span>`).join("")}
          </div>
        </div>

        <div class="ws-tabs" role="tablist">
          <button type="button" class="ws-tab ${ui.activeWsTab === "partB" ? "active" : ""}" data-ws-tab="partB">Part B — MiniBank Project</button>
          <button type="button" class="ws-tab ${ui.activeWsTab === "partA" ? "active" : ""}" data-ws-tab="partA">Part A — Practice Programs (${p.partA.length})</button>
          <button type="button" class="ws-tab ${ui.activeWsTab === "details" ? "active" : ""}" data-ws-tab="details">Lab Details &amp; Rubrics</button>
        </div>

        ${tabBody}

        <div class="content-block">
          <h2 style="font-size:15.5px;"><span class="block-accent green"></span>Personal Lab Notes</h2>
          <textarea class="notes-textarea" id="prac-note-input" placeholder="Save teacher hints, test cases, submission remarks, or git reminders for Practical ${p.number}…">${escHtml(note)}</textarea>
          <div class="notes-meta"><span>Auto-saved locally to your browser</span><span id="prac-note-status">${note ? "Saved locally" : "Empty"}</span></div>
        </div>

        ${relTopicsHtml}

        <div class="topic-pager">
          ${prevP ? `<button type="button" class="btn" data-nav-prac="${prevP.id}">← P${String(prevP.number).padStart(2, "0")}: ${escHtml(prevP.shortLabel)}</button>` : "<span></span>"}
          ${nextP ? `<button type="button" class="btn btn-accent" data-nav-prac="${nextP.id}">P${String(nextP.number).padStart(2, "0")}: ${escHtml(nextP.shortLabel)} →</button>` : ""}
        </div>
      </div>
    `;

    // Events
    $("#back-to-prac-dash")?.addEventListener("click", () => navigate("#practicals"));
    $("#ws-done-checkbox")?.addEventListener("change", (e) => {
      Store.setPracDone(p.id, e.target.checked);
      toast(e.target.checked ? `Practical ${p.number} completed!` : "Marked pending");
      updateGlobalProgressUI();
      renderPracticalWorkspace(p);
    });
    $("#ws-bm-btn")?.addEventListener("click", () => {
      const now = Store.togglePracBookmark(p.id);
      toast(now ? "Bookmarked!" : "Removed bookmark");
      renderPracticalWorkspace(p);
    });
    $$("[data-nav-prac]", $("#view-practicals")).forEach((b) =>
      b.addEventListener("click", () => navigate(`#practicals/${b.dataset.navPrac}`))
    );
    $$("[data-goto-topic]", $("#view-practicals")).forEach((b) =>
      b.addEventListener("click", () => navigate(`#theory/${b.dataset.gotoTopic}`))
    );
    $$("[data-ws-tab]", $("#view-practicals")).forEach((b) =>
      b.addEventListener("click", () => {
        ui.activeWsTab = b.dataset.wsTab;
        renderPracticalWorkspace(p);
      })
    );
    $$("[data-file-idx]", $("#view-practicals")).forEach((b) =>
      b.addEventListener("click", () => {
        ui.activeFileIdx = Number(b.dataset.fileIdx);
        renderPracticalWorkspace(p);
      })
    );
    $("#copy-active-file-btn")?.addEventListener("click", (e) =>
      copyText(activeFile.code, e.currentTarget)
    );
    const wsCmdBtn = $("#view-practicals [data-copy-ws-cmd]");
    wsCmdBtn?.addEventListener("click", () => copyText(wsCmdBtn.dataset.copyWsCmd, wsCmdBtn, "Copy javac/java"));
    $("#copy-all-files-btn")?.addEventListener("click", (e) => {
      const joined = p.files.map((f) => `// ===== ${f.name} =====\n${f.code}`).join("\n\n");
      copyText(joined, e.currentTarget, "Copy All Files");
    });
    $$("[data-copy-parta]", $("#view-practicals")).forEach((b) =>
      b.addEventListener("click", () => copyText(p.partA[Number(b.dataset.copyParta)].code, b))
    );
    const updateVivaCount = () => {
      const badge = $("#viva-counter");
      if (badge) {
        const opened = $$("#viva-list details[open]").length;
        badge.textContent = `${opened}/${p.viva.length} revealed`;
        badge.className = `badge ${opened === p.viva.length ? "badge-green" : "badge-pink"}`;
      }
    };
    $$("#viva-list details").forEach((d) => d.addEventListener("toggle", updateVivaCount));
    $("#reveal-all-viva")?.addEventListener("click", () => {
      $$("#viva-list details").forEach((d) => (d.open = true));
      updateVivaCount();
    });
    $("#hide-all-viva")?.addEventListener("click", () => {
      $$("#viva-list details").forEach((d) => (d.open = false));
      updateVivaCount();
    });

    let pNoteTimer = null;
    $("#prac-note-input")?.addEventListener("input", (e) => {
      clearTimeout(pNoteTimer);
      $("#prac-note-status").textContent = "Saving…";
      pNoteTimer = setTimeout(() => {
        Store.setPracNote(p.id, e.target.value);
        $("#prac-note-status").textContent = e.target.value.trim() ? "Saved locally" : "Empty";
      }, 280);
    });
  }

  /* -------------------- INSTANT SEARCH -------------------- */
  function highlightMatch(text, query) {
    const safe = escHtml(text);
    if (!query) return safe;
    const escapedQ = query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    return safe.replace(new RegExp(`(${escapedQ})`, "ig"), "<mark>$1</mark>");
  }

  function openSearchModal() {
    $("#search-modal").hidden = false;
    const input = $("#global-search");
    input?.focus();
    input?.select();
  }
  function closeSearchModal() {
    $("#search-modal").hidden = true;
    const input = $("#global-search");
    if (input) input.value = "";
    $("#search-results").innerHTML = `<div class="search-empty">Type a keyword like <code>synchronized</code>, <code>P8</code>, <code>HashMap</code>, or <code>record</code>.</div>`;
  }

  function runSearch(rawQuery) {
    const q = rawQuery.trim().toLowerCase();
    const box = $("#search-results");
    if (!q) {
      box.innerHTML = `<div class="search-empty">Type a keyword like <code>synchronized</code>, <code>P8</code>, <code>HashMap</code>, or <code>record</code>.</div>`;
      ui.lastSearchItems = [];
      ui.searchActiveIdx = -1;
      return;
    }

    const topicHits = [];
    ALL_TOPICS.forEach((t) => {
      const hay = [
        t.title,
        `unit ${t.unit.number}`,
        t.unit.title,
        (t.tags || []).join(" "),
        stripTags((t.explanation || []).join(" ")),
        t.code?.source || "",
        (t.examBox?.questions || []).map((x) => x.q).join(" ")
      ].join(" ").toLowerCase();
      if (hay.includes(q)) {
        const snippet = t.title.toLowerCase().includes(q)
          ? `Unit ${t.unit.number} • ${t.unit.shortTitle}`
          : (t.code?.source || "").toLowerCase().includes(q)
          ? `Code match in ${t.code.filename}`
          : `Matched in Unit ${t.unit.number} notes / exam Qs`;
        topicHits.push({ kind: "theory", id: t.id, title: t.title, meta: snippet, badge: `U${t.unit.number}` });
      }
    });

    const pracHits = [];
    PRACTICALS.forEach((p) => {
      const pNumStr = `p${p.number} practical ${p.number} lab ${p.number} ${p.gitTag}`;
      const hay = [
        pNumStr, p.title, p.aim, p.co, p.milestone || "",
        p.conceptTags.join(" "),
        p.requirements.join(" "),
        p.partA.map((a) => a.title + " " + a.code).join(" "),
        p.files.map((f) => f.name + " " + f.code).join(" "),
        p.viva.map((v) => v.q).join(" ")
      ].join(" ").toLowerCase();
      if (hay.includes(q)) {
        pracHits.push({
          kind: "practical",
          id: p.id,
          title: `P${String(p.number).padStart(2, "0")}: ${p.title}`,
          meta: p.partA.map((x) => x.title.replace(/^\d+\.\s*/, "").split(" (")[0]).join(", "),
          badge: p.milestone || p.co
        });
      }
    });

    const items = [...pracHits.slice(0, 6), ...topicHits.slice(0, 8)];
    ui.lastSearchItems = items;
    ui.searchActiveIdx = -1;

    if (!items.length) {
      box.innerHTML = `<div class="search-empty">No matches for "<strong>${escHtml(rawQuery)}</strong>". Try <code>synchronized</code>, <code>P8</code>, <code>HashMap</code>, or <code>record</code>.</div>`;
    } else {
      let html = "";
      const pSlice = pracHits.slice(0, 6);
      const tSlice = topicHits.slice(0, 8);
      let cursor = 0;
      if (pSlice.length) {
        html += `<div class="search-group-label">Practicals (${pracHits.length})</div>`;
        pSlice.forEach((it) => {
          html += `<button type="button" class="search-item" role="option" data-sidx="${cursor++}">
            <div class="search-item-top"><span class="search-item-title">${highlightMatch(it.title, rawQuery.trim())}</span><span class="badge badge-amber">${escHtml(it.badge)}</span></div>
            <div class="search-item-meta">${escHtml(it.meta)}</div>
          </button>`;
        });
      }
      if (tSlice.length) {
        html += `<div class="search-group-label">Theory Topics (${topicHits.length})</div>`;
        tSlice.forEach((it) => {
          html += `<button type="button" class="search-item" role="option" data-sidx="${cursor++}">
            <div class="search-item-top"><span class="search-item-title">${highlightMatch(it.title, rawQuery.trim())}</span><span class="badge badge-blue">${escHtml(it.badge)}</span></div>
            <div class="search-item-meta">${escHtml(it.meta)}</div>
          </button>`;
        });
      }
      box.innerHTML = html;
      $$("[data-sidx]", box).forEach((el) =>
        el.addEventListener("click", () => selectSearchItem(Number(el.dataset.sidx)))
      );
    }

    ui.searchActiveIdx = -1;
  }

  function selectSearchItem(idx) {
    const it = ui.lastSearchItems[idx];
    if (!it) return;
    closeSearchModal();
    if (it.kind === "theory") navigate(`#theory/${it.id}`);
    else navigate(`#practicals/${it.id}`);
  }

  /* -------------------- PROGRESS POPOVER -------------------- */
  function renderProgressPopover() {
    const m = getMetrics();
    const quizAcc = m.answeredQuizQ ? Math.round((m.correctQuizQ / m.answeredQuizQ) * 100) : 0;
    const unitBars = UNITS.map((u) => {
      const done = u.topics.filter((t) => Store.isStudied(t.id)).length;
      const pct = Math.round((done / u.topics.length) * 100);
      return `
        <div class="pop-unit-item">
          <div class="pop-unit-item-head"><span>U${u.number}: ${escHtml(u.shortTitle)}</span><strong>${done}/${u.topics.length}</strong></div>
          <div class="progress-bar"><div class="progress-bar-fill ${pct === 100 ? "green" : ""}" style="width:${pct}%"></div></div>
        </div>`;
    }).join("");

    $("#progress-popover-body").innerHTML = `
      <div class="pop-stat-row">
        <div class="pop-stat"><span>Theory Studied</span><strong>${m.theoryPct}%</strong><span style="font-size:11px;">${m.studiedCount}/${m.totalTopics} topics</span></div>
        <div class="pop-stat"><span>Practicals Done</span><strong>${m.pracPct}%</strong><span style="font-size:11px;">${m.donePracs}/${m.totalPracs} labs</span></div>
        <div class="pop-stat"><span>Quiz Accuracy</span><strong>${m.answeredQuizQ ? quizAcc + "%" : "—"}</strong><span style="font-size:11px;">${m.correctQuizQ}/${m.answeredQuizQ} answered</span></div>
        <div class="pop-stat"><span>Bookmarks</span><strong>${m.bookmarkedTopics.length + m.bookmarkedPracs.length}</strong><span style="font-size:11px;">${m.bookmarkedTopics.length}T • ${m.bookmarkedPracs.length}P</span></div>
      </div>
      <div class="pop-unit-list">${unitBars}</div>
      <div class="pop-actions">
        <button type="button" class="btn btn-sm" id="export-progress-btn">Export Backup</button>
        <button type="button" class="btn btn-sm" id="import-progress-btn">Import</button>
        <input type="file" id="import-progress-file" accept=".json" hidden>
        <button type="button" class="btn btn-sm btn-danger-outline" id="reset-progress-btn" style="margin-left:auto;">Reset</button>
      </div>
    `;

    $("#export-progress-btn")?.addEventListener("click", () => {
      const blob = new Blob([Store.exportJSON()], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "ceue203-oop-progress.json";
      a.click();
      URL.revokeObjectURL(url);
      toast("Progress backup downloaded");
    });
    $("#import-progress-btn")?.addEventListener("click", () => $("#import-progress-file")?.click());
    $("#import-progress-file")?.addEventListener("change", (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          Store.importJSON(String(reader.result));
          toast("Progress restored!");
          applyTheme(Store.getTheme());
          renderActiveView();
          renderProgressPopover();
        } catch (_) {
          toast("Invalid backup JSON file");
        }
      };
      reader.readAsText(file);
    });
    $("#reset-progress-btn")?.addEventListener("click", () => {
      if (confirm("Reset all studied topics, completed practicals, bookmarks, quizzes, and notes?")) {
        Store.resetAll();
        toast("All progress cleared");
        renderActiveView();
        renderProgressPopover();
      }
    });
  }

  /* -------------------- CHEATSHEET MODAL -------------------- */
  function openCheatsheet() {
    renderCheatsheet();
    $("#cheatsheet-modal").hidden = false;
    $("#cheatsheet-close").focus();
  }
  function closeCheatsheet() {
    $("#cheatsheet-modal").hidden = true;
  }
  function renderCheatsheet() {
    const tab = CHEATSHEET.find((t) => t.id === ui.activeSheetTab) || CHEATSHEET[0];
    $("#cheatsheet-tabs").innerHTML = CHEATSHEET.map(
      (t) => `<button type="button" class="modal-tab ${t.id === tab.id ? "active" : ""}" role="tab" aria-selected="${t.id === tab.id}" data-sheet-tab="${t.id}">${escHtml(t.label)}</button>`
    ).join("");
    $$("[data-sheet-tab]", $("#cheatsheet-tabs")).forEach((b) =>
      b.addEventListener("click", () => {
        ui.activeSheetTab = b.dataset.sheetTab;
        renderCheatsheet();
      })
    );

    let html = `<p class="prose">${tab.intro}</p>`;
    if (tab.pillars) {
      html += `<div class="pillar-grid">${tab.pillars
        .map(
          (pl) => `<div class="pillar-card"><h4>${escHtml(pl.title)}</h4><p>${escHtml(pl.desc)}</p><small>${escHtml(pl.syntax)}</small></div>`
        )
        .join("")}</div>`;
    }
    if (tab.tables) html += tab.tables.map(renderTable).join("");
    if (tab.extraTables) html += tab.extraTables.map(renderTable).join("");
    if (tab.notes) {
      html += `<div class="callout exam"><div class="callout-title">Key Exam Rules</div><ul class="prose-list" style="margin-top:4px;">${tab.notes.map((n) => `<li>${n}</li>`).join("")}</ul></div>`;
    }
    if (tab.id === "access") {
      html += `<div id="sheet-access-lab"></div>`;
    }
    $("#cheatsheet-body").innerHTML = html;
    if (tab.id === "access") {
      V.mountAccessLab($("#sheet-access-lab"));
    }
  }

  /* -------------------- MOBILE SIDEBAR & NAV DRAWER -------------------- */
  function openMobileSidebar() {
    closeMobileNav();
    $("#theory-sidebar")?.classList.add("mobile-open");
    $("#sidebar-backdrop").hidden = false;
    $("#sidebar-mobile-btn")?.setAttribute("aria-expanded", "true");
    document.body.classList.add("sidebar-open");
  }
  function closeMobileSidebar() {
    $("#theory-sidebar")?.classList.remove("mobile-open");
    $("#sidebar-backdrop").hidden = true;
    $("#sidebar-mobile-btn")?.setAttribute("aria-expanded", "false");
    document.body.classList.remove("sidebar-open");
  }
  function openMobileNav() {
    closeMobileSidebar();
    const drawer = $("#mobile-nav-drawer");
    const bd = $("#mobile-nav-backdrop");
    if (drawer) drawer.hidden = false;
    if (bd) bd.hidden = false;
    $("#mobile-nav-btn")?.setAttribute("aria-expanded", "true");
    document.body.classList.add("mobile-nav-open");
  }
  function closeMobileNav() {
    const drawer = $("#mobile-nav-drawer");
    const bd = $("#mobile-nav-backdrop");
    if (drawer) drawer.hidden = true;
    if (bd) bd.hidden = true;
    $("#mobile-nav-btn")?.setAttribute("aria-expanded", "false");
    document.body.classList.remove("mobile-nav-open");
  }

  /* -------------------- INIT & GLOBAL EVENTS -------------------- */
  function init() {
    applyTheme(document.documentElement.getAttribute("data-theme") || Store.getTheme() || "dark");

    // Theme toggle button
    $("#theme-toggle")?.addEventListener("click", () => {
      const next = document.documentElement.getAttribute("data-theme") === "light" ? "dark" : "light";
      applyTheme(next);
      toast(next === "light" ? "Light theme enabled" : "Dark theme enabled");
    });

    // Brand & Nav
    $("#brand-link")?.addEventListener("click", (e) => {
      e.preventDefault();
      navigate("#home");
    });
    $$(".nav-tab").forEach((btn) => {
      if (btn.dataset.route) {
        btn.addEventListener("click", () => navigate(`#${btn.dataset.route}`));
      }
    });
    $("#nav-reviews-btn")?.addEventListener("click", () => {
      if (ui.route !== "home") navigate("#home");
      setTimeout(() => $("#reviews")?.scrollIntoView({ behavior: "smooth" }), 60);
    });

    // Cheatsheet modal
    $("#nav-cheatsheet-btn")?.addEventListener("click", openCheatsheet);
    $("#cheatsheet-close")?.addEventListener("click", closeCheatsheet);
    $("#cheatsheet-modal")?.addEventListener("click", (e) => {
      if (e.target.id === "cheatsheet-modal") closeCheatsheet();
    });

    // Search command modal
    $("#open-search-btn")?.addEventListener("click", openSearchModal);
    $("#search-close-btn")?.addEventListener("click", closeSearchModal);
    $("#search-modal")?.addEventListener("click", (e) => {
      if (e.target.id === "search-modal") closeSearchModal();
    });

    // Progress popover
    $("#progress-btn")?.addEventListener("click", (e) => {
      e.stopPropagation();
      const pop = $("#progress-popover");
      const open = pop.hidden;
      pop.hidden = !open;
      $("#progress-btn").setAttribute("aria-expanded", String(open));
      if (open) renderProgressPopover();
    });
    $("#progress-close")?.addEventListener("click", () => {
      $("#progress-popover").hidden = true;
      $("#progress-btn").setAttribute("aria-expanded", "false");
    });

    // Mobile sidebar
    $("#sidebar-mobile-btn")?.addEventListener("click", openMobileSidebar);
    $("#sidebar-backdrop")?.addEventListener("click", closeMobileSidebar);

    // Search events
    const searchInput = $("#global-search");
    searchInput?.addEventListener("input", (e) => runSearch(e.target.value));
    searchInput?.addEventListener("keydown", (e) => {
      const items = $$("#search-results .search-item");
      if (e.key === "ArrowDown" && items.length) {
        e.preventDefault();
        ui.searchActiveIdx = (ui.searchActiveIdx + 1) % items.length;
        items.forEach((el, i) => el.classList.toggle("active", i === ui.searchActiveIdx));
        items[ui.searchActiveIdx].scrollIntoView({ block: "nearest" });
      } else if (e.key === "ArrowUp" && items.length) {
        e.preventDefault();
        ui.searchActiveIdx = (ui.searchActiveIdx - 1 + items.length) % items.length;
        items.forEach((el, i) => el.classList.toggle("active", i === ui.searchActiveIdx));
        items[ui.searchActiveIdx].scrollIntoView({ block: "nearest" });
      } else if (e.key === "Enter" && items.length) {
        e.preventDefault();
        selectSearchItem(ui.searchActiveIdx >= 0 ? ui.searchActiveIdx : 0);
      } else if (e.key === "Escape") {
        closeSearchModal();
      }
    });

    document.addEventListener("click", (e) => {
      if (!e.target.closest("#progress-popover") && !e.target.closest("#progress-btn")) {
        $("#progress-popover").hidden = true;
        $("#progress-btn")?.setAttribute("aria-expanded", "false");
      }
    });

    // Mobile nav drawer toggle
    $("#mobile-nav-btn")?.addEventListener("click", () => {
      if ($("#mobile-nav-drawer").hidden) openMobileNav();
      else closeMobileNav();
    });
    $("#mobile-nav-backdrop")?.addEventListener("click", closeMobileNav);
    $("#mob-reviews-btn")?.addEventListener("click", () => {
      closeMobileNav();
      if (ui.route !== "home") navigate("#home");
      setTimeout(() => $("#reviews")?.scrollIntoView({ behavior: "smooth" }), 60);
    });
    $("#mob-cheatsheet-btn")?.addEventListener("click", () => {
      closeMobileNav();
      openCheatsheet();
    });

    // Keyboard shortcuts: Ctrl/Cmd+K or '/' opens search; Escape closes overlays
    document.addEventListener("keydown", (e) => {
      const tag = document.activeElement?.tagName;
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        openSearchModal();
      } else if (e.key === "/" && tag !== "INPUT" && tag !== "TEXTAREA" && tag !== "SELECT") {
        e.preventDefault();
        openSearchModal();
      } else if (e.key === "Escape") {
        closeSearchModal();
        closeCheatsheet();
        closeMobileSidebar();
        closeMobileNav();
        $("#progress-popover").hidden = true;
      }
    });

    // Footer copy email + top-right author pill smooth scroll
    $("#copy-email-btn")?.addEventListener("click", (e) =>
      copyText(META.email, e.currentTarget, "Copy email")
    );
    $("#topbar-author-pill")?.addEventListener("click", (e) => {
      e.preventDefault();
      $("#site-footer")?.scrollIntoView({ behavior: "smooth" });
    });

    // Passive rAF-throttled scroll parallax + word reveal
    window.addEventListener("scroll", onScrollRaf, { passive: true });
    window.addEventListener("resize", () => {
      if (window.innerWidth > 900) closeMobileNav();
      onScrollRaf();
    }, { passive: true });

    // Browser back/forward
    window.addEventListener("popstate", () => navigate(window.location.hash || "#home", false));

    // Initial route
    navigate(window.location.hash || "#home", false);
  }

  document.addEventListener("DOMContentLoaded", init);
})();
