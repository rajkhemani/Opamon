# Local ComfyUI Integration

Run ComfyUI locally or with Docker GPU profile:

```bash
docker compose --profile gpu up -d comfyui
```

Set COMFYUI_URL=http://127.0.0.1:8188 in Vercel and worker server.
Put exported ComfyUI API workflows in workflows/.
Use scripts/comfy_client.py to queue a workflow JSON.
