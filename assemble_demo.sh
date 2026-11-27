#!/usr/bin/env bash
set -euo pipefail
ROOT=/home/ubuntu/relayai
FRAMES=$ROOT/video_assets/frames
OUT=$ROOT/video_assets
mkdir -p "$OUT/clips"

# The first narration turn now opens over a five-second problem scene, followed by a short title hold.
durations=(1.76 9.76 8.26 10.89 8.64 13.52 3.38)
frames=(scene01_title.png scene02_start.png scene03_overview.png scene04_actions.png scene05_evidence.png scene06_hybrid.png scene07_end.png)
rm -f "$OUT/clips"/*.mp4 "$OUT/clips.txt"
echo "file '$OUT/problem-opening-motion.mp4'" >> "$OUT/clips.txt"
for i in "${!frames[@]}"; do
  n=$(printf '%02d' $((i+1)))
  ffmpeg -y -loglevel error -loop 1 -i "$FRAMES/${frames[$i]}" -t "${durations[$i]}" \
    -vf "zoompan=z='min(zoom+0.00045,1.035)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=1440x810:fps=30,format=yuv420p" \
    -an -c:v libx264 -preset medium -crf 19 "$OUT/clips/clip${n}.mp4"
  echo "file '$OUT/clips/clip${n}.mp4'" >> "$OUT/clips.txt"
done

# Approximate subtitle timing follows measured turn lengths; the final mix retains the exact narration duration.
cat > "$OUT/narration.srt" <<'SRT'
1
00:00:00,000 --> 00:00:06,760
Important documents are often written for institutions, not for people trying to make a decision under time pressure.

2
00:00:06,760 --> 00:00:16,520
Relay AI turns a notice, policy, or email into a clear brief. Start by pasting a document, or use the guided sample for a quick walkthrough.

3
00:00:16,520 --> 00:00:24,780
Here, a utility account notice becomes a plain-language summary, two dates to watch, the key points, and the risks worth reading twice.

4
00:00:24,780 --> 00:00:35,670
Then Relay turns the fine print into three moves, in the right order: compare before the deadline, prepare your meter reading, and set a reminder for the change date.

5
00:00:35,670 --> 00:00:44,300
Every insight stays connected to the source text. That makes the result easier to check, easier to trust, and safer to act on.

6
00:00:44,300 --> 00:00:57,820
Relay is designed for hybrid AI: short text can stay on-device with Gemini Nano, longer documents can fall back to Firebase AI Logic cloud inference, and the core experience remains available in demo or offline mode.

7
00:00:57,820 --> 00:01:01,200
Relay AI — built for clarity, designed for consent.
SRT

ffmpeg -y -loglevel error -f concat -safe 0 -i "$OUT/clips.txt" -c copy "$OUT/picture_only.mp4"
ffmpeg -y -loglevel error -i "$OUT/picture_only.mp4" -i "$OUT/narration.wav" \
  -map 0:v:0 -map 1:a:0 -c:v libx264 -preset medium -crf 19 -pix_fmt yuv420p -c:a aac -b:a 160k -ar 48000 -shortest "$OUT/relay-ai-demo-draft.mp4"

ffprobe -v error -show_entries format=duration:stream=codec_name,width,height,r_frame_rate,channels,sample_rate -of default=noprint_wrappers=1 "$OUT/relay-ai-demo-draft.mp4"
