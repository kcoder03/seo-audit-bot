# Phase 01 — Understand the Market

**Goal:** Study 6–10 existing SEO audit tools (a mix of free, paid, and newer AI-first ones) across **UI**, **Features**, and **Product/Pricing**.

**Done When:**
- [x] Comparison sheet of at least 6 tools (8 total: 6 tested with screenshots + 2 AI/technical benchmarks)
- [x] Folder of screenshots in [`screenshots/`](./screenshots/README.md) (landing, loading/scanning, results, report)
- [x] Must-have vs. nice-to-have SEO feature list
- [x] Separate AI feature list (marked `v1` or `later`)

---

## 1. Competitor Comparison Sheet

*(Tools #1–#6 were tested directly against `https://www.thedetailingmafia.com/` with screenshots stored in `plan/screenshots/`. Tools #7–#8 were researched as modern AI-agent and technical-crawler benchmarks.)*

| # | Tool Name & URL | Category | Top SEO Features | AI Features | What's Good (UI/UX & Output) | What's Annoying (Complaints / Friction) | Pricing & Gate |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | **SEOptimer** (`seoptimer.com`) | Freemium All-in-One Audit | Letter grade + 5 category sub-grades, On-Page SEO (Title, Meta, H1–H6, Keyword Consistency), Technical (`robots.txt`, `sitemap.xml`, SSL, Canonical, JSON-LD), Mobile/Desktop PageSpeed + Core Web Vitals, Backlinks, Tech Stack | GEO section (`llms.txt`, AI crawler check, LLM readability %), paid LLM Content Analysis | **Best overall report layout:** clean hero input, radar chart, live desktop & mobile device previews, **SERP Snippet Preview**, priority-ranked Recommendations table | Gates Keyword Rankings, LLM Content Analysis, GBP, and white-label PDF behind free-trial signup; very long single scroll | Free quick audit; trial / paid SaaS for PDF & deeper checks |
| 2 | **Semrush** (`semrush.com`) | Paid Enterprise Suite + Free Checker | Quick audit + 100-page Site Audit (`Site Health`, `Errors` vs `Warnings`, `Top Issues`, `Pages to Improve`, `Thematic Reports`, `Issue Trend`), Domain Overview | `AI Search Health` score, `AI Visibility` & `AI Sentiment` across ChatGPT, Google AI Overviews, AI Mode, Gemini | Clean example chips on landing (`google.com`, `apple.com`), live crawl progress (`60/100`), clear trend charts | **Quick checker accuracy bug:** falsely reported `Title missing`, `Meta missing`, `H1 missing`, `0 words` (`26/100`) while full Site Audit scored `79%`. Heavy upsells & blurred cards | Free quick check / 100-page trial; paid plans (~$129–$199+/mo) |
| 3 | **AIOSEO** (`aioseo.com/seo-analyzer/`) | WordPress Plugin + Free Web Analyzer | `0–100` score ring, `Critical / Recommended / Good` summary cards, Basic SEO, Advanced SEO, Performance, Search Preview, `Download Report` | Paid WordPress plugin includes tiered AI Credits (`10k–200k`) for content/meta assistance | **Cleanest landing & scanning UX:** 1 URL box, inline progress bar (`Scanning...`), uncluttered left category navigation | Aggressive Black Friday countdown clutter; built to sell a WordPress plugin; no live AI fixes in the free web tool | Free analyzer; WP plugin ~₹250–₹1,050/mo billed annually |
| 4 | **Rank Math** (`rankmath.com/tools/seo-analyzer/`) | WordPress Plugin + Free Web Analyzer | `0–100` donut gauge, `Passed / Warnings / Failed` bar chart (`20/28`, `1/28`, `7/28`), Basic SEO checks, `Share / Email / Print` | Paid WordPress Rank Math AI add-on | Clear pass/warn/fail visual breakdown; clean split-screen Login UI (Google / FB / WordPress.com / Email) | Older visual style; pushes WordPress plugin install instead of giving copy-pasteable fixes | Free analyzer; paid WP plugin + AI credits |
| 5 | **TrackMyVisibility / TMV** (`trackmyvisibility.com`) | AI Search / GEO Visibility Tracker | Brand visibility %, Avg Position, Rank, Net Sentiment, Competitor Matrix, Cited Domains across ChatGPT & Perplexity | `Quick Wins` (`Almost #1`, `Model gap`), `AI Suggestions` for competitors, prompt-level LLM tracking | Slick **2-step loading card** (`Generating...` → `Report Generated` → `View Report`) and dark analytics dashboard | Not a technical/on-page HTML SEO auditor (purely LLM brand monitoring) | Free 1-time report; 7-day trial / paid SaaS |
| 6 | **Altiv.AI** (`altiv.ai`) | Guided GEO Action Plan | 8-criteria page evaluation (`Reading your page...`) | Guided 4-step AI action plan + persistent `Ask AI` header button | **`Use the sample instead` button**, plain-English educational sidebar ("Why / Expected output") | Slow 4-step manual wizard instead of instant 1-click audit results | Free guided lead-gen tool |
| 7 | **Alli AI / Search Atlas (OTTO)** | Autonomous AI SEO Agents | Automated on-page auditing + live deployment | Auto-generates & deploys title tags, meta descriptions, schema markup, and internal links | Solves the "now what?" problem by producing actual fixes instead of just error lists | Expensive (~$99–$299+/mo) and risky when auto-pushing live changes without review | Paid SaaS ($99–$299+/mo) |
| 8 | **Screaming Frog / Ahrefs Site Audit** | Deep Technical Crawlers | Exhaustive broken-link checks, redirect chains, JS rendering, Core Web Vitals, status codes | Custom LLM/OpenAI API hooks (Screaming Frog) and AI content/meta patches (Ahrefs) | Gold standard for JS rendering accuracy and technical diagnostics | Intimidating tables and steep learning curve for everyday founders/developers | Free limited (500 URLs / verified sites); paid ~£245/yr or $129+/mo |

---

## 2. UI & End-to-End User Flow Observations

- **Landing page:** Single centered URL input works best (SEOptimer, AIOSEO, Semrush). Example chips (`google.com`) or a `Use sample URL` button (Altiv) reduce friction. Avoid countdown banners (AIOSEO/Rank Math).
- **Loading / scanning state:** Users need clear reassurance that work is happening—either an inline progress bar (AIOSEO) or a staged status card (`Fetching page → Running checks → Generating AI fixes`) ending in a clear ready state (TMV).
- **Results page:** Combining a `0–100` score ring (AIOSEO/Rank Math), a `Passed / Warning / Critical` count breakdown (Rank Math), and a **priority-ranked Recommendations list** (SEOptimer) makes results scannable in under 10 seconds.
- **Detailed report / export:** A **Google SERP Snippet Preview** (SEOptimer/AIOSEO) makes Title and Meta Description feedback immediately visual. Never blur metrics behind fake paywalls (Semrush); offer the full single-page audit free and put saved history, PDF download, and scheduled re-scans behind clean sign-in.
- **Critical technical insight:** On `thedetailingmafia.com`, Semrush's quick checker missed the page content (`0 words`, missing title/meta/H1), while SEOptimer read `1,415 words` and a 59-char title. Reliable **HTTP + headless browser rendering (Phase 6A)** is a genuine competitive edge.

---

## 3. SEO Checks Feature List

### Must-Have Checks (Selected 10 for v1)
- [x] **Title Tag** — Present and optimal length (`50–60` chars)
- [x] **Meta Description** — Present and optimal length (`120–160` chars)
- [x] **Heading Structure (`H1`–`H6`)** — Exactly one clear `<h1>`, logical hierarchy (no skipped/empty levels)
- [x] **Image `alt` Attributes** — Detect images missing `alt` text
- [x] **Broken Links & Link Profile** — Broken internal/external links (`4xx`/`5xx`) + internal/external link counts
- [x] **Mobile Readiness / Viewport** — Valid `<meta name="viewport">` configuration
- [x] **HTTPS & Canonical Tag** — SSL/HTTPS active + valid `<link rel="canonical">` + no accidental `noindex`
- [x] **Crawlability (`robots.txt` & `sitemap.xml`)** — Accessible `robots.txt` (checks search & AI crawlers) + valid `sitemap.xml`
- [x] **Structured Data (Schema.org / JSON-LD)** — Present and valid JSON-LD markup
- [x] **Page Speed & Core Web Vitals** — Mobile & Desktop scores + LCP/INP/CLS via Google's free PageSpeed Insights API

### Nice-to-Have Checks (Parked for v2+)
- [ ] Keyword consistency matrix & keyword density across tags
- [ ] Download page size breakdown & asset compression rates (Gzip/Brotli)
- [ ] Technology stack detection (CMS, frameworks, analytics)
- [ ] Open Graph / X Cards social metadata & favicon check
- [ ] `llms.txt` & LLM readability ratio (dedicated GEO deep dive)
- [ ] Multi-page duplicate title/meta crawl & backlink authority metrics

---

## 4. Separate AI Feature Hunt

| AI Feature | Seen in Which Tool(s)? | How They Do It | Can Gemini Power This? | Target (`v1` / `later`) |
| --- | --- | --- | --- | --- |
| **Plain-English explanations & impact-ranked fix plan** | Altiv.AI (teaching cues), SEOptimer (priority list) | Translates raw check failures into user-friendly explanations ranked High/Medium/Low | Yes (Gemini structured JSON) | **`v1`** |
| **One-click copy-paste fixes (Titles, Meta Descriptions, JSON-LD)** | Alli AI, Search Atlas OTTO, Ahrefs Patches | Rewrites tags to optimal length and generates valid Schema.org JSON-LD ready to paste | Yes (Gemini + SERP Before/After preview) | **`v1`** |
| **AI-written image `alt` text (multimodal)** | Modern AI SEO workflows | Looks at actual image pixels and writes descriptive `alt` text | Yes (Gemini Vision) | **`v1`** |
| **Named AI agents that monitor a site & apply fixes** | Search Atlas OTTO, Alli AI | Scheduled re-scans + autonomous or human-approved CMS updates | Yes (Gemini tool calling, Phase 09) | `later` |
| **Chat for follow-up questions about the report** | Altiv.AI (`Ask AI`) | Contextual Q&A grounded in the user's scan report | Yes (Gemini chat context, Phase 09) | `later` |
| **AI search visibility / GEO tracking** | TMV, Semrush AI Search | Tracks brand mentions & sentiment in ChatGPT/Perplexity/Gemini answers | Yes (Phase 09 stretch goal) | `later` |
| **Keyword ideas & content gaps vs. competitors** | Semrush, TMV | Compares domain keywords/topics against top competitors | Partially (needs search/SERP data, Phase 09) | `later` |
| **Full content rewriting for readability & search intent** | Surfer SEO, Writesonic | Rewrites long-form body copy around target keywords | Yes | `later` |
