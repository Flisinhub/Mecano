// =============================================================================
// MECANO AVENTURA KIDS - ORQUESTADOR PRINCIPAL (ES MODULE)
// Conecta niveles, progreso, Roby, teclado SVG, voz española y confeti
// =============================================================================

import {
  ROBY_BELTS,
  KIDS_LEVELS,
  LEVEL_SEQUENCE,
  getWordVisualInfo,
  getWordsGoalForLevel,
  getCurrentWordList
} from "./levels.js";
import {
  getProgress,
  updateRobyBeltUI,
  renderLevelsMap,
  updateLevelSelectLabels,
  saveLevelCompletion,
  resetStoredProgress
} from "./progress.js";
import {
  initSpeech,
  setVoiceEnabled,
  isVoiceEnabled,
  speakText
} from "./speech.js";
import {
  ROBY_PHRASES,
  initMascot,
  pickRandomPhrase,
  getMascotMood,
  getCurrentSpeechMessage,
  setMascotMood,
  cycleRobyTip,
  handleMascotClick,
  resetIdleTimer,
  clearIdleTimer,
  updateLessonInfo
} from "./mascot.js";
import {
  initKeyboard,
  getCharWithoutAccent,
  getAccentedChar,
  getDiaeresisChar,
  getShiftNumberChar,
  hasAccent,
  hasDiaeresis,
  updateKeyboardVisibility,
  updateFingerGuide,
  highlightTargetKey,
  flashKey,
  initVirtualKeyboardClicks
} from "./keyboard.js";
import { launchConfetti } from "./confetti.js";

// Estado de la partida
const state = {
  currentWord: "",
  currentIndex: 0,
  lastWord: "",
  errors: 0,
  totalKeystrokes: 0,
  correctKeystrokes: 0,
  level: 1,
  wordsCompleted: 0,
  wordsGoal: 8,
  startTime: Date.now(),
  ppmInterval: null,
  isPaused: true,
  gameStarted: false,
  pendingAccent: null,
  soundEnabled: true,
  difficulty: "1-indices",
  activePlayingDifficulty: "1-indices",
  keyboardType: "infantil",
  problemKeyTracker: {},
  activeReinforcedChar: null,
  reinforceRemaining: 0,
  lastWrongKey: null,
  lastWrongTimestamp: 0,
  currentCombo: 0,
  currentTextScale: localStorage.getItem("mecano_text_scale") || "normal"
};

// Referencias del DOM agrupadas
const dom = {
  targetWordEl: document.getElementById("target-word"),
  errorsEl: document.getElementById("errors"),
  statPpmBadge: document.getElementById("stat-ppm-badge"),
  ppmEl: document.getElementById("ppm"),
  levelEl: document.getElementById("level"),
  levelTitleDisplay: document.getElementById("level-title-display"),
  wordsCountEl: document.getElementById("words-count"),
  wordsGoalEl: document.getElementById("words-goal"),
  accuracyEl: document.getElementById("accuracy"),
  comboCounter: document.getElementById("combo-counter"),
  comboNumber: document.getElementById("combo-number"),
  zoomToggleBtn: document.getElementById("zoom-toggle-btn"),
  accessibilityTextSize: document.getElementById("accessibility-text-size"),
  mapBtn: document.getElementById("map-btn"),

  playArea: document.getElementById("play-area"),
  wordVisualBadge: document.getElementById("word-visual-badge"),
  wordVisualIcon: document.getElementById("word-visual-icon"),
  wordVisualLabel: document.getElementById("word-visual-label"),

  mascotAvatar: document.getElementById("mascot-avatar"),
  mascotSpeechText: document.getElementById("mascot-speech-text"),
  mascotSpeakBtn: document.getElementById("mascot-speak-btn"),
  mascotLessonTip: document.getElementById("mascot-lesson-tip"),
  mascotBadge: document.getElementById("mascot-badge"),
  mascotBeltTag: document.getElementById("mascot-belt-tag"),
  mascotBubble: document.getElementById("mascot-bubble"),
  voiceWaveIndicator: document.getElementById("voice-wave-indicator"),
  mascotTipBar: document.getElementById("mascot-tip-bar"),
  tipToggleBtn: document.getElementById("tip-toggle-btn"),
  tipNextBtn: document.getElementById("tip-next-btn"),

  handCardLeft: document.getElementById("hand-card-left"),
  handCardRight: document.getElementById("hand-card-right"),
  hintHandName: document.getElementById("hint-hand-name"),
  hintDivider: document.getElementById("hint-divider"),
  hintFingerBadge: document.getElementById("hint-finger-badge"),

  voiceSelect: document.getElementById("voice-select"),
  testVoiceBtn: document.getElementById("test-voice-btn"),

  levelCompleteEl: document.getElementById("level-complete"),
  levelCompleteCountEl: document.getElementById("level-complete-count"),
  levelCompleteTitleEl: document.getElementById("level-complete-title"),
  levelCompleteMessageEl: document.getElementById("level-complete-message"),
  levelCompleteStatsSummary: document.getElementById("level-complete-stats-summary"),
  levelCompleteMascotSpeech: document.getElementById("level-complete-mascot-speech"),
  levelCompleteAvatar: document.getElementById("level-complete-avatar"),
  trophyBadge: document.getElementById("trophy-badge"),
  starsRatingEl: document.getElementById("stars-rating"),
  nextLevelBtn: document.getElementById("next-level-btn"),
  retryLevelBtn: document.getElementById("retry-level-btn"),

  settingsBtn: document.getElementById("settings-btn"),
  settingsPanel: document.getElementById("settings-panel"),
  closeSettingsBtn: document.getElementById("close-settings-btn"),
  soundToggleBtn: document.getElementById("sound-toggle"),
  voiceToggleBtn: document.getElementById("voice-toggle"),
  difficultySelect: document.getElementById("difficulty-select"),
  keyboardSelect: document.getElementById("keyboard-select"),
  difficultyDescription: document.getElementById("difficulty-description"),

  startScreen: document.getElementById("start-screen"),
  startRobyRank: document.getElementById("start-roby-rank"),
  levelsMapGrid: document.getElementById("levels-map-grid"),
  totalStarsCount: document.getElementById("total-stars-count"),
  resetProgressBtn: document.getElementById("reset-progress-btn"),
  startDifficultySelect: document.getElementById("start-difficulty-select"),
  startKeyboardSelect: document.getElementById("start-keyboard-select"),
  resumeGameBtn: document.getElementById("resume-game-btn"),
  startGameBtn: document.getElementById("start-game-btn"),
  startDifficultyDescription: document.getElementById("start-difficulty-description")
};

// Efectos de sonido comprimidos en MP3
const sounds = {
  good: new Audio("assets/sounds/good.mp3"),
  error: new Audio("assets/sounds/error.mp3"),
  keyHit: new Audio("assets/sounds/key-hit.mp3"),
  levelUp: new Audio("assets/sounds/level-up.mp3"),
  click: new Audio("assets/sounds/button-click.mp3")
};
sounds.good.volume = 0.45;
sounds.error.volume = 0.3;
sounds.keyHit.volume = 0.2;
sounds.levelUp.volume = 0.55;
sounds.click.volume = 0.25;

function playSound(sound) {
  if (!state.soundEnabled || !sound) return;
  sound.currentTime = 0;
  sound.play().catch(() => {});
}

function escapeHtml(text) {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function restoreHighlight() {
  highlightTargetKey(state.currentWord[state.currentIndex], state.pendingAccent);
}

function resetWordAndKeyTrackers() {
  state.problemKeyTracker = {};
  state.activeReinforcedChar = null;
  state.reinforceRemaining = 0;
  state.lastWrongKey = null;
  state.lastWrongTimestamp = 0;
}

function resetRoundMetrics() {
  state.wordsCompleted = 0;
  state.errors = 0;
  state.totalKeystrokes = 0;
  state.correctKeystrokes = 0;
  state.currentCombo = 0;
  state.pendingAccent = null;
  dom.comboCounter?.classList.add("hidden");
  state.wordsGoal = getWordsGoalForLevel(state.difficulty);
  resetWordAndKeyTrackers();
}

function startPPMTimer() {
  if (state.ppmInterval) clearInterval(state.ppmInterval);
  state.startTime = Date.now();
  state.ppmInterval = setInterval(updateStats, 1000);
}

function updateHudVisibility() {
  if (!dom.statPpmBadge) return;
  const lvlNum = KIDS_LEVELS[state.difficulty]?.levelNumber || state.level;
  dom.statPpmBadge.classList.toggle("hidden", lvlNum < 5);
}

function updateStats() {
  if (dom.errorsEl) dom.errorsEl.textContent = state.errors.toString();
  if (dom.levelEl) dom.levelEl.textContent = state.level.toString();
  if (dom.wordsCountEl) dom.wordsCountEl.textContent = state.wordsCompleted.toString();
  if (dom.wordsGoalEl) dom.wordsGoalEl.textContent = state.wordsGoal.toString();

  const elapsedMinutes = (Date.now() - state.startTime) / 60000;
  const ppm = elapsedMinutes > 0 ? Math.round(state.totalKeystrokes / elapsedMinutes) : 0;
  if (dom.ppmEl) dom.ppmEl.textContent = ppm.toString();

  const accuracy =
    state.totalKeystrokes > 0
      ? Math.round((state.correctKeystrokes / state.totalKeystrokes) * 100)
      : 100;
  if (dom.accuracyEl) dom.accuracyEl.textContent = accuracy.toString();

  updateHudVisibility();
}

function updateOptionButtons() {
  if (dom.soundToggleBtn) {
    dom.soundToggleBtn.textContent = state.soundEnabled ? "ON" : "OFF";
    dom.soundToggleBtn.classList.toggle("off", !state.soundEnabled);
  }
  if (dom.voiceToggleBtn) {
    const enabled = isVoiceEnabled();
    dom.voiceToggleBtn.textContent = enabled ? "ON" : "OFF";
    dom.voiceToggleBtn.classList.toggle("off", !enabled);
  }
}

function populateLevelSelects() {
  [dom.startDifficultySelect, dom.difficultySelect].forEach((selectEl) => {
    if (!selectEl) return;
    selectEl.innerHTML = "";
    LEVEL_SEQUENCE.forEach((lvlKey) => {
      const lvl = KIDS_LEVELS[lvlKey];
      const opt = document.createElement("option");
      opt.value = lvlKey;
      opt.textContent = lvl.name || `${lvl.levelNumber} - ${lvl.icon} ${lvl.title}`;
      selectEl.appendChild(opt);
    });
    selectEl.value = state.difficulty;
  });
}

function updateDifficultyDescriptions() {
  if (dom.difficultyDescription && dom.difficultySelect) {
    dom.difficultyDescription.textContent = KIDS_LEVELS[dom.difficultySelect.value]?.description || "";
  }
  if (dom.startDifficultyDescription && dom.startDifficultySelect) {
    dom.startDifficultyDescription.textContent = KIDS_LEVELS[dom.startDifficultySelect.value]?.description || "";
  }
}

function syncMapActionButtons() {
  const selectedLvl = KIDS_LEVELS[state.difficulty]?.levelNumber || state.level || 1;
  if (dom.resumeGameBtn) {
    dom.resumeGameBtn.classList.toggle("hidden", !state.gameStarted);
  }
  if (dom.startGameBtn) {
    dom.startGameBtn.textContent = state.gameStarted
      ? `¡Jugar Nivel ${selectedLvl}! 🎮`
      : "¡Empezar Aventura! 🎮";
  }
}

function resumeCurrentGame() {
  if (!state.gameStarted) return;
  playSound(sounds.click);

  state.difficulty = state.activePlayingDifficulty || state.difficulty;
  state.level = KIDS_LEVELS[state.difficulty]?.levelNumber || state.level;
  if (dom.startDifficultySelect) dom.startDifficultySelect.value = state.difficulty;
  if (dom.difficultySelect) dom.difficultySelect.value = state.difficulty;

  updateDifficultyDescriptions();
  updateKeyboardVisibility(state.difficulty, state.keyboardType);
  updateStats();
  updateLessonInfo(state.difficulty, false);
  updateFingerGuide(state.currentWord[state.currentIndex], state.pendingAccent);
  restoreHighlight();

  dom.startScreen?.classList.add("hidden");
  state.isPaused = false;
  resetIdleTimer(true);
}

function refreshMap() {
  syncMapActionButtons();
  renderLevelsMap({
    levelsMapGrid: dom.levelsMapGrid,
    totalStarsCount: dom.totalStarsCount,
    currentDifficulty: state.difficulty,
    onSelectLevel: (lvlKey, lvlNum, lesson) => {
      playSound(sounds.click);
      state.difficulty = lvlKey;
      state.level = lvlNum;
      if (dom.startDifficultySelect) dom.startDifficultySelect.value = lvlKey;
      if (dom.difficultySelect) dom.difficultySelect.value = lvlKey;

      syncMapActionButtons();
      updateKeyboardVisibility(state.difficulty, state.keyboardType);
      updateStats();
      updateDifficultyDescriptions();
      updateLessonInfo(state.difficulty, false);
      if (lesson) {
        setMascotMood("reading", lesson.speech, false);
      }
    },
    onActivateLevel: () => {
      startGame();
    },
    onLockedClick: (lvlNum) => {
      playSound(sounds.error);
      setMascotMood(
        "thinking",
        `🔒 ¡Nivel ${lvlNum} con candado! Supera el Nivel ${lvlNum - 1} con al menos 85% de acierto para abrir este desafío.`,
        true
      );
    }
  });
}

function pickRandomWord() {
  const words = getCurrentWordList(state.difficulty);
  if (words.length <= 1) return words[0] || "";

  let candidatePool = words;

  // Fase pedagógica Nivel 1: palabras 1..4 sin espacio, palabras 5..8 con espacio
  if (state.difficulty === "1-indices") {
    const filtered = state.wordsCompleted < 4
      ? words.filter((w) => !w.includes(" "))
      : words.filter((w) => w.includes(" "));
    if (filtered.length > 0) candidatePool = filtered;
  }

  if (state.activeReinforcedChar && state.reinforceRemaining > 0) {
    const reinforcingWords = candidatePool.filter(
      (w) => w.toLowerCase().includes(state.activeReinforcedChar) && w !== state.lastWord
    );
    if (reinforcingWords.length > 0) {
      return reinforcingWords[Math.floor(Math.random() * reinforcingWords.length)];
    }
  }

  let selected = candidatePool[Math.floor(Math.random() * candidatePool.length)];
  let attempts = 0;
  while (selected === state.lastWord && candidatePool.length > 1 && attempts < 10) {
    selected = candidatePool[Math.floor(Math.random() * candidatePool.length)];
    attempts++;
  }
  return selected;
}

function scrollTargetIntoView() {
  const currentTargetChar = document.getElementById("current-target-char");
  if (currentTargetChar && dom.targetWordEl) {
    const charTop = currentTargetChar.offsetTop;
    const containerHeight = dom.targetWordEl.clientHeight;
    const targetScroll = charTop - containerHeight / 2 + currentTargetChar.clientHeight / 2;
    dom.targetWordEl.scrollTo({ top: Math.max(0, targetScroll), behavior: "smooth" });
  }
}

function updateWordDisplay() {
  const correctPart = state.currentWord.slice(0, state.currentIndex);
  const nextChar = state.currentWord[state.currentIndex] || "";
  const remaining = state.currentWord.slice(state.currentIndex + 1);

  if (dom.wordVisualBadge && dom.wordVisualIcon && dom.wordVisualLabel) {
    const visualInfo = getWordVisualInfo(state.currentWord);
    dom.wordVisualIcon.textContent = visualInfo.icon || "🎯";
    dom.wordVisualLabel.textContent = visualInfo.label || "¡Tú puedes!";
    dom.wordVisualBadge.classList.remove("hidden");
  }

  const len = state.currentWord.length;
  const lvlNum = KIDS_LEVELS[state.difficulty]?.levelNumber || state.level;
  if (dom.playArea) {
    dom.playArea.classList.toggle("play-area--compact", lvlNum <= 4 && len <= 28);
  }

  let lengthClass = "text--story";
  if (len <= 10) lengthClass = "text--short";
  else if (len <= 28) lengthClass = "text--medium";
  else if (len <= 65) lengthClass = "text--long";
  else if (len <= 130) lengthClass = "text--paragraph";

  dom.targetWordEl.className = `target-word unified-text ${lengthClass}`;
  dom.targetWordEl.innerHTML =
    `<span class="typed-correct">${escapeHtml(correctPart)}</span>` +
    `<span id="current-target-char" class="typed-next">${escapeHtml(nextChar)}</span>` +
    `<span>${escapeHtml(remaining)}</span>`;

  scrollTargetIntoView();
  updateFingerGuide(nextChar, state.pendingAccent);
}

function setNewWord() {
  state.currentWord = pickRandomWord();
  state.lastWord = state.currentWord;
  state.currentIndex = 0;
  updateWordDisplay();
  restoreHighlight();
  resetIdleTimer(state.gameStarted && !state.isPaused);
}

function buildFriendlyErrorMsg(expected, typedChar) {
  const isExpectedUpper = expected === expected.toUpperCase() && expected !== expected.toLowerCase();
  const isExpectedLower = expected === expected.toLowerCase() && expected !== expected.toUpperCase();

  if (isExpectedUpper && typedChar.toLowerCase() === expected.toLowerCase()) {
    return "¡Casi! Esa letra va en grande con la tecla Mayús";
  }
  if (hasAccent(expected) && typedChar.toLowerCase() === getCharWithoutAccent(expected).toLowerCase()) {
    return "¡Casi! Pulsa primero la tecla de la tilde (´) y luego la vocal";
  }
  if (isExpectedLower && typedChar === expected.toUpperCase()) {
    return "¡Ups! Tienes el Bloq Mayús activo y esa letra va en minúscula";
  }
  return pickRandomPhrase(ROBY_PHRASES.comfortErrors);
}

function showLevelComplete() {
  state.isPaused = true;
  clearIdleTimer();

  const accuracy =
    state.totalKeystrokes > 0
      ? Math.round((state.correctKeystrokes / state.totalKeystrokes) * 100)
      : 100;

  const currentLevelConfig = KIDS_LEVELS[state.difficulty];
  const minRequiredAccuracy = currentLevelConfig?.minAccuracy || (state.level <= 2 ? 85 : 90);
  const passed = accuracy >= minRequiredAccuracy;

  let stars = 1;
  let speech = "";
  if (passed) {
    if (accuracy >= 96) {
      stars = 3;
      speech = "¡Perfección absoluta! ¡Tus deditos parecen mágicos!";
    } else {
      stars = 2;
      speech = "¡Sensacional! ¡Has superado el desafío con una gran precisión!";
    }
  } else {
    speech = `¡Muy buen intento! Has alcanzado un ${accuracy}% de aciertos. Necesitamos un ${minRequiredAccuracy}% para abrir la siguiente puerta mágica. ¡Vamos a entrenar otra vez juntos!`;
  }

  if (dom.starsRatingEl) dom.starsRatingEl.textContent = "⭐".repeat(stars);

  const currentLvlIndex = LEVEL_SEQUENCE.indexOf(state.difficulty);
  const currentLvlNum = currentLvlIndex !== -1 ? currentLvlIndex + 1 : 1;

  let beltInfo = { updated: false, beltUpgraded: false, newBelt: "blanco" };
  if (passed) {
    beltInfo = saveLevelCompletion(currentLvlNum, stars);
    if (beltInfo.updated) {
      updateRobyBeltUI({ mascotBeltTag: dom.mascotBeltTag, startRobyRank: dom.startRobyRank });
      refreshMap();
      updateLevelSelectLabels([dom.startDifficultySelect, dom.difficultySelect]);
    }
    if (beltInfo.beltUpgraded && ROBY_BELTS[beltInfo.newBelt]) {
      const beltData = ROBY_BELTS[beltInfo.newBelt];
      speech = `${beltData.cheer} ¡Roby ha conseguido el ${beltData.name}!`;
    }
  }

  const elapsedMinutes = (Date.now() - state.startTime) / 60000;
  const ppm = elapsedMinutes > 0 ? Math.round(state.totalKeystrokes / elapsedMinutes) : 0;
  if (dom.levelCompleteCountEl) dom.levelCompleteCountEl.textContent = state.wordsCompleted.toString();

  if (passed) {
    dom.levelCompleteTitleEl.textContent = "¡Misión Cumplida! 🎉";
    dom.levelCompleteMessageEl.innerHTML =
      `Has completado el micro-desafío con <strong>${accuracy}% de precisión</strong> (Mínimo: ${minRequiredAccuracy}%). ¡Puerta desbloqueada!`;
    if (dom.levelCompleteAvatar) dom.levelCompleteAvatar.src = "assets/robot_victory.webp";
    dom.trophyBadge?.classList.remove("hidden");
    dom.nextLevelBtn?.classList.remove("hidden");
    dom.retryLevelBtn?.classList.add("hidden");
    setMascotMood("victory", speech, true);
    playSound(sounds.levelUp);
    launchConfetti(3500);
  } else {
    dom.levelCompleteTitleEl.textContent = "¡Casi lo tienes, Campeón! 🌟";
    dom.levelCompleteMessageEl.innerHTML =
      `Has logrado un <strong>${accuracy}% de aciertos</strong>. Para avanzar a la siguiente lección necesitamos un <strong>${minRequiredAccuracy}%</strong>. ¡Practiquemos de nuevo!`;
    if (dom.levelCompleteAvatar) dom.levelCompleteAvatar.src = "assets/robot_happy.webp";
    dom.trophyBadge?.classList.add("hidden");
    dom.nextLevelBtn?.classList.add("hidden");
    dom.retryLevelBtn?.classList.remove("hidden");
    setMascotMood("happy", speech, true);
    playSound(sounds.good);
  }

  if (dom.levelCompleteStatsSummary) {
    dom.levelCompleteStatsSummary.innerHTML =
      `<div class="summary-badge"><span class="badge-icon">⚡</span> <strong>${ppm} PPM</strong> (Pulsaciones/min)</div>` +
      `<div class="summary-badge"><span class="badge-icon">✨</span> <strong>${accuracy}% Acierto</strong></div>` +
      `<div class="summary-badge"><span class="badge-icon">🛡️</span> <strong>${state.errors} Errores</strong></div>`;
  }

  if (dom.levelCompleteMascotSpeech) {
    dom.levelCompleteMascotSpeech.textContent = `Roby: "${speech}"`;
  }
  dom.levelCompleteEl?.classList.remove("hidden");
}

function handleKeydown(event) {
  if (state.isPaused || !state.gameStarted) return;
  resetIdleTimer(true);

  const key = event.key;

  if (key === "Dead") {
    state.pendingAccent = event.shiftKey ? "diaeresis" : "accent";
    const expected = state.currentWord[state.currentIndex];
    if (hasAccent(expected)) {
      flashKey("´", "key--hit", restoreHighlight);
    }
    if (hasDiaeresis(expected) && expected === expected.toUpperCase()) {
      flashKey("´", "key--hit", restoreHighlight);
      document.querySelector(".key-shift")?.classList.add("key--target");
    }
    updateFingerGuide(expected, state.pendingAccent);
    restoreHighlight();
    return;
  }

  if (key !== "Enter" && key.length !== 1) return;

  let typedChar = key === "Enter" ? "\n" : key;
  if (state.pendingAccent) {
    typedChar = state.pendingAccent === "diaeresis" ? getDiaeresisChar(key) : getAccentedChar(key);
    state.pendingAccent = null;
  } else if (event.shiftKey && /^[0-9]$/.test(key)) {
    typedChar = getShiftNumberChar(key);
  }

  const expected = state.currentWord[state.currentIndex];
  if (!expected) return;

  if (typedChar === expected) {
    state.lastWrongKey = null;
    state.lastWrongTimestamp = 0;
    state.totalKeystrokes++;
    state.correctKeystrokes++;
    state.currentIndex++;
    state.currentCombo++;

    flashKey(typedChar, "key--hit", restoreHighlight);
    playSound(sounds.keyHit);

    if (state.currentCombo >= 4) {
      dom.comboCounter?.classList.remove("hidden");
      if (dom.comboNumber) dom.comboNumber.textContent = state.currentCombo.toString();

      const comboPhrases = ROBY_PHRASES.combos[state.currentCombo];
      if (comboPhrases) {
        const mood = state.currentCombo >= 10 ? "victory" : "happy";
        setMascotMood(mood, pickRandomPhrase(comboPhrases), state.currentCombo === 10 || state.currentCombo === 15);
      }
    }

    if (state.activeReinforcedChar && typedChar.toLowerCase() === state.activeReinforcedChar) {
      state.reinforceRemaining = Math.max(0, state.reinforceRemaining - 1);
      if (state.reinforceRemaining <= 0) state.activeReinforcedChar = null;
    }

    if (state.currentIndex >= state.currentWord.length) {
      state.wordsCompleted++;
      playSound(sounds.good);

      if (state.wordsCompleted === Math.floor(state.wordsGoal / 2) && state.wordsGoal >= 4) {
        setMascotMood("victory", pickRandomPhrase(ROBY_PHRASES.halfway), false);
      } else {
        setMascotMood("happy", pickRandomPhrase(ROBY_PHRASES.wordsCompleted), false);
      }

      if (state.wordsCompleted >= state.wordsGoal) {
        showLevelComplete();
      } else {
        setTimeout(() => setNewWord(), 450);
      }
    } else {
      updateWordDisplay();
    }
  } else {
    // Filtro benevolente < 400ms para evitar doble penalización por titubeo motor
    const now = Date.now();
    const isDuplicateHesitation = key === state.lastWrongKey && now - state.lastWrongTimestamp < 400;

    if (!isDuplicateHesitation) {
      state.totalKeystrokes++;
      state.errors++;
      state.lastWrongKey = key;
      state.lastWrongTimestamp = now;

      const expectedLower = expected.toLowerCase();
      if (expectedLower && expectedLower !== " ") {
        state.problemKeyTracker[expectedLower] = (state.problemKeyTracker[expectedLower] || 0) + 1;
        if (state.problemKeyTracker[expectedLower] >= 2 && !state.activeReinforcedChar) {
          state.activeReinforcedChar = expectedLower;
          state.reinforceRemaining = 3;
          state.problemKeyTracker[expectedLower] = 0;
        }
      }

      setMascotMood("error", buildFriendlyErrorMsg(expected, typedChar), false);
      playSound(sounds.error);
    }

    state.currentCombo = 0;
    state.pendingAccent = null;
    dom.comboCounter?.classList.add("hidden");

    if (/^[a-zñçáéíóúÁÉÍÓÚ!"·$%&/()\=;:.,¿?@#~€|\\{}[\]]$/i.test(key) || key === " " || key === "Enter") {
      flashKey(key, "key--wrong-soft", restoreHighlight);
    }

    updateFingerGuide(expected, state.pendingAccent);
    restoreHighlight();

    setTimeout(() => {
      if (getMascotMood() === "error") {
        setMascotMood("happy", "¡Vamos a por la siguiente letra!");
      }
    }, 1400);
  }

  updateStats();
}

function applyTextScale(scale) {
  state.currentTextScale = scale;
  localStorage.setItem("mecano_text_scale", scale);
  document.documentElement.setAttribute("data-text-scale", scale);

  if (dom.zoomToggleBtn) {
    if (scale === "extra") {
      dom.zoomToggleBtn.textContent = "🔍 A++";
      dom.zoomToggleBtn.title = "Tamaño de texto: Extra Grande (pulsa para volver a Normal)";
    } else if (scale === "grande") {
      dom.zoomToggleBtn.textContent = "🔍 A+";
      dom.zoomToggleBtn.title = "Tamaño de texto: Grande (pulsa para Extra Grande)";
    } else {
      dom.zoomToggleBtn.textContent = "🔍 Aa";
      dom.zoomToggleBtn.title = "Tamaño de texto: Normal (pulsa para Grande)";
    }
  }
  if (dom.accessibilityTextSize) dom.accessibilityTextSize.value = scale;
}

function cycleTextScale() {
  if (state.currentTextScale === "normal") applyTextScale("grande");
  else if (state.currentTextScale === "grande") applyTextScale("extra");
  else applyTextScale("normal");
}

function retryCurrentLevel() {
  playSound(sounds.click);
  dom.levelCompleteEl?.classList.add("hidden");
  resetRoundMetrics();
  startPPMTimer();
  updateStats();
  setNewWord();
  updateLessonInfo(state.difficulty, true);
  state.isPaused = false;
}

function hideLevelCompleteAndNext() {
  playSound(sounds.click);
  dom.levelCompleteEl?.classList.add("hidden");

  const currentIndex = LEVEL_SEQUENCE.indexOf(state.difficulty);
  if (currentIndex !== -1 && currentIndex + 1 < LEVEL_SEQUENCE.length) {
    state.difficulty = LEVEL_SEQUENCE[currentIndex + 1];
    state.level = KIDS_LEVELS[state.difficulty]?.levelNumber || currentIndex + 2;
  } else {
    state.level = KIDS_LEVELS[state.difficulty]?.levelNumber || state.level;
  }
  state.activePlayingDifficulty = state.difficulty;

  if (dom.difficultySelect) dom.difficultySelect.value = state.difficulty;
  if (dom.startDifficultySelect) dom.startDifficultySelect.value = state.difficulty;

  resetRoundMetrics();
  startPPMTimer();
  updateKeyboardVisibility(state.difficulty, state.keyboardType);
  updateStats();
  updateDifficultyDescriptions();
  refreshMap();
  updateLessonInfo(state.difficulty, true);
  setNewWord();
  state.isPaused = false;
}

function applyDifficulty() {
  state.difficulty = dom.difficultySelect.value;
  state.activePlayingDifficulty = state.difficulty;
  if (dom.startDifficultySelect) dom.startDifficultySelect.value = state.difficulty;
  state.level = KIDS_LEVELS[state.difficulty]?.levelNumber || 1;

  resetWordAndKeyTrackers();
  if (state.gameStarted) {
    resetRoundMetrics();
    state.isPaused = false;
    startPPMTimer();
  }

  state.wordsGoal = getWordsGoalForLevel(state.difficulty);
  updateKeyboardVisibility(state.difficulty, state.keyboardType);
  updateStats();
  updateDifficultyDescriptions();
  refreshMap();
  updateLessonInfo(state.difficulty, false);

  if (state.gameStarted) {
    setNewWord();
    playSound(sounds.click);
    dom.settingsPanel?.classList.add("hidden");
  }
}

function startGame() {
  playSound(sounds.click);

  state.difficulty = dom.startDifficultySelect.value;
  state.activePlayingDifficulty = state.difficulty;
  state.keyboardType = dom.startKeyboardSelect.value;
  if (dom.difficultySelect) dom.difficultySelect.value = state.difficulty;
  if (dom.keyboardSelect) dom.keyboardSelect.value = state.keyboardType;

  state.level = KIDS_LEVELS[state.difficulty]?.levelNumber || 1;
  resetRoundMetrics();
  state.gameStarted = true;
  state.isPaused = false;

  updateDifficultyDescriptions();
  updateKeyboardVisibility(state.difficulty, state.keyboardType);
  dom.startScreen?.classList.add("hidden");
  updateLessonInfo(state.difficulty, true);
  setNewWord();
  startPPMTimer();
  updateStats();
}

function resetAllProgress() {
  const confirmed = confirm(
    "¿Seguro que quieres reiniciar todo tu progreso y empezar desde el principio? Roby volverá al Cinturón Blanco."
  );
  if (!confirmed) return;

  resetStoredProgress();
  state.difficulty = "1-indices";
  state.activePlayingDifficulty = "1-indices";
  state.level = 1;
  if (dom.startDifficultySelect) dom.startDifficultySelect.value = "1-indices";
  if (dom.difficultySelect) dom.difficultySelect.value = "1-indices";

  refreshMap();
  updateRobyBeltUI({ mascotBeltTag: dom.mascotBeltTag, startRobyRank: dom.startRobyRank });
  updateLevelSelectLabels([dom.startDifficultySelect, dom.difficultySelect]);
  updateKeyboardVisibility(state.difficulty, state.keyboardType);
  updateStats();
  updateDifficultyDescriptions();
  updateLessonInfo(state.difficulty, false);

  setMascotMood("happy", "¡Progreso reiniciado! ¡Vamos a divertirnos y aprender desde el principio!", true);
  playSound(sounds.click);
}

function bindEvents() {
  window.addEventListener("keydown", handleKeydown);
  dom.nextLevelBtn?.addEventListener("click", hideLevelCompleteAndNext);
  dom.retryLevelBtn?.addEventListener("click", retryCurrentLevel);

  dom.mapBtn?.addEventListener("click", () => {
    playSound(sounds.click);
    state.isPaused = true;
    clearIdleTimer();
    if (state.gameStarted) {
      state.activePlayingDifficulty = state.difficulty;
    }
    dom.startScreen?.classList.remove("hidden");
    refreshMap();
    updateRobyBeltUI({ mascotBeltTag: dom.mascotBeltTag, startRobyRank: dom.startRobyRank });
    setMascotMood("happy", "¡Aquí tienes el mapa de aventuras! Elige un mundo para explorar.", true);
  });

  dom.resumeGameBtn?.addEventListener("click", resumeCurrentGame);

  dom.startScreen?.addEventListener("click", (e) => {
    if (e.target === dom.startScreen && state.gameStarted) {
      resumeCurrentGame();
    }
  });

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && state.gameStarted && !dom.startScreen?.classList.contains("hidden")) {
      resumeCurrentGame();
    }
  });

  dom.resetProgressBtn?.addEventListener("click", resetAllProgress);

  dom.settingsBtn?.addEventListener("click", () => {
    playSound(sounds.click);
    dom.settingsPanel?.classList.remove("hidden");
  });
  dom.closeSettingsBtn?.addEventListener("click", () => {
    playSound(sounds.click);
    dom.settingsPanel?.classList.add("hidden");
  });

  dom.zoomToggleBtn?.addEventListener("click", () => {
    playSound(sounds.click);
    cycleTextScale();
  });

  dom.accessibilityTextSize?.addEventListener("change", (e) => {
    playSound(sounds.click);
    applyTextScale(e.target.value);
  });

  dom.testVoiceBtn?.addEventListener("click", () => {
    playSound(sounds.click);
    speakText("¡Hola! Soy Roby. ¿Te gusta cómo suena mi voz para aprender a escribir?");
  });

  dom.soundToggleBtn?.addEventListener("click", () => {
    state.soundEnabled = !state.soundEnabled;
    updateOptionButtons();
    if (state.soundEnabled) playSound(sounds.click);
  });

  dom.voiceToggleBtn?.addEventListener("click", () => {
    const nextEnabled = !isVoiceEnabled();
    setVoiceEnabled(nextEnabled);
    updateOptionButtons();
    playSound(sounds.click);
    if (nextEnabled) speakText("¡Voz de Roby activada!");
  });

  dom.mascotSpeakBtn?.addEventListener("click", () => {
    playSound(sounds.click);
    speakText(getCurrentSpeechMessage() || "¡Hola! Soy Roby.");
  });

  dom.mascotAvatar?.addEventListener("click", () => {
    playSound(sounds.click);
    handleMascotClick();
  });

  dom.tipToggleBtn?.addEventListener("click", () => {
    if (!dom.mascotTipBar) return;
    playSound(sounds.click);
    const isCollapsed = dom.mascotTipBar.classList.toggle("is-collapsed");
    dom.tipToggleBtn.setAttribute("aria-expanded", String(!isCollapsed));
  });

  dom.mascotTipBar?.addEventListener("click", () => {
    playSound(sounds.click);
    cycleRobyTip(true);
  });

  dom.tipNextBtn?.addEventListener("click", (e) => {
    e.stopPropagation();
    playSound(sounds.click);
    if (dom.mascotTipBar?.classList.contains("is-collapsed")) {
      dom.mascotTipBar.classList.remove("is-collapsed");
      dom.tipToggleBtn?.setAttribute("aria-expanded", "true");
    }
    cycleRobyTip(true);
  });

  dom.difficultySelect?.addEventListener("change", applyDifficulty);
  // Asegura cerrar el Mapa con Escape o volver con Seguir jugando si está pausado
  dom.startDifficultySelect?.addEventListener("change", () => {
    state.difficulty = dom.startDifficultySelect.value;
    if (dom.difficultySelect) dom.difficultySelect.value = state.difficulty;
    state.level = KIDS_LEVELS[state.difficulty]?.levelNumber || 1;
    updateDifficultyDescriptions();
    updateKeyboardVisibility(state.difficulty, state.keyboardType);
    updateStats();
    refreshMap();
  });

  dom.keyboardSelect?.addEventListener("change", () => {
    state.keyboardType = dom.keyboardSelect.value;
    if (dom.startKeyboardSelect) dom.startKeyboardSelect.value = state.keyboardType;
    updateKeyboardVisibility(state.difficulty, state.keyboardType);
  });

  dom.startKeyboardSelect?.addEventListener("change", () => {
    state.keyboardType = dom.startKeyboardSelect.value;
    if (dom.keyboardSelect) dom.keyboardSelect.value = state.keyboardType;
    updateKeyboardVisibility(state.difficulty, state.keyboardType);
  });

  dom.startGameBtn?.addEventListener("click", startGame);
}

function init() {
  initMascot({
    mascotAvatar: dom.mascotAvatar,
    mascotSpeechText: dom.mascotSpeechText,
    mascotLessonTip: dom.mascotLessonTip,
    mascotBadge: dom.mascotBadge,
    mascotBubble: dom.mascotBubble,
    levelTitleDisplay: dom.levelTitleDisplay
  });

  initKeyboard({
    handCardLeft: dom.handCardLeft,
    handCardRight: dom.handCardRight,
    hintHandName: dom.hintHandName,
    hintDivider: dom.hintDivider,
    hintFingerBadge: dom.hintFingerBadge
  });

  initSpeech({
    voiceSelect: dom.voiceSelect,
    mascotAvatar: dom.mascotAvatar,
    voiceWaveIndicator: dom.voiceWaveIndicator,
    getMascotMood
  });

  applyTextScale(state.currentTextScale);
  populateLevelSelects();
  if (dom.startKeyboardSelect) dom.startKeyboardSelect.value = state.keyboardType;
  if (dom.keyboardSelect) dom.keyboardSelect.value = state.keyboardType;

  updateOptionButtons();
  updateKeyboardVisibility(state.difficulty, state.keyboardType);
  updateStats();
  updateDifficultyDescriptions();
  updateLevelSelectLabels([dom.startDifficultySelect, dom.difficultySelect]);
  updateRobyBeltUI({ mascotBeltTag: dom.mascotBeltTag, startRobyRank: dom.startRobyRank });
  refreshMap();
  updateLessonInfo(state.difficulty, false);
  setNewWord();

  initVirtualKeyboardClicks({
    onInput: handleKeydown,
    onModifierClick: () => playSound(sounds.click)
  });

  bindEvents();

  setTimeout(() => {
    speakText("¡Hola, supermecanógrafo! Soy Roby. Elige tu nivel y prepárate para divertirte jugando.");
  }, 600);
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}
