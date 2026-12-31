import os, pathlib, uuid
from typing import Any, Dict, List, Optional
from fastapi import FastAPI, Header, HTTPException
from pydantic import BaseModel, Field
import httpx

app = FastAPI(title="LUXOR9 Always-on Worker Server")
ROOT = pathlib.Path(os.getenv("LUXOR9_ROOT", "/app"))
JOBS: Dict[str, Dict[str, Any]] = {}

class Job(BaseModel):
    id: str
    title: str = "Untitled shot"
    type: str = "previz"
    preset: str = "orbit_360"
    duration: float = 5
    project: str = "projects/demo30"

class FilmJob(BaseModel):
    jobId: Optional[str] = None
    id: Optional[str] = None
    tenantSlug: str = "luxor9"
    brief: str = ""
    duration: float = 30
    format: str = "9:16"
    shots: List[Dict[str, Any]] = Field(default_factory=list)
    renderProfile: str = "brand_4k_vertical"
    finalRenderer: str = "moviepy"
    proof: bool = False

def require_worker_token(authorization: Optional[str]):
    expected = os.getenv("WORKER_TOKEN", "")
    if not expected:
        raise HTTPException(status_code=503, detail="WORKER_TOKEN not configured")
    if authorization != "Bearer " + expected:
        raise HTTPException(status_code=401, detail="worker token required")

@app.get("/health")
def health():
    return {"ok": True, "service": "luxor9-worker-server", "version": "12.0.0"}

@app.get("/health/ready")
def health_ready(authorization: Optional[str] = Header(default=None)):
    require_worker_token(authorization)
    return {
        "ok": True,
        "service": "luxor9-worker-server",
        "version": "12.0.0",
        "render_profile": os.getenv("RENDER_PROFILE", "brand_4k_vertical"),
        "final_renderer": os.getenv("FINAL_RENDERER", "moviepy"),
        "comfyui": "configured" if os.getenv("COMFYUI_URL") else "not_configured",
        "blender_bin": os.getenv("BLENDER_BIN", "blender"),
        "jobs": len(JOBS),
    }

@app.post("/jobs")
def create_job(job: FilmJob, authorization: Optional[str] = Header(default=None)):
    require_worker_token(authorization)
    job_id = job.jobId or job.id or ("film_" + uuid.uuid4().hex[:12])
    record = {
        "jobId": job_id,
        "tenantSlug": job.tenantSlug,
        "brief": job.brief,
        "duration": job.duration,
        "format": job.format,
        "shots": job.shots,
        "renderProfile": job.renderProfile,
        "finalRenderer": job.finalRenderer,
        "proof": job.proof,
        "status": "queued",
        "route": "worker_queue",
        "note": "Accepted by worker contract. Render completion is T2 evidence, not claimed here.",
    }
    JOBS[job_id] = record
    return record

@app.get("/jobs/{job_id}")
def get_job(job_id: str, authorization: Optional[str] = Header(default=None)):
    require_worker_token(authorization)
    if job_id not in JOBS:
        raise HTTPException(status_code=404, detail="job not found")
    return JOBS[job_id]

@app.post("/jobs/route")
def route(job: Job, authorization: Optional[str] = Header(default=None)):
    require_worker_token(authorization)
    routes = {
        "dialogue": "manual_flagship_plate",
        "identity_orbit": "comfyui_wan_vace_phantom",
        "hero": "hf_zerogpu_or_comfyui",
        "product": "blender_depth_parallax",
        "finish": "moviepy_or_ffmpeg_4k",
        "previz": "comfyui_wan_fast"
    }
    return {"job": job.model_dump(), "worker": routes.get(job.type, "comfyui_wan_fast"), "blender_control_required": True}

@app.get("/comfyui/health")
async def comfyui_health(authorization: Optional[str] = Header(default=None)):
    require_worker_token(authorization)
    url = os.getenv("COMFYUI_URL", "http://127.0.0.1:8188").rstrip("/") + "/system_stats"
    try:
        async with httpx.AsyncClient(timeout=5) as client:
            r = await client.get(url)
            return {"ok": r.status_code == 200, "status": r.status_code}
    except Exception as e:
        return {"ok": False, "error": type(e).__name__}

@app.post("/blender/control")
def blender_control(job: Job, authorization: Optional[str] = Header(default=None)):
    require_worker_token(authorization)
    script = ROOT / "workers" / "blender" / "camera_rig.py"
    if not script.exists():
        script = pathlib.Path("workers/blender/camera_rig.py")
    cmd = [os.getenv("BLENDER_BIN", "blender"), "-b", "--python", str(script), "--", "--shot", job.id, "--preset", job.preset, "--duration", str(job.duration), "--project", job.project]
    return {"accepted": True, "command": cmd, "note": "Run on worker host with Blender installed. API returns command for queue runner."}

@app.post("/render/final")
def render_final(job: Job, authorization: Optional[str] = Header(default=None)):
    require_worker_token(authorization)
    renderer = os.getenv("FINAL_RENDERER", "moviepy")
    script = "finish/moviepy_render.py" if renderer == "moviepy" else "finish/render.py"
    return {"accepted": True, "renderer": renderer, "command": ["python", script, job.project], "profile": os.getenv("RENDER_PROFILE", "brand_4k_vertical")}
