"""FastAPI starter for Rebasable. The platform sets PORT; health checks hit /healthz."""
import os
import time

from fastapi import FastAPI
from pydantic import BaseModel

app = FastAPI(title="Rebasable FastAPI starter")
STARTED = time.time()


class Item(BaseModel):
    name: str
    price: float = 0


@app.get("/")
def index():
    return {
        "message": "Hello from FastAPI on Rebasable",
        "service": os.environ.get("REBASABLE_SERVICE_NAME"),
        "uptime_seconds": round(time.time() - STARTED),
        "docs": "/docs",
    }


@app.get("/healthz")
def healthz():
    return {"ok": True}


@app.post("/items")
def create_item(item: Item):
    return {"received": item}
