"""ReTreevolution AI Inference Server."""

from fastapi import FastAPI
from datetime import datetime, timezone

app = FastAPI(
    title="ReTreevolution AI Serving",
    description="ML inference endpoints for satellite change detection, audio classification, and more.",
    version="0.1.0",
)


@app.get("/")
async def root():
    """Health check / hello world."""
    return {
        "service": "ReTreevolution AI Serving",
        "status": "running",
        "version": "0.1.0",
        "timestamp": datetime.now(timezone.utc).isoformat(),
    }


@app.get("/health")
async def health():
    """Readiness probe for orchestrators."""
    return {"status": "healthy"}
