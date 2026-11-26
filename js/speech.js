// =============================================================================
// SÍNTESIS DE VOZ ESPAÑOLA (WEB SPEECH API CON VOCES NATURALES)
// =============================================================================

let voiceEnabled = true;
let availableVoices = [];
let selectedVoiceURI = localStorage.getItem("mecano_selected_voice") || "auto";

let domRefs = {
  voiceSelect: null,
  mascotAvatar: null,
  voiceWaveIndicator: null,
  getMascotMood: () => "happy"
};

/**
 * Puntúa la calidad y naturalidad de una voz española,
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

/** Devuelve la mejor voz disponible en español o la elegida por el usuario. */
export function getBestSpanishVoice() {
  if (!window.speechSynthesis) return null;
  const voices = window.speechSynthesis.getVoices();
  if (!voices || voices.length === 0) return null;

  if (selectedVoiceURI && selectedVoiceURI !== "auto") {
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

/** Rellena el selector de voces de Ajustes ordenado por calidad en español. */
export function populateVoiceList(voiceSelect = domRefs.voiceSelect) {
  if (!window.speechSynthesis || !voiceSelect) return;
  availableVoices = window.speechSynthesis.getVoices();
  if (!availableVoices || availableVoices.length === 0) return;

  const esVoices = availableVoices.filter((v) =>
    (v.lang || "").toLowerCase().startsWith("es")
  );
  esVoices.sort((a, b) => getVoiceScore(b) - getVoiceScore(a));

  voiceSelect.innerHTML = "";

  const autoOption = document.createElement("option");
  autoOption.value = "auto";
  const bestVoice = esVoices[0];
  const bestName = bestVoice
    ? ` (${bestVoice.name.replace(/Microsoft |Google /g, "")})`
    : "";
  autoOption.textContent = `⭐ Automática (Más Natural)${bestName}`;
  voiceSelect.appendChild(autoOption);

  esVoices.forEach((voice) => {
    const opt = document.createElement("option");
    opt.value = voice.voiceURI || voice.name;
    const isNatural =
      voice.name.toLowerCase().includes("natural") ||
      voice.name.toLowerCase().includes("google");
    opt.textContent = `${isNatural ? "✨ " : "👤 "}${voice.name} (${voice.lang})`;
    voiceSelect.appendChild(opt);
  });

  const matchesSelection =
    selectedVoiceURI === "auto" ||
    esVoices.some((v) => (v.voiceURI || v.name) === selectedVoiceURI);
  voiceSelect.value = matchesSelection ? selectedVoiceURI : "auto";
}

/** Inicializa listeners y referencias de voz. */
export function initSpeech(refs = {}) {
  domRefs = { ...domRefs, ...refs };

  if (typeof window !== "undefined" && "speechSynthesis" in window) {
    window.speechSynthesis.onvoiceschanged = () => {
      populateVoiceList();
    };
    populateVoiceList();
  }

  if (domRefs.voiceSelect) {
    domRefs.voiceSelect.addEventListener("change", () => {
      selectedVoiceURI = domRefs.voiceSelect.value;
      localStorage.setItem("mecano_selected_voice", selectedVoiceURI);
    });
  }
}

/** Activa o desactiva la narración de Roby. */
export function setVoiceEnabled(enabled) {
  voiceEnabled = Boolean(enabled);
  if (!voiceEnabled && window.speechSynthesis) {
    window.speechSynthesis.cancel();
  }
}

/** Indica si la voz está activada. */
export function isVoiceEnabled() {
  return voiceEnabled;
}

/** Reproduce un texto en voz infantil pausada (rate 0.90, pitch 1.15). */
export function speakText(text) {
  if (!voiceEnabled || !window.speechSynthesis) return;
  try {
    window.speechSynthesis.cancel();
    const cleanText = text
      .replace(/<[^>]*>/g, "")
      .replace(/[💡⭐🎉🔥🚀😂🐉🌀🏰🧩🌲🏴‍☠️🤚✋👉👈🌸🟠🟡🟢👍💎💜🍎🏎️🐾🎈🌟🦊🐢💖☀️💤👏🕊️🎨🦸🪄💥]/g, "")
      .replace(/\s+/g, " ")
      .trim();
    if (!cleanText) return;

    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.pitch = 1.15;
    utterance.rate = 0.9;

    const bestVoice = getBestSpanishVoice();
    if (bestVoice) {
      utterance.voice = bestVoice;
      utterance.lang = bestVoice.lang || "es-ES";
    } else {
      utterance.lang = "es-ES";
    }

    const { voiceWaveIndicator, mascotAvatar, getMascotMood } = domRefs;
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

    const MOOD_IDLE_CLASS = {
      happy: "mascot-idle",
      thinking: "mascot-thinking",
      reading: "mascot-thinking",
      victory: "mascot-cheering",
      error: "mascot-comfort",
      sleeping: "mascot-sleeping"
    };

    const onSpeechEnd = () => {
      if (voiceWaveIndicator) voiceWaveIndicator.classList.remove("is-speaking");
      if (mascotAvatar) {
        mascotAvatar.classList.remove("mascot-talking");
        const moodClass = MOOD_IDLE_CLASS[getMascotMood()];
        if (moodClass) mascotAvatar.classList.add(moodClass);
      }
    };

    utterance.onend = onSpeechEnd;
    utterance.onerror = onSpeechEnd;

    window.speechSynthesis.speak(utterance);
  } catch (err) {
    console.warn("Speech synthesis unavailable:", err);
  }
}
