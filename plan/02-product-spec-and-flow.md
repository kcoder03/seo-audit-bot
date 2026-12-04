# Phase 02 — Plan the Product with AI

**Goal:** Lock our concrete **v1 scope**, **user flow**, **screen list**, and **one-page product spec** based on Phase 01 research before writing UI code in Phase 03.

**Done When:**
- [x] One-page spec written and finalized
- [x] User flow diagram completed

---

## 1. Version 1 Scope (Locked)

### Selected SEO Checks (10 Mandatory Checks)
1. **Title Tag** — Present, non-empty, optimal length (`50–60` chars).
2. **Meta Description** — Present, non-empty, optimal length (`120–160` chars).
3. **Heading Structure (`H1`–`H6`)** — Exactly one `<h1>`, logical hierarchy without skipped or empty headings.
4. **Images & `alt` Attributes** — Total image count and exact list of images missing `alt` text.
5. **Broken Links & Link Profile** — Detect broken internal/external links (`4xx`/`5xx`) plus internal vs. external link summary.
6. **Mobile Readiness / Viewport** — Valid `<meta name="viewport">` tag for mobile rendering.
7. **HTTPS, Canonical & Indexability** — HTTPS/SSL active, valid `<link rel="canonical">`, and no unintentional `noindex` directive.
8. **Crawlability (`robots.txt` & `sitemap.xml`)** — Accessible `robots.txt` (including crawler access check) and valid `sitemap.xml`.
9. **Structured Data (JSON-LD / Schema.org)** — Detect presence and validity of structured data.
10. **Page Speed & Core Web Vitals** — Mobile & Desktop performance scores plus LCP, INP, and CLS via Google's free PageSpeed Insights API.

*(UI companion from Checks 1 & 2: **Google SERP Snippet Preview**.)*

### Selected AI Features (3 Gemini Features for v1)
1. **Plain-English Explanations & Impact-Ranked Action Plan** — Translates technical findings into clear "why it matters" language and ranks fixes (`High / Medium / Low` impact).
2. **One-Click Copy-Paste Fixes + Before/After SERP Preview** — Generates optimal-length `<title>` and `<meta name="description">` rewrites (previewed live as Before vs. After in the Google SERP card) plus ready-to-paste JSON-LD structured data when missing/invalid.
3. **Multimodal AI Image `alt` Text Generator** — Uses Gemini Vision to inspect images missing `alt` attributes and generate accurate, copy-pasteable `alt="..."` text.

### Parked for Later (v2 / Phase 09)
- Named AI SEO Agent (weekly diffs, digest emails, human-approved CMS fixes)
- Interactive report follow-up chat (`Ask AI`)
- AI Search / GEO brand visibility tracking across LLMs
- Full-site multi-page crawler & side-by-side competitor comparison
- Keyword research, backlink database, and white-label agency PDFs

---

## 2. What Makes Our Product Different?

1. **Reliable on *any* tech stack:** Unlike lightweight checkers (e.g., Semrush's quick checker failing on JS-heavy pages), our Phase 6A smart reader handles plain HTML, WordPress, legacy Java JSP/servlets, and React SPAs accurately.
2. **Actionable fixes, not just red X marks:** Every failed check comes with a plain-English reason, impact rank, and ready-to-paste code or rewritten copy—no blurred scores or paywall traps.
3. **Clean, distraction-free UX:** Combines AIOSEO's uncluttered hero & progress bar, Rank Math's pass/warn/fail visual clarity, and SEOptimer's SERP preview & priority table—without promo banners or upsell clutter.

---

## 3. End-to-End User Flow

```mermaid
flowchart LR
    A["Landing Page<br/>(Paste URL or Try Sample)"] --> B{"Valid URL?"}
    B -- No --> A1["Inline Validation Error"]
    B -- Yes --> C["Scan in Progress<br/>(Step-by-step live status)"]
    C -- Unreachable / Failed --> C1["Graceful Error + Retry"]
    C -- Complete --> D["Results Dashboard<br/>(0-100 Score, Summary, SERP Preview, Priority Issues)"]
    D --> E["Single Issue View<br/>(Evidence, Why It Matters, Gemini Fix + Copy Code)"]
    D --> F["Download PDF Report"]
    D --> G{"Signed In?"}
    G -- No --> H["Login / Sign-Up<br/>(Google or Email)"]
    H --> I["Scan History & Saved Sites"]
    G -- Yes --> I
    I --> J["Settings<br/>(Account & Weekly Re-scan Prefs)"]
```

---

## 4. Screen Inventory

| Screen | Purpose | Key Elements & Actions | What "Good" Looks Like |
| --- | --- | --- | --- |
| **Landing** | Entry point | URL input box, `Analyze Site` CTA, 1-click sample URL chips (`Try sample`), concise 3-step explanation | Clean, calm, zero promo banners; user starts a scan in <5 seconds |
| **Scan in Progress** | Live scan feedback | URL being scanned, staged steps (`Fetching page → Running 10 SEO checks → Generating Gemini fixes`), cancel/retry option | Clear progress so the user never thinks the page froze |
| **Results** | Audit summary | `0–100` score ring, `Passed / Warnings / Critical` bar, **Before/After Google SERP Preview**, category filter tabs, priority-sorted issue list, `Download Report` button | Scannable in 10 seconds; highest-impact fixes immediately obvious |
| **Single Issue View** | Deep dive + AI fix | Pass/fail badge, severity, raw evidence found on page, plain-English "Why it matters", Gemini suggested rewrite/code with 1-click `Copy` button (and image preview for `alt` text fixes) | Both non-technical owners and developers know the exact next action |
| **History** | Saved scans | List of past scanned URLs, timestamps, score badge, score delta vs. previous scan, `View Report` & `Re-scan` buttons, friendly empty state | Instant comparison of site progress over time |
| **Login** | Authentication | Split-screen clean sign-in with Google + Email/Password; optional until user wants to save history or download/schedule reports | Smooth, non-intrusive; never blocks running a first quick audit |
| **Settings** | Account & preferences | Profile info, sign out, future toggle for weekly re-scan alerts | Simple and minimal |

---

## 5. One-Page Product Spec

- **Product Name (Working):** SEO Audit Bot
- **Target User:** Solo founders, developers, small business owners, and junior marketers who want clear, accurate SEO diagnostics and ready-to-use fixes without paying $129+/mo or deciphering jargon.
- **Core Problem Solved:** Existing free SEO checkers either misread JavaScript-rendered pages, bury users under 50 noisy metrics, blur out key sections behind upsells, or tell you what is broken without giving you the fix.
- **v1 Success Criteria:**
  - Any user can paste a public URL (plain HTML, WordPress, Java/JSP, or React SPA) and receive an accurate 0–100 audit across 10 core checks.
  - Gemini explains each issue in plain English, ranks fixes by impact, rewrites titles/meta descriptions with a SERP preview, generates missing JSON-LD where needed, and writes `alt` text for images missing it.
  - Signed-in users can view scan history and download a clean report.
- **Out of Scope for v1:** Multi-page site crawling, autonomous live CMS editing, backlink index, keyword rank tracking, and LLM citation/GEO monitoring (all deferred to Phase 09).
