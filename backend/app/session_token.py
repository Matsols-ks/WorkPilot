"""Signed, compressed session snapshots for stateless serverless recovery.

Vercel serverless instances each have their own ephemeral /tmp SQLite file.
Returning an HMAC-SHA256-sealed snapshot inside Session.state_token lets the
frontend re-hydrate any cold or alternate serverless instance automatically via
the X-WorkPilot-State header without trusting client-modified state.
"""
import base64
import hashlib
import hmac
import json
import os
import zlib

_STAGE_ORDER = {"briefing": 0, "events": 1, "plan": 2, "luxor": 3, "report": 4}
_MAX_DECOMPRESSED_BYTES = 512 * 1024
_FIELDS = (
    "id", "created_at", "stage", "mode", "speed_mode", "selections",
    "blueprint", "conv_plan", "briefing", "events", "responses",
    "plan", "luxor_result", "report",
)


def _signing_key() -> bytes:
    explicit = os.environ.get("WORKPILOT_SESSION_SECRET", "").strip()
    if explicit:
        return hashlib.sha256(explicit.encode("utf-8")).digest()
    material = "|".join([
        os.environ.get("LLM_API_KEY", "").strip(),
        os.environ.get("LUXOR_API_KEY", "").strip(),
        os.environ.get("VERCEL_PROJECT_ID", "").strip(),
        "workpilot-session-v1",
    ])
    return hashlib.sha256(material.encode("utf-8")).digest()


def progress_rank(state: dict | None) -> tuple[int, int, int, int, int, int]:
    if not isinstance(state, dict):
        return (-1, -1, -1, -1, -1, -1)
    return (
        _STAGE_ORDER.get(state.get("stage") or "", 0),
        len(state.get("responses") or []),
        len(state.get("events") or []),
        1 if state.get("plan") is not None else 0,
        1 if state.get("luxor_result") is not None else 0,
        1 if state.get("report") is not None else 0,
    )


def seal_state(state: dict) -> str:
    payload_obj = {k: state.get(k) for k in _FIELDS if k in state}
    raw = json.dumps(payload_obj, separators=(",", ":"), ensure_ascii=False).encode("utf-8")
    compressed = zlib.compress(raw, level=9)
    b64 = base64.urlsafe_b64encode(compressed).decode("ascii").rstrip("=")
    sig = hmac.new(_signing_key(), b64.encode("ascii"), hashlib.sha256).digest()
    sig_b64 = base64.urlsafe_b64encode(sig).decode("ascii").rstrip("=")
    return f"{b64}.{sig_b64}"


def _b64decode(s: str) -> bytes:
    pad = "=" * (-len(s) % 4)
    return base64.urlsafe_b64decode((s + pad).encode("ascii"))


def unseal_state(token: str, expected_sid: str | None = None) -> dict | None:
    if not token or "." not in token or len(token) > 64 * 1024:
        return None
    try:
        b64, sig_b64 = token.strip().split(".", 1)
        expected_sig = hmac.new(_signing_key(), b64.encode("ascii"), hashlib.sha256).digest()
        provided_sig = _b64decode(sig_b64)
        if not hmac.compare_digest(expected_sig, provided_sig):
            return None
        decompressed = zlib.decompress(_b64decode(b64))
        if len(decompressed) > _MAX_DECOMPRESSED_BYTES:
            return None
        data = json.loads(decompressed.decode("utf-8"))
    except Exception:
        return None
    if not isinstance(data, dict) or not isinstance(data.get("id"), str) or not isinstance(data.get("stage"), str):
        return None
    if expected_sid and data["id"] != expected_sid:
        return None
    data.setdefault("events", [])
    data.setdefault("responses", [])
    data.setdefault("mode", "demo")
    data.setdefault("speed_mode", "full")
    return data
