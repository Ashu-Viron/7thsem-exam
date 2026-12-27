/* ============================================================
   MAKAUT Cloud Computing (PEC-IT701C) — Shared Interactive Engine
   Works 100% offline via file:// (localStorage persistence)
   ============================================================ */

(function () {
  const STORAGE_KEYS = {
    theme: 'cc_theme',
    progress: 'cc_progress_v1',
    bookmarks: 'cc_bookmarks_v1'
  };

  const NAV_ITEMS = [
    { section: 'Overview' },
    { href: 'index.html', label: 'Dashboard', icon: '🏠' },
    { href: 'syllabus.html', label: 'Official Syllabus', icon: '📋' },
    { section: 'Course Units (36 Hrs)' },
    { href: 'unit-1.html', label: 'Unit 1: Cloud Basics', icon: '☁️', badge: '9h' },
    { href: 'unit-2.html', label: 'Unit 2: Platforms & Virt.', icon: '🖥️', badge: '12h' },
    { href: 'unit-3.html', label: 'Unit 3: Infrastructure', icon: '🔐', badge: '7h' },
    { href: 'unit-4.html', label: 'Unit 4: SOA & Apps', icon: '🔗', badge: '8h' },
    { section: 'Exam Preparation' },
    { href: 'pyq.html', label: 'Solved PYQs (2014–26)', icon: '📝', badge: '9 yrs' },
    { href: 'comparison.html', label: 'Comparison Tables', icon: '⚖️' },
    { href: 'revision.html', label: 'Last-Minute Revision', icon: '⚡' },
    { href: 'glossary.html', label: 'Glossary & Formulas', icon: '📖' },
    { href: 'references.html', label: 'Sources & Bibliography', icon: '📚' }
  ];

  // ---------- Storage Helpers ----------
  function getJSON(key, fallback) {
    try { return JSON.parse(localStorage.getItem(key)) || fallback; }
    catch { return fallback; }
  }
  function setJSON(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch {}
  }

  // ---------- Theme ----------
  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(STORAGE_KEYS.theme, theme);
    const btn = document.getElementById('themeToggleBtn');
    if (btn) btn.textContent = theme === 'dark' ? '☀️ Light' : '🌙 Dark';
  }
  function initTheme() {
    const saved = localStorage.getItem(STORAGE_KEYS.theme) || 'light';
    applyTheme(saved);
  }

  // ---------- Sidebar & Topbar Injection ----------
  function initChrome() {
    const currentFile = location.pathname.split('/').pop() || 'index.html';
    const pageTitle = document.body.dataset.pageTitle || document.title;

    const sidebar = document.getElementById('sidebar');
    if (sidebar) {
      let navHTML = `
        <div class="sidebar-brand">
          <span class="course-tag">MAKAUT • PEC-IT701C</span>
          <h1>Cloud Computing</h1>
          <p>B.Tech IT • 7th Semester • 70 Marks</p>
        </div>
        <nav class="sidebar-nav">`;
      for (const item of NAV_ITEMS) {
        if (item.section) {
          navHTML += `<div class="nav-section-title">${item.section}</div>`;
        } else {
          const active = currentFile === item.href ? 'active' : '';
          const badge = item.badge ? `<span class="nav-badge">${item.badge}</span>` : '';
          navHTML += `<a class="nav-link ${active}" href="${item.href}"><span>${item.icon}</span><span>${item.label}</span>${badge}</a>`;
        }
      }
      navHTML += `</nav>
        <div class="sidebar-footer">
          <div style="display:flex;justify-content:space-between;">
            <span>Study Progress</span>
            <strong id="sidebarProgressPct">0%</strong>
          </div>
          <div class="mini-progress-track"><div class="mini-progress-fill" id="sidebarProgressFill"></div></div>
        </div>`;
      sidebar.innerHTML = navHTML;
    }

    const topbar = document.getElementById('topbar');
    if (topbar) {
      topbar.innerHTML = `
        <button class="menu-toggle" id="menuToggleBtn" aria-label="Toggle menu">☰</button>
        <div class="breadcrumb">
          <a href="index.html">PEC-IT701C</a> <span>/</span> <strong>${pageTitle}</strong>
        </div>
        <div class="topbar-actions">
          <div class="search-box-wrap">
            <span class="search-icon">🔍</span>
            <input type="search" id="globalSearchInput" class="search-input" placeholder="Search topics, PYQs, terms..." autocomplete="off">
            <div class="search-results-dropdown" id="globalSearchResults"></div>
          </div>
          <button class="btn btn-sm" id="printPageBtn" title="Print / Save as PDF">🖨️ Print</button>
          <button class="btn btn-sm" id="themeToggleBtn">🌙 Dark</button>
        </div>`;

      document.getElementById('menuToggleBtn').addEventListener('click', () => {
        document.getElementById('sidebar').classList.toggle('open');
      });
      document.getElementById('themeToggleBtn').addEventListener('click', () => {
        const cur = document.documentElement.getAttribute('data-theme') || 'light';
        applyTheme(cur === 'dark' ? 'light' : 'dark');
      });
      document.getElementById('printPageBtn').addEventListener('click', () => window.print());
      initSearch();
    }
    initTheme();
  }

  // ---------- Global Search ----------
  function initSearch() {
    const input = document.getElementById('globalSearchInput');
    const dropdown = document.getElementById('globalSearchResults');
    if (!input || !dropdown) return;

    input.addEventListener('input', () => {
      const q = input.value.trim().toLowerCase();
      if (q.length < 2) { dropdown.classList.remove('open'); return; }
      const idx = window.CC_SEARCH_INDEX || [];
      const matches = idx.filter(item =>
        item.title.toLowerCase().includes(q) ||
        (item.keywords && item.keywords.toLowerCase().includes(q)) ||
        (item.snippet && item.snippet.toLowerCase().includes(q))
      ).slice(0, 12);

      if (!matches.length) {
        dropdown.innerHTML = `<div class="search-result-item"><div class="sr-title">No matches for "${q}"</div><div class="sr-meta">Try keywords like NIST, Hypervisor, OVF, Azure, SOA, Cloud Bursting, EC2</div></div>`;
      } else {
        dropdown.innerHTML = matches.map(m => `
          <a class="search-result-item" href="${m.url}">
            <div class="sr-title">${m.title}</div>
            <div class="sr-meta">${m.category} — ${m.snippet || ''}</div>
          </a>`).join('');
      }
      dropdown.classList.add('open');
    });

    document.addEventListener('click', (e) => {
      if (!e.target.closest('.search-box-wrap')) dropdown.classList.remove('open');
    });
  }

  // ---------- Topic Completion & Bookmarks ----------
  function updateProgressUI() {
    const prog = getJSON(STORAGE_KEYS.progress, {});
    const totalTopics = 36; // 12 (U1) + 10 (U2) + 6 (U3) + 8 (U4) tracked checkboxes across site
    const doneCount = Object.values(prog).filter(Boolean).length;
    const pct = Math.min(100, Math.round((doneCount / totalTopics) * 100));

    const pctEl = document.getElementById('sidebarProgressPct');
    const fillEl = document.getElementById('sidebarProgressFill');
    if (pctEl) pctEl.textContent = pct + '%';
    if (fillEl) fillEl.style.width = pct + '%';

    // Update dashboard counters if present
    const dashPct = document.getElementById('dashProgressPct');
    const dashDone = document.getElementById('dashDoneCount');
    if (dashPct) dashPct.textContent = pct + '%';
    if (dashDone) dashDone.textContent = `${doneCount} / ${totalTopics}`;

    // Update per-unit progress bars on dashboard
    [1, 2, 3, 4].forEach(u => {
      const bar = document.getElementById(`unit${u}ProgressBar`);
      const lbl = document.getElementById(`unit${u}ProgressLbl`);
      if (!bar || !lbl) return;
      const totals = { 1: 12, 2: 10, 3: 6, 4: 8 };
      const uDone = Object.keys(prog).filter(k => k.startsWith(`u${u}-`) && prog[k]).length;
      const uPct = Math.min(100, Math.round((uDone / totals[u]) * 100));
      bar.style.width = uPct + '%';
      lbl.textContent = `${uDone}/${totals[u]} topics (${uPct}%)`;
    });
  }

  function initTrackersAndBookmarks() {
    const prog = getJSON(STORAGE_KEYS.progress, {});
    const bms = getJSON(STORAGE_KEYS.bookmarks, []);

    document.querySelectorAll('input[data-topic-id]').forEach(cb => {
      const id = cb.dataset.topicId;
      cb.checked = !!prog[id];
      cb.addEventListener('change', () => {
        const p = getJSON(STORAGE_KEYS.progress, {});
        p[id] = cb.checked;
        setJSON(STORAGE_KEYS.progress, p);
        updateProgressUI();
      });
    });

    document.querySelectorAll('button[data-bookmark-id]').forEach(btn => {
      const id = btn.dataset.bookmarkId;
      const title = btn.dataset.bookmarkTitle || id;
      const url = btn.dataset.bookmarkUrl || (location.pathname.split('/').pop() + '#' + id);
      const isSaved = bms.some(b => b.id === id);
      if (isSaved) { btn.classList.add('saved'); btn.textContent = '★ Saved'; }

      btn.addEventListener('click', () => {
        let cur = getJSON(STORAGE_KEYS.bookmarks, []);
        if (cur.some(b => b.id === id)) {
          cur = cur.filter(b => b.id !== id);
          btn.classList.remove('saved');
          btn.textContent = '☆ Bookmark';
        } else {
          cur.push({ id, title, url });
          btn.classList.add('saved');
          btn.textContent = '★ Saved';
        }
        setJSON(STORAGE_KEYS.bookmarks, cur);
      });
    });

    // Render bookmarks list on Dashboard if present
    const bmContainer = document.getElementById('dashboardBookmarks');
    if (bmContainer) {
      if (!bms.length) {
        bmContainer.innerHTML = '<p style="color:var(--text-light);font-size:0.88rem;margin:0;">No bookmarks yet. Click "☆ Bookmark" on any topic to save it here for quick revision.</p>';
      } else {
        bmContainer.innerHTML = '<ul style="margin:0;padding-left:18px;">' +
          bms.map(b => `<li><a href="${b.url}">${b.title}</a></li>`).join('') + '</ul>';
      }
    }

    updateProgressUI();
  }

  // ---------- Flashcards Engine ----------
  window.initFlashcards = function (containerId, cards) {
    const el = document.getElementById(containerId);
    if (!el || !cards || !cards.length) return;
    let idx = 0, flipped = false;

    function render() {
      const c = cards[idx];
      el.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <strong>📇 Interactive Revision Flashcards</strong>
          <span class="pill">Card ${idx + 1} / ${cards.length}</span>
        </div>
        <div class="flashcard-stage" id="${containerId}-stage" title="Click to flip">
          <div class="fc-side">${flipped ? 'Answer / Explanation' : 'Question / Term (Click to Flip)'}</div>
          <div class="fc-text">${flipped ? c.a : c.q}</div>
        </div>
        <div class="flashcard-controls">
          <button class="btn btn-sm" id="${containerId}-prev">← Previous</button>
          <button class="btn btn-primary btn-sm" id="${containerId}-flip">Flip Card</button>
          <button class="btn btn-sm" id="${containerId}-next">Next →</button>
        </div>`;
      document.getElementById(`${containerId}-stage`).onclick = () => { flipped = !flipped; render(); };
      document.getElementById(`${containerId}-flip`).onclick = () => { flipped = !flipped; render(); };
      document.getElementById(`${containerId}-prev`).onclick = () => { idx = (idx - 1 + cards.length) % cards.length; flipped = false; render(); };
      document.getElementById(`${containerId}-next`).onclick = () => { idx = (idx + 1) % cards.length; flipped = false; render(); };
    }
    render();
  };

  // ---------- Unit Quiz Engine ----------
  window.initQuiz = function (containerId, questions) {
    const el = document.getElementById(containerId);
    if (!el || !questions || !questions.length) return;

    let html = `<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
      <strong>🧪 Unit Self-Assessment Quiz</strong>
      <span class="pill pill-blue" id="${containerId}-score">Score: —</span>
    </div>`;

    questions.forEach((q, qi) => {
      html += `<div class="quiz-q" data-qi="${qi}">
        <p>${qi + 1}. ${q.q}</p>
        <div class="quiz-options">
          ${q.opts.map((opt, oi) => `
            <label class="quiz-opt" data-oi="${oi}">
              <input type="radio" name="${containerId}-q${qi}" value="${oi}">
              <span>${opt}</span>
            </label>`).join('')}
        </div>
        <div class="quiz-feedback" id="${containerId}-fb-${qi}"></div>
      </div>`;
    });

    html += `<div style="margin-top:14px;display:flex;gap:10px;">
      <button class="btn btn-primary btn-sm" id="${containerId}-check">Check Answers</button>
      <button class="btn btn-sm" id="${containerId}-reset">Reset Quiz</button>
    </div>`;
    el.innerHTML = html;

    document.getElementById(`${containerId}-check`).onclick = () => {
      let score = 0;
      questions.forEach((q, qi) => {
        const chosen = el.querySelector(`input[name="${containerId}-q${qi}"]:checked`);
        const fb = document.getElementById(`${containerId}-fb-${qi}`);
        const optLabels = el.querySelectorAll(`.quiz-q[data-qi="${qi}"] .quiz-opt`);
        optLabels.forEach(l => l.classList.remove('correct', 'wrong'));
        optLabels[q.ans].classList.add('correct');
        if (chosen && Number(chosen.value) === q.ans) {
          score++;
          fb.innerHTML = `<strong style="color:var(--success);">✓ Correct!</strong> ${q.exp}`;
        } else {
          if (chosen) optLabels[Number(chosen.value)].classList.add('wrong');
          fb.innerHTML = `<strong style="color:var(--danger);">✗ Incorrect.</strong> ${q.exp}`;
        }
        fb.style.display = 'block';
      });
      document.getElementById(`${containerId}-score`).textContent = `Score: ${score} / ${questions.length}`;
    };

    document.getElementById(`${containerId}-reset`).onclick = () => window.initQuiz(containerId, questions);
  };

  document.addEventListener('DOMContentLoaded', () => {
    initChrome();
    initTrackersAndBookmarks();
  });
})();
