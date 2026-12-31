
#!/usr/bin/env python3
import json, pathlib, subprocess, os, sys
project = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else "projects/demo30")
data = json.loads((project / "timeline.json").read_text())
for shot in data["shots"]:
    cmd = [os.getenv("BLENDER_BIN", "blender"), "-b", "--python", "workers/blender/camera_rig.py", "--", "--shot", shot["id"], "--preset", shot.get("preset", "orbit_360"), "--duration", str(shot["duration"]), "--project", str(project)]
    print("+", " ".join(cmd)); subprocess.run(cmd, check=False)
