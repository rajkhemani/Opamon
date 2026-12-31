
import json, sys

def ts(seconds, comma=False):
    ms = int(round((seconds - int(seconds)) * 1000))
    s = int(seconds)
    h, rem = divmod(s, 3600)
    m, sec = divmod(rem, 60)
    sep = "," if comma else "."
    return f"{h:02d}:{m:02d}:{sec:02d}{sep}{ms:03d}"

def main():
    data = json.load(open(sys.argv[1], encoding="utf-8"))
    fmt = sys.argv[2] if len(sys.argv) > 2 else "vtt"
    direction = data.get("direction", "ltr")
    if fmt == "vtt":
        print("WEBVTT\n")
    for i, seg in enumerate(data.get("segments", []), 1):
        text = seg.get("text", "")
        if direction == "rtl":
            text = "\u202b" + text + "\u202c"
        if fmt == "srt":
            print(i)
            print(ts(seg.get("start", 0), True), "-->", ts(seg.get("end", 0), True))
        else:
            print(ts(seg.get("start", 0)), "-->", ts(seg.get("end", 0)))
        print(text)
        print()

if __name__ == "__main__":
    main()
