// =============================================================================
// MECANO AVENTURA KIDS - ORQUESTADOR PRINCIPAL (ES MODULE)
// Conecta currículo, perfiles, biomas, mochila, analítica, textos propios y arcade
// =============================================================================

import {
  ROBY_BELTS,
  WORLDS,
  STAGES,
  STAGE_SEQUENCE,
  ROBY_SHIP_PARTS,
  formatStageTextForPlayer,
  getWordVisualInfo,
  getWordsGoalForLevel,
  getCurrentWordList
} from "./levels.js";
import {
  getProgress,
  getTotalStars,
  updateRobyBeltUI,
  renderLevelsMap,
  populateLevelSelects,
  updateLevelSelectLabels,
  saveLevelCompletion,
  resetStoredProgress,
  formatKeyPillLabel,
  recordProblemKeyError,
  decrementProblemKey,
  getPendingProblemKeys,
  syncProgressRewards,
  setEquippedReward,
  getProfilesSummary,
  getActiveProfile,
  createProfile,
  switchProfile,
  updateProfileDetails,
  deleteProfile,
  getPlayerName,
  setPlayerName,
  recordKeystrokeTiming,
  recordSessionSummary,
  getKeyStats,
  getSessionHistory,
  recordArcadeScore
} from "./progress.js";
import {
  WORLD_MEDALS,
  ROBY_REWARDS,
  KEYBOARD_THEMES,
  SOUND_PACK_REWARDS,
  ARCADE_BADGES,
  getShipPartsProgress,
  getWorldCompletionShowcase,
  applyEquippedVisualsToRoby,
  applyKeyboardTheme
} from "./rewards.js";
import { playSfx } from "./audio_sfx.js";
import {
  splitCustomText,
  ensureSeededCustomPacks,
  upsertCustomPack,
  duplicateCustomPack,
  deleteCustomPack,
  exportPackToJson,
  parseImportedPackJson
} from "./custom_texts.js";
import { renderAnalyticsModal } from "./analytics.js";
import {
  ARCADE_GAMES,
  isArcadeGameUnlocked,
  createArcadeController
} from "./arcade.js";
import {
  initSpeech,
  setVoiceEnabled,
  isVoiceEnabled,
  speakText
} from "./speech.js";
import {
  ROBY_PHRASES,
  pickRandomPhrase,
  initMascot,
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
  getGraveChar,
  getShiftNumberChar,
  hasAccent,
  hasDiaeresis,
  hasGraveAccent,
  getFingerForKey,
  updateKeyboardVisibility,
  updateFingerGuide,
  highlightTargetKey,
  flashKey,
  initVirtualKeyboardClicks
} from "./keyboard.js";
import { launchConfetti } from "./confetti.js";

const WORLD_RUNNER_ICONS = {
  1: "🐾",
  2: "🚲",
  3: "✈️",
  4: "⛵",
  5: "🐎",
  6: "✨",
  7: "🎢",
  8: "🚀"
};

// Estado de la partida
const state = {
  currentWord: "",
  currentIndex: 0,
  lastWord: "",
  wordBag: [],
  wordBagScope: "",
  errors: 0,
  totalKeystrokes: 0,
  correctKeystrokes: 0,
  level: 1,
  worldId: 1,
  stageNumber: 1,
  wordsCompleted: 0,
  wordsGoal: 10,
  startTime: 0,
  ppmStarted: false,
  pausedMsAccumulated: 0,
  pauseStartedAt: null,
  lastKeystrokeTimestamp: 0,
  ppmInterval: null,
  isPaused: true,
  gameStarted: false,
  pendingAccent: null,
  soundEnabled: true,
  difficulty: "1-1",
  activePlayingDifficulty: "1-1",
  selectedMapWorldId: 1,
  keyboardType: "infantil",
  problemKeyTracker: {},
  activeReinforcedChar: null,
  reinforceRemaining: 0,
  lastWrongKey: null,
  lastWrongTimestamp: 0,
  currentCombo: 0,
  currentTextScale: localStorage.getItem("mecano_text_scale") || "normal",
  practiceMode: false,
  practicePool: [],
  practiceTargetKeys: [],
  customMode: false,
  customPack: null,
  customPool: [],
  arcadeMode: false,
  arcadePace: "suave",
  lastArcadeGameId: "balloons",
  lastCompletedKind: "stage",
  editingProfileId: null,
  selectedNewAvatar: "🦊",
  reinforceBannerTimer: null,
  lastUnlockedEquipReward: null
};

// Referencias del DOM agrupadas
const dom = {
  gameContainer: document.querySelector(".game-container"),
  targetWordEl: document.getElementById("target-word"),
  errorsEl: document.getElementById("errors"),
  statPpmBadge: document.getElementById("stat-ppm-badge"),
  ppmEl: document.getElementById("ppm"),
  worldNumEl: document.getElementById("world-num"),
  stageNumEl: document.getElementById("stage-num"),
  stageNewKeysBadge: document.getElementById("stage-new-keys-badge"),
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
  wordPanel: document.getElementById("word-panel"),
  roundProgressWrap: document.getElementById("round-progress-wrap"),
  roundProgressBar: document.getElementById("round-progress-bar"),
  roundProgressFill: document.getElementById("round-progress-fill"),
  roundProgressNodes: document.getElementById("round-progress-nodes"),
  roundProgressRunner: document.getElementById("round-progress-runner"),
  roundProgressCaption: document.getElementById("round-progress-caption"),
  reinforcePill: document.getElementById("reinforce-pill"),
  wordVisualBadge: document.getElementById("word-visual-badge"),
  wordVisualIcon: document.getElementById("word-visual-icon"),
  wordVisualLabel: document.getElementById("word-visual-label"),
  arcadeStage: document.getElementById("arcade-stage"),

  mascotAvatarWrapper: document.getElementById("mascot-avatar-wrapper"),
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
  worldRewardUnlock: document.getElementById("world-reward-unlock"),
  worldRewardUnlockContent: document.getElementById("world-reward-unlock-content"),
  equipWorldRewardBtn: document.getElementById("equip-world-reward-btn"),
  levelCompleteMascotSpeech: document.getElementById("level-complete-mascot-speech"),
  levelCompleteAvatar: document.getElementById("level-complete-avatar"),
  trophyBadge: document.getElementById("trophy-badge"),
  starsRatingEl: document.getElementById("stars-rating"),
  postPracticeBtn: document.getElementById("post-practice-btn"),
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
  startMascotPortrait: document.getElementById("start-mascot-portrait"),
  startRobyRank: document.getElementById("start-roby-rank"),
  startGreetingName: document.getElementById("start-greeting-name"),
  profileSwitcherBtn: document.getElementById("profile-switcher-btn"),
  activeProfileAvatar: document.getElementById("active-profile-avatar"),
  activeProfileName: document.getElementById("active-profile-name"),
  playerNameInput: document.getElementById("player-name-input"),
  magicPracticeBtn: document.getElementById("magic-practice-btn"),
  magicKeysCount: document.getElementById("magic-keys-count"),
  openAnalyticsBtn: document.getElementById("open-analytics-btn"),
  openCustomTextsBtn: document.getElementById("open-custom-texts-btn"),
  openArcadeBtn: document.getElementById("open-arcade-btn"),
  openBackpackBtn: document.getElementById("open-backpack-btn"),
  levelsMapGrid: document.getElementById("levels-map-grid"),
  worldStagesPath: document.getElementById("world-stages-path"),
  selectedWorldHeader: document.getElementById("selected-world-header"),
  totalStarsCount: document.getElementById("total-stars-count"),
  resetProgressBtn: document.getElementById("reset-progress-btn"),
  startDifficultySelect: document.getElementById("start-difficulty-select"),
  startKeyboardSelect: document.getElementById("start-keyboard-select"),
  resumeGameBtn: document.getElementById("resume-game-btn"),
  startGameBtn: document.getElementById("start-game-btn"),
  startDifficultyDescription: document.getElementById("start-difficulty-description"),

  backpackModal: document.getElementById("backpack-modal"),
  closeBackpackBtn: document.getElementById("close-backpack-btn"),
  backpackPreviewWrapper: document.getElementById("backpack-preview-wrapper"),
  backpackEquippedSummary: document.getElementById("backpack-equipped-summary"),
  backpackCountsRow: document.getElementById("backpack-counts-row"),
  shipPartsCount: document.getElementById("ship-parts-count"),
  backpackShipBarFill: document.getElementById("backpack-ship-bar-fill"),
  backpackShipStrip: document.getElementById("backpack-ship-strip"),
  backpackMedalsGrid: document.getElementById("backpack-medals-grid"),
  backpackRewardsGrid: document.getElementById("backpack-rewards-grid"),
  backpackThemesGrid: document.getElementById("backpack-themes-grid"),
  backpackSoundsGrid: document.getElementById("backpack-sounds-grid"),
  backpackArcadeBadgesGrid: document.getElementById("backpack-arcade-badges-grid"),

  profilesModal: document.getElementById("profiles-modal"),
  closeProfilesBtn: document.getElementById("close-profiles-btn"),
  profilesList: document.getElementById("profiles-list"),
  profileCreateForm: document.getElementById("profile-create-form"),
  newProfileAvatarPicker: document.getElementById("new-profile-avatar-picker"),
  newProfileName: document.getElementById("new-profile-name"),
  createProfileBtn: document.getElementById("create-profile-btn"),

  analyticsModal: document.getElementById("analytics-modal"),
  closeAnalyticsBtn: document.getElementById("close-analytics-btn"),
  analyticsSummary: document.getElementById("analytics-summary"),
  analyticsHeatmap: document.getElementById("analytics-heatmap"),
  analyticsFingers: document.getElementById("analytics-fingers"),
  analyticsChart: document.getElementById("analytics-chart"),
  trainWeakestBtn: document.getElementById("train-weakest-btn"),

  customTextsModal: document.getElementById("custom-texts-modal"),
  closeCustomTextsBtn: document.getElementById("close-custom-texts-btn"),
  customTextsList: document.getElementById("custom-texts-list"),
  newCustomPackBtn: document.getElementById("new-custom-pack-btn"),
  importCustomPackBtn: document.getElementById("import-custom-pack-btn"),
  importCustomPackFile: document.getElementById("import-custom-pack-file"),
  customTextForm: document.getElementById("custom-text-form"),
  customPackId: document.getElementById("custom-pack-id"),
  customPackTitle: document.getElementById("custom-pack-title"),
  customPackIcon: document.getElementById("custom-pack-icon"),
  customPackSplit: document.getElementById("custom-pack-split"),
  customPackBody: document.getElementById("custom-pack-body"),
  customPackPreviewCount: document.getElementById("custom-pack-preview-count"),
  playEditorPackBtn: document.getElementById("play-editor-pack-btn"),

  arcadeModal: document.getElementById("arcade-modal"),
  closeArcadeBtn: document.getElementById("close-arcade-btn"),
  arcadePaceSuave: document.getElementById("arcade-pace-suave"),
  arcadePaceTurbo: document.getElementById("arcade-pace-turbo"),
  arcadeGamesGrid: document.getElementById("arcade-games-grid")
};

let arcadeController = null;

function playAppSfx(type, overridePackId = null) {
  const packId = overridePackId || getProgress()?.equipped?.soundPack || "classic";
  playSfx(type, state.soundEnabled, packId);
}

function escapeHtml(text) {
  return String(text ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function restoreHighlight() {
  if (state.arcadeMode && arcadeController?.isActive()) {
    const arcState = arcadeController.getState();
    highlightTargetKey(arcState.expectedChar, null);
    return;
  }
  highlightTargetKey(state.currentWord[state.currentIndex], state.pendingAccent);
}

// =============================================================================
// RELOJ PPM (Inicia en la 1ª tecla real y descuenta tiempo pausado en modales)
// =============================================================================
function beginPpmClockIfNeeded(now = Date.now()) {
  if (!state.ppmStarted) {
    state.ppmStarted = true;
    state.startTime = now;
    state.pausedMsAccumulated = 0;
    state.pauseStartedAt = null;
  }
}

function pausePpmClock() {
  state.lastKeystrokeTimestamp = 0;
  if (state.ppmStarted && state.pauseStartedAt === null) {
    state.pauseStartedAt = Date.now();
  }
}

function resumePpmClock() {
  state.lastKeystrokeTimestamp = 0;
  if (state.ppmStarted && state.pauseStartedAt !== null) {
    state.pausedMsAccumulated += Math.max(0, Date.now() - state.pauseStartedAt);
    state.pauseStartedAt = null;
  }
}

function getActiveElapsedMs() {
  if (!state.ppmStarted || !state.startTime) return 0;
  const ref = state.pauseStartedAt !== null ? state.pauseStartedAt : Date.now();
  return Math.max(0, ref - state.startTime - state.pausedMsAccumulated);
}

function computeCurrentPpm() {
  if (!state.ppmStarted || state.totalKeystrokes === 0) return 0;
  const activeMs = Math.max(500, getActiveElapsedMs());
  const elapsedMinutes = activeMs / 60000;
  return elapsedMinutes > 0 ? Math.round(state.totalKeystrokes / elapsedMinutes) : 0;
}

function startPPMTimer() {
  if (state.ppmInterval) clearInterval(state.ppmInterval);
  state.ppmInterval = setInterval(updateStats, 1000);
}

function resetWordAndKeyTrackers() {
  state.problemKeyTracker = {};
  state.activeReinforcedChar = null;
  state.reinforceRemaining = 0;
  state.lastWrongKey = null;
  state.lastWrongTimestamp = 0;
  if (state.reinforceBannerTimer) {
    clearTimeout(state.reinforceBannerTimer);
    state.reinforceBannerTimer = null;
  }
}

function updateReinforcePill(masteredChar = null) {
  if (!dom.reinforcePill) return;
  if (state.reinforceBannerTimer) {
    clearTimeout(state.reinforceBannerTimer);
    state.reinforceBannerTimer = null;
  }

  if (masteredChar) {
    dom.reinforcePill.textContent = `🌟 ¡Letra ${formatKeyPillLabel(masteredChar)} dominada!`;
    dom.reinforcePill.className = "reinforce-pill is-mastered";
    state.reinforceBannerTimer = setTimeout(() => {
      state.reinforceBannerTimer = null;
      updateReinforcePill();
    }, 2200);
    return;
  }

  if (state.activeReinforcedChar && state.reinforceRemaining > 0) {
    dom.reinforcePill.textContent = `💡 Practicando: ${formatKeyPillLabel(state.activeReinforcedChar)}`;
    dom.reinforcePill.className = "reinforce-pill";
    return;
  }

  if (state.practiceMode && state.practiceTargetKeys.length > 0) {
    const labels = state.practiceTargetKeys.slice(0, 4).map(formatKeyPillLabel).join(" · ");
    dom.reinforcePill.textContent = `🎯 Repaso: ${labels}`;
    dom.reinforcePill.className = "reinforce-pill is-practice";
    return;
  }

  if (state.customMode && state.customPack) {
    dom.reinforcePill.textContent = `${state.customPack.icon} Modo Libre · Sin estrellas`;
    dom.reinforcePill.className = "reinforce-pill is-practice";
    return;
  }

  dom.reinforcePill.textContent = "";
  dom.reinforcePill.className = "reinforce-pill hidden";
}

function triggerWordCompletionFeedback() {
  if (dom.wordPanel) {
    dom.wordPanel.classList.remove("is-word-done");
    void dom.wordPanel.offsetWidth;
    dom.wordPanel.classList.add("is-word-done");
    setTimeout(() => dom.wordPanel?.classList.remove("is-word-done"), 460);
  }
  if (dom.roundProgressBar) {
    dom.roundProgressBar.classList.remove("is-word-pulse");
    void dom.roundProgressBar.offsetWidth;
    dom.roundProgressBar.classList.add("is-word-pulse");
    setTimeout(() => dom.roundProgressBar?.classList.remove("is-word-pulse"), 440);
  }
}

function updateRoundProgressBar() {
  if (!dom.roundProgressBar) return;
  const goal = Math.max(1, Number(state.wordsGoal) || 10);
  const completed = Math.min(goal, Math.max(0, Number(state.wordsCompleted) || 0));
  const pct = Math.min(100, Math.round((completed / goal) * 100));
  const worldId = STAGES[state.difficulty]?.worldId || state.worldId || 1;

  dom.roundProgressBar.setAttribute("aria-valuemax", goal.toString());
  dom.roundProgressBar.setAttribute("aria-valuenow", completed.toString());
  dom.roundProgressBar.classList.toggle("is-practice", Boolean(state.practiceMode || state.customMode));

  if (dom.roundProgressFill) {
    dom.roundProgressFill.style.width = `${pct}%`;
  }
  if (dom.roundProgressRunner) {
    dom.roundProgressRunner.style.left = `${pct}%`;
    dom.roundProgressRunner.textContent = state.customMode
      ? "📝"
      : state.practiceMode
        ? "🎯"
        : (WORLD_RUNNER_ICONS[worldId] || "🚀");
  }
  if (dom.roundProgressCaption) {
    dom.roundProgressCaption.textContent = `${completed} / ${goal}`;
  }
  if (dom.roundProgressNodes) {
    if (Number(dom.roundProgressNodes.dataset.goalCount) !== goal) {
      dom.roundProgressNodes.innerHTML = "";
      dom.roundProgressNodes.dataset.goalCount = goal.toString();
      for (let i = 0; i < goal; i++) {
        const dot = document.createElement("span");
        dot.className = "round-step-dot";
        dom.roundProgressNodes.appendChild(dot);
      }
    }
    const dots = dom.roundProgressNodes.children;
    for (let i = 0; i < dots.length; i++) {
      dots[i].classList.toggle("is-done", i < completed);
      dots[i].classList.toggle("is-current", i === completed && completed < goal);
    }
  }
}

function syncProfilePillUI() {
  const active = getActiveProfile();
  const playerName = active.playerName || "Explorador";
  if (dom.activeProfileAvatar) dom.activeProfileAvatar.textContent = active.avatar || "🤖";
  if (dom.activeProfileName) dom.activeProfileName.textContent = active.name || "Jugador 1";
  if (dom.playerNameInput && document.activeElement !== dom.playerNameInput) {
    dom.playerNameInput.value = playerName;
  }
  if (dom.startGreetingName) {
    dom.startGreetingName.textContent = playerName;
  }
}

function syncRobyVisualsAndTriggers() {
  const { progress } = syncProgressRewards();
  applyEquippedVisualsToRoby({
    avatarWrappers: [dom.mascotAvatarWrapper, dom.startMascotPortrait, dom.backpackPreviewWrapper],
    equipped: progress.equipped
  });
  applyKeyboardTheme(progress.equipped?.keyboardTheme || "classic");

  const pending = getPendingProblemKeys(4);
  if (dom.magicPracticeBtn) {
    dom.magicPracticeBtn.classList.toggle("hidden", pending.length === 0);
  }
  if (dom.magicKeysCount) {
    dom.magicKeysCount.textContent = pending.length.toString();
  }

  if (dom.openBackpackBtn) {
    const medalCount = WORLD_MEDALS.filter((m) => progress.unlockedRewards.includes(m.id)).length;
    dom.openBackpackBtn.textContent = medalCount > 0 ? `🎒 Mochila (${medalCount}/8)` : "🎒 Mochila";
  }
}

function getUnlockedMaxStageId() {
  const progress = getProgress();
  const idx = Math.max(0, Math.min(STAGE_SEQUENCE.length - 1, Number(progress.unlockedStageIndex) || 0));
  return STAGE_SEQUENCE[idx] || "1-1";
}

function setWorldBiome(worldId) {
  if (dom.gameContainer) {
    dom.gameContainer.setAttribute("data-world", String(worldId || 1));
  }
}

function syncStageMetadata(stageId) {
  const st = STAGES[stageId] || STAGES["1-1"];
  state.difficulty = st.id;
  state.worldId = st.worldId;
  state.stageNumber = st.stageNumber;
  state.level = st.worldId;
  state.selectedMapWorldId = st.worldId;
  setWorldBiome(st.worldId);
  return st;
}

function updateStageLessonInfo(stageId, speakLesson = false) {
  const st = STAGES[stageId] || STAGES["1-1"];
  const formattedSpeech = formatStageTextForPlayer(st.speech, getPlayerName(), null);
  updateLessonInfo(stageId, speakLesson, formattedSpeech);
}

function getActiveCustomScopeText() {
  if (state.customMode && state.customPool.length > 0) {
    return state.customPool.join("\n");
  }
  return "";
}

function syncKeyboardForCurrentMode() {
  if (state.arcadeMode) {
    updateKeyboardVisibility(getUnlockedMaxStageId(), state.keyboardType);
    return;
  }
  if (state.practiceMode) {
    updateKeyboardVisibility(getUnlockedMaxStageId(), state.keyboardType);
    return;
  }
  if (state.customMode) {
    updateKeyboardVisibility(state.difficulty, state.keyboardType, getActiveCustomScopeText());
    return;
  }
  updateKeyboardVisibility(state.difficulty, state.keyboardType);
}

function resetRoundMetrics() {
  state.wordsCompleted = 0;
  state.errors = 0;
  state.totalKeystrokes = 0;
  state.correctKeystrokes = 0;
  state.currentCombo = 0;
  state.pendingAccent = null;
  state.wordBag = [];
  state.wordBagScope = "";
  state.ppmStarted = false;
  state.startTime = 0;
  state.pausedMsAccumulated = 0;
  state.pauseStartedAt = null;
  state.lastKeystrokeTimestamp = 0;

  dom.comboCounter?.classList.add("hidden");
  if (state.customMode && state.customPool.length > 0) {
    state.wordsGoal = state.customPool.length;
  } else if (state.practiceMode) {
    state.wordsGoal = 6;
  } else {
    state.wordsGoal = getWordsGoalForLevel(state.difficulty);
  }

  resetWordAndKeyTrackers();
  updateReinforcePill();
  updateRoundProgressBar();
}

function updateHudVisibility() {
  if (dom.statPpmBadge) {
    const worldId = STAGES[state.difficulty]?.worldId || state.worldId || 1;
    const hidePpm = state.arcadeMode || (worldId < 5 && !state.customMode);
    dom.statPpmBadge.classList.toggle("hidden", hidePpm);
  }
  document.querySelector(".stat-words-badge")?.classList.toggle("hidden", state.arcadeMode);
  document.querySelector(".stat-errors-badge")?.classList.toggle("hidden", state.arcadeMode);
  document.querySelector(".stat-accuracy-badge")?.classList.toggle("hidden", state.arcadeMode);
}

function updateStageNewKeysHeader() {
  if (!dom.stageNewKeysBadge) return;
  if (state.arcadeMode) {
    dom.stageNewKeysBadge.classList.remove("hidden");
    dom.stageNewKeysBadge.innerHTML = `<span class="header-new-label">🕹️ Arcade 60s</span>`;
    return;
  }
  if (state.customMode) {
    dom.stageNewKeysBadge.classList.remove("hidden");
    dom.stageNewKeysBadge.innerHTML = `<span class="header-new-label">📝 Modo Libre</span>`;
    return;
  }
  if (state.practiceMode && state.practiceTargetKeys.length > 0) {
    dom.stageNewKeysBadge.classList.remove("hidden");
    const chips = state.practiceTargetKeys.slice(0, 4).map((k) => {
      const finger = getFingerForKey(k);
      const label = formatKeyPillLabel(k);
      return `<span class="header-key-chip dot-${finger}">${label}</span>`;
    }).join("");
    dom.stageNewKeysBadge.innerHTML = `<span class="header-new-label">Repaso:</span>${chips}`;
    return;
  }
  const st = STAGES[state.difficulty] || STAGES["1-1"];
  const keys = st?.newKeys || [];
  if (keys.length === 0) {
    dom.stageNewKeysBadge.innerHTML = "";
    dom.stageNewKeysBadge.classList.add("hidden");
    return;
  }
  dom.stageNewKeysBadge.classList.remove("hidden");
  const chips = keys.slice(0, 5).map((k) => {
    const finger = getFingerForKey(k);
    const label = formatKeyPillLabel(k);
    return `<span class="header-key-chip dot-${finger}">${label}</span>`;
  }).join("");
  dom.stageNewKeysBadge.innerHTML = `<span class="header-new-label">Nuevas:</span>${chips}`;
}

function updateStats() {
  const st = STAGES[state.difficulty] || STAGES["1-1"];
  if (dom.errorsEl) dom.errorsEl.textContent = state.errors.toString();
  if (dom.worldNumEl) dom.worldNumEl.textContent = st.worldId.toString();
  if (dom.stageNumEl) dom.stageNumEl.textContent = st.stageNumber.toString();
  if (dom.wordsCountEl) dom.wordsCountEl.textContent = state.wordsCompleted.toString();
  if (dom.wordsGoalEl) dom.wordsGoalEl.textContent = state.wordsGoal.toString();

  if (state.arcadeMode && dom.levelTitleDisplay) {
    const meta = ARCADE_GAMES.find((g) => g.id === state.lastArcadeGameId) || ARCADE_GAMES[0];
    dom.levelTitleDisplay.textContent = `${meta.icon} ${meta.title}`;
  } else if (state.customMode && state.customPack && dom.levelTitleDisplay) {
    dom.levelTitleDisplay.textContent = `${state.customPack.icon} ${state.customPack.title}`;
  } else if (state.practiceMode && dom.levelTitleDisplay) {
    dom.levelTitleDisplay.textContent = "🎯 Repaso Mágico";
  }

  const ppm = computeCurrentPpm();
  if (dom.ppmEl) dom.ppmEl.textContent = ppm.toString();

  const accuracy =
    state.totalKeystrokes > 0
      ? Math.round((state.correctKeystrokes / state.totalKeystrokes) * 100)
      : 100;
  if (dom.accuracyEl) dom.accuracyEl.textContent = accuracy.toString();

  updateStageNewKeysHeader();
  updateHudVisibility();
  updateRoundProgressBar();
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

function initLevelSelects() {
  populateLevelSelects([dom.startDifficultySelect, dom.difficultySelect], state.difficulty);
}

function updateDifficultyDescriptions() {
  if (dom.difficultyDescription && dom.difficultySelect) {
    dom.difficultyDescription.textContent = STAGES[dom.difficultySelect.value]?.description || "";
  }
  if (dom.startDifficultyDescription && dom.startDifficultySelect) {
    dom.startDifficultyDescription.textContent = STAGES[dom.startDifficultySelect.value]?.description || "";
  }
}

function syncMapActionButtons() {
  const st = STAGES[state.difficulty] || STAGES["1-1"];
  if (dom.resumeGameBtn) {
    dom.resumeGameBtn.classList.toggle("hidden", !state.gameStarted);
  }
  if (dom.startGameBtn) {
    dom.startGameBtn.textContent = state.gameStarted
      ? `¡Jugar M${st.worldId} · Fase ${st.stageNumber}! 🎮`
      : `¡Empezar Mundo ${st.worldId} · Fase ${st.stageNumber}! 🎮`;
  }
}

function areAllOverlaysHidden() {
  return [
    dom.startScreen,
    dom.levelCompleteEl,
    dom.settingsPanel,
    dom.backpackModal,
    dom.profilesModal,
    dom.analyticsModal,
    dom.customTextsModal,
    dom.arcadeModal
  ].every((el) => !el || el.classList.contains("hidden"));
}

function resumeGameplayIfClear() {
  if (!state.gameStarted || !areAllOverlaysHidden()) return;
  state.isPaused = false;
  if (state.arcadeMode && arcadeController?.isActive()) {
    arcadeController.resume();
  } else {
    resumePpmClock();
    resetIdleTimer(true);
  }
  document.activeElement?.blur?.();
}

function enterArcadeModeUI(gameMeta) {
  state.arcadeMode = true;
  state.lastArcadeGameId = gameMeta.id;
  dom.wordPanel?.classList.add("is-arcade-mode");
  dom.playArea?.classList.remove("play-area--compact");
  dom.roundProgressWrap?.classList.add("hidden");
  dom.wordVisualBadge?.classList.add("hidden");
  dom.targetWordEl?.classList.add("hidden");
  dom.arcadeStage?.classList.remove("hidden");
  updateStats();
}

function exitArcadeModeUI() {
  state.arcadeMode = false;
  dom.wordPanel?.classList.remove("is-arcade-mode");
  dom.roundProgressWrap?.classList.remove("hidden");
  dom.wordVisualBadge?.classList.remove("hidden");
  dom.targetWordEl?.classList.remove("hidden");
  dom.arcadeStage?.classList.add("hidden");
  if (dom.arcadeStage) dom.arcadeStage.innerHTML = "";
}

function resumeCurrentGame() {
  if (!state.gameStarted) return;
  playAppSfx("click");

  if (state.arcadeMode && arcadeController?.isActive()) {
    dom.startScreen?.classList.add("hidden");
    resumeGameplayIfClear();
    return;
  }

  syncStageMetadata(state.activePlayingDifficulty || state.difficulty);
  if (dom.startDifficultySelect) dom.startDifficultySelect.value = state.difficulty;
  if (dom.difficultySelect) dom.difficultySelect.value = state.difficulty;

  updateDifficultyDescriptions();
  syncKeyboardForCurrentMode();
  updateStats();
  if (!state.practiceMode && !state.customMode) {
    updateStageLessonInfo(state.difficulty, false);
  }
  updateFingerGuide(state.currentWord[state.currentIndex], state.pendingAccent);
  restoreHighlight();

  dom.startScreen?.classList.add("hidden");
  state.isPaused = false;
  resumePpmClock();
  document.activeElement?.blur?.();
  resetIdleTimer(true);
}

function selectStageInMap(st) {
  syncStageMetadata(st.id);
  if (dom.startDifficultySelect) dom.startDifficultySelect.value = st.id;
  if (dom.difficultySelect) dom.difficultySelect.value = st.id;

  syncMapActionButtons();
  updateKeyboardVisibility(state.difficulty, state.keyboardType);
  updateStats();
  updateDifficultyDescriptions();
  updateStageLessonInfo(state.difficulty, false);
}

function refreshMap() {
  syncMapActionButtons();
  syncProfilePillUI();
  const progress = getProgress();

  renderLevelsMap({
    levelsMapGrid: dom.levelsMapGrid,
    worldStagesPath: dom.worldStagesPath,
    selectedWorldHeader: dom.selectedWorldHeader,
    totalStarsCount: dom.totalStarsCount,
    currentStageId: state.difficulty,
    selectedWorldId: state.selectedMapWorldId,
    onSelectWorld: (world) => {
      playAppSfx("click");
      state.selectedMapWorldId = world.id;
      setWorldBiome(world.id);

      const currentSt = STAGES[state.difficulty];
      if (!currentSt || currentSt.worldId !== world.id) {
        let bestUnlockedId = world.stages[0];
        for (const stId of world.stages) {
          if ((STAGES[stId]?.globalIndex ?? 99) <= progress.unlockedStageIndex) {
            bestUnlockedId = stId;
          }
        }
        const targetStage = STAGES[bestUnlockedId];
        if (targetStage) selectStageInMap(targetStage);
      } else if (world.intro) {
        setMascotMood("reading", formatStageTextForPlayer(world.intro, getPlayerName(), null), false);
      }
      refreshMap();
    },
    onSelectStage: (st) => {
      playAppSfx("click");
      selectStageInMap(st);
      refreshMap();
    },
    onActivateStage: () => {
      startGame();
    },
    onLockedClick: (title, reason) => {
      playAppSfx("error");
      setMascotMood("thinking", `🔒 ¡${title} con candado! ${reason}`, true);
    }
  });
}

function shuffleArray(items) {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function buildMagicPracticePool(overrideKeys = null) {
  const progress = getProgress();
  const targetKeys = Array.isArray(overrideKeys) && overrideKeys.length > 0
    ? overrideKeys.slice(0, 4).map((k) => String(k).toLowerCase())
    : getPendingProblemKeys(4).map((p) => p.char);
  const maxUnlockedIdx = Math.max(0, Math.min(STAGE_SEQUENCE.length - 1, Number(progress.unlockedStageIndex) || 0));
  const playerName = getPlayerName();

  const seen = new Set();
  const unlockedWords = [];
  for (let i = 0; i <= maxUnlockedIdx; i++) {
    const stId = STAGE_SEQUENCE[i];
    const words = getCurrentWordList(stId, playerName);
    words.forEach((w) => {
      if (w && !seen.has(w)) {
        seen.add(w);
        unlockedWords.push(w);
      }
    });
  }

  const matching = unlockedWords.filter((w) => {
    const lower = w.toLowerCase();
    return targetKeys.some((k) => lower.includes(k));
  });

  const sortedMatching = [...matching].sort((a, b) => {
    const lowerA = a.toLowerCase();
    const lowerB = b.toLowerCase();
    const scoreA = targetKeys.reduce((acc, k) => acc + (lowerA.includes(k) ? 1 : 0), 0);
    const scoreB = targetKeys.reduce((acc, k) => acc + (lowerB.includes(k) ? 1 : 0), 0);
    return scoreB - scoreA;
  });

  const pool = [];
  const used = new Set();
  if (targetKeys.length > 0 && matching.length > 0) {
    let slot = 0;
    let guard = 0;
    while (pool.length < 6 && guard < 24) {
      const targetChar = targetKeys[slot % targetKeys.length];
      const freshForKey = shuffleArray(matching.filter((w) => w.toLowerCase().includes(targetChar) && !used.has(w)));
      const anyForKey = freshForKey.length > 0 ? freshForKey : shuffleArray(matching.filter((w) => w.toLowerCase().includes(targetChar)));
      if (anyForKey.length > 0) {
        pool.push(anyForKey[0]);
        used.add(anyForKey[0]);
      }
      slot++;
      guard++;
    }
  }

  const fallbackPool = shuffleArray(sortedMatching.length > 0 ? sortedMatching : unlockedWords);
  let cursor = 0;
  while (pool.length < 6 && fallbackPool.length > 0) {
    const pick = fallbackPool[cursor % fallbackPool.length];
    if (!used.has(pick) || cursor >= fallbackPool.length) {
      pool.push(pick);
      used.add(pick);
    }
    cursor++;
  }

  return { pool, targetKeys };
}

function pickRandomWord() {
  if (state.customMode && state.customPool.length > 0) {
    return state.customPool[state.wordsCompleted % state.customPool.length] || state.customPool[0];
  }
  if (state.practiceMode && state.practicePool.length > 0) {
    return state.practicePool[state.wordsCompleted % state.practicePool.length] || state.practicePool[0];
  }

  const stageObj = STAGES[state.difficulty];
  const words = getCurrentWordList(state.difficulty, getPlayerName());
  if (words.length <= 1) return words[0] || "";

  // Progresión secuencial obligatoria en las fases jefe (.4) con narrativa ordenada
  if (stageObj?.ordered === true) {
    return words[state.wordsCompleted % words.length] || words[0];
  }

  let candidatePool = words;
  let phaseScope = "all";

  // Fase pedagógica 1-1: mitad inicial sin espacio, segunda mitad con espacio suave
  if (state.difficulty === "1-1") {
    const halfGoal = Math.floor((state.wordsGoal || 10) / 2);
    const isPhase1 = state.wordsCompleted < halfGoal;
    phaseScope = isPhase1 ? "p1" : "p2";
    const filtered = isPhase1
      ? words.filter((w) => !w.includes(" "))
      : words.filter((w) => w.includes(" "));
    if (filtered.length > 0) candidatePool = filtered;
  }

  const bagScope = `${state.difficulty}:${phaseScope}`;

  if (state.activeReinforcedChar && state.reinforceRemaining > 0) {
    const reinforcingWords = candidatePool.filter(
      (w) => w.toLowerCase().includes(state.activeReinforcedChar) && w !== state.lastWord
    );
    if (reinforcingWords.length > 0) {
      const picked = reinforcingWords[Math.floor(Math.random() * reinforcingWords.length)];
      const bagIdx = state.wordBag.indexOf(picked);
      if (bagIdx !== -1) state.wordBag.splice(bagIdx, 1);
      return picked;
    }
  }

  if (state.wordBagScope !== bagScope || state.wordBag.length === 0) {
    state.wordBagScope = bagScope;
    state.wordBag = shuffleArray(candidatePool);
    if (state.wordBag.length > 1 && state.wordBag[state.wordBag.length - 1] === state.lastWord) {
      const lastIdx = state.wordBag.length - 1;
      [state.wordBag[0], state.wordBag[lastIdx]] = [state.wordBag[lastIdx], state.wordBag[0]];
    }
  }

  return state.wordBag.pop() || candidatePool[0] || "";
}

function scrollTargetIntoView() {
  const currentTargetChar = document.getElementById("current-target-char");
  const container = dom.targetWordEl;
  if (!currentTargetChar || !container) return;

  if (state.currentIndex === 0) {
    container.scrollTop = 0;
    return;
  }

  const containerRect = container.getBoundingClientRect();
  const charRect = currentTargetChar.getBoundingClientRect();
  const relTop = charRect.top - containerRect.top + container.scrollTop;
  const relBottom = charRect.bottom - containerRect.top + container.scrollTop;
  const viewTop = container.scrollTop;
  const viewHeight = container.clientHeight;

  if (relTop < viewTop + 6) {
    container.scrollTo({ top: Math.max(0, relTop - 8), behavior: "smooth" });
  } else if (relBottom > viewTop + viewHeight * 0.72) {
    const targetScroll = Math.max(0, relTop - viewHeight * 0.28);
    container.scrollTo({ top: targetScroll, behavior: "smooth" });
  }
}

function updateWordDisplay() {
  const correctPart = state.currentWord.slice(0, state.currentIndex);
  const nextChar = state.currentWord[state.currentIndex] || "";
  const remaining = state.currentWord.slice(state.currentIndex + 1);

  if (dom.wordVisualBadge && dom.wordVisualIcon && dom.wordVisualLabel) {
    if (state.customMode && state.customPack) {
      dom.wordVisualIcon.textContent = state.customPack.icon || "📝";
      dom.wordVisualLabel.textContent = `${state.customPack.title} (${state.wordsCompleted + 1}/${state.wordsGoal})`;
      dom.wordVisualBadge.classList.remove("hidden");
    } else {
      const visualInfo = getWordVisualInfo(state.currentWord);
      dom.wordVisualIcon.textContent = visualInfo.icon || "🎯";
      dom.wordVisualLabel.textContent = visualInfo.label || "¡Tú puedes!";
      dom.wordVisualBadge.classList.remove("hidden");
    }
  }

  const len = state.currentWord.length;
  const worldNum = STAGES[state.difficulty]?.worldId || state.worldId || 1;
  if (dom.playArea) {
    dom.playArea.classList.toggle("play-area--compact", !state.customMode && worldNum <= 4 && len <= 28);
  }

  let lengthClass = "text--story";
  if (len <= 10) lengthClass = "text--short";
  else if (len <= 28) lengthClass = "text--medium";
  else if (len <= 65) lengthClass = "text--long";
  else if (len <= 130) lengthClass = "text--paragraph";

  dom.targetWordEl.className = `target-word unified-text ${lengthClass}`;
  const renderedNext = nextChar === "\n" ? "↵" : escapeHtml(nextChar);
  const nextSuffix = nextChar === "\n" ? "\n" : "";
  const enterClass = nextChar === "\n" ? " typed-next--enter" : "";
  dom.targetWordEl.innerHTML =
    `<span class="typed-correct">${escapeHtml(correctPart)}</span>` +
    `<span id="current-target-char" class="typed-next${enterClass}">${renderedNext}</span>${nextSuffix}` +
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

function buildSpecificErrorHint(expected, typedChar) {
  const isExpectedUpper = expected === expected.toUpperCase() && expected !== expected.toLowerCase();
  const isExpectedLower = expected === expected.toLowerCase() && expected !== expected.toUpperCase();

  if (isExpectedUpper && typedChar.toLowerCase() === expected.toLowerCase()) {
    return "¡Casi! Esa letra va en grande con la tecla Mayús";
  }
  if (hasGraveAccent(expected) && typedChar.toLowerCase() === getCharWithoutAccent(expected).toLowerCase()) {
    return "¡Casi! Pulsa primero la tecla del acento abierto (`) y luego la vocal";
  }
  if (hasAccent(expected) && typedChar.toLowerCase() === getCharWithoutAccent(expected).toLowerCase()) {
    return "¡Casi! Pulsa primero la tecla de la tilde (´) y luego la vocal";
  }
  if (isExpectedLower && typedChar === expected.toUpperCase()) {
    return "¡Ups! Tienes el Bloq Mayús activo y esa letra va en minúscula";
  }
  return null;
}

function renderRewardUnlockBanner({ worldId = null, newlyUnlockedRewards = [] }) {
  if (!dom.worldRewardUnlock || !dom.worldRewardUnlockContent) return;
  const progress = getProgress();
  const showcase = worldId ? getWorldCompletionShowcase(worldId) : { medal: null, reward: null };
  const items = [];
  let equipCandidate = null;

  if (showcase.medal) {
    items.push(
      `<div class="reward-unlock-chip is-medal">` +
        `<span class="reward-chip-icon">${showcase.medal.icon}</span>` +
        `<div class="reward-chip-text"><strong>${showcase.medal.title}</strong><small>Medalla del Mundo ${worldId}</small></div>` +
      `</div>`
    );
  }
  if (worldId) {
    const shipPart = ROBY_SHIP_PARTS.find((p) => p.worldId === worldId);
    if (shipPart) {
      items.push(
        `<div class="reward-unlock-chip is-medal">` +
          `<span class="reward-chip-icon">${shipPart.icon}</span>` +
          `<div class="reward-chip-text"><strong>${shipPart.name}</strong><small>Pieza de la Nave restaurada</small></div>` +
        `</div>`
      );
    }
  }

  const candidateRewards = [];
  if (showcase.reward) candidateRewards.push(showcase.reward);
  newlyUnlockedRewards.forEach((id) => {
    const found =
      ROBY_REWARDS.find((r) => r.id === id) ||
      KEYBOARD_THEMES.find((t) => t.id === id) ||
      SOUND_PACK_REWARDS.find((s) => s.id === id) ||
      ARCADE_BADGES.find((b) => b.id === id);
    if (found && !candidateRewards.some((c) => c.id === found.id)) {
      candidateRewards.push(found);
    }
  });

  candidateRewards.forEach((rw) => {
    const unlockedLabel =
      rw.slot === "frame"
        ? "Marco desbloqueado"
        : rw.slot === "keyboardTheme"
          ? "Tema de teclado"
          : rw.slot === "soundPack"
            ? "Sonido desbloqueado"
            : rw.slot === "badge"
              ? "Insignia Arcade"
              : "Insignia desbloqueada";
    items.push(
      `<div class="reward-unlock-chip">` +
        `<span class="reward-chip-icon">${rw.icon}</span>` +
        `<div class="reward-chip-text"><strong>${rw.name}</strong><small>${unlockedLabel}</small></div>` +
      `</div>`
    );
    if (!equipCandidate) equipCandidate = rw;
  });

  if (items.length === 0) {
    dom.worldRewardUnlock.classList.add("hidden");
    dom.equipWorldRewardBtn?.classList.add("hidden");
    state.lastUnlockedEquipReward = null;
    return;
  }

  dom.worldRewardUnlockContent.innerHTML = items.join("");
  dom.worldRewardUnlock.classList.remove("hidden");
  state.lastUnlockedEquipReward = equipCandidate;

  if (dom.equipWorldRewardBtn && equipCandidate) {
    const slotKey = equipCandidate.slot === "badge" ? "flair" : equipCandidate.slot;
    const alreadyEquipped = progress.equipped?.[slotKey] === equipCandidate.id;
    dom.equipWorldRewardBtn.textContent = alreadyEquipped
      ? `✅ ${equipCandidate.name} equipado`
      : `✨ Equipar ${equipCandidate.name}`;
    dom.equipWorldRewardBtn.disabled = alreadyEquipped;
    dom.equipWorldRewardBtn.classList.remove("hidden");
  } else {
    dom.equipWorldRewardBtn?.classList.add("hidden");
  }
}

function showPracticeComplete(accuracy, ppm) {
  state.practiceTargetKeys.forEach((k) => {
    if (accuracy >= 88) decrementProblemKey(k, 1);
  });
  syncRobyVisualsAndTriggers();
  recordSessionSummary({
    date: new Date().toISOString(),
    stageId: "repaso",
    ppm,
    accuracy,
    errors: state.errors
  });

  const remainingKeys = getPendingProblemKeys(4).map((p) => formatKeyPillLabel(p.char));
  const summaryKeys = state.practiceTargetKeys.map(formatKeyPillLabel).join(", ");
  const speech = remainingKeys.length === 0
    ? "¡Fantástico! ¡Has dominado tus teclas difíciles como un auténtico maestro!"
    : `¡Buen repaso de ${summaryKeys}! Cada palabra te sale más fluida.`;

  dom.levelCompleteTitleEl.textContent = "🎯 ¡Repaso Mágico Completado! 🌟";
  dom.levelCompleteMessageEl.innerHTML =
    remainingKeys.length === 0
      ? `Has superado las <strong>6 palabras mágicas</strong> con <strong>${accuracy}% de acierto</strong>. ¡Todas tus teclas pendientes quedaron dominadas!`
      : `Has completado el entrenamiento libre con <strong>${accuracy}% de acierto</strong>. Sin presión y a tu ritmo.`;
  if (dom.starsRatingEl) dom.starsRatingEl.textContent = "🎯✨🌟";
  if (dom.levelCompleteAvatar) dom.levelCompleteAvatar.src = "assets/robot_victory.webp";
  dom.trophyBadge?.classList.add("hidden");
  renderRewardUnlockBanner({ worldId: null, newlyUnlockedRewards: [] });
  dom.postPracticeBtn?.classList.add("hidden");
  dom.retryLevelBtn?.classList.add("hidden");
  if (dom.nextLevelBtn) {
    dom.nextLevelBtn.textContent = "¡Volver a la Aventura! 🚀";
    dom.nextLevelBtn.classList.remove("hidden");
  }
  if (dom.levelCompleteCountEl) dom.levelCompleteCountEl.textContent = state.wordsCompleted.toString();

  if (dom.levelCompleteStatsSummary) {
    dom.levelCompleteStatsSummary.innerHTML =
      `<div class="summary-badge"><span class="badge-icon">⚡</span> <strong>${ppm} PPM</strong></div>` +
      `<div class="summary-badge"><span class="badge-icon">✨</span> <strong>${accuracy}% Acierto</strong></div>` +
      `<div class="summary-badge"><span class="badge-icon">🛡️</span> <strong>${state.errors} Errores</strong></div>`;
  }
  if (dom.levelCompleteMascotSpeech) {
    dom.levelCompleteMascotSpeech.textContent = `Roby: "${speech}"`;
  }

  setMascotMood("victory", speech, false);
  playAppSfx("good");
  launchConfetti(2600);
  state.lastCompletedKind = "practice";
  dom.levelCompleteEl?.classList.remove("hidden");
}

function showCustomPackComplete(accuracy, ppm) {
  const packTitle = state.customPack?.title || "Mis Textos";
  const speech = `¡Genial, ${getPlayerName()}! Has completado "${packTitle}" en modo libre.`;

  dom.levelCompleteTitleEl.textContent = `${state.customPack?.icon || "📝"} ¡Texto Completado!`;
  dom.levelCompleteMessageEl.innerHTML =
    `Has terminado <strong>${escapeHtml(packTitle)}</strong> con <strong>${accuracy}% de acierto</strong> en modo libre (sin modificar estrellas del mapa).`;
  if (dom.starsRatingEl) dom.starsRatingEl.textContent = "📝✨🌟";
  if (dom.levelCompleteAvatar) dom.levelCompleteAvatar.src = "assets/robot_victory.webp";
  dom.trophyBadge?.classList.add("hidden");
  renderRewardUnlockBanner({ worldId: null, newlyUnlockedRewards: [] });
  dom.postPracticeBtn?.classList.add("hidden");
  dom.retryLevelBtn?.classList.remove("hidden");
  dom.retryLevelBtn.textContent = "Repetir Texto 🔄";
  if (dom.nextLevelBtn) {
    dom.nextLevelBtn.textContent = "Volver a Mis Textos 📝";
    dom.nextLevelBtn.classList.remove("hidden");
  }
  if (dom.levelCompleteCountEl) dom.levelCompleteCountEl.textContent = state.wordsCompleted.toString();
  if (dom.levelCompleteStatsSummary) {
    dom.levelCompleteStatsSummary.innerHTML =
      `<div class="summary-badge"><span class="badge-icon">⚡</span> <strong>${ppm} PPM</strong></div>` +
      `<div class="summary-badge"><span class="badge-icon">✨</span> <strong>${accuracy}% Acierto</strong></div>` +
      `<div class="summary-badge"><span class="badge-icon">🛡️</span> <strong>${state.errors} Errores</strong></div>`;
  }
  if (dom.levelCompleteMascotSpeech) {
    dom.levelCompleteMascotSpeech.textContent = `Roby: "${speech}"`;
  }

  setMascotMood("victory", speech, false);
  playAppSfx("good");
  launchConfetti(2400);
  state.lastCompletedKind = "custom";
  dom.levelCompleteEl?.classList.remove("hidden");
}

function showLevelComplete() {
  state.isPaused = true;
  pausePpmClock();
  clearIdleTimer();

  const accuracy =
    state.totalKeystrokes > 0
      ? Math.round((state.correctKeystrokes / state.totalKeystrokes) * 100)
      : 100;
  const ppm = computeCurrentPpm();

  if (state.practiceMode) {
    showPracticeComplete(accuracy, ppm);
    return;
  }

  if (state.customMode) {
    showCustomPackComplete(accuracy, ppm);
    return;
  }

  recordSessionSummary({
    date: new Date().toISOString(),
    stageId: state.difficulty,
    ppm,
    accuracy,
    errors: state.errors
  });

  const currentLevelConfig = STAGES[state.difficulty];
  const minRequiredAccuracy = currentLevelConfig?.minAccuracy || (state.worldId <= 2 ? 85 : 90);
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
  if (dom.nextLevelBtn) dom.nextLevelBtn.textContent = "¡Siguiente Aventura! 🚀";
  if (dom.retryLevelBtn) dom.retryLevelBtn.textContent = "¡Reintentar Desafío! 🔄";

  let beltInfo = {
    updated: false,
    beltUpgraded: false,
    newBelt: "blanco",
    newlyUnlockedRewards: [],
    isWorldConquered: false
  };
  if (passed) {
    beltInfo = saveLevelCompletion(state.difficulty, stars);
    if (beltInfo.updated) {
      updateRobyBeltUI({ mascotBeltTag: dom.mascotBeltTag, startRobyRank: dom.startRobyRank });
      refreshMap();
      updateLevelSelectLabels([dom.startDifficultySelect, dom.difficultySelect]);
    }
    syncRobyVisualsAndTriggers();
    if (beltInfo.beltUpgraded && ROBY_BELTS[beltInfo.newBelt]) {
      const beltData = ROBY_BELTS[beltInfo.newBelt];
      const alreadyMentioned = beltData.cheer.toLowerCase().includes(beltData.name.toLowerCase());
      speech = alreadyMentioned
        ? beltData.cheer
        : `${beltData.cheer} ¡Roby ha conseguido el ${beltData.name}!`;
    }
  }

  if (dom.levelCompleteCountEl) dom.levelCompleteCountEl.textContent = state.wordsCompleted.toString();

  if (passed) {
    const worldObj = WORLDS.find((w) => w.id === state.worldId);
    if (beltInfo.isWorldConquered) {
      dom.levelCompleteTitleEl.textContent = `🏆 ¡MUNDO ${state.worldId} CONQUISTADO! 🏆`;
      dom.levelCompleteMessageEl.innerHTML =
        `¡Increíble, ${escapeHtml(getPlayerName())}! Has completado <strong>${worldObj?.name || `Mundo ${state.worldId}`}</strong> con <strong>${accuracy}% de precisión</strong>. ¡Pieza de la nave y medalla conseguidas!`;
      renderRewardUnlockBanner({
        worldId: state.worldId,
        newlyUnlockedRewards: beltInfo.newlyUnlockedRewards
      });
      launchConfetti(5500);
    } else {
      dom.levelCompleteTitleEl.textContent = "¡Misión Cumplida! 🎉";
      dom.levelCompleteMessageEl.innerHTML =
        `Has completado el micro-desafío con <strong>${accuracy}% de precisión</strong> (Mínimo: ${minRequiredAccuracy}%). ¡Puerta desbloqueada!`;
      renderRewardUnlockBanner({
        worldId: null,
        newlyUnlockedRewards: beltInfo.newlyUnlockedRewards
      });
      launchConfetti(3500);
    }
    if (dom.levelCompleteAvatar) dom.levelCompleteAvatar.src = "assets/robot_victory.webp";
    dom.trophyBadge?.classList.remove("hidden");
    dom.nextLevelBtn?.classList.remove("hidden");
    dom.retryLevelBtn?.classList.add("hidden");
    setMascotMood("victory", speech, true);
    playAppSfx("levelUp");
  } else {
    dom.levelCompleteTitleEl.textContent = "¡Casi lo tienes, Campeón! 🌟";
    dom.levelCompleteMessageEl.innerHTML =
      `Has logrado un <strong>${accuracy}% de aciertos</strong>. Para avanzar a la siguiente lección necesitamos un <strong>${minRequiredAccuracy}%</strong>. ¡Practiquemos de nuevo!`;
    if (dom.levelCompleteAvatar) dom.levelCompleteAvatar.src = "assets/robot_happy.webp";
    dom.trophyBadge?.classList.add("hidden");
    renderRewardUnlockBanner({ worldId: null, newlyUnlockedRewards: [] });
    dom.nextLevelBtn?.classList.add("hidden");
    dom.retryLevelBtn?.classList.remove("hidden");
    setMascotMood("happy", speech, true);
    playAppSfx("good");
  }

  const pendingKeys = getPendingProblemKeys(3);
  if (dom.postPracticeBtn) {
    const showPostPractice = pendingKeys.length > 0 && state.errors > 0;
    dom.postPracticeBtn.classList.toggle("hidden", !showPostPractice);
    if (showPostPractice) {
      const previewChars = pendingKeys.map((p) => formatKeyPillLabel(p.char)).join(", ");
      dom.postPracticeBtn.textContent = `🎯 Repasar (${previewChars})`;
    }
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
  state.lastCompletedKind = "stage";
  dom.levelCompleteEl?.classList.remove("hidden");
}

function handleArcadeFinish(summary) {
  exitArcadeModeUI();
  state.isPaused = true;
  clearIdleTimer();

  if (!summary || summary.aborted) {
    state.gameStarted = false;
    dom.startScreen?.classList.remove("hidden");
    refreshMap();
    return;
  }

  const res = recordArcadeScore(summary.gameId, summary.score);
  syncRobyVisualsAndTriggers();
  refreshMap();

  const speech = summary.achievedTarget
    ? `¡Brutal en ${summary.title}! Has logrado ${summary.score} ${summary.unitLabel}.`
    : `¡Buen juego en ${summary.title}! Conseguiste ${summary.score} ${summary.unitLabel}.`;

  dom.levelCompleteTitleEl.textContent = `${summary.icon} ¡Fin del Arcade: ${summary.title}!`;
  dom.levelCompleteMessageEl.innerHTML =
    `Conseguiste <strong>${summary.score} ${summary.unitLabel}</strong>` +
    `${res.isNewRecord ? " (🏆 ¡Nuevo récord personal!)" : ` (Récord: ${res.record})`} ` +
    `con <strong>${summary.accuracy}% de acierto</strong>.`;
  if (dom.starsRatingEl) dom.starsRatingEl.textContent = summary.achievedTarget ? "🕹️🏆✨" : "🕹️⭐";
  if (dom.levelCompleteAvatar) dom.levelCompleteAvatar.src = "assets/robot_victory.webp";
  dom.trophyBadge?.classList.toggle("hidden", !summary.achievedTarget);

  renderRewardUnlockBanner({
    worldId: null,
    newlyUnlockedRewards: res.newlyUnlockedBadgeIds || []
  });

  dom.postPracticeBtn?.classList.add("hidden");
  if (dom.retryLevelBtn) {
    dom.retryLevelBtn.textContent = "Jugar Otra Vez 🕹️";
    dom.retryLevelBtn.classList.remove("hidden");
  }
  if (dom.nextLevelBtn) {
    dom.nextLevelBtn.textContent = "Volver al Mapa 🗺️";
    dom.nextLevelBtn.classList.remove("hidden");
  }
  if (dom.levelCompleteCountEl) dom.levelCompleteCountEl.textContent = summary.score.toString();

  if (dom.levelCompleteStatsSummary) {
    dom.levelCompleteStatsSummary.innerHTML =
      `<div class="summary-badge"><span class="badge-icon">${summary.icon}</span> <strong>${summary.score} ${summary.unitLabel}</strong></div>` +
      `<div class="summary-badge"><span class="badge-icon">✨</span> <strong>${summary.accuracy}% Acierto</strong></div>` +
      `<div class="summary-badge"><span class="badge-icon">🔥</span> <strong>Racha x${summary.maxCombo}</strong></div>`;
  }
  if (dom.levelCompleteMascotSpeech) {
    dom.levelCompleteMascotSpeech.textContent = `Roby: "${speech}"`;
  }

  setMascotMood("victory", speech, false);
  launchConfetti(summary.achievedTarget ? 3500 : 1800);
  state.lastCompletedKind = "arcade";
  dom.levelCompleteEl?.classList.remove("hidden");
}

function handleKeydown(event) {
  if (state.isPaused || !state.gameStarted) return;

  if (state.arcadeMode && arcadeController?.isActive()) {
    if (arcadeController.handleKeydown(event)) {
      return;
    }
  }

  if (event.key === " " || event.key === "Enter") {
    event.preventDefault?.();
  }
  resetIdleTimer(true);

  const key = event.key;
  const expected = state.currentWord[state.currentIndex];

  // Manejo de teclas muertas ISO-ES (´, ¨, `)
  if (
    key === "Dead" ||
    key === "´" ||
    key === "¨" ||
    (key === "`" && expected && hasGraveAccent(expected))
  ) {
    event.preventDefault?.();
    const isGraveDead =
      key === "`" ||
      event.code === "BracketLeft" ||
      (!event.code && !event.shiftKey && expected && hasGraveAccent(expected));

    if (isGraveDead) {
      state.pendingAccent = "grave";
      if (expected && hasGraveAccent(expected)) {
        flashKey("`", "key--hit", restoreHighlight);
      }
    } else {
      state.pendingAccent = event.shiftKey || key === "¨" ? "diaeresis" : "accent";
      if (expected && (hasAccent(expected) || hasDiaeresis(expected))) {
        flashKey("´", "key--hit", restoreHighlight);
      }
      if (expected && hasDiaeresis(expected) && expected === expected.toUpperCase()) {
        document.querySelector(".key-shift")?.classList.add("key--target");
      }
    }

    updateFingerGuide(expected, state.pendingAccent);
    restoreHighlight();
    return;
  }

  if (key !== "Enter" && key.length !== 1) return;

  let typedChar = key === "Enter" ? "\n" : key;
  if (state.pendingAccent) {
    if (state.pendingAccent === "diaeresis") typedChar = getDiaeresisChar(key);
    else if (state.pendingAccent === "grave") typedChar = getGraveChar(key);
    else typedChar = getAccentedChar(key);
    state.pendingAccent = null;
  } else if (event.shiftKey && /^[0-9]$/.test(key)) {
    typedChar = getShiftNumberChar(key);
  }

  if (!expected) return;

  const now = Date.now();
  beginPpmClockIfNeeded(now);

  const interKeyMs =
    state.lastKeystrokeTimestamp > 0
      ? Math.min(4000, Math.max(80, now - state.lastKeystrokeTimestamp))
      : null;

  if (typedChar === expected) {
    state.lastKeystrokeTimestamp = now;
    state.lastWrongKey = null;
    state.lastWrongTimestamp = 0;
    state.totalKeystrokes++;
    state.correctKeystrokes++;
    state.currentIndex++;
    state.currentCombo++;

    if (!state.customMode && !state.arcadeMode) {
      recordKeystrokeTiming(expected, true, interKeyMs);
    }

    flashKey(typedChar, "key--hit", restoreHighlight);
    playAppSfx("keyHit");

    if (state.currentCombo >= 4) {
      dom.comboCounter?.classList.remove("hidden");
      if (dom.comboNumber) dom.comboNumber.textContent = state.currentCombo.toString();
    }

    // Reconexión silenciosa de combos 5, 10, 15 (sin voz)
    if (state.currentCombo === 5 || state.currentCombo === 10 || state.currentCombo === 15) {
      const comboPhrase = pickRandomPhrase(ROBY_PHRASES.combos?.[state.currentCombo]);
      if (comboPhrase) {
        setMascotMood("happy", comboPhrase, false, false);
      }
    } else if (getMascotMood() === "error") {
      const calmSpeech = state.practiceMode
        ? "Repaso Mágico activo: practica sin presiones."
        : state.customMode
          ? `${state.customPack?.icon || "📝"} ${state.customPack?.title || "Modo Libre"}`
          : formatStageTextForPlayer(STAGES[state.difficulty]?.speech || "", getPlayerName(), null);
      setMascotMood("reading", calmSpeech, false, false);
    }

    const typedLower = typedChar.toLowerCase();
    if (state.activeReinforcedChar && typedLower === state.activeReinforcedChar) {
      state.reinforceRemaining = Math.max(0, state.reinforceRemaining - 1);
      decrementProblemKey(state.activeReinforcedChar, 1);
      if (state.reinforceRemaining <= 0) {
        const masteredChar = state.activeReinforcedChar;
        state.activeReinforcedChar = null;
        updateReinforcePill(masteredChar);
        syncRobyVisualsAndTriggers();
      } else {
        updateReinforcePill();
      }
    } else if (state.practiceMode && state.practiceTargetKeys.includes(typedLower)) {
      const decResult = decrementProblemKey(typedLower, 1);
      syncRobyVisualsAndTriggers();
      if (decResult.cleared) {
        updateReinforcePill(typedLower);
      }
    }

    if (state.currentIndex >= state.currentWord.length) {
      state.wordsCompleted++;
      playAppSfx("good");
      triggerWordCompletionFeedback();
      updateRoundProgressBar();

      const halfwayMark = Math.floor(state.wordsGoal / 2);
      if (state.wordsCompleted === halfwayMark && state.wordsCompleted > 0 && state.wordsCompleted < state.wordsGoal) {
        const halfMsg = pickRandomPhrase(ROBY_PHRASES.halfway);
        if (halfMsg) {
          setMascotMood("happy", halfMsg, false, false);
        }
      }

      if (state.wordsCompleted >= state.wordsGoal) {
        showLevelComplete();
      } else {
        setTimeout(() => setNewWord(), 420);
      }
    } else {
      updateWordDisplay();
    }
  } else {
    const isDuplicateHesitation = key === state.lastWrongKey && now - state.lastWrongTimestamp < 400;

    if (!isDuplicateHesitation) {
      state.lastKeystrokeTimestamp = now;
      state.totalKeystrokes++;
      state.errors++;
      state.lastWrongKey = key;
      state.lastWrongTimestamp = now;

      if (!state.customMode && !state.arcadeMode) {
        recordKeystrokeTiming(expected, false, interKeyMs);
      }

      const expectedLower = expected.toLowerCase();
      if (!state.customMode && expectedLower && expectedLower !== " " && expected !== "\n") {
        recordProblemKeyError(expectedLower);
        syncRobyVisualsAndTriggers();

        state.problemKeyTracker[expectedLower] = (state.problemKeyTracker[expectedLower] || 0) + 1;
        if (state.problemKeyTracker[expectedLower] >= 2 && !state.activeReinforcedChar) {
          state.activeReinforcedChar = expectedLower;
          state.reinforceRemaining = 3;
          state.problemKeyTracker[expectedLower] = 0;
          updateReinforcePill();
        }
      }

      const specificHint = buildSpecificErrorHint(expected, typedChar);
      if (specificHint) {
        setMascotMood("error", specificHint, false, false);
      }
      playAppSfx("error");
    }

    state.currentCombo = 0;
    state.pendingAccent = null;
    dom.comboCounter?.classList.add("hidden");

    if (key.length === 1 || key === "Enter") {
      flashKey(key, "key--wrong-soft", restoreHighlight);
    }

    updateFingerGuide(expected, state.pendingAccent);
    restoreHighlight();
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
  playAppSfx("click");
  dom.levelCompleteEl?.classList.add("hidden");

  if (state.lastCompletedKind === "arcade") {
    startArcadeGame(state.lastArcadeGameId);
    return;
  }

  if (state.lastCompletedKind === "custom" && state.customPack) {
    startCustomPack(state.customPack);
    return;
  }

  state.practiceMode = false;
  state.practicePool = [];
  state.practiceTargetKeys = [];
  resetRoundMetrics();
  startPPMTimer();
  syncKeyboardForCurrentMode();
  updateStats();
  setNewWord();
  updateStageLessonInfo(state.difficulty, false);
  state.isPaused = false;
  document.activeElement?.blur?.();
}

function hideLevelCompleteAndNext() {
  playAppSfx("click");
  dom.levelCompleteEl?.classList.add("hidden");

  if (state.lastCompletedKind === "arcade") {
    exitArcadeModeUI();
    state.gameStarted = false;
    dom.startScreen?.classList.remove("hidden");
    refreshMap();
    return;
  }

  if (state.lastCompletedKind === "custom" || state.customMode) {
    state.customMode = false;
    state.customPack = null;
    state.customPool = [];
    state.gameStarted = false;
    syncStageMetadata(state.activePlayingDifficulty || state.difficulty);
    dom.startScreen?.classList.remove("hidden");
    refreshMap();
    openCustomTextsModal();
    return;
  }

  if (state.practiceMode) {
    state.practiceMode = false;
    state.practicePool = [];
    state.practiceTargetKeys = [];
    if (dom.nextLevelBtn) dom.nextLevelBtn.textContent = "¡Siguiente Aventura! 🚀";
    syncStageMetadata(state.activePlayingDifficulty || state.difficulty);
    dom.startScreen?.classList.remove("hidden");
    refreshMap();
    syncRobyVisualsAndTriggers();
    return;
  }

  const currentIndex = STAGE_SEQUENCE.indexOf(state.difficulty);
  const nextStageId =
    currentIndex !== -1 && currentIndex + 1 < STAGE_SEQUENCE.length
      ? STAGE_SEQUENCE[currentIndex + 1]
      : state.difficulty;

  syncStageMetadata(nextStageId);
  state.activePlayingDifficulty = state.difficulty;

  if (dom.difficultySelect) dom.difficultySelect.value = state.difficulty;
  if (dom.startDifficultySelect) dom.startDifficultySelect.value = state.difficulty;

  resetRoundMetrics();
  startPPMTimer();
  syncKeyboardForCurrentMode();
  updateStats();
  updateDifficultyDescriptions();
  refreshMap();
  updateStageLessonInfo(state.difficulty, false);
  setNewWord();
  state.isPaused = false;
  document.activeElement?.blur?.();
}

function applyDifficulty() {
  if (arcadeController?.isActive()) arcadeController.stop({ silent: true });
  exitArcadeModeUI();
  state.practiceMode = false;
  state.practicePool = [];
  state.practiceTargetKeys = [];
  state.customMode = false;
  state.customPack = null;
  state.customPool = [];

  syncStageMetadata(dom.difficultySelect.value);
  state.activePlayingDifficulty = state.difficulty;
  if (dom.startDifficultySelect) dom.startDifficultySelect.value = state.difficulty;

  resetWordAndKeyTrackers();
  if (state.gameStarted) {
    resetRoundMetrics();
    state.isPaused = false;
    startPPMTimer();
  }

  state.wordsGoal = getWordsGoalForLevel(state.difficulty);
  syncKeyboardForCurrentMode();
  updateStats();
  updateDifficultyDescriptions();
  refreshMap();
  updateStageLessonInfo(state.difficulty, false);

  if (state.gameStarted) {
    setNewWord();
    playAppSfx("click");
    dom.settingsPanel?.classList.add("hidden");
    document.activeElement?.blur?.();
  }
}

function startMagicPractice(overrideKeys = null) {
  const { pool, targetKeys } = buildMagicPracticePool(overrideKeys);
  if (pool.length === 0) return;
  playAppSfx("click");

  if (arcadeController?.isActive()) arcadeController.stop({ silent: true });
  exitArcadeModeUI();
  state.customMode = false;
  state.customPack = null;
  state.customPool = [];
  state.practiceMode = true;
  state.practicePool = pool;
  state.practiceTargetKeys = targetKeys;
  state.activePlayingDifficulty = state.difficulty;
  if (dom.startKeyboardSelect) state.keyboardType = dom.startKeyboardSelect.value;
  if (dom.keyboardSelect) dom.keyboardSelect.value = state.keyboardType;

  resetRoundMetrics();
  state.gameStarted = true;
  state.isPaused = false;

  syncKeyboardForCurrentMode();
  dom.startScreen?.classList.add("hidden");
  dom.levelCompleteEl?.classList.add("hidden");
  dom.backpackModal?.classList.add("hidden");
  dom.analyticsModal?.classList.add("hidden");

  const friendlyKeys = targetKeys.slice(0, 4).map(formatKeyPillLabel).join(", ");
  setMascotMood("reading", `Repaso Mágico activo (${friendlyKeys || "tus teclas"}). Practica a tu ritmo.`, false, true);
  setNewWord();
  startPPMTimer();
  updateStats();
  updateReinforcePill();
  document.activeElement?.blur?.();
}

function startCustomPack(pack) {
  const items = Array.isArray(pack?.items) && pack.items.length > 0
    ? pack.items
    : splitCustomText(pack?.rawText || "", pack?.splitMode);
  if (items.length === 0) return;

  playAppSfx("click");
  if (arcadeController?.isActive()) arcadeController.stop({ silent: true });
  exitArcadeModeUI();

  state.practiceMode = false;
  state.practicePool = [];
  state.practiceTargetKeys = [];
  state.customMode = true;
  state.customPack = { ...pack, items };
  state.customPool = items;

  if (dom.startKeyboardSelect) state.keyboardType = dom.startKeyboardSelect.value;
  if (dom.keyboardSelect) dom.keyboardSelect.value = state.keyboardType;

  resetRoundMetrics();
  state.gameStarted = true;
  state.isPaused = false;

  syncKeyboardForCurrentMode();
  dom.customTextsModal?.classList.add("hidden");
  dom.startScreen?.classList.add("hidden");
  dom.levelCompleteEl?.classList.add("hidden");

  setMascotMood("reading", `${state.customPack.icon} Práctica libre: "${state.customPack.title}". ¡A tu ritmo!`, false, true);
  setNewWord();
  startPPMTimer();
  updateStats();
  updateReinforcePill();
  document.activeElement?.blur?.();
}

// =============================================================================
// 🎒 MOCHILA DE ROBY: NAVE, MEDALLAS, ACCESORIOS, TEMAS, SONIDOS E INSIGNIAS
// =============================================================================
function renderBackpackModal() {
  const { progress } = syncProgressRewards();
  const totalStars = getTotalStars(progress.stageStars);
  const unlockedSet = new Set(progress.unlockedRewards || []);
  const equipped = progress.equipped || {
    frame: null,
    flair: null,
    keyboardTheme: "classic",
    soundPack: "classic"
  };

  applyEquippedVisualsToRoby({
    avatarWrappers: [dom.mascotAvatarWrapper, dom.startMascotPortrait, dom.backpackPreviewWrapper],
    equipped
  });
  applyKeyboardTheme(equipped.keyboardTheme || "classic");

  const shipProgress = getShipPartsProgress(progress);
  if (dom.shipPartsCount) dom.shipPartsCount.textContent = shipProgress.restoredCount.toString();
  if (dom.backpackShipBarFill) dom.backpackShipBarFill.style.width = `${shipProgress.percent}%`;
  if (dom.backpackShipStrip) {
    dom.backpackShipStrip.innerHTML = shipProgress.parts
      .map((part) => (
        `<div class="ship-part-chip${part.restored ? " is-restored" : " is-locked"}" title="${escapeHtml(part.desc)}">` +
          `<span class="ship-part-icon">${part.restored ? part.icon : "🔩"}</span>` +
          `<div class="ship-part-text">` +
            `<strong>${escapeHtml(part.name)}</strong>` +
            `<small>${part.restored ? `M${part.worldId} restaurada` : `Reto ${part.stageId}`}</small>` +
          `</div>` +
        `</div>`
      ))
      .join("");
  }

  const unlockedMedals = WORLD_MEDALS.filter((m) => unlockedSet.has(m.id)).length;
  const unlockedAccess = ROBY_REWARDS.filter((r) => unlockedSet.has(r.id)).length;
  if (dom.backpackCountsRow) {
    dom.backpackCountsRow.textContent =
      `🚀 ${shipProgress.restoredCount}/8 nave · 🏅 ${unlockedMedals}/8 medallas · ✨ ${unlockedAccess}/8 accesorios · ⭐ ${totalStars}/96`;
  }

  const equippedFrame = ROBY_REWARDS.find((r) => r.id === equipped.frame);
  const equippedFlair =
    ROBY_REWARDS.find((r) => r.id === equipped.flair) ||
    ARCADE_BADGES.find((b) => b.id === equipped.flair);
  const equippedTheme = KEYBOARD_THEMES.find((t) => t.id === (equipped.keyboardTheme || "classic"));
  const equippedSound = SOUND_PACK_REWARDS.find((s) => s.id === (equipped.soundPack || "classic"));

  if (dom.backpackEquippedSummary) {
    const parts = [];
    if (equippedFrame) parts.push(`${equippedFrame.icon} ${equippedFrame.name}`);
    if (equippedFlair) parts.push(`${equippedFlair.icon} ${equippedFlair.name}`);
    if (equippedTheme) parts.push(`${equippedTheme.icon} ${equippedTheme.name}`);
    if (equippedSound) parts.push(`${equippedSound.icon} ${equippedSound.name}`);
    dom.backpackEquippedSummary.textContent =
      parts.length > 0 ? `Equipado: ${parts.join(" · ")}` : "Personaliza a Roby con tus premios ganados";
  }

  if (dom.backpackMedalsGrid) {
    dom.backpackMedalsGrid.innerHTML = WORLD_MEDALS.map((m) => {
      const unlocked = unlockedSet.has(m.id);
      return (
        `<div class="backpack-medal-card${unlocked ? " is-unlocked" : " is-locked"}" title="${escapeHtml(m.hint)}">` +
          `<div class="medal-card-icon">${unlocked ? m.icon : "🔒"}</div>` +
          `<div class="medal-card-name">Mundo ${m.worldId}</div>` +
          `<div class="medal-card-sub">${unlocked ? m.title : m.hint}</div>` +
        `</div>`
      );
    }).join("");
  }

  if (dom.backpackRewardsGrid) {
    dom.backpackRewardsGrid.innerHTML = "";
    ROBY_REWARDS.forEach((rw) => {
      const unlocked = unlockedSet.has(rw.id);
      const isEquipped = equipped[rw.slot] === rw.id;
      const card = document.createElement("button");
      card.type = "button";
      card.className =
        `backpack-reward-card${unlocked ? " is-unlocked" : " is-locked"}${isEquipped ? " is-equipped" : ""}`;
      card.disabled = !unlocked;
      card.dataset.rewardId = rw.id;
      card.innerHTML =
        `<div class="reward-card-top">` +
          `<span class="reward-card-icon">${unlocked ? rw.icon : "🔒"}</span>` +
          `<span class="reward-card-slot">${rw.slot === "frame" ? "Marco" : "Insignia"}</span>` +
        `</div>` +
        `<div class="reward-card-name">${rw.name}</div>` +
        `<div class="reward-card-meta">${unlocked ? (isEquipped ? "✅ Equipado (clic para quitar)" : "✨ Tocar para equipar") : rw.ruleText}</div>`;

      if (unlocked) {
        card.addEventListener("click", () => {
          playAppSfx("click");
          setEquippedReward(rw.slot, rw.id);
          syncRobyVisualsAndTriggers();
          renderBackpackModal();
        });
      }
      dom.backpackRewardsGrid.appendChild(card);
    });
  }

  if (dom.backpackThemesGrid) {
    dom.backpackThemesGrid.innerHTML = "";
    KEYBOARD_THEMES.forEach((theme) => {
      const unlocked = theme.id === "classic" || unlockedSet.has(theme.id);
      const isEquipped = (equipped.keyboardTheme || "classic") === theme.id;
      const card = document.createElement("button");
      card.type = "button";
      card.className =
        `backpack-reward-card${unlocked ? " is-unlocked" : " is-locked"}${isEquipped ? " is-equipped" : ""}`;
      card.disabled = !unlocked;
      card.dataset.themeId = theme.id;
      card.innerHTML =
        `<div class="reward-card-top">` +
          `<span class="reward-card-icon">${unlocked ? theme.icon : "🔒"}</span>` +
          `<span class="reward-card-slot">Teclado</span>` +
        `</div>` +
        `<div class="reward-card-name">${theme.name}</div>` +
        `<div class="reward-card-meta">${unlocked ? (isEquipped ? "✅ Activo" : "🎨 Activar tema") : theme.ruleText}</div>`;

      if (unlocked) {
        card.addEventListener("click", () => {
          setEquippedReward("keyboardTheme", theme.id);
          applyKeyboardTheme(theme.id);
          playAppSfx("click");
          syncRobyVisualsAndTriggers();
          renderBackpackModal();
        });
      }
      dom.backpackThemesGrid.appendChild(card);
    });
  }

  if (dom.backpackSoundsGrid) {
    dom.backpackSoundsGrid.innerHTML = "";
    SOUND_PACK_REWARDS.forEach((sp) => {
      const unlocked = sp.id === "classic" || unlockedSet.has(sp.id);
      const isEquipped = (equipped.soundPack || "classic") === sp.id;
      const card = document.createElement("button");
      card.type = "button";
      card.className =
        `backpack-reward-card${unlocked ? " is-unlocked" : " is-locked"}${isEquipped ? " is-equipped" : ""}`;
      card.disabled = !unlocked;
      card.dataset.soundPackId = sp.id;
      card.innerHTML =
        `<div class="reward-card-top">` +
          `<span class="reward-card-icon">${unlocked ? sp.icon : "🔒"}</span>` +
          `<span class="reward-card-slot">Sonido</span>` +
        `</div>` +
        `<div class="reward-card-name">${sp.name}</div>` +
        `<div class="reward-card-meta">${unlocked ? (isEquipped ? "✅ Activo (clic: probar)" : "🎵 Activar y probar") : sp.ruleText}</div>`;

      if (unlocked) {
        card.addEventListener("click", () => {
          setEquippedReward("soundPack", sp.id);
          playSfx("good", true, sp.id);
          syncRobyVisualsAndTriggers();
          renderBackpackModal();
        });
      }
      dom.backpackSoundsGrid.appendChild(card);
    });
  }

  if (dom.backpackArcadeBadgesGrid) {
    const earnedSet = new Set(progress.arcadeStats?.badges || []);
    dom.backpackArcadeBadgesGrid.innerHTML = "";
    ARCADE_BADGES.forEach((badge) => {
      const unlocked = earnedSet.has(badge.id) || unlockedSet.has(badge.id);
      const isEquipped = equipped.flair === badge.id;
      const card = document.createElement("button");
      card.type = "button";
      card.className =
        `backpack-reward-card${unlocked ? " is-unlocked" : " is-locked"}${isEquipped ? " is-equipped" : ""}`;
      card.disabled = !unlocked;
      card.innerHTML =
        `<div class="reward-card-top">` +
          `<span class="reward-card-icon">${unlocked ? badge.icon : "🔒"}</span>` +
          `<span class="reward-card-slot">Arcade</span>` +
        `</div>` +
        `<div class="reward-card-name">${badge.name}</div>` +
        `<div class="reward-card-meta">${unlocked ? (isEquipped ? "✅ Equipada" : "✨ Equipar insignia") : badge.ruleText}</div>`;

      if (unlocked) {
        card.addEventListener("click", () => {
          playAppSfx("click");
          setEquippedReward("flair", badge.id);
          syncRobyVisualsAndTriggers();
          renderBackpackModal();
        });
      }
      dom.backpackArcadeBadgesGrid.appendChild(card);
    });
  }
}

function openBackpackModal() {
  playAppSfx("click");
  if (state.gameStarted && !state.isPaused) {
    state.isPaused = true;
    pausePpmClock();
    if (state.arcadeMode) arcadeController?.pause();
    clearIdleTimer();
  }
  renderBackpackModal();
  dom.backpackModal?.classList.remove("hidden");
}

function closeBackpackModal() {
  playAppSfx("click");
  dom.backpackModal?.classList.add("hidden");
  resumeGameplayIfClear();
}

// =============================================================================
// 👥 PERFILES LOCALES (HASTA 3)
// =============================================================================
function applyActiveProfileToApp() {
  if (arcadeController?.isActive()) arcadeController.stop({ silent: true });
  exitArcadeModeUI();

  state.gameStarted = false;
  state.isPaused = true;
  state.practiceMode = false;
  state.practicePool = [];
  state.practiceTargetKeys = [];
  state.customMode = false;
  state.customPack = null;
  state.customPool = [];

  const progress = getProgress();
  const maxIdx = Math.max(0, Math.min(STAGE_SEQUENCE.length - 1, Number(progress.unlockedStageIndex) || 0));
  const stageId = STAGE_SEQUENCE[maxIdx] || "1-1";
  syncStageMetadata(stageId);
  state.activePlayingDifficulty = stageId;

  resetRoundMetrics();
  syncProfilePillUI();
  initLevelSelects();
  updateDifficultyDescriptions();
  syncKeyboardForCurrentMode();
  updateStats();
  updateRobyBeltUI({ mascotBeltTag: dom.mascotBeltTag, startRobyRank: dom.startRobyRank });
  syncRobyVisualsAndTriggers();
  refreshMap();
  updateStageLessonInfo(stageId, false);
  setNewWord();
}

function renderProfilesModal() {
  if (!dom.profilesList) return;
  const summary = getProfilesSummary();
  dom.profilesList.innerHTML = "";

  summary.profiles.forEach((p) => {
    const beltName = ROBY_BELTS[p.currentBelt]?.name || "Cinturón Blanco";
    const card = document.createElement("div");
    card.className = `profile-card${p.isActive ? " is-active" : ""}`;

    if (state.editingProfileId === p.id) {
      card.innerHTML =
        `<div class="profile-card-main" style="flex:1">` +
          `<span class="profile-card-avatar">${escapeHtml(p.avatar)}</span>` +
          `<input type="text" class="feature-input profile-rename-input" maxlength="16" value="${escapeHtml(p.name)}" aria-label="Nuevo nombre del perfil" />` +
        `</div>` +
        `<div class="profile-card-actions">` +
          `<button type="button" class="feature-primary-btn save-rename-btn">💾</button>` +
          `<button type="button" class="feature-mini-btn cancel-rename-btn">✖</button>` +
        `</div>`;

      const input = card.querySelector(".profile-rename-input");
      card.querySelector(".save-rename-btn")?.addEventListener("click", () => {
        playAppSfx("click");
        updateProfileDetails(p.id, { name: input?.value || p.name });
        state.editingProfileId = null;
        syncProfilePillUI();
        renderProfilesModal();
      });
      card.querySelector(".cancel-rename-btn")?.addEventListener("click", () => {
        state.editingProfileId = null;
        renderProfilesModal();
      });
    } else {
      card.innerHTML =
        `<div class="profile-card-main">` +
          `<span class="profile-card-avatar">${escapeHtml(p.avatar)}</span>` +
          `<div class="profile-card-info">` +
            `<strong>${escapeHtml(p.name)} ${p.isActive ? "✅" : ""}</strong>` +
            `<small>⭐ ${p.totalStars}/96 · ${beltName} · 👤 ${escapeHtml(p.playerName)}</small>` +
          `</div>` +
        `</div>` +
        `<div class="profile-card-actions">` +
          `${p.isActive ? "" : `<button type="button" class="feature-mini-btn switch-profile-btn">Activar</button>`}` +
          `<button type="button" class="feature-mini-btn rename-profile-btn" title="Renombrar">✏️</button>` +
          `${summary.profiles.length > 1 ? `<button type="button" class="feature-mini-btn is-danger delete-profile-btn" title="Eliminar perfil">🗑️</button>` : ""}` +
        `</div>`;

      card.querySelector(".switch-profile-btn")?.addEventListener("click", () => {
        playAppSfx("click");
        switchProfile(p.id);
        applyActiveProfileToApp();
        renderProfilesModal();
      });
      card.querySelector(".rename-profile-btn")?.addEventListener("click", () => {
        playAppSfx("click");
        state.editingProfileId = p.id;
        renderProfilesModal();
      });
      card.querySelector(".delete-profile-btn")?.addEventListener("click", () => {
        playAppSfx("click");
        deleteProfile(p.id);
        applyActiveProfileToApp();
        renderProfilesModal();
      });
    }

    dom.profilesList.appendChild(card);
  });

  const canAdd = summary.profiles.length < summary.maxProfiles;
  if (dom.profileCreateForm) {
    dom.profileCreateForm.classList.toggle("hidden", !canAdd);
  }
}

function openProfilesModal() {
  playAppSfx("click");
  state.editingProfileId = null;
  if (state.gameStarted && !state.isPaused) {
    state.isPaused = true;
    pausePpmClock();
    clearIdleTimer();
  }
  renderProfilesModal();
  dom.profilesModal?.classList.remove("hidden");
}

function closeProfilesModal() {
  playAppSfx("click");
  dom.profilesModal?.classList.add("hidden");
  resumeGameplayIfClear();
}

// =============================================================================
// 📊 RADIOGRAFÍA DE PROGRESO (SPRINT 3)
// =============================================================================
function openAnalyticsModal() {
  playAppSfx("click");
  if (state.gameStarted && !state.isPaused) {
    state.isPaused = true;
    pausePpmClock();
    clearIdleTimer();
  }

  renderAnalyticsModal({
    containerEls: {
      heatmapEl: dom.analyticsHeatmap,
      fingersEl: dom.analyticsFingers,
      chartEl: dom.analyticsChart,
      summaryEl: dom.analyticsSummary,
      trainWeakestBtn: dom.trainWeakestBtn
    },
    keyStats: getKeyStats(),
    sessionHistory: getSessionHistory(),
    onTrainWeakest: (weakestKeys) => {
      closeAnalyticsModal();
      startMagicPractice(weakestKeys);
    }
  });

  dom.analyticsModal?.classList.remove("hidden");
}

function closeAnalyticsModal() {
  playAppSfx("click");
  dom.analyticsModal?.classList.add("hidden");
  resumeGameplayIfClear();
}

// =============================================================================
// 📝 MIS TEXTOS PERSONALIZADOS (SPRINT 4)
// =============================================================================
function updateCustomEditorPreview() {
  if (!dom.customPackPreviewCount || !dom.customPackBody || !dom.customPackSplit) return;
  const items = splitCustomText(dom.customPackBody.value, dom.customPackSplit.value);
  dom.customPackPreviewCount.textContent = `${items.length} ${items.length === 1 ? "elemento listo" : "elementos listos"}`;
}

function loadPackIntoCustomEditor(pack) {
  if (!dom.customPackId) return;
  dom.customPackId.value = pack?.id || "";
  if (dom.customPackTitle) dom.customPackTitle.value = pack?.title || "";
  if (dom.customPackIcon) dom.customPackIcon.value = pack?.icon || "📝";
  if (dom.customPackSplit) dom.customPackSplit.value = pack?.splitMode === "paragraphs" ? "paragraphs" : "lines";
  if (dom.customPackBody) dom.customPackBody.value = pack?.rawText || "";
  updateCustomEditorPreview();
}

function triggerJsonDownload(filename, jsonString) {
  const blob = new Blob([jsonString], { type: "application/json;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 500);
}

function renderCustomTextsList() {
  if (!dom.customTextsList) return;
  const packs = ensureSeededCustomPacks();
  const activeEditId = dom.customPackId?.value || "";
  dom.customTextsList.innerHTML = "";

  packs.forEach((pack) => {
    const count = Array.isArray(pack.items) ? pack.items.length : 0;
    const card = document.createElement("div");
    card.className = `custom-pack-card${activeEditId === pack.id ? " is-editing" : ""}`;
    card.innerHTML =
      `<div class="custom-pack-head">` +
        `<span class="custom-pack-title">${escapeHtml(pack.icon)} ${escapeHtml(pack.title)}</span>` +
        `<span class="custom-pack-meta">${count} ítems</span>` +
      `</div>` +
      `<div class="custom-pack-actions">` +
        `<button type="button" class="feature-mini-btn custom-play-btn">▶ Jugar</button>` +
        `<button type="button" class="feature-mini-btn custom-edit-btn">✏️ Editar</button>` +
        `<button type="button" class="feature-mini-btn custom-dup-btn">📋 Duplicar</button>` +
        `<button type="button" class="feature-mini-btn custom-exp-btn">📤 JSON</button>` +
        `<button type="button" class="feature-mini-btn is-danger custom-del-btn">🗑️</button>` +
      `</div>`;

    card.querySelector(".custom-play-btn")?.addEventListener("click", () => startCustomPack(pack));
    card.querySelector(".custom-edit-btn")?.addEventListener("click", () => {
      playAppSfx("click");
      loadPackIntoCustomEditor(pack);
      renderCustomTextsList();
    });
    card.querySelector(".custom-dup-btn")?.addEventListener("click", () => {
      playAppSfx("click");
      const res = duplicateCustomPack(pack.id);
      if (res.ok && res.pack) {
        loadPackIntoCustomEditor(res.pack);
      }
      renderCustomTextsList();
    });
    card.querySelector(".custom-exp-btn")?.addEventListener("click", () => {
      playAppSfx("click");
      const slug = pack.title.toLowerCase().replace(/[^a-z0-9]+/gi, "-").replace(/^-|-$/g, "") || "texto";
      triggerJsonDownload(`${slug}.json`, exportPackToJson(pack));
    });
    card.querySelector(".custom-del-btn")?.addEventListener("click", () => {
      playAppSfx("click");
      deleteCustomPack(pack.id);
      if (dom.customPackId?.value === pack.id) {
        loadPackIntoCustomEditor(null);
      }
      renderCustomTextsList();
    });

    dom.customTextsList.appendChild(card);
  });
}

function openCustomTextsModal() {
  playAppSfx("click");
  if (state.gameStarted && !state.isPaused) {
    state.isPaused = true;
    pausePpmClock();
    clearIdleTimer();
  }
  const packs = ensureSeededCustomPacks();
  if (!dom.customPackId?.value && packs.length > 0 && !dom.customPackBody?.value) {
    loadPackIntoCustomEditor(packs[0]);
  } else {
    updateCustomEditorPreview();
  }
  renderCustomTextsList();
  dom.customTextsModal?.classList.remove("hidden");
}

function closeCustomTextsModal() {
  playAppSfx("click");
  dom.customTextsModal?.classList.add("hidden");
  resumeGameplayIfClear();
}

// =============================================================================
// 🕹️ ARCADE DE ROBY (SPRINT 5)
// =============================================================================
function getUnlockedArcadePools() {
  const progress = getProgress();
  const maxIdx = Math.max(0, Math.min(STAGE_SEQUENCE.length - 1, Number(progress.unlockedStageIndex) || 0));
  const playerName = getPlayerName();
  const charsSet = new Set();
  const words = [];

  for (let i = 0; i <= maxIdx; i++) {
    const stId = STAGE_SEQUENCE[i];
    const st = STAGES[stId];
    if (!st) continue;
    (st.allowedKeys || []).forEach((k) => {
      if (typeof k === "string" && k.length === 1 && k !== "\n") {
        charsSet.add(k);
      }
    });
    getCurrentWordList(stId, playerName).forEach((w) => {
      if (w) words.push(w);
    });
  }

  return {
    unlockedChars: Array.from(charsSet),
    unlockedWords: words
  };
}

function renderArcadeModal() {
  if (!dom.arcadeGamesGrid) return;
  const progress = getProgress();
  const records = progress.arcadeStats?.records || {};
  const badgesSet = new Set(progress.arcadeStats?.badges || []);

  if (dom.arcadePaceSuave) dom.arcadePaceSuave.classList.toggle("is-active", state.arcadePace === "suave");
  if (dom.arcadePaceTurbo) dom.arcadePaceTurbo.classList.toggle("is-active", state.arcadePace === "turbo");

  dom.arcadeGamesGrid.innerHTML = "";
  ARCADE_GAMES.forEach((game) => {
    const unlocked = isArcadeGameUnlocked(game, progress.unlockedStageIndex, progress.stageStars);
    const bestScore = records[game.id] || 0;
    const hasBadge = badgesSet.has(game.badgeId);
    const card = document.createElement("div");
    card.className = `arcade-game-card${unlocked ? "" : " is-locked"}`;
    card.dataset.gameId = game.id;
    card.innerHTML =
      `<div>` +
        `<div class="arcade-card-icon">${unlocked ? game.icon : "🔒"}</div>` +
        `<div class="arcade-card-title">${escapeHtml(game.title)}</div>` +
        `<p class="arcade-card-desc">${escapeHtml(game.desc)}</p>` +
      `</div>` +
      `<div>` +
        `<div class="arcade-card-stats">` +
          `<span>🏆 Récord: ${bestScore}</span>` +
          `<span>${hasBadge ? "✅ Insignia lograda" : `🎯 Meta: ${game.targetScore} ${game.unitLabel}`}</span>` +
        `</div>` +
        `<div style="margin-top:8px">` +
          `${unlocked
            ? `<button type="button" class="feature-primary-btn arcade-play-btn">▶ Jugar 60s</button>`
            : `<span class="custom-pack-meta">Supera el Mundo ${game.minWorld} (${game.minWorld}-4) para desbloquear</span>`}` +
        `</div>` +
      `</div>`;

    card.querySelector(".arcade-play-btn")?.addEventListener("click", () => {
      startArcadeGame(game.id);
    });

    dom.arcadeGamesGrid.appendChild(card);
  });
}

function startArcadeGame(gameId) {
  const progress = getProgress();
  const meta = ARCADE_GAMES.find((g) => g.id === gameId) || ARCADE_GAMES[0];
  if (!isArcadeGameUnlocked(meta, progress.unlockedStageIndex, progress.stageStars)) {
    playAppSfx("error");
    return;
  }

  playAppSfx("click");
  state.practiceMode = false;
  state.customMode = false;
  resetRoundMetrics();
  state.gameStarted = true;
  state.isPaused = false;
  state.lastArcadeGameId = meta.id;

  if (dom.startKeyboardSelect) state.keyboardType = dom.startKeyboardSelect.value;
  if (dom.keyboardSelect) dom.keyboardSelect.value = state.keyboardType;

  enterArcadeModeUI(meta);
  syncKeyboardForCurrentMode();
  dom.arcadeModal?.classList.add("hidden");
  dom.startScreen?.classList.add("hidden");
  dom.levelCompleteEl?.classList.add("hidden");
  clearIdleTimer();

  setMascotMood("happy", `${meta.icon} ¡Modo Arcade: ${meta.title}! Sin presiones durante 60 segundos.`, false, true);

  const { unlockedChars, unlockedWords } = getUnlockedArcadePools();
  arcadeController?.start({
    gameId: meta.id,
    pace: state.arcadePace,
    unlockedChars,
    unlockedWords,
    durationSec: 60
  });
  document.activeElement?.blur?.();
}

function openArcadeModal() {
  playAppSfx("click");
  if (state.gameStarted && !state.isPaused) {
    state.isPaused = true;
    pausePpmClock();
    clearIdleTimer();
  }
  renderArcadeModal();
  dom.arcadeModal?.classList.remove("hidden");
}

function closeArcadeModal() {
  playAppSfx("click");
  dom.arcadeModal?.classList.add("hidden");
  resumeGameplayIfClear();
}

function startGame() {
  playAppSfx("click");
  if (arcadeController?.isActive()) arcadeController.stop({ silent: true });
  exitArcadeModeUI();

  state.practiceMode = false;
  state.practicePool = [];
  state.practiceTargetKeys = [];
  state.customMode = false;
  state.customPack = null;
  state.customPool = [];

  syncStageMetadata(dom.startDifficultySelect.value);
  state.activePlayingDifficulty = state.difficulty;
  state.keyboardType = dom.startKeyboardSelect.value;
  if (dom.difficultySelect) dom.difficultySelect.value = state.difficulty;
  if (dom.keyboardSelect) dom.keyboardSelect.value = state.keyboardType;

  resetRoundMetrics();
  state.gameStarted = true;
  state.isPaused = false;

  updateDifficultyDescriptions();
  syncKeyboardForCurrentMode();
  dom.startScreen?.classList.add("hidden");
  updateStageLessonInfo(state.difficulty, false);
  setNewWord();
  startPPMTimer();
  updateStats();
  document.activeElement?.blur?.();
}

function resetAllProgress() {
  const confirmed = confirm(
    "¿Seguro que quieres reiniciar todo tu progreso y empezar desde el principio? Roby volverá al Cinturón Blanco."
  );
  if (!confirmed) return;

  if (arcadeController?.isActive()) arcadeController.stop({ silent: true });
  exitArcadeModeUI();
  resetStoredProgress();
  state.practiceMode = false;
  state.practicePool = [];
  state.practiceTargetKeys = [];
  state.customMode = false;
  state.customPack = null;
  state.customPool = [];
  syncStageMetadata("1-1");
  state.activePlayingDifficulty = "1-1";
  if (dom.startDifficultySelect) dom.startDifficultySelect.value = "1-1";
  if (dom.difficultySelect) dom.difficultySelect.value = "1-1";

  refreshMap();
  updateRobyBeltUI({ mascotBeltTag: dom.mascotBeltTag, startRobyRank: dom.startRobyRank });
  syncRobyVisualsAndTriggers();
  updateLevelSelectLabels([dom.startDifficultySelect, dom.difficultySelect]);
  syncKeyboardForCurrentMode();
  updateStats();
  updateDifficultyDescriptions();
  updateStageLessonInfo(state.difficulty, false);

  setMascotMood("happy", "¡Progreso reiniciado! ¡Vamos a divertirnos y aprender desde el principio!", true);
  playAppSfx("click");
}

function bindEvents() {
  window.addEventListener("keydown", handleKeydown);
  dom.nextLevelBtn?.addEventListener("click", hideLevelCompleteAndNext);
  dom.retryLevelBtn?.addEventListener("click", retryCurrentLevel);

  dom.mapBtn?.addEventListener("click", () => {
    playAppSfx("click");
    if (arcadeController?.isActive()) {
      arcadeController.stop({ silent: true });
      exitArcadeModeUI();
      state.gameStarted = false;
    }
    state.isPaused = true;
    pausePpmClock();
    clearIdleTimer();
    if (state.gameStarted && !state.customMode && !state.practiceMode) {
      state.activePlayingDifficulty = state.difficulty;
    }
    dom.startScreen?.classList.remove("hidden");
    refreshMap();
    updateRobyBeltUI({ mascotBeltTag: dom.mascotBeltTag, startRobyRank: dom.startRobyRank });
    setMascotMood("happy", "¡Aquí tienes el mapa de aventuras! Elige un mundo para explorar.", false);
  });

  dom.resumeGameBtn?.addEventListener("click", resumeCurrentGame);

  dom.startScreen?.addEventListener("click", (e) => {
    if (e.target === dom.startScreen && state.gameStarted) {
      resumeCurrentGame();
    }
  });

  window.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (dom.profilesModal && !dom.profilesModal.classList.contains("hidden")) {
      closeProfilesModal();
    } else if (dom.analyticsModal && !dom.analyticsModal.classList.contains("hidden")) {
      closeAnalyticsModal();
    } else if (dom.customTextsModal && !dom.customTextsModal.classList.contains("hidden")) {
      closeCustomTextsModal();
    } else if (dom.arcadeModal && !dom.arcadeModal.classList.contains("hidden")) {
      closeArcadeModal();
    } else if (dom.backpackModal && !dom.backpackModal.classList.contains("hidden")) {
      closeBackpackModal();
    } else if (dom.settingsPanel && !dom.settingsPanel.classList.contains("hidden")) {
      playAppSfx("click");
      dom.settingsPanel.classList.add("hidden");
      resumeGameplayIfClear();
    } else if (state.gameStarted && dom.startScreen && !dom.startScreen.classList.contains("hidden")) {
      resumeCurrentGame();
    }
  });

  // Nombre de explorador {NOMBRE} en cabecera del mapa
  dom.playerNameInput?.addEventListener("input", (e) => {
    const raw = e.target.value.trim();
    if (raw) {
      const saved = setPlayerName(raw);
      if (dom.startGreetingName) dom.startGreetingName.textContent = saved;
    }
  });
  dom.playerNameInput?.addEventListener("blur", (e) => {
    const saved = setPlayerName(e.target.value || "Explorador");
    e.target.value = saved;
    if (dom.startGreetingName) dom.startGreetingName.textContent = saved;
    updateStageLessonInfo(state.difficulty, false);
  });

  dom.resetProgressBtn?.addEventListener("click", resetAllProgress);

  dom.settingsBtn?.addEventListener("click", () => {
    playAppSfx("click");
    if (state.gameStarted && !state.isPaused) {
      state.isPaused = true;
      pausePpmClock();
      if (state.arcadeMode) arcadeController?.pause();
      clearIdleTimer();
    }
    dom.settingsPanel?.classList.remove("hidden");
  });

  const closeSettingsPanel = () => {
    playAppSfx("click");
    dom.settingsPanel?.classList.add("hidden");
    resumeGameplayIfClear();
  };

  dom.closeSettingsBtn?.addEventListener("click", closeSettingsPanel);
  dom.settingsPanel?.addEventListener("click", (e) => {
    if (e.target === dom.settingsPanel) closeSettingsPanel();
  });

  dom.zoomToggleBtn?.addEventListener("click", () => {
    playAppSfx("click");
    cycleTextScale();
  });

  dom.accessibilityTextSize?.addEventListener("change", (e) => {
    playAppSfx("click");
    applyTextScale(e.target.value);
  });

  dom.testVoiceBtn?.addEventListener("click", () => {
    playAppSfx("click");
    speakText("¡Hola! Soy Roby. ¿Te gusta cómo suena mi voz para aprender a escribir?");
  });

  dom.soundToggleBtn?.addEventListener("click", () => {
    state.soundEnabled = !state.soundEnabled;
    updateOptionButtons();
    if (state.soundEnabled) playAppSfx("click");
  });

  dom.voiceToggleBtn?.addEventListener("click", () => {
    const nextEnabled = !isVoiceEnabled();
    setVoiceEnabled(nextEnabled);
    updateOptionButtons();
    playAppSfx("click");
    if (nextEnabled) speakText("¡Voz de Roby activada!");
  });

  dom.mascotSpeakBtn?.addEventListener("click", () => {
    playAppSfx("click");
    speakText(getCurrentSpeechMessage() || "¡Hola! Soy Roby.");
  });

  dom.mascotAvatar?.addEventListener("click", () => {
    playAppSfx("click");
    handleMascotClick();
  });

  dom.tipToggleBtn?.addEventListener("click", () => {
    if (!dom.mascotTipBar) return;
    playAppSfx("click");
    const isCollapsed = dom.mascotTipBar.classList.toggle("is-collapsed");
    dom.tipToggleBtn.setAttribute("aria-expanded", String(!isCollapsed));
  });

  dom.mascotTipBar?.addEventListener("click", () => {
    playAppSfx("click");
    cycleRobyTip(true);
  });

  dom.tipNextBtn?.addEventListener("click", (e) => {
    e.stopPropagation();
    playAppSfx("click");
    if (dom.mascotTipBar?.classList.contains("is-collapsed")) {
      dom.mascotTipBar.classList.remove("is-collapsed");
      dom.tipToggleBtn?.setAttribute("aria-expanded", "true");
    }
    cycleRobyTip(true);
  });

  dom.difficultySelect?.addEventListener("change", applyDifficulty);
  dom.startDifficultySelect?.addEventListener("change", () => {
    syncStageMetadata(dom.startDifficultySelect.value);
    if (dom.difficultySelect) dom.difficultySelect.value = state.difficulty;
    updateDifficultyDescriptions();
    syncKeyboardForCurrentMode();
    updateStats();
    refreshMap();
  });

  dom.keyboardSelect?.addEventListener("change", () => {
    state.keyboardType = dom.keyboardSelect.value;
    if (dom.startKeyboardSelect) dom.startKeyboardSelect.value = state.keyboardType;
    syncKeyboardForCurrentMode();
  });

  dom.startKeyboardSelect?.addEventListener("change", () => {
    state.keyboardType = dom.startKeyboardSelect.value;
    if (dom.keyboardSelect) dom.keyboardSelect.value = state.keyboardType;
    syncKeyboardForCurrentMode();
  });

  dom.startGameBtn?.addEventListener("click", startGame);
  dom.magicPracticeBtn?.addEventListener("click", () => startMagicPractice(null));
  dom.postPracticeBtn?.addEventListener("click", () => startMagicPractice(null));

  // Mochila
  dom.openBackpackBtn?.addEventListener("click", openBackpackModal);
  dom.closeBackpackBtn?.addEventListener("click", closeBackpackModal);
  dom.backpackModal?.addEventListener("click", (e) => {
    if (e.target === dom.backpackModal) closeBackpackModal();
  });

  dom.equipWorldRewardBtn?.addEventListener("click", () => {
    const rw = state.lastUnlockedEquipReward;
    if (!rw) return;
    playAppSfx("click");
    const slotKey = rw.slot === "badge" ? "flair" : rw.slot;
    setEquippedReward(slotKey, rw.id);
    syncRobyVisualsAndTriggers();
    if (dom.equipWorldRewardBtn) {
      dom.equipWorldRewardBtn.textContent = `✅ ${rw.name} equipado`;
      dom.equipWorldRewardBtn.disabled = true;
    }
  });

  // Perfiles
  dom.profileSwitcherBtn?.addEventListener("click", openProfilesModal);
  dom.closeProfilesBtn?.addEventListener("click", closeProfilesModal);
  dom.profilesModal?.addEventListener("click", (e) => {
    if (e.target === dom.profilesModal) closeProfilesModal();
  });
  dom.newProfileAvatarPicker?.addEventListener("click", (e) => {
    const btn = e.target.closest(".avatar-choice");
    if (!btn) return;
    playAppSfx("click");
    state.selectedNewAvatar = btn.dataset.avatar || "🦊";
    dom.newProfileAvatarPicker.querySelectorAll(".avatar-choice").forEach((b) => {
      b.classList.toggle("is-selected", b === btn);
    });
  });
  dom.profileCreateForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const rawName = dom.newProfileName?.value.trim() || "";
    if (!rawName) return;
    playAppSfx("click");
    const res = createProfile(rawName, state.selectedNewAvatar, rawName);
    if (res.ok) {
      if (dom.newProfileName) dom.newProfileName.value = "";
      applyActiveProfileToApp();
      renderProfilesModal();
    }
  });

  // Radiografía de Progreso
  dom.openAnalyticsBtn?.addEventListener("click", openAnalyticsModal);
  dom.closeAnalyticsBtn?.addEventListener("click", closeAnalyticsModal);
  dom.analyticsModal?.addEventListener("click", (e) => {
    if (e.target === dom.analyticsModal) closeAnalyticsModal();
  });

  // Mis Textos
  dom.openCustomTextsBtn?.addEventListener("click", openCustomTextsModal);
  dom.closeCustomTextsBtn?.addEventListener("click", closeCustomTextsModal);
  dom.customTextsModal?.addEventListener("click", (e) => {
    if (e.target === dom.customTextsModal) closeCustomTextsModal();
  });
  dom.newCustomPackBtn?.addEventListener("click", () => {
    playAppSfx("click");
    loadPackIntoCustomEditor(null);
    renderCustomTextsList();
  });
  dom.customPackBody?.addEventListener("input", updateCustomEditorPreview);
  dom.customPackSplit?.addEventListener("change", updateCustomEditorPreview);
  dom.customTextForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    playAppSfx("click");
    const res = upsertCustomPack({
      id: dom.customPackId?.value || undefined,
      title: dom.customPackTitle?.value,
      icon: dom.customPackIcon?.value,
      splitMode: dom.customPackSplit?.value,
      rawText: dom.customPackBody?.value
    });
    if (res.ok && res.pack) {
      loadPackIntoCustomEditor(res.pack);
      renderCustomTextsList();
    }
  });
  dom.playEditorPackBtn?.addEventListener("click", () => {
    const res = upsertCustomPack({
      id: dom.customPackId?.value || undefined,
      title: dom.customPackTitle?.value,
      icon: dom.customPackIcon?.value,
      splitMode: dom.customPackSplit?.value,
      rawText: dom.customPackBody?.value
    });
    if (res.ok && res.pack) {
      loadPackIntoCustomEditor(res.pack);
      renderCustomTextsList();
      startCustomPack(res.pack);
    }
  });
  dom.importCustomPackBtn?.addEventListener("click", () => {
    playAppSfx("click");
    dom.importCustomPackFile?.click();
  });
  dom.importCustomPackFile?.addEventListener("change", async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const jsonText = await file.text();
      const parsed = parseImportedPackJson(jsonText);
      if (parsed.ok && parsed.pack) {
        const res = upsertCustomPack(parsed.pack);
        if (res.ok && res.pack) {
          loadPackIntoCustomEditor(res.pack);
          renderCustomTextsList();
        }
      } else {
        setMascotMood("thinking", parsed.error || "No se pudo importar el archivo JSON.", false);
      }
    } catch {
      setMascotMood("thinking", "Error leyendo el archivo JSON seleccionado.", false);
    } finally {
      e.target.value = "";
    }
  });

  // Arcade
  dom.openArcadeBtn?.addEventListener("click", openArcadeModal);
  dom.closeArcadeBtn?.addEventListener("click", closeArcadeModal);
  dom.arcadeModal?.addEventListener("click", (e) => {
    if (e.target === dom.arcadeModal) closeArcadeModal();
  });
  dom.arcadePaceSuave?.addEventListener("click", () => {
    playAppSfx("click");
    state.arcadePace = "suave";
    arcadeController?.setPace("suave");
    renderArcadeModal();
  });
  dom.arcadePaceTurbo?.addEventListener("click", () => {
    playAppSfx("click");
    state.arcadePace = "turbo";
    arcadeController?.setPace("turbo");
    renderArcadeModal();
  });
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

  arcadeController = createArcadeController({
    stageEl: dom.arcadeStage,
    onPromptTarget: (nextChar, pendingAccent) => {
      if (!state.arcadeMode) return;
      updateFingerGuide(nextChar, pendingAccent);
      highlightTargetKey(nextChar, pendingAccent);
    },
    onPlaySfx: (type) => playAppSfx(type),
    onFinish: handleArcadeFinish
  });

  const initialProgress = getProgress();
  const initialIdx = Math.max(
    0,
    Math.min(STAGE_SEQUENCE.length - 1, Number(initialProgress.unlockedStageIndex) || 0)
  );
  const initialKey = STAGE_SEQUENCE[initialIdx] || "1-1";
  syncStageMetadata(initialKey);
  state.activePlayingDifficulty = initialKey;
  state.wordsGoal = getWordsGoalForLevel(state.difficulty);

  applyTextScale(state.currentTextScale);
  syncProfilePillUI();
  initLevelSelects();
  if (dom.startKeyboardSelect) dom.startKeyboardSelect.value = state.keyboardType;
  if (dom.keyboardSelect) dom.keyboardSelect.value = state.keyboardType;

  updateOptionButtons();
  syncKeyboardForCurrentMode();
  updateStats();
  updateDifficultyDescriptions();
  updateLevelSelectLabels([dom.startDifficultySelect, dom.difficultySelect]);
  updateRobyBeltUI({ mascotBeltTag: dom.mascotBeltTag, startRobyRank: dom.startRobyRank });
  syncRobyVisualsAndTriggers();
  refreshMap();
  updateStageLessonInfo(state.difficulty, false);
  setNewWord();

  initVirtualKeyboardClicks({
    onInput: handleKeydown,
    onModifierClick: () => playAppSfx("click")
  });

  bindEvents();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}
