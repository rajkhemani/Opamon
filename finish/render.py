
#!/usr/bin/env python3
import json, pathlib, subprocess, sys
FORMATS = {"9:16": (1080, 1920), "16:9": (1920, 1080), "21:9": (2560, 1080), "1:1": (1080, 1080), "4:5": (1080, 1350)}
def run(cmd):
    print("+", " ".join(str(x) for x in cmd)); subprocess.run(cmd, check=True)
def main():
    project = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else "projects/demo30").resolve()
    data = json.loads((project / "timeline.json").read_text())
    width, height = FORMATS[data["format"]]; fps = int(data.get("fps", 30))
    tmp = project / ".tmp_render"; tmp.mkdir(exist_ok=True); normalized = []; total = 0.0
    for i, shot in enumerate(data["shots"]):
        src = project / shot["file"]; dst = tmp / (str(i).zfill(2) + "_" + shot["id"] + ".mp4")
        duration = float(shot["duration"]); total += duration
        vf = "scale=%s:%s:force_original_aspect_ratio=increase,crop=%s:%s,fps=%s,setsar=1" % (width, height, width, height, fps)
        run(["ffmpeg", "-y", "-i", str(src), "-t", str(duration), "-vf", vf, "-an", "-c:v", "libx264", "-preset", "veryfast", "-crf", "18", "-pix_fmt", "yuv420p", str(dst)])
        normalized.append(dst)
    concat_file = tmp / "concat.txt"; concat_file.write_text("".join("file '%s'\n" % p for p in normalized))
    base = tmp / "base.mp4"; run(["ffmpeg", "-y", "-f", "concat", "-safe", "0", "-i", str(concat_file), "-c", "copy", str(base)])
    output = project / data["output"]; output.parent.mkdir(parents=True, exist_ok=True)
    voice = project / data.get("voice", ""); music = project / data.get("music", "")
    if voice.exists() and music.exists():
        fc = "[2:a]volume=%s[music];[1:a][music]amix=inputs=2:duration=first:dropout_transition=0,loudnorm=I=-14:TP=-1.5:LRA=11[a]" % float(data.get("music_volume", 0.12))
        run(["ffmpeg", "-y", "-i", str(base), "-i", str(voice), "-i", str(music), "-filter_complex", fc, "-map", "0:v", "-map", "[a]", "-t", str(total), "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart", str(output)])
    else:
        run(["ffmpeg", "-y", "-i", str(base), "-c", "copy", "-movflags", "+faststart", str(output)])
    print("Done:", output)
if __name__ == "__main__": main()
