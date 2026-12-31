
import { NextResponse } from "next/server";
import { agentReply } from "@/lib/live-studio";

export async function GET() {
  return NextResponse.json({ agent: "Chief of Staff", mode: process.env.AGENT_WORKER_URL ? "worker_proxy" : "studio_brain_demo", stream: "/api/agent/stream" });
}

export async function POST(request) {
  const body = await request.json().catch(() => ({}));
  if (process.env.AGENT_WORKER_URL) {
    try {
      const r = await fetch(process.env.AGENT_WORKER_URL, { method: "POST", headers: { "content-type": "application/json", authorization: "Bearer " + (process.env.AGENT_WORKER_TOKEN || "") }, body: JSON.stringify(body) });
      const data = await r.json().catch(() => ({}));
      return NextResponse.json({ source: "deepagents_worker", ...data });
    } catch (e) {
      return NextResponse.json({ source: "fallback", error: "Agent worker unreachable", ...agentReply(body) });
    }
  }
  return NextResponse.json({ source: "studio_brain_demo", ...agentReply(body) });
}
