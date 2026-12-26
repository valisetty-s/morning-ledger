/**
 * ui-v2.js — Non-destructive Market Pulse Pro (v2) UI toggle & shell renderer.
 * Equity parity pass: mirrors Classic Equity views (Daily Brief, Fundamentals/Ledger,
 * Analytics/Charts, Supabase Lab, filters, sorts, GARP modal bridge, and AI briefing)
 * inside #ui-v2 while deferring full Mutual Funds tab parity to a later pass.
 */
(function () {
  const UI_STORAGE_KEY = "morning_ledger_ui_version";
  const DEFAULT_API_BASE = (window.API_BASE || window.BACKEND_URL || "https://kite-portfolio.onrender.com").replace(/\/+$/, "");

  const state = {
    version: "classic",
    activeTab: "brief", // brief | stocks | charts | supabase | overlap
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
    briefFilter: "all",       // all | movers-up | movers-down | neg-news | low-garp | weak-cash | capex | pledge | below-200 | dip-buy | uptrend
    briefSort: "garp-desc",   // garp-desc | garp-asc | peg-asc | chg-desc | chg-asc | alpha
    briefSearch: "",
    sbStyle: "all",           // all | core | cyclical | laggards | accelerating
    sbFactor: "all",          // all | Growth | Value | Momentum | Contra | Quality | GARP | Cyclical/Turn
    sbStock: "",
    sbData: null,
    chartMode: "mcap",        // mcap | sector | tier | hightailwind
    lastSyncLabel: "",
    mcSummary: "",
  };

  function getPreferredUiVersion() {
    const param = new URLSearchParams(window.location.search).get("ui");
    if (param === "v2" || param === "classic") return param;
    const saved = localStorage.getItem(UI_STORAGE_KEY);
    return saved === "v2" ? "v2" : "classic";
  }

  function escHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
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

  function cleanTicker(t) {
    return String(t || "")
      .trim()
      .replace(/-(BE|SM|IL|BL|N1|N2|EQ|BO|T|X|Z)$/i, "")
      .replace(/\.(NS|BO)$/i, "")
      .toUpperCase();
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

  function readFundFromStorage(sym) {
    const c = cleanTicker(sym);
    const raw = localStorage.getItem(`ml_fund_${c}`) || localStorage.getItem(`ml_fund_${sym}`);
    if (!raw) return {};
    try { return JSON.parse(raw)?.fundamentals || {}; } catch { return {}; }
  }

  function hydrateFromClassicState() {
    const items = [];
    const seen = new Set();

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
      const sym = cleanTicker(r?.ticker);
      if (sym && !resByTicker.has(sym)) resByTicker.set(sym, r);
    });

    let stocksList = readScopedJson("ml_stocks");
    if (!Array.isArray(stocksList) || !stocksList.length) {
      if (Array.isArray(window.DEFAULT_STOCKS) && prof === "self") {
        stocksList = window.DEFAULT_STOCKS;
      } else {
        stocksList = Array.from(resByTicker.values()).map((r) => [r.ticker, r.company || r.ticker, r.tier || "Watch", r.qty || 0, r.avgPrice || 0]);
      }
    }

    const pushItem = (raw) => {
      if (!raw || typeof raw !== "object") return;
      const ticker = cleanTicker(raw.ticker || raw.symbol || raw.tradingsymbol);
      if (!ticker || seen.has(ticker)) return;
      seen.add(ticker);

      const r = resByTicker.get(ticker) || {};
      const q = raw.quote || r.quote || {};
      const g = garpMap[ticker] || garpMap[raw.ticker] || {};
      const f = readFundFromStorage(ticker);
      const arts = Array.isArray(raw.articles) ? raw.articles : (Array.isArray(r.articles) ? r.articles : []);

      const qty = Number(raw.qty ?? r.qty ?? 0) || 0;
      const avgPrice = Number(raw.avgPrice ?? r.avgPrice ?? 0) || 0;
      const ltp = raw.last_price ?? q.last_price ?? null;
      const chg = raw.change_pct ?? q.change_pct ?? null;
      const dma20 = q.dma_20 ?? null;
      const dma50 = q.dma_50 ?? null;
      const dma200 = raw.dma_200 ?? q.dma_200 ?? null;
      const garp = raw.garp_score ?? (typeof g === "number" ? g : g?.score) ?? null;
      const peg = raw.peg_ratio ?? f.pegRatio ?? f.peg_ratio ?? null;
      const pat = raw.pat_growth_yoy ?? f.earnings_growth ?? f.earningsGrowth ?? null;
      const rev = raw.revenue_growth_yoy ?? f.revenue_growth ?? f.revenueGrowth ?? null;
      const cfo = raw.cfo_to_ebitda ?? f.cfo_to_ebitda ?? null;
      const roce = f.roce ?? f.return_on_equity ?? null;
      const pledge = f.promoter_pledge_pct ?? null;
      const capexHeavy = Boolean(f.is_capex_heavy) || (f.cwip_ratio != null && Number(f.cwip_ratio) >= 0.15);
      const mcapCr = f.market_cap_cr ?? (f.market_cap ? Number(f.market_cap) / 1e7 : null);

      const invested = qty * avgPrice;
      const curVal = qty > 0 && ltp != null ? qty * Number(ltp) : 0;
      const pnl = qty > 0 && ltp != null ? curVal - invested : 0;
      const pnlPct = invested > 0 ? (pnl / invested) * 100 : 0;

      const sector = (window.SECTOR_MAP && (window.SECTOR_MAP[ticker] || window.SECTOR_MAP[raw.ticker])) || "Other";
      const isCore = Boolean(window.CORE_COMPOUNDERS_SET && window.CORE_COMPOUNDERS_SET.has(ticker));

      let trend = "neutral";
      if (ltp != null && dma200 != null && Number(ltp) < Number(dma200)) trend = "below-200";
      else if (ltp != null && dma50 != null && Number(ltp) < Number(dma50)) trend = "dip-buy";
      else if (ltp != null && dma20 != null && dma50 != null && Number(ltp) >= Number(dma20) && Number(ltp) >= Number(dma50)) trend = "uptrend";

      items.push({
        ticker,
        company: String(raw.company || r.company || ticker).trim(),
        tier: String(raw.tier || r.tier || "Watch"),
        sector,
        isCore,
        qty,
        avgPrice,
        invested,
        curVal,
        pnl,
        pnlPct,
        mcapCr: mcapCr != null && Number.isFinite(Number(mcapCr)) ? Number(mcapCr) : null,
        ltp: ltp != null && ltp !== "" ? Number(ltp) : null,
        chg: chg != null && chg !== "" ? Number(chg) : null,
        dma20: dma20 != null ? Number(dma20) : null,
        dma50: dma50 != null ? Number(dma50) : null,
        dma200: dma200 != null ? Number(dma200) : null,
        trend,
        garp: garp != null && garp !== "" ? Number(garp) : null,
        peg: peg != null && peg !== "" ? Number(peg) : null,
        pat: pat != null && pat !== "" ? Number(pat) : null,
        rev: rev != null && rev !== "" ? Number(rev) : null,
        cfo: cfo != null && cfo !== "" ? Number(cfo) : null,
        roce: roce != null && roce !== "" ? Number(roce) : null,
        pledge: pledge != null && pledge !== "" ? Number(pledge) : null,
        capexHeavy,
        sentiment: String(raw.sentiment || (arts[0]?.sentiment) || "neutral").toLowerCase(),
        headline: raw.headline || arts[0]?.title || "",
        headlineUrl: raw.url || arts[0]?.url || "",
        articles: arts,
      });
    };

    if (Array.isArray(stocksList) && stocksList.length) {
      stocksList.forEach((row) => {
        if (!Array.isArray(row) || !row[0]) return;
        pushItem({
          ticker: row[0],
          company: row[1] || row[0],
          tier: row[2] || "Watch",
          qty: row[3] || 0,
          avgPrice: row[4] || 0,
        });
      });
    }

    cachedResults.forEach((r) => pushItem(r));

    if (items.length) state.portfolioItems = items;

    const mcEl = document.getElementById("mc-market-open-summary");
    if (mcEl && mcEl.textContent && mcEl.textContent.trim()) {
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
      if (!state.fundamentals && !state.quote) loadStock(state.symbol, state.company);
      if (!state.globalCues) loadGlobalCues();
      if (!state.sbData) loadSupabaseLab();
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
    } catch (_) {}
  }

  async function loadSupabaseLab() {
    try {
      const data = await apiGet("/api/supabase/analytics?snap_limit=1200&q_limit=2000&meta_limit=1200");
      if (data && data.status === "success") {
        state.sbData = data;
        if (state.version === "v2") renderShell();
      }
    } catch (_) {}
  }

  async function loadStock(symbol, company) {
    const sym = cleanTicker(symbol);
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

    if (qRes.status === "fulfilled" && qRes.value.quotes) state.quote = qRes.value.quotes[sym] || null;
    if (fRes.status === "fulfilled") state.fundamentals = fRes.value.fundamentals || null;
    if (nRes.status === "fulfilled") state.news = nRes.value.articles || [];
    state.lastSyncLabel = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    renderShell();
  }

  async function generateBriefing() {
    const btn = document.getElementById("mp-gen-ai-btn");
    if (btn) btn.textContent = "Generating...";
    try {
      const res = await fetch(`${DEFAULT_API_BASE}/api/ai/briefing`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          symbol: state.symbol,
          company: state.company,
          tier: "Core",
          fundamentals: state.fundamentals || {},
          news: state.news || [],
        }),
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

  function getFilteredSortedItems() {
    let list = (state.portfolioItems || []).slice();
    const q = state.briefSearch.trim().toUpperCase();
    if (q) {
      list = list.filter((i) =>
        i.ticker.includes(q) ||
        i.company.toUpperCase().includes(q) ||
        i.sector.toUpperCase().includes(q) ||
        i.headline.toUpperCase().includes(q)
      );
    }

    switch (state.briefFilter) {
      case "movers-up": list = list.filter((i) => (i.chg ?? 0) > 0); break;
      case "movers-down": list = list.filter((i) => (i.chg ?? 0) < 0); break;
      case "neg-news": list = list.filter((i) => i.sentiment === "negative" || /sell|trim|exit|downgrade|miss|fraud|pledge/i.test(i.headline)); break;
      case "low-garp": list = list.filter((i) => i.garp != null && i.garp < 65); break;
      case "weak-cash": list = list.filter((i) => i.cfo != null && i.cfo < 0.5); break;
      case "capex": list = list.filter((i) => i.capexHeavy); break;
      case "pledge": list = list.filter((i) => i.pledge != null && i.pledge >= 15); break;
      case "below-200": list = list.filter((i) => i.trend === "below-200"); break;
      case "dip-buy": list = list.filter((i) => i.trend === "dip-buy"); break;
      case "uptrend": list = list.filter((i) => i.trend === "uptrend"); break;
      default: break;
    }

    switch (state.briefSort) {
      case "garp-asc": list.sort((a, b) => (a.garp ?? 999) - (b.garp ?? 999)); break;
      case "peg-asc": list.sort((a, b) => (a.peg ?? 999) - (b.peg ?? 999)); break;
      case "chg-desc": list.sort((a, b) => (b.chg ?? -999) - (a.chg ?? -999)); break;
      case "chg-asc": list.sort((a, b) => (a.chg ?? 999) - (b.chg ?? 999)); break;
      case "alpha": list.sort((a, b) => a.ticker.localeCompare(b.ticker)); break;
      case "garp-desc":
      default: list.sort((a, b) => (b.garp ?? -1) - (a.garp ?? -1)); break;
    }
    return list;
  }

  function renderDailyBriefTab() {
    const c = state.globalCues || {};
    const items = state.portfolioItems || [];
    const filtered = getFilteredSortedItems();

    const withChg = items.filter((i) => typeof i.chg === "number" && !Number.isNaN(i.chg));
    const ups = withChg.filter((i) => i.chg > 0).length;
    const downs = withChg.filter((i) => i.chg < 0).length;
    const flats = withChg.length - ups - downs;
    const topGainer = [...withChg].sort((a, b) => b.chg - a.chg)[0];
    const topLoser = [...withChg].sort((a, b) => a.chg - b.chg)[0];
    const below200 = items.filter((i) => i.trend === "below-200").length;
    const weakCash = items.filter((i) => i.cfo != null && i.cfo < 0.5).length;
    const capexCnt = items.filter((i) => i.capexHeavy).length;
    const negItems = items.filter((i) => i.sentiment === "negative" || /sell|trim|exit|downgrade|miss|fraud|pledge/i.test(i.headline));
    const buyItems = items.filter((i) => (i.garp != null && i.garp >= 75) || /buy|order|win|upgrade|beat|expand/i.test(i.headline));

    const filterChips = [
      ["all", `All (${items.length})`],
      ["movers-up", `▲ Gainers (${ups})`],
      ["movers-down", `▼ Losers (${downs})`],
      ["uptrend", "🚀 Uptrend"],
      ["dip-buy", "🎯 Dip-Buy"],
      ["below-200", `⚠️ <200D (${below200})`],
      ["weak-cash", `💸 Weak Cash (${weakCash})`],
      ["capex", `🏗️ Capex (${capexCnt})`],
      ["pledge", "🔒 Pledge ≥15%"],
      ["neg-news", `🚨 Neg News (${negItems.length})`],
      ["low-garp", "GARP < 65"],
    ];

    return `
      <div class="mp-card">
        <h3 class="mp-card-title">
          <span>Global Cues &amp; Market Regime</span>
          <button type="button" class="mp-icon-btn" id="mp-refresh-cues-btn">↻ Refresh Cues</button>
        </h3>
        <div style="font-size:13px;line-height:1.55;">
          <p style="margin:0 0 6px;"><strong>India Impact:</strong> ${escHtml(c.indian_impact || "Loading /api/market/global-cues...")}</p>
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:6px;">
            <div class="mp-tile"><div class="label">USA</div><div style="font-size:12px;margin-top:2px;">${escHtml(c.usa_market || "—")}</div></div>
            <div class="mp-tile"><div class="label">Japan</div><div style="font-size:12px;margin-top:2px;">${escHtml(c.japan_market || "—")}</div></div>
            <div class="mp-tile"><div class="label">China</div><div style="font-size:12px;margin-top:2px;">${escHtml(c.china_market || "—")}</div></div>
            <div class="mp-tile"><div class="label">Korea</div><div style="font-size:12px;margin-top:2px;">${escHtml(c.korea_market || "—")}</div></div>
          </div>
          ${state.mcSummary ? `<p style="margin:8px 0 0;font-size:11.5px;color:var(--mp-muted);">${escHtml(state.mcSummary)}</p>` : ""}
        </div>
      </div>

      <div class="mp-card">
        <h3 class="mp-card-title">
          <span>Action Radar &amp; Breadth</span>
          <span style="font-size:11px;color:var(--mp-muted);font-weight:500;">${items.length} stocks</span>
        </h3>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:8px;margin-bottom:10px;">
          <div class="mp-tile"><div class="label">Breadth</div><div class="value"><span class="mp-strong">▲ ${ups}</span> · <span class="mp-weak">▼ ${downs}</span> <span style="font-size:11px;color:var(--mp-muted);">(${flats})</span></div></div>
          <div class="mp-tile"><div class="label">Top Gainer</div><div class="value mp-strong">${topGainer ? `${escHtml(topGainer.ticker)} +${topGainer.chg.toFixed(2)}%` : "—"}</div></div>
          <div class="mp-tile"><div class="label">Top Loser</div><div class="value mp-weak">${topLoser ? `${escHtml(topLoser.ticker)} ${topLoser.chg.toFixed(2)}%` : "—"}</div></div>
          <div class="mp-tile"><div class="label">Below 200-DMA</div><div class="value mp-neutral">${below200}</div></div>
        </div>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:8px;">
          <div style="background:rgba(239,68,68,0.08);border:1px solid rgba(239,68,68,0.28);border-radius:10px;padding:8px 10px;">
            <div style="font-size:11px;font-weight:700;color:var(--mp-danger);margin-bottom:5px;">🚨 Risk / Negative Watch (${negItems.length})</div>
            <div style="display:flex;flex-wrap:wrap;gap:5px;">
              ${negItems.slice(0, 10).map((i) => `<button type="button" class="mp-icon-btn mp-pick-stock" data-sym="${escHtml(i.ticker)}" data-comp="${escHtml(i.company)}">${escHtml(i.ticker)}</button>`).join("") || `<span style="font-size:11.5px;color:var(--mp-muted);">None</span>`}
            </div>
          </div>
          <div style="background:rgba(16,185,129,0.08);border:1px solid rgba(16,185,129,0.28);border-radius:10px;padding:8px 10px;">
            <div style="font-size:11px;font-weight:700;color:var(--mp-accent);margin-bottom:5px;">🟢 High-GARP / Tailwinds (${buyItems.length})</div>
            <div style="display:flex;flex-wrap:wrap;gap:5px;">
              ${buyItems.slice(0, 10).map((i) => `<button type="button" class="mp-icon-btn mp-pick-stock" data-sym="${escHtml(i.ticker)}" data-comp="${escHtml(i.company)}">${escHtml(i.ticker)}</button>`).join("") || `<span style="font-size:11.5px;color:var(--mp-muted);">None</span>`}
            </div>
          </div>
        </div>
      </div>

      <div class="mp-card">
        <div class="mp-card-title">
          <span>Equity Holdings Ledger (${filtered.length})</span>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <input id="mp-brief-filter-input" type="text" value="${escHtml(state.briefSearch)}" placeholder="Filter ticker/sector/news..." style="background:var(--mp-bg);border:1px solid var(--mp-border);color:var(--mp-text);border-radius:6px;padding:3px 8px;font-size:11.5px;width:165px;" />
            <select id="mp-brief-sort-select" style="background:var(--mp-bg);border:1px solid var(--mp-border);color:var(--mp-text);border-radius:6px;padding:3px 6px;font-size:11.5px;">
              <option value="garp-desc" ${state.briefSort === "garp-desc" ? "selected" : ""}>GARP ↓</option>
              <option value="garp-asc" ${state.briefSort === "garp-asc" ? "selected" : ""}>GARP ↑</option>
              <option value="peg-asc" ${state.briefSort === "peg-asc" ? "selected" : ""}>PEG ↑</option>
              <option value="chg-desc" ${state.briefSort === "chg-desc" ? "selected" : ""}>% Chg ↓</option>
              <option value="chg-asc" ${state.briefSort === "chg-asc" ? "selected" : ""}>% Chg ↑</option>
              <option value="alpha" ${state.briefSort === "alpha" ? "selected" : ""}>A–Z</option>
            </select>
            <button type="button" class="mp-icon-btn" id="mp-retry-classic-sync">↻ Sync Classic</button>
          </div>
        </div>
        <div style="display:flex;gap:5px;flex-wrap:wrap;margin-bottom:10px;">
          ${filterChips.map(([k, lbl]) => `<button type="button" class="mp-icon-btn mp-brief-chip" data-bfilter="${k}" style="${state.briefFilter === k ? "border-color:var(--mp-accent);color:var(--mp-accent);" : ""}">${escHtml(lbl)}</button>`).join("")}
        </div>
        <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(275px,1fr));gap:8px;max-height:620px;overflow-y:auto;">
          ${filtered.slice(0, 160).map((it) => {
            const cCls = (it.chg ?? 0) > 0 ? "mp-strong" : (it.chg ?? 0) < 0 ? "mp-weak" : "mp-neutral";
            const chgTxt = it.chg != null ? `${it.chg > 0 ? "+" : ""}${it.chg.toFixed(2)}%` : "—";
            const ltpTxt = it.ltp != null ? `₹${it.ltp.toLocaleString("en-IN")}` : "—";
            const cfoTxt = it.cfo != null ? `${Math.round(it.cfo * 100)}%` : "—";
            const pegTxt = it.peg != null ? Number(it.peg).toFixed(2) : "—";
            const flags = [
              it.capexHeavy ? "🏗️ Capex" : "",
              it.pledge != null && it.pledge >= 15 ? `🔒 ${it.pledge.toFixed(0)}%` : "",
              it.trend === "below-200" ? "⚠️ <200D" : (it.trend === "uptrend" ? "🚀 >200D" : ""),
            ].filter(Boolean).join(" · ");
            return `
              <div class="mp-tile mp-pick-stock" data-sym="${escHtml(it.ticker)}" data-comp="${escHtml(it.company)}" style="cursor:pointer;">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
                  <strong style="font-size:13px;">${escHtml(it.ticker)}</strong>
                  <span style="font-size:11px;padding:1px 6px;border-radius:999px;background:var(--mp-surface);border:1px solid var(--mp-border);">GARP ${it.garp != null ? it.garp : "—"}</span>
                </div>
                <div style="font-size:11px;color:var(--mp-muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escHtml(it.company)} · ${escHtml(it.sector)}</div>
                <div style="display:flex;justify-content:space-between;align-items:baseline;margin-top:5px;">
                  <span style="font-weight:700;font-size:13px;">${ltpTxt}</span>
                  <span class="${cCls}" style="font-size:12px;font-weight:700;">${chgTxt}</span>
                </div>
                <div style="display:flex;justify-content:space-between;font-size:10.5px;color:var(--mp-muted);margin-top:4px;">
                  <span>PEG ${pegTxt} · CFO ${cfoTxt}</span>
                  <span>${escHtml(flags)}</span>
                </div>
                ${it.headline ? `<div style="font-size:11px;color:var(--mp-muted);margin-top:5px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;">${escHtml(it.headline)}</div>` : ""}
              </div>
            `;
          }).join("")}
        </div>
      </div>
    `;
  }

  function renderChartsTab() {
    const items = state.portfolioItems || [];
    const totalInv = items.reduce((a, b) => a + (b.invested || 0), 0);
    const totalCur = items.reduce((a, b) => a + (b.curVal || 0), 0);
    const totalPnl = totalCur - totalInv;

    const buckets = new Map();
    items.forEach((it) => {
      let k = it.sector || "Other";
      if (state.chartMode === "tier") k = it.tier || "Watch";
      else if (state.chartMode === "mcap") {
        const m = it.mcapCr;
        if (m == null) k = "MCap Not Fetched";
        else if (m > 100000) k = "Large Cap (>₹1L Cr)";
        else if (m >= 40000) k = "Mid Cap (₹40k–1L Cr)";
        else if (m >= 5000) k = "Small Cap (₹5k–40k Cr)";
        else k = "Micro Cap (<₹5k Cr)";
      } else if (state.chartMode === "hightailwind") {
        const hi = window.HIGH_TAILWIND_SECTORS && window.HIGH_TAILWIND_SECTORS.has(it.sector);
        const md = window.MOD_TAILWIND_SECTORS && window.MOD_TAILWIND_SECTORS.has(it.sector);
        k = hi ? "High Tailwind" : (md ? "Moderate Tailwind" : "Cyclical / Other");
      }
      const cur = buckets.get(k) || { name: k, count: 0, val: 0, pnl: 0 };
      cur.count += 1;
      cur.val += it.curVal || it.invested || 0;
      cur.pnl += it.pnl || 0;
      buckets.set(k, cur);
    });

    const rows = Array.from(buckets.values()).sort((a, b) => b.val - a.val);
    const maxVal = Math.max(1, ...rows.map((r) => r.val));

    return `
      <div class="mp-card">
        <div class="mp-card-title">
          <span>Equity Allocation &amp; P&amp;L Breakdown</span>
          <div style="display:flex;gap:5px;flex-wrap:wrap;">
            ${[["mcap", "Market Cap"], ["sector", "By Sector"], ["tier", "By Tier"], ["hightailwind", "Tailwinds"]].map(([m, lbl]) =>
              `<button type="button" class="mp-icon-btn mp-chart-mode" data-cmode="${m}" style="${state.chartMode === m ? "border-color:var(--mp-accent);color:var(--mp-accent);" : ""}">${lbl}</button>`
            ).join("")}
          </div>
        </div>
        <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin-bottom:12px;">
          <div class="mp-tile"><div class="label">Invested</div><div class="value">₹${Math.round(totalInv).toLocaleString("en-IN")}</div></div>
          <div class="mp-tile"><div class="label">Current Value</div><div class="value">₹${Math.round(totalCur).toLocaleString("en-IN")}</div></div>
          <div class="mp-tile"><div class="label">Unrealized P&amp;L</div><div class="value ${totalPnl >= 0 ? "mp-strong" : "mp-weak"}">${totalPnl >= 0 ? "+" : ""}₹${Math.round(totalPnl).toLocaleString("en-IN")}</div></div>
        </div>
        <div style="display:flex;flex-direction:column;gap:7px;">
          ${rows.map((r) => {
            const pct = Math.max(2, (r.val / maxVal) * 100);
            return `
              <div style="display:grid;grid-template-columns:190px minmax(0,1fr) 90px;gap:8px;align-items:center;font-size:12px;">
                <span style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;"><strong>${escHtml(r.name)}</strong> (${r.count})</span>
                <div style="height:10px;background:var(--mp-bg);border-radius:999px;overflow:hidden;border:1px solid var(--mp-border);">
                  <div style="height:100%;width:${pct.toFixed(1)}%;background:var(--mp-accent);"></div>
                </div>
                <span style="text-align:right;font-weight:700;">₹${Math.round(r.val).toLocaleString("en-IN")}</span>
              </div>
            `;
          }).join("")}
        </div>
      </div>
    `;
  }

  function renderSupabaseTab() {
    const snaps = Array.isArray(state.sbData?.snapshots) ? state.sbData.snapshots : [];
    const quarters = Array.isArray(state.sbData?.quarters) ? state.sbData.quarters : [];
    const latestBySym = new Map();
    snaps.forEach((s) => {
      const sym = cleanTicker(s.ticker);
      if (sym && !latestBySym.has(sym)) latestBySym.set(sym, s);
    });

    const rows = Array.from(latestBySym.values()).map((s) => {
      const sym = cleanTicker(s.ticker);
      const isCore = Boolean(window.CORE_COMPOUNDERS_SET && window.CORE_COMPOUNDERS_SET.has(sym));
      const qList = quarters.filter((q) => cleanTicker(q.ticker) === sym);
      const latestQ = qList[0] || {};
      const pat = latestQ.pat_growth_yoy != null ? Number(latestQ.pat_growth_yoy) : null;
      return { sym, isCore, garp: s.garp_score, dist200: s.dist_200d_pct, ltp: s.ltp, pat };
    }).filter((r) => {
      if (state.sbStyle === "core") return r.isCore;
      if (state.sbStyle === "cyclical") return !r.isCore;
      if (state.sbStyle === "laggards") return r.pat != null && r.pat < 12;
      if (state.sbStyle === "accelerating") return r.pat != null && r.pat >= 20;
      return true;
    }).sort((a, b) => (b.garp ?? -1) - (a.garp ?? -1));

    return `
      <div class="mp-card">
        <div class="mp-card-title">
          <span>Supabase Lab (${rows.length} stocks · ${quarters.length} quarter rows)</span>
          <div style="display:flex;gap:5px;flex-wrap:wrap;">
            ${[["all", "All"], ["core", "Core"], ["cyclical", "Cyclical"], ["laggards", "<12%"], ["accelerating", "Accel"]].map(([k, lbl]) =>
              `<button type="button" class="mp-icon-btn mp-sb-style" data-sbstyle="${k}" style="${state.sbStyle === k ? "border-color:var(--mp-accent);color:var(--mp-accent);" : ""}">${lbl}</button>`
            ).join("")}
            <button type="button" class="mp-icon-btn" id="mp-sb-reload-btn">↻ Reload</button>
          </div>
        </div>
        <div style="max-height:540px;overflow:auto;font-size:12px;">
          ${rows.slice(0, 120).map((r) => `
            <div class="mp-pick-stock" data-sym="${escHtml(r.sym)}" data-comp="${escHtml(r.sym)}" style="display:grid;grid-template-columns:110px 80px 80px 90px 1fr;gap:8px;padding:7px 8px;border-bottom:1px solid var(--mp-border);cursor:pointer;">
              <strong>${escHtml(r.sym)}</strong>
              <span>GARP ${r.garp ?? "—"}</span>
              <span>${r.pat != null ? r.pat.toFixed(1) + "%" : "—"}</span>
              <span>${r.dist200 != null ? (r.dist200 > 0 ? "+" : "") + Number(r.dist200).toFixed(1) + "%" : "—"}</span>
              <span style="text-align:right;color:var(--mp-muted);">${r.isCore ? "Core" : "Cyclical"} · ${r.ltp != null ? "₹" + Number(r.ltp).toFixed(1) : "—"}</span>
            </div>
          `).join("") || `<div class="quiet">Loading Supabase analytics…</div>`}
        </div>
      </div>
    `;
  }

  function renderFundamentalsTab() {
    const f = state.fundamentals || {};
    const q = state.quote || {};
    const chg = q.change_pct;
    const chgCls = chg > 0 ? "mp-strong" : chg < 0 ? "mp-weak" : "mp-neutral";
    const headline = state.news[0]?.title || "No recent headlines loaded for this symbol.";
    const cfoPct = f.cfo_to_ebitda != null ? Math.round(Number(f.cfo_to_ebitda) * 100) : null;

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
          </div>
        </div>
      </div>
      <div class="mp-card">
        <h3 class="mp-card-title">Ratio &amp; Valuation Metrics</h3>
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
    `;
  }

  function renderMainContent() {
    if (state.activeTab === "brief") return renderDailyBriefTab();
    if (state.activeTab === "charts") return renderChartsTab();
    if (state.activeTab === "supabase") return renderSupabaseTab();
    if (state.activeTab === "overlap") {
      return `
        <div class="mp-card">
          <h3 class="mp-card-title">Mutual Funds Tab (Deferred)</h3>
          <p style="font-size:13px;color:var(--mp-muted);margin:0;">
            Equity parity is active in Pulse Pro. Switch to <strong>Classic UI</strong> for full Mutual Funds holdings &amp; overlap tools until the MF v2 pass.
          </p>
        </div>
      `;
    }
    return renderFundamentalsTab();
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
          <button type="button" class="mp-nav-btn ${state.activeTab === "brief" ? "active" : ""}" data-tab="brief">📰 <span class="lbl">Daily Brief</span></button>
          <button type="button" class="mp-nav-btn ${state.activeTab === "stocks" ? "active" : ""}" data-tab="stocks">📈 <span class="lbl">Fundamentals</span></button>
          <button type="button" class="mp-nav-btn ${state.activeTab === "charts" ? "active" : ""}" data-tab="charts">📊 <span class="lbl">Charts</span></button>
          <button type="button" class="mp-nav-btn ${state.activeTab === "supabase" ? "active" : ""}" data-tab="supabase">✦ <span class="lbl">Supabase Lab</span></button>
          <button type="button" class="mp-nav-btn ${state.activeTab === "overlap" ? "active" : ""}" data-tab="overlap">🧩 <span class="lbl">MF (Next)</span></button>
        </aside>

        <main class="mp-main">${renderMainContent()}</main>

        <aside class="mp-insights">
          <div style="display:flex;align-items:center;justify-content:space-between;">
            <strong style="font-size:13px;color:var(--mp-accent);">AI Fundamental Analysis</strong>
            <button type="button" class="mp-icon-btn" id="mp-gen-ai-btn">✨ ${b ? "Regen" : "Generate"}</button>
          </div>
          <div class="mp-ai-block"><h4>Business Summary</h4><div>${escHtml(b?.business_summary || "Click Generate for a 1-minute Thesis-Check.")}</div></div>
          <div class="mp-ai-block"><h4>What Changed (${escHtml(b?.news_materiality || "—")})</h4><div>${escHtml(b?.what_changed || "—")}</div></div>
          <div class="mp-ai-block"><h4>Key Watchpoint</h4><div>${escHtml(b?.key_watchpoint || "—")}</div></div>
        </aside>

        <nav class="mp-bottom-nav">
          <button type="button" class="${state.activeTab === "brief" ? "active" : ""}" data-tab="brief"><span>📰</span><span>Brief</span></button>
          <button type="button" class="${state.activeTab === "stocks" ? "active" : ""}" data-tab="stocks"><span>📈</span><span>Stock</span></button>
          <button type="button" class="${state.activeTab === "charts" ? "active" : ""}" data-tab="charts"><span>📊</span><span>Charts</span></button>
          <button type="button" class="${state.activeTab === "supabase" ? "active" : ""}" data-tab="supabase"><span>✦</span><span>Lab</span></button>
        </nav>
      </div>
    `;

    v2El.querySelector("#mp-search-form")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const val = v2El.querySelector("#mp-search-input")?.value;
      if (val) { state.activeTab = "stocks"; loadStock(val, val); }
    });
    v2El.querySelector("#mp-toggle-insights")?.addEventListener("click", () => { state.insightsOpen = !state.insightsOpen; renderShell(); });
    v2El.querySelector("#mp-gen-ai-btn")?.addEventListener("click", generateBriefing);
    v2El.querySelector("#mp-refresh-cues-btn")?.addEventListener("click", loadGlobalCues);
    v2El.querySelector("#mp-sb-reload-btn")?.addEventListener("click", loadSupabaseLab);
    v2El.querySelector("#mp-retry-classic-sync")?.addEventListener("click", () => { hydrateFromClassicState(); renderShell(); });

    v2El.querySelectorAll("[data-tab]").forEach((btn) => {
      btn.addEventListener("click", () => { state.activeTab = btn.getAttribute("data-tab"); renderShell(); });
    });
    v2El.querySelectorAll(".mp-pick-stock").forEach((el) => {
      el.addEventListener("click", () => {
        const sym = el.getAttribute("data-sym");
        const comp = el.getAttribute("data-comp") || sym;
        if (sym) { state.activeTab = "stocks"; loadStock(sym, comp); }
      });
    });
    v2El.querySelectorAll(".mp-brief-chip").forEach((btn) => {
      btn.addEventListener("click", () => { state.briefFilter = btn.getAttribute("data-bfilter") || "all"; renderShell(); });
    });
    v2El.querySelectorAll(".mp-chart-mode").forEach((btn) => {
      btn.addEventListener("click", () => { state.chartMode = btn.getAttribute("data-cmode") || "mcap"; renderShell(); });
    });
    v2El.querySelectorAll(".mp-sb-style").forEach((btn) => {
      btn.addEventListener("click", () => { state.sbStyle = btn.getAttribute("data-sbstyle") || "all"; renderShell(); });
    });
    v2El.querySelector("#mp-brief-sort-select")?.addEventListener("change", (e) => { state.briefSort = e.target.value; renderShell(); });
    v2El.querySelector("#mp-brief-filter-input")?.addEventListener("input", (e) => { state.briefSearch = e.target.value; renderShell(); });
  }

  window.MorningLedgerV2 = {
    applyUiVersion,
    loadStock,
    setPortfolio: (rows) => {
      if (Array.isArray(rows) && rows.length) {
        hydrateFromClassicState();
        const bySym = new Map(state.portfolioItems.map((x) => [x.ticker, x]));
        rows.forEach((r) => {
          const t = cleanTicker(r.ticker || r.symbol);
          if (!t) return;
          const prev = bySym.get(t) || { ticker: t, company: t, sector: "Other", tier: "Watch", qty: 0, avgPrice: 0, invested: 0, curVal: 0, pnl: 0, articles: [] };
          const ltp = r.last_price ?? r.ltp ?? prev.ltp;
          const qty = Number(r.qty ?? prev.qty ?? 0) || 0;
          const avgPrice = Number(r.avgPrice ?? prev.avgPrice ?? 0) || 0;
          const invested = qty * avgPrice;
          const curVal = qty > 0 && ltp != null ? qty * Number(ltp) : prev.curVal;
          bySym.set(t, {
            ...prev,
            company: r.company || r.company_name || prev.company,
            ltp: ltp != null ? Number(ltp) : null,
            chg: r.change_pct ?? prev.chg,
            dma200: r.dma_200 ?? prev.dma200,
            garp: r.garp_score ?? r.garp ?? prev.garp,
            peg: r.peg_ratio ?? prev.peg,
            pat: r.pat_growth_yoy ?? prev.pat,
            rev: r.revenue_growth_yoy ?? prev.rev,
            cfo: r.cfo_to_ebitda ?? prev.cfo,
            sentiment: String(r.sentiment || prev.sentiment || "neutral").toLowerCase(),
            headline: r.headline || r.articles?.[0]?.title || prev.headline,
            articles: Array.isArray(r.articles) && r.articles.length ? r.articles : prev.articles,
            invested,
            curVal,
            pnl: qty > 0 && ltp != null ? curVal - invested : prev.pnl,
          });
        });
        state.portfolioItems = Array.from(bySym.values());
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
