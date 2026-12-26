/**
 * ui-v2.js — Non-destructive Market Pulse Pro (v2) UI toggle & shell renderer.
 * Zero changes required to existing Classic Morning Ledger JS/DOM logic.
 *
 * Usage in index.html:
 *   1. Wrap existing UI inside <div id="ui-classic" data-ui-view="classic">...</div>
 *   2. Add <div id="ui-v2" data-ui-view="v2" hidden></div>
 *   3. Load ui-v2.css and ui-v2.js (set window.API_BASE if needed).
 */
(function () {
  const UI_STORAGE_KEY = "morning_ledger_ui_version";
  const DEFAULT_API_BASE = (window.API_BASE || window.BACKEND_URL || "https://morning-ledger-api.onrender.com").replace(/\/+$/, "");

  const state = {
    version: "classic",
    activeTab: "stocks",
    insightsOpen: window.innerWidth >= 1024,
    symbol: "MTARTECH",
    company: "MTAR Technologies",
    quote: null,
    fundamentals: null,
    news: [],
    briefing: null,
    overlap: null,
    globalCues: null,
  };

  function getPreferredUiVersion() {
    const param = new URLSearchParams(window.location.search).get("ui");
    if (param === "v2" || param === "classic") return param;
    const saved = localStorage.getItem(UI_STORAGE_KEY);
    return saved === "v2" ? "v2" : "classic";
  }

  function fmtPct(v) {
    if (v === null || v === undefined || Number.isNaN(Number(v))) return "—";
    const num = Number(v);
    const pct = Math.abs(num) <= 2 ? num * 100 : num;
    return `${pct.toFixed(2)}%`;
  }

  function fmtNum(v, suffix = "") {
    if (v === null || v === undefined || Number.isNaN(Number(v))) return "—";
    return `${Number(v).toFixed(2)}${suffix}`;
  }

  function classify(val, goodCheck, badCheck) {
    if (val === null || val === undefined || Number.isNaN(Number(val))) return "mp-neutral";
    if (goodCheck(Number(val))) return "mp-strong";
    if (badCheck(Number(val))) return "mp-weak";
    return "mp-neutral";
  }

  function ensureToggleButton() {
    let btn = document.getElementById("ui-version-toggle");
    if (!btn) {
      btn = document.createElement("button");
      btn.id = "ui-version-toggle";
      btn.type = "button";
      btn.className = "ui-version-toggle-btn";
      btn.innerHTML = `<span class="dot"></span><span class="txt">Pulse Pro</span>`;
      document.body.appendChild(btn);
    }
    btn.onclick = () => {
      const next = state.version === "v2" ? "classic" : "v2";
      applyUiVersion(next, { persist: true });
    };
    return btn;
  }

  function ensureV2Container() {
    let el = document.getElementById("ui-v2");
    if (!el) {
      el = document.createElement("div");
      el.id = "ui-v2";
      el.setAttribute("data-ui-view", "v2");
      el.hidden = true;
      document.body.appendChild(el);
    }
    return el;
  }

  function ensureClassicWrapper() {
    return document.getElementById("ui-classic");
  }

  function applyUiVersion(version, { persist = true } = {}) {
    state.version = version === "v2" ? "v2" : "classic";
    const isV2 = state.version === "v2";
    const classicEl = ensureClassicWrapper();
    const v2El = ensureV2Container();
    const btn = ensureToggleButton();

    if (classicEl) classicEl.hidden = isV2;
    v2El.hidden = !isV2;

    btn.setAttribute("aria-pressed", String(isV2));
    const txt = btn.querySelector(".txt");
    if (txt) txt.textContent = isV2 ? "Classic UI" : "Pulse Pro";

    if (persist) localStorage.setItem(UI_STORAGE_KEY, state.version);
    if (isV2) {
      renderShell();
      if (!state.fundamentals && !state.quote) {
        loadStock(state.symbol, state.company);
      }
      if (!state.globalCues) loadGlobalCues();
    }
    window.dispatchEvent(new CustomEvent("ui-version-changed", { detail: { version: state.version } }));
  }

  async function apiGet(path) {
    const res = await fetch(`${DEFAULT_API_BASE}${path}`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return res.json();
  }

  async function loadGlobalCues() {
    try {
      const data = await apiGet("/api/market/global-cues");
      state.globalCues = data.cues || null;
      if (state.version === "v2") renderShell();
    } catch (_) { /* keep UI responsive */ }
  }

  async function loadStock(symbol, company) {
    const sym = String(symbol || "").trim().toUpperCase();
    if (!sym) return;
    state.symbol = sym;
    state.company = company || sym;
    state.briefing = null;
    renderShell();

    const [qRes, fRes, nRes] = await Promise.allSettled([
      apiGet(`/api/quotes?symbols=${encodeURIComponent(sym)}`),
      apiGet(`/api/fundamentals?symbol=${encodeURIComponent(sym)}`),
      apiGet(`/api/news?company=${encodeURIComponent(state.company)}`),
    ]);

    if (qRes.status === "fulfilled" && qRes.value.quotes) {
      state.quote = qRes.value.quotes[sym] || null;
    }
    if (fRes.status === "fulfilled") {
      state.fundamentals = fRes.value.fundamentals || null;
    }
    if (nRes.status === "fulfilled") {
      state.news = nRes.value.articles || [];
    }
    renderShell();
  }

  async function generateBriefing() {
    const body = {
      symbol: state.symbol,
      company: state.company,
      tier: "Core",
      fundamentals: state.fundamentals || {},
      news: state.news || [],
    };
    const btn = document.getElementById("mp-gen-ai-btn");
    if (btn) btn.textContent = "Generating...";
    try {
      const res = await fetch(`${DEFAULT_API_BASE}/api/ai/briefing`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = await res.json();
      state.briefing = data.briefing || null;
    } catch (err) {
      state.briefing = {
        news_materiality: "LOW",
        business_summary: "Could not reach /api/ai/briefing.",
        what_changed: String(err),
        key_watchpoint: "Check backend status on Render.",
      };
    }
    renderShell();
  }

  function gaugeCard(label, rawPct, displayText, color) {
    const pct = Math.max(0, Math.min(100, Number(rawPct) || 0));
    return `
      <div class="mp-gauge-card">
        <div class="mp-ring" style="--ring-pct:${pct};--ring-color:${color};width:56px;height:56px;">
          <div class="mp-ring-inner" style="width:44px;height:44px;">
            <strong style="font-size:12px;">${displayText}</strong>
          </div>
        </div>
        <div class="mp-gauge-label">${label}</div>
      </div>
    `;
  }

  function renderMainContent() {
    const f = state.fundamentals || {};
    const q = state.quote || {};
    const chg = q.change_pct;
    const chgCls = chg > 0 ? "mp-strong" : chg < 0 ? "mp-weak" : "mp-neutral";
    const headline = state.news[0]?.title || "No recent headlines loaded for this symbol.";

    // Derived GARP / Quality quick score (0-100) for ring display
    let score = 50;
    if (f.roce !== undefined && f.roce !== null) score += f.roce >= 0.18 ? 15 : f.roce >= 0.12 ? 5 : -10;
    if (f.peg_ratio !== undefined && f.peg_ratio !== null) score += f.peg_ratio <= 1.2 ? 15 : f.peg_ratio <= 2 ? 5 : -10;
    if (f.debt_ratio !== undefined && f.debt_ratio !== null) score += f.debt_ratio <= 0.3 ? 10 : f.debt_ratio >= 1 ? -10 : 0;
    if (f.cfo_to_ebitda !== undefined && f.cfo_to_ebitda !== null) score += f.cfo_to_ebitda >= 0.7 ? 10 : f.cfo_to_ebitda < 0.4 ? -10 : 0;
    score = Math.max(0, Math.min(100, Math.round(score)));
    const scoreColor = score >= 70 ? "#10b981" : score >= 45 ? "#f59e0b" : "#ef4444";

    if (state.activeTab === "brief") {
      const c = state.globalCues || {};
      return `
        <div class="mp-card">
          <h3 class="mp-card-title">Global Cues &amp; Market Regime</h3>
          <div style="font-size:13px;line-height:1.6;">
            <p><strong>India Impact:</strong> ${c.indian_impact || "Loading /api/market/global-cues..."}</p>
            <p><strong>USA:</strong> ${c.usa_market || "—"}</p>
            <p><strong>Japan:</strong> ${c.japan_market || "—"}</p>
            <p><strong>China:</strong> ${c.china_market || "—"}</p>
            <p><strong>Korea:</strong> ${c.korea_market || "—"}</p>
          </div>
        </div>
      `;
    }

    if (state.activeTab === "overlap") {
      return `
        <div class="mp-card">
          <h3 class="mp-card-title">MF Overlap (Connected to /api/mf/overlap)</h3>
          <p style="font-size:13px;color:var(--mp-muted);margin:0;">
            Switch to <strong>Classic UI</strong> to run your full overlap table with Supabase sync, or wire your existing overlap array into <code>window.MorningLedgerV2.setOverlap(data)</code>.
          </p>
        </div>
      `;
    }

    const cfoPct = f.cfo_to_ebitda != null ? Math.round(Number(f.cfo_to_ebitda) * 100) : null;
    const pledgePct = f.promoter_pledge_pct != null ? Number(f.promoter_pledge_pct) : null;
    const dmaPct = (q.last_price && q.dma_200) ? Math.min(100, Math.max(0, Math.round((q.last_price / q.dma_200) * 50))) : 0;

    return `
      <div class="mp-news-bar">
        <span class="mp-news-tag">NEWS</span>
        <span class="mp-news-text" title="${headline}">${headline}</span>
      </div>

      <div class="mp-card">
        <div class="mp-hero">
          <div class="mp-hero-left">
            <h2>${state.company}</h2>
            <div class="mp-hero-sub">${state.symbol} · NSE/BSE · Live Terminal View</div>
          </div>
          <div class="mp-hero-right">
            <div class="mp-price">
              <div class="val">${q.last_price != null ? "₹" + Number(q.last_price).toLocaleString("en-IN") : "—"}</div>
              <div class="chg ${chgCls}">${chg != null ? (chg > 0 ? "+" : "") + chg + "%" : "—"}</div>
            </div>
            <div class="mp-ring" style="--ring-pct:${score};--ring-color:${scoreColor};">
              <div class="mp-ring-inner">
                <strong>${score}</strong>
                <span>GARP</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="mp-card">
        <h3 class="mp-card-title">
          <span>Ratio &amp; Valuation Metrics</span>
          <span style="font-size:11px;color:var(--mp-muted);font-weight:500;">● Strong &nbsp;● Neutral &nbsp;● Weak</span>
        </h3>
        <div class="mp-metrics-grid">
          <div class="mp-tile"><div class="label">P/E Ratio</div><div class="value ${classify(f.trailing_pe, v => v <= 30, v => v >= 60)}">${fmtNum(f.trailing_pe, "x")}</div></div>
          <div class="mp-tile"><div class="label">PEG Ratio</div><div class="value ${classify(f.peg_ratio, v => v <= 1.2, v => v >= 2.2)}">${fmtNum(f.peg_ratio)}</div></div>
          <div class="mp-tile"><div class="label">Price / Book</div><div class="value ${classify(f.price_to_book, v => v <= 4, v => v >= 10)}">${fmtNum(f.price_to_book, "x")}</div></div>
          <div class="mp-tile"><div class="label">ROCE</div><div class="value ${classify(f.roce, v => v >= 0.18, v => v < 0.10)}">${fmtPct(f.roce)}</div></div>
          <div class="mp-tile"><div class="label">ROE</div><div class="value ${classify(f.return_on_equity, v => v >= 0.18, v => v < 0.10)}">${fmtPct(f.return_on_equity)}</div></div>
          <div class="mp-tile"><div class="label">OPM %</div><div class="value ${classify(f.operating_margin, v => v >= 0.15, v => v < 0.08)}">${fmtPct(f.operating_margin)}</div></div>
          <div class="mp-tile"><div class="label">Debt / Equity</div><div class="value ${classify(f.debt_ratio, v => v <= 0.3, v => v >= 1.0)}">${fmtNum(f.debt_ratio, "x")}</div></div>
          <div class="mp-tile"><div class="label">CFO / EBITDA</div><div class="value ${classify(f.cfo_to_ebitda, v => v >= 0.7, v => v < 0.4)}">${cfoPct != null ? cfoPct + "%" : "—"}</div></div>
        </div>
      </div>

      <div class="mp-card">
        <h3 class="mp-card-title">Quality &amp; Risk Meters</h3>
        <div class="mp-gauges">
          ${gaugeCard("GARP Score", score, `${score}`, scoreColor)}
          ${gaugeCard("CFO / EBITDA", cfoPct ?? 0, cfoPct != null ? `${cfoPct}%` : "—", cfoPct != null && cfoPct >= 70 ? "#10b981" : "#f59e0b")}
          ${gaugeCard("Promoter Pledge", pledgePct != null ? 100 - pledgePct : 100, pledgePct != null ? `${pledgePct}%` : "0%", pledgePct && pledgePct > 5 ? "#ef4444" : "#10b981")}
          ${gaugeCard("200-DMA Trend", dmaPct, q.dma_200 ? (q.last_price >= q.dma_200 ? "ABV" : "BLW") : "—", q.dma_200 && q.last_price >= q.dma_200 ? "#10b981" : "#ef4444")}
          ${gaugeCard("Debt Health", f.debt_ratio != null ? Math.max(0, 100 - f.debt_ratio * 60) : 80, f.debt_ratio != null ? `${f.debt_ratio}x` : "—", f.debt_ratio != null && f.debt_ratio >= 1 ? "#ef4444" : "#10b981")}
        </div>
      </div>
    `;
  }

  function renderShell() {
    const v2El = ensureV2Container();
    const b = state.briefing;
    const shellCls = state.insightsOpen ? "mp-shell" : "mp-shell insights-collapsed";

    v2El.innerHTML = `
      <div class="${shellCls}">
        <header class="mp-topbar">
          <div class="mp-brand">
            <span>Morning Ledger</span>
            <span class="mp-brand-badge">Pulse Pro</span>
          </div>
          <form class="mp-search" id="mp-search-form">
            <input id="mp-search-input" type="text" placeholder="Search NSE ticker (e.g., MTARTECH, BEL)" value="${state.symbol}" />
            <button type="submit">Go</button>
          </form>
          <div class="mp-top-actions">
            <span class="mp-pill live">● LIVE</span>
            <button type="button" class="mp-icon-btn" id="mp-toggle-insights">${state.insightsOpen ? "Hide AI" : "AI Panel"}</button>
          </div>
        </header>

        <aside class="mp-sidebar">
          <button type="button" class="mp-nav-btn ${state.activeTab === "brief" ? "active" : ""}" data-tab="brief">📊 <span class="lbl">Daily Brief</span></button>
          <button type="button" class="mp-nav-btn ${state.activeTab === "stocks" ? "active" : ""}" data-tab="stocks">📈 <span class="lbl">Fundamentals</span></button>
          <button type="button" class="mp-nav-btn ${state.activeTab === "overlap" ? "active" : ""}" data-tab="overlap">🧩 <span class="lbl">MF Overlap</span></button>
        </aside>

        <main class="mp-main">${renderMainContent()}</main>

        <aside class="mp-insights">
          <div style="display:flex;align-items:center;justify-content:space-between;">
            <strong style="font-size:13px;color:var(--mp-accent);">AI Fundamental Analysis</strong>
            <div class="mp-ai-actions">
              <button type="button" class="mp-icon-btn" id="mp-gen-ai-btn">✨ ${b ? "Regen" : "Generate"}</button>
            </div>
          </div>
          <div class="mp-ai-block">
            <h4>Business Summary</h4>
            <div>${b?.business_summary || "Click Generate to run a 1-minute Thesis-Check via /api/ai/briefing."}</div>
          </div>
          <div class="mp-ai-block">
            <h4>What Changed (${b?.news_materiality || "—"})</h4>
            <div>${b?.what_changed || "—"}</div>
          </div>
          <div class="mp-ai-block">
            <h4>Key Watchpoint</h4>
            <div>${b?.key_watchpoint || "—"}</div>
          </div>
        </aside>

        <nav class="mp-bottom-nav">
          <button type="button" class="${state.activeTab === "brief" ? "active" : ""}" data-tab="brief"><span>📊</span><span>Brief</span></button>
          <button type="button" class="${state.activeTab === "stocks" ? "active" : ""}" data-tab="stocks"><span>📈</span><span>Stock</span></button>
          <button type="button" class="${state.activeTab === "overlap" ? "active" : ""}" data-tab="overlap"><span>🧩</span><span>Overlap</span></button>
          <button type="button" id="mp-mobile-ai-btn"><span>✨</span><span>AI</span></button>
        </nav>
      </div>
    `;

    v2El.querySelector("#mp-search-form")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const val = v2El.querySelector("#mp-search-input")?.value;
      if (val) loadStock(val, val);
    });
    v2El.querySelector("#mp-toggle-insights")?.addEventListener("click", () => {
      state.insightsOpen = !state.insightsOpen;
      renderShell();
    });
    v2El.querySelector("#mp-mobile-ai-btn")?.addEventListener("click", () => {
      state.insightsOpen = !state.insightsOpen;
      renderShell();
    });
    v2El.querySelector("#mp-gen-ai-btn")?.addEventListener("click", generateBriefing);
    v2El.querySelectorAll("[data-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeTab = btn.getAttribute("data-tab");
        renderShell();
      });
    });
  }

  window.MorningLedgerV2 = {
    applyUiVersion,
    loadStock,
    setOverlap: (data) => { state.overlap = data; if (state.version === "v2") renderShell(); },
  };

  document.addEventListener("DOMContentLoaded", () => {
    applyUiVersion(getPreferredUiVersion(), { persist: false });
  });
})();
