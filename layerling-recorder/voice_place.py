"""voice_place.py - Azure voiceover lined up to existing footage.

Each "## NAME @m:ss.s" heading in the script says where its [NARRATION] starts in the video.
Writes <script>-voiceover.wav/.srt/.txt (wav is as long as the video) and, with --video, a preview MP4.

  python voice_place.py script.md --video clip.mp4 [--voice en-GB-Ryan:DragonHDLatestNeural] [--rate 10]
"""
import argparse, io, os, re, subprocess, sys, time, wave
from xml.sax.saxutils import escape

sys.path.insert(0, "H:/ClaudeStuff/agents-hq-local/tools")
from azure_narrate import env, sentences, ts, SR  # same key lookup + sentence split as the main narrator
import azure.cognitiveservices.speech as sdk
import json as _json
PRON = {k: v for k, v in _json.load(open("H:/ClaudeStuff/agents-hq-local/tools/pronunciations.json", encoding="utf8")).items() if not k.startswith("_")}


def sections(md):
    out = []
    for m in re.finditer(r"^## .*?@(\d+):(\d+(?:\.\d+)?)\s*\n(.*?)(?=^## |\Z)", md, re.S | re.M):
        nar = re.search(r"\*\*\[NARRATION\]\*\*\s*\n(.*?)(?=\n\*\*\[VISUAL\]|\Z)", m.group(3), re.S)
        if nar and nar.group(1).strip():
            out.append((int(m.group(1)) * 60 + float(m.group(2)), nar.group(1).strip()))
    return out


def video_len(path):
    r = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", path],
                       capture_output=True, text=True)
    return float(r.stdout.strip())


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("script")
    ap.add_argument("--video")
    ap.add_argument("--voice", default="en-GB-Ryan:DragonHDLatestNeural")
    ap.add_argument("--rate", type=int, default=10)
    ap.add_argument("--sequential", type=float, help="ignore the @ times: each section starts this many seconds after the last one ends")
    a = ap.parse_args()

    key, region = env("layersExplainedAzure"), env("layersExplainedAzureRegion") or "eastus"
    if not key:
        sys.exit("VOICE_PLACE_FAILED: user env var layersExplainedAzure is not set")
    secs = sections(open(a.script, encoding="utf8").read())
    if not secs:
        sys.exit("VOICE_PLACE_FAILED: no '## NAME @m:ss' sections with [NARRATION]")
    lang = "-".join(a.voice.split("-")[:2])
    cfg = sdk.SpeechConfig(subscription=key, region=region)
    cfg.set_speech_synthesis_output_format(sdk.SpeechSynthesisOutputFormat.Riff24Khz16BitMonoPcm)
    synth = sdk.SpeechSynthesizer(speech_config=cfg, audio_config=None)

    total = video_len(a.video) if a.video else None
    pcm, srt, texts, n, warn = bytearray(), [], [], 0, []
    spans = []
    for si, (start, block) in enumerate(secs):
        if a.sequential is not None:
            start = 0.3 if si == 0 else len(pcm) / 2 / SR + a.sequential
        t = max(start, len(pcm) / 2 / SR)
        if t > start + 0.05:
            warn.append(f"section at {start:.1f}s pushed to {t:.1f}s (previous one ran long)")
        pcm += b"\x00" * (int(t * SR) * 2 - len(pcm))
        for text, gap in sentences(block):
            spoken = text
            for word, alias in PRON.items():  # spell acronyms the way the voice should say them (captions keep the original)
                spoken = re.sub(rf"\b{re.escape(word)}\b", alias, spoken)
            ssml = (f"<speak version='1.0' xmlns='http://www.w3.org/2001/10/synthesis' xml:lang='{lang}'>"
                    f"<voice name='{a.voice}'><prosody rate='{a.rate:+d}%'>{escape(spoken)}</prosody></voice></speak>")
            for _ in range(3):
                r = synth.speak_ssml_async(ssml).get()
                if r.reason == sdk.ResultReason.SynthesizingAudioCompleted:
                    break
                time.sleep(1.5)
            else:
                sys.exit(f"VOICE_PLACE_FAILED: {text[:50]}")
            with wave.open(io.BytesIO(r.audio_data)) as w:
                frames = w.readframes(w.getnframes())
            dur = len(frames) / 2 / SR
            n += 1
            srt.append(f"{n}\n{ts(t)} --> {ts(t + dur)}\n{text}\n")
            texts.append(text)
            pcm += frames + b"\x00" * (int(gap * SR) * 2)
            t += dur + gap
        spans.append([round(start, 3), round(t, 3), n])
        nxt = secs[si + 1][0] if si + 1 < len(secs) else total
        print(f"@{start:5.1f}s  ends {t:5.1f}s" + (f"  (next starts {nxt:.1f}s)" if nxt else ""), flush=True)
    end = len(pcm) / 2 / SR
    if total:
        if end > total:
            warn.append(f"voice runs {end - total:.1f}s past the end of the video")
        pcm += b"\x00" * max(0, int(max(total, end + 1.0) * SR) * 2 - len(pcm))
    base = os.path.splitext(a.script)[0] + "-voiceover"
    with wave.open(base + ".wav", "wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(bytes(pcm))
    open(base + ".srt", "w", encoding="utf8").write("\n".join(srt))
    open(base + ".txt", "w", encoding="utf8").write(" ".join(texts) + "\n")
    import json
    json.dump({"sections": spans, "end": round(end, 3)}, open(base + ".sections.json", "w"), indent=1)
    print(f"VOICEOVER={base}.wav  ({sum(len(x.split()) for x in texts)} words, last word at {end:.1f}s)")
    for w_ in warn:
        print("WARNING:", w_)
    if a.video:
        prev = os.path.splitext(a.script)[0] + "-preview.mp4"
        extra = end + 1.0 - total if total and end + 1.0 > total else 0  # voice runs long: hold the last frame
        vopts = ["-vf", f"tpad=stop_mode=clone:stop_duration={extra:.2f}", "-c:v", "libx264", "-crf", "17", "-pix_fmt", "yuv420p"] if extra else ["-c:v", "copy"]
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", a.video, "-i", base + ".wav", "-map", "0:v", "-map", "1:a",
                        *vopts, "-c:a", "aac", "-b:a", "192k", "-shortest", prev], check=True)
        print(f"PREVIEW={prev}")


if __name__ == "__main__":
    main()
