"""Voiceover TEST for the new pacing (2026-12-05): Azure voice, one request per ## chapter (not per sentence) so the voice
keeps its energy across a chapter; (pause) = SSML break. Writes <stem>.wav / .srt (one cue per script line, timed from
Azure word boundaries) / .txt / .sections.json ([name, start, end] per chapter, + total).
python voice_paragraphs.py <script.md> [--voice en-US-Andrew:DragonHDLatestNeural] [--rate 0] [--pause 700] [--out <dir>]
Not merged into agents-hq-local/tools/voiceover.py yet: the user wants to see the result first."""
import argparse, io, json, os, re, sys, wave, winreg
from xml.sax.saxutils import escape
import azure.cognitiveservices.speech as sdk

ap = argparse.ArgumentParser()
ap.add_argument("script"); ap.add_argument("--voice", default="en-US-Andrew:DragonHDLatestNeural")
ap.add_argument("--rate", type=int, default=0); ap.add_argument("--pause", type=int, default=700)
ap.add_argument("--chapter-gap", type=float, default=0.6); ap.add_argument("--out")
a = ap.parse_args()

def env(n):
    v = os.environ.get(n)
    if v: return v
    try: return winreg.QueryValueEx(winreg.OpenKey(winreg.HKEY_CURRENT_USER, "Environment"), n)[0]
    except OSError: return None

PRON = {k: v for k, v in json.load(open("H:/ClaudeStuff/agents-hq-local/tools/pronunciations.json", encoding="utf8")).items() if not k.startswith("_")}
md = open(a.script, encoding="utf8").read()
chapters = []
for part in re.split(r"^## ", md, flags=re.M)[1:]:
    name = re.sub(r"\s*@.*$", "", part.splitlines()[0]).strip()
    if "[NARRATION]" not in part: continue
    blk = part.split("[NARRATION]", 1)[1].split("[VISUAL]")[0]
    lines = [l.strip() for l in blk.strip().splitlines() if l.strip()]
    if lines: chapters.append((name, lines))

cfg = sdk.SpeechConfig(subscription=env("layersExplainedAzure"), region=env("layersExplainedAzureRegion") or "eastus")
cfg.set_speech_synthesis_output_format(sdk.SpeechSynthesisOutputFormat.Riff24Khz16BitMonoPcm)
cfg.request_word_level_timestamps() if hasattr(cfg, "request_word_level_timestamps") else None
syn = sdk.SpeechSynthesizer(speech_config=cfg, audio_config=None)
lang = "-".join(a.voice.split("-")[:2])

def say(text):
    t = escape(text)
    for w, al in PRON.items(): t = re.sub(r"\b" + re.escape(escape(w)) + r"\b", lambda m, al=al: f'<sub alias="{al}">{m.group(0)}</sub>', t)
    return t

SR = 24000; pcm = b""; cues = []; sections = []; spoken = []
for name, lines in chapters:
    head = (f"<speak version='1.0' xmlns='http://www.w3.org/2001/10/synthesis' xml:lang='{lang}'>"
            f"<voice name='{a.voice}'><prosody rate='{a.rate:+d}%'>")
    body, spans = "", []
    for l in lines:
        n = l.count("(pause)"); clean = re.sub(r"\s*\(pause\)\s*", " ", l).strip()
        s0 = len(head) + len(body); body += say(clean); spans.append((s0, len(head) + len(body), clean))
        body += f"<break time='{a.pause * n}ms'/> " if n else "<break time='250ms'/> "
    ssml = head + body + "</prosody></voice></speak>"
    words = []
    cb = lambda e: words.append((e.audio_offset / 1e7, e.duration.total_seconds(), e.text_offset, str(e.boundary_type)))
    syn.synthesis_word_boundary.connect(cb)
    r = syn.speak_ssml_async(ssml).get()
    syn.synthesis_word_boundary.disconnect_all()
    if r.reason != sdk.ResultReason.SynthesizingAudioCompleted:
        sys.exit(f"VOICEOVER_FAILED {name}: {getattr(r.cancellation_details, 'error_details', r.reason)}")
    with wave.open(io.BytesIO(r.audio_data)) as w: chunk = w.readframes(w.getnframes())
    t0 = len(pcm) / 2 / SR
    for s0, s1, clean in spans:
        ws = [w for w in words if s0 <= w[2] < s1 and "Punctuation" not in w[3]]
        if not ws: print("  no timing for:", clean); continue
        cues.append((t0 + ws[0][0], t0 + ws[-1][0] + ws[-1][1], clean)); spoken.append(clean)
    pcm += chunk; sections.append([name, round(t0, 2), round(len(pcm) / 2 / SR, 2)])
    pcm += b"\0" * int(SR * a.chapter_gap) * 2
    print(f"  {name}: {len(chunk) / 2 / SR:.1f}s", flush=True)

out = a.out or os.path.dirname(os.path.abspath(a.script))
stem = os.path.join(out, os.path.splitext(os.path.basename(a.script))[0] + "-voiceover")
with wave.open(stem + ".wav", "wb") as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm)
fmt = lambda t: f"{int(t // 3600):02d}:{int(t % 3600 // 60):02d}:{int(t % 60):02d},{int(round(t % 1 * 1000)) % 1000:03d}"
with open(stem + ".srt", "w", encoding="utf8") as f:
    for i, (s, e, t) in enumerate(cues, 1): f.write(f"{i}\n{fmt(s)} --> {fmt(e)}\n{t}\n\n")
open(stem + ".txt", "w", encoding="utf8").write("\n".join(spoken) + "\n")
total = len(pcm) / 2 / SR
json.dump({"sections": sections, "total": round(total, 2)}, open(stem + ".sections.json", "w"), indent=1)
nw = sum(len(t.split()) for t in spoken); talk = sum(e - s for s, e, _ in cues)
print(f"VOICEOVER={stem}.wav\nlength {int(total // 60)}:{int(total % 60):02d}, {nw} words, {nw / total * 60:.0f} wpm overall, {nw / talk * 60:.0f} wpm talking, voice {a.voice}")
