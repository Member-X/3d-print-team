"""Local speech-to-text for OwensDev's mic button (Whisper, via Hugging Face transformers).

Runs in Kokoro's Python environment (tools\\kokoro\\.venv) and is started by Start-Kokoro.bat.
Listens on 127.0.0.1 only. POST /transcribe with a 16 kHz mono WAV body -> {"text": "..."}. GET /health.
Uses the graphics card when USE_GPU=true (same setting as the voice), else the processor.
The model is downloaded from Hugging Face the first time (whisper-small.en about 1 GB, base.en about 300 MB)
and then loaded from the local cache.
"""
import io
import json
import os
import sys
import threading
import time
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

PORT = int(os.environ.get("STT_PORT", "8881"))
GPU = os.environ.get("USE_GPU", "false").lower() == "true"
MODEL = os.environ.get("STT_MODEL") or ("openai/whisper-small.en" if GPU else "openai/whisper-base.en")

state = {"ready": False, "error": None, "model": MODEL, "device": "cuda" if GPU else "cpu"}
pipe = None
lock = threading.Lock()


def load():
    global pipe
    try:
        import torch
        from transformers import pipeline

        dev = "cuda" if GPU and torch.cuda.is_available() else "cpu"
        state["device"] = dev
        t0 = time.time()
        print(f"[stt] loading {MODEL} on {dev} (first time downloads it)...", flush=True)
        pipe = pipeline(
            "automatic-speech-recognition",
            model=MODEL,
            device=dev,
            dtype=torch.float16 if dev == "cuda" else torch.float32,
        )
        import numpy as np

        pipe({"raw": np.zeros(16000, dtype=np.float32), "sampling_rate": 16000})  # warm-up
        state["ready"] = True
        print(f"[stt] ready in {time.time() - t0:.1f}s", flush=True)
    except Exception as e:  # keep serving /health so the page can show the reason
        state["error"] = f"{type(e).__name__}: {e}"
        print("[stt] failed to load:", state["error"], flush=True)


def transcribe(wav_bytes):
    import numpy as np
    import soundfile as sf

    data, sr = sf.read(io.BytesIO(wav_bytes), dtype="float32", always_2d=True)
    audio = data.mean(axis=1)
    if sr != 16000:  # the page sends 16 kHz, but resample just in case
        n = int(len(audio) * 16000 / sr)
        audio = np.interp(np.linspace(0, len(audio), n, endpoint=False), np.arange(len(audio)), audio).astype(np.float32)
    if len(audio) < 1600:
        return ""
    with lock:
        out = pipe({"raw": audio, "sampling_rate": 16000}, return_timestamps=len(audio) > 30 * 16000)
    return (out.get("text") or "").strip()


class H(BaseHTTPRequestHandler):
    def _send(self, code, obj):
        b = json.dumps(obj).encode()
        self.send_response(code)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(b)))
        self.end_headers()
        self.wfile.write(b)

    def do_GET(self):
        if self.path == "/health":
            return self._send(200, state)
        self._send(404, {"error": "not found"})

    def do_POST(self):
        if self.path != "/transcribe":
            return self._send(404, {"error": "not found"})
        if not state["ready"]:
            msg = state["error"] or "Speech-to-text is still starting up (the first start downloads the model). Try again in a moment."
            return self._send(503, {"error": msg})
        n = int(self.headers.get("Content-Length") or 0)
        if n <= 0 or n > 30 * 1024 * 1024:
            return self._send(400, {"error": "No recording received."})
        try:
            t0 = time.time()
            text = transcribe(self.rfile.read(n))
            self._send(200, {"text": text, "seconds": round(time.time() - t0, 2)})
        except Exception as e:
            self._send(500, {"error": f"Could not understand the recording ({type(e).__name__}: {e})"})

    def log_message(self, *a):
        pass


class OnlyOne(ThreadingHTTPServer):
    # Python's default (SO_REUSEADDR) lets a second copy share the port on Windows, which left extra copies
    # holding graphics memory. Claim the port exclusively, and load the model only after the port is ours.
    allow_reuse_address = False

    def server_bind(self):
        import socket
        if hasattr(socket, "SO_EXCLUSIVEADDRUSE"):
            self.socket.setsockopt(socket.SOL_SOCKET, socket.SO_EXCLUSIVEADDRUSE, 1)
        super().server_bind()


if __name__ == "__main__":
    try:
        srv = OnlyOne(("127.0.0.1", PORT), H)
    except OSError as e:
        print(f"[stt] port {PORT} is already in use (another copy is running), so this one is not starting: {e}", flush=True)
        sys.exit(1)
    threading.Thread(target=load, daemon=True).start()
    print(f"[stt] listening on 127.0.0.1:{PORT}", flush=True)
    srv.serve_forever()
