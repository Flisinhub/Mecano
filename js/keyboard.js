// =============================================================================
// TECLADO ISO-ES, CLICS VIRTUALES Y GUÍA DE MANITAS SVG
// =============================================================================

import { STAGES } from "./levels.js";

/** Metadatos visuales y de color para cada dedo de las manos SVG. */
export const FINGER_MAP = {
  lp: { hand: "left", id: "fg-lp", emoji: "🌸", label: "🌸 Dedo Meñique Rosa" },
  lr: { hand: "left", id: "fg-lr", emoji: "🟠", label: "🟠 Dedo Anular Naranja" },
  lm: { hand: "left", id: "fg-lm", emoji: "🟡", label: "🟡 Dedo Corazón Amarillo" },
  li: { hand: "left", id: "fg-li", emoji: "🟢", label: "🟢 Dedo Índice Verde" },
  "thumb-l": { hand: "left", id: "fg-thumb-l", emoji: "👍", label: "👍 Pulgar Izquierdo Azul" },
  "thumb-r": { hand: "right", id: "fg-thumb-r", emoji: "👍", label: "👍 Pulgar Derecho Azul (Alt Gr)" },
  thumb: { hand: "both", id: ["fg-thumb-l", "fg-thumb-r"], emoji: "👍", label: "👍 Pulgar Azul (Espacio)" },
  ri: { hand: "right", id: "fg-ri", emoji: "💎", label: "💎 Dedo Índice Celeste" },
  rm: { hand: "right", id: "fg-rm", emoji: "🟡", label: "🟡 Dedo Corazón Amarillo" },
  rr: { hand: "right", id: "fg-rr", emoji: "🟠", label: "🟠 Dedo Anular Naranja" },
  rp: { hand: "right", id: "fg-rp", emoji: "💜", label: "💜 Dedo Meñique Lila" }
};

const ACCENT_STRIP_MAP = {
  "á": "a", "é": "e", "í": "i", "ó": "o", "ú": "u",
  "Á": "a", "É": "e", "Í": "i", "Ó": "o", "Ú": "u",
  "à": "a", "è": "e", "ò": "o",
  "À": "a", "È": "e", "Ò": "o",
  "ü": "u", "Ü": "u",
  "ï": "i", "Ï": "i"
};

const ACUTE_MAP = {
  a: "á", e: "é", i: "í", o: "ó", u: "ú",
  A: "Á", E: "É", I: "Í", O: "Ó", U: "Ú"
};

const GRAVE_MAP = {
  a: "à", e: "è", o: "ò",
  A: "À", E: "È", O: "Ò"
};

const DIAERESIS_MAP = { u: "ü", U: "Ü", i: "ï", I: "Ï" };

const SHIFT_NUMBER_MAP = {
  "1": "!", "2": '"', "3": "·", "4": "$", "5": "%",
  "6": "&", "7": "/", "8": "(", "9": ")", "0": "="
};

const CHAR_TO_BASE_KEY = {
  "!": "1", '"': "2", "·": "3", "$": "4", "%": "5",
  "&": "6", "/": "7", "(": "8", ")": "9", "=": "0",
  "@": "2", "#": "3", "~": "4", "€": "e", "|": "1",
  "\\": "º", "{": "´", "}": "ç", "[": "`", "]": "+",
  "ª": "º", ">": "<", "^": "`", "`": "`", "*": "+",
  "+": "+", ";": ",", ",": ",", ":": ".", ".": ".",
  "?": "'", "'": "'", "¿": "¡", "¡": "¡", "_": "-", "-": "-",
  "à": "a", "è": "e", "ò": "o", "À": "a", "È": "e", "Ò": "o",
  "ï": "i", "Ï": "i", "ç": "ç", "Ç": "ç"
};

const ALTGR_VIRTUAL_MAP = {
  "2": "@", "3": "#", "4": "~", "1": "|", "º": "\\",
  e: "€", E: "€", "`": "[", "+": "]", "´": "{", "ç": "}"
};

const SHIFT_VIRTUAL_MAP = {
  "'": "?", "¡": "¿", "º": "ª", "<": ">", "`": "^",
  "+": "*", ",": ";", ".": ":", "-": "_"
};

let uiRefs = {
  handCardLeft: null,
  handCardRight: null,
  hintHandName: null,
  hintDivider: null,
  hintFingerBadge: null
};

let virtualShiftActive = false;
let virtualAltGrActive = false;

/** Inicializa referencias DOM del panel de manos y barra de indicación. */
export function initKeyboard(refs = {}) {
  uiRefs = { ...uiRefs, ...refs };
}

export function getCharWithoutAccent(char) {
  return ACCENT_STRIP_MAP[char] || char;
}

export function getAccentedChar(baseChar) {
  return ACUTE_MAP[baseChar] || baseChar;
}

export function getDiaeresisChar(baseChar) {
  return DIAERESIS_MAP[baseChar] || baseChar;
}

export function getGraveChar(baseChar) {
  return GRAVE_MAP[baseChar] || baseChar;
}

export function getShiftNumberChar(numberKey) {
  return SHIFT_NUMBER_MAP[numberKey] || numberKey;
}

export function hasAccent(char) {
  return /[áéíóúÁÉÍÓÚüÜïÏ]/.test(char);
}

export function hasDiaeresis(char) {
  return /[üÜïÏ]/.test(char);
}

export function hasGraveAccent(char) {
  return /[àèòÀÈÒ]/.test(char);
}

export function requiresShift(char) {
  return /[!"·$%&/()=;:?_¿ª>*^]/.test(char);
}

/** Devuelve el identificador de dedo ("lp".."rp", "thumb") asociado a una tecla o símbolo. */
export function getFingerForKey(keyToken) {
  if (!keyToken || keyToken === " ") return "thumb";
  if (keyToken === "Enter" || keyToken === "\n" || keyToken === "´" || keyToken === "`") return "rp";
  if (keyToken === "Shift") return "lp";
  const baseChar = getKeyBaseChar(keyToken);
  const el = document.querySelector(`.key[data-key="${baseChar}"]`);
  return el?.dataset.finger || "li";
}

export function requiresAltGr(char) {
  return /[@#~€|\\{}[\]]/.test(char);
}

/** Resuelve el selector data-key físico correspondiente a cualquier carácter ISO-ES. */
export function getKeyBaseChar(char) {
  if (CHAR_TO_BASE_KEY[char]) return CHAR_TO_BASE_KEY[char];
  if (/^[áéíóúÁÉÍÓÚüÜïÏàèòÀÈÒ]$/.test(char)) return getCharWithoutAccent(char).toLowerCase();
  if (/^[0-9]$/.test(char)) return char;
  if (/^[a-zñç]$/i.test(char)) return char.toLowerCase();
  return char;
}

/** Alterna la visibilidad de teclas según el modo infantil/completo y lo que exige el nivel o texto. */
export function updateKeyboardVisibility(difficultyKey, keyboardType, customText = "") {
  const keyboard = document.getElementById("keyboard");
  if (!keyboard) return;

  const levelConfig = STAGES[difficultyKey];
  const rawLevelText = levelConfig ? levelConfig.words.map((w) => w.text).join("") : "";
  const levelText = rawLevelText.replace(/\{NOMBRE\}/g, "");
  const allowedText = Array.isArray(levelConfig?.allowedKeys) ? levelConfig.allowedKeys.join("") : "";
  const cleanCustomText = String(customText || "").replace(/\{NOMBRE\}/g, "");
  const scopeText = `${levelText}${allowedText}${cleanCustomText}`;

  keyboard.classList.toggle("keyboard-infantil", keyboardType === "infantil");
  keyboard.classList.toggle("keyboard-needs-shift", /[A-ZÑÇÁÉÍÓÚÜÀÈÒÏ!"·$%&/()=;:?_¿*^>]/.test(scopeText));
  keyboard.classList.toggle("keyboard-needs-numbers", /[0-9¡¿!?"·$%&/()='ª\\|@#~$]/.test(scopeText));
  keyboard.classList.toggle("keyboard-needs-accent", /[áéíóúÁÉÍÓÚüÜïÏ´¨{]/.test(scopeText));
  keyboard.classList.toggle("keyboard-needs-grave", /[àèòÀÈÒ`^[\]]/.test(scopeText));
  keyboard.classList.toggle("keyboard-needs-cedilla", /[çÇ}]/.test(scopeText));
  keyboard.classList.toggle("keyboard-needs-enter", scopeText.includes("\n"));
  keyboard.classList.toggle("keyboard-needs-comma", /[,;]/.test(scopeText));
  keyboard.classList.toggle("keyboard-needs-period", /[.:]/.test(scopeText));
  keyboard.classList.toggle("keyboard-needs-dash", /[-_]/.test(scopeText));
}

function setHintCapsule(handLabel, badgeClass, badgeContent, isHtml = false) {
  const { hintHandName, hintDivider, hintFingerBadge } = uiRefs;
  if (hintHandName) {
    hintHandName.textContent = handLabel || "";
    hintHandName.classList.toggle("hidden", !handLabel);
  }
  if (hintDivider) {
    hintDivider.classList.toggle("hidden", !handLabel);
  }
  if (hintFingerBadge) {
    hintFingerBadge.className = badgeClass;
    if (isHtml) hintFingerBadge.innerHTML = badgeContent;
    else hintFingerBadge.textContent = badgeContent;
  }
}

function activateFingerIds(fingerId) {
  const data = FINGER_MAP[fingerId];
  if (!data) return;
  const ids = Array.isArray(data.id) ? data.id : [data.id];
  ids.forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.classList.add("is-active-finger");
  });
}

function applyHandStates(leftState, rightState) {
  const { handCardLeft, handCardRight } = uiRefs;
  if (handCardLeft && leftState) handCardLeft.classList.add(leftState);
  if (handCardRight && rightState) handCardRight.classList.add(rightState);
}

function showAccentStepTwo(baseChar, baseFinger, baseFingerData) {
  const isLeft = baseFingerData.hand === "left";
  activateFingerIds(baseFinger);
  applyHandStates(isLeft ? "is-active-hand" : "is-dimmed-hand", isLeft ? "is-dimmed-hand" : "is-active-hand");
  setHintCapsule(
    isLeft ? "👈 Mano Izquierda" : "👉 Mano Derecha",
    `hint-badge dot-${baseFinger}`,
    `2º Vocal ${baseChar.toUpperCase()} ${baseFingerData.emoji}`
  );
}

/** Actualiza la iluminación de dedos en las manos SVG y la cápsula guía superior. */
export function updateFingerGuide(nextChar, pendingAccent = null) {
  document.querySelectorAll(".finger-unit").forEach((fu) => fu.classList.remove("is-active-finger"));
  if (uiRefs.handCardLeft) uiRefs.handCardLeft.classList.remove("is-active-hand", "is-dimmed-hand");
  if (uiRefs.handCardRight) uiRefs.handCardRight.classList.remove("is-active-hand", "is-dimmed-hand");

  if (!nextChar) {
    setHintCapsule("🎉 ¡Genial!", "hint-badge dot-li", "¡Misión completada! ⭐");
    return;
  }

  if (nextChar === " ") {
    applyHandStates("is-active-hand", "is-active-hand");
    setHintCapsule("🙌 Ambos Pulgares", "hint-badge dot-thumb", "👍 Pulgar Azul (Espacio)");
    activateFingerIds("thumb");
    return;
  }

  if (nextChar === "\n") {
    applyHandStates("is-dimmed-hand", "is-active-hand");
    setHintCapsule("👉 Mano Derecha", "hint-badge dot-rp", "💜 Dedo Meñique Lila (Intro)");
    activateFingerIds("rp");
    return;
  }

  const baseChar = getKeyBaseChar(nextChar);
  const keyEl = document.querySelector(`.key[data-key="${baseChar}"]`);
  const baseFinger = keyEl?.dataset.finger || "li";
  const baseFingerData = FINGER_MAP[baseFinger] || FINGER_MAP.li;
  const isLeft = baseFingerData.hand === "left";

  if (hasGraveAccent(nextChar)) {
    if (pendingAccent === "grave") {
      showAccentStepTwo(baseChar, baseFinger, baseFingerData);
      return;
    }

    activateFingerIds("rp");
    activateFingerIds(baseFinger);
    applyHandStates(isLeft ? "is-active-hand" : "is-dimmed-hand", "is-active-hand");
    setHintCapsule(
      "",
      "hint-badge hint-badge--combo",
      `<span class="hint-step-pill dot-rp">1º Acento \` ${FINGER_MAP.rp.emoji}</span>` +
        `<span class="hint-sep-arrow">➔</span>` +
        `<span class="hint-step-pill dot-${baseFinger}">2º Vocal ${baseChar.toUpperCase()} ${baseFingerData.emoji}</span>`,
      true
    );
    return;
  }

  if (hasAccent(nextChar) && !hasDiaeresis(nextChar)) {
    if (pendingAccent === "accent") {
      showAccentStepTwo(baseChar, baseFinger, baseFingerData);
      return;
    }

    activateFingerIds("rp");
    activateFingerIds(baseFinger);
    applyHandStates(isLeft ? "is-active-hand" : "is-dimmed-hand", "is-active-hand");
    setHintCapsule(
      "",
      "hint-badge hint-badge--combo",
      `<span class="hint-step-pill dot-rp">1º Tilde ´ ${FINGER_MAP.rp.emoji}</span>` +
        `<span class="hint-sep-arrow">➔</span>` +
        `<span class="hint-step-pill dot-${baseFinger}">2º Vocal ${baseChar.toUpperCase()} ${baseFingerData.emoji}</span>`,
      true
    );
    return;
  }

  if (hasDiaeresis(nextChar)) {
    if (pendingAccent === "diaeresis") {
      showAccentStepTwo(baseChar, baseFinger, baseFingerData);
      return;
    }

    activateFingerIds("lp");
    activateFingerIds("rp");
    activateFingerIds(baseFinger);
    applyHandStates("is-active-hand", "is-active-hand");
    setHintCapsule(
      "",
      "hint-badge hint-badge--combo",
      `<span class="hint-step-pill dot-lp">1º Mayús + ¨</span>` +
        `<span class="hint-sep-arrow">➔</span>` +
        `<span class="hint-step-pill dot-${baseFinger}">2º Vocal ${baseChar.toUpperCase()} ${baseFingerData.emoji}</span>`,
      true
    );
    return;
  }

  if (requiresAltGr(nextChar)) {
    activateFingerIds("thumb-r");
    activateFingerIds(baseFinger);
    applyHandStates("is-active-hand", "is-active-hand");
    setHintCapsule(
      "",
      "hint-badge hint-badge--combo",
      `<span class="hint-step-pill dot-thumb-r">Alt Gr 👍</span>` +
        `<span class="hint-sep-arrow">+</span>` +
        `<span class="hint-step-pill dot-${baseFinger}">${nextChar} (${baseChar.toUpperCase()}) ${baseFingerData.emoji}</span>`,
      true
    );
    return;
  }

  const isUpper = nextChar === nextChar.toUpperCase() && nextChar !== nextChar.toLowerCase();
  const isShiftSymbol = requiresShift(nextChar) || /[;:_¿?]/.test(nextChar);
  if (isUpper || isShiftSymbol) {
    const shiftFinger = baseFinger.startsWith("r") ? "lp" : "rp";
    const shiftData = FINGER_MAP[shiftFinger];
    activateFingerIds(shiftFinger);
    activateFingerIds(baseFinger);
    applyHandStates("is-active-hand", "is-active-hand");

    const targetSymbol = isUpper ? baseChar.toUpperCase() : nextChar;
    setHintCapsule(
      "",
      "hint-badge hint-badge--combo",
      `<span class="hint-step-pill dot-${shiftFinger}">Mayús ⇧ ${shiftData.emoji}</span>` +
        `<span class="hint-sep-arrow">+</span>` +
        `<span class="hint-step-pill dot-${baseFinger}">${targetSymbol} ${baseFingerData.emoji}</span>`,
      true
    );
    return;
  }

  activateFingerIds(baseFinger);
  applyHandStates(isLeft ? "is-active-hand" : "is-dimmed-hand", isLeft ? "is-dimmed-hand" : "is-active-hand");
  setHintCapsule(isLeft ? "👈 Mano Izquierda" : "👉 Mano Derecha", `hint-badge dot-${baseFinger}`, baseFingerData.label);
}

/** Limpia todas las clases de estado del teclado visual. */
export function clearKeyboardHighlight() {
  document.querySelectorAll(".key").forEach((key) => {
    key.classList.remove("key--target", "key--hit", "key--wrong", "key--wrong-soft");
  });
}

function highlightShiftForBaseKey(baseKeyChar) {
  const keyTarget = document.querySelector(`.key[data-key="${baseKeyChar}"]`);
  const finger = keyTarget?.dataset.finger || "";
  if (finger.startsWith("r")) {
    const leftShift = document.querySelector('.key-shift[data-finger="lp"]');
    if (leftShift) leftShift.classList.add("key--target");
  } else if (finger.startsWith("l")) {
    const rightShift = document.querySelector('.key-shift[data-finger="rp"]');
    if (rightShift) rightShift.classList.add("key--target");
  } else {
    document.querySelectorAll(".key-shift").forEach((el) => el.classList.add("key--target"));
  }
}

/** Ilumina la tecla (y modificadores necesarios) correspondiente al carácter objetivo. */
export function highlightTargetKey(nextChar, pendingAccent = null) {
  clearKeyboardHighlight();
  if (!nextChar) return;

  if (nextChar === " ") {
    document.querySelector(".key-spacebar")?.classList.add("key--target");
    return;
  }

  if (nextChar === "\n") {
    document.querySelector(".key-enter")?.classList.add("key--target");
    return;
  }

  const baseKeyChar = getKeyBaseChar(nextChar);
  const isUpper = nextChar === nextChar.toUpperCase() && nextChar !== nextChar.toLowerCase();

  if (hasDiaeresis(nextChar)) {
    if (pendingAccent !== "diaeresis") {
      highlightShiftForBaseKey("´");
      document.querySelector(".key-accent")?.classList.add("key--target");
    } else if (isUpper) {
      highlightShiftForBaseKey(baseKeyChar);
    }
    document.querySelector(`.key[data-key="${baseKeyChar}"]`)?.classList.add("key--target");
    return;
  }

  if (hasGraveAccent(nextChar)) {
    if (pendingAccent !== "grave") {
      document.querySelector('.key[data-key="`"]')?.classList.add("key--target");
    } else if (isUpper) {
      highlightShiftForBaseKey(baseKeyChar);
    }
    document.querySelector(`.key[data-key="${baseKeyChar}"]`)?.classList.add("key--target");
    return;
  }

  if (hasAccent(nextChar)) {
    if (pendingAccent !== "accent") {
      document.querySelector(".key-accent")?.classList.add("key--target");
    } else if (isUpper) {
      highlightShiftForBaseKey(baseKeyChar);
    }
    document.querySelector(`.key[data-key="${baseKeyChar}"]`)?.classList.add("key--target");
    return;
  }

  if (requiresAltGr(nextChar)) {
    document.querySelector(".key-altgr")?.classList.add("key--target");
  }

  if (isUpper || /[;:?_¿]/.test(nextChar) || requiresShift(nextChar)) {
    highlightShiftForBaseKey(baseKeyChar);
  }

  document.querySelector(`.key[data-key="${baseKeyChar}"]`)?.classList.add("key--target");
}

/** Aplica un destello breve de acierto o error en la tecla pulsada y restaura el objetivo. */
export function flashKey(keyChar, className, onRestoreTarget) {
  let keyEl;
  let needsShift = false;
  let needsAccent = false;
  let needsGrave = false;
  let needsAltGr = false;

  if (keyChar === " ") {
    keyEl = document.querySelector(".key-spacebar");
  } else if (keyChar === "\n" || keyChar === "Enter") {
    keyEl = document.querySelector(".key-enter");
  } else if (keyChar === "´" || keyChar === "¨") {
    if (keyChar === "¨") needsShift = true;
    keyEl = document.querySelector(".key-accent");
  } else if (keyChar === "`" || keyChar === "^") {
    if (keyChar === "^") needsShift = true;
    keyEl = document.querySelector('.key[data-key="`"]');
  } else {
    const baseKeyChar = getKeyBaseChar(keyChar);
    if (!baseKeyChar) return;
    if (keyChar === keyChar.toUpperCase() && keyChar !== keyChar.toLowerCase()) needsShift = true;
    if (hasDiaeresis(keyChar) || /[;:?_¿]/.test(keyChar) || requiresShift(keyChar)) needsShift = true;
    if (hasGraveAccent(keyChar)) needsGrave = true;
    else if (hasAccent(keyChar)) needsAccent = true;
    if (requiresAltGr(keyChar)) needsAltGr = true;
    keyEl = document.querySelector(`.key[data-key="${baseKeyChar}"]`);
  }

  if (!keyEl) return;

  keyEl.classList.remove("key--target");
  keyEl.classList.add(className);

  const affectedModEls = [];
  if (needsShift) {
    document.querySelectorAll(".key-shift").forEach((el) => affectedModEls.push(el));
  }
  if (needsAccent) {
    const el = document.querySelector(".key-accent");
    if (el) affectedModEls.push(el);
  }
  if (needsGrave) {
    const el = document.querySelector('.key[data-key="`"]');
    if (el) affectedModEls.push(el);
  }
  if (needsAltGr) {
    const el = document.querySelector(".key-altgr");
    if (el) affectedModEls.push(el);
  }

  affectedModEls.forEach((el) => {
    el.classList.remove("key--target");
    el.classList.add(className);
  });

  setTimeout(() => {
    keyEl.classList.remove(className);
    affectedModEls.forEach((el) => el.classList.remove(className));
    if (onRestoreTarget) onRestoreTarget();
  }, 150);
}

/** Activa los clics/toques táctiles directamente sobre las teclas del teclado virtual. */
export function initVirtualKeyboardClicks({ onInput, onModifierClick }) {
  const keyboard = document.getElementById("keyboard");
  if (!keyboard) return;

  keyboard.addEventListener("pointerdown", (e) => {
    const keyEl = e.target.closest(".key");
    if (!keyEl) return;
    e.preventDefault();

    const dataKey = keyEl.dataset.key;
    if (!dataKey) return;

    if (dataKey === "Shift") {
      virtualShiftActive = !virtualShiftActive;
      document.querySelectorAll(".key-shift").forEach((el) => el.classList.toggle("key--target", virtualShiftActive));
      if (onModifierClick) onModifierClick();
      return;
    }

    if (dataKey === "AltGraph") {
      virtualAltGrActive = !virtualAltGrActive;
      document.querySelectorAll(".key-altgr").forEach((el) => el.classList.toggle("key--target", virtualAltGrActive));
      if (onModifierClick) onModifierClick();
      return;
    }

    if (dataKey === "Control" || dataKey === "Alt") {
      if (onModifierClick) onModifierClick();
      return;
    }

    if (!virtualAltGrActive && dataKey === "´") {
      const shiftState = virtualShiftActive;
      if (virtualShiftActive) {
        virtualShiftActive = false;
        document.querySelectorAll(".key-shift").forEach((el) => el.classList.remove("key--target"));
      }
      onInput({ key: "Dead", code: "Quote", shiftKey: shiftState, preventDefault: () => {} });
      return;
    }

    if (!virtualAltGrActive && !virtualShiftActive && dataKey === "`") {
      onInput({ key: "Dead", code: "BracketLeft", shiftKey: false, preventDefault: () => {} });
      return;
    }

    let charToSend = dataKey;
    if (dataKey === "Enter") {
      charToSend = "Enter";
    } else if (dataKey === " ") {
      charToSend = " ";
    } else if (virtualAltGrActive) {
      if (ALTGR_VIRTUAL_MAP[dataKey]) charToSend = ALTGR_VIRTUAL_MAP[dataKey];
      virtualAltGrActive = false;
      document.querySelectorAll(".key-altgr").forEach((el) => el.classList.remove("key--target"));
    } else if (virtualShiftActive) {
      if (/^[0-9]$/.test(dataKey)) {
        charToSend = getShiftNumberChar(dataKey);
      } else if (SHIFT_VIRTUAL_MAP[dataKey]) {
        charToSend = SHIFT_VIRTUAL_MAP[dataKey];
      } else {
        charToSend = dataKey.toUpperCase();
      }
      virtualShiftActive = false;
      document.querySelectorAll(".key-shift").forEach((el) => el.classList.remove("key--target"));
    }

    onInput({ key: charToSend, shiftKey: false, preventDefault: () => {} });
  });
}
