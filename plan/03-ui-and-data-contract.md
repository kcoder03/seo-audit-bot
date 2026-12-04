# Phase 03 — Build the Full UI First (with Fake Data)

**Goal:** Build every screen in React + Tailwind CSS using hard-coded sample data (`frontend/src/data/mockScans.js`) so we can click through the entire product and lock the JSON contract before writing the backend.

**Done When:**
- [x] Click through every screen end-to-end with fake data
- [x] All in-between/error states handled
- [x] Responsive on mobile viewports
- [x] Sample JSON response finalized (`frontend/src/data/mockScans.js`)

---

## 1. Frontend Learning & Component Checklist

- [x] Vite + React + Tailwind CSS v4 + `react-router-dom` + `lucide-react` initialized
- [x] Mock Data Contract created in [`frontend/src/data/mockScans.js`](../frontend/src/data/mockScans.js)
- [x] Shared layout & responsive Navbar (`Navbar.jsx`)
- [x] Client-side routing across all 7 screens (`App.jsx`)
- [x] Mock scan runner with realistic staged progress transitions
- [x] Mobile-first responsive check across phone & desktop sizes

## 2. Screen & State Checklist

### Core Screens
- [x] Landing page (`/`)
- [x] Scan in progress (`/scanning/:scanId`)
- [x] Results overview (`/results/:scanId`)
- [x] Single issue detail + AI fix view (`/results/:scanId/issue/:issueId`)
- [x] Scan history (`/history`)
- [x] Login / Sign-up (`/login`)
- [x] Settings (`/settings`)

### In-Between & Error States
- [x] **Loading:** Staged scanning progress (`Fetching page → Running 10 SEO checks → Generating Gemini fixes`)
- [x] **Empty history:** Friendly first-time state with CTA to run first scan
- [x] **Invalid URL:** Clear inline validation (empty input, invalid scheme, malformed domain)
- [x] **Site unreachable / Scan failed:** Graceful error card (`unreachable-demo.test`) + retry option

---

## 3. Finalized JSON Contract (UI ↔ Backend Agreement)

Implemented in [`frontend/src/data/mockScans.js`](../frontend/src/data/mockScans.js). Phase 06's FastAPI backend (`GET /scans/{scan_id}`) must return this exact shape:

```json
{
  "scan_id": "scan_tdm_001",
  "url": "https://www.thedetailingmafia.com/",
  "domain": "thedetailingmafia.com",
  "status": "completed",
  "error": null,
  "created_at": "2026-11-26T14:25:00Z",
  "duration_ms": 4280,
  "fetch_method": "http | headless_browser",
  "overall_score": 74,
  "grade_label": "Needs Work",
  "summary": {
    "total_checks": 10,
    "passed": 5,
    "warnings": 3,
    "critical": 2
  },
  "serp_preview": {
    "before": { "title": "...", "url_display": "...", "description": "..." },
    "after": { "title": "...", "url_display": "...", "description": "..." }
  },
  "performance": {
    "mobile_score": 72,
    "desktop_score": 74,
    "core_web_vitals": { "lcp": "1.5s", "inp": "179ms", "cls": "0.23", "assessment": "fail" }
  },
  "checks": [
    {
      "id": "meta_description",
      "name": "Meta Description",
      "category": "On-Page SEO",
      "status": "fail | warning | pass",
      "severity": "high | medium | low | none",
      "impact_rank": 1,
      "evidence": "...",
      "why_it_matters": "...",
      "ai_fix": {
        "summary": "...",
        "ready_to_paste_code": "<meta ... />",
        "image_fixes": [
          {
            "image_url": "...",
            "current_alt": "",
            "suggested_alt": "...",
            "ready_to_paste_html": "<img ... />"
          }
        ]
      }
    }
  ]
}
```
