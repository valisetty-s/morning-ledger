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
  const DEFAULT_API_BASE = (window.API_BASE || window.BACKEND_URL || "https://kite-portfolio.onrender.com").replace(/\/+$/, "");

  const state = {
    version: "classic",
    activeTab: "brief",
    insightsOpen: window.innerWidth >= 1024,
    symbol: "MTARTECH",
    company: "MTAR Technologies",
    quote: null,
    fundamentals: null,
    news: [],
    briefing: null,
    overlap: null,
    globalCues: null,
    portfolioItems: [],
    briefFilter: "all", // all | movers-up | movers-down | neg-news | low-garp
    briefSort: "garp-desc", // garp-desc | chg-desc | chg-asc | alpha
    briefSearch: "",
    lastSyncLabel: "",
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

  function escHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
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

  /**
   * Best-effort read of any portfolio/quote/news/GARP data already hydrated
   * by the Classic UI (app.js / localStorage) so Daily Brief shows full data.
   */
  function hydrateFromClassicState() {
    const items = [];
    const seen = new Set();

    const pushItem = (raw) => {
      if (!raw || typeof raw !== "object") return;
      const ticker = String(raw.ticker || raw.symbol || raw.tradingsymbol || "").trim().toUpperCase();
      if (!ticker || seen.has(ticker)) return;
      seen.add(ticker);
      const company = String(raw.company || raw.company_name || raw.name || ticker).trim();
      const ltp = raw.last_price ?? raw.ltp ?? raw.price ?? raw.quote?.last_price ?? null;
      const chg = raw.change_pct ?? raw.day_change_pct ?? raw.quote?.change_pct ?? null;
      const garp = raw.garp_score ?? raw.garpScore ?? raw.garp?.score ?? null;
      const peg = raw.peg_ratio ?? raw.peg ?? raw.fundamentals?.peg_ratio ?? null;
      const pat = raw.pat_growth_yoy ?? raw.earnings_growth ?? raw.fundamentals?.earnings_growth ?? null;
      const rev = raw.revenue_growth_yoy ?? raw.revenue_growth ?? raw.fundamentals?.revenue_growth ?? null;
      const cfo = raw.cfo_to_ebitda ?? raw.fundamentals?.cfo_to_ebitda ?? null;
      const dma200 = raw.dma_200 ?? raw.quote?.dma_200 ?? null;
      const articles = Array.isArray(raw.articles) ? raw.articles : (Array.isArray(raw.news) ? raw.news : []);
      const sentiment = String(raw.sentiment || raw.tone || (articles[0]?.sentiment) || "neutral").toLowerCase();
      const signal = raw.action_signal || raw.signal || "";

      items.push({
        ticker,
        company,
        ltp: ltp !== null && ltp !== "" ? Number(ltp) : null,
        chg: chg !== null && chg !== "" ? Number(chg) : null,
        garp: garp !== null && garp !== "" ? Number(garp) : null,
        peg: peg !== null && peg !== "" ? Number(peg) : null,
        pat: pat !== null && pat !== "" ? Number(pat) : null,
        rev: rev !== null && rev !== "" ? Number(rev) : null,
        cfo: cfo !== null && cfo !== "" ? Number(cfo) : null,
        dma200: dma200 !== null && dma200 !== "" ? Number(dma200) : null,
        sentiment,
        signal,
        headline: raw.headline || articles[0]?.title || "",
        headlineUrl: raw.url || articles[0]?.url || "",
        articleCount: articles.length,
      });
    };

    // Check common globals exposed by app.js if present
    const candidates = [
      window.STATE?.holdings,
      window.STATE?.entries,
      window.holdings,
      window.portfolioData,
      window.ledgerEntries,
    ];
    for (const arr of candidates) {
      if (Array.isArray(arr)) arr.forEach(pushItem);
    }

    // Fallback: read actual Morning Ledger scoped localStorage keys used by app.js
    if (!items.length) {
      try {
        const prof = localStorage.getItem("ml_active_profile") || "self";
        const readScopedJson = (baseKey) => {
          const raw = localStorage.getItem(`${baseKey}_${prof}`) || (prof === "self" ? localStorage.getItem(baseKey) : null);
          if (!raw) return null;
          try { return JSON.parse(raw); } catch { return null; }
        };

        const garpMap = readScopedJson("ml_garp_scores") || {};
        const newsCache = readScopedJson("ml_news_cache");
        const cachedResults = Array.isArray(newsCache?.results) ? newsCache.results : [];
        const resByTicker = new Map();
        cachedResults.forEach((r) => {
          const sym = String(r?.ticker || "").trim().toUpperCase();
          if (sym && !resByTicker.has(sym)) resByTicker.set(sym, r);
        });

        let stocksList = readScopedJson("ml_stocks");
        if (!Array.isArray(stocksList) || !stocksList.length) {
          if (Array.isArray(window.DEFAULT_STOCKS) && prof === "self") {
            stocksList = window.DEFAULT_STOCKS;
          } else {
            stocksList = Array.from(resByTicker.values()).map((r) => [r.ticker, r.company || r.ticker]);
          }
        }

        const readFund = (sym) => {
          const rawF = localStorage.getItem(`ml_fund_${sym}`);
          if (!rawF) return {};
          try { return JSON.parse(rawF)?.fundamentals || {}; } catch { return {}; }
        };

        if (Array.isArray(stocksList) && stocksList.length) {
          stocksList.forEach((row) => {
            if (!Array.isArray(row) || !row[0]) return;
            const t = String(row[0]).trim().toUpperCase();
            const c = String(row[1] || t).trim();
            const r = resByTicker.get(t) || {};
            const q = r.quote || {};
            const g = garpMap[t] || garpMap[row[0]] || {};
            const f = readFund(t);
            const arts = Array.isArray(r.articles) ? r.articles : [];
            pushItem({
              ticker: t,
              company: c,
              last_price: q.last_price,
              change_pct: q.change_pct,
              dma_200: q.dma_200,
              garp_score: typeof g === "number" ? g : g.score,
              peg_ratio: f.pegRatio ?? f.peg_ratio,
              pat_growth_yoy: f.earnings_growth ?? f.earningsGrowth,
              revenue_growth_yoy: f.revenue_growth ?? f.revenueGrowth,
              cfo_to_ebitda: f.cfo_to_ebitda,
              articles: arts,
            });
          });
        }
      } catch (_) { /* ignore parse errors */ }
    }

    if (items.length) {
      state.portfolioItems = items;
    }

    // Also pull MC market-open strip if Classic rendered it
    const mcEl = document.getElementById("mc-market-open-summary");
    if (mcEl && mcEl.textContent && mcEl.textContent.trim() && !state.mcSummary) {
      state.mcSummary = mcEl.textContent.trim();
    }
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
      hydrateFromClassicState();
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
      state.lastSyncLabel = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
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
    state.lastSyncLabel = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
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
            <strong style="font-size:12px;">${escHtml(displayText)}</strong>
          </div>
        </div>
        <div class="mp-gauge-label">${escHtml(label)}</div>
      </div>
    `;
  }

  function renderDailyBriefTab() {
    const c = state.globalCues || {};
    const items = state.portfolioItems || [];

    // Movers & radar counts
    const withChg = items.filter((i) => typeof i.chg === "number" && !Number.isNaN(i.chg));
    const ups = withChg.filter((i) => i.chg > 0).length;
    const downs = withChg.filter((i) => i.chg < 0).length;
    const flats = withChg.length - ups - downs;
    const sortedGain = [...withChg].sort((a, b) => b.chg - a.chg);
    const sortedLoss = [...withChg].sort((a, b) => a.chg - b.chg);
    const topGainer = sortedGain[0];
    const topLoser = sortedLoss[0];

    const negItems = items.filter((i) => i.sentiment === "negative" || /sell|trim|exit|downgrade|miss|fraud|pledge/i.test(i.headline));
    const buyItems = items.filter((i) => (i.garp != null && i.garp >= 75) || /buy|order|win|upgrade|beat|expand/i.test(i.headline));
    const lowGarpItems = items.filter((i) => i.garp != null && i.garp < 65);
    const below200Items = items.filter((i) => i.ltp != null && i.dma200 != null && i.ltp < i.dma200);

    // Filter + sort holdings feed
    let filtered = items.slice();
    const q = state.briefSearch.trim().toUpperCase();
    if (q) {
      filtered = filtered.filter((i) => i.ticker.includes(q) || i.company.toUpperCase().includes(q) || i.headline.toUpperCase().includes(q));
    }
    if (state.briefFilter === "movers-up") filtered = filtered.filter((i) => (i.chg ?? 0) > 0);
    if (state.briefFilter === "movers-down") filtered = filtered.filter((i) => (i.chg ?? 0) < 0);
    if (state.briefFilter === "neg-news") filtered = filtered.filter((i) => negItems.includes(i));
    if (state.briefFilter === "low-garp") filtered = filtered.filter((i) => i.garp != null && i.garp < 65);

    if (state.briefSort === "garp-desc") filtered.sort((a, b) => (b.garp ?? -1) - (a.garp ?? -1));
    else if (state.briefSort === "chg-desc") filtered.sort((a, b) => (b.chg ?? -999) - (a.chg ?? -999));
    else if (state.briefSort === "chg-asc") filtered.sort((a, b) => (a.chg ?? 999) - (b.chg ?? 999));
    else filtered.sort((a, b) => a.ticker.localeCompare(b.ticker));

    const headlinesHtml = Array.isArray(c.global_headlines) && c.global_headlines.length
      ? `<ul style="margin:6px 0 0 18px;padding:0;display:flex;flex-direction:column;gap:4px;">${c.global_headlines.map((h) => `<li>${escHtml(h)}</li>`).join("")}</ul>`
      : "";

    const radarHtml = items.length ? `
      <div class="mp-card">
        <h3 class="mp-card-title">
          <span>Action Radar &amp; Market Breadth</span>
          <span style="font-size:11px;color:var(--mp-muted);font-weight:500;">${items.length} stocks synced</span>
        </h3>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:8px;margin-bottom:10px;">
          <div class="mp-tile"><div class="label">Advancers / Decliners</div><div class="value"><span class="mp-strong">▲ ${ups}</span> · <span class="mp-weak">▼ ${downs}</span> <span style="font-size:11px;color:var(--mp-muted);">(${flats} flat)</span></div></div>
          <div class="mp-tile"><div class="label">Top Gainer</div><div class="value mp-strong">${topGainer ? `${escHtml(topGainer.ticker)} +${topGainer.chg.toFixed(2)}%` : "—"}</div></div>
          <div class="mp-tile"><div class="label">Top Loser</div><div class="value mp-weak">${topLoser ? `${escHtml(topLoser.ticker)} ${topLoser.chg.toFixed(2)}%` : "—"}</div></div>
          <div class="mp-tile"><div class="label">Below 200-DMA</div><div class="value mp-neutral">${below200Items.length} stocks</div></div>
        </div>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:8px;">
          <div style="background:rgba(239,68,68,0.08);border:1px solid rgba(239,68,68,0.28);border-radius:10px;padding:8px 10px;">
            <div style="font-size:11px;font-weight:700;color:var(--mp-danger);margin-bottom:5px;">🚨 Risk / Negative Watch (${negItems.length})</div>
            <div style="display:flex;flex-wrap:wrap;gap:5px;">
              ${negItems.slice(0, 10).map((i) => `<button type="button" class="mp-icon-btn mp-pick-stock" data-sym="${escHtml(i.ticker)}" data-comp="${escHtml(i.company)}">${escHtml(i.ticker)}</button>`).join("") || `<span style="font-size:11.5px;color:var(--mp-muted);">None flagged</span>`}
            </div>
          </div>
          <div style="background:rgba(16,185,129,0.08);border:1px solid rgba(16,185,129,0.28);border-radius:10px;padding:8px 10px;">
            <div style="font-size:11px;font-weight:700;color:var(--mp-accent);margin-bottom:5px;">🟢 High-GARP / Tailwinds (${buyItems.length})</div>
            <div style="display:flex;flex-wrap:wrap;gap:5px;">
              ${buyItems.slice(0, 10).map((i) => `<button type="button" class="mp-icon-btn mp-pick-stock" data-sym="${escHtml(i.ticker)}" data-comp="${escHtml(i.company)}">${escHtml(i.ticker)}</button>`).join("") || `<span style="font-size:11.5px;color:var(--mp-muted);">Run GARP Auto-Audit in Classic UI</span>`}
            </div>
          </div>
        </div>
      </div>
    ` : `
      <div class="mp-card">
        <h3 class="mp-card-title">Portfolio Holdings Feed</h3>
        <p style="font-size:12.5px;color:var(--mp-muted);margin:0 0 8px;">
          No cached holdings detected yet. Load your portfolio in <strong>Classic UI</strong> (or call <code>window.MorningLedgerV2.setPortfolio(rows)</code>) to see all 145+ stocks, movers, GARP scores, and news cards here.
        </p>
        <button type="button" class="mp-icon-btn" id="mp-retry-classic-sync">↻ Re-read Classic Portfolio Data</button>
      </div>
    `;

    const feedHtml = items.length ? `
      <div class="mp-card">
        <div class="mp-card-title">
          <span>Portfolio Ledger Feed (${filtered.length})</span>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <input id="mp-brief-filter-input" type="text" value="${escHtml(state.briefSearch)}" placeholder="Filter ticker/news..." style="background:var(--mp-bg);border:1px solid var(--mp-border);color:var(--mp-text);border-radius:6px;padding:3px 8px;font-size:11.5px;width:140px;" />
            <select id="mp-brief-sort-select" style="background:var(--mp-bg);border:1px solid var(--mp-border);color:var(--mp-text);border-radius:6px;padding:3px 6px;font-size:11.5px;">
              <option value="garp-desc" ${state.briefSort === "garp-desc" ? "selected" : ""}>GARP ↓</option>
              <option value="chg-desc" ${state.briefSort === "chg-desc" ? "selected" : ""}>% Chg ↓</option>
              <option value="chg-asc" ${state.briefSort === "chg-asc" ? "selected" : ""}>% Chg ↑</option>
              <option value="alpha" ${state.briefSort === "alpha" ? "selected" : ""}>A–Z</option>
            </select>
          </div>
        </div>
        <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px;">
          ${[
            ["all", "All"],
            ["movers-up", "▲ Gainers"],
            ["movers-down", "▼ Losers"],
            ["neg-news", "🚨 Neg News"],
            ["low-garp", "GARP < 65"],
          ].map(([k, lbl]) => `<button type="button" class="mp-icon-btn mp-brief-chip" data-bfilter="${k}" style="${state.briefFilter === k ? "border-color:var(--mp-accent);color:var(--mp-accent);" : ""}">${lbl}</button>`).join("")}
        </div>
        <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:8px;max-height:520px;overflow-y:auto;padding-right:2px;">
          ${filtered.slice(0, 80).map((it) => {
            const cCls = (it.chg ?? 0) > 0 ? "mp-strong" : (it.chg ?? 0) < 0 ? "mp-weak" : "mp-neutral";
            const chgTxt = it.chg != null ? `${it.chg > 0 ? "+" : ""}${it.chg.toFixed(2)}%` : "—";
            const ltpTxt = it.ltp != null ? `₹${it.ltp.toLocaleString("en-IN")}` : "—";
            return `
              <div class="mp-tile mp-pick-stock" data-sym="${escHtml(it.ticker)}" data-comp="${escHtml(it.company)}" style="cursor:pointer;">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
                  <strong style="font-size:13px;">${escHtml(it.ticker)}</strong>
                  <span style="font-size:11px;padding:1px 6px;border-radius:999px;background:var(--mp-surface);border:1px solid var(--mp-border);">GARP ${it.garp != null ? it.garp : "—"}</span>
                </div>
                <div style="font-size:11px;color:var(--mp-muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escHtml(it.company)}</div>
                <div style="display:flex;justify-content:space-between;align-items:baseline;margin-top:5px;">
                  <span style="font-weight:700;font-size:13px;">${ltpTxt}</span>
                  <span class="${cCls}" style="font-size:12px;font-weight:700;">${chgTxt}</span>
                </div>
                ${it.headline ? `<div style="font-size:11px;color:var(--mp-muted);margin-top:5px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;">${escHtml(it.headline)}</div>` : ""}
              </div>
            `;
          }).join("")}
        </div>
      </div>
    ` : "";

    return `
      <div class="mp-card">
        <h3 class="mp-card-title">
          <span>Global Cues &amp; Market Regime</span>
          <button type="button" class="mp-icon-btn" id="mp-refresh-cues-btn">↻ Refresh Cues</button>
        </h3>
        <div style="font-size:13px;line-height:1.6;">
          <p style="margin:0 0 6px;"><strong>India Impact:</strong> ${escHtml(c.indian_impact || "Loading /api/market/global-cues...")}</p>
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:6px;margin-top:6px;">
            <div class="mp-tile"><div class="label">USA</div><div style="font-size:12px;margin-top:3px;">${escHtml(c.usa_market || "—")}</div></div>
            <div class="mp-tile"><div class="label">Japan</div><div style="font-size:12px;margin-top:3px;">${escHtml(c.japan_market || "—")}</div></div>
            <div class="mp-tile"><div class="label">China</div><div style="font-size:12px;margin-top:3px;">${escHtml(c.china_market || "—")}</div></div>
            <div class="mp-tile"><div class="label">Korea</div><div style="font-size:12px;margin-top:3px;">${escHtml(c.korea_market || "—")}</div></div>
          </div>
          ${headlinesHtml}
          ${state.mcSummary ? `<p style="margin:8px 0 0;font-size:11.5px;color:var(--mp-muted);"><strong>Market-Open Note:</strong> ${escHtml(state.mcSummary)}</p>` : ""}
        </div>
      </div>
      ${radarHtml}
      ${feedHtml}
    `;
  }

  function renderMainContent() {
    if (state.activeTab === "brief") {
      return renderDailyBriefTab();
    }

    if (state.activeTab === "overlap") {
      const ov = state.overlap;
      const rows = Array.isArray(ov?.total_overlapping_stocks) ? ov.total_overlapping_stocks : [];
      return `
        <div class="mp-card">
          <h3 class="mp-card-title">MF Overlap (Connected to /api/mf/overlap)</h3>
          ${ov ? `
            <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin-bottom:10px;">
              <div class="mp-tile"><div class="label">Overlapping Stocks</div><div class="value">${ov.overlapping_count ?? rows.length}</div></div>
              <div class="mp-tile"><div class="label">Total Direct Value</div><div class="value">₹${Number(ov.total_direct_value || 0).toLocaleString("en-IN")}</div></div>
              <div class="mp-tile"><div class="label">Total Indirect Value</div><div class="value">₹${Number(ov.total_indirect_value || 0).toLocaleString("en-IN")}</div></div>
            </div>
            <div style="max-height:380px;overflow:auto;font-size:12px;">
              ${rows.slice(0, 40).map((r) => `
                <div style="display:flex;justify-content:space-between;padding:6px 8px;border-bottom:1px solid var(--mp-border);">
                  <span><strong>${escHtml(r.ticker)}</strong> · ${r.funds_count} funds</span>
                  <span>Direct ₹${Number(r.direct_value || 0).toLocaleString("en-IN")} · Total ₹${Number(r.total_exposure || 0).toLocaleString("en-IN")}</span>
                </div>
              `).join("")}
            </div>
          ` : `
            <p style="font-size:13px;color:var(--mp-muted);margin:0;">
              Switch to <strong>Classic UI</strong> to run your full overlap table with Supabase sync, or wire your existing overlap array into <code>window.MorningLedgerV2.setOverlap(data)</code>.
            </p>
          `}
        </div>
      `;
    }

    const f = state.fundamentals || {};
    const q = state.quote || {};
    const chg = q.change_pct;
    const chgCls = chg > 0 ? "mp-strong" : chg < 0 ? "mp-weak" : "mp-neutral";
    const headline = state.news[0]?.title || "No recent headlines loaded for this symbol.";

    let score = 50;
    if (f.roce !== undefined && f.roce !== null) score += f.roce >= 0.18 ? 15 : f.roce >= 0.12 ? 5 : -10;
    if (f.peg_ratio !== undefined && f.peg_ratio !== null) score += f.peg_ratio <= 1.2 ? 15 : f.peg_ratio <= 2 ? 5 : -10;
    if (f.debt_ratio !== undefined && f.debt_ratio !== null) score += f.debt_ratio <= 0.3 ? 10 : f.debt_ratio >= 1 ? -10 : 0;
    if (f.cfo_to_ebitda !== undefined && f.cfo_to_ebitda !== null) score += f.cfo_to_ebitda >= 0.7 ? 10 : f.cfo_to_ebitda < 0.4 ? -10 : 0;
    score = Math.max(0, Math.min(100, Math.round(score)));
    const scoreColor = score >= 70 ? "#10b981" : score >= 45 ? "#f59e0b" : "#ef4444";

    const cfoPct = f.cfo_to_ebitda != null ? Math.round(Number(f.cfo_to_ebitda) * 100) : null;
    const pledgePct = f.promoter_pledge_pct != null ? Number(f.promoter_pledge_pct) : null;
    const dmaPct = (q.last_price && q.dma_200) ? Math.min(100, Math.max(0, Math.round((q.last_price / q.dma_200) * 50))) : 0;

    return `
      <div class="mp-news-bar">
        <span class="mp-news-tag">NEWS</span>
        <span class="mp-news-text" title="${escHtml(headline)}">${escHtml(headline)}</span>
      </div>

      <div class="mp-card">
        <div class="mp-hero">
          <div class="mp-hero-left">
            <h2>${escHtml(state.company)}</h2>
            <div class="mp-hero-sub">${escHtml(state.symbol)} · NSE/BSE · Live Terminal View</div>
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
            <input id="mp-search-input" type="text" placeholder="Search NSE ticker (e.g., MTARTECH, BEL)" value="${escHtml(state.symbol)}" />
            <button type="submit">Go</button>
          </form>
          <div class="mp-top-actions">
            <span class="mp-pill live">● LIVE${state.lastSyncLabel ? " · " + escHtml(state.lastSyncLabel) : ""}</span>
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
            <div>${escHtml(b?.business_summary || "Click Generate to run a 1-minute Thesis-Check via /api/ai/briefing.")}</div>
          </div>
          <div class="mp-ai-block">
            <h4>What Changed (${escHtml(b?.news_materiality || "—")})</h4>
            <div>${escHtml(b?.what_changed || "—")}</div>
          </div>
          <div class="mp-ai-block">
            <h4>Key Watchpoint</h4>
            <div>${escHtml(b?.key_watchpoint || "—")}</div>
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
      if (val) {
        state.activeTab = "stocks";
        loadStock(val, val);
      }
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
    v2El.querySelector("#mp-refresh-cues-btn")?.addEventListener("click", loadGlobalCues);
    v2El.querySelector("#mp-retry-classic-sync")?.addEventListener("click", () => {
      hydrateFromClassicState();
      renderShell();
    });
    v2El.querySelectorAll("[data-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeTab = btn.getAttribute("data-tab");
        renderShell();
      });
    });
    v2El.querySelectorAll(".mp-pick-stock").forEach((el) => {
      el.addEventListener("click", () => {
        const sym = el.getAttribute("data-sym");
        const comp = el.getAttribute("data-comp") || sym;
        if (sym) {
          state.activeTab = "stocks";
          loadStock(sym, comp);
        }
      });
    });
    v2El.querySelectorAll(".mp-brief-chip").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.briefFilter = btn.getAttribute("data-bfilter") || "all";
        renderShell();
      });
    });
    v2El.querySelector("#mp-brief-sort-select")?.addEventListener("change", (e) => {
      state.briefSort = e.target.value;
      renderShell();
    });
    v2El.querySelector("#mp-brief-filter-input")?.addEventListener("input", (e) => {
      state.briefSearch = e.target.value;
      renderShell();
    });
  }

  window.MorningLedgerV2 = {
    applyUiVersion,
    loadStock,
    setPortfolio: (rows) => {
      hydrateFromClassicState();
      if (Array.isArray(rows) && rows.length) {
        state.portfolioItems = rows.map((r) => ({
          ticker: String(r.ticker || r.symbol || "").toUpperCase(),
          company: String(r.company || r.company_name || r.ticker || ""),
          ltp: r.last_price ?? r.ltp ?? null,
          chg: r.change_pct ?? null,
          garp: r.garp_score ?? r.garp ?? null,
          peg: r.peg_ratio ?? null,
          pat: r.pat_growth_yoy ?? null,
          rev: r.revenue_growth_yoy ?? null,
          cfo: r.cfo_to_ebitda ?? null,
          dma200: r.dma_200 ?? null,
          sentiment: String(r.sentiment || "neutral").toLowerCase(),
          headline: r.headline || r.articles?.[0]?.title || "",
        }));
      }
      if (state.version === "v2") renderShell();
    },
    setOverlap: (data) => {
      state.overlap = data;
      if (state.version === "v2") renderShell();
    },
  };

  document.addEventListener("DOMContentLoaded", () => {
    applyUiVersion(getPreferredUiVersion(), { persist: false });
  });
})();
