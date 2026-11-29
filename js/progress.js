// =============================================================================
// PROGRESO V3 MULTI-PERFIL EN LOCALSTORAGE, ANALÍTICA, CINTURONES Y MAPA (8x4)
// =============================================================================

import { WORLDS, STAGES, STAGE_SEQUENCE, ROBY_BELTS, getWorldById } from "./levels.js";
import { getFingerForKey } from "./keyboard.js";
import {
  ROBY_REWARDS,
  KEYBOARD_THEMES,
  SOUND_PACK_REWARDS,
  ARCADE_BADGES,
  computeUnlockedRewards
} from "./rewards.js";

export const PROGRESS_STORAGE_KEY = "mecano_kids_progress";

const MAX_PROFILES_COUNT = 3;
const MAX_SESSION_HISTORY = 15;
const PROFILE_SLOT_IDS = ["p1", "p2", "p3"];
const DEFAULT_PROFILE_AVATARS = ["🤖", "🦊", "🚀"];

function readStorageRaw(key) {
  if (typeof localStorage === "undefined") return null;
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function writeStorageRaw(key, value) {
  if (typeof localStorage === "undefined") return;
  try {
    localStorage.setItem(key, value);
  } catch (err) {
    console.warn("Error guardando progreso:", err);
  }
}

function sanitizeProfileText(value, fallback, maxLen = 24) {
  if (typeof value !== "string") return fallback;
  const cleaned = value.replace(/[<>]/g, "").replace(/\s+/g, " ").trim().slice(0, maxLen);
  return cleaned || fallback;
}

function normalizeStageStars(rawStars) {
  const clean = {};
  if (!rawStars || typeof rawStars !== "object") return clean;
  STAGE_SEQUENCE.forEach((stageId) => {
    const val = Number(rawStars[stageId]) || 0;
    if (val > 0) clean[stageId] = Math.min(3, Math.round(val));
  });
  return clean;
}

function normalizeProblemKeys(rawKeys) {
  const clean = {};
  if (!rawKeys || typeof rawKeys !== "object") return clean;
  Object.entries(rawKeys).forEach(([k, v]) => {
    if (typeof k !== "string" || k.length < 1 || k.length > 2) return;
    const key = k.toLowerCase();
    const val = Math.min(99, Math.max(0, Math.round(Number(v) || 0)));
    if (val > 0) clean[key] = (clean[key] || 0) + val;
  });
  return clean;
}

function normalizeKeyStats(rawKeyStats) {
  const clean = {};
  if (!rawKeyStats || typeof rawKeyStats !== "object") return clean;
  Object.entries(rawKeyStats).forEach(([k, stat]) => {
    if (typeof k !== "string" || k.length < 1 || k.length > 2 || !stat || typeof stat !== "object") return;
    const key = k === "\n" ? "\n" : k.toLowerCase();
    const hits = Math.max(0, Math.round(Number(stat.hits) || 0));
    const errors = Math.max(0, Math.round(Number(stat.errors) || 0));
    const totalMs = Math.max(0, Math.round(Number(stat.totalMs) || 0));
    const avgMs = Math.max(0, Math.round(Number(stat.avgMs) || 0));
    if (hits > 0 || errors > 0) {
      if (!clean[key]) {
        clean[key] = { hits, errors, totalMs, avgMs };
      } else {
        clean[key].hits += hits;
        clean[key].errors += errors;
        clean[key].totalMs += totalMs;
        const count = clean[key].hits + clean[key].errors;
        clean[key].avgMs = count > 0 ? Math.round(clean[key].totalMs / count) : 0;
      }
    }
  });
  return clean;
}

function normalizeSessionHistory(rawHistory) {
  if (!Array.isArray(rawHistory)) return [];
  return rawHistory
    .filter((item) => item && typeof item === "object")
    .map((item) => ({
      date: typeof item.date === "string" && item.date ? item.date : new Date().toISOString(),
      stageId: typeof item.stageId === "string" && item.stageId ? item.stageId : "1-1",
      ppm: Math.max(0, Math.round(Number(item.ppm) || 0)),
      accuracy: Math.min(100, Math.max(0, Math.round(Number(item.accuracy) || 0))),
      errors: Math.max(0, Math.round(Number(item.errors) || 0))
    }))
    .slice(-MAX_SESSION_HISTORY);
}

function normalizeCustomTextsList(rawList) {
  if (!Array.isArray(rawList)) return [];
  return rawList
    .filter((item) => item && typeof item === "object" && typeof item.title === "string")
    .map((item, idx) => ({
      id: typeof item.id === "string" && item.id ? item.id : `pack-${idx + 1}`,
      title: sanitizeProfileText(item.title, `Texto ${idx + 1}`, 48),
      icon: sanitizeProfileText(item.icon, "📝", 6),
      splitMode: item.splitMode === "paragraphs" ? "paragraphs" : "lines",
      rawText: typeof item.rawText === "string" ? item.rawText : "",
      items: Array.isArray(item.items)
        ? item.items.filter((t) => typeof t === "string" && t.trim().length > 0)
        : [],
      isSample: Boolean(item.isSample),
      updatedAt: Number(item.updatedAt) || Date.now()
    }));
}

function normalizeArcadeStats(rawArcade) {
  const records = {};
  if (rawArcade?.records && typeof rawArcade.records === "object") {
    Object.entries(rawArcade.records).forEach(([gameId, score]) => {
      if (typeof gameId !== "string" || !gameId) return;
      const cleanScore = Math.max(0, Math.round(Number(score) || 0));
      if (cleanScore > 0) records[gameId] = cleanScore;
    });
  }
  const badgeSet = new Set(
    Array.isArray(rawArcade?.badges)
      ? rawArcade.badges.filter((id) => typeof id === "string")
      : []
  );
  ARCADE_BADGES.forEach((badge) => {
    if ((records[badge.gameId] || 0) >= badge.minScore) {
      badgeSet.add(badge.id);
    }
  });
  return {
    records,
    badges: Array.from(badgeSet)
  };
}

function normalizeEquipped(rawEquipped, unlockedRewards) {
  const unlockedSet = new Set(Array.isArray(unlockedRewards) ? unlockedRewards : []);
  const pickRobyItem = (slot, id) => {
    if (!id || typeof id !== "string" || !unlockedSet.has(id)) return null;
    const match = ROBY_REWARDS.find((r) => r.id === id && r.slot === slot);
    if (match) return match.id;
    if (slot === "flair") {
      const badgeMatch = ARCADE_BADGES.find((b) => b.id === id);
      if (badgeMatch) return badgeMatch.id;
    }
    return null;
  };
  const pickTheme = (id) => {
    if (!id || typeof id !== "string" || id === "classic") return "classic";
    if (!unlockedSet.has(id)) return "classic";
    return KEYBOARD_THEMES.some((t) => t.id === id) ? id : "classic";
  };
  const pickSoundPack = (id) => {
    if (!id || typeof id !== "string" || id === "classic") return "classic";
    if (!unlockedSet.has(id)) return "classic";
    return SOUND_PACK_REWARDS.some((s) => s.id === id) ? id : "classic";
  };

  return {
    frame: pickRobyItem("frame", rawEquipped?.frame),
    flair: pickRobyItem("flair", rawEquipped?.flair),
    keyboardTheme: pickTheme(rawEquipped?.keyboardTheme),
    soundPack: pickSoundPack(rawEquipped?.soundPack)
  };
}

/** Suma el total de estrellas obtenidas entre los 32 subniveles (máx. 96). */
export function getTotalStars(stageStars) {
  if (!stageStars) return 0;
  return Object.values(stageStars).reduce((acc, val) => acc + (Number(val) || 0), 0);
}

/** Recalcula el cinturón de Roby según fase desbloqueada y estrellas sobre 96. */
export function calculateBelt(stageStars, unlockedStageIndex = 0) {
  const totalStars = getTotalStars(stageStars);
  if (unlockedStageIndex >= 24 && totalStars >= 66) return "negro";
  if (unlockedStageIndex >= 16 && totalStars >= 42) return "verde";
  if (unlockedStageIndex >= 8 && totalStars >= 18) return "amarillo";
  return "blanco";
}

function createEmptyProfile(id = "p1", name = "Jugador 1", avatar = "🤖", playerName = "Explorador") {
  return {
    id,
    name: sanitizeProfileText(name, "Jugador 1", 20),
    avatar: sanitizeProfileText(avatar, "🤖", 6),
    playerName: sanitizeProfileText(playerName, "Explorador", 24),
    unlockedStageIndex: 0,
    stageStars: {},
    currentBelt: "blanco",
    problemKeys: {},
    unlockedRewards: ["classic"],
    equipped: {
      frame: null,
      flair: null,
      keyboardTheme: "classic",
      soundPack: "classic"
    },
    keyStats: {},
    sessionHistory: [],
    customTexts: [],
    arcadeStats: {
      records: {},
      badges: []
    }
  };
}

function normalizeProfileRecord(rawProfile, fallbackId = "p1") {
  const id = typeof rawProfile?.id === "string" && rawProfile.id ? rawProfile.id : fallbackId;
  const slotIndex = Math.max(0, PROFILE_SLOT_IDS.indexOf(id));
  const defaultAvatar = DEFAULT_PROFILE_AVATARS[slotIndex] || "🤖";
  const defaultName = `Jugador ${slotIndex + 1}`;

  const stageStars = normalizeStageStars(rawProfile?.stageStars);
  const unlockedStageIndex = Math.max(0, Math.min(31, Number(rawProfile?.unlockedStageIndex) || 0));
  const problemKeys = normalizeProblemKeys(rawProfile?.problemKeys);
  const keyStats = normalizeKeyStats(rawProfile?.keyStats);
  const sessionHistory = normalizeSessionHistory(rawProfile?.sessionHistory);
  const customTexts = normalizeCustomTextsList(rawProfile?.customTexts);
  const arcadeStats = normalizeArcadeStats(rawProfile?.arcadeStats);
  const totalStars = getTotalStars(stageStars);

  const storedRewards = Array.isArray(rawProfile?.unlockedRewards)
    ? rawProfile.unlockedRewards.filter((rid) => typeof rid === "string")
    : [];
  const computedRewards = computeUnlockedRewards(
    { unlockedStageIndex, stageStars, arcadeStats, unlockedRewards: storedRewards },
    totalStars
  );
  const unlockedRewards = Array.from(new Set(["classic", ...storedRewards, ...computedRewards]));
  const equipped = normalizeEquipped(rawProfile?.equipped, unlockedRewards);

  return {
    id,
    name: sanitizeProfileText(rawProfile?.name, defaultName, 20),
    avatar: sanitizeProfileText(rawProfile?.avatar, defaultAvatar, 6),
    playerName: sanitizeProfileText(rawProfile?.playerName, "Explorador", 24),
    unlockedStageIndex,
    stageStars,
    currentBelt: calculateBelt(stageStars, unlockedStageIndex),
    problemKeys,
    unlockedRewards,
    equipped,
    keyStats,
    sessionHistory,
    customTexts,
    arcadeStats
  };
}

function normalizeV3Store(rawStore) {
  const rawProfiles = rawStore?.profiles && typeof rawStore.profiles === "object" ? rawStore.profiles : {};
  const rawOrder = Array.isArray(rawStore?.profileOrder)
    ? rawStore.profileOrder.filter((id) => typeof id === "string" && rawProfiles[id])
    : [];
  const allKeys = Array.from(new Set([...rawOrder, ...Object.keys(rawProfiles)])).slice(0, MAX_PROFILES_COUNT);

  if (allKeys.length === 0) {
    const p1 = createEmptyProfile("p1", "Jugador 1", "🤖", "Explorador");
    return {
      version: 3,
      activeProfileId: "p1",
      profileOrder: ["p1"],
      profiles: { p1 }
    };
  }

  const profiles = {};
  const profileOrder = [];
  allKeys.forEach((id) => {
    profiles[id] = normalizeProfileRecord(rawProfiles[id], id);
    profileOrder.push(id);
  });

  const activeProfileId = profiles[rawStore?.activeProfileId] ? rawStore.activeProfileId : profileOrder[0];
  return {
    version: 3,
    activeProfileId,
    profileOrder,
    profiles
  };
}

function migrateLegacyToV3Store() {
  try {
    const saved = readStorageRaw(PROGRESS_STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (parsed && typeof parsed === "object") {
        // Esquema v3
        if (parsed.version === 3 && parsed.profiles && typeof parsed.profiles === "object") {
          return { store: normalizeV3Store(parsed), migrated: false };
        }

        // Migración sin pérdida desde esquema v2
        if (parsed.version === 2 && parsed.stageStars) {
          const p1 = normalizeProfileRecord(
            {
              ...createEmptyProfile("p1", "Jugador 1", "🤖", "Explorador"),
              unlockedStageIndex: parsed.unlockedStageIndex,
              stageStars: parsed.stageStars,
              currentBelt: parsed.currentBelt,
              problemKeys: parsed.problemKeys,
              unlockedRewards: parsed.unlockedRewards,
              equipped: parsed.equipped
            },
            "p1"
          );
          return {
            store: { version: 3, activeProfileId: "p1", profileOrder: ["p1"], profiles: { p1 } },
            migrated: true
          };
        }

        // Migración desde esquema v1 (unlockedLevel 1..8 + stars {1..8})
        if (parsed.stars && typeof parsed.stars === "object") {
          const unlockedLevel = Math.max(1, Math.min(8, Number(parsed.unlockedLevel) || 1));
          const stageStars = {};
          for (let lvl = 1; lvl <= 8; lvl++) {
            const oldStar = Math.min(3, Number(parsed.stars[lvl]) || 0);
            if (oldStar > 0) {
              stageStars[`${lvl}-1`] = oldStar;
            }
          }
          const p1 = normalizeProfileRecord(
            {
              ...createEmptyProfile("p1", "Jugador 1", "🤖", "Explorador"),
              unlockedStageIndex: Math.max(0, Math.min(31, (unlockedLevel - 1) * 4)),
              stageStars
            },
            "p1"
          );
          return {
            store: { version: 3, activeProfileId: "p1", profileOrder: ["p1"], profiles: { p1 } },
            migrated: true
          };
        }
      }
    }
  } catch (err) {
    console.warn("Error leyendo progreso:", err);
  }

  // Migración transparente desde mecano_stars_progress (versión inicial)
  try {
    const rawLegacy = readStorageRaw("mecano_stars_progress");
    const oldStars = rawLegacy ? JSON.parse(rawLegacy) : null;
    if (oldStars && typeof oldStars === "object") {
      const LEGACY_KEYS = [
        "1-indices", "2-filaguia", "3-vocales-ei", "4-expansion",
        "5-frases", "6-cuentos", "7-chistes", "8-galaxia"
      ];
      const stageStars = {};
      let unlockedLevel = 1;
      LEGACY_KEYS.forEach((legacyKey, idx) => {
        const lvlNum = idx + 1;
        const starVal = Math.min(3, Number(oldStars[legacyKey]) || 0);
        if (starVal > 0) {
          stageStars[`${lvlNum}-1`] = starVal;
          unlockedLevel = Math.max(unlockedLevel, Math.min(8, lvlNum + 1));
        }
      });
      const p1 = normalizeProfileRecord(
        {
          ...createEmptyProfile("p1", "Jugador 1", "🤖", "Explorador"),
          unlockedStageIndex: Math.max(0, Math.min(31, (unlockedLevel - 1) * 4)),
          stageStars
        },
        "p1"
      );
      return {
        store: { version: 3, activeProfileId: "p1", profileOrder: ["p1"], profiles: { p1 } },
        migrated: true
      };
    }
  } catch {
    // Ignorar datos legados corruptos y empezar limpio
  }

  const p1 = createEmptyProfile("p1", "Jugador 1", "🤖", "Explorador");
  return {
    store: { version: 3, activeProfileId: "p1", profileOrder: ["p1"], profiles: { p1 } },
    migrated: false
  };
}

function loadV3Store() {
  const { store, migrated } = migrateLegacyToV3Store();
  if (migrated) {
    writeStorageRaw(PROGRESS_STORAGE_KEY, JSON.stringify(store));
  }
  return store;
}

function persistV3Store(store) {
  const cleanStore = normalizeV3Store(store);
  writeStorageRaw(PROGRESS_STORAGE_KEY, JSON.stringify(cleanStore));
  return cleanStore;
}

/** Guarda el perfil activo (o un almacén v3 completo) en localStorage. */
export function saveProgress(progress) {
  if (progress && progress.version === 3 && progress.profiles && typeof progress.profiles === "object") {
    persistV3Store(progress);
    return;
  }
  const store = loadV3Store();
  const targetId = progress?.id && store.profiles[progress.id] ? progress.id : store.activeProfileId;
  store.profiles[targetId] = normalizeProfileRecord({ ...store.profiles[targetId], ...progress, id: targetId }, targetId);
  persistV3Store(store);
}

/** Devuelve el perfil activo completo (compatible con todas las funciones v2). */
export function getProgress() {
  const store = loadV3Store();
  return store.profiles[store.activeProfileId] || store.profiles[store.profileOrder[0]];
}

/** Devuelve el perfil activo completo (alias explícito v3). */
export function getActiveProfile() {
  return getProgress();
}

/** Devuelve un resumen de los hasta 3 perfiles locales y el perfil activo. */
export function getProfilesSummary() {
  const store = loadV3Store();
  const profiles = store.profileOrder.map((id) => {
    const p = store.profiles[id];
    return {
      id: p.id,
      name: p.name,
      avatar: p.avatar,
      playerName: p.playerName,
      totalStars: getTotalStars(p.stageStars),
      currentBelt: p.currentBelt,
      unlockedStageIndex: p.unlockedStageIndex,
      isActive: id === store.activeProfileId
    };
  });
  return {
    activeProfileId: store.activeProfileId,
    maxProfiles: MAX_PROFILES_COUNT,
    profiles
  };
}

/** Crea un nuevo perfil local (máx. 3) y lo activa automáticamente. */
export function createProfile(name, avatar = "🦊", playerName = "Explorador") {
  const store = loadV3Store();
  if (store.profileOrder.length >= MAX_PROFILES_COUNT) {
    return {
      ok: false,
      reason: "max-profiles",
      profile: null,
      activeProfileId: store.activeProfileId
    };
  }
  const nextId = PROFILE_SLOT_IDS.find((slotId) => !store.profiles[slotId]);
  if (!nextId) {
    return {
      ok: false,
      reason: "max-profiles",
      profile: null,
      activeProfileId: store.activeProfileId
    };
  }
  const slotNum = PROFILE_SLOT_IDS.indexOf(nextId) + 1;
  const fallbackAvatar = DEFAULT_PROFILE_AVATARS[slotNum - 1] || "🦊";
  const newProfile = createEmptyProfile(
    nextId,
    sanitizeProfileText(name, `Jugador ${slotNum}`, 20),
    sanitizeProfileText(avatar, fallbackAvatar, 6),
    sanitizeProfileText(playerName, "Explorador", 24)
  );
  store.profiles[nextId] = newProfile;
  store.profileOrder.push(nextId);
  store.activeProfileId = nextId;
  const saved = persistV3Store(store);
  return {
    ok: true,
    profile: saved.profiles[nextId],
    activeProfileId: saved.activeProfileId
  };
}

/** Cambia el perfil activo al indicado por profileId. */
export function switchProfile(profileId) {
  const store = loadV3Store();
  if (!profileId || !store.profiles[profileId]) {
    return {
      ok: false,
      reason: "not-found",
      profile: store.profiles[store.activeProfileId],
      activeProfileId: store.activeProfileId
    };
  }
  store.activeProfileId = profileId;
  const saved = persistV3Store(store);
  return {
    ok: true,
    profile: saved.profiles[profileId],
    activeProfileId: saved.activeProfileId
  };
}

/** Actualiza nombre, avatar y/o playerName de un perfil existente. */
export function updateProfileDetails(profileId, { name, avatar, playerName } = {}) {
  const store = loadV3Store();
  const targetId = profileId || store.activeProfileId;
  const existing = store.profiles[targetId];
  if (!existing) return null;

  const updated = { ...existing };
  if (name !== undefined) {
    updated.name = sanitizeProfileText(name, existing.name, 20);
  }
  if (avatar !== undefined) {
    updated.avatar = sanitizeProfileText(avatar, existing.avatar, 6);
  }
  if (playerName !== undefined) {
    updated.playerName = sanitizeProfileText(playerName, "Explorador", 24);
  }
  store.profiles[targetId] = normalizeProfileRecord(updated, targetId);
  const saved = persistV3Store(store);
  return saved.profiles[targetId];
}

/** Elimina un perfil local siempre que quede al menos 1 perfil activo. */
export function deleteProfile(profileId) {
  const store = loadV3Store();
  if (store.profileOrder.length <= 1) {
    return {
      ok: false,
      reason: "last-profile",
      activeProfileId: store.activeProfileId
    };
  }
  if (!profileId || !store.profiles[profileId]) {
    return {
      ok: false,
      reason: "not-found",
      activeProfileId: store.activeProfileId
    };
  }
  delete store.profiles[profileId];
  store.profileOrder = store.profileOrder.filter((id) => id !== profileId);
  if (store.activeProfileId === profileId) {
    store.activeProfileId = store.profileOrder[0];
  }
  const saved = persistV3Store(store);
  return {
    ok: true,
    activeProfileId: saved.activeProfileId,
    profile: saved.profiles[saved.activeProfileId]
  };
}

/** Devuelve el nombre narrativo ({NOMBRE}) del perfil activo. */
export function getPlayerName() {
  return getProgress().playerName || "Explorador";
}

/** Guarda el nombre narrativo ({NOMBRE}) del perfil activo. */
export function setPlayerName(name) {
  const updated = updateProfileDetails(null, { playerName: name });
  return updated?.playerName || "Explorador";
}

/** Reinicia el progreso del perfil activo al estado inicial (conservando perfil y textos propios). */
export function resetStoredProgress() {
  const store = loadV3Store();
  const active = store.profiles[store.activeProfileId] || createEmptyProfile("p1");
  const reset = createEmptyProfile(active.id, active.name, active.avatar, active.playerName);
  reset.customTexts = Array.isArray(active.customTexts) ? active.customTexts : [];
  store.profiles[active.id] = reset;
  persistV3Store(store);
}

/** Actualiza el rango/cinturón visible de Roby en inicio y juego. */
export function updateRobyBeltUI({ mascotBeltTag, startRobyRank }) {
  const progress = getProgress();
  const beltKey = progress.currentBelt || calculateBelt(progress.stageStars, progress.unlockedStageIndex);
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

/** Formatea una tecla nueva de lección para mostrarla como píldora amigable. */
export function formatKeyPillLabel(keyToken) {
  if (keyToken === "Shift") return "Mayús";
  if (keyToken === "Enter") return "Intro";
  if (keyToken === " ") return "Espacio";
  if (/^[a-zñç]$/.test(keyToken)) return keyToken.toUpperCase();
  return keyToken;
}

/**
 * Renderiza el Mapa de Aventuras en 2 niveles:
 * - Vista 1: Cuadrícula de los 8 Mundos
 * - Vista 2: Banda interactiva de los 4 subniveles del mundo seleccionado
 */
export function renderLevelsMap({
  levelsMapGrid,
  worldStagesPath,
  selectedWorldHeader,
  totalStarsCount,
  currentStageId,
  selectedWorldId,
  onSelectWorld,
  onSelectStage,
  onActivateStage,
  onLockedClick
}) {
  if (!levelsMapGrid) return;
  const progress = getProgress();
  const totalStars = getTotalStars(progress.stageStars);

  if (totalStarsCount) {
    totalStarsCount.textContent = totalStars.toString();
  }

  const activeStage = STAGES[currentStageId] || STAGES["1-1"];
  const activeWorldId = selectedWorldId || activeStage.worldId || 1;

  // Vista 1: 8 Mundos
  levelsMapGrid.innerHTML = "";
  WORLDS.forEach((world) => {
    const firstStage = STAGES[world.stages[0]];
    const isWorldUnlocked = (firstStage?.globalIndex ?? 0) <= progress.unlockedStageIndex;

    let worldStars = 0;
    let completedStages = 0;
    world.stages.forEach((stId) => {
      const s = progress.stageStars[stId] || 0;
      worldStars += s;
      if (s > 0) completedStages++;
    });

    const isCompletedWorld = completedStages === 4;
    const isSelected = activeWorldId === world.id;

    let statusBadge = "🔒";
    if (isWorldUnlocked) {
      statusBadge = isCompletedWorld ? "✅" : "▶️";
    }

    const card = document.createElement("div");
    card.className =
      `level-map-card` +
      `${isSelected ? " is-selected" : ""}` +
      `${!isWorldUnlocked ? " is-locked" : ""}` +
      `${isCompletedWorld ? " is-completed" : ""}`;
    card.setAttribute("role", "button");
    card.setAttribute("tabindex", isWorldUnlocked ? "0" : "-1");
    card.setAttribute(
      "aria-label",
      `${world.name}. ${isWorldUnlocked ? `${completedStages} de 4 fases, ${worldStars} de 12 estrellas` : "Bloqueado"}`
    );
    if (!isWorldUnlocked) card.setAttribute("aria-disabled", "true");

    card.innerHTML =
      `<div class="card-top-row">` +
        `<span>Mundo ${world.id}</span>` +
        `<span class="card-lock-icon" aria-hidden="true">${statusBadge}</span>` +
      `</div>` +
      `<div class="card-icon">${world.icon}</div>` +
      `<div class="card-title" title="${world.shortName}">${world.shortName}</div>` +
      `<div class="world-progress-meta">` +
        `<span class="world-phases-tag">${completedStages}/4 fases</span>` +
        `<span class="world-stars-tag">⭐ ${worldStars}/12</span>` +
      `</div>`;

    const handleWorldPick = () => {
      if (!isWorldUnlocked) {
        if (onLockedClick) onLockedClick(`Mundo ${world.id}`, `Supera la fase final del Mundo ${world.id - 1} para abrir este mundo.`);
        return;
      }
      if (onSelectWorld) onSelectWorld(world);
    };

    card.addEventListener("click", handleWorldPick);
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        handleWorldPick();
      }
    });

    levelsMapGrid.appendChild(card);
  });

  // Vista 2: Banda de los 4 subniveles del mundo seleccionado
  if (!worldStagesPath) return;
  const currentWorld = getWorldById(activeWorldId);
  if (selectedWorldHeader) {
    let wStars = 0;
    let wDone = 0;
    currentWorld.stages.forEach((stId) => {
      const s = progress.stageStars[stId] || 0;
      wStars += s;
      if (s > 0) wDone++;
    });
    selectedWorldHeader.innerHTML =
      `<span class="world-band-title">${currentWorld.icon} ${currentWorld.name}</span>` +
      `<span class="world-band-meta">${wDone}/4 fases · ⭐ ${wStars}/12</span>`;
  }

  worldStagesPath.innerHTML = "";
  currentWorld.stages.forEach((stageId, idx) => {
    const st = STAGES[stageId];
    if (!st) return;
    const isUnlocked = st.globalIndex <= progress.unlockedStageIndex;
    const earnedStars = progress.stageStars[stageId] || 0;
    const isSelected = currentStageId === stageId;

    let stageBadge = "🔒";
    if (isUnlocked) {
      stageBadge = earnedStars > 0 ? "✅" : "▶️";
    }

    const keysHtml = (st.newKeys || []).slice(0, 5).map((k) => {
      const finger = getFingerForKey(k);
      const label = formatKeyPillLabel(k);
      return `<span class="stage-key-chip dot-${finger}">${label}</span>`;
    }).join("");

    let starsHtml = "";
    for (let s = 1; s <= 3; s++) {
      starsHtml += `<span class="card-star${s <= earnedStars ? "" : " star-empty"}">⭐</span>`;
    }

    const stageCard = document.createElement("div");
    stageCard.className =
      `stage-node-card` +
      `${isSelected ? " is-selected" : ""}` +
      `${!isUnlocked ? " is-locked" : ""}` +
      `${earnedStars > 0 ? " is-completed" : ""}` +
      `${st.isBoss ? " is-boss" : ""}`;
    stageCard.dataset.stageId = stageId;
    stageCard.setAttribute("role", "button");
    stageCard.setAttribute("tabindex", isUnlocked ? "0" : "-1");
    stageCard.setAttribute(
      "aria-label",
      `Fase ${st.worldId}.${st.stageNumber}: ${st.shortTitle}. ${isUnlocked ? `${earnedStars} estrellas` : "Bloqueada"}`
    );
    if (!isUnlocked) stageCard.setAttribute("aria-disabled", "true");

    const phaseLabel = st.isBoss ? `🏆 Reto ${st.stageNumber}` : `Fase ${st.stageNumber}`;
    stageCard.innerHTML =
      `<div class="stage-node-top">` +
        `<span class="stage-node-num">${phaseLabel}</span>` +
        `<span class="stage-node-status" aria-hidden="true">${stageBadge}</span>` +
      `</div>` +
      `<div class="stage-node-title" title="${st.title}">${st.shortTitle}</div>` +
      `<div class="stage-node-keys">${keysHtml}</div>` +
      `<div class="stage-node-stars">${starsHtml}</div>`;

    const pickStage = () => {
      if (!isUnlocked) {
        if (onLockedClick) {
          onLockedClick(
            `Fase ${st.worldId}.${st.stageNumber}`,
            `Completa la fase anterior con al menos ${st.minAccuracy}% de acierto para desbloquearla.`
          );
        }
        return;
      }
      if (onSelectStage) onSelectStage(st);
    };

    stageCard.addEventListener("click", pickStage);
    stageCard.addEventListener("dblclick", () => {
      if (!isUnlocked) return;
      pickStage();
      if (onActivateStage) onActivateStage(st);
    });
    stageCard.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        if (!isUnlocked) {
          pickStage();
          return;
        }
        pickStage();
        if (onActivateStage) onActivateStage(st);
      }
    });

    worldStagesPath.appendChild(stageCard);

    if (idx < currentWorld.stages.length - 1) {
      const connector = document.createElement("span");
      connector.className = `stage-path-arrow${(STAGES[currentWorld.stages[idx + 1]]?.globalIndex ?? 99) <= progress.unlockedStageIndex ? " is-open" : ""}`;
      connector.setAttribute("aria-hidden", "true");
      connector.textContent = "➔";
      worldStagesPath.appendChild(connector);
    }
  });
}

/** Rellena los selectores de nivel con <optgroup> por Mundo y sus 32 fases. */
export function populateLevelSelects(selectElements, currentStageId) {
  const progress = getProgress();
  selectElements.forEach((selectEl) => {
    if (!selectEl) return;
    selectEl.innerHTML = "";
    WORLDS.forEach((world) => {
      const group = document.createElement("optgroup");
      group.label = `${world.icon} ${world.name}`;
      world.stages.forEach((stageId) => {
        const st = STAGES[stageId];
        if (!st) return;
        const opt = document.createElement("option");
        opt.value = stageId;
        const stars = progress.stageStars[stageId] || 0;
        const starBadge = stars > 0 ? ` [${"⭐".repeat(stars)}]` : "";
        opt.textContent = `${stageId} · ${st.title}${starBadge}`;
        group.appendChild(opt);
      });
      selectEl.appendChild(group);
    });
    if (currentStageId) selectEl.value = currentStageId;
  });
}

/** Actualiza las etiquetas con estrellas dentro de los selectores ya poblados. */
export function updateLevelSelectLabels(selectElements) {
  const progress = getProgress();
  selectElements.forEach((selectEl) => {
    if (!selectEl) return;
    Array.from(selectEl.options).forEach((opt) => {
      const st = STAGES[opt.value];
      if (!st) return;
      const stars = progress.stageStars[st.id] || 0;
      const starBadge = stars > 0 ? ` [${"⭐".repeat(stars)}]` : "";
      opt.textContent = `${st.id} · ${st.title}${starBadge}`;
    });
  });
}

/** Registra una victoria en la fase indicada del perfil activo, desbloquea la siguiente y evalúa cinturón. */
export function saveLevelCompletion(stageId, newStars) {
  const progress = getProgress();
  const prevStars = progress.stageStars[stageId] || 0;
  const prevRewardsSet = new Set(progress.unlockedRewards || []);
  let updated = false;

  if (newStars > prevStars) {
    progress.stageStars[stageId] = newStars;
    updated = true;
  }

  const stageObj = STAGES[stageId];
  const stageIdx = stageObj?.globalIndex ?? STAGE_SEQUENCE.indexOf(stageId);
  const nextStageIdx = Math.min(STAGE_SEQUENCE.length - 1, stageIdx + 1);
  if (nextStageIdx > progress.unlockedStageIndex) {
    progress.unlockedStageIndex = nextStageIdx;
    updated = true;
  }

  const prevBelt = progress.currentBelt || "blanco";
  const newBelt = calculateBelt(progress.stageStars, progress.unlockedStageIndex);
  let beltUpgraded = false;
  if (newBelt !== prevBelt) {
    progress.currentBelt = newBelt;
    beltUpgraded = true;
    updated = true;
  }

  const computedRewards = computeUnlockedRewards(progress, getTotalStars(progress.stageStars));
  const mergedRewards = Array.from(new Set([...(progress.unlockedRewards || []), ...computedRewards]));
  const newlyUnlockedRewards = mergedRewards.filter((id) => !prevRewardsSet.has(id));
  if (newlyUnlockedRewards.length > 0) {
    progress.unlockedRewards = mergedRewards;
    updated = true;
  }

  if (updated) {
    saveProgress(progress);
  }

  const isWorldConquered = Boolean(stageObj?.isBoss);
  const firstWorldConquest = isWorldConquered && prevStars === 0;
  return {
    updated,
    beltUpgraded,
    newBelt,
    prevBelt,
    newlyUnlockedRewards,
    isWorldConquered,
    firstWorldConquest
  };
}

/** Registra un fallo real en una tecla para sugerir Repaso Mágico persistente. */
export function recordProblemKeyError(char) {
  if (typeof char !== "string" || char.length < 1 || char.length > 2) return {};
  const key = char.toLowerCase();
  const progress = getProgress();
  progress.problemKeys[key] = Math.min(99, (progress.problemKeys[key] || 0) + 1);
  saveProgress(progress);
  return progress.problemKeys;
}

/** Reduce o limpia una tecla problemática tras acertarla en Repaso Mágico. */
export function decrementProblemKey(char, amount = 1) {
  if (typeof char !== "string" || char.length < 1 || char.length > 2) {
    return { cleared: false, remaining: 0 };
  }
  const key = char.toLowerCase();
  const progress = getProgress();
  const prev = progress.problemKeys[key] || 0;
  if (prev <= 0) return { cleared: false, remaining: 0 };
  const next = prev - Math.max(1, Number(amount) || 1);
  if (next <= 0) {
    delete progress.problemKeys[key];
    saveProgress(progress);
    return { cleared: true, remaining: 0 };
  }
  progress.problemKeys[key] = next;
  saveProgress(progress);
  return { cleared: false, remaining: next };
}

/** Devuelve las teclas pendientes de refuerzo ordenadas de mayor a menor fallo. */
export function getPendingProblemKeys(limit = 5) {
  const progress = getProgress();
  return Object.entries(progress.problemKeys || {})
    .filter(([, count]) => count > 0)
    .sort((a, b) => b[1] - a[1])
    .slice(0, Math.max(1, limit))
    .map(([char, count]) => ({ char, count }));
}

/** Registra la latencia y acierto/fallo por tecla en el perfil activo (80..4000 ms). */
export function recordKeystrokeTiming(char, isHit, elapsedMs) {
  if (typeof char !== "string" || char.length < 1 || char.length > 2) return null;
  const key = char === "\n" ? "\n" : char.toLowerCase();
  const progress = getProgress();
  const current = progress.keyStats[key] || { hits: 0, errors: 0, totalMs: 0, avgMs: 0 };

  if (isHit) current.hits += 1;
  else current.errors += 1;

  const hasTiming = elapsedMs !== null && elapsedMs !== undefined && Number.isFinite(Number(elapsedMs));
  if (hasTiming) {
    const clampedMs = Math.min(4000, Math.max(80, Math.round(Number(elapsedMs))));
    current.totalMs += clampedMs;
  }

  const totalCount = current.hits + current.errors;
  current.avgMs = totalCount > 0 && current.totalMs > 0 ? Math.round(current.totalMs / totalCount) : 0;

  progress.keyStats[key] = current;
  saveProgress(progress);
  return { ...current };
}

/** Guarda el resumen de una ronda completada (conserva hasta las últimas 15 sesiones). */
export function recordSessionSummary({ date, stageId, ppm, accuracy, errors } = {}) {
  const progress = getProgress();
  const entry = {
    date: typeof date === "string" && date ? date : new Date().toISOString(),
    stageId: typeof stageId === "string" && stageId ? stageId : "1-1",
    ppm: Math.max(0, Math.round(Number(ppm) || 0)),
    accuracy: Math.min(100, Math.max(0, Math.round(Number(accuracy) || 0))),
    errors: Math.max(0, Math.round(Number(errors) || 0))
  };
  progress.sessionHistory = [...(progress.sessionHistory || []), entry].slice(-MAX_SESSION_HISTORY);
  saveProgress(progress);
  return progress.sessionHistory.map((s) => ({ ...s }));
}

/** Devuelve las estadísticas acumuladas por tecla del perfil activo. */
export function getKeyStats() {
  const progress = getProgress();
  const copy = {};
  Object.entries(progress.keyStats || {}).forEach(([k, v]) => {
    copy[k] = { ...v };
  });
  return copy;
}

/** Devuelve el historial de hasta 15 sesiones del perfil activo. */
export function getSessionHistory() {
  const progress = getProgress();
  return (progress.sessionHistory || []).map((s) => ({ ...s }));
}

/** Devuelve las teclas más flojas ordenadas por tasa de fallo, pendientes y velocidad. */
export function getWeakestKeys(limit = 4) {
  const progress = getProgress();
  const stats = progress.keyStats || {};
  const problemKeys = progress.problemKeys || {};
  const candidateChars = new Set([...Object.keys(stats), ...Object.keys(problemKeys)]);

  const ranked = [];
  candidateChars.forEach((char) => {
    if (!char || char === " " || char === "\n") return;
    const entry = stats[char] || { hits: 0, errors: 0, totalMs: 0, avgMs: 0 };
    const pendingCount = Number(problemKeys[char]) || 0;
    const total = entry.hits + entry.errors;
    if (total <= 0 && pendingCount <= 0) return;

    const accuracy = total > 0 ? Math.round((entry.hits / total) * 100) : 0;
    const errorRate = total > 0 ? entry.errors / total : 1;
    const weaknessScore = errorRate * 1000 + pendingCount * 15 + (entry.avgMs || 0) / 25;

    ranked.push({
      char,
      hits: entry.hits,
      errors: entry.errors,
      totalMs: entry.totalMs,
      avgMs: entry.avgMs,
      accuracy,
      count: Math.max(pendingCount, entry.errors),
      _score: weaknessScore
    });
  });

  return ranked
    .sort((a, b) => b._score - a._score || b.errors - a.errors || b.avgMs - a.avgMs)
    .slice(0, Math.max(1, limit))
    .map(({ _score, ...clean }) => clean);
}

/** Devuelve los packs de textos personalizados del perfil activo. */
export function getCustomTexts() {
  const progress = getProgress();
  return (progress.customTexts || []).map((pack) => ({
    ...pack,
    items: [...(pack.items || [])]
  }));
}

/** Persiste la lista de textos personalizados del perfil activo. */
export function saveCustomTexts(list) {
  const progress = getProgress();
  progress.customTexts = normalizeCustomTextsList(Array.isArray(list) ? list : []);
  saveProgress(progress);
  return getCustomTexts();
}

/** Registra una puntuación en Arcade, actualiza récords y desbloquea insignias exclusivas. */
export function recordArcadeScore(gameId, score) {
  const cleanGameId = typeof gameId === "string" && gameId ? gameId : "balloons";
  const cleanScore = Math.max(0, Math.round(Number(score) || 0));
  const progress = getProgress();
  const records = { ...(progress.arcadeStats?.records || {}) };
  const prevRecord = records[cleanGameId] || 0;
  const isNewRecord = cleanScore > prevRecord;
  if (isNewRecord) {
    records[cleanGameId] = cleanScore;
  }

  const prevBadges = new Set(progress.arcadeStats?.badges || []);
  const prevRewards = new Set(progress.unlockedRewards || []);

  const nextArcadeStats = {
    records,
    badges: Array.from(prevBadges)
  };
  progress.arcadeStats = nextArcadeStats;

  const newlyUnlockedBadges = [];
  ARCADE_BADGES.forEach((badge) => {
    const earnedNow =
      (badge.gameId === cleanGameId && cleanScore >= badge.minScore) ||
      badge.isUnlocked(progress);
    if (earnedNow) {
      if (!prevBadges.has(badge.id)) {
        prevBadges.add(badge.id);
        newlyUnlockedBadges.push(badge);
      }
      prevRewards.add(badge.id);
    }
  });

  progress.arcadeStats = {
    records,
    badges: Array.from(prevBadges)
  };
  progress.unlockedRewards = Array.from(prevRewards);
  saveProgress(progress);

  return {
    isNewRecord,
    record: records[cleanGameId] || 0,
    prevRecord,
    newlyUnlockedBadges,
    newlyUnlockedBadgeIds: newlyUnlockedBadges.map((b) => b.id)
  };
}

/** Sincroniza los premios desbloqueados según las estrellas, fases y logros Arcade actuales. */
export function syncProgressRewards() {
  const progress = getProgress();
  const prevSet = new Set(progress.unlockedRewards || []);
  const computed = computeUnlockedRewards(progress, getTotalStars(progress.stageStars));
  const merged = Array.from(new Set(["classic", ...(progress.unlockedRewards || []), ...computed]));
  const newlyUnlocked = merged.filter((id) => !prevSet.has(id));
  if (newlyUnlocked.length > 0) {
    progress.unlockedRewards = merged;
    saveProgress(progress);
  }
  return { progress, newlyUnlocked };
}

/** Equipa o des-equipa un premio visual, tema de teclado o pack de sonido de la Mochila de Roby. */
export function setEquippedReward(slot, rewardId) {
  const validSlots = new Set(["frame", "flair", "keyboardTheme", "soundPack"]);
  const progress = getProgress();
  if (!validSlots.has(slot)) return progress.equipped;

  const unlockedSet = new Set(progress.unlockedRewards || []);
  const current = progress.equipped?.[slot] ?? null;

  if (slot === "keyboardTheme") {
    if (!rewardId || rewardId === current) {
      progress.equipped.keyboardTheme = "classic";
    } else if (
      KEYBOARD_THEMES.some((t) => t.id === rewardId) &&
      (rewardId === "classic" || unlockedSet.has(rewardId))
    ) {
      progress.equipped.keyboardTheme = rewardId;
    }
    saveProgress(progress);
    return progress.equipped;
  }

  if (slot === "soundPack") {
    if (!rewardId || rewardId === current) {
      progress.equipped.soundPack = "classic";
    } else if (
      SOUND_PACK_REWARDS.some((s) => s.id === rewardId) &&
      (rewardId === "classic" || unlockedSet.has(rewardId))
    ) {
      progress.equipped.soundPack = rewardId;
    }
    saveProgress(progress);
    return progress.equipped;
  }

  const canEquipFlair =
    slot === "flair" &&
    (ROBY_REWARDS.some((r) => r.id === rewardId && r.slot === "flair") ||
      ARCADE_BADGES.some((b) => b.id === rewardId));
  const canEquipFrame = slot === "frame" && ROBY_REWARDS.some((r) => r.id === rewardId && r.slot === "frame");

  if (!rewardId || rewardId === current) {
    progress.equipped[slot] = null;
  } else if (unlockedSet.has(rewardId) && (canEquipFlair || canEquipFrame)) {
    progress.equipped[slot] = rewardId;
  }

  saveProgress(progress);
  return progress.equipped;
}
