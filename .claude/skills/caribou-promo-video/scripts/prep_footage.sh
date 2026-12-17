#!/usr/bin/env bash
# Cut a stretch of phone footage into numbered full-resolution frames for compose.py.
# iPhone HDR clips (HLG / bt2020) are tone-mapped to normal bt709 colour; without this they
# come out grey and washed out. Rotation metadata is applied by ffmpeg automatically.
#
# usage: prep_footage.sh input.mov start_seconds end_seconds outdir
# then:  blur any licence plates (see references/footage.md) before using the frames.
set -euo pipefail
in=$1; ss=$2; to=$3; out=$4
mkdir -p "$out/fr"
trc=$(ffprobe -v error -select_streams v:0 -show_entries stream=color_transfer -of csv=p=0 "$in")
fps=$(ffprobe -v error -select_streams v:0 -show_entries stream=r_frame_rate -of csv=p=0 "$in")
vf="null"
if [[ "$trc" == "arib-std-b67" || "$trc" == "smpte2084" ]]; then
  vf="zscale=t=linear:npl=200,format=gbrpf32le,zscale=p=bt709,tonemap=mobius:desat=0,zscale=t=bt709:m=bt709:r=tv,format=rgb24"
  echo "HDR ($trc): tone-mapping to bt709"
fi
ffmpeg -v error -y -ss "$ss" -to "$to" -i "$in" -vf "$vf" -start_number 1 "$out/fr/%04d.png"
n=$(ls "$out/fr" | wc -l)
echo "$n frames in $out/fr at $fps fps (use \"fps\": $(python3 -c "print(round($fps,3))") in the spec; audio_start $ss)"
