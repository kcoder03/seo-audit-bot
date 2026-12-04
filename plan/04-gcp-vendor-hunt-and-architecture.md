# Phase 04 — Hunt for GCP Services & Design the Pipeline

**Goal:** Follow Ground Rule #3 (**Be the vendor hunter**): for each job below, research GCP documentation, compare 2–3 options, choose one, and record a one-line reason. Then draw the end-to-end scan pipeline.

**Done When:**
- [x] Every row in the table has your chosen GCP service and a one-line reason
- [x] Drawn diagram of the 8-step scan pipeline

---

## 1. GCP Vendor Hunt Table

*(Service names are intentionally blank—you will research, compare, and fill these in during Phase 04.)*

| # | The Job | Your Hint | Options Compared (2–3) | Your Pick | One-Line Reason |
| --- | --- | --- | --- | --- | --- |
| 1 | Run your backend container without managing servers | A serverless service that scales to zero when nobody uses it | Cloud Run, App Engine, GKE Autopilot | **Cloud Run** | Stateless container execution with scale-to-zero, pay-per-millisecond billing, and enough RAM/timeout for a headless browser. |
| 2 | Store your container images | A private registry for Docker images, close to where they run | Artifact Registry, Container Registry (deprecated) | **Artifact Registry** | GCP's active private Docker registry offering same-region, low-latency pulls into Cloud Run. |
| 3 | Host the frontend website | Fast static hosting with HTTPS and a custom domain | Firebase Hosting, Cloud Storage + Load Balancer, Cloud Run (Nginx) | **Firebase Hosting** | Global CDN with free HTTPS, SPA fallback routing for Vite/React, and optional native rewrites to Cloud Run. |
| 4 | Sign users up and log them in | A ready-made sign-in service with email and Google login | Firebase Auth, Identity Platform, DIY JWT auth | **Firebase Auth / Cloud Identity Platform** | Drop-in Email + Google login with easy server-side JWT verification (and an upgrade path to Identity Platform for SAML/OIDC SSO). |
| 5 | Save scan results and history | A serverless NoSQL database that stores JSON-like documents | Cloud Firestore, Cloud SQL, Bigtable | **Cloud Firestore** | Serverless NoSQL document database storing JSON-like scan records and user history with zero idle management and optional real-time sync. |
| 6 | Store PDF reports and screenshots | Object storage with buckets, like a hard drive in the cloud | Cloud Storage, Filestore, Persistent Disk | **Cloud Storage** | Bucket-based object storage for PDF reports and screenshots, served privately via time-limited Signed URLs. |
| 7 | Run long scans in the background | A message or task queue that hands jobs to workers | Cloud Tasks, Pub/Sub, Cloud Workflows | **Cloud Tasks** | Managed HTTP push queue dispatching single scan jobs to a private Cloud Run worker with OIDC auth, rate/concurrency limits, and retries. |
| 8 | Re-scan saved sites every week | A cron-style scheduler that triggers jobs on a timer | Cloud Scheduler, VM cron, container cron | **Cloud Scheduler** | Managed serverless cron service sending OIDC-authenticated weekly HTTP triggers for recurring site re-scans. |
| 9 | Call Gemini for AI analysis | Google's AI platform that gives you access to Gemini models | Vertex AI, Gemini Developer API (AI Studio) | **Vertex AI** | Enterprise AI platform giving Cloud Run IAM-authenticated access to Gemini (multimodal + structured JSON) with zero hard-coded API keys. |
| 10 | Build your SEO agent later | Google's tooling for building AI agents that use tools and take actions | Google ADK / Vertex AI Agent Builder, raw function-calling loop | **Google ADK / Vertex AI Agent Builder** | Official framework and managed runtime for multi-step tool-calling agents with human-in-the-loop approval gates. |
| 11 | Get speed and mobile scores | A free Google API that measures page performance | PageSpeed Insights API, self-hosted Lighthouse CLI | **PageSpeed Insights API** | Free managed Google REST API returning Lighthouse mobile/desktop scores and Core Web Vitals (`LCP`, `INP`, `CLS`) without taxing our worker. |
| 12 | Keep API keys out of your code | A secure store for passwords and keys | Secret Manager, plain Cloud Run env vars, `.env` files | **Secret Manager** | Encrypted, versioned secret vault injecting keys into Cloud Run at runtime so zero secrets touch code. |
| 13 | Control who can access what | The identity and permissions system: service accounts and roles | Cloud IAM (Service Accounts + Least-Privilege Roles) | **Cloud IAM** | Controls exactly which internal services and people can access each resource via passwordless Service Accounts and least-privilege roles. |
| 14 | See errors and logs | Built-in logging and monitoring with alerts | Cloud Logging & Cloud Monitoring, third-party APM | **Cloud Logging & Cloud Monitoring** | Automatically captures container logs, tracks latency/errors, and triggers alerts on repeated failures. |
| 15 | Build and deploy on every push | A build service that runs your pipeline from GitHub | Cloud Build, GitHub Actions, manual `gcloud` deploys | **Cloud Build** | Connects to GitHub to run tests, build Docker images to Artifact Registry, and deploy to Cloud Run on push. |
| 16 | Stay within budget | Billing alerts that email you before costs grow | Cloud Billing Budgets & Alerts | **Cloud Billing Budgets & Alerts** | Tracks real-time spend and sends automated email alerts at budget thresholds before costs grow. |

---

## 2. End-to-End Scan Pipeline Diagram

Map these 8 steps onto the services you picked above:

1. User pastes a URL in the frontend.
2. Backend validates URL (safe & valid), creates a scan record, and returns a `scan_id`.
3. Scan job is pushed onto a queue.
4. Worker picks up the job, loads the page in a real browser (when needed), and collects HTML/data.
5. Worker runs SEO checks and calls the speed API.
6. Worker sends findings to Gemini for explanations and fixes.
7. Results are saved to the database and the PDF report goes to object storage.
8. Frontend polls/checks `scan_id` until complete, then displays the results.

```mermaid
flowchart TD
    User["User Browser"]
    FH["Firebase Hosting (React UI)"]
    Auth["Firebase Auth (Email / Google JWT)"]
    API["Cloud Run: FastAPI API (Public)"]
    FS["Cloud Firestore (Scans & History DB)"]
    Tasks["Cloud Tasks (Async Queue)"]
    Worker["Cloud Run: Scan Worker (Private, Headless Browser)"]
    PSI["PageSpeed Insights API (Speed & CWV)"]
    VAI["Vertex AI (Gemini Explanations, Code & Alt Text)"]
    GCS["Cloud Storage Bucket (PDF Reports + Signed URLs)"]
    Sched["Cloud Scheduler (Weekly Re-scans)"]

    User -->|"1. Paste URL"| FH
    User <-->|"Sign in / JWT"| Auth
    FH -->|"2. POST /scans (+ JWT)"| API
    API -->|"Validate URL + Create scan record"| FS
    API -->|"3. Enqueue scan_id"| Tasks
    API -->|"Return scan_id immediately"| FH
    Tasks -->|"4. OIDC HTTP dispatch"| Worker
    Worker -->|"Load page (HTTP or Headless Chrome) & run 10 checks"| Worker
    Worker -->|"5. Fetch mobile/desktop scores"| PSI
    Worker -->|"6. Generate fixes & alt text (IAM auth)"| VAI
    Worker -->|"7a. Save completed JSON"| FS
    Worker -->|"7b. Upload PDF report"| GCS
    FH -->|"8. Poll GET /scans/{id} & download Signed URL"| API
    API <--> FS
    API -->|"Generate temporary Signed URL"| GCS
    Sched -->|"Weekly OIDC trigger"| API
```
