// =============================================================================
// SÍNTESIS Y REPRODUCCIÓN DE VOZ ESPAÑOLA (ESTUDIO NEURAL + FALLBACK NATURAL)
// =============================================================================

import {
  STUDIO_VOICES,
  VOICE_EXACT_CLIPS,
  VOICE_PREFIX_CLIPS
} from "./voice_manifest.js";

let voiceEnabled =
  typeof localStorage !== "undefined"
    ? localStorage.getItem("mecano_voice_enabled") !== "false"
    : true;
let availableVoices = [];
let selectedVoiceURI =
  typeof localStorage !== "undefined"
    ? localStorage.getItem("mecano_selected_voice") || "auto"
    : "auto";
let activeAudio = null;

let domRefs = {
  voiceSelect: null,
  mascotAvatar: null,
  voiceWaveIndicator: null,
  getMascotMood: () => "happy"
};

const MOOD_IDLE_CLASS = {
  happy: "mascot-idle",
  thinking: "mascot-thinking",
  reading: "mascot-thinking",
  victory: "mascot-cheering",
  error: "mascot-comfort",
  sleeping: "mascot-sleeping"
};

function normalizeClipKey(text) {
  const noTags = String(text || "").replace(/<[^>]*>/g, " ");
  const kept = noTags.replace(/[^a-zA-Z0-9áéíóúÁÉÍÓÚüÜñÑ¡!¿?.,:;()\-'\"/% ]+/g, " ");
  return kept.replace(/\s+/g, " ").trim();
}

function findStudioClipId(rawText) {
  const key = normalizeClipKey(rawText);
  if (!key) return null;
  if (VOICE_EXACT_CLIPS[key]) return VOICE_EXACT_CLIPS[key];
  for (const [prefix, clipId] of VOICE_PREFIX_CLIPS) {
    if (key.startsWith(prefix) || key.includes(prefix)) {
      return clipId;
    }
  }
  return null;
}

function resolveStudioFolder(voiceURI) {
  if (!voiceURI || voiceURI === "auto") {
    return STUDIO_VOICES[0]?.folder || "ximena";
  }
  const match = STUDIO_VOICES.find((v) => v.id === voiceURI);
  return match ? match.folder : null;
}

function startSpeakingAnimations() {
  const { voiceWaveIndicator, mascotAvatar } = domRefs;
  if (voiceWaveIndicator) voiceWaveIndicator.classList.add("is-speaking");
  if (mascotAvatar) {
    mascotAvatar.classList.remove(
      "mascot-idle",
      "mascot-comfort",
      "mascot-thinking",
      "mascot-cheering",
      "mascot-sleeping"
    );
    mascotAvatar.classList.add("mascot-talking");
  }
}

function endSpeakingAnimations() {
  const { voiceWaveIndicator, mascotAvatar, getMascotMood } = domRefs;
  if (voiceWaveIndicator) voiceWaveIndicator.classList.remove("is-speaking");
  if (mascotAvatar) {
    mascotAvatar.classList.remove("mascot-talking");
    const moodClass = MOOD_IDLE_CLASS[getMascotMood()];
    if (moodClass) mascotAvatar.classList.add(moodClass);
  }
}

function stopCurrentSpeech() {
  if (activeAudio) {
    try {
      activeAudio.pause();
      activeAudio.currentTime = 0;
    } catch {
      // Ignorar al detener audio previo
    }
    activeAudio = null;
  }
  if (typeof window !== "undefined" && window.speechSynthesis) {
    window.speechSynthesis.cancel();
  }
  endSpeakingAnimations();
}

/**
 * Puntúa la calidad y naturalidad de una voz española del navegador,
 * priorizando voces neuronales/online y penalizando voces SAPI antiguas.
 */
export function getVoiceScore(voice) {
  const name = (voice.name || "").toLowerCase();
  const lang = (voice.lang || "").toLowerCase();
  if (!lang.startsWith("es")) return -999;

  let score = 0;
  if (name.includes("natural") || name.includes("online")) score += 200;
  if (name.includes("google")) score += 150;
  if (
    name.includes("laura") ||
    name.includes("elvira") ||
    name.includes("alvaro") ||
    name.includes("pablo")
  ) {
    score += 120;
  }
  if (
    name.includes("monica") ||
    name.includes("jorge") ||
    name.includes("paulina") ||
    name.includes("diego") ||
    name.includes("carlos")
  ) {
    score += 80;
  }
  if (name.includes("desktop") || name.includes("sapi")) score -= 150;
  if (lang === "es-es" || lang === "es_es") score += 10;
  if (voice.default) score += 5;

  return score;
}

/** Devuelve la mejor voz disponible en español del sistema o la elegida por el usuario. */
export function getBestSpanishVoice() {
  if (typeof window === "undefined" || !window.speechSynthesis) return null;
  const voices = window.speechSynthesis.getVoices();
  if (!voices || voices.length === 0) return null;

  if (selectedVoiceURI && selectedVoiceURI !== "auto" && !selectedVoiceURI.startsWith("studio:")) {
    const customVoice = voices.find(
      (v) => v.voiceURI === selectedVoiceURI || v.name === selectedVoiceURI
    );
    if (customVoice) return customVoice;
  }

  const spanishVoices = voices.filter((v) =>
    (v.lang || "").toLowerCase().startsWith("es")
  );
  if (spanishVoices.length === 0) {
    return voices.find((v) => v.default) || voices[0];
  }

  spanishVoices.sort((a, b) => getVoiceScore(b) - getVoiceScore(a));
  return spanishVoices[0];
}

/** Rellena el selector de voces con estilos naturales de estudio y voces del navegador. */
export function populateVoiceList(voiceSelect = domRefs.voiceSelect) {
  if (!voiceSelect) return;

  voiceSelect.innerHTML = "";

  const studioGroup = document.createElement("optgroup");
  studioGroup.label = "✨ Voces Naturales de Estudio (Recomendadas)";

  const autoOption = document.createElement("option");
  autoOption.value = "auto";
  autoOption.textContent = "⭐ Automática · Roby Natural (Recomendada)";
  studioGroup.appendChild(autoOption);

  STUDIO_VOICES.forEach((sv) => {
    const opt = document.createElement("option");
    opt.value = sv.id;
    opt.textContent = sv.label;
    studioGroup.appendChild(opt);
  });
  voiceSelect.appendChild(studioGroup);

  const hasBrowserTTS = typeof window !== "undefined" && "speechSynthesis" in window;
  availableVoices = hasBrowserTTS ? window.speechSynthesis.getVoices() : [];
  const esVoices = availableVoices.filter((v) =>
    (v.lang || "").toLowerCase().startsWith("es")
  );
  esVoices.sort((a, b) => getVoiceScore(b) - getVoiceScore(a));

  if (esVoices.length > 0) {
    const browserGroup = document.createElement("optgroup");
    browserGroup.label = "🌐 Voces del Navegador / Sistema";
    esVoices.forEach((voice) => {
      const opt = document.createElement("option");
      opt.value = voice.voiceURI || voice.name;
      const lower = voice.name.toLowerCase();
      const isNatural = lower.includes("natural") || lower.includes("google");
      const isOld = lower.includes("desktop") || lower.includes("sapi");
      const prefix = isNatural ? "✨ " : (isOld ? "🖥️ " : "👤 ");
      opt.textContent = `${prefix}${voice.name} (${voice.lang})`;
      browserGroup.appendChild(opt);
    });
    voiceSelect.appendChild(browserGroup);
  }

  const validValues = new Set(["auto", ...STUDIO_VOICES.map((s) => s.id)]);
  esVoices.forEach((v) => validValues.add(v.voiceURI || v.name));
  voiceSelect.value = validValues.has(selectedVoiceURI) ? selectedVoiceURI : "auto";
}

/** Inicializa listeners y referencias de voz. */
export function initSpeech(refs = {}) {
  domRefs = { ...domRefs, ...refs };

  populateVoiceList();

  if (typeof window !== "undefined" && "speechSynthesis" in window) {
    window.speechSynthesis.onvoiceschanged = () => {
      populateVoiceList();
    };
  }

  if (domRefs.voiceSelect) {
    domRefs.voiceSelect.addEventListener("change", () => {
      selectedVoiceURI = domRefs.voiceSelect.value;
      try {
        localStorage.setItem("mecano_selected_voice", selectedVoiceURI);
      } catch {
        // Ignorar fallo de almacenamiento privado
      }
    });
  }
}

/** Activa o desactiva la narración de Roby. */
export function setVoiceEnabled(enabled) {
  voiceEnabled = Boolean(enabled);
  try {
    localStorage.setItem("mecano_voice_enabled", voiceEnabled ? "true" : "false");
  } catch {
    // Ignorar fallo de almacenamiento privado
  }
  if (!voiceEnabled) {
    stopCurrentSpeech();
  }
}

/** Indica si la voz está activada. */
export function isVoiceEnabled() {
  return voiceEnabled;
}

function speakWithWebSpeech(text) {
  if (typeof window === "undefined" || !window.speechSynthesis) {
    endSpeakingAnimations();
    return;
  }
  try {
    const cleanText = normalizeClipKey(text).replace(/\bRoby\b/g, "Róbi");
    if (!cleanText) {
      endSpeakingAnimations();
      return;
    }

    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.pitch = 1.0;
    utterance.rate = 0.98;

    const bestVoice = getBestSpanishVoice();
    if (bestVoice) {
      utterance.voice = bestVoice;
      utterance.lang = bestVoice.lang || "es-ES";
    } else {
      utterance.lang = "es-ES";
    }

    startSpeakingAnimations();
    utterance.onend = endSpeakingAnimations;
    utterance.onerror = endSpeakingAnimations;
    window.speechSynthesis.speak(utterance);
  } catch (err) {
    console.warn("Speech synthesis unavailable:", err);
    endSpeakingAnimations();
  }
}

/** Reproduce un clip de estudio natural y usa síntesis limpia si no hay clip mapeado. */
export function speakText(text) {
  if (!voiceEnabled) return;
  stopCurrentSpeech();

  const studioFolder = resolveStudioFolder(selectedVoiceURI);
  const clipId = studioFolder ? findStudioClipId(text) : null;

  if (studioFolder && clipId && typeof Audio !== "undefined") {
    try {
      const audio = new Audio(`assets/voices/${studioFolder}/${clipId}.mp3`);
      activeAudio = audio;
      audio.onplay = startSpeakingAnimations;
      audio.onended = () => {
        if (activeAudio === audio) activeAudio = null;
        endSpeakingAnimations();
      };
      audio.onerror = () => {
        if (activeAudio === audio) activeAudio = null;
        speakWithWebSpeech(text);
      };

      const playPromise = audio.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(() => {
          if (activeAudio === audio) activeAudio = null;
          endSpeakingAnimations();
        });
      }
      return;
    } catch {
      activeAudio = null;
    }
  }

  speakWithWebSpeech(text);
}
