# Phase 06 — Build the Backend (Python)

**Goal:** Build the smart page reader, SEO checks engine, Gemini analysis layer, and FastAPI endpoints matching the Phase 03 JSON contract.

**Done When:**
- [ ] Scan all 10+ test URLs locally in Docker and see accurate results with Gemini fixes in your UI.

---

## 6A — Read Any Kind of Page

- [ ] Understand browser loading lifecycle: raw HTML vs. client-side JS rendering.
- [ ] Build basic HTTP fetch + HTML parser (test on plain HTML & old Java JSP/servlet sites).
- [ ] Integrate headless browser automation for JS-heavy sites (test on React SPA).
- [ ] Implement **smart switching**: HTTP fetch first; fall back to headless browser if content looks empty or mostly `<script>` tags.
- [ ] Handle edge cases: redirects, timeouts, slow sites, legacy encodings, cookie banners, bot blocks, `robots.txt` respect, honest `User-Agent`.

### 10+ Real-World Test URLs

| # | URL | Site Type (React / Plain HTML / WordPress / Java JSP) | Fetch Mode Used | Status / Notes |
| --- | --- | --- | --- | --- |
| 1 | | | | |
| 2 | | | | |
| 3 | | | | |
| 4 | | | | |
| 5 | | | | |
| 6 | | | | |
| 7 | | | | |
| 8 | | | | |
| 9 | | | | |
| 10 | | | | |

---

## 6B — The SEO Checks Engine

Each check is a small standalone function returning `pass/fail`, `severity`, and `evidence`.

- [ ] Title tag present & sensible length
- [ ] Meta description present & sensible length
- [ ] One clear main `<h1>` and logical heading hierarchy
- [ ] Images missing `alt` text
- [ ] Broken internal & external links
- [ ] Mobile viewport setting
- [ ] Canonical tag, `robots.txt`, and `sitemap.xml`
- [ ] Structured data (JSON-LD / Schema.org) present
- [ ] Speed & mobile scores from Google's free performance API
- [ ] Weighted overall score (`0–100`)

*(Adjust check list to match what we lock in Phase 02.)*

---

## 6C — The Gemini Layer

- [ ] Authenticate to Gemini inside GCP via service account (never hard-code API keys).
- [ ] Send structured check findings (not raw full HTML) to explain issues in plain English and rank fixes by impact.
- [ ] Generate improved title, meta description, and ready-to-paste fix code (e.g., structured data, meta tags).
- [ ] Multimodal image understanding: generate real `alt` text for images missing it.
- [ ] Enforce structured JSON output from Gemini.
- [ ] Cost control: send minimal context + cache results per URL.

---

## 6D — The API (FastAPI)

- [ ] `POST /scans` — Validate URL, create scan record, return `scan_id`.
- [ ] `GET /scans/{scan_id}` — Get scan status & full results matching Phase 03 JSON contract.
- [ ] `GET /scans` — List a user's scan history.
- [ ] `GET /scans/{scan_id}/report` — Download PDF report.
