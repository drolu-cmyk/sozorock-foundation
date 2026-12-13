# Parent film review

This directory builds silent motion proofs for review. Nothing here runs in the website or its release workflow. The class film, page code, routing, site package manifest and publishing settings stay untouched.

## Reproduce the review

Use Linux, a C++17 compiler, Make, Cairo, FreeType, WebP, Node.js, Blender 4.3, FFmpeg 7 with libx264, ffprobe and Python 3 with fontTools, Brotli, Pillow and NumPy. Install the existing parent site's locked dependencies first so its local Instrument Sans files are available. From this directory run

```sh
npm ci --ignore-scripts
make prepare
make proof
python3 render.py
python3 validate_drafts.py
```

Use `make prepare PYTHON=/usr/bin/python3` if the system interpreter supplies the font packages. The preparation step reads the parent fonts and the December Outlook cover. The map uses the 2017 Census Bureau cartographic boundaries in us-atlas. Its geography illustrates county boundaries and makes no claim about program coverage.

## What to review

The shot plan in scripts.json sets narration and picture timing for eight films. The homepage also has an independently framed portrait preview. It shows the headline and mark together for composition review. The website will use live text. Both research editions share the same camera and timing structure. The Shelf Life example is illustrative.

Three.js prepares boundary geometry. Blender constructs the crossing and the vehicles. Remotion schedules camera progress, title placement and caption cues. The C++ renderer projects scene elements and composes the review frames. The captions spell AI in print and retain the spoken letters in the script.

The output directory render contains H.264 review videos, matching JPEG covers and WebVTT cues. Proofs carry visible captions to judge reading time without a voice track. Recheck caption timing when the narration arrives. No production masters, social exports or site substitutions are included.

The renderer checks stream format, frame count, file size, the embedded cover and progressive playback order. The validator decodes each frame, checks cue text against the script, measures the two loop joins and tests for blank frames. Review visual continuity and legibility at two frames per second as a separate editorial pass.
