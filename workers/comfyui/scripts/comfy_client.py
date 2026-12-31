
#!/usr/bin/env python3
import argparse, json, pathlib, urllib.request, os
def main():
    p = argparse.ArgumentParser(); p.add_argument("workflow"); p.add_argument("--url", default=os.getenv("COMFYUI_URL", "http://127.0.0.1:8188")); a = p.parse_args()
    workflow = json.loads(pathlib.Path(a.workflow).read_text())
    payload = json.dumps({"prompt": workflow}).encode()
    req = urllib.request.Request(a.url.rstrip("/") + "/prompt", data=payload, headers={"Content-Type": "application/json"})
    with urllib.request.urlopen(req, timeout=30) as r:
        print(r.read().decode())
if __name__ == "__main__": main()
