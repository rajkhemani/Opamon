
# LUXOR9 Extreme Architecture

```text
Founder / Client
  -> Vercel Studio (multi-tenant dashboard, API, billing, license)
  -> DeepAgents Chief of Staff (LangChain + LangGraph)
       -> Director, Camera, Identity, Blender, Generation, Audio, QA,
          Distribution, Connector Ops, Revenue subagents
  -> LUXOR9 MCP Server (studio tools, resources, prompts)
  -> Composio MCP (connector discovery, OAuth, execution)
  -> Worker Plane (always-on server, local ComfyUI, Blender, models)
  -> Render Plane (4K MoviePy, FFmpeg, upscale, interpolation)
  -> Distribution Plane (social, CRM, mail, storage connectors)
```

Version control plane: Git for code, config, presets, prompts, workflows,
schemas and migrations. Database for tenant state. Object storage for assets.
Manifest hash connects every output to exact inputs.
