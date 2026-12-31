
#!/usr/bin/env python3
import argparse, json, pathlib
p = argparse.ArgumentParser(); p.add_argument("--profile", default="full"); p.add_argument("--dry-run", action="store_true"); a = p.parse_args()
reg = json.loads(pathlib.Path("models/registry.json").read_text())
ids = reg["profiles"].get(a.profile, [])
for m in reg["models"]:
    if m["id"] in ids:
        print(m["id"], "|", m["name"], "| VRAM", m["vram_gb"], "GB |", m["license"], "| repo:", m["hf_repo"] or "set repo in registry")
        if not a.dry_run and m["hf_repo"]:
            from huggingface_hub import snapshot_download
            snapshot_download(repo_id=m["hf_repo"], local_dir="models/" + m["id"])
print("Dry run complete." if a.dry_run else "Install complete for models with hf_repo set.")
