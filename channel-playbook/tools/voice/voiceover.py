"""voiceover.py - make a ScriptForge voiceover with ONE narrator or TWO hosts (podcast style).

Voices come from presets in voices.json next to this file (Kokoro local voices and Azure voices can be mixed).

One narrator:
  python voiceover.py script.md --voice brian-uk
Two hosts (script lines start with the host's name, e.g. "BRIAN: ..." and "LOLA: ..."):
  python voiceover.py script.md --host Brian=brian-uk --host Lola=lola-us
  python voiceover.py --list          show the presets

Writes next to the script (or in --out), same as narrate.py:
  <name>-voiceover.wav   the narration, one file
  <name>-voiceover.txt   the words spoken (with "NAME:" per line for two hosts)
  <name>-voiceover.srt   one subtitle per sentence with exact timing (plain text, no names)
  <name>-voiceover-speakers.json   (two hosts only) who speaks each sentence, with start/end seconds
Only [NARRATION] parts are read. "(pause)" adds a short silence. --speed overrides every preset's speed.
Needs the Kokoro server (Start-Kokoro.bat) for Kokoro voices, and the Azure key env var for Azure voices.
"""
import argparse, io, json, os, re, sys, time, wave, urllib.request
from xml.sax.saxutils import escape

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import narrate  # reuse its script parsing, sentence splitting and Kokoro call (narrate.py itself is unchanged)

SR = 24000
GAP, PARA_GAP, PAUSE_GAP, TURN_GAP = 0.18, 0.45, 0.7, 0.32
KOKORO = "http://127.0.0.1:8880"


def load_presets():
    with open(os.path.join(HERE, "voices.json"), encoding="utf-8") as f:
        return json.load(f)


def resolve(name, presets):
    v = presets["voices"].get(name)
    if v:
        return dict(v, id=name)
    if re.match(r"^[a-z]{2}-[A-Z]{2}-", name):          # raw Azure voice name
        return {"id": name, "engine": "azure", "voice": name, "speed": 1.0}
    return {"id": name, "engine": "kokoro", "voice": name, "speed": 1.0}  # raw Kokoro voice name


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


_PRON = None


def load_pronunciations():
    global _PRON
    if _PRON is None:
        path = os.path.join(HERE, "pronunciations.json")
        try:
            _PRON = {k: v for k, v in json.load(open(path, encoding="utf-8")).items() if not k.startswith("_")}
        except (OSError, ValueError):
            _PRON = {}
    return _PRON


class Azure:
    def __init__(self):
        try:
            import azure.cognitiveservices.speech as sdk
        except ImportError:
            sys.exit("VOICEOVER_FAILED: run  pip install azure-cognitiveservices-speech")
        key = env("layersExplainedAzure")
        if not key:
            sys.exit("VOICEOVER_FAILED: user env var layersExplainedAzure is not set")
        self.sdk = sdk
        cfg = sdk.SpeechConfig(subscription=key, region=env("layersExplainedAzureRegion") or "eastus")
        cfg.set_speech_synthesis_output_format(sdk.SpeechSynthesisOutputFormat.Riff24Khz16BitMonoPcm)
        self.synth = sdk.SpeechSynthesizer(speech_config=cfg, audio_config=None)

    def speak(self, text, v, speed):
        rate = int(round((speed - 1) * 100))
        inner = escape(text)
        # pronunciation list (tools/pronunciations.json): spell acronyms letter by letter so the voice doesn't say "plah" or "abs"
        for word, alias in load_pronunciations().items():
            inner = re.sub(r"\b" + re.escape(escape(word)) + r"\b", lambda m, a=alias: f"<sub alias=\"{a}\">{m.group(0)}</sub>", inner)
        if v.get("lang"):
            inner = f"<lang xml:lang='{v['lang']}'>{inner}</lang>"
        base_lang = "-".join(v["voice"].split("-")[:2])
        ssml = (f"<speak version='1.0' xmlns='http://www.w3.org/2001/10/synthesis' xml:lang='{base_lang}'>"
                f"<voice name='{v['voice']}'><prosody rate='{rate:+d}%'>{inner}</prosody></voice></speak>")
        for _ in range(3):
            r = self.synth.speak_ssml_async(ssml).get()
            if r.reason == self.sdk.ResultReason.SynthesizingAudioCompleted:
                with wave.open(io.BytesIO(r.audio_data)) as w:
                    return w.getframerate(), w.readframes(w.getnframes())
            time.sleep(1.5)
        d = r.cancellation_details if r.reason == self.sdk.ResultReason.Canceled else r.reason
        sys.exit(f"VOICEOVER_FAILED (Azure, voice {v['voice']}): {getattr(d, 'error_details', d)}")


def kokoro_speak(text, v, speed):
    try:
        r, w, frames = narrate.speak(text, v["voice"], speed, KOKORO)
    except Exception as e:
        sys.exit(f"VOICEOVER_FAILED (Kokoro, voice {v['voice']}): {e}. Is Start-Kokoro.bat running and the voice name right?")
    return r, frames


def split_turns(paras, hosts):
    """Return [(speaker or None, paragraph_text)]. With hosts, a paragraph is split wherever 'NAME:' appears."""
    if not hosts:
        return [(None, p) for p in paras]
    names = "|".join(re.escape(h) for h in hosts)
    rx = re.compile(rf"(?:^|\s)({names})\s*:\s*", re.I)
    canon = {h.lower(): h for h in hosts}
    out, cur = [], hosts[0]
    for p in paras:
        pos, last = 0, None
        for m in rx.finditer(p):
            chunk = p[pos:m.start()].strip()
            if chunk:
                out.append((cur, chunk))
            cur, pos = canon[m.group(1).lower()], m.end()
        chunk = p[pos:].strip()
        if chunk:
            out.append((cur, chunk))
        out.append(("__para__", ""))
    return out


def ts(sec):
    return narrate.ts(sec)


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("script", nargs="?")
    ap.add_argument("--voice", help="preset name (see --list) or a raw Kokoro/Azure voice name")
    ap.add_argument("--host", action="append", default=[], help="NAME=preset, give twice for two hosts")
    ap.add_argument("--speed", type=float, help="override every voice's preset speed (1.0 = normal)")
    ap.add_argument("--out")
    ap.add_argument("--list", action="store_true")
    a = ap.parse_args()
    presets = load_presets()
    if a.list:
        for k, v in presets["voices"].items():
            print(f"{k:12} {v['label']}  [{v['engine']} {v['voice']} speed {v['speed']}]")
        return
    if not a.script:
        ap.error("give a script path")

    hosts, voice_of = [], {}
    for h in a.host:
        if "=" not in h:
            sys.exit(f"VOICEOVER_FAILED: --host needs NAME=preset, got '{h}'")
        n, p = h.split("=", 1)
        hosts.append(n.strip()); voice_of[n.strip()] = resolve(p.strip(), presets)
    single = resolve(a.voice or presets["default"], presets)
    if hosts and a.voice:
        sys.exit("VOICEOVER_FAILED: use either --voice (one narrator) or --host twice (two hosts), not both")

    md = open(a.script, encoding="utf-8").read()
    paras = narrate.narration_paragraphs(md)
    if not paras:
        sys.exit("VOICEOVER_FAILED: found no narration text in the script.")
    turns = split_turns(paras, hosts)
    if hosts:
        seen = {s for s, _ in turns if s in voice_of}
        missing = [h for h in hosts if h not in seen]
        if missing:
            print(f"WARNING: no lines found for host(s) {', '.join(missing)}. Lines must start with 'NAME:'.", flush=True)

    engines = {voice_of[h]["engine"] for h in hosts} if hosts else {single["engine"]}
    az = Azure() if "azure" in engines else None
    if "kokoro" in engines:
        try:
            urllib.request.urlopen(KOKORO + "/v1/audio/voices", timeout=5).read()
        except Exception:
            sys.exit("VOICEOVER_FAILED: the Kokoro voice server is not running. Start Start-Kokoro.bat in the OwensDev folder and try again.")

    base = os.path.splitext(os.path.basename(a.script))[0]
    outdir = a.out or os.path.dirname(os.path.abspath(a.script))
    os.makedirs(outdir, exist_ok=True)
    stem = os.path.join(outdir, base + "-voiceover")

    pcm, subs, txt_lines = bytearray(), [], []
    sil = lambda sec: b"\x00" * (int(SR * sec) * 2)
    work = []
    for spk, chunk in turns:
        if spk == "__para__":
            work.append(("__para__", None)); continue
        for s in narrate.sentences(chunk):
            work.append((spk, s))
    total = sum(1 for spk, s in work if spk != "__para__" and s != narrate.PAUSE)
    n, t0, prev_spk, line_buf = 0, time.time(), None, []

    def flush_line(spk):
        if line_buf:
            txt_lines.append((f"{spk.upper()}: " if spk else "") + " ".join(line_buf)); line_buf.clear()

    for spk, s in work:
        if spk == "__para__":
            flush_line(prev_spk)
            if pcm:
                pcm += sil(PARA_GAP)
            continue
        if s == narrate.PAUSE:
            if pcm:
                pcm += sil(PAUSE_GAP)
            continue
        if hosts and prev_spk is not None and spk != prev_spk:
            flush_line(prev_spk)
            pcm += sil(TURN_GAP)
        v = voice_of[spk] if hosts else single
        speed = a.speed or v.get("speed", 1.0)
        n += 1
        print(f"[{n}/{total}] {(spk + ': ') if spk else ''}{s[:68]}", flush=True)
        rate, frames = az.speak(s, v, speed) if v["engine"] == "azure" else kokoro_speak(s, v, speed)
        if rate != SR:
            sys.exit(f"VOICEOVER_FAILED: voice {v['voice']} returned {rate} Hz audio, expected {SR}")
        start = len(pcm) / (SR * 2)
        pcm += frames
        subs.append((start, len(pcm) / (SR * 2), s, spk))
        pcm += sil(GAP)
        line_buf.append(s); prev_spk = spk
    flush_line(prev_spk)

    with wave.open(stem + ".wav", "wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(bytes(pcm))
    open(stem + ".txt", "w", encoding="utf-8").write("\n\n".join(txt_lines).strip() + "\n")
    with open(stem + ".srt", "w", encoding="utf-8") as f:
        for i, (s0, s1, s, _) in enumerate(subs, 1):
            f.write(f"{i}\n{ts(s0)} --> {ts(s1)}\n{s}\n\n")
    if hosts:
        json.dump({"hosts": {h: voice_of[h]["id"] for h in hosts},
                   "lines": [{"i": i, "start": round(s0, 3), "end": round(s1, 3), "speaker": spk, "text": s} for i, (s0, s1, s, spk) in enumerate(subs, 1)]},
                  open(stem + "-speakers.json", "w", encoding="utf-8"), indent=1)
    dur = len(pcm) / (SR * 2)
    wc = sum(len(s.split()) for _, _, s, _ in subs)
    print(f"VOICEOVER={stem}.wav\nTEXT={stem}.txt\nSRT={stem}.srt")
    if hosts:
        print(f"SPEAKERS={stem}-speakers.json")
        who = ", ".join(f"{h}={voice_of[h]['id']}" for h in hosts)
    else:
        who = f"voice {single['id']}"
    print(f"length {int(dur // 60)}:{int(dur % 60):02} ({wc} words, {len(subs)} sentences), {who}, made in {time.time() - t0:.0f}s")


if __name__ == "__main__":
    main()
