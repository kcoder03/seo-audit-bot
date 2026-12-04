# Phase 07 — Put It Live on GCP

**Goal:** Move each local component onto the GCP services you picked in Phase 04—**one piece at a time**, testing after every single step.

**Done When:**
- [ ] A friend on another device can sign up, scan a site, and download a report from your live URL.

---

## Incremental Migration Steps

1. [ ] **Container Registry:** Push Docker images for API and worker.
2. [ ] **Serverless Containers:** Deploy API and worker (configure enough memory and request timeout for the headless browser in the worker).
3. [ ] **Database & Object Storage:**
   - [ ] Save scan records & history to your serverless document database.
   - [ ] Save PDF reports to object storage bucket.
   - [ ] Implement **signed download links** so users can only download their own reports.
4. [ ] **Background Queue:** Wire queue between API and worker so users don't wait on synchronous HTTP requests.
5. [ ] **Authentication:** Connect sign-in service (email + Google login) to frontend, and verify auth tokens on every protected API request.
6. [ ] **Frontend Hosting:** Deploy React app with HTTPS (and optional custom domain).
7. [ ] **Weekly Scheduler:** Schedule weekly re-scans for saved sites and flag score drops.
8. [ ] **Secrets & Least-Privilege IAM:** Move all credentials to the secret store and assign minimal IAM roles per service account.
