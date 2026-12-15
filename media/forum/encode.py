"""Encode a short arc between each adjacent pair of stories, including the destination frame."""
from pathlib import Path
import subprocess
import sys


source = Path(sys.argv[1])
target = Path("public/media/films")
for index in range(8):
    first = index * 15
    last = first + 15
    if last == 120:
        (source / "forum120.jpg").write_bytes((source / "forum000.jpg").read_bytes())
    cmd = ["ffmpeg", "-loglevel", "error", "-y", "-framerate", "24", "-start_number", str(first),
           "-i", str(source / "forum%03d.jpg"), "-frames:v", "16", "-vf", "scale=960:540:flags=lanczos",
           "-threads", "3", "-preset", "medium", "-crf", "22", "-pix_fmt", "yuv420p", "-movflags",
           "+faststart", str(target / f"forum-{index}.mp4")]
    subprocess.run(cmd, check=True)
    print(index, flush=True)
