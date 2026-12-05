/* supabase_client.js — Independent persistence & analytics engine */
(function() {
  window.SupabaseSyncEngine = {
    async syncAuditResults(stocksList, savedScores) {
      const backendUrl = localStorage.getItem('ml_kite_backend_url') || '';
      if (!backendUrl || !Array.isArray(stocksList) || stocksList.length === 0) return;

      const cache = JSON.parse(localStorage.getItem('ml_news_cache_' + (localStorage.getItem('ml_active_profile') || 'self')) || '{}');
      const resultsMap = new Map();
      if (cache && Array.isArray(cache.results)) {
        cache.results.forEach(r => resultsMap.set(r.ticker, r));
      }

      const todayStr = new Intl.DateTimeFormat('en-CA', {
        timeZone: 'Asia/Kolkata',
        year: 'numeric',
        month: '2-digit',
        day: '2-digit'
      }).format(new Date());

      const records = [];

      for (const [ticker, company, tier] of stocksList) {
        const cleanT = ticker.replace(/-(BE|SM|IL|BL|N1|N2)$/i, '');
        const entry = resultsMap.get(ticker) || resultsMap.get(cleanT);
        const q = entry && entry.quote ? entry.quote : null;

        // Pull cached fundamentals
        let fund = null;
        try {
          const rawF = localStorage.getItem(`ml_fund_${cleanT}`);
          if (rawF) fund = JSON.parse(rawF).fundamentals;
        } catch (e) {}

        const scoreObj = savedScores[ticker] || savedScores[cleanT];
        const garpScore = scoreObj ? scoreObj.score : null;

        const ltp = q && q.last_price != null ? Number(q.last_price) : null;
        const dma50 = q && q.dma_50 != null ? Number(q.dma_50) : null;
        const dma200 = q && q.dma_200 != null ? Number(q.dma_200) : null;

        const dist50 = (ltp && dma50) ? Number((((ltp - dma50) / dma50) * 100).toFixed(2)) : null;
        const dist200 = (ltp && dma200) ? Number((((ltp - dma200) / dma200) * 100).toFixed(2)) : null;

        // Classify trend
        let trend = 'neutral';
        if (dma200 != null && ltp < dma200) trend = 'below-200';
        else if (dma50 != null && ltp < dma50) trend = 'dip-buy';
        else if (q && q.dma_20 != null && dma50 != null && ltp >= q.dma_20 && ltp >= dma50) trend = 'uptrend';

        let signalLabel = null;
        if (typeof getActionSignal === 'function' && entry) {
          const sig = getActionSignal(entry, savedScores);
          if (sig) signalLabel = sig.label;
        }

        records.push({
          ticker: cleanT,
          snapshot_date: todayStr,
          company: company || cleanT,
          tier: tier || 'Watch',
          ltp: ltp,
          change_pct: q && q.change_pct != null ? Number(q.change_pct) : null,
          volume: q && q.volume != null ? Number(q.volume) : null,
          volume_vs_avg_pct: q && q.volume_vs_avg_pct != null ? Number(q.volume_vs_avg_pct) : null,
          trailing_pe: fund && fund.trailing_pe != null ? Number(fund.trailing_pe) : null,
          peg_ratio: fund && (fund.pegRatio || fund.peg_ratio) != null ? Number(fund.pegRatio || fund.peg_ratio) : null,
          price_to_book: fund && fund.price_to_book != null ? Number(fund.price_to_book) : null,
          dma_20: q && q.dma_20 != null ? Number(q.dma_20) : null,
          dma_50: dma50,
          dma_200: dma200,
          dist_50d_pct: dist50,
          dist_200d_pct: dist200,
          trend: trend,
          garp_score: garpScore,
          action_signal: signalLabel,
          cfo_to_ebitda: fund && fund.cfo_to_ebitda != null ? Number(fund.cfo_to_ebitda) : null,
          cwip_ratio: fund && fund.cwip_ratio != null ? Number(fund.cwip_ratio) : null,
          fixed_asset_ratio: fund && fund.fixed_asset_ratio != null ? Number(fund.fixed_asset_ratio) : null,
          promoter_pledge_pct: (function() {
            if (typeof getPromoterPledgePct === 'function') return getPromoterPledgePct(fund);
            return null;
          })()
        });
      }

      // Non-blocking fire-and-forget sync
      try {
        fetch(`${backendUrl}/api/supabase/snapshot`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ records })
        }).catch(() => {});
      } catch (err) {}
    }
  };
})();