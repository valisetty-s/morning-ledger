/* supabase_client.js — Independent persistence & analytics engine */
(function() {
  function getActiveStocksList() {
    if (typeof Store !== 'undefined' && Store && typeof Store.getStocks === 'function') {
      return Store.getStocks();
    }
    const profile = localStorage.getItem('ml_active_profile') || 'self';
    const raw = localStorage.getItem(`ml_stocks_${profile}`) || (profile === 'self' ? localStorage.getItem('ml_stocks') : null);
    if (!raw) return [];
    try { return JSON.parse(raw); } catch (e) { return []; }
  }

  function getActiveSavedScores() {
    if (typeof getSavedGarpScores === 'function') {
      return getSavedGarpScores();
    }
    const profile = localStorage.getItem('ml_active_profile') || 'self';
    const raw = localStorage.getItem(`ml_garp_scores_${profile}`) || localStorage.getItem('ml_garp_scores') || '{}';
    try { return JSON.parse(raw); } catch (e) { return {}; }
  }

  function getActiveNewsCache() {
    if (typeof newsData !== 'undefined' && newsData && Array.isArray(newsData.results)) {
      return newsData;
    }
    if (typeof Store !== 'undefined' && Store && typeof Store.getCache === 'function') {
      const c = Store.getCache();
      if (c && Array.isArray(c.results)) return c;
    }
    const profile = localStorage.getItem('ml_active_profile') || 'self';
    const raw = localStorage.getItem(`ml_news_cache_${profile}`) || localStorage.getItem('ml_news_cache') || '{}';
    try { return JSON.parse(raw); } catch (e) { return {}; }
  }

  function cleanSym(sym) {
    if (!sym) return '';
    if (typeof getCleanTicker === 'function') return getCleanTicker(sym).toUpperCase();
    return String(sym).trim().replace(/-(BE|SM|IL|BL|N1|N2)$/i, '').replace(/[\s\-_]BE$/i, '').trim().toUpperCase();
  }

  function nowIstIso() {
    const now = new Date();
    const istOffsetMs = 5.5 * 60 * 60 * 1000;
    const istDate = new Date(now.getTime() + istOffsetMs);
    const pad = (n) => String(n).padStart(2, '0');
    const yyyy = istDate.getUTCFullYear();
    const mm = pad(istDate.getUTCMonth() + 1);
    const dd = pad(istDate.getUTCDate());
    const hh = pad(istDate.getUTCHours());
    const mi = pad(istDate.getUTCMinutes());
    const ss = pad(istDate.getUTCSeconds());
    const ms = String(istDate.getUTCMilliseconds()).padStart(3, '0');
    return `${yyyy}-${mm}-${dd}T${hh}:${mi}:${ss}.${ms}+05:30`;
  }

  window.SupabaseSyncEngine = {
    async syncAuditResults(stocksList, savedScores) {
      const backendUrl = (typeof getBackendUrl === 'function' ? getBackendUrl() : (localStorage.getItem('ml_kite_backend_url') || '')).trim().replace(/\/$/, '');
      const effectiveStocks = Array.isArray(stocksList) && stocksList.length > 0 ? stocksList : getActiveStocksList();
      const scores = (savedScores && typeof savedScores === 'object') ? savedScores : getActiveSavedScores();

      if (!backendUrl) return { status: 'error', error: 'Backend URL not configured' };
      if (!Array.isArray(effectiveStocks) || effectiveStocks.length === 0) return { status: 'error', error: 'No stocks found' };

      const cache = getActiveNewsCache();
      const resultsMap = new Map();
      if (cache && Array.isArray(cache.results)) {
        cache.results.forEach(r => {
          resultsMap.set(r.ticker, r);
          const c = cleanSym(r.ticker);
          if (c) resultsMap.set(c, r);
        });
      }

      const todayStr = new Intl.DateTimeFormat('en-CA', {
        timeZone: 'Asia/Kolkata',
        year: 'numeric',
        month: '2-digit',
        day: '2-digit'
      }).format(new Date());
      const createdAtIst = nowIstIso();

      const dailyRecords = [];
      function clampNum62(val) {
        if (val == null || val === '') return null;
        const n = Number(val);
        if (!Number.isFinite(n)) return null;
        if (n > 9999.99) return 9999.99;
        if (n < -9999.99) return -9999.99;
        return Number(n.toFixed(2));
      }

      const quarterlyRecords = [];

      for (const row of effectiveStocks) {
        const ticker = row[0];
        const company = row[1];
        const tier = row[2];
        if (!ticker) continue;
        const cleanT = cleanSym(ticker);
        const entry = resultsMap.get(ticker) || resultsMap.get(cleanT);
        const q = entry && entry.quote ? entry.quote : null;

        let fund = null;
        if (typeof getCachedFundamentals === 'function') {
          fund = getCachedFundamentals(cleanT) || getCachedFundamentals(ticker);
        }
        if (!fund) {
          try {
            const rawF = localStorage.getItem(`ml_fund_${cleanT}`) || localStorage.getItem(`ml_fund_${ticker}`);
            if (rawF) fund = JSON.parse(rawF).fundamentals;
          } catch (e) {}
        }

        const scoreObj = scores[ticker] || scores[cleanT];
        const garpScore = scoreObj && scoreObj.score != null ? Number(scoreObj.score) : null;

        const ltp = q && q.last_price != null ? Number(q.last_price) : null;
        const dma50 = q && q.dma_50 != null ? Number(q.dma_50) : null;
        const dma200 = q && q.dma_200 != null ? Number(q.dma_200) : null;

        const dist50 = (ltp != null && dma50) ? Number((((ltp - dma50) / dma50) * 100).toFixed(2)) : null;
        const dist200 = (ltp != null && dma200) ? Number((((ltp - dma200) / dma200) * 100).toFixed(2)) : null;

        let trend = 'neutral';
        if (ltp != null && dma200 != null && ltp < dma200) trend = 'below-200';
        else if (ltp != null && dma50 != null && ltp < dma50) trend = 'dip-buy';
        else if (ltp != null && q && q.dma_20 != null && dma50 != null && ltp >= q.dma_20 && ltp >= dma50) trend = 'uptrend';

        let signalLabel = null;
        if (typeof getActionSignal === 'function' && entry) {
          const sig = getActionSignal(entry, scores);
          if (sig) signalLabel = sig.label;
        }

        const pegVal = fund ? (fund.pegRatio != null ? fund.pegRatio : fund.peg_ratio) : null;
        const debtEqVal = fund
          ? (fund.debt_ratio != null
              ? Number(Number(fund.debt_ratio).toFixed(2))
              : (fund.debt_to_equity != null
                  ? Number((Number(fund.debt_to_equity) > 1 ? Number(fund.debt_to_equity) / 100 : Number(fund.debt_to_equity)).toFixed(2))
                  : null))
          : null;
        const pledgeVal = (typeof getPromoterPledgePct === 'function') ? getPromoterPledgePct(fund) : null;
        const missingFundBool = (!fund && garpScore == null) || Boolean(scoreObj && scoreObj.missing_fundamentals === true) || (!fund && Boolean(scoreObj && scoreObj.status === 'MISSING_FUNDAMENTALS'));

        // 1. Daily Snapshot record
        dailyRecords.push({
          ticker: cleanT,
          snapshot_date: todayStr,
          company: company || cleanT,
          tier: tier || 'Watch',
          ltp: ltp,
          change_pct: q && q.change_pct != null ? Number(q.change_pct) : null,
          volume: q && q.volume != null ? Number(q.volume) : null,
          volume_vs_avg_pct: q && q.volume_vs_avg_pct != null ? Number(q.volume_vs_avg_pct) : null,
          trailing_pe: fund && fund.trailing_pe != null ? Number(fund.trailing_pe) : null,
          peg_ratio: pegVal != null ? Number(pegVal) : null,
          price_to_book: fund && fund.price_to_book != null ? Number(fund.price_to_book) : null,
          dma_20: q && q.dma_20 != null ? Number(q.dma_20) : null,
          dma_50: dma50,
          dma_200: dma200,
          dist_50d_pct: dist50,
          dist_200d_pct: dist200,
          trend: trend,
          garp_score: garpScore,
          missing_fundamentals: missingFundBool,
          action_signal: signalLabel,
          debt_to_equity: debtEqVal,
          cfo_to_ebitda: fund && fund.cfo_to_ebitda != null ? Number(fund.cfo_to_ebitda) : null,
          cwip_ratio: fund && fund.cwip_ratio != null ? Number(fund.cwip_ratio) : null,
          fixed_asset_ratio: fund && fund.fixed_asset_ratio != null ? Number(fund.fixed_asset_ratio) : null,
          promoter_pledge_pct: pledgeVal != null ? Number(pledgeVal) : null,
          last_garp_audit_time: garpScore != null ? createdAtIst : null,
          created_at: createdAtIst
        });

        // 2. Quarterly Records (Screener returns quarterly_records; support quarters fallback too)
        const qSourceList = (fund && Array.isArray(fund.quarterly_records) && fund.quarterly_records.length > 0)
          ? fund.quarterly_records
          : ((fund && Array.isArray(fund.quarters) && fund.quarters.length > 0) ? fund.quarters : []);

        if (qSourceList.length > 0) {
          qSourceList.forEach(qr => {
            if (qr.quarter_period) {
              quarterlyRecords.push({
                ticker: cleanT,
                quarter_period: qr.quarter_period,
                revenue_growth_yoy: clampNum62(qr.revenue_growth_yoy),
                pat_growth_yoy: clampNum62(qr.pat_growth_yoy),
                opm_pct: clampNum62(qr.opm_pct),
                roce_pct: clampNum62(qr.roce_pct),
                order_book_cr: (fund && fund.order_book_cr != null) ? Number(fund.order_book_cr) : (qr.order_book_cr != null ? Number(qr.order_book_cr) : null),
                book_to_bill: (fund && fund.book_to_bill != null) ? Number(fund.book_to_bill) : (qr.book_to_bill != null ? Number(qr.book_to_bill) : null),
                reported_date: todayStr,
                created_at: createdAtIst
              });
            }
          });
        }
      }

      const auditMetadataRecords = dailyRecords.map(rec => ({
        ticker: rec.ticker,
        missing_fundamentals: Boolean(rec.missing_fundamentals),
        garp_score: rec.garp_score,
        last_garp_audit_time: rec.last_garp_audit_time || createdAtIst
      }));

      try {
        console.log(`[SupabaseSync] Sending ${dailyRecords.length} daily snapshots, ${quarterlyRecords.length} quarterly records & ${auditMetadataRecords.length} audit metadata rows...`);
        const resp = await fetch(`${backendUrl}/api/supabase/snapshot`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            records: dailyRecords,
            quarterly_records: quarterlyRecords,
            audit_metadata: auditMetadataRecords
          })
        });
        const resData = await resp.json();
        console.log('[SupabaseSync] Response:', resData);
        if (!resp.ok) {
          return { status: 'error', error: resData.error || `HTTP ${resp.status}` };
        }
        return {
          status: 'success',
          count: dailyRecords.length,
          quarterly_count: quarterlyRecords.length
        };
      } catch (err) {
        console.warn('[SupabaseSync] Error sending snapshot:', err);
        return { status: 'error', error: err && err.message ? err.message : String(err) };
      }
    },

async syncSingleStock(ticker, garpScore) {
      const cleanT = cleanSym(ticker);
      const scores = getActiveSavedScores();
      if (garpScore != null) {
        scores[cleanT] = { score: Number(garpScore) };
        scores[ticker] = { score: Number(garpScore) };
      }
      const stocks = getActiveStocksList();
      const match = stocks.find(([sym]) => cleanSym(sym) === cleanT || sym.toUpperCase() === ticker.toUpperCase());
      const stockRow = match || [cleanT, cleanT, 'Watch', 0, 0];
      return this.syncAuditResults([stockRow], scores);
    },

    async pushExistingToSupabase() {
      return this.syncAuditResults(getActiveStocksList(), getActiveSavedScores());
    }
  };
})();
