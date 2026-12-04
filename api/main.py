from fastapi import FastAPI

app = FastAPI(title="SEO Audit Bot API", version="0.1.0")


@app.get("/")
def read_root():
    """Minimal welcome endpoint for the Phase 05 Docker warm-up."""
    return {"message": "Hello from SEO Audit Bot API!"}


@app.get("/health")
def health_check():
    """Health probe used locally and later by Cloud Run."""
    return {"status": "ok", "service": "api"}
