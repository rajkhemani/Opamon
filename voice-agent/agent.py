"""LUXOR9 duplex voice agent scaffold.

Production runtime joins a LiveKit room, runs VAD/STT/LLM/TTS streaming,
calls LUXOR9 tools, and emits latency/interruption traces.
This file intentionally fails closed until provider configuration exists.
"""
import os

REQUIRED_ENV = ["LIVEKIT_URL", "LIVEKIT_API_KEY", "LIVEKIT_API_SECRET"]

def missing_env():
    return [key for key in REQUIRED_ENV if not os.getenv(key)]

def main():
    missing = missing_env()
    if missing:
        raise SystemExit("Missing voice agent env: " + ", ".join(missing))
    raise SystemExit("Voice agent runtime not wired yet. Implement LiveKit/Pipecat pipeline and benchmark trace export.")

if __name__ == "__main__":
    main()
