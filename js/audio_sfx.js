// =============================================================================
// PAQUETES DE SONIDO: CLÁSICO (MP3) + SÍNTESIS WEB AUDIO (PIANO, BURBUJAS, ARCADE)
// =============================================================================

/** Catálogo de paquetes de sonido disponibles en la Mochila de Roby. */
export const SOUND_PACKS = {
  classic: {
    id: "classic",
    icon: "🔔",
    name: "Clásico",
    desc: "Sonidos originales suaves del juego."
  },
  piano: {
    id: "piano",
    icon: "🎹",
    name: "Piano Mágico",
    desc: "Notas musicales cálidas al ritmo de tus dedos."
  },
  bubbles: {
    id: "bubbles",
    icon: "💧",
    name: "Burbujas",
    desc: "Pompas suaves y cristalinas en cada pulsación."
  },
  arcade: {
    id: "arcade",
    icon: "🕹️",
    name: "Arcade Retro",
    desc: "Efectos alegres estilo videojuego clásico."
  }
};

const CLASSIC_SOUND_FILES = {
  good: { src: "assets/sounds/good.mp3", volume: 0.45 },
  error: { src: "assets/sounds/error.mp3", volume: 0.3 },
  keyHit: { src: "assets/sounds/key-hit.mp3", volume: 0.2 },
  levelUp: { src: "assets/sounds/level-up.mp3", volume: 0.55 },
  click: { src: "assets/sounds/button-click.mp3", volume: 0.25 }
};

const classicAudioPool = {};
let sfxAudioCtx = null;
let sfxNoteStep = 0;

const PIANO_PENTATONIC_HZ = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5];

function getOrCreateSfxContext() {
  if (typeof window === "undefined") return null;
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return null;
  if (!sfxAudioCtx) {
    sfxAudioCtx = new AudioCtx();
  }
  if (sfxAudioCtx.state === "suspended") {
    sfxAudioCtx.resume().catch(() => {});
  }
  return sfxAudioCtx;
}

function playClassicAudioFile(type) {
  const spec = CLASSIC_SOUND_FILES[type] || CLASSIC_SOUND_FILES.click;
  if (typeof Audio === "undefined") return;
  try {
    if (!classicAudioPool[type]) {
      const audio = new Audio(spec.src);
      audio.volume = spec.volume;
      classicAudioPool[type] = audio;
    }
    const clip = classicAudioPool[type];
    clip.currentTime = 0;
    const promise = clip.play();
    if (promise && typeof promise.catch === "function") {
      promise.catch(() => {});
    }
  } catch {
    // Ignorar bloqueos de reproducción automática
  }
}

function scheduleSynthTone(ctx, {
  startOffset = 0,
  freq = 523.25,
  endFreq = null,
  duration = 0.1,
  gain = 0.08,
  wave = "sine"
}) {
  const now = ctx.currentTime + startOffset;
  const osc = ctx.createOscillator();
  const amp = ctx.createGain();

  osc.type = wave;
  osc.frequency.setValueAtTime(freq, now);
  if (endFreq && endFreq !== freq) {
    osc.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), now + duration);
  }

  amp.gain.setValueAtTime(0.0001, now);
  amp.gain.linearRampToValueAtTime(gain, now + 0.01);
  amp.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  osc.connect(amp);
  amp.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + duration + 0.02);
}

function playPianoSfx(ctx, type) {
  if (type === "keyHit") {
    const freq = PIANO_PENTATONIC_HZ[sfxNoteStep % PIANO_PENTATONIC_HZ.length];
    sfxNoteStep++;
    scheduleSynthTone(ctx, { freq, duration: 0.11, gain: 0.08, wave: "triangle" });
    scheduleSynthTone(ctx, { freq: freq * 2, duration: 0.07, gain: 0.02, wave: "sine" });
    return;
  }
  if (type === "click") {
    scheduleSynthTone(ctx, { freq: 587.33, duration: 0.07, gain: 0.07, wave: "triangle" });
    return;
  }
  if (type === "good") {
    [523.25, 659.25, 783.99].forEach((freq, idx) => {
      scheduleSynthTone(ctx, { startOffset: idx * 0.065, freq, duration: 0.2, gain: 0.09, wave: "triangle" });
    });
    return;
  }
  if (type === "error") {
    scheduleSynthTone(ctx, { freq: 293.66, endFreq: 246.94, duration: 0.16, gain: 0.07, wave: "sine" });
    return;
  }
  if (type === "levelUp") {
    [523.25, 659.25, 783.99, 1046.5].forEach((freq, idx) => {
      scheduleSynthTone(ctx, {
        startOffset: idx * 0.085,
        freq,
        duration: idx === 3 ? 0.34 : 0.18,
        gain: 0.1,
        wave: "triangle"
      });
    });
  }
}

function playBubblesSfx(ctx, type) {
  if (type === "keyHit") {
    const base = 420 + (sfxNoteStep % 5) * 45;
    sfxNoteStep++;
    scheduleSynthTone(ctx, { freq: base, endFreq: base * 1.75, duration: 0.075, gain: 0.085, wave: "sine" });
    return;
  }
  if (type === "click") {
    scheduleSynthTone(ctx, { freq: 480, endFreq: 820, duration: 0.065, gain: 0.075, wave: "sine" });
    return;
  }
  if (type === "good") {
    [480, 600, 740].forEach((base, idx) => {
      scheduleSynthTone(ctx, {
        startOffset: idx * 0.06,
        freq: base,
        endFreq: base * 1.8,
        duration: 0.11,
        gain: 0.09,
        wave: "sine"
      });
    });
    return;
  }
  if (type === "error") {
    scheduleSynthTone(ctx, { freq: 340, endFreq: 190, duration: 0.15, gain: 0.075, wave: "sine" });
    return;
  }
  if (type === "levelUp") {
    [440, 560, 680, 880].forEach((base, idx) => {
      scheduleSynthTone(ctx, {
        startOffset: idx * 0.075,
        freq: base,
        endFreq: base * 1.85,
        duration: idx === 3 ? 0.22 : 0.12,
        gain: 0.1,
        wave: "sine"
      });
    });
  }
}

function playArcadeSfx(ctx, type) {
  if (type === "keyHit") {
    const base = 620 + (sfxNoteStep % 4) * 55;
    sfxNoteStep++;
    scheduleSynthTone(ctx, { freq: base, endFreq: base * 1.25, duration: 0.05, gain: 0.055, wave: "square" });
    return;
  }
  if (type === "click") {
    scheduleSynthTone(ctx, { freq: 987.77, duration: 0.045, gain: 0.05, wave: "square" });
    return;
  }
  if (type === "good") {
    scheduleSynthTone(ctx, { startOffset: 0, freq: 987.77, duration: 0.065, gain: 0.065, wave: "square" });
    scheduleSynthTone(ctx, { startOffset: 0.065, freq: 1318.51, duration: 0.16, gain: 0.065, wave: "square" });
    return;
  }
  if (type === "error") {
    scheduleSynthTone(ctx, { startOffset: 0, freq: 330, duration: 0.08, gain: 0.07, wave: "triangle" });
    scheduleSynthTone(ctx, { startOffset: 0.075, freq: 220, duration: 0.13, gain: 0.07, wave: "triangle" });
    return;
  }
  if (type === "levelUp") {
    [523.25, 659.25, 783.99, 1046.5].forEach((freq, idx) => {
      scheduleSynthTone(ctx, {
        startOffset: idx * 0.08,
        freq,
        duration: idx === 3 ? 0.28 : 0.1,
        gain: 0.07,
        wave: "square"
      });
    });
  }
}

/**
 * Reproduce un efecto de sonido según el paquete equipado.
 * @param {"keyHit" | "good" | "error" | "levelUp" | "click"} type
 * @param {boolean} enabled
 * @param {"classic" | "piano" | "bubbles" | "arcade"} packId
 */
export function playSfx(type, enabled = true, packId = "classic") {
  if (!enabled) return;
  const resolvedPack = SOUND_PACKS[packId] ? packId : "classic";

  if (resolvedPack === "classic") {
    playClassicAudioFile(type);
    return;
  }

  const ctx = getOrCreateSfxContext();
  if (!ctx) {
    playClassicAudioFile(type);
    return;
  }

  try {
    if (resolvedPack === "piano") playPianoSfx(ctx, type);
    else if (resolvedPack === "bubbles") playBubblesSfx(ctx, type);
    else if (resolvedPack === "arcade") playArcadeSfx(ctx, type);
  } catch {
    playClassicAudioFile(type);
  }
}
