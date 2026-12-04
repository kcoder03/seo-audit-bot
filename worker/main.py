from fastapi import FastAPI
from pydantic import BaseModel

app = FastAPI(title="SEO Audit Bot Worker", version="0.1.0")


class ScanJob(BaseModel):
    scan_id: str
    url: str


@app.get("/health")
def health_check():
    """Health probe for Docker Compose and Cloud Run."""
    return {"status": "ok", "service": "worker"}


@app.post("/tasks/scan")
def handle_scan_task(job: ScanJob):
    """Dummy scan endpoint for Phase 05 (real scraper + Gemini arrive in Phase 06)."""
    return {
        "status": "accepted",
        "scan_id": job.scan_id,
        "url": job.url,
        "message": "Worker received scan job (Phase 05 dummy handler).",
    }
