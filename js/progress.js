// =============================================================================
// GESTIÓN DE PROGRESO EN LOCALSTORAGE, MAPA DE AVENTURAS Y CINTURONES DE ROBY
// =============================================================================

import { KIDS_LEVELS, LEVEL_SEQUENCE, ROBY_BELTS } from "./levels.js";

export const PROGRESS_STORAGE_KEY = "mecano_kids_progress";

const DEFAULT_PROGRESS = {
  unlockedLevel: 1,
  stars: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0, 7: 0, 8: 0 },
  currentBelt: "blanco"
};

function cloneDefaultProgress() {
  return {
    unlockedLevel: DEFAULT_PROGRESS.unlockedLevel,
    stars: { ...DEFAULT_PROGRESS.stars },
    currentBelt: DEFAULT_PROGRESS.currentBelt
  };
}

/** Suma el total de estrellas obtenidas entre todos los niveles. */
export function getTotalStars(starsObj) {
  if (!starsObj) return 0;
  return Object.values(starsObj).reduce((acc, val) => acc + (Number(val) || 0), 0);
}

/** Calcula el cinturón correspondiente al progreso y estrellas acumuladas. */
export function calculateBelt(starsObj, unlockedLevel = 1) {
  const totalStars = getTotalStars(starsObj);
  if (unlockedLevel >= 7 && totalStars >= 18) return "negro";
  if (unlockedLevel >= 5 && totalStars >= 11) return "verde";
  if (unlockedLevel >= 3 && totalStars >= 5) return "amarillo";
  return "blanco";
}

/** Guarda el objeto de progreso en localStorage. */
export function saveProgress(progress) {
  try {
    localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(progress));
  } catch (err) {
    console.warn("Error guardando progreso:", err);
  }
}

/** Lee el progreso actual con retrocompatibilidad desde mecano_stars_progress. */
export function getProgress() {
  try {
    const saved = localStorage.getItem(PROGRESS_STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (parsed && typeof parsed === "object" && parsed.stars) {
        const normalizedStars = {};
        for (let i = 1; i <= 8; i++) {
          normalizedStars[i] = Number(parsed.stars[i]) || 0;
        }
        return {
          unlockedLevel: Math.max(1, Math.min(8, Number(parsed.unlockedLevel) || 1)),
          stars: normalizedStars,
          currentBelt: parsed.currentBelt || "blanco"
        };
      }
    }
  } catch (err) {
    console.warn("Error leyendo progreso:", err);
  }

  try {
    const oldStars = JSON.parse(localStorage.getItem("mecano_stars_progress") || "null");
    if (oldStars && typeof oldStars === "object") {
      const migrated = cloneDefaultProgress();
      LEVEL_SEQUENCE.forEach((seqKey, idx) => {
        const lvlNum = idx + 1;
        if (oldStars[seqKey]) {
          migrated.stars[lvlNum] = Number(oldStars[seqKey]) || 0;
          if (migrated.stars[lvlNum] > 0) {
            migrated.unlockedLevel = Math.max(migrated.unlockedLevel, Math.min(8, lvlNum + 1));
          }
        }
      });
      migrated.currentBelt = calculateBelt(migrated.stars, migrated.unlockedLevel);
      saveProgress(migrated);
      return migrated;
    }
  } catch {
    // Ignorar datos legados corruptos y devolver progreso inicial limpio
  }

  return cloneDefaultProgress();
}

/** Reinicia el progreso guardado al estado inicial (nivel 1, 0 estrellas). */
export function resetStoredProgress() {
  saveProgress(cloneDefaultProgress());
}

/** Actualiza el rango/cinturón visible de Roby tanto en inicio como en juego. */
export function updateRobyBeltUI({ mascotBeltTag, startRobyRank }) {
  const progress = getProgress();
  const beltKey = progress.currentBelt || calculateBelt(progress.stars, progress.unlockedLevel);
  const belt = ROBY_BELTS[beltKey] || ROBY_BELTS.blanco;

  if (mascotBeltTag) {
    const shortBelt = belt.name.replace("Cinturón ", "").replace(" y Corona", "");
    mascotBeltTag.textContent = `${belt.emoji} ${shortBelt}`;
    mascotBeltTag.className = `mascot-belt-tag belt-${belt.id}`;
  }
  if (startRobyRank) {
    startRobyRank.textContent = `${belt.emoji} ${belt.name}`;
    startRobyRank.className = `roby-rank-tag belt-${belt.id}`;
  }
}

/** Renderiza las tarjetas interactivas del Mapa de Aventuras. */
export function renderLevelsMap({
  levelsMapGrid,
  totalStarsCount,
  currentDifficulty,
  onSelectLevel,
  onActivateLevel,
  onLockedClick
}) {
  if (!levelsMapGrid) return;
  const progress = getProgress();
  const totalStars = getTotalStars(progress.stars);

  if (totalStarsCount) {
    totalStarsCount.textContent = totalStars.toString();
  }

  levelsMapGrid.innerHTML = "";

  LEVEL_SEQUENCE.forEach((lvlKey, idx) => {
    const lvlNum = idx + 1;
    const isUnlocked = lvlNum <= progress.unlockedLevel;
    const lvlConfig = KIDS_LEVELS[lvlKey];
    const cardIcon = lvlConfig?.icon || "🎯";
    const cardTitle = lvlConfig?.shortName || `Nivel ${lvlNum}`;
    const earnedStars = progress.stars[lvlNum] || 0;
    const isSelected = currentDifficulty === lvlKey;

    let statusBadge = "🔒";
    if (isUnlocked) {
      statusBadge = earnedStars > 0 ? "✅" : "▶️";
    }

    const card = document.createElement("div");
    card.className =
      `level-map-card` +
      `${isSelected ? " is-selected" : ""}` +
      `${!isUnlocked ? " is-locked" : ""}` +
      `${isUnlocked && earnedStars > 0 ? " is-completed" : ""}`;
    card.setAttribute("role", "button");
    card.setAttribute("tabindex", isUnlocked ? "0" : "-1");
    card.setAttribute(
      "aria-label",
      `Nivel ${lvlNum}: ${cardTitle}. ${isUnlocked ? `Desbloqueado, ${earnedStars} estrellas` : "Bloqueado"}`
    );
    if (!isUnlocked) card.setAttribute("aria-disabled", "true");

    let starsHtml = "";
    for (let s = 1; s <= 3; s++) {
      starsHtml += `<span class="card-star${s <= earnedStars ? "" : " star-empty"}">⭐</span>`;
    }

    card.innerHTML =
      `<div class="card-top-row">` +
        `<span>Nivel ${lvlNum}</span>` +
        `<span class="card-lock-icon" aria-hidden="true">${statusBadge}</span>` +
      `</div>` +
      `<div class="card-icon">${cardIcon}</div>` +
      `<div class="card-title" title="${cardTitle}">${cardTitle}</div>` +
      `<div class="card-stars-row">${starsHtml}</div>`;

    const selectThisCard = () => {
      document.querySelectorAll(".level-map-card").forEach((c) => c.classList.remove("is-selected"));
      card.classList.add("is-selected");
      if (onSelectLevel) onSelectLevel(lvlKey, lvlConfig?.levelNumber || lvlNum, lvlConfig);
    };

    card.addEventListener("click", () => {
      if (!isUnlocked) {
        if (onLockedClick) onLockedClick(lvlNum);
        return;
      }
      selectThisCard();
    });

    card.addEventListener("dblclick", () => {
      if (!isUnlocked) return;
      selectThisCard();
      if (onActivateLevel) onActivateLevel(lvlKey, lvlConfig?.levelNumber || lvlNum, lvlConfig);
    });

    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        if (!isUnlocked) {
          if (onLockedClick) onLockedClick(lvlNum);
          return;
        }
        selectThisCard();
        if (onActivateLevel) onActivateLevel(lvlKey, lvlConfig?.levelNumber || lvlNum, lvlConfig);
      }
    });

    levelsMapGrid.appendChild(card);
  });
}

/** Rellena y actualiza las etiquetas con estrellas de los selectores de nivel. */
export function updateLevelSelectLabels(selectElements) {
  const progress = getProgress();
  selectElements.forEach((selectEl) => {
    if (!selectEl) return;
    Array.from(selectEl.options).forEach((opt) => {
      const lvl = KIDS_LEVELS[opt.value];
      if (!lvl) return;
      const base = lvl.name || `${lvl.levelNumber} - ${lvl.icon} ${lvl.title}`;
      const stars = progress.stars[lvl.levelNumber] || 0;
      const starBadge = "⭐".repeat(stars);
      opt.textContent = starBadge ? `${base} [${starBadge}]` : base;
    });
  });
}

/** Registra una victoria de nivel, desbloquea el siguiente y evalúa cambio de cinturón. */
export function saveLevelCompletion(levelNumber, newStars) {
  const progress = getProgress();
  const prevStars = progress.stars[levelNumber] || 0;
  let updated = false;

  if (newStars > prevStars) {
    progress.stars[levelNumber] = newStars;
    updated = true;
  }

  const nextLevelNum = Math.min(8, levelNumber + 1);
  if (nextLevelNum > progress.unlockedLevel) {
    progress.unlockedLevel = nextLevelNum;
    updated = true;
  }

  const prevBelt = progress.currentBelt || "blanco";
  const newBelt = calculateBelt(progress.stars, progress.unlockedLevel);
  let beltUpgraded = false;
  if (newBelt !== prevBelt) {
    progress.currentBelt = newBelt;
    beltUpgraded = true;
    updated = true;
  }

  if (updated) {
    saveProgress(progress);
  }

  return { updated, beltUpgraded, newBelt, prevBelt };
}
