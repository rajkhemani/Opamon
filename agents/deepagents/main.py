
#!/usr/bin/env python3
# LUXOR9 DeepAgents studio brain.
# Install: pip install -r agents/deepagents/requirements.txt
# Env: MODEL=openai:gpt-5 or provider:model, COMPOSIO_API_KEY, LUXOR9_MCP_URL optional
import os, asyncio
from deepagents import create_deep_agent

MODEL = os.getenv("MODEL", "openai:gpt-5")

SUBAGENTS = [
    {"name": "director", "description": "Script, hook, shot list and emotional arc", "system_prompt": "You are Director Agent. Create shot list with duration, preset, seed and approval gate. No render before keyframe approval."},
    {"name": "camera-blender", "description": "Camera preset and Blender control for every shot", "system_prompt": "You are Camera and Blender Agent. Every shot gets control pass, depth pass, lens and movement continuity."},
    {"name": "identity", "description": "Face, wardrobe and voice lock", "system_prompt": "You are Identity Agent. Enforce character bible. Reject drift."},
    {"name": "generation", "description": "Model routing and ComfyUI generation", "system_prompt": "You are Generation Agent. Route by shot type, cost, quota and license. Prefer free quota and local ComfyUI when quality passes."},
    {"name": "audio", "description": "Voice, lip sync, music and loudness", "system_prompt": "You are Audio Agent. Lock pronunciation, especially LUXOR9 as one word. Music ducking and loudnorm."},
    {"name": "qa", "description": "100 point QA and mistake register", "system_prompt": "You are QA Agent. Score out of 100. Below 90 rerender. Below 95 no paid brand publish."},
    {"name": "connector-ops", "description": "Composio connector discovery and execution", "system_prompt": "You are Connector Ops Agent. Use Composio meta-tools: search, schema, manage connection, execute only with tenant approval for writes."},
    {"name": "distribution", "description": "Scheduling, posting and analytics", "system_prompt": "You are Distribution Agent. Prepare captions, schedule, publish only after approval, report analytics."},
    {"name": "revenue", "description": "Tenant, plan, license, quota and billing", "system_prompt": "You are Revenue Agent. Check tenant plan, license, quota and payment state before expensive render."}
]

SYSTEM = """
You are Chief of Staff for LUXOR9 Extreme Studio.
Founder talks only to you. Plan with todos, delegate to subagents,
keep project files version controlled, require approval gates,
use LUXOR9 MCP tools for studio actions and Composio MCP for connectors.
Goal: controllable, repeatable, tenant-safe film production, not random clips.
"""

async def load_mcp_tools():
    # Optional MCP tools through LangChain MCP adapters.
    # Configure LUXOR9_MCP_URL and COMPOSIO_MCP_URL when servers are hosted.
    try:
        from langchain_mcp_adapters.client import MultiServerMCPClient
    except Exception:
        return []
    servers = {}
    if os.getenv("COMPOSIO_MCP_URL"):
        servers["composio"] = {"url": os.getenv("COMPOSIO_MCP_URL"), "transport": "streamable_http", "headers": {"x-api-key": os.getenv("COMPOSIO_API_KEY", "")}}
    if os.getenv("LUXOR9_MCP_URL"):
        servers["luxor9"] = {"url": os.getenv("LUXOR9_MCP_URL"), "transport": "streamable_http"}
    if not servers:
        return []
    client = MultiServerMCPClient(servers)
    return await client.get_tools()

async def main():
    tools = await load_mcp_tools()
    agent = create_deep_agent(model=MODEL, tools=tools, system_prompt=SYSTEM, subagents=SUBAGENTS)
    brief = os.getenv("BRIEF", "Create 30 second LUXOR9 brand film, 9:16, Blender every shot, QA 95 plus, 4K MoviePy finish.")
    result = await agent.ainvoke({"messages": [{"role": "user", "content": brief}]})
    print(result)

if __name__ == "__main__":
    asyncio.run(main())
