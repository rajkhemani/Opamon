
#!/usr/bin/env python3
import json, pathlib, sys, os
# MoviePy final renderer. Install: pip install -r finish/requirements.txt
from moviepy.editor import VideoFileClip, AudioFileClip, CompositeVideoClip, ImageClip, concatenate_videoclips, CompositeAudioClip
PROFILES = {"social_1080": (1080, 1920), "brand_4k_vertical": (2160, 3840), "cinema_4k": (3840, 2160), "scope_4k": (3840, 1646)}
def fit(clip, width, height):
    clip = clip.resize(height=height)
    if clip.w < width:
        clip = clip.resize(width=width)
    return clip.crop(x_center=clip.w / 2, y_center=clip.h / 2, width=width, height=height)
def main():
    project = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else "projects/demo30").resolve()
    data = json.loads((project / "timeline.json").read_text())
    profile = os.getenv("RENDER_PROFILE", data.get("render_profile", "brand_4k_vertical"))
    width, height = PROFILES.get(profile, PROFILES["brand_4k_vertical"])
    fps = int(data.get("fps", 30)); clips = []
    for shot in data["shots"]:
        src = project / shot["file"]
        clip = VideoFileClip(str(src)).subclip(0, float(shot["duration"]))
        clips.append(fit(clip, width, height).without_audio())
    base = concatenate_videoclips(clips, method="compose")
    layers = [base]
    logo = project / data.get("logo", "")
    if logo.exists() and logo.suffix.lower() in [".png", ".jpg", ".jpeg"]:
        logo_clip = ImageClip(str(logo)).set_duration(min(3, base.duration)).set_start(max(base.duration - 3, 0)).resize(width=int(width * 0.42)).set_position(("center", int(height * 0.72)))
        layers.append(logo_clip)
    final = CompositeVideoClip(layers, size=(width, height))
    voice = project / data.get("voice", ""); music = project / data.get("music", ""); audios = []
    if voice.exists(): audios.append(AudioFileClip(str(voice)).subclip(0, base.duration))
    if music.exists(): audios.append(AudioFileClip(str(music)).subclip(0, base.duration).volumex(float(data.get("music_volume", 0.12))))
    if audios: final = final.set_audio(CompositeAudioClip(audios))
    output = project / data.get("output_4k", "exports/final_4k_moviepy.mp4"); output.parent.mkdir(parents=True, exist_ok=True)
    final.write_videofile(str(output), fps=fps, codec="libx264", audio_codec="aac", preset="medium", bitrate="45000k" if width >= 2160 else "16000k", threads=4)
    print("Done:", output, width, height, profile)
if __name__ == "__main__": main()
