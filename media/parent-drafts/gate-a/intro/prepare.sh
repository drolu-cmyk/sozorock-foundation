set -eu
cp node_modules/gsap/dist/gsap.min.js film/
if [ ! -f film/crossing.wav ]; then
  if [ ! -d ../../orchestra ]; then echo "Prepare the orchestra in media/parent-drafts first."; exit 1; fi
  if [ ! -e orchestra ]; then ln -s ../../orchestra orchestra; fi
  PYTHONPATH=../.. python3 crossing.py
  ffmpeg -y -v error -i take.wav -af 'loudnorm=I=-16:TP=-2:LRA=8' -ar 48000 -c:a pcm_s24le film/crossing.wav
fi
