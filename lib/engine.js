
export const PRESETS = [
  { id: "crash_zoom", name: "Crash Zoom", camera: "Dolly in, focal 35 to 85mm", route: "Blender control + VACE", duration: 3 },
  { id: "orbit_360", name: "360 Orbit", camera: "Full orbit, subject locked centre", route: "Kaggle Wan VACE Phantom", duration: 5 },
  { id: "dolly_in", name: "Slow Dolly In", camera: "Push in, gold rim light", route: "Kaggle WanGP previz", duration: 4 },
  { id: "dolly_zoom", name: "Dolly Zoom", camera: "Camera and focal move opposite", route: "Depth parallax", duration: 4 },
  { id: "fpv_drone", name: "FPV Drone", camera: "Spline path, wide focal", route: "Blender control + Wan", duration: 6 },
  { id: "product_hero", name: "Product Hero", camera: "Turntable orbit, logo in finish", route: "Depth parallax + FFmpeg", duration: 5 },
  { id: "snorricam", name: "Snorricam", camera: "Subject locked, background moves", route: "VACE control video", duration: 5 },
  { id: "crane_reveal", name: "Crane Reveal", camera: "Vertical rise, foreground pass", route: "Blender control + Wan", duration: 6 }
];

export const JOB_TYPES = [
  { id: "previz", name: "Previz motion" },
  { id: "identity_orbit", name: "Identity orbit" },
  { id: "dialogue", name: "Dialogue closeup" },
  { id: "hero", name: "Hero shot" },
  { id: "product", name: "Product hero" },
  { id: "finish", name: "FFmpeg finish" }
];

export const STATUS_FLOW = ["draft", "keyframe_approved", "queued", "rendering", "rendered", "qa_passed", "published"];

export const SEED_SHOTS = [
  { id: "01_hook", title: "Hook closeup", type: "dialogue", preset: "crash_zoom", duration: 3, status: "qa_passed", worker: "Google Flow manual plate", model: "Veo Lite or Omni" },
  { id: "02_problem", title: "Manual chaos problem", type: "previz", preset: "fpv_drone", duration: 7, status: "rendered", worker: "Kaggle WanGP", model: "Wan 2.2 FastWan 5B" },
  { id: "03_transform", title: "One command transform", type: "identity_orbit", preset: "orbit_360", duration: 12, status: "queued", worker: "Kaggle Wan VACE Phantom", model: "Wan VACE + Phantom" },
  { id: "04_lockup", title: "Monolith lockup", type: "product", preset: "product_hero", duration: 8, status: "keyframe_approved", worker: "Depth parallax + FFmpeg", model: "Depth Anything V2 Small" }
];

export const QUOTA = [
  { name: "Kaggle GPU", used: 6, total: 30, unit: "hrs / week" },
  { name: "HF ZeroGPU", used: 1, total: 5, unit: "min / day" },
  { name: "GitHub Actions private", used: 180, total: 2000, unit: "min / month" },
  { name: "HF private storage", used: 4, total: 100, unit: "GB" }
];

export const QA_AREAS = [
  { id: "identity", name: "Identity consistency", max: 20 },
  { id: "camera", name: "Camera adherence", max: 20 },
  { id: "motion", name: "Motion and physics", max: 15 },
  { id: "audio", name: "Audio and pronunciation", max: 15 },
  { id: "brand", name: "Brand, logo and text", max: 15 },
  { id: "finish", name: "Edit rhythm and finish", max: 15 }
];

export const STACK_MODULES = [
  { id: "vercel", name: "Vercel Control Plane", role: "Dashboard, API, queue, QA, webhook" },
  { id: "worker_server", name: "Worker Server", role: "Always-on FastAPI service from workers/server" },
  { id: "comfyui", name: "ComfyUI", role: "Local or remote workflow execution via COMFYUI_URL" },
  { id: "blender", name: "Blender Control Rig", role: "Per-shot camera control, layout and depth render" },
  { id: "final_render", name: "4K Final Renderer", role: "MoviePy and FFmpeg finishing with 4K profiles" }
];

export const RENDER_PROFILES = [
  { id: "social_1080", name: "Social 1080p Vertical", aspect: "9:16", width: 1080, height: 1920, fps: 30, renderer: "moviepy" },
  { id: "brand_4k_vertical", name: "Brand 4K Vertical", aspect: "9:16", width: 2160, height: 3840, fps: 30, renderer: "moviepy" },
  { id: "brand_4k_landscape", name: "Brand 4K Landscape", aspect: "16:9", width: 3840, height: 2160, fps: 30, renderer: "moviepy" },
  { id: "cinema_4k", name: "Cinema 4K", aspect: "16:9", width: 3840, height: 2160, fps: 30, renderer: "moviepy" },
  { id: "scope_4k", name: "Scope 4K", aspect: "21:9", width: 3840, height: 1646, fps: 30, renderer: "moviepy" }
];

export function routeJob(input) {
  const type = input.type || "previz";
  const routes = {
    previz: { worker: "Kaggle WanGP", model: "Wan 2.2 FastWan 5B", mode: "480p previz", cost: 0 },
    identity_orbit: { worker: "Kaggle Wan VACE Phantom", model: "Wan VACE + Phantom", mode: "720p hero batch", cost: 0 },
    dialogue: { worker: "Google Flow manual plate", model: "Veo Lite or Omni", mode: "Free daily plate", cost: 0 },
    hero: { worker: "Hugging Face ZeroGPU", model: "Wan 2.2 TI2V-5B", mode: "One hero shot", cost: 0 },
    product: { worker: "Depth parallax + FFmpeg", model: "Depth Anything V2 Small", mode: "Zero drift reproject", cost: 0 },
    finish: { worker: "GitHub Actions", model: "FFmpeg", mode: "CPU assembly", cost: 0 }
  };
  return routes[type] || routes.previz;
}

export function makeJob(input) {
  const route = routeJob(input);
  return {
    id: input.id || "shot_" + Date.now().toString(36),
    title: input.title || "Untitled shot",
    type: input.type || "previz",
    preset: input.preset || "dolly_in",
    duration: Number(input.duration || 5),
    status: "queued",
    worker: route.worker,
    model: route.model,
    mode: route.mode,
    cost: route.cost,
    createdAt: new Date().toISOString()
  };
}
