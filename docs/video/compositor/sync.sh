#!/usr/bin/env bash
# Lay a voiceover under the final video. The voice must have ~2 s pauses between the
# 19 sections; each video section is stretched or trimmed to match its spoken section.
# Usage: bash sync.sh /path/to/voice.m4a
set -e
cd "$(dirname "$0")"
F="/c/Users/shara_lkwj12o/castme-render/node_modules/ffmpeg-static/ffmpeg.exe"
E="-c:v libx264 -pix_fmt yuv420p -preset veryfast -crf 20 -r 30 -an"
V="$1"; mkdir -p seg4
SEGS=(s01-title s02-problem s03-persona s04-solution t01-landing s06-demo t02-words t03-student offline t04-closed t05-phone t06-note t07b t09b s13-trace s14-tests s15-ai s16-real s17-end)
N=${#SEGS[@]}
dur() { "$F" -i "$1" 2>&1 | grep -o "Duration: [0-9:.]*" | awk '{split($2,a,":"); print a[1]*3600+a[2]*60+a[3]}'; }
# 1. clean voice: mono, trimmed, normalised
"$F" -y -loglevel error -i "$V" -ac 1 -ar 44100 -af "highpass=f=80,afftdn,loudnorm=I=-16:TP=-1.5" seg4/voice.wav
VD=$(dur seg4/voice.wav)
# keep the video under 5:00: speed the voice up slightly if needed (pitch is kept)
if awk "BEGIN{exit !($VD > 294)}"; then
  T=$(awk "BEGIN{print $VD/294}"); "$F" -y -loglevel error -i seg4/voice.wav -af "atempo=$T" seg4/v2.wav && mv seg4/v2.wav seg4/voice.wav
  VD=$(dur seg4/voice.wav); echo "voice sped up x$T to fit under 5:00"
fi
# 2. find pauses; pick the N-1 longest as section breaks (in time order)
"$F" -i seg4/voice.wav -af silencedetect=noise=-35dB:d=0.7 -f null - 2>&1 | grep -E "silence_(start|end)" > seg4/sil.txt || true
awk '/silence_start/{s=$NF} /silence_end/{split($0,a,"silence_end: "); split(a[2],b," "); e=b[1]; print e-s, (s+e)/2}' seg4/sil.txt | sort -rn | head -$((N-1)) | awk '{print $2}' | sort -n > seg4/breaks.txt
NB=$(wc -l < seg4/breaks.txt)
echo "voice ${VD}s, found $NB breaks (need $((N-1)))"
# section boundaries
awk -v D=$VD 'BEGIN{p=0} {print p, $1; p=$1} END{print p, D}' seg4/breaks.txt > seg4/sections.txt
# 3. if fewer breaks than sections, fall back to proportional fit of the whole video
if [ "$NB" -ne $((N-1)) ]; then
  echo "pause count mismatch: fitting the whole video to the voice length"
  VV=$(dur seg3/video.mp4); R=$(awk "BEGIN{print $VD/$VV}")
  "$F" -y -loglevel error -i seg3/video.mp4 -vf "setpts=PTS*$R" $E seg4/video.mp4
else
  : > seg4/list.txt; i=0
  while read a b; do
    n=${SEGS[$i]}; want=$(awk "BEGIN{print $b-$a}"); have=$(dur seg3/$n.mp4)
    r=$(awk "BEGIN{r=$want/$have; if(r<0.6) r=0.6; print r}")
    # stretch (or speed up to 1/0.6 max), then freeze the last frame or trim to the exact length
    "$F" -y -loglevel error -i seg3/$n.mp4 -vf "setpts=PTS*$r,tpad=stop_mode=clone:stop_duration=30" -t $want $E seg4/$n.mp4
    echo "file '$n.mp4'" >> seg4/list.txt; i=$((i+1))
  done < seg4/sections.txt
  "$F" -y -loglevel error -f concat -safe 0 -i seg4/list.txt $E seg4/video.mp4
fi
S=$(dur seg4/video.mp4); O=$(awk "BEGIN{print $S-4}")
# 4. soft music under the voice
"$F" -y -loglevel error -f lavfi -i "aevalsrc='0.05*sin(2*PI*220*t)*(0.6+0.4*sin(2*PI*0.1*t))+0.04*sin(2*PI*261.63*t)*(0.6+0.4*sin(2*PI*0.13*t+1))+0.035*sin(2*PI*329.63*t)*(0.6+0.4*sin(2*PI*0.07*t+2))+0.03*sin(2*PI*110*t)':s=44100:d=$S" -af "lowpass=f=1500,volume=0.25,afade=t=in:d=3,afade=t=out:st=$O:d=4" seg4/music.wav
"$F" -y -loglevel error -i seg4/video.mp4 -i seg4/voice.wav -i seg4/music.wav -filter_complex "[1:a][2:a]amix=inputs=2:duration=first:normalize=0[a]" -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 160k -shortest -movflags +faststart ../setu-final-voice.mp4
echo "done: $(dur ../setu-final-voice.mp4)s"
