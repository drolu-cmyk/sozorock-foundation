# Roundtable

This is an illustrative scene for the home page. The publications use the Foundation’s cover files. All geometry, furniture, lighting and materials are procedural. The camera circles eight positions in 120 frames. Each forward action plays a 15-frame move at 24 fps, ending on the first frame of the next position. The reverse control cuts directly to a still. No third-party runtime is delivered to visitors.

Run from the repository root with Blender 4.3, Playwright for Python, Chromium with WebGPU support, FFmpeg, and Node installed. Set CHROMIUM to the executable path for a local browser if needed. The renderer writes about 180 MB of frames to the working directory specified below.

```sh
npm install --prefix media/forum --no-save --package-lock=false three@0.187.0
blender -b -P media/forum/camera.py
python media/forum/render.py /tmp/roundtable
python media/forum/encode.py /tmp/roundtable
ffmpeg -y -i /tmp/roundtable/forum000.jpg -vf scale=1280:720 -quality 88 public/media/films/forum.webp
```

The 3840 × 2160 master frames are for offline production. The on-demand website clips are 960 × 540. The roundtable has no sound. The original Albany classroom recording, captions and transcript remain separate.
