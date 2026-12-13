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

Three.js prepares boundary geometry. Blender constructs the crossing and the vehicles. Remotion schedules camera progress, title placement and caption cues. The C++ renderer projects scene elements and composes the review frames. The narration and captions say artificial intelligence in full. The program keeps its official name.

The output directory render contains H.264 review videos, matching JPEG covers and WebVTT cues. Proofs carry visible captions to judge reading time without a voice track. Final captions use measured phoneme durations. The review commands only create previews. See the production commands below.

The renderer checks stream format, frame count, file size, the embedded cover and progressive playback order. The validator decodes each frame, checks cue text against the script, measures the two loop joins and tests for blank frames. Review visual continuity and legibility at two frames per second as a separate editorial pass.

## Film sound and picture

These commands run outside the website in this directory. They leave the AI Lab class recording and the silent homepage loops alone. The seven other films have one computer generated American English storyteller and an original score arranged from orchestral recordings. There is no voice cloning or paid speech service.

Start with the preparation and build commands above. For audio use an isolated Python 3.12 environment with the versions in sound-requirements.txt. Install ExifTool, curl and FFmpeg with AAC and Opus support. Only the input preparation step downloads audio resources. It verifies every SHA-256 digest before use.

```sh
python3 prepare_sound.py
python3 timing_model.py
python3 record.py
python3 align.py
python3 mix.py F2 F3 F4 F5 F6 F7a F7b
python3 stems.py
python3 masters.py
python3 compatibility.py
python3 site_media.py
python3 mux.py
python3 verify.py
```

The timing pass exposes the model's native phoneme lengths without changing its weights. Edit the cue sheet in align.py for sentence pauses or changes to speech timing. Keep one take for each scene. The same captions drive the website and social layouts. Rebuilding the preliminary motion timeline resets the cues, so always run the alignment pass after motion preparation.

The media directory contains the finished 36 H.264 and seven VP9 files with sound. The silent homepage files remain in export and web. The posters directory holds JPEG covers and WebP posters. The render directory holds the seven English WebVTT tracks. Stems contains aligned 48 kHz lossless recordings of the voice, music and effects. Duplicate the centered mono voice into the left and right channels at unity gain to reconstruct the master. Scripts do not upload or deploy the results.

### Sources

* [Kokoro 82M](https://huggingface.co/hexgrad/Kokoro-82M) with the [ONNX export](https://github.com/thewh1teagle/kokoro-onnx) and public voice presets. The model carries the Apache 2.0 license. The local voice blend and pacing appear in record.py.
* [Versilian Studios Community Sample Library](https://github.com/sgossner/VSCO-2-CE) under CC0. The manifest pins the recordings to a single revision. The score, timing, acoustic processing and effects are in music.py, chamber.py and mix.py.
