"""azure_narrate.py - make a voiceover with Azure neural TTS (e.g. an Australian narrator).

Same outputs as narrate.py, next to the script: <name>-voiceover.wav / .txt / .srt (one SRT entry per sentence).
Reads only the [NARRATION] parts of a ScriptForge .md. "(pause)" adds a short pause; *emphasis* marks are dropped.

Key + region come from the user environment variables layersExplainedAzure and layersExplainedAzureRegion
(never pass the key on the command line or write it to a file).

  python azure_narrate.py script.md --voice en-AU-WilliamNeural --rate 15
"""
import argparse, os, re, sys, wave, io, time
from xml.sax.saxutils import escape

try:
    import azure.cognitiveservices.speech as sdk
except ImportError:
    sys.exit("AZURE_NARRATE_FAILED: run  pip install azure-cognitiveservices-speech")

SR = 24000
GAP, PARA_GAP, PAUSE_GAP = 0.16, 0.34, 0.45


def env(name):
    v = os.environ.get(name)
    if not v and sys.platform == "win32":
        import winreg
        try:
            with winreg.OpenKey(winreg.HKEY_CURRENT_USER, "Environment") as k:
                v = winreg.QueryValueEx(k, name)[0]
        except OSError:
            v = None
    return v


def narration_blocks(md):
    return [b.strip() for b in re.findall(r"\*\*\[NARRATION\]\*\*\s*\n(.*?)(?=\n\*\*\[VISUAL\]|\n## |\Z)", md, re.S) if b.strip()]


def sentences(block):
    """yield (text, pause_after_seconds)"""
    block = block.replace("*", "")
    parts = re.split(r"\(pause\)", block)
    out = []
    for pi, part in enumerate(parts):
        for line in part.split("\n"):
            line = line.strip()
            if not line:
                continue
            for s in re.split(r"(?<=[.!?])\s+(?=[A-Z0-9\"'])", line):
                s = s.strip()
                if s:
                    out.append([s, GAP])
        if pi < len(parts) - 1 and out:
            out[-1][1] = PAUSE_GAP
    return out


def ts(t):
    ms = int(round(t * 1000)); h, ms = divmod(ms, 3600000); m, ms = divmod(ms, 60000); s, ms = divmod(ms, 1000)
    return f"{h:02d}:{m:02d}:{s:02d},{ms:03d}"


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("script")
    ap.add_argument("--voice", default="en-AU-WilliamNeural")
    ap.add_argument("--rate", type=int, default=15, help="speaking rate change in percent, e.g. 15 = 15%% faster")
    ap.add_argument("--out", help="output base path (default: <script>-voiceover)")
    a = ap.parse_args()

    key, region = env("layersExplainedAzure"), env("layersExplainedAzureRegion") or "eastus"
    if not key:
        sys.exit("AZURE_NARRATE_FAILED: user env var layersExplainedAzure is not set")
    md = open(a.script, encoding="utf8").read()
    blocks = narration_blocks(md)
    if not blocks:
        sys.exit("AZURE_NARRATE_FAILED: no [NARRATION] blocks found")
    lang = "-".join(a.voice.split("-")[:2])

    cfg = sdk.SpeechConfig(subscription=key, region=region)
    cfg.set_speech_synthesis_output_format(sdk.SpeechSynthesisOutputFormat.Riff24Khz16BitMonoPcm)
    synth = sdk.SpeechSynthesizer(speech_config=cfg, audio_config=None)

    items = []
    for bi, b in enumerate(blocks):
        ss = sentences(b)
        if ss:
            ss[-1][1] = max(ss[-1][1], PARA_GAP)
        items += ss
    base = a.out or os.path.splitext(a.script)[0] + "-voiceover"
    pcm, srt, t, t0 = bytearray(), [], 0.0, time.time()
    for i, (text, gap) in enumerate(items, 1):
        ssml = (f"<speak version='1.0' xmlns='http://www.w3.org/2001/10/synthesis' xml:lang='{lang}'>"
                f"<voice name='{a.voice}'><prosody rate='{a.rate:+d}%'>{escape(text)}</prosody></voice></speak>")
        for attempt in range(3):
            r = synth.speak_ssml_async(ssml).get()
            if r.reason == sdk.ResultReason.SynthesizingAudioCompleted:
                break
            time.sleep(1.5)
        else:
            d = r.cancellation_details if r.reason == sdk.ResultReason.Canceled else r.reason
            sys.exit(f"AZURE_NARRATE_FAILED on sentence {i}: {getattr(d, 'error_details', d)}")
        with wave.open(io.BytesIO(r.audio_data)) as w:
            frames = w.readframes(w.getnframes())
        dur = len(frames) / 2 / SR
        srt.append(f"{i}\n{ts(t)} --> {ts(t + dur)}\n{text}\n")
        pcm += frames; t += dur
        pad = int(gap * SR) * 2; pcm += b"\x00" * pad; t += gap
        print(f"[{i}/{len(items)}] {text[:72]}", flush=True)
    with wave.open(base + ".wav", "wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(bytes(pcm))
    open(base + ".srt", "w", encoding="utf8").write("\n".join(srt))
    open(base + ".txt", "w", encoding="utf8").write(" ".join(x[0] for x in items) + "\n")
    words = sum(len(x[0].split()) for x in items)
    print(f"VOICEOVER={base}.wav\nTEXT={base}.txt\nSRT={base}.srt")
    print(f"length {int(t // 60)}:{int(t % 60):02d} ({words} words, {len(items)} sentences), voice {a.voice} at rate {a.rate:+d}%, made in {time.time() - t0:.0f}s")


if __name__ == "__main__":
    main()
