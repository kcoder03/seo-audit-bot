# Phase 05 — Set Up Your Machine & Repo Structure

**Goal:** Prepare your local environment and repository so the exact same code runs in containers on your laptop and in Google Cloud.

**Done When:**
- [ ] Frontend and a dummy backend run locally in Docker
- [ ] Code is pushed to GitHub
- [ ] GCP account, CLI, project, and day-1 billing alert are configured

---

## 1. Local Environment Checklist

- [ ] **Docker:** Install Docker, understand images, containers, `Dockerfile`s, ports, and volumes.
- [ ] **Warm-up:** Containerize a minimal "hello world" API first to verify Docker works cleanly.
- [ ] **Multi-container runner:** Set up Docker Compose so frontend, API, and worker start together with one command.
- [ ] **Git & GitHub:** Create repo, practice `commit`, `branch`, `pull request`, and `merge`.
- [ ] **GCP Account:** Activate free credits, create dedicated project, install `gcloud` CLI, and set a **billing alert on day one**.

---

## 2. Planned Repository Structure

```text
seo-audit-bot/
├── frontend/          # React app (Phase 03)
├── api/               # FastAPI web API (Phase 06D)
├── worker/            # Scan worker: page reader + SEO checks + Gemini (Phase 06A–6C)
├── docker-compose.yml # Local multi-container orchestration
└── README.md
```

- [ ] Push Phase 03 UI code + dummy backend to GitHub.
