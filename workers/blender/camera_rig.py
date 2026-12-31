
import argparse, json, math, pathlib, sys
# Run inside Blender: blender -b --python workers/blender/camera_rig.py -- --shot 03_transform --preset orbit_360 --duration 5 --project projects/demo30
try:
    import bpy
    from mathutils import Vector
except Exception:
    bpy = None

def parse_args():
    argv = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
    p = argparse.ArgumentParser(); p.add_argument("--shot", required=True); p.add_argument("--preset", default="orbit_360"); p.add_argument("--duration", type=float, default=5); p.add_argument("--project", default="projects/demo30"); return p.parse_args(argv)

def main():
    a = parse_args(); project = pathlib.Path(a.project); out = project / "control" / a.shot; out.mkdir(parents=True, exist_ok=True)
    manifest = {"shot": a.shot, "preset": a.preset, "duration": a.duration, "outputs": ["control.mp4", "depth.mp4", "first_frame.png", "last_frame.png"]}
    (out / "blender_manifest.json").write_text(json.dumps(manifest, indent=2))
    if bpy is None:
        print("Blender Python not available. Manifest written:", out); return
    bpy.ops.object.select_all(action="SELECT"); bpy.ops.object.delete()
    bpy.ops.mesh.primitive_cube_add(size=2, location=(0, 0, 1)); subject = bpy.context.object; subject.name = "Subject_Block"
    bpy.ops.object.camera_add(location=(0, -6, 2)); cam = bpy.context.object; bpy.context.scene.camera = cam
    fps = 24; frames = int(a.duration * fps); scene = bpy.context.scene; scene.frame_start = 1; scene.frame_end = frames
    scene.render.fps = fps; scene.render.resolution_x = 720; scene.render.resolution_y = 1280
    for f in range(1, frames + 1):
        t = (f - 1) / max(frames - 1, 1)
        if a.preset == "orbit_360":
            ang = math.radians(360 * t); cam.location = (6 * math.sin(ang), -6 * math.cos(ang), 2)
        elif a.preset == "crash_zoom":
            cam.location = (0, -6 + 4.2 * t, 2); cam.data.lens = 35 + 50 * t
        elif a.preset == "crane_reveal":
            cam.location = (0, -6, 1 + 4 * t)
        else:
            cam.location = (0, -6 + 2.5 * t, 2)
        direction = Vector((0, 0, 1.2)) - cam.location; cam.rotation_euler = direction.to_track_quat("-Z", "Y").to_euler()
        cam.keyframe_insert(data_path="location", frame=f); cam.keyframe_insert(data_path="rotation_euler", frame=f)
        if a.preset == "crash_zoom": cam.data.keyframe_insert(data_path="lens", frame=f)
    scene.render.filepath = str(out / "control_")
    scene.render.image_settings.file_format = "PNG"
    bpy.ops.render.render(animation=True)
    print("Blender control frames written:", out)
if __name__ == "__main__": main()
