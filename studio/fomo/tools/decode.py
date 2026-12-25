"""python3 tools/decode.py SAVED_TOOL_RESULT.txt RAW.wav   -> writes the Speko audio, prints synthesis_id for audio_transcribe"""
import base64, json, sys
for p in json.load(open(sys.argv[1])):
    try: d = json.loads(p["text"])
    except Exception: continue
    if "audio_base64" in d: open(sys.argv[2], "wb").write(base64.b64decode(d.pop("audio_base64"))); print(d["synthesis_id"], d["duration_seconds"], "s, credit left", d.get("balance_after_usd"))
