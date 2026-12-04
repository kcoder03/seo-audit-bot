# Phase 08 — Test, Secure, and Automate

**Goal:** Harden the product so it is safe, reliable, cost-controlled, and portfolio/recruiter-ready.

**Done When:**
- [ ] A push to GitHub `main` deploys automatically
- [ ] All tests pass
- [ ] Private/internal IP addresses are blocked against SSRF

---

## 1. Automated Testing

- [ ] Unit tests for every individual SEO check function
- [ ] Unit tests for URL validation & SSRF blocker
- [ ] End-to-end test scanning the 10+ test URLs

## 2. Security & Abuse Prevention

- [ ] **SSRF Protection:** Block non-HTTP(S) schemes (`file://`, `ftp://`, `gopher://`), localhost, loopback, link-local (`169.254.169.254` metadata IP), and private IP ranges (`10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`, IPv6 equivalents), including after DNS resolution and redirects.
- [ ] **Rate Limiting:** Per-user and per-IP request limits.
- [ ] **Resource Caps:** Maximum downloadable HTML/page size and strict fetch/render timeouts.

## 3. CI/CD, Observability & Cost Audit

- [ ] **CI/CD:** On push to `main`, automatically run tests, build container images, and deploy.
- [ ] **Logging & Monitoring:** Track error rates, scan durations, and Gemini token/cost usage; configure failure alerts.
- [ ] **Budget Check:** Measure actual cost per scan and trim unnecessary token or compute waste.
