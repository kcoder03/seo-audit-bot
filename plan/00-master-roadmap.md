# SEO Audit Bot — Master Roadmap

**Mission:** Build a web tool where anyone pastes their website URL and gets back a clear report of what is wrong with their site's SEO, why it matters, and exactly how to fix it—explained by AI.

---

## Ground Rules

1. **Google Cloud only.** No AWS or any other cloud.
2. **Gemini only for AI.** Every AI feature uses Google's Gemini models through Google Cloud. No outside AI providers.
3. **Be the vendor hunter.** Never jump straight to a GCP service name—start from the job, compare 2–3 GCP options, and record why you picked one.
4. **AI is your pair programmer, not your replacement.** Plan, learn, and debug together, while understanding every line added, changed, or removed.

---

## Product Pillars

- **Read any website correctly:** Modern React/JS apps, plain HTML sites, WordPress, and old server-rendered Java (JSP/servlet) pages.
- **Check for SEO problems:** Titles, descriptions, headings, images, links, mobile readiness, speed, sitemaps, and crawl rules.
- **Explain with AI:** Plain-English explanations, fixes ranked by impact, and ready-to-use improved wording.
- **Remember users:** Sign-in, scan history, and downloadable reports.

---

## Phase Tracker & "Done When" Gates

Do not move to the next phase until the current phase's **Done When** checkpoint is met.

| Phase | Name | Plan Document | Status | Done When Checkpoint |
| --- | --- | --- | --- | --- |
| **01** | Understand the market | [01-market-research.md](./01-market-research.md) | `Done` | Comparison sheet of at least 6 tools, a folder of screenshots (`screenshots/`), a must-have feature list, and a separate AI feature list. |
| **02** | Plan the product with AI | [02-product-spec-and-flow.md](./02-product-spec-and-flow.md) | `Done` | One-page spec and a sketch/diagram of the user flow. |
| **03** | Build the full UI first | [03-ui-and-data-contract.md](./03-ui-and-data-contract.md) | `Done` | Click through every screen end-to-end with fake data, mobile-ready, and sample JSON contract is final. |
| **04** | Hunt for GCP services | [04-gcp-vendor-hunt-and-architecture.md](./04-gcp-vendor-hunt-and-architecture.md) | `Done` | Every row in the GCP job table has your chosen service with a one-line reason, plus a drawn pipeline diagram. |
| **05** | Set up your machine | [05-local-setup-and-repo-structure.md](./05-local-setup-and-repo-structure.md) | `In Progress` | Frontend and a dummy backend run locally in Docker, and your code is on GitHub (with GCP project + billing alert set). |
| **06** | Build the backend | [06-backend-and-ai-design.md](./06-backend-and-ai-design.md) | `Pending` | Scan all 10 test URLs locally in Docker and see correct results with Gemini fixes in your UI. |
| **07** | Put it live on GCP | [07-gcp-deployment-checklist.md](./07-gcp-deployment-checklist.md) | `Pending` | A friend on another device can sign up, scan a site, and download a report from your live URL. |
| **08** | Test, secure, automate | [08-testing-security-cicd.md](./08-testing-security-cicd.md) | `Pending` | Push to GitHub deploys automatically, tests pass, and private IP addresses are blocked. |
| **09** | Level up: your SEO agent | [09-seo-agent-and-stretch-goals.md](./09-seo-agent-and-stretch-goals.md) | `Pending` | Named AI SEO agent works with tool calling, scheduled digests, report chat, and human approval. |
