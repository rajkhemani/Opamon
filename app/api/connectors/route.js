
import { NextResponse } from "next/server";
import { CONNECTORS } from "@/lib/studio";
export async function GET() {
  return NextResponse.json({ provider: "composio", mcpUrl: process.env.COMPOSIO_MCP_URL || "https://connect.composio.dev/mcp", configured: Boolean(process.env.COMPOSIO_API_KEY), categories: CONNECTORS, metaTools: ["COMPOSIO_SEARCH_TOOLS", "COMPOSIO_GET_TOOL_SCHEMAS", "COMPOSIO_MULTI_EXECUTE_TOOL", "COMPOSIO_MANAGE_CONNECTIONS"] });
}
