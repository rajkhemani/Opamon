
import { agentReply } from "@/lib/live-studio";

export async function POST(request) {
  const body = await request.json().catch(() => ({}));
  const result = agentReply(body);
  const events = [
    { type: "chief", agent: "Chief of Staff", text: "Received. Planning with approval gates." },
    ...result.agents.map((a) => ({ type: "subagent", agent: a, text: a + " assigned." })),
    { type: "tool", agent: "MCP", text: "Actions prepared: " + result.actions.join(", ") },
    { type: "approval", agent: "Chief of Staff", text: result.approvalRequired ? "Approval gate active before publish or expensive render." : "No approval gate for this step." },
    { type: "done", agent: "Chief of Staff", text: result.reply, result }
  ];
  const encoder = new TextEncoder();
  const stream = new ReadableStream({
    async start(controller) {
      for (const ev of events) {
        controller.enqueue(encoder.encode("data: " + JSON.stringify(ev) + "\n\n"));
        await new Promise((r) => setTimeout(r, 180));
      }
      controller.close();
    }
  });
  return new Response(stream, { headers: { "content-type": "text/event-stream", "cache-control": "no-cache", connection: "keep-alive" } });
}
