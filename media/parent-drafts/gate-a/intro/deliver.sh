set -eu
ffmpeg -y -loglevel error -i v2.mp4 -frames:v 1 -map_metadata -1 -fflags +bitexact -flags:v +bitexact -q:v 2 cover.jpg
exiftool -overwrite_original -all= -Artist="Dr. Olu Adeyemo" -Copyright="The SozoRock Foundation" cover.jpg
ffmpeg -y -v error -i v2.mp4 -i cover.jpg -i film/crossing.wav -map 0:v:0 -map 2:a:0 -map 1:v:0 -map_metadata -1 -map_metadata:s -1 -c:v copy -disposition:v:1 attached_pic -bsf:v:0 'filter_units=remove_types=6' -c:a aac -b:a 224k -ar 48000 -ac 2 -t 10 -fflags +bitexact -flags:a +bitexact -metadata artist='Dr. Olu Adeyemo' -metadata copyright='The SozoRock Foundation' -metadata:s:v:0 encoder='' -metadata:s:a:0 encoder='' -movflags +faststart SozoRock-Intro.mp4
