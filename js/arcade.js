// =============================================================================
// ZONA ARCADE (SPRINT 5): 3 MINIJUEGOS DE 60s NO PUNITIVOS CON GUÍA ACTIVA
// =============================================================================

import {
  getAccentedChar,
  getDiaeresisChar,
  getGraveChar,
  getShiftNumberChar,
  hasAccent,
  hasDiaeresis,
  hasGraveAccent
} from "./keyboard.js";

/** Catálogo oficial de minijuegos Arcade de 60 segundos. */
export const ARCADE_GAMES = [
  {
    id: "balloons",
    title: "Globos de Letras",
    icon: "🎈",
    minWorld: 1,
    minUnlockedStageIndex: 4,
    targetScore: 18,
    badgeId: "arcade-balloons",
    unitLabel: "globos",
    desc: "Explota los globos flotantes pulsando sus letras antes de que suban del todo."
  },
  {
    id: "bridge",
    title: "Repara el Puente de Roby",
    icon: "🌉",
    minWorld: 3,
    minUnlockedStageIndex: 12,
    targetScore: 10,
    badgeId: "arcade-bridge",
    unitLabel: "tablones",
    desc: "Completa palabras para colocar tablones y ayudar a Roby a cruzar hasta el castillo."
  },
  {
    id: "meteors",
    title: "Lluvia de Meteoritos",
    icon: "☄️",
    minWorld: 5,
    minUnlockedStageIndex: 20,
    targetScore: 12,
    badgeId: "arcade-meteors",
    unitLabel: "meteoritos",
    desc: "Escribe las palabras de los meteoritos para lanzar rayos protectores desde la nave."
  }
];

const ARCADE_FALLBACK_CHARS = ["f", "j", "d", "k", "s", "l", "a", "ñ"];
const ARCADE_BALLOON_PALETTE = [
  { bg: "linear-gradient(145deg, #ff7eb3, #f43f5e)", border: "#e11d48" },
  { bg: "linear-gradient(145deg, #60a5fa, #2563eb)", border: "#1d4ed8" },
  { bg: "linear-gradient(145deg, #4ade80, #16a34a)", border: "#15803d" },
  { bg: "linear-gradient(145deg, #facc15, #ea580c)", border: "#c2410c" },
  { bg: "linear-gradient(145deg, #c084fc, #7c3aed)", border: "#6d28d9" }
];

function arcadeEscapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function arcadeRandomChoice(list) {
  if (!list || list.length === 0) return "";
  return list[Math.floor(Math.random() * list.length)];
}

/** Comprueba si un minijuego Arcade está desbloqueado según el progreso actual. */
export function isArcadeGameUnlocked(gameOrId, unlockedStageIndex = 0, stageStars = {}) {
  const game = typeof gameOrId === "string" ? ARCADE_GAMES.find((g) => g.id === gameOrId) : gameOrId;
  if (!game) return false;
  const bossStageId = `${game.minWorld}-4`;
  return (Number(unlockedStageIndex) || 0) >= game.minUnlockedStageIndex || (Number(stageStars?.[bossStageId]) || 0) > 0;
}

function arcadeBuildSafePools({ unlockedChars = [], unlockedWords = [] }) {
  const rawChars = Array.isArray(unlockedChars) ? unlockedChars.filter((c) => typeof c === "string" && c.length === 1) : [];
  const rawWords = Array.isArray(unlockedWords) ? unlockedWords.filter((w) => typeof w === "string") : [];

  const derivedChars = new Set(rawChars);
  if (derivedChars.size === 0) {
    rawWords.forEach((w) => {
      for (const ch of w) {
        if (ch !== "\n") derivedChars.add(ch);
      }
    });
  }
  if (derivedChars.size === 0) {
    ARCADE_FALLBACK_CHARS.forEach((ch) => derivedChars.add(ch));
  }

  const typeableChars = Array.from(derivedChars).filter((c) => c !== " " && c !== "\n");
  const safeChars = typeableChars.length > 0 ? typeableChars : [...ARCADE_FALLBACK_CHARS];

  // Construye lista de palabras cortas estrictamente dentro de las teclas desbloqueadas
  const wordCandidates = [];
  const seen = new Set();

  rawWords.forEach((raw) => {
    const tokens = raw
      .replace(/\{NOMBRE\}/g, "")
      .replace(/\n+/g, " ")
      .trim()
      .split(/\s+/)
      .filter(Boolean);
    tokens.forEach((rawToken) => {
      const token = rawToken.replace(/^[¡¿"'.,;:!?]+|[.,;:!?"]+$/g, "");
      if (token.length < 2 || token.length > 9) return;
      const allAllowed = [...token].every((ch) => derivedChars.has(ch));
      if (!allAllowed) return;
      if (!seen.has(token)) {
        seen.add(token);
        wordCandidates.push(token);
      }
    });
  });

  // Respaldo pedagógico si aún no hay palabras limpias suficientes
  if (wordCandidates.length < 6) {
    for (let i = 0; i < 14; i++) {
      const len = 3 + (i % 2);
      let synth = "";
      for (let j = 0; j < len; j++) {
        synth += safeChars[(i * 3 + j * 2) % safeChars.length];
      }
      if (!seen.has(synth)) {
        seen.add(synth);
        wordCandidates.push(synth);
      }
    }
  }

  return { chars: safeChars, words: wordCandidates };
}

function arcadeEnsureFallbackStyles() {
  if (typeof document === "undefined" || document.getElementById("arcade-fallback-styles")) return;
  const style = document.createElement("style");
  style.id = "arcade-fallback-styles";
  style.textContent = `
    :where(.arcade-shell) {
      display: flex; flex-direction: column; gap: 8px; width: 100%; height: 100%;
      min-height: 175px; max-height: 235px; box-sizing: border-box;
    }
    :where(.arcade-hud) {
      display: flex; align-items: center; justify-content: space-between; gap: 8px;
      padding: 4px 10px; border-radius: 12px; background: rgba(255, 255, 255, 0.88);
      border: 2px solid #bae6fd; font-size: 0.86rem; font-weight: 800; color: #0f172a;
      flex-shrink: 0;
    }
    :where(.arcade-hud-left, .arcade-hud-right) { display: flex; align-items: center; gap: 8px; flex-wrap: nowrap; }
    :where(.arcade-hud-pill) {
      display: inline-flex; align-items: center; gap: 4px; padding: 2px 9px;
      border-radius: 999px; background: #f0f9ff; border: 1px solid #bae6fd; font-size: 0.8rem;
    }
    :where(.arcade-hud-pill.is-timer-low) { background: #fef3c7; border-color: #f59e0b; color: #92400e; }
    :where(.arcade-hud-pill.is-combo) { background: #fff7ed; border-color: #fb923c; color: #c2410c; }
    :where(.arcade-exit-btn) {
      border: 1.5px solid #cbd5e1; background: #fff; color: #334155; border-radius: 999px;
      padding: 2px 10px; font-weight: 800; font-size: 0.78rem; cursor: pointer;
    }
    :where(.arcade-exit-btn:hover) { background: #fee2e2; border-color: #fda4af; color: #9f1239; }
    :where(.arcade-playfield) {
      position: relative; flex: 1 1 auto; min-height: 128px; width: 100%; overflow: hidden;
      border-radius: 16px; border: 2px solid #cbd5e1; background: linear-gradient(180deg, #e0f2fe 0%, #f0f9ff 100%);
      box-sizing: border-box;
    }
    :where(.arcade-playfield.mode-meteors) {
      background: radial-gradient(circle at 50% 25%, #1e293b 0%, #0f172a 100%);
      border-color: #334155; color: #f8fafc;
    }
    :where(.arcade-playfield.mode-bridge) {
      background: linear-gradient(180deg, #dbeafe 0%, #ecfeff 65%, #38bdf8 66%, #0284c7 100%);
      border-color: #7dd3fc; display: flex; flex-direction: column; justify-content: space-between; padding: 8px 12px;
    }
    :where(.arcade-balloon) {
      position: absolute; transform: translate(-50%, -50%); width: 46px; height: 54px;
      border-radius: 50% 50% 48% 48%; display: flex; align-items: center; justify-content: center;
      color: #fff; font-weight: 900; font-size: 1.25rem; text-shadow: 0 2px 4px rgba(0,0,0,0.3);
      border: 2.5px solid rgba(255,255,255,0.85); box-shadow: 0 6px 14px rgba(15,23,42,0.18);
      user-select: none; pointer-events: none; transition: transform 0.1s ease;
    }
    :where(.arcade-balloon::after) {
      content: ""; position: absolute; bottom: -14px; left: 50%; width: 2px; height: 14px;
      background: rgba(71, 85, 105, 0.5); transform: translateX(-50%);
    }
    :where(.arcade-balloon.is-target) {
      box-shadow: 0 0 0 4px #fde047, 0 8px 18px rgba(234, 179, 8, 0.45);
      transform: translate(-50%, -50%) scale(1.1); z-index: 4;
    }
    :where(.arcade-balloon.is-shake) { animation: arcadeShake 0.25s ease; }
    :where(.arcade-pop-fx) {
      position: absolute; transform: translate(-50%, -50%); font-weight: 900; font-size: 1.05rem;
      color: #ea580c; pointer-events: none; animation: arcadeFloatUp 0.42s ease forwards; z-index: 8;
    }
    :where(.arcade-bridge-word-card) {
      align-self: center; background: rgba(255,255,255,0.95); border: 2.5px solid #38bdf8;
      border-radius: 14px; padding: 6px 18px; display: inline-flex; align-items: center; gap: 4px;
      box-shadow: 0 6px 14px rgba(15,23,42,0.1); font-size: 1.55rem; font-weight: 900; letter-spacing: 0.04em;
    }
    :where(.arcade-word-char.is-done) { color: #16a34a; }
    :where(.arcade-word-char.is-current) {
      color: #0284c7; background: #e0f2fe; border-bottom: 3px solid #0284c7;
      border-radius: 4px; padding: 0 2px;
    }
    :where(.arcade-word-char.is-pending) { color: #334155; }
    :where(.arcade-bridge-track) {
      position: relative; height: 56px; display: flex; align-items: flex-end; justify-content: space-between;
      padding: 0 8px;
    }
    :where(.arcade-bridge-pier) { font-size: 1.55rem; z-index: 2; }
    :where(.arcade-bridge-planks) {
      flex: 1; display: flex; align-items: center; gap: 4px; margin: 0 8px 6px;
    }
    :where(.arcade-plank-slot) {
      flex: 1; height: 12px; border-radius: 4px; border: 2px dashed rgba(255,255,255,0.75);
      background: rgba(15, 23, 42, 0.14); transition: all 0.2s ease;
    }
    :where(.arcade-plank-slot.is-built) {
      border-style: solid; border-color: #92400e; background: linear-gradient(180deg, #f59e0b, #d97706);
      box-shadow: 0 2px 5px rgba(0,0,0,0.2);
    }
    :where(.arcade-bridge-roby) {
      position: absolute; bottom: 20px; font-size: 1.5rem; transition: left 0.3s ease; z-index: 3;
      transform: translateX(-50%);
    }
    :where(.arcade-meteor) {
      position: absolute; transform: translate(-50%, -50%); display: inline-flex; align-items: center;
      gap: 6px; padding: 4px 10px; border-radius: 999px; background: rgba(30, 41, 59, 0.92);
      border: 2px solid #64748b; box-shadow: 0 4px 12px rgba(0,0,0,0.35);
      font-weight: 900; font-size: 1.02rem; white-space: nowrap; pointer-events: none;
    }
    :where(.arcade-meteor.is-target) {
      border-color: #38bdf8; box-shadow: 0 0 0 3px rgba(56, 189, 248, 0.4), 0 6px 16px rgba(0,0,0,0.45);
      z-index: 4;
    }
    :where(.arcade-meteor .arcade-word-char.is-done) { color: #4ade80; }
    :where(.arcade-meteor .arcade-word-char.is-current) {
      color: #fde047; background: rgba(250, 204, 21, 0.18); border-bottom-color: #fde047;
    }
    :where(.arcade-meteor .arcade-word-char.is-pending) { color: #f8fafc; }
    :where(.arcade-ship) {
      position: absolute; bottom: 4px; left: 50%; transform: translateX(-50%);
      font-size: 1.65rem; z-index: 5; pointer-events: none;
    }
    :where(.arcade-shield-line) {
      position: absolute; left: 6%; right: 6%; bottom: 26px; height: 3px; border-radius: 999px;
      background: linear-gradient(90deg, transparent, rgba(56, 189, 248, 0.65), transparent);
      transition: box-shadow 0.2s ease, background 0.2s ease;
    }
    :where(.arcade-shield-line.is-ripple) {
      background: linear-gradient(90deg, transparent, #38bdf8, transparent);
      box-shadow: 0 0 12px #38bdf8;
    }
    :where(.arcade-laser-svg) {
      position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; z-index: 6;
    }
    @keyframes arcadeShake {
      0%, 100% { transform: translate(-50%, -50%) translateX(0); }
      25% { transform: translate(-50%, -50%) translateX(-6px); }
      75% { transform: translate(-50%, -50%) translateX(6px); }
    }
    @keyframes arcadeFloatUp {
      0% { opacity: 1; transform: translate(-50%, -50%) scale(0.85); }
      100% { opacity: 0; transform: translate(-50%, -95%) scale(1.25); }
    }
  `;
  document.head.appendChild(style);
}

/**
 * Crea el controlador unificado de los 3 minijuegos Arcade de 60 segundos.
 * Sincroniza la tecla esperada con el teclado SVG y la guía de manitas.
 */
export function createArcadeController({
  stageEl = null,
  onPromptTarget = null,
  onPlaySfx = null,
  onFinish = null
} = {}) {
  arcadeEnsureFallbackStyles();

  let state = {
    active: false,
    paused: false,
    gameId: "balloons",
    pace: "suave",
    durationSec: 60,
    timeLeft: 60,
    score: 0,
    combo: 0,
    maxCombo: 0,
    hits: 0,
    errors: 0,
    pendingAccent: null,
    pools: { chars: [...ARCADE_FALLBACK_CHARS], words: [] },
    balloons: [],
    meteors: [],
    activeMeteorId: null,
    bridgeWord: "",
    bridgeIndex: 0,
    lastBridgeWord: "",
    nextEntityId: 1,
    lastPromptSignature: ""
  };

  let rafId = null;
  let timerId = null;
  let lastFrameTs = 0;
  let spawnCooldownMs = 0;

  let domRefs = {
    hudScore: null,
    hudTimer: null,
    hudCombo: null,
    hudPace: null,
    playfield: null,
    laserSvg: null,
    shieldLine: null
  };

  function getGameMeta() {
    return ARCADE_GAMES.find((g) => g.id === state.gameId) || ARCADE_GAMES[0];
  }

  function clearTimers() {
    if (rafId !== null) {
      if (typeof cancelAnimationFrame === "function") cancelAnimationFrame(rafId);
      else clearTimeout(rafId);
      rafId = null;
    }
    if (timerId !== null) {
      clearInterval(timerId);
      timerId = null;
    }
  }

  function getNextExpectedChar() {
    if (!state.active) return null;
    if (state.gameId === "balloons") {
      const target = getTargetBalloon();
      return target ? target.char : null;
    }
    if (state.gameId === "bridge") {
      return state.bridgeWord[state.bridgeIndex] || null;
    }
    if (state.gameId === "meteors") {
      const active = getTargetMeteor();
      return active ? active.word[active.typed] || null : null;
    }
    return null;
  }

  function emitPromptIfChanged(force = false) {
    const nextChar = state.active && !state.paused ? getNextExpectedChar() : null;
    const sig = `${nextChar || ""}::${state.pendingAccent || ""}`;
    if (!force && sig === state.lastPromptSignature) return;
    state.lastPromptSignature = sig;
    if (typeof onPromptTarget === "function") {
      onPromptTarget(nextChar, state.pendingAccent);
    }
  }

  function updateHud() {
    const meta = getGameMeta();
    if (domRefs.hudScore) {
      domRefs.hudScore.textContent = `🎯 ${state.score} / ${meta.targetScore}`;
    }
    if (domRefs.hudTimer) {
      domRefs.hudTimer.textContent = `⏱️ ${state.timeLeft}s`;
      domRefs.hudTimer.classList.toggle("is-timer-low", state.timeLeft <= 10);
    }
    if (domRefs.hudCombo) {
      domRefs.hudCombo.textContent = `🔥 x${state.combo}`;
      domRefs.hudCombo.style.display = state.combo >= 2 ? "inline-flex" : "none";
    }
    if (domRefs.hudPace) {
      domRefs.hudPace.textContent = state.pace === "turbo" ? "⚡ Turbo" : "🐢 Suave";
    }
  }

  function pickWord(preferShort = false) {
    const words = state.pools.words;
    const pool = preferShort
      ? words.filter((w) => w.length <= 5)
      : words;
    const source = pool.length > 0 ? pool : words;
    if (source.length === 1) return source[0];
    let candidate = arcadeRandomChoice(source);
    let guard = 0;
    while (candidate === state.lastBridgeWord && guard < 6) {
      candidate = arcadeRandomChoice(source);
      guard++;
    }
    state.lastBridgeWord = candidate;
    return candidate;
  }

  // --- Lógica específica: Globos de Letras ---
  function getTargetBalloon() {
    if (state.balloons.length === 0) return null;
    return state.balloons.reduce((best, b) => (!best || b.y < best.y ? b : best), null);
  }

  function spawnBalloon(initialY = 98) {
    const char = arcadeRandomChoice(state.pools.chars);
    if (!char) return;

    // Elige una columna separada de los globos recién salidos
    const lanes = [14, 28, 42, 56, 70, 84];
    const recentXs = state.balloons.filter((b) => b.y > 65).map((b) => b.x);
    const freeLanes = lanes.filter((lx) => recentXs.every((rx) => Math.abs(rx - lx) >= 12));
    const x = arcadeRandomChoice(freeLanes.length > 0 ? freeLanes : lanes);
    const speedBase = state.pace === "turbo" ? 24 : 13;
    const speed = speedBase + Math.random() * (state.pace === "turbo" ? 7 : 4);
    const palette = ARCADE_BALLOON_PALETTE[state.nextEntityId % ARCADE_BALLOON_PALETTE.length];

    const el = document.createElement("div");
    el.className = "arcade-balloon";
    el.style.background = palette.bg;
    el.style.borderColor = palette.border;
    el.textContent = char;
    el.style.left = `${x}%`;
    el.style.top = `${initialY}%`;

    const balloon = {
      id: state.nextEntityId++,
      char,
      x,
      y: initialY,
      speed,
      el
    };
    state.balloons.push(balloon);
    domRefs.playfield?.appendChild(el);
  }

  function refreshBalloonTargets() {
    const target = getTargetBalloon();
    state.balloons.forEach((b) => {
      b.el.classList.toggle("is-target", target && b.id === target.id);
    });
  }

  function showPopBurst(xPct, yPct, text = "💥 +1") {
    if (!domRefs.playfield) return;
    const fx = document.createElement("div");
    fx.className = "arcade-pop-fx";
    fx.style.left = `${xPct}%`;
    fx.style.top = `${yPct}%`;
    fx.textContent = text;
    domRefs.playfield.appendChild(fx);
    setTimeout(() => fx.remove(), 430);
  }

  // --- Lógica específica: Repara el Puente ---
  function renderBridgeWord() {
    if (!domRefs.playfield) return;
    const card = domRefs.playfield.querySelector(".arcade-bridge-word-card");
    if (!card) return;
    const chars = [...state.bridgeWord];
    card.innerHTML = chars
      .map((ch, idx) => {
        const cls =
          idx < state.bridgeIndex
            ? "arcade-word-char is-done"
            : idx === state.bridgeIndex
              ? "arcade-word-char is-current"
              : "arcade-word-char is-pending";
        const display = ch === " " ? "␣" : arcadeEscapeHtml(ch);
        return `<span class="${cls}">${display}</span>`;
      })
      .join("");
  }

  function updateBridgeScene() {
    if (!domRefs.playfield) return;
    const meta = getGameMeta();
    const builtCount = Math.min(meta.targetScore, state.score);
    const slots = domRefs.playfield.querySelectorAll(".arcade-plank-slot");
    slots.forEach((slot, idx) => {
      slot.classList.toggle("is-built", idx < builtCount);
    });
    const roby = domRefs.playfield.querySelector(".arcade-bridge-roby");
    if (roby) {
      const pct = 8 + (builtCount / meta.targetScore) * 82;
      roby.style.left = `${pct}%`;
    }
  }

  // --- Lógica específica: Lluvia de Meteoritos ---
  function getTargetMeteor() {
    if (state.meteors.length === 0) return null;
    if (state.activeMeteorId !== null) {
      const locked = state.meteors.find((m) => m.id === state.activeMeteorId);
      if (locked) return locked;
      state.activeMeteorId = null;
    }
    const lowest = state.meteors.reduce((best, m) => (!best || m.y > best.y ? m : best), null);
    state.activeMeteorId = lowest ? lowest.id : null;
    return lowest;
  }

  function renderMeteorContent(meteor) {
    const charsHtml = [...meteor.word]
      .map((ch, idx) => {
        const cls =
          idx < meteor.typed
            ? "arcade-word-char is-done"
            : idx === meteor.typed
              ? "arcade-word-char is-current"
              : "arcade-word-char is-pending";
        return `<span class="${cls}">${arcadeEscapeHtml(ch)}</span>`;
      })
      .join("");
    meteor.el.innerHTML = `<span class="arcade-meteor-icon">☄️</span><span>${charsHtml}</span>`;
  }

  function spawnMeteor(initialY = 8) {
    const word = pickWord(state.pace === "suave");
    if (!word) return;
    const lanes = [18, 36, 54, 72, 84];
    const recentXs = state.meteors.filter((m) => m.y < 42).map((m) => m.x);
    const freeLanes = lanes.filter((lx) => recentXs.every((rx) => Math.abs(rx - lx) >= 15));
    const x = arcadeRandomChoice(freeLanes.length > 0 ? freeLanes : lanes);
    const speedBase = state.pace === "turbo" ? 12.5 : 7;
    const speed = speedBase + Math.random() * (state.pace === "turbo" ? 4 : 2.5);

    const el = document.createElement("div");
    el.className = "arcade-meteor";
    el.style.left = `${x}%`;
    el.style.top = `${initialY}%`;

    const meteor = {
      id: state.nextEntityId++,
      word,
      typed: 0,
      x,
      y: initialY,
      speed,
      el
    };
    renderMeteorContent(meteor);
    state.meteors.push(meteor);
    domRefs.playfield?.appendChild(el);
  }

  function refreshMeteorTargets() {
    const active = getTargetMeteor();
    state.meteors.forEach((m) => {
      m.el.classList.toggle("is-target", active && m.id === active.id);
    });
  }

  function fireLaserToMeteor(xPct, yPct) {
    if (!domRefs.laserSvg) return;
    const ns = "http://www.w3.org/2000/svg";
    const line = document.createElementNS(ns, "line");
    line.setAttribute("x1", "50%");
    line.setAttribute("y1", "88%");
    line.setAttribute("x2", `${xPct}%`);
    line.setAttribute("y2", `${yPct}%`);
    line.setAttribute("stroke", "#38bdf8");
    line.setAttribute("stroke-width", "4");
    line.setAttribute("stroke-linecap", "round");
    domRefs.laserSvg.appendChild(line);
    setTimeout(() => line.remove(), 220);
  }

  function buildStageDom() {
    if (!stageEl) return;
    const meta = getGameMeta();

    stageEl.innerHTML = `
      <div class="arcade-shell" data-arcade-game="${arcadeEscapeHtml(meta.id)}">
        <div class="arcade-hud">
          <div class="arcade-hud-left">
            <span class="arcade-hud-title">${meta.icon} ${arcadeEscapeHtml(meta.title)}</span>
            <span class="arcade-hud-pill" id="arcade-hud-pace"></span>
          </div>
          <div class="arcade-hud-right">
            <span class="arcade-hud-pill is-combo" id="arcade-hud-combo">🔥 x0</span>
            <span class="arcade-hud-pill" id="arcade-hud-score">🎯 0 / ${meta.targetScore}</span>
            <span class="arcade-hud-pill" id="arcade-hud-timer">⏱️ ${state.timeLeft}s</span>
            <button type="button" class="arcade-exit-btn" id="arcade-exit-btn" aria-label="Salir del modo Arcade">✖ Salir</button>
          </div>
        </div>
        <div class="arcade-playfield mode-${arcadeEscapeHtml(meta.id)}" id="arcade-playfield"></div>
      </div>
    `;

    domRefs = {
      hudScore: stageEl.querySelector("#arcade-hud-score"),
      hudTimer: stageEl.querySelector("#arcade-hud-timer"),
      hudCombo: stageEl.querySelector("#arcade-hud-combo"),
      hudPace: stageEl.querySelector("#arcade-hud-pace"),
      playfield: stageEl.querySelector("#arcade-playfield"),
      laserSvg: null,
      shieldLine: null
    };

    const exitBtn = stageEl.querySelector("#arcade-exit-btn");
    if (exitBtn) {
      exitBtn.onclick = () => stop({ silent: false, aborted: true });
    }

    if (state.gameId === "bridge" && domRefs.playfield) {
      const slots = Array.from({ length: meta.targetScore }, () => `<div class="arcade-plank-slot"></div>`).join("");
      domRefs.playfield.innerHTML = `
        <div class="arcade-bridge-word-card" aria-live="polite"></div>
        <div class="arcade-bridge-track">
          <span class="arcade-bridge-pier" aria-hidden="true">⛰️</span>
          <div class="arcade-bridge-planks">${slots}</div>
          <span class="arcade-bridge-pier" aria-hidden="true">🏰</span>
          <span class="arcade-bridge-roby" style="left: 8%;" aria-hidden="true">🤖</span>
        </div>
      `;
    } else if (state.gameId === "meteors" && domRefs.playfield) {
      domRefs.playfield.innerHTML = `
        <svg class="arcade-laser-svg" aria-hidden="true"></svg>
        <div class="arcade-shield-line"></div>
        <div class="arcade-ship" aria-hidden="true">🚀</div>
      `;
      domRefs.laserSvg = domRefs.playfield.querySelector(".arcade-laser-svg");
      domRefs.shieldLine = domRefs.playfield.querySelector(".arcade-shield-line");
    }

    updateHud();
  }

  function stepAnimation(ts) {
    if (!state.active) return;

    if (!lastFrameTs) lastFrameTs = ts;
    const dtMs = Math.min(80, Math.max(0, ts - lastFrameTs));
    lastFrameTs = ts;
    const dtSec = dtMs / 1000;

    if (!state.paused) {
      spawnCooldownMs -= dtMs;

      if (state.gameId === "balloons") {
        const minCount = state.pace === "turbo" ? 4 : 3;
        const maxCount = state.pace === "turbo" ? 5 : 4;
        if (state.balloons.length < minCount || (spawnCooldownMs <= 0 && state.balloons.length < maxCount)) {
          spawnBalloon(98);
          spawnCooldownMs = state.pace === "turbo" ? 950 : 1550;
        }

        const survivors = [];
        let changed = false;
        state.balloons.forEach((b) => {
          b.y -= b.speed * dtSec;
          if (b.y < -14) {
            b.el.remove();
            changed = true;
          } else {
            b.el.style.top = `${b.y.toFixed(2)}%`;
            survivors.push(b);
          }
        });
        state.balloons = survivors;
        if (changed && state.balloons.length < minCount) {
          spawnBalloon(98);
        }
        refreshBalloonTargets();
        emitPromptIfChanged();
      } else if (state.gameId === "meteors") {
        const targetCount = state.pace === "turbo" ? 3 : 2;
        if (state.meteors.length < targetCount && spawnCooldownMs <= 0) {
          spawnMeteor(10);
          spawnCooldownMs = state.pace === "turbo" ? 1350 : 2100;
        }

        const remaining = [];
        let changed = false;
        state.meteors.forEach((m) => {
          m.y += m.speed * dtSec;
          if (m.y >= 80) {
            // Rebote suave no punitivo contra el escudo de Roby
            if (m.id === state.activeMeteorId) {
              state.activeMeteorId = null;
              state.pendingAccent = null;
              if (m.typed > 0) state.combo = 0;
            }
            m.el.remove();
            changed = true;
            if (domRefs.shieldLine) {
              domRefs.shieldLine.classList.add("is-ripple");
              setTimeout(() => domRefs.shieldLine?.classList.remove("is-ripple"), 240);
            }
          } else {
            m.el.style.top = `${m.y.toFixed(2)}%`;
            remaining.push(m);
          }
        });
        state.meteors = remaining;
        if (changed && state.meteors.length === 0) {
          spawnMeteor(10);
        }
        refreshMeteorTargets();
        if (changed) updateHud();
        emitPromptIfChanged();
      }
    }

    if (typeof requestAnimationFrame === "function") {
      rafId = requestAnimationFrame(stepAnimation);
    } else {
      rafId = setTimeout(() => stepAnimation(Date.now()), 16);
    }
  }

  function finishRound(aborted = false) {
    const meta = getGameMeta();
    const totalAttempts = state.hits + state.errors;
    const accuracy = totalAttempts > 0 ? Math.round((state.hits / totalAttempts) * 100) : 100;
    const summary = {
      gameId: state.gameId,
      title: meta.title,
      icon: meta.icon,
      unitLabel: meta.unitLabel,
      score: state.score,
      targetScore: meta.targetScore,
      achievedTarget: state.score >= meta.targetScore,
      hits: state.hits,
      errors: state.errors,
      accuracy,
      maxCombo: state.maxCombo,
      pace: state.pace,
      durationSec: state.durationSec,
      completed: !aborted,
      aborted
    };

    state.active = false;
    state.paused = false;
    state.pendingAccent = null;
    clearTimers();
    emitPromptIfChanged(true);

    if (!aborted && typeof onPlaySfx === "function") {
      onPlaySfx("levelUp");
    }
    if (typeof onFinish === "function") {
      onFinish(summary);
    }
    return summary;
  }

  function start({
    gameId = "balloons",
    pace = "suave",
    unlockedChars = [],
    unlockedWords = [],
    durationSec = 60
  } = {}) {
    stop({ silent: true });

    const validGame = ARCADE_GAMES.some((g) => g.id === gameId) ? gameId : "balloons";
    const safePools = arcadeBuildSafePools({ unlockedChars, unlockedWords });

    state = {
      active: true,
      paused: false,
      gameId: validGame,
      pace: pace === "turbo" ? "turbo" : "suave",
      durationSec: Math.max(10, Number(durationSec) || 60),
      timeLeft: Math.max(10, Number(durationSec) || 60),
      score: 0,
      combo: 0,
      maxCombo: 0,
      hits: 0,
      errors: 0,
      pendingAccent: null,
      pools: safePools,
      balloons: [],
      meteors: [],
      activeMeteorId: null,
      bridgeWord: "",
      bridgeIndex: 0,
      lastBridgeWord: "",
      nextEntityId: 1,
      lastPromptSignature: ""
    };

    buildStageDom();

    if (validGame === "balloons") {
      spawnBalloon(74);
      spawnBalloon(88);
      spawnBalloon(98);
      refreshBalloonTargets();
      spawnCooldownMs = state.pace === "turbo" ? 700 : 1100;
    } else if (validGame === "bridge") {
      state.bridgeWord = pickWord(state.pace === "suave");
      state.bridgeIndex = 0;
      renderBridgeWord();
      updateBridgeScene();
    } else if (validGame === "meteors") {
      spawnMeteor(12);
      spawnMeteor(28);
      refreshMeteorTargets();
      spawnCooldownMs = state.pace === "turbo" ? 1200 : 1800;
    }

    emitPromptIfChanged(true);

    timerId = setInterval(() => {
      if (!state.active || state.paused) return;
      state.timeLeft = Math.max(0, state.timeLeft - 1);
      updateHud();
      if (state.timeLeft <= 0) {
        finishRound(false);
      }
    }, 1000);

    lastFrameTs = 0;
    if (typeof requestAnimationFrame === "function") {
      rafId = requestAnimationFrame(stepAnimation);
    } else {
      rafId = setTimeout(() => stepAnimation(Date.now()), 16);
    }
  }

  function stop({ silent = true, aborted = true } = {}) {
    const wasActive = state.active;
    clearTimers();
    state.active = false;
    state.paused = false;
    state.pendingAccent = null;
    state.balloons.forEach((b) => b.el?.remove());
    state.meteors.forEach((m) => m.el?.remove());
    state.balloons = [];
    state.meteors = [];
    if (stageEl) stageEl.innerHTML = "";
    emitPromptIfChanged(true);

    if (wasActive && !silent) {
      finishRound(aborted);
    }
  }

  function pause() {
    if (!state.active) return;
    state.paused = true;
    emitPromptIfChanged(true);
  }

  function resume() {
    if (!state.active) return;
    state.paused = false;
    lastFrameTs = 0;
    emitPromptIfChanged(true);
  }

  function setPace(nextPace) {
    state.pace = nextPace === "turbo" ? "turbo" : "suave";
    updateHud();
  }

  function registerMiss(elToShake = null) {
    state.errors++;
    state.combo = 0;
    if (typeof onPlaySfx === "function") onPlaySfx("error");
    if (elToShake) {
      elToShake.classList.remove("is-shake");
      void elToShake.offsetWidth;
      elToShake.classList.add("is-shake");
    }
    updateHud();
  }

  function handleKeydown(event) {
    if (!state.active || state.paused || !event) return false;
    const key = event.key;
    if (!key) return false;

    // Permite teclas de navegación o cierre de modales fuera del juego
    if (key === "Escape" || key === "Tab" || key === "Shift" || key === "Control" || key === "Alt" || key === "Meta" || key === "CapsLock") {
      return false;
    }

    const expected = getNextExpectedChar();

    if (
      key === "Dead" ||
      (key === "`" && expected && hasGraveAccent(expected)) ||
      ((key === "´" || key === "¨") && expected && (hasAccent(expected) || hasDiaeresis(expected)))
    ) {
      event.preventDefault?.();
      const isGraveDead =
        key === "`" ||
        event.code === "BracketLeft" ||
        (expected && hasGraveAccent(expected) && !event.shiftKey);
      if (isGraveDead) {
        state.pendingAccent = "grave";
      } else {
        state.pendingAccent = key === "¨" || event.shiftKey ? "diaeresis" : "accent";
      }
      emitPromptIfChanged(true);
      return true;
    }

    if (key.length !== 1) return false;

    event.preventDefault?.();

    let typedChar = key;
    if (state.pendingAccent) {
      if (state.pendingAccent === "diaeresis") typedChar = getDiaeresisChar(key);
      else if (state.pendingAccent === "grave") typedChar = getGraveChar(key);
      else typedChar = getAccentedChar(key);
      state.pendingAccent = null;
    } else if (event.shiftKey && /^[0-9]$/.test(key)) {
      typedChar = getShiftNumberChar(key);
    }

    if (state.gameId === "balloons") {
      const target = getTargetBalloon();
      const hitBalloon =
        (target && target.char === typedChar ? target : null) ||
        state.balloons.find((b) => b.char === typedChar) ||
        null;

      if (hitBalloon) {
        state.hits++;
        state.score++;
        state.combo++;
        if (state.combo > state.maxCombo) state.maxCombo = state.combo;
        showPopBurst(hitBalloon.x, hitBalloon.y, state.combo >= 5 ? `💥 +1 🔥` : "💥 +1");
        hitBalloon.el.remove();
        state.balloons = state.balloons.filter((b) => b.id !== hitBalloon.id);
        if (typeof onPlaySfx === "function") onPlaySfx("good");
        if (state.balloons.length < (state.pace === "turbo" ? 4 : 3)) {
          spawnBalloon(98);
        }
        refreshBalloonTargets();
        updateHud();
        emitPromptIfChanged(true);
      } else {
        registerMiss(target?.el || null);
      }
      return true;
    }

    if (state.gameId === "bridge") {
      if (expected && typedChar === expected) {
        state.hits++;
        state.combo++;
        if (state.combo > state.maxCombo) state.maxCombo = state.combo;
        state.bridgeIndex++;
        if (state.bridgeIndex >= state.bridgeWord.length) {
          state.score++;
          state.bridgeWord = pickWord(state.pace === "suave");
          state.bridgeIndex = 0;
          if (typeof onPlaySfx === "function") onPlaySfx("good");
          updateBridgeScene();
        } else if (typeof onPlaySfx === "function") {
          onPlaySfx("keyHit");
        }
        renderBridgeWord();
        updateHud();
        emitPromptIfChanged(true);
      } else {
        const card = domRefs.playfield?.querySelector(".arcade-bridge-word-card") || null;
        registerMiss(card);
        emitPromptIfChanged(true);
      }
      return true;
    }

    if (state.gameId === "meteors") {
      let active = getTargetMeteor();
      if (!active) return true;

      // Si aún no se ha empezado el meteorito objetivo, permite fijar otro cuya inicial coincida
      if (active.typed === 0 && active.word[0] !== typedChar) {
        const alt = state.meteors.find((m) => m.word[0] === typedChar);
        if (alt) {
          state.activeMeteorId = alt.id;
          active = alt;
          refreshMeteorTargets();
        }
      }

      const activeExpected = active.word[active.typed];
      if (activeExpected && typedChar === activeExpected) {
        state.hits++;
        state.combo++;
        if (state.combo > state.maxCombo) state.maxCombo = state.combo;
        active.typed++;

        if (active.typed >= active.word.length) {
          state.score++;
          fireLaserToMeteor(active.x, active.y);
          showPopBurst(active.x, active.y, "💥");
          active.el.remove();
          state.meteors = state.meteors.filter((m) => m.id !== active.id);
          state.activeMeteorId = null;
          if (typeof onPlaySfx === "function") onPlaySfx("good");
          if (state.meteors.length < (state.pace === "turbo" ? 3 : 2)) {
            spawnMeteor(10);
          }
          refreshMeteorTargets();
        } else {
          renderMeteorContent(active);
          if (typeof onPlaySfx === "function") onPlaySfx("keyHit");
        }
        updateHud();
        emitPromptIfChanged(true);
      } else {
        registerMiss(active.el);
        emitPromptIfChanged(true);
      }
      return true;
    }

    return true;
  }

  return {
    start,
    stop,
    pause,
    resume,
    setPace,
    handleKeydown,
    isActive: () => state.active,
    getState: () => ({
      active: state.active,
      paused: state.paused,
      gameId: state.gameId,
      pace: state.pace,
      score: state.score,
      combo: state.combo,
      maxCombo: state.maxCombo,
      hits: state.hits,
      errors: state.errors,
      timeLeft: state.timeLeft,
      targetScore: getGameMeta().targetScore,
      expectedChar: getNextExpectedChar()
    })
  };
}
