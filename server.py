"""
server.py — The Morning Ledger's backend

Endpoints:
1. POST /api/kite/exchange — Completes Kite Connect OAuth (multi-profile).
2. GET /api/groww/holdings — Fetches Groww holdings (multi-profile).
3. GET /api/news — Fetches Google News RSS for one company.
4. GET /api/quotes — Returns live price and % change from Yahoo Finance.
5. GET /api/fundamentals — Returns trailing PE, P/B, Debt, ROCE, OPM, CFO/EBITDA, Capex/CWIP.
6. GET /api/fundamentals/roce — Returns ROCE & Debt Ratio calculated from balance sheets.
7. GET /api/market/global-cues — Overnight macro cues synthesized by Gemini.
8. POST /api/ai/briefing — Single-stock 1-minute AI briefing using Gemini.
"""

import hashlib
import os
import logging
import sys
import json
import time
import re
from concurrent.futures import ThreadPoolExecutor, TimeoutError as FuturesTimeoutError
from urllib.parse import quote
from datetime import datetime, timedelta, timezone

import feedparser
import requests
import yfinance as yf
from flask import Flask, jsonify, request
from flask_cors import CORS
from bs4 import BeautifulSoup

import supabase_service

logging.basicConfig(
    level=logging.DEBUG,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s',
    handlers=[
        logging.StreamHandler(sys.stdout),
        logging.FileHandler('/tmp/morning-ledger.log', mode='a')
    ]
)
logger = logging.getLogger(__name__)

app = Flask(__name__)
CORS(
    app,
    resources={r"/api/*": {"origins": "*"}},
    allow_headers=["Content-Type", "Authorization", "X-Kite-Version"],
    methods=["GET", "POST", "PUT", "DELETE", "OPTIONS"],
)

KITE_API_KEY = os.environ.get("KITE_API_KEY", "").strip()
KITE_API_SECRET = os.environ.get("KITE_API_SECRET", "").strip()
GEMINI_API_KEY = os.environ.get("GEMINI_API_KEY", "").strip()

KITE_SESSION_TOKEN_URL = "https://api.kite.trade/session/token"
KITE_HOLDINGS_URL = "https://api.kite.trade/portfolio/holdings"
KITE_MF_HOLDINGS_URL = "https://api.kite.trade/mf/holdings"

# Benchmark constituent holdings for popular Indian small-cap and core mutual funds
KNOWN_MF_CONSTITUENTS = {}

# In-memory session store per profile: { "self": {"access_token": ..., "api_key": ...}, "wife": ... }
profile_sessions = {}

# Ticker/Slug mappings for Screener & BSE
SCREENER_SYMBOL_OVERRIDES = {
    "VIKRAMTH": "530477",
    "VIKRAMTHERMO": "530477",
    "STLTECH-BE": "STLTECH",
    "QPOWER-BE": "544158",
    "MILKYMIST-BE": "MILKYMIST",
}


def _normalize_profile(raw_profile):
    p = (raw_profile or "self").strip().lower()
    if p in ("spouse", "wife", "deepthi"):
        return "wife"
    if p in ("self", "satish"):
        return "self"
    return re.sub(r"[^a-z0-9_-]", "_", p) or "self"


def _resolve_kite_credentials(profile="self"):
    p_norm = _normalize_profile(profile)
    p_upper = p_norm.upper()

    api_key = (
        os.environ.get(f"KITE_API_KEY_{p_upper}", "").strip()
        or (os.environ.get("KITE_API_KEY_SELF", "").strip() if p_norm == "self" else "")
        or KITE_API_KEY
    )
    api_secret = (
        os.environ.get(f"KITE_API_SECRET_{p_upper}", "").strip()
        or (os.environ.get("KITE_API_SECRET_SELF", "").strip() if p_norm == "self" else "")
        or KITE_API_SECRET
    )
    return p_norm, api_key, api_secret


NEWS_FETCH_HEADERS = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
                  "(KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36"
}

UNK_SOURCES = [
    "simply wall st", "zacks", "investorplace", "tipranks",
    "motley fool", "dsij", "dalal street investment journal",
    "tradingview", "goodreturns", "good returns", "scanx",
    "scanx.trade", "equitybulls", "capital market"
]

global_cues_cache = {"timestamp": 0, "data": None}
fundamentals_cache = {}  # { symbol: {"timestamp": float, "data": dict} }


def call_gemini(prompt):
    """
    Calls Gemini API with automatic model routing:
    Attempts primary gemini-3.8-flash, falls back to gemini-3.5-flash-lite on 503/timeout.
    """
    if not GEMINI_API_KEY:
        raise ValueError("GEMINI_API_KEY environment variable is missing on backend")

    payload = {
        "contents": [{"parts": [{"text": prompt}]}],
        "generationConfig": {
            "temperature": 0.2,
            "responseMimeType": "application/json"
        }
    }

    endpoints = [
        ("gemini-3.8-flash", f"https://generativelanguage.googleapis.com/v1beta/models/gemini-3.8-flash:generateContent?key={GEMINI_API_KEY}", 35),
        ("gemini-3.5-flash-lite", f"https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key={GEMINI_API_KEY}", 25)
    ]

    last_error = None
    for model_name, url, timeout_secs in endpoints:
        logger.info(f"Attempting Gemini API using {model_name}...")
        try:
            resp = requests.post(url, json=payload, timeout=timeout_secs)

            if resp.status_code in (503, 429):
                logger.warning(f"{model_name} returned {resp.status_code}. Routing to fallback...")
                last_error = f"HTTP {resp.status_code}"
                continue

            data = resp.json()
            if resp.status_code != 200:
                logger.error(f"{model_name} error: {data}")
                last_error = str(data)
                continue

            return data["candidates"][0]["content"]["parts"][0]["text"]

        except (requests.exceptions.Timeout, requests.exceptions.ConnectionError) as e:
            logger.warning(f"Connection/Timeout on {model_name}: {e}. Routing to fallback...")
            last_error = str(e)
            continue
        except Exception as e:
            raise e

    raise Exception(f"All Gemini models unavailable. Last error: {last_error}")


@app.after_request
def add_cors_headers(response):
    origin = request.headers.get("Origin") or "*"
    response.headers["Access-Control-Allow-Origin"] = origin if origin != "null" else "*"
    response.headers["Vary"] = "Origin"
    response.headers["Access-Control-Allow-Headers"] = "Content-Type, Authorization, X-Kite-Version"
    response.headers["Access-Control-Allow-Methods"] = "GET, POST, PUT, DELETE, OPTIONS"
    return response


@app.route("/healthz", methods=["GET"])
def healthz():
    return jsonify({"status": "ok"})


@app.route("/logs", methods=["GET"])
def get_logs():
    try:
        tail = int(request.args.get("tail", 200))
        with open('/tmp/morning-ledger.log', 'r') as f:
            lines = f.readlines()
        recent_lines = lines[-tail:] if len(lines) > tail else lines
        return jsonify({
            "status": "ok",
            "total_lines": len(lines),
            "returned_lines": len(recent_lines),
            "logs": ''.join(recent_lines)
        })
    except FileNotFoundError:
        return jsonify({"status": "ok", "message": "Log file not yet created"})
    except Exception as e:
        return jsonify({"error": str(e)}), 500


@app.route("/api/market/global-cues", methods=["GET"])
def global_cues():
    global global_cues_cache
    if time.time() - global_cues_cache["timestamp"] < 1800 and global_cues_cache["data"]:
        return jsonify(global_cues_cache["data"])

    if not GEMINI_API_KEY:
        return jsonify({"error": "GEMINI_API_KEY is not configured on the backend"}), 500

    indices = {
        "USA_S&P500": "^GSPC",
        "USA_Nasdaq": "^IXIC",
        "Japan_Nikkei": "^N225",
        "China_HangSeng": "^HSI",
        "Korea_Kospi": "^KS11"
    }

    market_data = {}
    with ThreadPoolExecutor(max_workers=5) as pool:
        futures = {pool.submit(_fetch_one_quote, sym): name for name, sym in indices.items()}
        for fut in futures:
            name = futures[fut]
            try:
                res = fut.result()
                market_data[name] = res
            except Exception:
                market_data[name] = "Data unavailable"

    query = quote('"global markets" OR "US tech stocks" OR "Federal Reserve" when:1d')
    rss_url = f"https://news.google.com/rss/search?q={query}&hl=en-US&gl=US&ceid=US:en"
    news_titles = []
    try:
        resp = requests.get(rss_url, headers=NEWS_FETCH_HEADERS, timeout=10)
        parsed = feedparser.parse(resp.content)
        news_titles = [e.get("title") for e in parsed.entries[:5]]
    except Exception:
        pass

    prompt = f"Market Data Snapshots: {market_data}\nRecent Macro News: {news_titles}\n"
    prompt += """
You are an institutional macro equity strategist for Indian equity markets.
Analyze the provided global market closes and overnight headlines. Synthesize the cross-market spillover into Indian sectors.
Provide a JSON response EXACTLY matching this schema:
{
  "global_headlines": ["Concise bullet 1 on global theme", "Concise bullet 2"],
  "indian_impact": "Expected sentiment for Nifty opening and specific impacted sectors in 1 sentence.",
  "usa_market": "1 sentence S&P/Nasdaq recap.",
  "china_market": "1 sentence Hang Seng summary.",
  "japan_market": "1 sentence Nikkei summary.",
  "korea_market": "1 sentence KOSPI summary."
}
"""
    try:
        response_text = call_gemini(prompt)
        result = json.loads(response_text)
        final_data = {"status": "success", "cues": result}
        global_cues_cache["timestamp"] = time.time()
        global_cues_cache["data"] = final_data
        return jsonify(final_data)
    except Exception as e:
        logger.error(f"Global cues error: {str(e)}")
        return jsonify({"error": str(e)}), 500


@app.route("/api/ai/briefing", methods=["POST"])
def ai_briefing():
    body = request.get_json() or {}
    symbol = body.get("symbol", "").strip()
    company = body.get("company", "").strip()
    tier = body.get("tier", "Watch").strip()
    garp_score = body.get("garp_score")
    trend = body.get("trend", "unknown")
    action_signal = body.get("action_signal")
    fundamentals = body.get("fundamentals", {})
    news = body.get("news", [])

    if not GEMINI_API_KEY:
        return jsonify({"error": "GEMINI_API_KEY is not configured on the backend"}), 500

    fund_str = json.dumps(fundamentals) if fundamentals else "Live metrics unavailable"

    prompt = f"You are an institutional equity research assistant doing a fast Thesis-Check on Indian stock {company} ({symbol}).\n"
    prompt += f"Dashboard Signals: GARP Score={garp_score}/100 | Trend={trend} | Action Signal={action_signal or 'None'} | Tier={tier}\n"
    prompt += f"Screener Fundamentals: {fund_str}\n"
    prompt += "Recent News Headlines:\n"
    if news:
        for n in news[:5]:
            prompt += f"- {n.get('title')}\n"
    else:
        prompt += "- No recent headlines found.\n"

    prompt += """
Provide a structured JSON response EXACTLY matching this schema:
{
  "news_materiality": "HIGH or LOW",
  "business_summary": "1 concise sentence explaining what the company produces or does.",
  "what_changed": "1 concise sentence summarizing ONLY material news (earnings, order wins, capex, regulatory/governance action). If headlines are routine price chatter or empty, state 'No material thesis-changing news in recent headlines.'",
  "key_watchpoint": "1 specific, actionable watchpoint grounded in the actual numbers provided (e.g. stretched PEG, weak CFO/EBITDA <50%, heavy CWIP/capex execution, debt, or broken 200-DMA trend)."
}

RULES:
- Set news_materiality to "HIGH" ONLY if headlines contain earnings results, major contract/order wins, capex/expansion milestones, M&A, promoter/governance flags, or regulatory actions. Otherwise set "LOW".
- Do NOT invent numbers. Reference the provided fundamentals (P/E, PEG, ROCE, OPM, CFO/EBITDA, Capex/CWIP) when writing key_watchpoint.
"""
    try:
        response_text = call_gemini(prompt)
        result = json.loads(response_text)
        return jsonify({"status": "success", "briefing": result})
    except Exception as e:
        logger.error(f"AI briefing error: {str(e)}")
        return jsonify({"error": str(e)}), 500


def _parse_screener_num(text):
    if not text:
        return None
    cleaned = re.sub(r"[^\d.\-]", "", text.replace(",", ""))
    try:
        return float(cleaned) if cleaned else None
    except ValueError:
        return None


def _clamp_q_val(val):
    if val is None:
        return None
    try:
        n = float(val)
    except (ValueError, TypeError):
        return None
    if n != n or n in (float("inf"), float("-inf")):
        return None
    return round(max(-9999.99, min(9999.99, n)), 2)


def _parse_quarter_label(header_text):
    text = (header_text or "").strip()
    match = re.search(r"(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[\s\-_]*(\d{4}|\d{2})", text, re.IGNORECASE)
    if not match:
        return text
    mon = match.group(1).capitalize()
    yr_str = match.group(2)
    yr = int(yr_str) if len(yr_str) == 4 else int("20" + yr_str)

    month_map = {
        "Apr": ("Q1", yr + 1), "May": ("Q1", yr + 1), "Jun": ("Q1", yr + 1),
        "Jul": ("Q2", yr + 1), "Aug": ("Q2", yr + 1), "Sep": ("Q2", yr + 1),
        "Oct": ("Q3", yr + 1), "Nov": ("Q3", yr + 1), "Dec": ("Q3", yr + 1),
        "Jan": ("Q4", yr),     "Feb": ("Q4", yr),     "Mar": ("Q4", yr),
    }
    q, fy_yr = month_map.get(mon, ("Q", yr))
    short_fy = str(fy_yr)[-2:]
    return f"FY{short_fy}-{q}"


def _resolve_screener_slugs(clean_sym, headers):
    discovered = []
    try:
        r = requests.get(
            f"https://www.screener.in/api/company/search/?q={quote(clean_sym)}",
            headers=headers,
            timeout=6,
        )
        if r.status_code == 200:
            items = r.json() if isinstance(r.json(), list) else []
            for it in items[:4]:
                u = (it.get("url") or "").strip()
                m = re.search(r"/company/([^/]+)/", u)
                if m:
                    discovered.append(m.group(1))
    except Exception as e:
        logger.debug(f"Screener search API lookup failed for {clean_sym}: {e}")
    return discovered


def _fetch_screener_fundamentals(symbol, fallback_price=None):
    """Scrapes public Screener.in page with consolidated, standalone & search-slug attempts."""
    clean_sym = re.sub(r"-(BE|SM|IL|BL|N1|N2)$", "", symbol.upper())
    slug = SCREENER_SYMBOL_OVERRIDES.get(clean_sym, clean_sym)

    headers = {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
                      "(KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36"
    }

    soup = None
    slug_candidates = [slug]
    if slug != clean_sym:
        slug_candidates.append(clean_sym)

    urls_to_try = []
    for s in slug_candidates:
        urls_to_try.append(f"https://www.screener.in/company/{s}/consolidated/")
        urls_to_try.append(f"https://www.screener.in/company/{s}/")

    for url in urls_to_try:
        try:
            resp = requests.get(url, headers=headers, timeout=12)
            if resp.status_code == 200:
                candidate = BeautifulSoup(resp.text, "html.parser")
                if candidate.select("#top-ratios li"):
                    soup = candidate
                    break
        except Exception as e:
            logger.warning(f"Error fetching Screener URL {url}: {e}")

    if not soup:
        for s in _resolve_screener_slugs(clean_sym, headers):
            for suffix in ("consolidated/", ""):
                u = f"https://www.screener.in/company/{s}/{suffix}"
                try:
                    resp = requests.get(u, headers=headers, timeout=12)
                    if resp.status_code == 200:
                        candidate = BeautifulSoup(resp.text, "html.parser")
                        if candidate.select("#top-ratios li"):
                            soup = candidate
                            break
                except Exception:
                    pass
            if soup:
                break

    if not soup:
        return None

    ratios = {}
    for li in soup.select("#top-ratios li"):
        name_el = li.select_one(".name")
        val_el = li.select_one(".value")
        if name_el and val_el:
            name_txt = name_el.get_text(strip=True)
            ratios[name_txt] = _parse_screener_num(val_el.get_text(" ", strip=True))

    curr_price = ratios.get("Current Price") or (float(fallback_price) if fallback_price else None)
    book_val = ratios.get("Book Value")
    price_to_book = round(curr_price / book_val, 2) if (curr_price and book_val and book_val > 0) else None
    market_cap = ratios.get("Market Cap")
    market_cap_abs = market_cap * 1e7 if market_cap is not None else None

    # Primary P/E from Screener's Stock P/E ratio
    trailing_pe = ratios.get("Stock P/E")

    # If Stock P/E was blank or not listed, compute P/E from Market Cap / TTM Net Profit
    if (trailing_pe is None or trailing_pe <= 0) and market_cap:
        try:
            pl_section = soup.select_one("#profit-loss")
            if pl_section:
                for tr in pl_section.select("tbody tr"):
                    tds = tr.select("td")
                    if tds and "Net Profit" in tds[0].get_text(strip=True):
                        vals = [_parse_screener_num(td.get_text(strip=True)) for td in tds[1:]]
                        valid = [v for v in vals if v is not None]
                        if valid and valid[-1] > 0:
                            trailing_pe = round(market_cap / valid[-1], 2)
                            break
        except Exception as e:
            logger.debug(f"P/E calculation from TTM profit failed: {e}")

    roce = ratios["ROCE"] / 100.0 if ratios.get("ROCE") is not None else None
    roe = ratios["ROE"] / 100.0 if ratios.get("ROE") is not None else None

    rev_growth_ttm = None
    earn_growth_ttm = None
    rev_growth_3y = None
    earn_growth_3y = None
    for table in soup.select("table.ranges-table"):
        header_el = table.select_one("th")
        if not header_el:
            continue
        title = header_el.get_text(strip=True)
        rows = {}
        for tr in table.select("tr")[1:]:
            tds = tr.select("td")
            if len(tds) == 2:
                rows[tds[0].get_text(strip=True).rstrip(":")] = _parse_screener_num(tds[1].get_text(strip=True))
        ttm_val = rows.get("TTM")
        y3_val = rows.get("3 Years")
        if "Sales Growth" in title:
            if ttm_val is not None:
                rev_growth_ttm = ttm_val / 100.0
            if y3_val is not None:
                rev_growth_3y = y3_val / 100.0
        elif "Profit Growth" in title:
            if ttm_val is not None:
                earn_growth_ttm = ttm_val / 100.0
            if y3_val is not None:
                earn_growth_3y = y3_val / 100.0

    order_book_cr = None
    book_to_bill = None
    rev_growth_2q = None
    earn_growth_2q = None
    quarterly_records = []
    q_section = soup.select_one("#quarters")
    if q_section:
        th_els = q_section.select("thead th")
        raw_headers = [th.get_text(strip=True) for th in th_els][1:]
        quarter_periods = [_parse_quarter_label(h) for h in raw_headers]

        q_rows = {}
        for tr in q_section.select("tbody tr"):
            tds = tr.select("td")
            if not tds:
                continue
            label = tds[0].get_text(strip=True).replace("+", "").strip()
            vals = [_parse_screener_num(td.get_text(strip=True)) for td in tds[1:]]
            q_rows[label] = vals

            if len(vals) >= 6 and all(vals[i] is not None for i in (-1, -2, -5, -6)):
                curr_2q = vals[-1] + vals[-2]
                prev_2q = vals[-5] + vals[-6]
                if prev_2q > 0:
                    yoy_2q = round((curr_2q - prev_2q) / prev_2q, 4)
                    if label in ("Sales", "Revenue"):
                        rev_growth_2q = yoy_2q
                    elif label == "Net Profit":
                        earn_growth_2q = yoy_2q

        sales_vals = q_rows.get("Sales") or q_rows.get("Revenue") or []
        pat_vals = q_rows.get("Net Profit") or []
        opm_vals = q_rows.get("OPM %") or []

        num_quarters = len(quarter_periods)
        for idx in range(num_quarters):
            q_period = quarter_periods[idx]
            if not q_period:
                continue

            rev_curr = sales_vals[idx] if idx < len(sales_vals) else None
            pat_curr = pat_vals[idx] if idx < len(pat_vals) else None
            opm_curr = opm_vals[idx] if idx < len(opm_vals) else None

            rev_yoy = None
            if idx >= 4 and rev_curr is not None:
                rev_prev = sales_vals[idx - 4] if (idx - 4) < len(sales_vals) else None
                if rev_prev and rev_prev > 0:
                    rev_yoy = round(((rev_curr - rev_prev) / rev_prev) * 100, 2)

            pat_yoy = None
            if idx >= 4 and pat_curr is not None:
                pat_prev = pat_vals[idx - 4] if (idx - 4) < len(pat_vals) else None
                if pat_prev and pat_prev > 0:
                    pat_yoy = round(((pat_curr - pat_prev) / pat_prev) * 100, 2)

            quarterly_records.append({
                "ticker": clean_sym,
                "quarter_period": q_period,
                "revenue_growth_yoy": _clamp_q_val(rev_yoy),
                "pat_growth_yoy": _clamp_q_val(pat_yoy),
                "opm_pct": _clamp_q_val(opm_curr),
                "roce_pct": _clamp_q_val(roce * 100) if roce is not None else None,
                "order_book_cr": order_book_cr,
                "book_to_bill": book_to_bill,
                "reported_date": None
            })

    rev_growth = rev_growth_2q if rev_growth_2q is not None else (rev_growth_ttm if rev_growth_ttm is not None else rev_growth_3y)
    earn_growth = earn_growth_2q if earn_growth_2q is not None else (earn_growth_ttm if earn_growth_ttm is not None else earn_growth_3y)

    operating_margin = None
    ebitda_3y_vals = []
    pl_section = soup.select_one("#profit-loss")
    if pl_section:
        pl_headers = [th.get_text(strip=True).upper() for th in pl_section.select("thead th")][1:]
        has_ttm = bool(pl_headers and "TTM" in pl_headers[-1])
        for tr in pl_section.select("tbody tr"):
            tds = tr.select("td")
            if not tds:
                continue
            row_label = tds[0].get_text(strip=True).replace("+", "").strip()
            if "OPM %" in row_label:
                vals = [_parse_screener_num(td.get_text(strip=True)) for td in tds[1:]]
                valid = [v for v in vals if v is not None]
                if valid:
                    operating_margin = valid[-1] / 100.0
            elif row_label == "Operating Profit":
                raw_tds = tds[1:-1] if has_ttm else tds[1:]
                vals = [_parse_screener_num(td.get_text(strip=True)) for td in raw_tds]
                valid = [v for v in vals if v is not None]
                if len(valid) >= 2:
                    ebitda_3y_vals = valid[-3:]

    cfo_to_ebitda = None
    cf_section = soup.select_one("#cash-flow")
    if cf_section and ebitda_3y_vals:
        for tr in cf_section.select("tbody tr"):
            tds = tr.select("td")
            if not tds:
                continue
            row_label = tds[0].get_text(strip=True).replace("+", "").strip()
            if "Cash from Operating Activity" in row_label:
                vals = [_parse_screener_num(td.get_text(strip=True)) for td in tds[1:]]
                valid = [v for v in vals if v is not None]
                n = min(len(valid), len(ebitda_3y_vals))
                if n >= 2:
                    cfo_sum = sum(valid[-n:])
                    ebitda_sum = sum(ebitda_3y_vals[-n:])
                    if ebitda_sum > 0:
                        cfo_to_ebitda = round(cfo_sum / ebitda_sum, 2)
                break

    debt_ratio = None
    debt_to_equity = None
    total_debt = None
    fixed_asset_ratio = None
    cwip_ratio = None
    is_capex_heavy = False
    bs_section = soup.select_one("#balance-sheet")
    if bs_section:
        bs_rows = {}
        for tr in bs_section.select("tbody tr"):
            tds = tr.select("td")
            if len(tds) > 1:
                label = tds[0].get_text(strip=True).replace("+", "").strip()
                vals = [_parse_screener_num(td.get_text(strip=True)) for td in tds[1:]]
                valid = [v for v in vals if v is not None]
                if valid:
                    bs_rows[label] = valid[-1]
        borrowings = bs_rows.get("Borrowings")
        eq_cap = bs_rows.get("Equity Capital", 0.0) or 0.0
        reserves = bs_rows.get("Reserves", 0.0) or 0.0
        net_worth = eq_cap + reserves
        if borrowings is not None:
            total_debt = borrowings * 1e7
            if net_worth > 0:
                debt_ratio = round(borrowings / net_worth, 2)
                debt_to_equity = round(debt_ratio * 100, 2)

        fixed_assets = bs_rows.get("Fixed Assets", 0.0) or 0.0
        cwip = bs_rows.get("CWIP", 0.0) or 0.0
        total_assets = bs_rows.get("Total Assets")
        if total_assets and total_assets > 0:
            fixed_asset_ratio = round((fixed_assets + cwip) / total_assets, 2)
        if fixed_assets > 0 and cwip > 0:
            cwip_ratio = round(cwip / fixed_assets, 2)
        if (fixed_asset_ratio is not None and fixed_asset_ratio >= 0.40) or (cwip_ratio is not None and cwip_ratio >= 0.15):
            is_capex_heavy = True

    peg_ratio = None
    if trailing_pe and trailing_pe > 0:
        growth_for_peg = None
        candidates = [
            earn_growth_3y,
            rev_growth_3y,
            earn_growth_ttm if (earn_growth_ttm is not None and earn_growth_ttm <= 1.50) else None,
            rev_growth_ttm,
            rev_growth,
        ]
        for candidate in candidates:
            if candidate is not None and candidate > 0:
                growth_for_peg = min(candidate, 1.50)
                break
        if growth_for_peg:
            val = round(trailing_pe / (growth_for_peg * 100), 2)
            peg_ratio = val if val > 0 else None

    promoter_pledge_pct = None
    order_book_cr = None
    book_to_bill = None

    full_text = soup.get_text(" ", strip=True)
    m_pledge = re.search(r"(?:pledged?|encumb\w*)\s*[:\-]?\s*(\d+(?:\.\d+)?)\s*%", full_text, re.IGNORECASE)
    if m_pledge:
        try:
            promoter_pledge_pct = round(float(m_pledge.group(1)), 2)
        except ValueError:
            pass

    sh_section = soup.select_one("#shareholding")
    if sh_section:
        for tr in sh_section.select("tbody tr"):
            tds = tr.select("td")
            if tds:
                lbl = tds[0].get_text(strip=True).lower()
                if "pledge" in lbl:
                    vals = [_parse_screener_num(td.get_text(strip=True)) for td in tds[1:]]
                    valid = [v for v in vals if v is not None]
                    if valid:
                        promoter_pledge_pct = round(valid[-1], 2)
                        break

    m_ob = re.search(r"order\s*book[^0-9]{0,25}(?:rs\.?|inr|₹)?\s*([\d,]+(?:\.\d+)?)\s*(?:cr|crore|crores)", full_text, re.IGNORECASE)
    if m_ob:
        val_ob = _parse_screener_num(m_ob.group(1))
        if val_ob is not None and val_ob > 0:
            order_book_cr = round(val_ob, 2)

    m_btb = re.search(r"book[\s\-]*to[\s\-]*bill[^0-9]{0,20}(\d+(?:\.\d+)?)\s*x?", full_text, re.IGNORECASE)
    if m_btb:
        try:
            book_to_bill = round(float(m_btb.group(1)), 2)
        except ValueError:
            pass

    return {
        "trailing_pe": trailing_pe,
        "forward_pe": None,
        "price_to_book": price_to_book,
        "peg_ratio": peg_ratio,
        "return_on_equity": roe,
        "roce": roce,
        "debt_to_equity": debt_to_equity,
        "debt_ratio": debt_ratio,
        "profit_margin": None,
        "operating_margin": operating_margin,
        "total_debt": total_debt,
        "market_cap": market_cap_abs,
        "industry_pe": None,
        "revenue_growth": rev_growth,
        "earnings_growth": earn_growth,
        "cfo_to_ebitda": cfo_to_ebitda,
        "fixed_asset_ratio": fixed_asset_ratio,
        "cwip_ratio": cwip_ratio,
        "is_capex_heavy": is_capex_heavy,
        "promoter_pledge_pct": promoter_pledge_pct,
        "order_book_cr": order_book_cr,
        "book_to_bill": book_to_bill,
        "quarterly_records": quarterly_records,
    }


import threading
_fund_fetch_lock = threading.Lock()
_last_fund_req_ts = 0.0

@app.route("/api/fundamentals", methods=["GET"])
def fetch_fundamentals():
    global _last_fund_req_ts
    symbol = request.args.get("symbol", "").strip().upper()
    force_refresh = request.args.get("force", "").lower() in ("1", "true", "yes") or request.args.get("refresh", "").lower() in ("1", "true", "yes")

    if not symbol:
        return jsonify({"error": "symbol query parameter is required"}), 400

    clean_sym = re.sub(r"-(BE|SM|IL|BL|N1|N2)$", "", symbol)

    if not force_refresh:
        cached = fundamentals_cache.get(clean_sym) or fundamentals_cache.get(symbol)
        if cached and (time.time() - cached["timestamp"] < 86400):
            return jsonify(cached["data"])

    with _fund_fetch_lock:
        # Re-check cache after acquiring lock
        if not force_refresh:
            cached2 = fundamentals_cache.get(clean_sym) or fundamentals_cache.get(symbol)
            if cached2 and (time.time() - cached2["timestamp"] < 86400):
                return jsonify(cached2["data"])
        elapsed = time.time() - _last_fund_req_ts
        if elapsed < 1.2:
            time.sleep(1.2 - elapsed)
        _last_fund_req_ts = time.time()

    ltp_param = request.args.get("ltp")
    try:
        screener_data = _fetch_screener_fundamentals(clean_sym, fallback_price=ltp_param)
        if screener_data and (
            screener_data.get("trailing_pe") is not None
            or screener_data.get("roce") is not None
            or screener_data.get("operating_margin") is not None
            or screener_data.get("market_cap") is not None
        ):
            payload = {
                "status": "success",
                "symbol": clean_sym,
                "source": "screener",
                "fundamentals": screener_data,
            }
            fundamentals_cache[clean_sym] = {"timestamp": time.time(), "data": payload}
            return jsonify(payload)
    except Exception as e:
        logger.warning(f"Screener lookup failed for {clean_sym}: {e}")

    yahoo_symbol = _to_yahoo_symbol(clean_sym)

    def _blocking_fetch():
        stock = yf.Ticker(yahoo_symbol)
        return stock.info

    try:
        with ThreadPoolExecutor(max_workers=1) as executor:
            future = executor.submit(_blocking_fetch)
            info = future.result(timeout=20)
    except FuturesTimeoutError:
        return jsonify({"error": "Fundamentals lookup timed out."}), 504
    except Exception as e:
        return jsonify({"error": f"Could not fetch fundamentals: {e}"}), 502

    has_price = any(info.get(k) is not None for k in ["currentPrice", "regularMarketPrice", "previousClose", "open"])
    if not info or not has_price:
        return jsonify({"error": f"No data found for {yahoo_symbol}"}), 404

    trailing_pe = info.get("trailingPE")
    if trailing_pe is None and info.get("currentPrice") and info.get("trailingEps"):
        try:
            trailing_pe = round(info["currentPrice"] / info["trailingEps"], 2)
        except ZeroDivisionError:
            trailing_pe = None

    rev_growth = info.get("revenueGrowth")
    earn_growth = info.get("earningsGrowth")
    peg_ratio = info.get("trailingPegRatio") or info.get("pegRatio")
    if peg_ratio is None and trailing_pe and trailing_pe > 0:
        growth_for_peg = earn_growth if (earn_growth and earn_growth > 0) else rev_growth
        if growth_for_peg and growth_for_peg > 0:
            peg_ratio = round(trailing_pe / (growth_for_peg * 100), 2)

    payload = {
        "status": "success",
        "symbol": clean_sym,
        "source": "yahoo",
        "fundamentals": {
            "trailing_pe": trailing_pe,
            "forward_pe": info.get("forwardPE"),
            "price_to_book": info.get("priceToBook"),
            "peg_ratio": peg_ratio,
            "return_on_equity": info.get("returnOnEquity"),
            "debt_to_equity": info.get("debtToEquity"),
            "profit_margin": info.get("profitMargins"),
            "operating_margin": info.get("operatingMargins"),
            "total_debt": info.get("totalDebt"),
            "market_cap": info.get("marketCap"),
            "industry_pe": info.get("industryTrailingPE") or info.get("sectorTrailingPE"),
            "revenue_growth": rev_growth,
            "earnings_growth": earn_growth
        },
    }

    fundamentals_cache[clean_sym] = {"timestamp": time.time(), "data": payload}
    return jsonify(payload)


@app.route("/api/fundamentals/roce", methods=["GET"])
def fetch_roce():
    symbol = request.args.get("symbol", "").strip()
    if not symbol:
        return jsonify({"error": "symbol query parameter is required"}), 400

    yahoo_symbol = _to_yahoo_symbol(symbol)

    def _blocking_fetch():
        stock = yf.Ticker(yahoo_symbol)
        try:
            balance_sheet = stock.balance_sheet
        except Exception:
            balance_sheet = None
        try:
            income_stmt = stock.income_stmt
        except Exception:
            income_stmt = None
        return balance_sheet, income_stmt

    try:
        with ThreadPoolExecutor(max_workers=1) as executor:
            future = executor.submit(_blocking_fetch)
            balance_sheet, income_stmt = future.result(timeout=20)
    except FuturesTimeoutError:
        return jsonify({"error": "ROCE lookup timed out."}), 504
    except Exception as e:
        return jsonify({"error": f"Could not fetch ROCE/Debt Ratio: {e}"}), 502

    roce, debt_ratio = _compute_roce_and_debt_ratio(balance_sheet, income_stmt)

    if roce is None and debt_ratio is None:
        return jsonify({"error": f"Data not available for {yahoo_symbol}"}), 404

    return jsonify({"status": "success", "symbol": symbol, "roce": roce, "debt_ratio": debt_ratio})


def _first_matching_row(df, candidate_labels):
    if df is None or df.empty:
        return None
    for label in candidate_labels:
        if label in df.index:
            try:
                val = df.loc[label].iloc[0]
                return float(val) if val is not None else None
            except (ValueError, TypeError, IndexError):
                continue
    return None


def _compute_roce_and_debt_ratio(balance_sheet, income_stmt):
    total_assets = _first_matching_row(balance_sheet, ["Total Assets"])
    current_liabilities = _first_matching_row(balance_sheet, ["Current Liabilities", "Total Current Liabilities"])
    total_debt = _first_matching_row(balance_sheet, ["Total Debt"])
    ebit = _first_matching_row(income_stmt, ["EBIT", "Operating Income"])

    roce = None
    if ebit is not None and total_assets is not None and current_liabilities is not None:
        capital_employed = total_assets - current_liabilities
        if capital_employed:
            roce = round(ebit / capital_employed, 4)

    debt_ratio = None
    if total_debt is not None and total_assets:
        debt_ratio = round(total_debt / total_assets, 4)

    return roce, debt_ratio


@app.route("/api/quotes", methods=["GET"])
def fetch_quotes():
    symbols_param = request.args.get("symbols", "").strip()
    if not symbols_param:
        return jsonify({"error": "symbols query parameter is required"}), 400

    raw_symbols = [s.strip() for s in symbols_param.split(",") if s.strip()]
    if not raw_symbols:
        return jsonify({"error": "no valid symbols provided"}), 400

    def _do_fetch(raw):
        try:
            yahoo_symbol = _to_yahoo_symbol(raw)
            result = raw, _fetch_one_quote(yahoo_symbol)
            return result
        except Exception as e:
            if ".NS" in str(e) and "-BE" not in raw and "-BO" not in raw:
                try:
                    yahoo_symbol_bse = _to_yahoo_symbol_bse(raw)
                    result = raw, _fetch_one_quote(yahoo_symbol_bse)
                    return result
                except Exception as e2:
                    return raw, {"error": f"{str(e)} / BSE also failed: {str(e2)}"}
            else:
                return raw, {"error": str(e)}

    quotes = {}
    with ThreadPoolExecutor(max_workers=10) as pool:
        futures = {pool.submit(_do_fetch, s): s for s in raw_symbols}
        for future in futures:
            sym, res = future.result()
            quotes[sym] = res

    return jsonify({"status": "success", "quotes": quotes})


def _to_yahoo_symbol(ticker):
    ticker = ticker.strip().upper()
    ticker = re.sub(r"-(BE|SM|IL|BL|N1|N2)$", "", ticker).replace("-BO", "").replace("-EQ", "")
    if ticker.isdigit():
        return f"{ticker}.BO"
    if ticker.endswith(".NS") or ticker.endswith(".BO"):
        return ticker
    return f"{ticker}.NS"


def _to_yahoo_symbol_bse(ticker):
    ticker = ticker.strip().upper()
    ticker = re.sub(r"-(BE|SM|IL|BL|N1|N2)$", "", ticker).replace("-BO", "").replace("-EQ", "")
    if ticker.endswith(".BO"):
        return ticker
    ticker = ticker.replace(".NS", "")
    return f"{ticker}.BO"


def _fetch_one_quote(yahoo_symbol):
    url = "https://query1.finance.yahoo.com/v8/finance/chart/" + yahoo_symbol
    hdrs = {"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)", "Accept": "application/json"}

    r = requests.get(url, headers=hdrs, params={"range": "1y", "interval": "1d", "includePrePost": "false"}, timeout=12)
    if r.status_code != 200:
        raise ValueError(f"Yahoo HTTP {r.status_code} for {yahoo_symbol}")

    d = r.json()
    result = (d.get("chart", {}).get("result") or [None])[0]
    if not result:
        raise ValueError(f"No chart data for {yahoo_symbol}")

    meta = result.get("meta", {})
    q = (result.get("indicators", {}).get("quote") or [{}])[0]
    timestamps = result.get("timestamp") or []

    last_price = meta.get("regularMarketPrice")
    today_vol = meta.get("regularMarketVolume")
    wk52_high = meta.get("fiftyTwoWeekHigh")
    wk52_low = meta.get("fiftyTwoWeekLow")

    if last_price is None:
        raise ValueError(f"No price for {yahoo_symbol}")

    IST = timezone(timedelta(hours=5, minutes=30))
    today_ist = datetime.now(IST).date()
    raw_closes = q.get("close") or []
    prev_close = meta.get("regularMarketPreviousClose") or meta.get("previousClose")

    if not prev_close:
        for i in range(len(timestamps) - 1, -1, -1):
            if i >= len(raw_closes):
                continue
            c = raw_closes[i]
            if c is None or c == 0:
                continue
            bar_date = datetime.fromtimestamp(timestamps[i], tz=IST).date()
            if bar_date < today_ist:
                prev_close = c
                break

    change_pct = round(((last_price - prev_close) / prev_close) * 100, 2) if prev_close else None
    vol_series = [v for v in (q.get("volume") or []) if v is not None]
    last_20 = vol_series[:-1][-20:]
    avg_vol_20d = int(sum(last_20) / len(last_20)) if len(last_20) >= 5 else None
    volume_vs_avg_pct = volume_flag = None
    if today_vol and avg_vol_20d:
        volume_vs_avg_pct = round((today_vol / avg_vol_20d) * 100, 1)
        volume_flag = "high" if volume_vs_avg_pct >= 150 else ("low" if volume_vs_avg_pct <= 50 else None)

    near_52wk_flag = None
    if wk52_high and wk52_low and last_price:
        near_52wk_flag = ("near-high" if last_price >= wk52_high * 0.98 else "near-low" if last_price <= wk52_low * 1.02 else None)

    valid_closes = [c for c in raw_closes if c is not None and c > 0]
    dma_20 = round(sum(valid_closes[-20:]) / 20, 2) if len(valid_closes) >= 20 else None
    dma_50 = round(sum(valid_closes[-50:]) / 50, 2) if len(valid_closes) >= 50 else None
    dma_200 = round(sum(valid_closes[-200:]) / 200, 2) if len(valid_closes) >= 200 else None

    return {
        "last_price": round(last_price, 2), "prev_close": round(prev_close, 2) if prev_close else None,
        "change_pct": change_pct, "volume": int(today_vol) if today_vol else None,
        "avg_volume_20d": avg_vol_20d, "volume_vs_avg_pct": volume_vs_avg_pct,
        "volume_flag": volume_flag,
        "fifty_two_wk_low": round(wk52_low, 2) if wk52_low else None,
        "fifty_two_wk_high": round(wk52_high, 2) if wk52_high else None,
        "near_52wk_flag": near_52wk_flag,
        "dma_20": dma_20,
        "dma_50": dma_50,
        "dma_200": dma_200,
    }


@app.route("/api/news", methods=["GET"])
def fetch_news_for_company():
    JUNK_SOURCES = [
        "simply wall st", "zacks", "investorplace", "tipranks",
        "motley fool", "dsij", "dalal street investment journal",
        "tradingview", "goodreturns", "good returns", "scanx",
        "scanx.trade", "equitybulls", "capital market"
    ]

    company = request.args.get("company", "").strip().removesuffix("-BE")
    if not company:
        return jsonify({"error": "company query parameter is required"}), 400

    query = quote(f'"{company}" when:7d')
    rss_url = f"https://news.google.com/rss/search?q={query}&hl=en-IN&gl=IN&ceid=IN:en"

    try:
        resp = requests.get(rss_url, headers=NEWS_FETCH_HEADERS, timeout=12)
    except requests.exceptions.RequestException as e:
        return jsonify({"error": f"Could not reach Google News: {e}"}), 502

    if resp.status_code != 200:
        return jsonify({
            "error": f"Google News returned HTTP {resp.status_code}",
            "raw_response_snippet": resp.text[:300],
        }), 502

    try:
        parsed = feedparser.parse(resp.content)
    except Exception as e:
        return jsonify({"error": f"Could not parse RSS response: {e}"}), 502

    articles = []
    now_utc = datetime.utcnow()

    for entry in parsed.entries:
        if len(articles) >= 5:
            break

        raw_title = (entry.get("title") or "").strip()
        title, source = raw_title, "Google News"
        sep_idx = raw_title.rfind(" - ")
        if sep_idx > 0:
            title = raw_title[:sep_idx].strip()
            source = raw_title[sep_idx + 3:].strip()

        if any(junk in source.lower() for junk in JUNK_SOURCES):
            continue

        published_parsed = entry.get("published_parsed")
        if published_parsed:
            try:
                article_dt = datetime(*published_parsed[:6])
                if now_utc - article_dt > timedelta(days=14):
                    continue
            except Exception:
                pass

        articles.append({
            "title": title,
            "source": source,
            "url": entry.get("link", ""),
            "published": entry.get("published", ""),
        })

    return jsonify({
        "status": "success",
        "company": company,
        "count": len(articles),
        "articles": articles,
    })


@app.route("/api/groww/holdings", methods=["GET"])
def fetch_groww_holdings():
    profile = _normalize_profile(request.args.get("profile"))
    p_upper = profile.upper()
    groww_token = (
        os.environ.get(f"GROWW_API_TOKEN_{p_upper}", "").strip()
        or os.environ.get(f"GROWW_ACCESS_TOKEN_{p_upper}", "").strip()
        or os.environ.get("GROWW_API_TOKEN", "").strip()
        or os.environ.get("GROWW_ACCESS_TOKEN", "").strip()
    )

    if not groww_token:
        return jsonify({
            "status": "error",
            "profile": profile,
            "broker": "groww",
            "error": f"Groww token not configured on Render for profile '{profile}'. Set GROWW_API_TOKEN_{p_upper}."
        }), 400

    groww_url = os.environ.get("GROWW_HOLDINGS_URL", "https://api.groww.in/v1/holdings/user").strip()
    try:
        g_resp = requests.get(
            groww_url,
            headers={
                "Authorization": f"Bearer {groww_token}",
                "Accept": "application/json",
                "User-Agent": "Mozilla/5.0",
            },
            timeout=15,
        )
    except requests.exceptions.RequestException as e:
        return jsonify({"status": "error", "profile": profile, "broker": "groww", "error": f"Could not reach Groww API: {e}"}), 502

    if g_resp.status_code != 200:
        return jsonify({
            "status": "error",
            "profile": profile,
            "broker": "groww",
            "error": f"Groww API returned HTTP {g_resp.status_code}",
            "groww_response": g_resp.text[:300],
        }), 400

    try:
        payload = g_resp.json()
    except ValueError:
        return jsonify({"status": "error", "profile": profile, "broker": "groww", "error": "Invalid JSON from Groww API"}), 502

    raw_items = (
        payload.get("holdings")
        or payload.get("data", {}).get("holdings")
        or (payload.get("data") if isinstance(payload.get("data"), list) else [])
        or []
    )
    simplified = []
    for h in raw_items:
        if not isinstance(h, dict):
            continue
        sym = (h.get("trading_symbol") or h.get("tradingsymbol") or h.get("symbol") or h.get("ticker") or "").strip().upper()
        if not sym:
            continue
        qty = float(h.get("quantity") or h.get("qty") or 0)
        avg = float(h.get("average_price") or h.get("avg_price") or h.get("avgPrice") or 0)
        ltp = float(h.get("last_price") or h.get("ltp") or 0)
        simplified.append({
            "ticker": sym,
            "company": h.get("company_name") or h.get("name") or sym,
            "quantity": qty,
            "average_price": avg,
            "last_price": ltp,
            "pnl": round((ltp - avg) * qty, 2) if ltp and avg else 0,
        })

    return jsonify({
        "status": "success",
        "profile": profile,
        "broker": "groww",
        "count": len(simplified),
        "holdings": simplified,
    })


@app.route("/api/kite/exchange", methods=["POST"])
def exchange_and_fetch_holdings():
    body = request.get_json(silent=True) or {}
    request_token = body.get("request_token", "").strip()
    if not request_token:
        return jsonify({"error": "request_token is required"}), 400

    raw_profile = body.get("profile") or "self"
    scope = (body.get("scope") or "").strip().lower()
    is_mf_scope = scope == "mf" or str(raw_profile).lower().endswith("_mf")
    base_profile = re.sub(r"_mf$", "", str(raw_profile), flags=re.IGNORECASE)

    profile_norm, active_key, active_secret = _resolve_kite_credentials(base_profile)
    session_key = f"{profile_norm}_mf" if is_mf_scope else profile_norm
    broker_name = (body.get("broker") or "kite").strip().lower()

    if not active_key or not active_secret:
        return jsonify({
            "error": f"Missing Kite API key / secret for profile '{profile_norm}'. Set KITE_API_KEY_{profile_norm.upper()} and KITE_API_SECRET_{profile_norm.upper()} on Render."
        }), 500

    logger.info(
        "Kite token exchange: profile=%s broker=%s key_prefix=%s secret_len=%d",
        profile_norm,
        broker_name,
        active_key[:6],
        len(active_secret),
    )

    checksum = hashlib.sha256((active_key + request_token + active_secret).encode("utf-8")).hexdigest()

    logger.info(
        "[CHECKPOINT] profile=%s key=%s..%s (len=%d) secret=%s..%s (len=%d) req_tok=%s..%s (len=%d) checksum_prefix=%s",
        profile_norm,
        active_key[:4], active_key[-2:] if len(active_key) >= 2 else "", len(active_key),
        active_secret[:2], active_secret[-2:] if len(active_secret) >= 2 else "", len(active_secret),
        request_token[:4], request_token[-2:] if len(request_token) >= 2 else "", len(request_token),
        checksum[:8],
    )

    try:
        token_resp = requests.post(
            KITE_SESSION_TOKEN_URL,
            headers={"X-Kite-Version": "3"},
            data={"api_key": active_key, "request_token": request_token, "checksum": checksum},
            timeout=15,
        )
    except requests.exceptions.RequestException as e:
        return jsonify({"error": f"Could not reach Kite: {e}"}), 502

    try:
        token_data = token_resp.json()
    except ValueError:
        return jsonify({"error": "Kite returned invalid JSON during exchange."}), 502

    if token_resp.status_code != 200 or token_data.get("status") != "success":
        logger.warning(
            "Kite token exchange rejected (%s) for profile=%s key_prefix=%s: %s",
            token_resp.status_code,
            profile_norm,
            active_key[:6],
            token_data,
        )
        return jsonify({
            "error": f"Kite rejected the token exchange (HTTP {token_resp.status_code}) for profile '{profile_norm}' using key '{active_key[:6]}...'. Verify this API key & secret belong to the Zerodha account logging in and have not expired.",
            "profile": profile_norm,
            "kite_response": token_data,
        }), 400

    access_token = token_data.get("data", {}).get("access_token")
    if not access_token:
        return jsonify({"error": "Missing access_token."}), 502

    session_payload = {
        "access_token": access_token,
        "api_key": active_key,
        "scope": "mf" if is_mf_scope else "equity",
        "updated_at": time.time(),
    }
    profile_sessions[session_key] = session_payload
    try:
        with open(f"/tmp/kite_session_{session_key}.json", "w", encoding="utf-8") as sf:
            json.dump(session_payload, sf)
    except Exception:
        pass

    try:
        holdings_resp = requests.get(
            KITE_HOLDINGS_URL,
            headers={"X-Kite-Version": "3", "Authorization": f"token {active_key}:{access_token}"},
            timeout=15,
        )
    except requests.exceptions.RequestException as e:
        return jsonify({"error": f"Holdings fetch failed: {e}"}), 502

    try:
        holdings_data = holdings_resp.json()
    except ValueError:
        return jsonify({"error": "Kite returned invalid JSON during holdings fetch."}), 502

    if holdings_resp.status_code != 200 or holdings_data.get("status") != "success":
        return jsonify({"error": "Kite rejected the holdings request.", "kite_response": holdings_data}), 400

    simplified = [
        {
            "ticker": h.get("tradingsymbol", ""),
            "exchange": h.get("exchange", ""),
            "quantity": h.get("quantity", 0),
            "average_price": h.get("average_price", 0),
            "last_price": h.get("last_price", 0),
            "pnl": h.get("pnl", 0),
        }
        for h in holdings_data.get("data", [])
    ]

    # Also pull MF holdings right away in the same session
    mf_list = []
    mf_error = None
    try:
        mf_resp = requests.get(
            KITE_MF_HOLDINGS_URL,
            headers={"X-Kite-Version": "3", "Authorization": f"token {active_key}:{access_token}"},
            timeout=15,
        )
        mf_json = mf_resp.json() if mf_resp.text else {}
        if mf_resp.status_code == 200 and mf_json.get("status") == "success" and isinstance(mf_json.get("data"), list):
            mf_list = mf_json["data"]
        else:
            mf_error = mf_json.get("message") or mf_json.get("error") or f"Kite MF API HTTP {mf_resp.status_code}"
            logger.warning(f"Kite MF holdings during exchange: {mf_error}")
    except Exception as e:
        mf_error = str(e)
        logger.warning(f"MF holdings fetch during exchange failed: {e}")

    return jsonify({
        "status": "success",
        "profile": profile_norm,
        "broker": broker_name,
        "count": len(simplified),
        "holdings": simplified,
        "mf_count": len(mf_list),
        "mf_holdings": mf_list,
        "mf_error": mf_error,
        "user": {
            "user_name": token_data["data"].get("user_name", ""),
            "user_id": token_data["data"].get("user_id", ""),
        },
    })


@app.route("/api/kite/mf-holdings", methods=["GET"])
def fetch_kite_mf_holdings():
    """Fetches actual mutual fund holdings from Demat via Kite Connect API using dedicated MF session if available."""
    raw_p = request.args.get("profile") or "self"
    base_p = _normalize_profile(re.sub(r"_mf$", "", str(raw_p), flags=re.IGNORECASE))
    mf_session_key = f"{base_p}_mf"
    strict_mf = request.args.get("dedicated", "").lower() in ("1", "true", "yes")

    session = profile_sessions.get(mf_session_key)
    if not session:
        try:
            with open(f"/tmp/kite_session_{mf_session_key}.json", "r", encoding="utf-8") as sf:
                loaded = json.load(sf)
                if loaded and loaded.get("access_token") and loaded.get("api_key"):
                    session = loaded
                    profile_sessions[mf_session_key] = loaded
        except Exception:
            pass

    if not session and not strict_mf:
        session = profile_sessions.get(base_p)
        if not session:
            try:
                with open(f"/tmp/kite_session_{base_p}.json", "r", encoding="utf-8") as sf:
                    loaded = json.load(sf)
                    if loaded and loaded.get("access_token") and loaded.get("api_key"):
                        session = loaded
                        profile_sessions[base_p] = loaded
            except Exception:
                pass

    if not session or not session.get("access_token"):
        return jsonify({
            "status": "error",
            "profile": base_p,
            "mf_session_key": mf_session_key,
            "error": f"No active dedicated Mutual Funds Kite session for '{base_p}'. Please log in via the Mutual Funds Kite Login button."
        }), 401

    api_key = session["api_key"]
    access_token = session["access_token"]
    try:
        resp = requests.get(
            KITE_MF_HOLDINGS_URL,
            headers={"X-Kite-Version": "3", "Authorization": f"token {api_key}:{access_token}"},
            timeout=15,
        )
        data = resp.json()
        if resp.status_code == 200 and data.get("status") == "success":
            # Also try /mf/instruments to enrich last_price if last_price is 0 or missing in /mf/holdings
            rows = data.get("data") or []
            needs_nav = any((not r.get("last_price")) for r in rows if isinstance(r, dict))
            if needs_nav:
                try:
                    inst_resp = requests.get(
                        "https://api.kite.trade/mf/instruments",
                        headers={"X-Kite-Version": "3", "Authorization": f"token {api_key}:{access_token}"},
                        timeout=15,
                    )
                    if inst_resp.status_code == 200 and inst_resp.text:
                        nav_by_isin = {}
                        for line in inst_resp.text.splitlines()[1:]:
                            cols = line.split(",")
                            if len(cols) >= 15:
                                isin_col = cols[0].strip().upper()
                                lp_col = cols[13].strip()
                                try:
                                    lp_val = float(lp_col)
                                    if isin_col and lp_val > 0:
                                        nav_by_isin[isin_col] = lp_val
                                except ValueError:
                                    pass
                        for r in rows:
                            if isinstance(r, dict) and not r.get("last_price"):
                                sym = str(r.get("tradingsymbol") or "").strip().upper()
                                if sym in nav_by_isin:
                                    r["last_price"] = nav_by_isin[sym]
                except Exception as nav_err:
                    logger.debug(f"MF NAV enrichment skipped: {nav_err}")
            sample_row = rows[0] if rows and isinstance(rows[0], dict) else {}
            logger.info(f"[MF_HOLDINGS_DEBUG] profile={base_p} session_key={mf_session_key} count={len(rows)} sample_keys={list(sample_row.keys())} sample_row={sample_row}")
            if isinstance(data, dict):
                data["_debug"] = {
                    "profile": base_p,
                    "session_key": mf_session_key,
                    "count": len(rows),
                    "sample_keys": list(sample_row.keys()),
                    "sample_row": sample_row
                }
            return jsonify(data)
        logger.warning(f"Kite MF holdings returned {resp.status_code}: {data}")
        return jsonify(data), resp.status_code
    except Exception as e:
        logger.error(f"Error fetching Kite MF holdings: {e}")
        return jsonify({"status": "error", "error": str(e)}), 502




@app.route("/api/mf/constituents", methods=["GET"])
def fetch_mf_constituents():
    """Fetches underlying equity holdings and weights (%) for a mutual fund scheme."""
    scheme_name = (request.args.get("fund") or request.args.get("scheme") or "").strip()
    isin = (request.args.get("isin") or request.args.get("tradingsymbol") or "").strip()
    if not scheme_name and not isin:
        return jsonify({"status": "error", "error": "fund or isin query parameter is required"}), 400

    cleaned_scheme = re.sub(r"\s*-\s*(DIRECT|REGULAR)\s*PLAN.*$|\s*(DIRECT|REGULAR)\s*(PLAN|GROWTH|IDCW).*$", "", scheme_name, flags=re.IGNORECASE).strip()
    search_terms = [
        f'"{cleaned_scheme or isin}" portfolio holdings stocks weight',
        f'{cleaned_scheme or isin} mutual fund top holdings stocks'
    ]
    snippets = []
    seen_titles = set()
    for q_term in search_terms:
        try:
            q_enc = quote(q_term)
            rss_url = f"https://news.google.com/rss/search?q={q_enc}&hl=en-IN&gl=IN&ceid=IN:en"
            resp = requests.get(rss_url, headers=NEWS_FETCH_HEADERS, timeout=10)
            parsed = feedparser.parse(resp.content)
            for e in parsed.entries[:5]:
                t = (e.get("title") or "").strip()
                if t and t not in seen_titles:
                    seen_titles.add(t)
                    snippets.append(t)
        except Exception:
            pass

    if not GEMINI_API_KEY:
        return jsonify({
            "status": "success",
            "fund": scheme_name,
            "isin": isin,
            "holdings": [],
            "note": "GEMINI_API_KEY not configured on backend; set GEMINI_API_KEY or attach scheme holdings to view stock weights."
        })

    prompt = (
        f"Mutual Fund Scheme: {scheme_name} (ISIN: {isin})\n"
        f"Recent Search Headlines: {snippets}\n"
        "Extract ONLY verifiable Indian equity holdings and portfolio weight percentages (%) if explicitly known from reliable disclosures; "
        "do NOT guess or fabricate weights if unknown. Return JSON matching: "
        '{"holdings": [{"ticker": "SYMBOL", "company": "Name", "weight_pct": 1.25}], "source_note": "short note"}'
    )
    try:
        raw_txt = call_gemini(prompt)
        logger.info(f"[MF_CONSTITUENTS_DEBUG] fund={scheme_name} isin={isin} raw_gemini={raw_txt[:600]}")
        parsed_json = json.loads(raw_txt)
        h_list = parsed_json.get("holdings") if isinstance(parsed_json, dict) else []
        if not isinstance(h_list, list):
            h_list = []
        cleaned_h = []
        for item in h_list:
            if not isinstance(item, dict):
                continue
            sym = str(item.get("ticker") or item.get("symbol") or "").strip().upper()
            wt = item.get("weight_pct")
            try:
                wt_num = float(wt)
            except (TypeError, ValueError):
                wt_num = None
            if sym and wt_num is not None and wt_num > 0:
                cleaned_h.append({
                    "ticker": sym,
                    "company": str(item.get("company") or sym).strip(),
                    "weight_pct": round(wt_num, 2)
                })
        return jsonify({
            "status": "success",
            "fund": scheme_name,
            "isin": isin,
            "holdings": cleaned_h,
            "source_note": parsed_json.get("source_note") if isinstance(parsed_json, dict) else "",
            "_debug": {
                "gemini_configured": bool(GEMINI_API_KEY),
                "snippets_count": len(snippets),
                "raw_len": len(raw_txt or ""),
                "raw_preview": (raw_txt or "")[:300]
            }
        })
    except Exception as e:
        logger.warning(f"MF constituents lookup failed for {scheme_name}: {e}")
        return jsonify({
            "status": "success",
            "fund": scheme_name,
            "isin": isin,
            "holdings": [],
            "error": str(e),
            "_debug": {
                "gemini_configured": bool(GEMINI_API_KEY),
                "snippets_count": len(snippets),
                "exception": str(e)
            }
        })


@app.route("/api/mf/overlap", methods=["POST"])
def calculate_stock_mf_overlap():
    """Computes overlap between direct equity holdings and loaded MF holdings."""
    body = request.get_json(silent=True) or {}
    stocks = body.get("stocks", [])
    mf_holdings = body.get("mf_holdings", [])

    overlap_results = []
    total_direct_value = 0
    total_indirect_value_all = 0

    for stock in stocks:
        sym = (stock.get("ticker") or "").strip().upper()
        clean_sym = re.sub(r"-(BE|SM|IL|BL|N1|N2|EQ|BO|T|X|Z)$", "", sym).replace(".NS", "").replace(".BO", "").strip()
        if not clean_sym:
            continue
        direct_val = float(stock.get("currentVal") or stock.get("invested") or 0)
        direct_qty = int(stock.get("qty") or 0)
        total_direct_value += direct_val

        fund_matches = []
        for mf in mf_holdings:
            fund_name = mf.get("fund") or mf.get("name") or mf.get("tradingsymbol") or ""
            # Check if scheme has an explicit holdings/constituents list attached
            scheme_holdings = mf.get("holdings") or mf.get("constituents") or []
            matched_wt = None
            if isinstance(scheme_holdings, list):
                for ch in scheme_holdings:
                    ch_sym = re.sub(r"-(BE|SM|IL|BL|N1|N2|EQ|BO|T|X|Z)$", "", str(ch.get("ticker") or ch.get("tradingsymbol") or ch.get("symbol") or "").upper()).replace(".NS", "").replace(".BO", "").strip()
                    if ch_sym == clean_sym:
                        matched_wt = float(ch.get("weight_pct") or ch.get("weight") or 0)
                        break
            if matched_wt is None and KNOWN_MF_CONSTITUENTS:
                matched_key = next((k for k in KNOWN_MF_CONSTITUENTS if k.lower() in fund_name.lower()), None)
                if matched_key and clean_sym in KNOWN_MF_CONSTITUENTS[matched_key]:
                    matched_wt = KNOWN_MF_CONSTITUENTS[matched_key][clean_sym]

            if matched_wt is not None:
                mf_units = float(mf.get("quantity") or mf.get("units") or 0)
                mf_nav = float(mf.get("last_price") or mf.get("nav") or mf.get("average_price") or 0)
                mf_total_val = float(mf.get("current_value") or (mf_units * mf_nav))
                indirect_val = round((matched_wt / 100.0) * mf_total_val, 2) if mf_total_val > 0 else 0

                fund_matches.append({
                    "fund_name": fund_name,
                    "weight_pct": matched_wt,
                    "indirect_value": indirect_val
                })

        if fund_matches:
            tot_ind = sum(m["indirect_value"] for m in fund_matches)
            total_indirect_value_all += tot_ind
            overlap_results.append({
                "ticker": clean_sym,
                "company": stock.get("company") or clean_sym,
                "direct_qty": direct_qty,
                "direct_value": round(direct_val, 2),
                "funds_count": len(fund_matches),
                "funds": fund_matches,
                "total_indirect_value": round(tot_ind, 2),
                "total_exposure": round(direct_val + tot_ind, 2)
            })

    overlap_results.sort(key=lambda x: x["total_exposure"], reverse=True)
    return jsonify({
        "status": "success",
        "overlapping_count": len(overlap_results),
        "total_overlapping_stocks": overlap_results,
        "total_direct_value": round(total_direct_value, 2),
        "total_indirect_value": round(total_indirect_value_all, 2),
        "active_funds_evaluated": len(mf_holdings)
    })


@app.route("/api/supabase/snapshot", methods=["POST"])
def post_supabase_snapshot():
    """Receives parsed stock snapshot records, quarterly fundamentals, and audit metadata."""
    body = request.get_json(silent=True) or {}
    records = body.get("records", [])
    if not records and body.get("ticker"):
        records = [body]
    quarterly_records = body.get("quarterly_records", [])
    audit_updates = body.get("audit_metadata") or []

    daily_res = supabase_service.upsert_daily_snapshots(records) if records else {"status": "skipped", "count": 0}
    derived_meta_res = daily_res.pop("audit_metadata", None) if isinstance(daily_res, dict) else None
    quarterly_res = supabase_service.upsert_quarterly_fundamentals(quarterly_records) if quarterly_records else {"status": "skipped", "count": 0}
    if audit_updates:
        meta_res = supabase_service.upsert_stock_audit_metadata(audit_updates)
    elif isinstance(derived_meta_res, dict):
        meta_res = derived_meta_res
    else:
        meta_res = {"status": "skipped", "count": 0}

    ok = any(r.get("status") == "success" for r in (daily_res, quarterly_res, meta_res))
    err_status = daily_res.get("status") or quarterly_res.get("status") or meta_res.get("status") or "error"

    return jsonify({
        "status": "success" if ok else err_status,
        "daily_count": daily_res.get("count", 0),
        "quarterly_count": quarterly_res.get("count", 0),
        "metadata_count": meta_res.get("count", 0),
        "daily": daily_res,
        "quarterly": quarterly_res,
        "audit_metadata": meta_res
    })


@app.route("/api/supabase/snapshots/missing-fundamentals", methods=["POST"])
def post_missing_fundamentals():
    """Updates missing_fundamentals and audit timestamps in `stock_audit_metadata`."""
    body = request.get_json(silent=True) or {}
    updates = body.get("snapshots") or body.get("records") or []
    res = supabase_service.upsert_stock_audit_metadata(updates)
    return jsonify(res), (200 if res.get("status") in ("success", "skipped") else 500)


@app.route("/api/supabase/history/<symbol>", methods=["GET"])
def get_supabase_history(symbol):
    """Returns rolling daily stats for analysis and multi-week trend comparisons."""
    limit = int(request.args.get("limit", 90))
    history = supabase_service.get_stock_history(symbol, limit=limit)
    return jsonify({"status": "success", "symbol": symbol.upper(), "data": history})


@app.route("/api/supabase/analytics", methods=["GET"])
def get_supabase_analytics():
    """Returns aggregated daily snapshot history, quarterly fundamentals, and audit metadata."""
    snap_limit = int(request.args.get("snap_limit", 1200))
    q_limit = int(request.args.get("q_limit", 2000))
    meta_limit = int(request.args.get("meta_limit", 1200))
    snapshots = supabase_service.get_all_recent_snapshots(limit=snap_limit)
    quarters = supabase_service.get_all_quarterly_fundamentals(limit=q_limit)
    audit_metadata = supabase_service.get_stock_audit_metadata(limit=meta_limit)
    return jsonify({
        "status": "success",
        "snapshots": snapshots,
        "quarters": quarters,
        "audit_metadata": audit_metadata
    })


if __name__ == "__main__":
    port = int(os.environ.get("PORT", 8000))
    app.run(host="0.0.0.0", port=port)