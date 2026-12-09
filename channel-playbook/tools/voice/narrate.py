"""Reads a ScriptForge script aloud with the local Kokoro voice and saves the voiceover.

Usage:  python narrate.py "<script.md>" [--voice af_kore] [--speed 1.0] [--out <folder>]
Writes, next to the script (or in --out):
  <name>-voiceover.wav   the narration, one file
  <name>-voiceover.txt   exactly the words spoken (plain text)
  <name>-voiceover.srt   subtitles with exact timing, one line per sentence
Only the [NARRATION] parts are read. [VISUAL] cues, section headers, timestamps, titles and tags are skipped.
"(pause)" becomes a short silence; *emphasis* marks and other (tone notes) are dropped.
Needs the Kokoro voice server running (Start-Kokoro.bat in the OwensDev folder, port 8880). Uses no internet.
"""
import argparse
import io
import json
import os
import re
import sys
import time
import urllib.error
import urllib.request
import wave

PAUSE = "\x00PAUSE\x00"


def narration_paragraphs(md):
    lines = md.splitlines()
    tagged = any(re.search(r"\[\s*narration\s*\]", l, re.I) for l in lines)
    paras, cur, on = [], [], not tagged

    def flush():
        if cur:
            paras.append(" ".join(cur))
            cur.clear()

    for raw in lines:
        plain = re.sub(r"[*_`>]", "", raw).strip()
        m = re.match(r"^\[\s*([a-z ]+?)\s*\]\s*:?\s*(.*)$", plain, re.I)
        if m:  # a [TAG] line switches what we're reading
            flush()
            on = m.group(1).lower() == "narration"
            rest = m.group(2)
            if on and rest:
                cur.append(raw.split("]", 1)[1])
            continue
        if not plain or re.match(r"^(#|-{3,}|━|={3,})", plain) or re.match(r"^\(?\d{1,2}:\d{2}", plain):
            flush()  # blank line, header, divider or "0:15–0:40" timestamp line
            if plain.startswith("#") or re.match(r"^\(?\d{1,2}:\d{2}", plain):
                on = on and not tagged  # with tags, a new section waits for its next [NARRATION]
            continue
        if on:
            cur.append(raw)
    flush()
    return [p for p in (clean(p) for p in paras) if p.replace(PAUSE, "").strip()]


def clean(t):
    t = re.sub(r"\(\s*(pause|beat|long pause)[^)]*\)", f" {PAUSE} ", t, flags=re.I)
    t = re.sub(r"\([^)]*\)", " ", t)          # (tone notes)
    t = re.sub(r"\[[^\]]*\]", " ", t)          # leftover [cues]
    t = re.sub(r"[*_`#>]", "", t)              # markdown emphasis
    t = t.replace("—", ", ").replace("–", ", ")
    t = re.sub(r"\s+", " ", t).strip()
    return t


def sentences(p):
    out = []
    for part in p.split(PAUSE):
        for s in re.split(r"(?<=(?<!\.)[.!?])[\"”’]?\s+", part.strip()):
            s = s.strip()
            if s:
                out.append(s)
        out.append(PAUSE)
    while out and out[-1] == PAUSE:
        out.pop()
    return out


def speak(text, voice, speed, url):
    body = json.dumps({"model": "kokoro", "input": text, "voice": voice, "speed": speed, "response_format": "wav"}).encode()
    req = urllib.request.Request(url + "/v1/audio/speech", body, {"Content-Type": "application/json"})
    with urllib.request.urlopen(req, timeout=180) as r:
        data = r.read()
    with wave.open(io.BytesIO(data)) as w:
        return w.getframerate(), w.getsampwidth(), w.readframes(w.getnframes())


def ts(sec):
    ms = int(round(sec * 1000))
    h, ms = divmod(ms, 3600000)
    m, ms = divmod(ms, 60000)
    s, ms = divmod(ms, 1000)
    return f"{h:02}:{m:02}:{s:02},{ms:03}"


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("script")
    ap.add_argument("--voice", default="af_kore")
    ap.add_argument("--speed", type=float, default=1.0)
    ap.add_argument("--out")
    ap.add_argument("--url", default="http://127.0.0.1:8880")
    a = ap.parse_args()

    md = open(a.script, encoding="utf-8").read()
    paras = narration_paragraphs(md)
    if not paras:
        sys.exit("NARRATE_FAILED: found no narration text in the script.")
    base = os.path.splitext(os.path.basename(a.script))[0]
    outdir = a.out or os.path.dirname(os.path.abspath(a.script))
    os.makedirs(outdir, exist_ok=True)
    wav_path = os.path.join(outdir, base + "-voiceover.wav")

    try:
        urllib.request.urlopen(a.url + "/v1/audio/voices", timeout=5).read()
    except Exception:
        sys.exit("NARRATE_FAILED: the Kokoro voice server is not running. Start Start-Kokoro.bat in the OwensDev folder (or turn Voice on in OwensDev) and try again.")

    rate, width, pcm, subs, words = None, None, bytearray(), [], []
    sil = lambda sec: b"\x00" * (int(rate * sec) * width)
    todo = [s for p in paras for s in sentences(p) if s != PAUSE]
    t0, n = time.time(), 0
    for pi, p in enumerate(paras):
        for s in sentences(p):
            if s == PAUSE:
                if rate:
                    pcm += sil(0.7)
                continue
            n += 1
            print(f"[{n}/{len(todo)}] {s[:70]}", flush=True)
            try:
                r, w, frames = speak(s, a.voice, a.speed, a.url)
            except urllib.error.HTTPError as e:
                sys.exit(f"NARRATE_FAILED: the voice server refused a sentence ({e.code}). Is the voice name '{a.voice}' right?")
            if rate is None:
                rate, width = r, w
            start = len(pcm) / (rate * width)
            pcm += frames
            subs.append((start, len(pcm) / (rate * width), s))
            words.append(s)
            pcm += sil(0.18)
        words.append("\n")
        if pi < len(paras) - 1:
            pcm += sil(0.45)  # gap between paragraphs

    with wave.open(wav_path, "wb") as w:
        w.setnchannels(1)
        w.setsampwidth(width)
        w.setframerate(rate)
        w.writeframes(bytes(pcm))
    txt = re.sub(r" *\n *", "\n\n", " ".join(words)).strip() + "\n"
    open(os.path.join(outdir, base + "-voiceover.txt"), "w", encoding="utf-8").write(txt)
    with open(os.path.join(outdir, base + "-voiceover.srt"), "w", encoding="utf-8") as f:
        for i, (s0, s1, s) in enumerate(subs, 1):
            f.write(f"{i}\n{ts(s0)} --> {ts(s1)}\n{s}\n\n")
    dur = len(pcm) / (rate * width)
    wc = len(" ".join(words).split())
    print(f"VOICEOVER={wav_path}")
    print(f"TEXT={os.path.join(outdir, base + '-voiceover.txt')}")
    print(f"SRT={os.path.join(outdir, base + '-voiceover.srt')}")
    print(f"length {int(dur // 60)}:{int(dur % 60):02} ({wc} words, {len(subs)} sentences), voice {a.voice} at speed {a.speed}, made in {time.time() - t0:.0f}s")


if __name__ == "__main__":
    main()
