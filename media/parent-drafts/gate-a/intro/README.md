# The crossing

A standalone ten second identity study for The SozoRock Foundation. A shuttle crosses a suspension bridge. The crossing illustrates access and makes no claim about an actual transportation service. There is no speech.

Edit the title and supporting line in film/index.html. Adjust the camera and shuttle in film/span.js. The composition uses local Instrument Sans, GSAP and a single perspective canvas. The title stays in HTML through capture.

Use Node 22 or later with Chromium, FFmpeg and ExifTool. From this folder run `npm ci`, `sh prepare.sh`, `npm run dev` for preview, then `npm run check`, `npm run render` and `sh deliver.sh` for the covered MP4. The packaged edition includes the mixed WAV. The repository edition builds it from crossing.py with the parent media workspace's chamber.py and orchestra samples. Prepare the sample bank in media/parent-drafts with its sound requirements and prepare_sound.py first. Delete film/crossing.wav to rescore.

The original instrumental cue uses the parent project's VSCO Community Edition samples. The bridge opens into a wide view at 2.62 seconds. The musical turn falls near midspan at 5.28 seconds. The shuttle stops at 7.95 seconds. The last frame holds through the decay.

The poster is cover.jpg. Music captions are in intro.vtt. No website files change.
