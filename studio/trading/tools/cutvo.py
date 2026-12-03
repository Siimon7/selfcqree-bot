"""Cut one long Speko voiceover into one wav per line.
  python3 tools/cutvo.py SRC.wav CUT_MS,CUT_MS,... OUTDIR [OFFSET] [TEMPO]
Cut points = midpoint between the last word of a line and the first word of the next (from audio.transcribe word timestamps)."""
import sys, subprocess, os, wave
import numpy as np
src, cuts, out = sys.argv[1], [int(c) for c in sys.argv[2].split(",") if c], sys.argv[3]
off = int(sys.argv[4]) if len(sys.argv) > 4 else 0
tempo = sys.argv[5] if len(sys.argv) > 5 else "1.05"
os.makedirs(out, exist_ok=True)
subprocess.run(["ffmpeg", "-nostdin", "-v", "error", "-y", "-i", src, "-ar", "44100", "-ac", "1", "/tmp/full.wav"], check=True)
w = wave.open("/tmp/full.wav"); sr = w.getframerate(); x = np.frombuffer(w.readframes(w.getnframes()), np.int16); w.close()
b = [0] + [int(c * sr / 1000) for c in cuts] + [len(x)]
for k in range(len(b) - 1):
    with wave.open("/tmp/seg.wav", "wb") as o:
        o.setnchannels(1); o.setsampwidth(2); o.setframerate(sr); o.writeframes(x[b[k]:b[k + 1]].tobytes())
    dst = os.path.join(out, f"{k + off:02d}.wav")
    subprocess.run(["ffmpeg", "-nostdin", "-v", "error", "-y", "-i", "/tmp/seg.wav", "-af",
                    "silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse,atempo=" + tempo,
                    "-ar", "44100", "-ac", "1", dst], check=True)
    ww = wave.open(dst); print(k + off, round(ww.getnframes() / sr, 2), end=" | ")
print()
