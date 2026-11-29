// =============================================================================
// CATÁLOGO DE MEDALLAS, ACCESORIOS, TEMAS DE TECLADO, SONIDOS, NAVE Y ARCADE
// =============================================================================

import { WORLDS, ROBY_SHIP_PARTS } from "./levels.js";

/** 8 medallas de Mundo desbloqueadas al superar cada fase jefe (.4). */
export const WORLD_MEDALS = WORLDS.map((w) => ({
  id: `medal-w${w.id}`,
  worldId: w.id,
  stageId: `${w.id}-4`,
  icon: w.icon,
  name: `Medalla M${w.id}`,
  title: `Conquistador de ${w.shortName}`,
  hint: `Supera el reto ${w.id}-4`
}));

/**
 * Premios equipables para Roby desbloqueados por conquista de Mundos e hitos de estrellas.
 * Slots: "flair" (emblema flotante) y "frame" (marco temático del retrato).
 */
export const ROBY_REWARDS = [
  {
    id: "flair-star",
    slot: "flair",
    icon: "🌟",
    name: "Estrellita Guía",
    desc: "Brilla junto a Roby en cada letra.",
    ruleText: "Conquista Mundo 1 o consigue 9 estrellas",
    isUnlocked: (prog, totalStars) => (prog.stageStars?.["1-4"] || 0) > 0 || totalStars >= 9
  },
  {
    id: "frame-meadow",
    slot: "frame",
    icon: "🌈",
    name: "Marco Arcoíris",
    desc: "Marco mágico multicolor para Roby.",
    ruleText: "Conquista Mundo 2 o consigue 18 estrellas",
    isUnlocked: (prog, totalStars) => (prog.stageStars?.["2-4"] || 0) > 0 || totalStars >= 18
  },
  {
    id: "flair-rocket",
    slot: "flair",
    icon: "🚀",
    name: "Mini Cohete",
    desc: "Acompaña tus manos hacia la fila superior.",
    ruleText: "Conquista Mundo 3 o consigue 28 estrellas",
    isUnlocked: (prog, totalStars) => (prog.stageStars?.["3-4"] || 0) > 0 || totalStars >= 28
  },
  {
    id: "frame-gold",
    slot: "frame",
    icon: "✨",
    name: "Marco Tesoro",
    desc: "Borde dorado de campeón aventurero.",
    ruleText: "Conquista Mundo 4 o consigue 38 estrellas",
    isUnlocked: (prog, totalStars) => (prog.stageStars?.["4-4"] || 0) > 0 || totalStars >= 38
  },
  {
    id: "flair-shield",
    slot: "flair",
    icon: "🛡️",
    name: "Insignia Escudo",
    desc: "Símbolo de dominio del abecedario.",
    ruleText: "Conquista Mundo 5 o consigue 48 estrellas",
    isUnlocked: (prog, totalStars) => (prog.stageStars?.["5-4"] || 0) > 0 || totalStars >= 48
  },
  {
    id: "frame-magic",
    slot: "frame",
    icon: "🔮",
    name: "Marco Encantado",
    desc: "Destello violeta de cuentos y tildes.",
    ruleText: "Conquista Mundo 6 o consigue 60 estrellas",
    isUnlocked: (prog, totalStars) => (prog.stageStars?.["6-4"] || 0) > 0 || totalStars >= 60
  },
  {
    id: "flair-music",
    slot: "flair",
    icon: "🎖️",
    name: "Insignia Expresiva",
    desc: "Medalla brillante de números y signos.",
    ruleText: "Conquista Mundo 7 o consigue 72 estrellas",
    isUnlocked: (prog, totalStars) => (prog.stageStars?.["7-4"] || 0) > 0 || totalStars >= 72
  },
  {
    id: "flair-crown",
    slot: "flair",
    icon: "👑",
    name: "Corona Galáctica",
    desc: "El emblema supremo del Gran Maestro.",
    ruleText: "Conquista Mundo 8 o consigue 84 estrellas",
    isUnlocked: (prog, totalStars) => (prog.stageStars?.["8-4"] || 0) > 0 || totalStars >= 84
  }
];

/** Temas visuales equipables para el teclado ISO-ES. */
export const KEYBOARD_THEMES = [
  {
    id: "classic",
    slot: "keyboardTheme",
    icon: "⌨️",
    name: "Teclado Clásico",
    desc: "Colores pedagógicos originales y nítidos.",
    ruleText: "Disponible desde el inicio",
    isUnlocked: () => true
  },
  {
    id: "pastel",
    slot: "keyboardTheme",
    icon: "🍬",
    name: "Teclado Pastel",
    desc: "Tonos dulces de nube y caramelo.",
    ruleText: "Conquista Mundo 2 o consigue 15 estrellas",
    isUnlocked: (prog, totalStars) => (prog.stageStars?.["2-4"] || 0) > 0 || totalStars >= 15
  },
  {
    id: "jungle",
    slot: "keyboardTheme",
    icon: "🌿",
    name: "Teclado Selva",
    desc: "Teclas frescas de bosque tropical.",
    ruleText: "Conquista Mundo 4 o consigue 35 estrellas",
    isUnlocked: (prog, totalStars) => (prog.stageStars?.["4-4"] || 0) > 0 || totalStars >= 35
  },
  {
    id: "galaxy",
    slot: "keyboardTheme",
    icon: "🌌",
    name: "Teclado Galaxia",
    desc: "Teclas nocturnas con brillo cósmico.",
    ruleText: "Conquista Mundo 6 o consigue 56 estrellas",
    isUnlocked: (prog, totalStars) => (prog.stageStars?.["6-4"] || 0) > 0 || totalStars >= 56
  }
];

/** Paquetes de efectos sonoros equipables para teclas y logros. */
export const SOUND_PACK_REWARDS = [
  {
    id: "classic",
    slot: "soundPack",
    icon: "🔔",
    name: "Sonido Clásico",
    desc: "Efectos originales suaves del juego.",
    ruleText: "Disponible desde el inicio",
    isUnlocked: () => true
  },
  {
    id: "piano",
    slot: "soundPack",
    icon: "🎹",
    name: "Piano Mágico",
    desc: "Notas suaves musicales en cada letra.",
    ruleText: "Conquista Mundo 1 o consigue 10 estrellas",
    isUnlocked: (prog, totalStars) => (prog.stageStars?.["1-4"] || 0) > 0 || totalStars >= 10
  },
  {
    id: "bubbles",
    slot: "soundPack",
    icon: "💧",
    name: "Burbujas",
    desc: "Pompas cristalinas al escribir palabras.",
    ruleText: "Conquista Mundo 3 o consigue 24 estrellas",
    isUnlocked: (prog, totalStars) => (prog.stageStars?.["3-4"] || 0) > 0 || totalStars >= 24
  },
  {
    id: "arcade",
    slot: "soundPack",
    icon: "🕹️",
    name: "Arcade Retro",
    desc: "Tonos alegres estilo consola clásica.",
    ruleText: "Conquista Mundo 5 o consigue 45 estrellas",
    isUnlocked: (prog, totalStars) => (prog.stageStars?.["5-4"] || 0) > 0 || totalStars >= 45
  }
];

/** 3 insignias exclusivas desbloqueadas al superar retos en los minijuegos Arcade. */
export const ARCADE_BADGES = [
  {
    id: "arcade-balloons",
    gameId: "balloons",
    slot: "badge",
    minScore: 18,
    icon: "🎈",
    name: "Cazador de Globos",
    desc: "Explota 18 o más globos en 60 segundos.",
    ruleText: "Consigue ≥ 18 pts en Globos de Letras",
    isUnlocked: (prog) =>
      (prog.arcadeStats?.records?.balloons || 0) >= 18 ||
      (Array.isArray(prog.arcadeStats?.badges) && prog.arcadeStats.badges.includes("arcade-balloons"))
  },
  {
    id: "arcade-bridge",
    gameId: "bridge",
    slot: "badge",
    minScore: 10,
    icon: "🌉",
    name: "Constructor de Puentes",
    desc: "Coloca 10 o más palabras en Repara el Puente.",
    ruleText: "Consigue ≥ 10 palabras en Repara el Puente",
    isUnlocked: (prog) =>
      (prog.arcadeStats?.records?.bridge || 0) >= 10 ||
      (Array.isArray(prog.arcadeStats?.badges) && prog.arcadeStats.badges.includes("arcade-bridge"))
  },
  {
    id: "arcade-meteors",
    gameId: "meteors",
    slot: "badge",
    minScore: 12,
    icon: "☄️",
    name: "Escudo Galáctico",
    desc: "Detén 12 o más meteoritos en 60 segundos.",
    ruleText: "Consigue ≥ 12 meteoritos en Lluvia de Meteoritos",
    isUnlocked: (prog) =>
      (prog.arcadeStats?.records?.meteors || 0) >= 12 ||
      (Array.isArray(prog.arcadeStats?.badges) && prog.arcadeStats.badges.includes("arcade-meteors"))
  }
];

/** Calcula qué medallas, accesorios, temas, packs y logros Arcade están desbloqueados. */
export function computeUnlockedRewards(progress = {}, totalStars = 0) {
  const unlockedIds = new Set(Array.isArray(progress.unlockedRewards) ? progress.unlockedRewards : []);
  unlockedIds.add("classic");

  WORLD_MEDALS.forEach((m) => {
    if ((progress.stageStars?.[m.stageId] || 0) > 0) unlockedIds.add(m.id);
  });
  [...ROBY_REWARDS, ...KEYBOARD_THEMES, ...SOUND_PACK_REWARDS, ...ARCADE_BADGES].forEach((item) => {
    if (item.isUnlocked(progress, totalStars)) {
      unlockedIds.add(item.id);
    }
  });
  return Array.from(unlockedIds);
}

/** Mapea las 8 fases jefe (.4) conquistadas a piezas restauradas de la Nave de Roby (X/8). */
export function getShipPartsProgress(progress = {}) {
  const stageStars = progress?.stageStars || {};
  const parts = ROBY_SHIP_PARTS.map((part) => {
    const stageId = `${part.worldId}-4`;
    return {
      ...part,
      stageId,
      restored: (Number(stageStars[stageId]) || 0) > 0
    };
  });
  const restoredCount = parts.filter((p) => p.restored).length;
  return {
    restoredCount,
    totalCount: parts.length,
    percent: parts.length > 0 ? Math.round((restoredCount / parts.length) * 100) : 0,
    isComplete: parts.length > 0 && restoredCount === parts.length,
    parts
  };
}

/** Devuelve los objetos de premio desbloqueados específicamente para mostrar al completar un Mundo. */
export function getWorldCompletionShowcase(worldId) {
  const medal = WORLD_MEDALS.find((m) => m.worldId === worldId) || null;
  const worldRewardMap = {
    1: "flair-star",
    2: "frame-meadow",
    3: "flair-rocket",
    4: "frame-gold",
    5: "flair-shield",
    6: "frame-magic",
    7: "flair-music",
    8: "flair-crown"
  };
  const reward = ROBY_REWARDS.find((r) => r.id === worldRewardMap[worldId]) || null;
  return { medal, reward };
}

/** Aplica visualmente el marco y el emblema equipados sobre el retrato de Roby. */
export function applyEquippedVisualsToRoby({ avatarWrappers = [], equipped = {} }) {
  const frameClassList = ["frame-meadow", "frame-gold", "frame-magic"];
  const flairObj =
    ROBY_REWARDS.find((r) => r.id === equipped.flair) ||
    ARCADE_BADGES.find((b) => b.id === equipped.flair) ||
    null;

  avatarWrappers.forEach((wrap) => {
    if (!wrap) return;
    frameClassList.forEach((cls) => wrap.classList.remove(cls));
    if (equipped.frame && frameClassList.includes(equipped.frame)) {
      wrap.classList.add(equipped.frame);
    }

    let badgeEl = wrap.querySelector(".roby-equipped-flair");
    if (flairObj) {
      if (!badgeEl) {
        badgeEl = document.createElement("span");
        badgeEl.className = "roby-equipped-flair";
        badgeEl.setAttribute("aria-hidden", "true");
        wrap.appendChild(badgeEl);
      }
      badgeEl.textContent = flairObj.icon;
      badgeEl.title = flairObj.name;
      badgeEl.classList.remove("hidden");
    } else if (badgeEl) {
      badgeEl.classList.add("hidden");
    }
  });
}

/** Aplica el tema visual del teclado ISO-ES sobre #keyboard (o document.body como respaldo). */
export function applyKeyboardTheme(themeId = "classic") {
  const resolvedTheme = KEYBOARD_THEMES.some((t) => t.id === themeId) ? themeId : "classic";
  if (typeof document === "undefined") return resolvedTheme;
  const target = document.getElementById("keyboard") || document.body;
  if (target) {
    target.setAttribute("data-keyboard-theme", resolvedTheme);
  }
  return resolvedTheme;
}
