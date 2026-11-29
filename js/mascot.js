// =============================================================================
// ROBY LA MASCOTA: SPRITES WEBP, ESTADOS, FRASES MOTIVACIONALES Y CONSEJOS
// =============================================================================

import { STAGES } from "./levels.js";
import { speakText } from "./speech.js";

export const MASCOT_SPRITES = {
  happy: "assets/robot_happy.webp",
  reading: "assets/robot_reading.webp",
  thinking: "assets/robot_thinking.webp",
  error: "assets/robot_error.webp",
  victory: "assets/robot_victory.webp",
  sleeping: "assets/robot_sleeping.webp"
};

export const ROBY_PHRASES = {
  combos: {
    3: [
      "¡Tres seguidas! ¡Buen comienzo! 🚀",
      "¡Qué bien apuntas a las teclas! 🎯",
      "¡Tus dedos ya han calentado motores! 🔥"
    ],
    5: [
      "¡Racha de 5 seguidas! ¡Tus dedos vuelan! ⚡",
      "¡Cinco aciertos! ¡Estás hecho un artista! 🎨",
      "¡Bravo! ¡Sigue ese ritmo de campeón! 🌟"
    ],
    8: [
      "¡Ocho seguidas sin fallar! ¡Qué puntería! 🎯",
      "¡Menuda velocidad! ¡Roby se emociona! 🤩",
      "¡Eres imparable! ¡Volar sobre el teclado es mágico! 🕊️"
    ],
    10: [
      "¡Racha de 10! ¡Eres una estrella de la mecanografía! ⭐",
      "¡Diez perfectas! ¡Roby está alucinando en colores! 🌈",
      "¡Sensacional! ¡Tus dedos conocen el teclado de memoria! 🧠"
    ],
    15: [
      "¡15 seguidas! ¡El récord del reino está temblando! 🏰🔥",
      "¡Increíble! ¡Tienes superpoderes en las manos! ⚡",
      "¡15 aciertos! ¡Te mereces un trofeo galáctico! 🏆"
    ],
    20: [
      "¡Modo robot súper maestro activado! ¡Imparable! 🤖💥",
      "¡20 seguidas! ¡La magia de la mecanografía fluye en ti! ✨"
    ]
  },
  wordsCompleted: [
    "¡Palabra completada! ¡Qué crack! 🌟",
    "¡Bieeeen hecho! ¡A por la siguiente! 🎈",
    "¡Esa ha sido rapidísima! 🏎️",
    "¡Qué dedos más listos tienes! 🐾",
    "¡Choca esos cinco conmigo! ✋🤖",
    "¡Punto para ti, campeón/a! 🎯",
    "¡Excelente trabajo! ¡Me encanta cómo tecleas! 💖",
    "¡Otra palabra al saco! ¡Suma y sigue! 🎒",
    "¡Maravilloso! ¡Tus dedos se deslizan como patines! ⛸️",
    "¡Qué fácil lo haces parecer! ¡Genial! 🎪"
  ],
  halfway: [
    "¡Ya llevamos la mitad del nivel! ¡Estás a un paso de ganar! 🏁",
    "¡Mitad del camino conseguida! ¡Vas como un cohete! 🚀",
    "¡Más de la mitad! ¡El trofeo ya casi es tuyo! 🏆"
  ],
  comfortErrors: [
    "¡No pasa nada! Respira hondo y busca la tecla iluminada. 🌸",
    "¡Tranquilo/a! Hasta los robots nos equivocamos de botón. 🤖",
    "¡Tómate tu tiempo, sin prisas! Esto no es una carrera. 🐢",
    "¡Casi la tienes! Vuelve a probar con el dedito indicado. 👆",
    "¡Esa tecla era traviesa! ¡Ahora la atrapas! 🦊",
    "¡Suelta los hombros, sonríe y a por ella! 😊",
    "¡Un pequeño despiste no frena a un supercampeón! 🛡️",
    "¡Equivocarse es el truco secreto para aprender! 💡"
  ],
  clicks: [
    "¡Jejeje, me haces cosquillas en los circuitos! ⚡😄",
    "¡Hola! ¿Sabías que tecleas súper bien? 👍",
    "¡Bip bop! Mis sensores dicen que hoy conseguirás 3 estrellas. ⭐",
    "¡Choca esos cinco conmigo! ✋🤖",
    "¡Recuerda: manos curvadas como si sostuvieras una manzana! 🍎",
    "¡Roby es tu fan número uno! ¡Sigue así! 💖",
    "¡Bip bop! ¡Tienes deditos de pianista veloz! 🎹",
    "¡Si te cansas, sacude las manitas como mariposas al viento! 🦋",
    "¡Aquí estoy para acompañarte en toda tu aventura! 🌟",
    "¡Tú concéntrate en la tecla luminosa y verás qué magia! ✨"
  ],
  wakeUp: [
    "¡Bip bop! ¡Buenos días! ¡Arriba esos dedos mágicos! ☀️",
    "¡Ostras, me quedé frito! ¡Vamos a seguir jugando! ⚡",
    "¡Roby despierto y listo para verte teclear! 🚀"
  ]
};

export const ROBY_TIPS = [
  "💡 Postura de superhéroe: Espalda recta como un árbol y pies apoyados en el suelo.",
  "💡 Las marcas secretas: Las teclas F y J tienen dos marquitas para encontrarlas sin mirar.",
  "💡 Manitas de gatito: Curva tus dedos suavemente, como si acariciaras un gatito dormido.",
  "💡 La pantalla mágica: Mira la pantalla en vez de las teclas y confía en tus deditos.",
  "💡 Los pulgares amigos: Usa siempre cualquiera de tus dos pulgares para la barra de espacio.",
  "💡 El ritmo cantarín: Más vale escribir a un ritmo constante que correr y tropezar.",
  "💡 El meñique ágil: El dedito meñique es pequeño pero fuerte: úsalo para Intro y Mayús.",
  "💡 Respira y relájate: Si una letra te cuesta, suelta los hombros y busca la luz del teclado.",
  "💡 Paciencia de campeón: Aprender a teclear es como andar en bici: al principio cuesta, ¡luego vuelas!",
  "💡 Cuida tus ojos: Parpadea a menudo y mira a lo lejos de vez en cuando para descansar.",
  "💡 La fila guía: Deja tus dedos descansando en la fila central: A-S-D-F y J-K-L-Ñ."
];

const MOOD_UI_MAP = {
  happy: { avatarClass: "mascot-idle", badgeText: "Roby 🤖", badgeClass: "badge-happy" },
  reading: { avatarClass: "mascot-thinking", badgeText: "Roby ✨", badgeClass: "badge-tip" },
  thinking: { avatarClass: "mascot-thinking", badgeText: "Roby 💡", badgeClass: "badge-tip" },
  error: { avatarClass: "mascot-comfort", badgeText: "Roby 💖", badgeClass: "badge-comfort" },
  victory: { avatarClass: "mascot-cheering", badgeText: "Roby 🏆", badgeClass: "badge-victory" },
  sleeping: { avatarClass: "mascot-sleeping", badgeText: "Roby 💤", badgeClass: "badge-sleeping" }
};

let mascotMood = "happy";
let currentSpeechMessage = "";
let lastLessonSpeech = "";
let currentTipIndex = 0;
let idleTimer = null;

let els = {
  mascotAvatar: null,
  mascotSpeechText: null,
  mascotLessonTip: null,
  mascotBadge: null,
  mascotBubble: null,
  levelTitleDisplay: null
};

/** Registra las referencias DOM de la mascota. */
export function initMascot(elements = {}) {
  els = { ...els, ...elements };
}

/** Devuelve una frase aleatoria de una lista de frases de Roby. */
export function pickRandomPhrase(list) {
  if (!list || list.length === 0) return "";
  return list[Math.floor(Math.random() * list.length)];
}

/** Devuelve el estado de ánimo actual de Roby. */
export function getMascotMood() {
  return mascotMood;
}

/** Devuelve el último mensaje hablado/mostrado por Roby. */
export function getCurrentSpeechMessage() {
  return currentSpeechMessage;
}

/** Actualiza avatar, placa de humor, bocadillo y opcionalmente reproduce voz. */
export function setMascotMood(mood, speechMessage, shouldSpeak = false, animateBubble = true) {
  mascotMood = mood;
  const ui = MOOD_UI_MAP[mood];

  if (els.mascotAvatar && MASCOT_SPRITES[mood] && ui) {
    els.mascotAvatar.src = MASCOT_SPRITES[mood];
    els.mascotAvatar.className = `mascot-avatar ${ui.avatarClass}`;
    if (els.mascotBadge) {
      els.mascotBadge.textContent = ui.badgeText;
      els.mascotBadge.className = `mascot-badge ${ui.badgeClass}`;
    }
  }

  if (speechMessage && els.mascotSpeechText) {
    const changed = currentSpeechMessage !== speechMessage;
    currentSpeechMessage = speechMessage;
    els.mascotSpeechText.textContent = speechMessage;

    if (els.mascotBubble && changed && animateBubble) {
      els.mascotBubble.classList.remove("bubble-pop");
      void els.mascotBubble.offsetWidth;
      els.mascotBubble.classList.add("bubble-pop");
    }

    if (shouldSpeak) {
      speakText(speechMessage);
    }
  }
}

/** Rota al siguiente consejo de mecanografía en la barra de Roby. */
export function cycleRobyTip(shouldSpeak = false) {
  currentTipIndex = (currentTipIndex + 1) % ROBY_TIPS.length;
  const tip = ROBY_TIPS[currentTipIndex];
  if (els.mascotLessonTip) {
    els.mascotLessonTip.textContent = tip.replace(/^💡\s*/, "");
  }
  setMascotMood("thinking", tip, shouldSpeak);
}

/** Reacciona al clic sobre el avatar de Roby con animación y frase simpática. */
export function handleMascotClick() {
  if (els.mascotAvatar) {
    els.mascotAvatar.classList.remove("mascot-clicked");
    void els.mascotAvatar.offsetWidth;
    els.mascotAvatar.classList.add("mascot-clicked");
  }
  setMascotMood("happy", pickRandomPhrase(ROBY_PHRASES.clicks), true);
}

/** Limpia el temporizador de inactividad de Roby. */
export function clearIdleTimer() {
  if (idleTimer) {
    clearTimeout(idleTimer);
    idleTimer = null;
  }
}

/** Reinicia el temporizador que duerme a Roby tras 45 segundos de pausa sin interrumpir con voz. */
export function resetIdleTimer(canTriggerSleep) {
  clearIdleTimer();
  if (!canTriggerSleep) return;

  if (mascotMood === "sleeping") {
    setMascotMood("reading", lastLessonSpeech || currentSpeechMessage, false, false);
  }

  idleTimer = setTimeout(() => {
    setMascotMood("sleeping", "Zzz... Tómate tu tiempo.", false, false);
  }, 45000);
}

/** Actualiza el título limpio del header y el mensaje/consejo de la lección. */
export function updateLessonInfo(difficultyKey, speakLesson = false, customSpeech = null) {
  const lesson = STAGES[difficultyKey] || STAGES["1-1"];
  if (!lesson) return;
  const speechToUse = customSpeech || lesson.speech;
  lastLessonSpeech = speechToUse;
  if (els.levelTitleDisplay) {
    els.levelTitleDisplay.textContent = lesson.title;
  }
  if (els.mascotLessonTip) {
    els.mascotLessonTip.textContent = lesson.tip;
  }
  setMascotMood("reading", speechToUse, speakLesson, true);
}
