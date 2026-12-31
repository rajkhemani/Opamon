
#!/usr/bin/env python3
# LUXOR9 MCP server: tools, resources and prompts for the studio.
# Run: python mcp/luxor9_mcp_server.py
import json, pathlib
try:
    from mcp.server.fastmcp import FastMCP
except Exception as e:
    raise SystemExit("Install MCP SDK first: pip install -r mcp/requirements.txt") from e

mcp = FastMCP("luxor9-studio")
ROOT = pathlib.Path(__file__).resolve().parents[1]

@mcp.tool()
def studio_plan_film(tenant_slug: str, brief: str, duration_sec: int = 30) -> dict:
    return {"tenant": tenant_slug, "brief": brief, "duration_sec": duration_sec, "next": "Director Agent creates shot list, Camera Agent assigns Blender preset per shot, QA gate before render."}

@mcp.tool()
def studio_create_shot(tenant_slug: str, project: str, title: str, preset: str = "orbit_360", duration: float = 5, seed: int = 9001) -> dict:
    return {"tenant": tenant_slug, "project": project, "title": title, "preset": preset, "duration": duration, "seed": seed, "status": "draft", "blender_control_required": True}

@mcp.tool()
def blender_control_pass(project: str, shot_id: str, preset: str, duration: float) -> dict:
    return {"command": ["blender", "-b", "--python", "workers/blender/camera_rig.py", "--", "--shot", shot_id, "--preset", preset, "--duration", str(duration), "--project", project]}

@mcp.tool()
def comfyui_queue_workflow(workflow_path: str) -> dict:
    return {"command": ["python", "workers/comfyui/scripts/comfy_client.py", workflow_path]}

@mcp.tool()
def render_final_4k_moviepy(project: str, profile: str = "brand_4k_vertical") -> dict:
    return {"command": ["python", "finish/moviepy_render.py", project], "env": {"RENDER_PROFILE": profile, "FINAL_RENDERER": "moviepy"}}

@mcp.tool()
def qa_score_shot(identity: int, camera: int, motion: int, audio: int, brand: int, finish: int) -> dict:
    total = identity + camera + motion + audio + brand + finish
    return {"score": total, "gate": "paid_brand" if total >= 95 else "social" if total >= 90 else "rerender"}

@mcp.tool()
def version_snapshot(project: str, message: str) -> dict:
    return {"project": project, "message": message, "rule": "Commit timeline, config, preset and manifest. Tag studio version."}

@mcp.resource("luxor://config/studio")
def studio_config() -> str:
    p = ROOT / "config" / "studio.config.json"
    return p.read_text() if p.exists() else json.dumps({"error": "config missing"})

@mcp.resource("luxor://models/registry")
def model_registry() -> str:
    p = ROOT / "models" / "registry.json"
    return p.read_text() if p.exists() else json.dumps({"error": "registry missing"})

@mcp.resource("luxor://connectors/catalog")
def connector_catalog() -> str:
    p = ROOT / "connectors" / "composio.catalog.json"
    return p.read_text() if p.exists() else json.dumps({"error": "catalog missing"})

@mcp.prompt()
def director_brief(brand: str, offer: str) -> str:
    return "Create a 30 second premium film for " + brand + ". Offer: " + offer + ". Hook in 2 seconds, Blender control every shot, identity lock, QA 95 plus, 4K MoviePy finish."


@mcp.tool()
def brain_get_context(tenant_slug: str, brief: str = "daily video") -> dict:
    return {"tenant": tenant_slug, "brief": brief, "restart_required": False, "rule": "Use locked brand kit, same flow, same quality gates. Change only on explicit user command."}

@mcp.tool()
def brain_propose_memory(tenant_slug: str, memory_type: str, field: str, value: str) -> dict:
    return {"tenant": tenant_slug, "type": memory_type, "field": field, "status": "candidate_needs_user_confirmation" if memory_type in ["brand_kit", "flow"] else "stored", "rule": "Locked memory cannot auto change."}

@mcp.tool()
def factory_run_daily(tenant_slug: str, brief: str) -> dict:
    return {"tenant": tenant_slug, "brief": brief, "pipeline": ["research", "competitor", "idea", "script", "canva", "generation", "qa", "version", "approval", "publish", "growth"], "publish_blocked_until_human_approval": True}

@mcp.resource("luxor://tenant/{tenant_slug}/brain")
def tenant_brain(tenant_slug: str) -> str:
    return json.dumps({"tenant": tenant_slug, "grades": ["G0 working", "G1 episodic", "G2 brand", "G3 flow", "G4 learning", "G5 constitution"], "restart_required": False})

@mcp.prompt()
def daily_creator_video() -> str:
    return "Use locked LUXOR9 brain. Do not restart brand kit. Same flow, same quality gates. Create today delta only."

if __name__ == "__main__":

    mcp.run()
