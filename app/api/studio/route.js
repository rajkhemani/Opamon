
import { NextResponse } from "next/server";
import { AGENTS, CONNECTORS, MCP_TOOLS, VERSIONING, EXTREME_MATRIX } from "@/lib/studio";
export async function GET() {
  return NextResponse.json({ version: "4.0.0", agents: AGENTS, connectors: CONNECTORS, mcpTools: MCP_TOOLS, versioning: VERSIONING, extremeMatrix: EXTREME_MATRIX });
}
