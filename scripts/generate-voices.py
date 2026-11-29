"""Genera los clips de voz neuronal (es-ES) en assets/voices/ y js/voice_manifest.js."""

import asyncio
import json
import os
import pathlib
import re
import subprocess
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT_VOICES = ROOT / "assets" / "voices"
MANIFEST_PATH = ROOT / "js" / "voice_manifest.js"

STUDIO_VOICES = [
    {
        "id": "studio:ximena",
        "folder": "ximena",
        "edge_voice": "es-ES-XimenaNeural",
        "rate": "-4%",
        "label": "✨ Roby Cálida · Ximena (Natural)",
    },
    {
        "id": "studio:alvaro",
        "folder": "alvaro",
        "edge_voice": "es-ES-AlvaroNeural",
        "rate": "-4%",
        "label": "✨ Prof. Roby · Álvaro (Natural)",
    },
]


def normalize_clip_key(text: str) -> str:
    """Normaliza cualquier texto eliminando etiquetas, emojis y espacios sobrantes."""
    no_tags = re.sub(r"<[^>]*>", " ", text or "")
    # Conserva únicamente letras españolas, dígitos y signos básicos de puntuación
    kept = re.sub(
        r"[^a-zA-Z0-9áéíóúÁÉÍÓÚüÜñÑ¡!¿?.,:;()\-'\"/% ]+",
        " ",
        no_tags,
    )
    return re.sub(r"\s+", " ", kept).strip()


def prepare_tts_text(text: str) -> str:
    """Prepara texto para pronunciación española natural (ej. Roby -> Róbi)."""
    clean = normalize_clip_key(text)
    return re.sub(r"\bRoby\b", "Róbi", clean)


def collect_clips() -> tuple[list[tuple[str, str]], dict[str, str], list[tuple[str, str]]]:
    """Extrae desde levels.js y mascot.js todas las frases habladas del juego."""
    node_script = (
        "import { STAGES, ROBY_BELTS } from './js/levels.js';"
        "import { ROBY_TIPS, ROBY_PHRASES } from './js/mascot.js';"
        "console.log(JSON.stringify({ STAGES, ROBY_BELTS, ROBY_TIPS, ROBY_PHRASES }));"
    )
    proc = subprocess.run(
        ["node", "--input-type=module", "-e", node_script],
        cwd=str(ROOT),
        capture_output=True,
        text=True,
        encoding="utf-8",
        check=True,
    )
    data = json.loads(proc.stdout)

    clips: list[tuple[str, str]] = []
    exact_map: dict[str, str] = {}
    prefix_map: list[tuple[str, str]] = []

    def add_exact(clip_id: str, raw_text: str) -> None:
        key = normalize_clip_key(raw_text)
        if not key:
            return
        if clip_id not in dict(clips):
            clips.append((clip_id, raw_text))
        exact_map[key] = clip_id

    for st_id, st in data["STAGES"].items():
        add_exact(f"stage_{st_id}", st["speech"])

    for idx, tip in enumerate(data["ROBY_TIPS"]):
        add_exact(f"tip_{idx}", tip)

    for idx, phrase in enumerate(data["ROBY_PHRASES"]["clicks"]):
        add_exact(f"click_{idx}", phrase)

    for belt_id, belt in data["ROBY_BELTS"].items():
        if belt_id == "blanco":
            continue
        full_cheer = f"{belt['cheer']} ¡Roby ha conseguido el {belt['name']}!"
        add_exact(f"belt_{belt_id}", full_cheer)
        prefix_map.append((normalize_clip_key(belt["cheer"]), f"belt_{belt_id}"))

    for w in range(2, 9):
        msg = f"🔒 ¡Mundo {w} con candado! Supera la fase final del Mundo {w - 1} para abrir este mundo."
        add_exact(f"locked_w{w}", msg)
        prefix_map.append((normalize_clip_key(f"¡Mundo {w} con candado!"), f"locked_w{w}"))

    static_phrases = [
        ("test_voice", "¡Hola! Soy Roby. ¿Te gusta cómo suena mi voz para aprender a escribir?"),
        ("voice_on", "¡Voz de Roby activada!"),
        ("reset_progress", "¡Progreso reiniciado! ¡Vamos a divertirnos y aprender desde el principio!"),
        ("open_map", "¡Aquí tienes el mapa de aventuras! Elige un mundo para explorar."),
        ("win_perfect", "¡Perfección absoluta! ¡Tus deditos parecen mágicos!"),
        ("win_great", "¡Sensacional! ¡Has superado el desafío con una gran precisión!"),
        ("practice_done_clean", "¡Fantástico! ¡Has dominado tus teclas difíciles como un auténtico maestro!"),
        ("practice_done_more", "¡Buen repaso! Cada palabra te sale más fluida."),
        ("try_again", "¡Muy buen intento! Practiquemos de nuevo juntos, ¡tú puedes!"),
        ("locked_generic", "¡Candado cerrado! Supera primero la fase anterior para abrir este camino."),
    ]
    for clip_id, text in static_phrases:
        add_exact(clip_id, text)

    prefix_map.extend([
        (normalize_clip_key("¡Muy buen intento!"), "try_again"),
        (normalize_clip_key("¡Buen repaso de"), "practice_done_more"),
        (normalize_clip_key("con candado!"), "locked_generic"),
    ])

    return clips, exact_map, prefix_map


async def synthesize_one(
    sem: asyncio.Semaphore,
    edge_tts_mod,
    voice_cfg: dict,
    clip_id: str,
    raw_text: str,
) -> None:
    folder = OUT_VOICES / voice_cfg["folder"]
    folder.mkdir(parents=True, exist_ok=True)
    out_mp3 = folder / f"{clip_id}.mp3"
    if out_mp3.exists() and out_mp3.stat().st_size > 1200:
        return

    raw_tmp = folder / f".tmp_{clip_id}.mp3"
    tts_text = prepare_tts_text(raw_text)

    async with sem:
        comm = edge_tts_mod.Communicate(
            tts_text,
            voice_cfg["edge_voice"],
            rate=voice_cfg["rate"],
        )
        await comm.save(str(raw_tmp))

        # Recompresión mono ligera 24kHz 32kbps para carga instantánea local (file://)
        subprocess.run(
            [
                "ffmpeg",
                "-y",
                "-loglevel",
                "error",
                "-i",
                str(raw_tmp),
                "-codec:a",
                "libmp3lame",
                "-b:a",
                "32k",
                "-ac",
                "1",
                "-ar",
                "24000",
                str(out_mp3),
            ],
            check=True,
        )
        if raw_tmp.exists():
            raw_tmp.unlink()


async def main_async() -> None:
    import edge_tts

    clips, exact_map, prefix_map = collect_clips()
    print(f"Total clips a sintetizar por estilo: {len(clips)}")

    sem = asyncio.Semaphore(6)
    tasks = [
        synthesize_one(sem, edge_tts, v_cfg, clip_id, raw_text)
        for v_cfg in STUDIO_VOICES
        for clip_id, raw_text in clips
    ]
    await asyncio.gather(*tasks)

    manifest_payload = {
        "voices": [
            {"id": v["id"], "folder": v["folder"], "label": v["label"]}
            for v in STUDIO_VOICES
        ],
        "exact": exact_map,
        "prefixes": prefix_map,
    }
    manifest_js = (
        "// =============================================================================\n"
        "// MANIFIESTO DE VOZ NEURONAL PRE-GENERADA (NO EDITAR A MANO)\n"
        "// Regenerar con: python scripts/generate-voices.py\n"
        "// =============================================================================\n\n"
        f"export const STUDIO_VOICES = {json.dumps(manifest_payload['voices'], ensure_ascii=False, indent=2)};\n\n"
        f"export const VOICE_EXACT_CLIPS = {json.dumps(manifest_payload['exact'], ensure_ascii=False, indent=2)};\n\n"
        f"export const VOICE_PREFIX_CLIPS = {json.dumps(manifest_payload['prefixes'], ensure_ascii=False, indent=2)};\n"
    )
    MANIFEST_PATH.write_text(manifest_js, encoding="utf-8")

    total_kb = sum(
        p.stat().st_size for p in OUT_VOICES.rglob("*.mp3")
    ) / 1024
    print(f"Manifiesto escrito en {MANIFEST_PATH.relative_to(ROOT)} | Audio total: {total_kb:.1f} KB")


if __name__ == "__main__":
    asyncio.run(main_async())
