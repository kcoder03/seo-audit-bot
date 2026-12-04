# Phase 09 — Level Up: Build Your SEO Agent & Stretch Goals

**Goal:** Once v1 is live, evolve the audit tool into an autonomous **named SEO agent** with human-in-the-loop approval, plus optional stretch features.

---

## 1. Named SEO Agent Workflow

1. User creates an agent, gives it a name, and assigns it to their site.
2. Agent re-scans on a schedule and diffs results against the previous scan.
3. When issues appear, the agent plans and prepares fixes (rewritten copy, alt text, structured data, corrected tags).
4. Agent sends a weekly digest: what improved, what regressed, and top 3 fixes for the week.
5. User can chat with the agent about their report and ask it to explain or regenerate any fix.
6. **Advanced (Human-in-the-Loop):** Only with explicit user approval does the agent apply changes via the site's CMS/API.

### Technical Learning Focus
- [ ] GCP tooling for tool-calling AI agents (scanner, SEO checks, database tools)
- [ ] How Gemini selects tools and structures multi-step plans
- [ ] Enforcing human approval gates before any external write/mutation

---

## 2. Stretch Goals

- [ ] Full-site crawler (multi-page scan with a configurable crawl limit)
- [ ] Side-by-side competitor comparison
- [ ] AI search visibility tracking (how often the site appears in AI-generated answers)
- [ ] Browser extension to audit the active tab
- [ ] Shareable public report link
