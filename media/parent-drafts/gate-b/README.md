# Gate B motion proofs

The desktop and mobile studies show the full composition with controls represented visually. No footage, sound, tracking, navigation or forms are installed on the website. The seven films use the stack's scripts and timed captions. Short cuts have their own opening and closing beats. Interactions is a storyboard of screen behavior, not a functional player.

## Rebuild

Use Node 24, a local Chromium executable supplied as CHROME_PATH, Blender 4.3.2, FFmpeg, ExifTool and Python with NumPy and Pillow. From media/parent-drafts run the following commands.

```sh
mkdir -p prep
blender -b -t 2 -P bridge.py
cd gate-b
npm ci
node prepare.cjs
node render.cjs 0 1 2 3 4 5 6 7 8 9
SHORT=1 node render.cjs 2 3 4 5 6 7 8
python3 package.py 0 1 2 3 4 5 6 7 8 9
```

Each take is a deterministic 12 fps camera or object study. The bridge uses the project's exported geometry. Camera paths, object transforms, chapter copy and stat builds live in stage.js. Review the JPEG contact sheets in check and the captioned proofs in out. No external scripts are served to visitors.

The map uses US Atlas state boundaries. Only the New York State program plan appears, with the funding condition. No inference of national service coverage or institutional partnerships is intended. The comparison in Outlook follows the Foundation's December edition using preliminary October payrolls. The Shelf Life Test values are hypothetical.

The protected class film remains unchanged. Narration and the approved scoring direction are reserved for later production.
