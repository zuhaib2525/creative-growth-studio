import json
import subprocess
from pathlib import Path

root = Path.cwd()
source_dir = Path("/Users/zuhaib/Downloads")
clips = [
    ("DcqqVvBrB1YpL7oybXDu.mp4", 1.0),
    ("072c8a7a-918f-4ef8-8941-74574fe3680b.mp4", 2.0),
    ("cgt-20261113054041-mec2z.mp4", 1.6),
    ("03Rcha3wM1s0haX5AkZ2.mp4", 1.5),
    ("cgt-20260807182144-7szdn.mp4", 1.0),
    ("cgt-20260807185452-q6pmm.mp4", 1.2),
    ("t41oKE3lFunO3vI6TBfc.mp4", 3.0),
    ("cgt-20261001184625-wr6rv.mp4", 1.1),
    ("isZKGaUF3hrlfLchJsyc.mp4", 1.2),
    ("cgt-20260807151156-nb9g9.mp4", 1.5),
    ("OHF3LBRSPlpDJwkNtwno.mp4", 2.4),
    ("cgt-20260807213834-9mwd8.mp4", 1.5),
    ("02178155622877400000000000000000000ffffc0a870455556d5.mp4", 0.8),
    ("cgt-20260808235136-lxzbh.mp4", 1.1),
]
clip_duration, fade_duration = 1.7, 0.18
inputs, filters = [], []
for index, (filename, start) in enumerate(clips):
    input_path = source_dir / filename
    inputs += ["-i", str(input_path)]
    dimensions = json.loads(subprocess.check_output([
        "ffprobe", "-v", "error", "-select_streams", "v:0",
        "-show_entries", "stream=width,height", "-of", "json", str(input_path),
    ], text=True))["streams"][0]
    segment = f"[{index}:v]trim=start={start}:duration={clip_duration},setpts=PTS-STARTPTS,"
    if dimensions["height"] > dimensions["width"]:
        filters.append(
            f"{segment}split=2[bgraw{index}][fgraw{index}];"
            f"[bgraw{index}]scale=1920:1080:force_original_aspect_ratio=increase:flags=lanczos,"
            f"crop=1920:1080,boxblur=32:2,eq=brightness=-0.28:saturation=0.72[bg{index}];"
            f"[fgraw{index}]scale=1920:1080:force_original_aspect_ratio=decrease:flags=lanczos[fg{index}];"
            f"[bg{index}][fg{index}]overlay=(W-w)/2:(H-h)/2,setsar=1,fps=24,"
            f"format=yuv420p,settb=AVTB[v{index}]"
        )
    else:
        filters.append(
            f"{segment}scale=1920:1080:force_original_aspect_ratio=increase:flags=lanczos,"
            f"crop=1920:1080,setsar=1,fps=24,format=yuv420p,settb=AVTB[v{index}]"
        )
current = "v0"
for index in range(1, len(clips)):
    output = f"x{index}"
    offset = index * (clip_duration - fade_duration)
    filters.append(f"[{current}][v{index}]xfade=transition=fade:duration={fade_duration}:offset={offset:.6f}[{output}]")
    current = output
filters.append(f"[{current}]scale=3840:2160:flags=lanczos,format=yuv420p[outv]")
output_path = root / "public" / "videos" / "studio-film.mp4"
cmd = [
    "ffmpeg", "-y", *inputs, "-filter_complex", ";".join(filters),
    "-map", "[outv]", "-an", "-c:v", "libx264", "-preset", "fast",
    "-crf", "18", "-pix_fmt", "yuv420p", "-movflags", "+faststart",
    "-profile:v", "high", "-level", "5.1", "-r", "24",
    "-metadata", "title=Creative Growth Studio — AI video process film",
    str(output_path),
]
subprocess.run(cmd, check=True)
subprocess.run([
    "ffmpeg", "-y", "-ss", "0.8", "-i", str(output_path),
    "-frames:v", "1", "-vf", "scale=3840:2160:force_original_aspect_ratio=decrease",
    "-c:v", "libwebp", "-quality", "92", str(root / "public" / "images" / "studio-film.webp"),
], check=True)
probe = subprocess.check_output([
    "ffprobe", "-v", "error", "-show_entries", "format=duration,size:stream=width,height,codec_name,r_frame_rate",
    "-of", "json", str(output_path),
], text=True)
print(json.dumps(json.loads(probe), indent=2))
