
import { NextResponse } from "next/server";
import { STACK_MODULES, RENDER_PROFILES } from "@/lib/engine";

export async function GET() {
  return NextResponse.json({
    modules: STACK_MODULES,
    renderProfiles: RENDER_PROFILES,
    deploy: {
      vercel: "Dashboard, API, queue, QA, webhook",
      workerServer: "Always-on FastAPI service from workers/server",
      localComfyUI: "Connect with COMFYUI_URL",
      blender: "Per-shot control and depth render",
      finalRender: "MoviePy or FFmpeg, 4K profiles included"
    }
  });
}
