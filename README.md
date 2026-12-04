# SEO Audit Bot

An AI-powered SEO audit web tool built from scratch on Google Cloud and Gemini (Vertex AI). Paste any public website URL—plain HTML, WordPress, legacy Java/JSP, or client-rendered React SPAs—to get a 0–100 score across 10 core SEO checks, plain-English explanations, and ready-to-paste code fixes.

## Repository Structure

```text
.
├── frontend/            # React + Vite + Tailwind CSS UI (Phase 03)
├── api/                 # FastAPI web API (Phase 05/06)
├── worker/              # Async scan worker: scraper + SEO checks + Gemini (Phase 05/06)
├── plan/                # Phase-by-phase specs, market research, and GCP architecture
└── docker-compose.yml   # Local multi-container development setup
```

## Run Locally with Docker

```bash
docker compose up --build
```

- **Frontend:** `http://localhost:5173`
- **API:** `http://localhost:8000` (`/health`, `/docs`)
- **Worker:** `http://localhost:8001` (`/health`, `/docs`)
