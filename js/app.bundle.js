// =============================================================================
// ARCHIVO GENERADO AUTOMÁTICAMENTE DESDE /js/*.js (NO EDITAR A MANO)
// Permite abrir index.html directamente desde el explorador (file://) sin CORS.
// Regenerar con: node scripts/build-bundle.mjs
// =============================================================================
(() => {
  "use strict";

// --- levels.js ---
// =============================================================================
// MECANO AVENTURA KIDS - CURRÍCULO PROGRESIVO (8 MUNDOS × 4 SUBNIVELES = 32 FASES)
// Fuente única de verdad pedagógica ISO-ES (96 estrellas)
// =============================================================================

/** Cinturones evolutivos de Roby recalibrados para 32 fases (96 estrellas máx.). */
const ROBY_BELTS = {
  blanco: {
    id: "blanco",
    name: "Cinturón Blanco",
    title: "Roby Aprendiz",
    color: "#f1f2f6",
    emoji: "🥋⚪",
    minStageIndex: 0,
    minStars: 0,
    cheer: "¡Has comenzado tu camino de supermecanógrafo con Roby!"
  },
  amarillo: {
    id: "amarillo",
    name: "Cinturón Amarillo",
    title: "Roby Explorador",
    color: "#ffd32a",
    emoji: "🥋🟡",
    minStageIndex: 8,
    minStars: 18,
    cheer: "¡Guau! ¡Eres un explorador veloz del teclado!"
  },
  verde: {
    id: "verde",
    name: "Cinturón Verde",
    title: "Roby Ninja del Teclado",
    color: "#2ed573",
    emoji: "🥋🟢",
    minStageIndex: 16,
    minStars: 42,
    cheer: "¡Sensacional! ¡Tus dedos se mueven veloces como un ninja!"
  },
  negro: {
    id: "negro",
    name: "Cinturón Negro y Corona",
    title: "Gran Maestro Roby",
    color: "#ffa502",
    emoji: "🥋⚫👑",
    minStageIndex: 24,
    minStars: 66,
    cheer: "¡Perfección legendaria! ¡Eres el Gran Maestro del Teclado!"
  }
};

/** Las 8 piezas de la Nave de Roby que se restauran al superar cada fase jefe (.4). */
const ROBY_SHIP_PARTS = [
  {
    worldId: 1,
    id: "ship-compass",
    icon: "🧭",
    name: "Brújula Estelar",
    desc: "Orienta la nave de Roby desde la fila guía hacia toda la galaxia."
  },
  {
    worldId: 2,
    id: "ship-engine",
    icon: "⚡",
    name: "Motor de Vocales",
    desc: "Enciende los propulsores con la energía de las cinco vocales."
  },
  {
    worldId: 3,
    id: "ship-wings",
    icon: "🛸",
    name: "Alas Cósmicas",
    desc: "Estabilizan el vuelo suave por toda la fila superior del teclado."
  },
  {
    worldId: 4,
    id: "ship-helm",
    icon: "🎡",
    name: "Timón Espacial",
    desc: "Permite maniobrar con destreza bajando hacia la fila inferior."
  },
  {
    worldId: 5,
    id: "ship-shield",
    icon: "🛡️",
    name: "Escudo Estelar",
    desc: "Protege la nave con el dominio completo de las 27 letras."
  },
  {
    worldId: 6,
    id: "ship-crystal",
    icon: "💎",
    name: "Cristal de Tildes",
    desc: "Amplifica la señal con mayúsculas, tildes y diéresis perfectas."
  },
  {
    worldId: 7,
    id: "ship-radar",
    icon: "📡",
    name: "Radar Numérico",
    desc: "Localiza coordenadas del 0 al 9 y mensajes con ¡! y ¿?."
  },
  {
    worldId: 8,
    id: "ship-core",
    icon: "🌟",
    name: "Núcleo Galáctico",
    desc: "Devuelve toda su luz y potencia legendaria a la nave de Roby."
  }
];

const SAFE_PLAYER_FALLBACKS = [
  "Explorador",
  "explorador",
  "amigo",
  "compi",
  "piloto",
  "jefe",
  "hada",
  "aliado",
  "alfa",
  "ada"
];

function isTextWithinAllowedKeys(text, allowedSet) {
  if (!text || text.length === 0) return false;
  for (const ch of text) {
    if (!allowedSet.has(ch)) return false;
  }
  return true;
}

/**
 * Reemplaza `{NOMBRE}` por `playerName` (por defecto `"Explorador"`),
 * adaptándolo automáticamente a `allowedKeys` cuando la fase aún no ha desbloqueado
 * todas las letras o mayúsculas del nombre elegido.
 */
function formatStageTextForPlayer(text, playerName = "Explorador", allowedKeys = null) {
  const source = typeof text === "string" ? text : String(text ?? "");
  if (!source.includes("{NOMBRE}")) return source;

  const cleanName = typeof playerName === "string" ? playerName.trim() : "";
  const desired = cleanName || "Explorador";

  if (!allowedKeys) {
    return source.replace(/\{NOMBRE\}/g, desired);
  }

  const allowedSet = allowedKeys instanceof Set ? allowedKeys : new Set(allowedKeys);
  let resolved = null;

  if (isTextWithinAllowedKeys(desired, allowedSet)) {
    resolved = desired;
  } else {
    const lowerDesired = desired.toLowerCase();
    if (isTextWithinAllowedKeys(lowerDesired, allowedSet)) {
      resolved = lowerDesired;
    } else {
      for (const fallback of SAFE_PLAYER_FALLBACKS) {
        if (isTextWithinAllowedKeys(fallback, allowedSet)) {
          resolved = fallback;
          break;
        }
      }
    }
  }

  if (!resolved) {
    const filtered = Array.from(desired).filter((ch) => allowedSet.has(ch)).join("").trim();
    if (filtered) {
      resolved = filtered;
    } else {
      resolved = Array.from(allowedSet).find((ch) => ch !== " " && ch !== "\n") || "";
    }
  }

  return source.replace(/\{NOMBRE\}/g, resolved);
}

// Teclas acumulativas paso a paso para evitar cualquier letra adelantada
const K_1_1 = ["f", "j", " "];
const K_1_2 = [...K_1_1, "d", "k"];
const K_1_3 = [...K_1_2, "s", "l"];
const K_1_4 = [...K_1_3, "a", "ñ"];

const K_2_1 = [...K_1_4, "g", "h"];
const K_2_2 = [...K_2_1, "e", "i"];
const K_2_3 = [...K_2_2, "o", "u"];
const K_2_4 = [...K_2_3];

const K_3_1 = [...K_2_4, "r", "t"];
const K_3_2 = [...K_3_1, "p", "y"];
const K_3_3 = [...K_3_2, "q", "w"];
const K_3_4 = [...K_3_3];

const K_4_1 = [...K_3_4, "n", "m"];
const K_4_2 = [...K_4_1, "c", "v"];
const K_4_3 = [...K_4_2, "b"];
const K_4_4 = [...K_4_3];

const K_5_1 = [...K_4_4, "z", "x"];
const K_5_2 = [...K_5_1, ",", "."];
const K_5_3 = [...K_5_2];
const K_5_4 = [...K_5_3];

const UPPER_LEFT = "ASDFGQWERTZXCVB".split("");
const UPPER_RIGHT = "HJKLYUIOPNMÑ".split("");
const K_6_1 = [...K_5_4, ...UPPER_LEFT];
const K_6_2 = [...K_6_1, ...UPPER_RIGHT];
const K_6_3 = [...K_6_2, ..."áéíóúÁÉÍÓÚüÜ".split("")];
const K_6_4 = [...K_6_3];

const K_7_1 = [...K_6_4, ..."12345".split("")];
const K_7_2 = [...K_7_1, ..."67890".split("")];
const K_7_3 = [...K_7_2, ..."¡!¿?-".split("")];
const K_7_4 = [...K_7_3];

const K_8_1 = [...K_7_4];
const K_8_2 = [...K_8_1, ":", ";", "\n"];
const K_8_3 = [...K_8_2];
const K_8_4 = [...K_8_3];

/** Definición de los 8 Mundos didácticos. */
const WORLDS = [
  {
    id: 1,
    icon: "🎯",
    name: "Mundo 1: La Fila Guía",
    shortName: "Fila Guía",
    description: "Coloca tus manitas en su casita y domina toda la fila central del teclado.",
    intro: "¡Bienvenido a bordo, {NOMBRE}! La nave de Roby necesita recuperar su Brújula Estelar en la fila guía.",
    beltTier: "blanco",
    stages: ["1-1", "1-2", "1-3", "1-4"]
  },
  {
    id: 2,
    icon: "🏠",
    name: "Mundo 2: El Centro y las 5 Vocales",
    shortName: "Centro y Vocales",
    description: "Añade la G, la H y las cinco vocales mágicas (A, E, I, O, U) para formar palabras reales.",
    intro: "¡Genial, {NOMBRE}! Con la brújula lista, enciende el Motor de Vocales dominando G, H y las 5 vocales.",
    beltTier: "blanco",
    stages: ["2-1", "2-2", "2-3", "2-4"]
  },
  {
    id: 3,
    icon: "🚀",
    name: "Mundo 3: La Fila Superior",
    shortName: "Fila Superior",
    description: "Sube los dedos con suavidad para conquistar R, T, P, Y, Q y W.",
    intro: "¡Despegamos, {NOMBRE}! Sube los dedos con ritmo a la fila superior para rescatar las Alas Cósmicas.",
    beltTier: "amarillo",
    stages: ["3-1", "3-2", "3-3", "3-4"]
  },
  {
    id: 4,
    icon: "🍎",
    name: "Mundo 4: La Fila Inferior I",
    shortName: "Fila Inferior",
    description: "Baja con ritmo a las letras N, M, C, V y B para ampliar todo tu vocabulario.",
    intro: "¡Buen vuelo, {NOMBRE}! Baja con suavidad a la fila inferior para recuperar el Timón Espacial.",
    beltTier: "amarillo",
    stages: ["4-1", "4-2", "4-3", "4-4"]
  },
  {
    id: 5,
    icon: "🏰",
    name: "Mundo 5: El Abecedario Completo",
    shortName: "Abecedario",
    description: "Domina la Z, la X, las comas y los puntos escribiendo historias completas.",
    intro: "¡Imparable, {NOMBRE}! Activa el Escudo Estelar completando las 27 letras, la coma y el punto.",
    beltTier: "verde",
    stages: ["5-1", "5-2", "5-3", "5-4"]
  },
  {
    id: 6,
    icon: "✨",
    name: "Mundo 6: Mayúsculas y Tildes",
    shortName: "Mayús y Tildes",
    description: "Aprende a usar ambas teclas Mayús y la tecla muerta de tilde (´) como un experto.",
    intro: "¡Brillas como una estrella, {NOMBRE}! Busca el Cristal de Tildes dominando mayúsculas, tildes y diéresis.",
    beltTier: "verde",
    stages: ["6-1", "6-2", "6-3", "6-4"]
  },
  {
    id: 7,
    icon: "😂",
    name: "Mundo 7: Números y Signos Expresivos",
    shortName: "Números y Signos",
    description: "Conquista los números del 0 al 9, los guiones y la emoción de ¡! y ¿?.",
    intro: "¡Casi en la meta, {NOMBRE}! Calibra el Radar Numérico escribiendo cifras, preguntas y exclamaciones.",
    beltTier: "negro",
    stages: ["7-1", "7-2", "7-3", "7-4"]
  },
  {
    id: 8,
    icon: "🐉",
    name: "Mundo 8: Gran Desafío Galáctico",
    shortName: "Desafío Galáctico",
    description: "Diálogos, saltos con Intro y relatos espaciales dignos de un Gran Maestro.",
    intro: "¡Última frontera, {NOMBRE}! Supera el Gran Desafío Galáctico y repara el Núcleo Galáctico de Roby.",
    beltTier: "negro",
    stages: ["8-1", "8-2", "8-3", "8-4"]
  }
];

/** Catálogo completo de las 32 fases ("1-1" a "8-4"). */
const STAGES = {
  // ===========================================================================
  // MUNDO 1: LA FILA GUÍA (F, J -> D, K -> S, L -> A, Ñ)
  // ===========================================================================
  "1-1": {
    id: "1-1",
    worldId: 1,
    stageNumber: 1,
    globalIndex: 0,
    isBoss: false,
    title: "Los Índices en Casa (F y J)",
    shortTitle: "Índices F y J",
    description: "Pulsa F y J al ritmo de la luz; después añade el espacio suave con el pulgar.",
    newKeys: ["f", "j"],
    allowedKeys: K_1_1,
    wordsGoal: 10,
    minAccuracy: 85,
    speech: "¡Hola! Descansa tus dedos índices en los bultitos de la F y la J. ¡Vamos allá!",
    tip: "💡 Consejo de Roby: Busca con las yemas las pequeñas marquitas de F y J sin mirar el teclado.",
    words: [
      { text: "f", icon: "👈", label: "Índice izquierdo" },
      { text: "j", icon: "👉", label: "Índice derecho" },
      { text: "ff", icon: "⚡", label: "Doble F" },
      { text: "jj", icon: "⚡", label: "Doble J" },
      { text: "fj", icon: "🎵", label: "Paso izq-der" },
      { text: "jf", icon: "🎵", label: "Paso der-izq" },
      { text: "ffj", icon: "✨", label: "Doble F y J" },
      { text: "jjf", icon: "✨", label: "Doble J y F" },
      { text: "fjf", icon: "🎯", label: "Trío F-J-F" },
      { text: "jfj", icon: "🎯", label: "Trío J-F-J" },
      { text: "ffjj", icon: "🚀", label: "Carrera F-J" },
      { text: "jjff", icon: "🚀", label: "Carrera J-F" },
      { text: "fjfj", icon: "🥁", label: "Alternancia rápida" },
      { text: "f j", icon: "🎹", label: "Pulgar en espacio" },
      { text: "j f", icon: "🎹", label: "Pulgar en espacio" },
      { text: "ff jj", icon: "🌟", label: "Doble con espacio" },
      { text: "jj ff", icon: "🌟", label: "Doble inverso" },
      { text: "fj jf", icon: "🌟", label: "Alternando manos" },
      { text: "jf fj", icon: "🌟", label: "Espejo de índices" },
      { text: "f j f", icon: "🎶", label: "Compás de tres" },
      { text: "j f j", icon: "🎶", label: "Compás de tres" },
      { text: "ff j", icon: "🎼", label: "Dos y uno" },
      { text: "jj f", icon: "🎼", label: "Dos y uno" },
      { text: "f jj", icon: "🎼", label: "Uno y dos" },
      { text: "j ff", icon: "🎼", label: "Uno y dos" },
      { text: "fj fj", icon: "💫", label: "Doble pareja" }
    ]
  },

  "1-2": {
    id: "1-2",
    worldId: 1,
    stageNumber: 2,
    globalIndex: 1,
    isBoss: false,
    title: "Los Dedos Corazón (D y K)",
    shortTitle: "Corazón D y K",
    description: "Sumamos los dedos corazón amarillos en la D y la K junto a F y J.",
    newKeys: ["d", "k"],
    allowedKeys: K_1_2,
    wordsGoal: 10,
    minAccuracy: 85,
    speech: "¡Turno de los dedos corazón! Pulsa D con la izquierda y K con la derecha.",
    tip: "💡 Consejo de Roby: Mantén los índices quietos en F y J mientras pulsas D y K.",
    words: [
      { text: "d", icon: "🟡", label: "Corazón izquierdo" },
      { text: "k", icon: "🟡", label: "Corazón derecho" },
      { text: "dd", icon: "✨", label: "Doble D" },
      { text: "kk", icon: "✨", label: "Doble K" },
      { text: "dk", icon: "🎵", label: "Paso D-K" },
      { text: "kd", icon: "🎵", label: "Paso K-D" },
      { text: "df", icon: "⚡", label: "Mano izquierda" },
      { text: "jk", icon: "⚡", label: "Mano derecha" },
      { text: "fd", icon: "🎯", label: "Índice y corazón" },
      { text: "kj", icon: "🎯", label: "Corazón e índice" },
      { text: "d k", icon: "🎹", label: "Pausa con pulgar" },
      { text: "k d", icon: "🎹", label: "Pausa con pulgar" },
      { text: "df jk", icon: "🎹", label: "Turno por mano" },
      { text: "fd kj", icon: "🎹", label: "Regreso suave" },
      { text: "dd kk", icon: "🚀", label: "Dobles D y K" },
      { text: "dk fj", icon: "🌟", label: "Cuatro dedos" },
      { text: "fj dk", icon: "🌟", label: "Índices y medios" },
      { text: "dfk", icon: "🎼", label: "Salto D-F-K" },
      { text: "jkd", icon: "🎼", label: "Salto J-K-D" },
      { text: "dfk jkd", icon: "🎶", label: "Ritmo combinado" },
      { text: "dd ff", icon: "💫", label: "Parejas izquierdas" },
      { text: "kk jj", icon: "💫", label: "Parejas derechas" },
      { text: "fd jk", icon: "🥁", label: "Cruce con ritmo" },
      { text: "dk kd", icon: "🎶", label: "Ida y vuelta" },
      { text: "kdf jkd", icon: "🚀", label: "Trío veloz" },
      { text: "df jk fd", icon: "🌟", label: "Cadena de cuatro" }
    ]
  },

  "1-3": {
    id: "1-3",
    worldId: 1,
    stageNumber: 3,
    globalIndex: 2,
    isBoss: false,
    title: "Los Dedos Anulares (S y L)",
    shortTitle: "Anulares S y L",
    description: "Despertamos los dedos anulares naranjas en las teclas S y L.",
    newKeys: ["s", "l"],
    allowedKeys: K_1_3,
    wordsGoal: 10,
    minAccuracy: 85,
    speech: "¡Ahora los dedos anulares! Dales fuerza con cariño sobre la S y la L.",
    tip: "💡 Consejo de Roby: El dedo anular comparte movimiento; levanta solo el dedito que toca.",
    words: [
      { text: "s", icon: "🟠", label: "Anular izquierdo" },
      { text: "l", icon: "🟠", label: "Anular derecho" },
      { text: "ss", icon: "✨", label: "Doble S" },
      { text: "ll", icon: "✨", label: "Doble L" },
      { text: "sl", icon: "🎵", label: "Paso S-L" },
      { text: "ls", icon: "🎵", label: "Paso L-S" },
      { text: "ds", icon: "🎯", label: "Corazón y anular" },
      { text: "kl", icon: "🎯", label: "Corazón y anular" },
      { text: "s l", icon: "🎹", label: "Anulares con espacio" },
      { text: "l s", icon: "🎹", label: "Anulares inversos" },
      { text: "sdf", icon: "⚡", label: "Trío izquierdo" },
      { text: "jkl", icon: "⚡", label: "Trío derecho" },
      { text: "fds", icon: "🎼", label: "Hacia fuera" },
      { text: "lkj", icon: "🎼", label: "Hacia dentro" },
      { text: "sf jl", icon: "🎹", label: "Saltos de anillo" },
      { text: "dl ks", icon: "🎹", label: "Cruce suave" },
      { text: "ss ll", icon: "🚀", label: "Dobles S y L" },
      { text: "fs lk", icon: "🌟", label: "Ritmo naranja" },
      { text: "sd kl", icon: "🎶", label: "Parejas guía" },
      { text: "sdl", icon: "🥁", label: "Puente S-D-L" },
      { text: "kls", icon: "🥁", label: "Puente K-L-S" },
      { text: "ss dd", icon: "💫", label: "Parejas izquierdas" },
      { text: "ll kk", icon: "💫", label: "Parejas derechas" },
      { text: "sdf jkl", icon: "🌟", label: "Seis teclas" },
      { text: "sdf lkj", icon: "🚀", label: "Seis en espejo" },
      { text: "sf jl dk", icon: "🎶", label: "Tres parejas" }
    ]
  },

  "1-4": {
    id: "1-4",
    worldId: 1,
    stageNumber: 4,
    globalIndex: 3,
    isBoss: true,
    ordered: true,
    title: "Reto Fila Guía: A, Ñ y Primeras Palabras",
    shortTitle: "Reto A y Ñ",
    description: "Los meñiques llegan a la A y la Ñ para completar la fila guía y vivir una historia real.",
    newKeys: ["a", "ñ"],
    allowedKeys: K_1_4,
    wordsGoal: 12,
    minAccuracy: 85,
    speech: "¡Reto del Mundo 1! Añadimos A y Ñ para rescatar la Brújula Estelar palabra a palabra.",
    tip: "💡 Consejo de Roby: Los meñiques descansan cómodos sobre la A rosa y la Ñ lila.",
    words: [
      { text: "la sala", icon: "🛋️", label: "Capítulo 1: Entramos en la sala" },
      { text: "la laja", icon: "⛰️", label: "Capítulo 2: Pisamos la piedra laja" },
      { text: "la falda", icon: "👗", label: "Capítulo 3: Vemos una falda" },
      { text: "la faja", icon: "🎀", label: "Capítulo 4: Y una faja azul" },
      { text: "la lasaña", icon: "🍝", label: "Capítulo 5: Huele a rica lasaña" },
      { text: "sal salada", icon: "🧂", label: "Capítulo 6: Un toque de sal" },
      { text: "lasaña salada", icon: "🍽️", label: "Capítulo 7: Lasaña bien sazonada" },
      { text: "la añada", icon: "🌾", label: "Capítulo 8: Cosecha de buena añada" },
      { text: "asa la lasaña", icon: "🔥", label: "Capítulo 9: Se asa la lasaña" },
      { text: "daña la laja", icon: "💨", label: "Capítulo 10: El viento daña la laja" },
      { text: "la laña", icon: "🔧", label: "Capítulo 11: Buscamos la laña" },
      { text: "laña la laja", icon: "🛠️", label: "Capítulo 12: ¡Piedra reparada!" },
      { text: "jaja la lasaña", icon: "😄", label: "Capítulo 13: Risa ante el plato" },
      { text: "la ala", icon: "🕊️", label: "Capítulo 14: Aparece un ala mágica" },
      { text: "las alas", icon: "✨", label: "Capítulo 15: Brillan dos alas" },
      { text: "la kala", icon: "🌺", label: "Capítulo 16: Junto a la flor kala" },
      { text: "falda dañada", icon: "🧵", label: "Capítulo 17: La falda está dañada" },
      { text: "laña la falda", icon: "🧵", label: "Capítulo 18: Cosemos la falda" },
      { text: "faja dañada", icon: "🩹", label: "Capítulo 19: La faja se enredó" },
      { text: "faña la faja", icon: "🎀", label: "Capítulo 20: Ordena la faja" },
      { text: "las añadas", icon: "🧺", label: "Capítulo 21: Llegan las añadas" },
      { text: "las lasañas", icon: "🥘", label: "Capítulo 22: Banquete de lasañas" },
      { text: "salada la salsa", icon: "🍅", label: "Capítulo 23: Salsa para celebrar" },
      { text: "ñaña la sala", icon: "🧭", label: "Capítulo 24: ¡Brújula encontrada!" }
    ]
  },

  // ===========================================================================
  // MUNDO 2: EL CENTRO Y LAS 5 VOCALES (G, H -> E, I -> O, U -> Consolidación)
  // ===========================================================================
  "2-1": {
    id: "2-1",
    worldId: 2,
    stageNumber: 1,
    globalIndex: 4,
    isBoss: false,
    title: "El Centro de la Fila (G y H)",
    shortTitle: "Centro G y H",
    description: "Los índices dan un pasito lateral hacia G y H y vuelven enseguida a F y J.",
    newKeys: ["g", "h"],
    allowedKeys: K_2_1,
    wordsGoal: 10,
    minAccuracy: 85,
    speech: "¡Tus índices viajan al centro! Pulsa G con el izquierdo y H con el derecho.",
    tip: "💡 Consejo de Roby: Después de pulsar G o H, devuelve el índice a su casa (F o J).",
    words: [
      { text: "hada", icon: "🧚", label: "Hada mágica" },
      { text: "hadas", icon: "✨", label: "Hadas del bosque" },
      { text: "gas", icon: "💨", label: "Gas ligero" },
      { text: "gala", icon: "🎩", label: "Traje de gala" },
      { text: "galas", icon: "🎭", label: "Noche de galas" },
      { text: "gafas", icon: "👓", label: "Gafas de sol" },
      { text: "salsa", icon: "🍅", label: "Salsa rica" },
      { text: "halla", icon: "🔍", label: "Encuentra" },
      { text: "jala", icon: "🔗", label: "Tira suave" },
      { text: "hala", icon: "⛵", label: "Tira de la cuerda" },
      { text: "gasa", icon: "🩹", label: "Gasa suave" },
      { text: "haga", icon: "✨", label: "Hacer algo" },
      { text: "salga", icon: "🚪", label: "Salir fuera" },
      { text: "halaga", icon: "💖", label: "Decir algo lindo" },
      { text: "halagas", icon: "🌟", label: "Elogios amables" },
      { text: "alga", icon: "🌿", label: "Alga marina" },
      { text: "algas", icon: "🌊", label: "Algas del mar" },
      { text: "saga", icon: "📖", label: "Gran saga" },
      { text: "dagas", icon: "🛡️", label: "Espadas cortas" },
      { text: "gajas", icon: "🍊", label: "Gajos dulces" },
      { text: "lagaña", icon: "👀", label: "Al despertar" },
      { text: "las gafas", icon: "👓", label: "Las gafas" },
      { text: "las hadas", icon: "🧚", label: "Las hadas" },
      { text: "las algas", icon: "🌿", label: "Las algas" },
      { text: "halla la sal", icon: "🧂", label: "Busca la sal" }
    ]
  },

  "2-2": {
    id: "2-2",
    worldId: 2,
    stageNumber: 2,
    globalIndex: 5,
    isBoss: false,
    title: "Vocales Superiores (E e I)",
    shortTitle: "Vocales E e I",
    description: "Alcance vertical corto con los dedos corazón: D sube a E y K sube a I.",
    newKeys: ["e", "i"],
    allowedKeys: K_2_2,
    wordsGoal: 10,
    minAccuracy: 85,
    speech: "¡Llegan la E y la I! Sube el dedo corazón un pasito corto y vuelve abajo.",
    tip: "💡 Consejo de Roby: Sube el corazón izquierdo a la E y el derecho a la I.",
    words: [
      { text: "isla", icon: "🏝️", label: "Isla mágica" },
      { text: "lila", icon: "🌸", label: "Flor lila" },
      { text: "fiel", icon: "🐶", label: "Amigo fiel" },
      { text: "sed", icon: "💧", label: "Gota de agua" },
      { text: "idea", icon: "💡", label: "Buena idea" },
      { text: "seda", icon: "🧣", label: "Seda suave" },
      { text: "fila", icon: "🚶", label: "Fila ordenada" },
      { text: "ella", icon: "👧", label: "Ella" },
      { text: "hija", icon: "👨‍👧", label: "Hija alegre" },
      { text: "jefe", icon: "⭐", label: "Jefe del equipo" },
      { text: "leal", icon: "🤝", label: "Compañero leal" },
      { text: "hiel", icon: "🍯", label: "Sabor intenso" },
      { text: "desfile", icon: "🎺", label: "Gran desfile" },
      { text: "aldea", icon: "🏘️", label: "Pequeña aldea" },
      { text: "jalea", icon: "🍓", label: "Jalea dulce" },
      { text: "salida", icon: "🚪", label: "Puerta de salida" },
      { text: "helada", icon: "🧊", label: "Brisa helada" },
      { text: "delgada", icon: "🍃", label: "Hoja delgada" },
      { text: "elegida", icon: "🏅", label: "Pieza elegida" },
      { text: "lija", icon: "🔨", label: "Papel de lija" },
      { text: "liga", icon: "🎯", label: "Liga deportiva" },
      { text: "la isla lila", icon: "🏝️", label: "Isla color lila" },
      { text: "jefe fiel", icon: "⭐", label: "Jefe leal" },
      { text: "el desfile", icon: "🎺", label: "El gran desfile" },
      { text: "seda helada", icon: "🧣", label: "Tela fresquita" }
    ]
  },

  "2-3": {
    id: "2-3",
    worldId: 2,
    stageNumber: 3,
    globalIndex: 6,
    isBoss: false,
    title: "Las 5 Vocales Completas (O y U)",
    shortTitle: "Vocales O y U",
    description: "El anular derecho alcanza la O y el índice derecho alcanza la U.",
    newKeys: ["o", "u"],
    allowedKeys: K_2_3,
    wordsGoal: 10,
    minAccuracy: 85,
    speech: "¡Ya tenemos las cinco vocales! Estira suave la derecha para encontrar O y U.",
    tip: "💡 Consejo de Roby: La U está arriba a la izquierda de la J, y la O encima de la L.",
    words: [
      { text: "sol", icon: "☀️", label: "Sol brillante" },
      { text: "oso", icon: "🐻", label: "Osito peluche" },
      { text: "ojo", icon: "👁️", label: "Ojo atento" },
      { text: "lago", icon: "🏞️", label: "Lago azul" },
      { text: "fuego", icon: "🔥", label: "Fuego cálido" },
      { text: "hielo", icon: "🧊", label: "Cubito de hielo" },
      { text: "dado", icon: "🎲", label: "Dado de juego" },
      { text: "jugo", icon: "🧃", label: "Jugo dulce" },
      { text: "hoja", icon: "🍃", label: "Hoja verde" },
      { text: "ola", icon: "🌊", label: "Ola del mar" },
      { text: "lodo", icon: "🥾", label: "Charco de lodo" },
      { text: "hueso", icon: "🦴", label: "Hueso de perro" },
      { text: "suelo", icon: "🌱", label: "Suelo firme" },
      { text: "agua", icon: "💧", label: "Agua clara" },
      { text: "aula", icon: "🏫", label: "Aula alegre" },
      { text: "jaula", icon: "🦜", label: "Jaula abierta" },
      { text: "juego", icon: "🎮", label: "Tiempo de juego" },
      { text: "guiso", icon: "🍲", label: "Guiso casero" },
      { text: "lujo", icon: "💎", label: "Brillo de lujo" },
      { text: "dedo", icon: "👆", label: "Dedo rápido" },
      { text: "sello", icon: "📬", label: "Sello postal" },
      { text: "silla", icon: "🪑", label: "Silla cómoda" },
      { text: "gallo", icon: "🐓", label: "Gallo cantor" },
      { text: "salud", icon: "💚", label: "Buena salud" },
      { text: "aguja", icon: "🧭", label: "Aguja de brújula" },
      { text: "fideos", icon: "🍜", label: "Plato de fideos" }
    ]
  },

  "2-4": {
    id: "2-4",
    worldId: 2,
    stageNumber: 4,
    globalIndex: 7,
    isBoss: true,
    ordered: true,
    title: "Reto de las 5 Vocales y Fila Guía",
    shortTitle: "Reto Vocales",
    description: "Aventura secuencial usando las cinco vocales y toda la fila central.",
    newKeys: ["a", "e", "i", "o", "u"],
    allowedKeys: K_2_4,
    wordsGoal: 12,
    minAccuracy: 85,
    speech: "¡Desafío final del Mundo 2! Completa el relato para encender el Motor de Vocales.",
    tip: "💡 Consejo de Roby: No olvides el pulgar suavito para separar las palabras.",
    words: [
      { text: "el sol sale", icon: "☀️", label: "Capítulo 1: Amanece en la isla" },
      { text: "hola {NOMBRE}", icon: "👋", label: "Capítulo 2: Saludo del motor" },
      { text: "el hada saluda", icon: "🧚", label: "Capítulo 3: El hada da la bienvenida" },
      { text: "la hoja juega", icon: "🍃", label: "Capítulo 4: Baila una hoja" },
      { text: "juega el oso", icon: "🐻", label: "Capítulo 5: Llega el osito" },
      { text: "el oso leal", icon: "🤝", label: "Capítulo 6: Un compañero leal" },
      { text: "la isla lila", icon: "🏝️", label: "Capítulo 7: Cruzan la isla lila" },
      { text: "el lago liso", icon: "🏞️", label: "Capítulo 8: Llegan al lago" },
      { text: "el agua helada", icon: "💧", label: "Capítulo 9: Toca el agua fresca" },
      { text: "la ola saluda", icon: "🌊", label: "Capítulo 10: Una ola brillante" },
      { text: "el fuego fiel", icon: "🔥", label: "Capítulo 11: La chispa del motor" },
      { text: "halla el sello", icon: "⚡", label: "Capítulo 12: ¡Sello del motor hallado!" },
      { text: "el jugo helado", icon: "🧃", label: "Capítulo 13: Pausa refrescante" },
      { text: "la jalea de higo", icon: "🍯", label: "Capítulo 14: Merienda mágica" },
      { text: "el gallo saluda", icon: "🐓", label: "Capítulo 15: Canta el gallo" },
      { text: "el hilo de seda", icon: "🧵", label: "Capítulo 16: Cuerda brillante" },
      { text: "la silla de lujo", icon: "🪑", label: "Capítulo 17: Trono de mando" },
      { text: "la jaula de hadas", icon: "✨", label: "Capítulo 18: Linterna de luz" },
      { text: "la aguja afilada", icon: "🧭", label: "Capítulo 19: Aguja calibrada" },
      { text: "el hueso de oso", icon: "🦴", label: "Capítulo 20: Recuerdo del valle" },
      { text: "el dado del lago", icon: "🎲", label: "Capítulo 21: Suerte en el dado" },
      { text: "fuego o hielo", icon: "🧊", label: "Capítulo 22: Equilibrio perfecto" },
      { text: "saluda {NOMBRE}", icon: "🎉", label: "Capítulo 23: Celebración en equipo" },
      { text: "el desfile de hadas", icon: "⚡", label: "Capítulo 24: ¡Motor encendido!" }
    ]
  },

  // ===========================================================================
  // MUNDO 3: LA FILA SUPERIOR (R, T -> P, Y -> Q, W -> Frases superiores)
  // ===========================================================================
  "3-1": {
    id: "3-1",
    worldId: 3,
    stageNumber: 1,
    globalIndex: 8,
    isBoss: false,
    title: "Índices Arriba (R y T)",
    shortTitle: "Teclas R y T",
    description: "El índice izquierdo sube a la fila superior para pulsar R y T.",
    newKeys: ["r", "t"],
    allowedKeys: K_3_1,
    wordsGoal: 10,
    minAccuracy: 88,
    speech: "¡Despegamos hacia la fila de arriba! Tu índice izquierdo alcanza la R y la T.",
    tip: "💡 Consejo de Roby: Sube el índice verde a R o T sin levantar toda la mano.",
    words: [
      { text: "rata", icon: "🐭", label: "Ratita simpática" },
      { text: "tasa", icon: "📏", label: "Medida o tasa" },
      { text: "toro", icon: "🐂", label: "Toro bravo" },
      { text: "flor", icon: "🌸", label: "Flor de jardín" },
      { text: "tierra", icon: "🌍", label: "Planeta Tierra" },
      { text: "ruta", icon: "🧭", label: "Ruta secreta" },
      { text: "gato", icon: "🐱", label: "Gato dormilón" },
      { text: "risa", icon: "😄", label: "Risa alegre" },
      { text: "fuerte", icon: "💪", label: "Muy fuerte" },
      { text: "fruta", icon: "🍓", label: "Fruta fresca" },
      { text: "siete", icon: "7️⃣", label: "Número siete" },
      { text: "tortuga", icon: "🐢", label: "Tortuga lenta" },
      { text: "estrella", icon: "⭐", label: "Estrella fugaz" },
      { text: "rueda", icon: "⚙️", label: "Rueda girando" },
      { text: "tarde", icon: "🌅", label: "Tarde tranquila" },
      { text: "traje", icon: "🧑‍🚀", label: "Traje espacial" },
      { text: "teatro", icon: "🎭", label: "Gran teatro" },
      { text: "torre", icon: "🗼", label: "Torre alta" },
      { text: "tesoro", icon: "💎", label: "Tesoro oculto" },
      { text: "retrato", icon: "🖼️", label: "Retrato bonito" },
      { text: "fiesta", icon: "🎉", label: "Fiesta alegre" },
      { text: "suerte", icon: "🍀", label: "Buena suerte" },
      { text: "salto alto", icon: "🦘", label: "Gran salto" },
      { text: "gato rojo", icon: "🐱", label: "Gato pelirrojo" },
      { text: "fruta helada", icon: "🍧", label: "Postre fresco" }
    ]
  },

  "3-2": {
    id: "3-2",
    worldId: 3,
    stageNumber: 2,
    globalIndex: 9,
    isBoss: false,
    title: "Alas Superiores (P e Y)",
    shortTitle: "Teclas P e Y",
    description: "El meñique derecho sube a la P y el índice derecho viaja a la Y.",
    newKeys: ["p", "y"],
    allowedKeys: K_3_2,
    wordsGoal: 10,
    minAccuracy: 88,
    speech: "¡Turno de la P con el meñique lila y de la Y con el índice celeste!",
    tip: "💡 Consejo de Roby: La Y está arriba a la izquierda de la U; la P sobre la Ñ.",
    words: [
      { text: "pato", icon: "🦆", label: "Pato feliz" },
      { text: "sopa", icon: "🥣", label: "Sopa calentita" },
      { text: "pelota", icon: "⚽", label: "Pelota saltarina" },
      { text: "playa", icon: "🏖️", label: "Playa soleada" },
      { text: "rey", icon: "👑", label: "Rey del castillo" },
      { text: "rayo", icon: "⚡", label: "Rayo veloz" },
      { text: "yate", icon: "🛥️", label: "Yate en el mar" },
      { text: "puerta", icon: "🚪", label: "Puerta mágica" },
      { text: "perro", icon: "🐶", label: "Perrito fiel" },
      { text: "papel", icon: "📄", label: "Hoja de papel" },
      { text: "pelo", icon: "💇", label: "Pelo suave" },
      { text: "payaso", icon: "🤡", label: "Payaso divertido" },
      { text: "yogur", icon: "🥛", label: "Yogur rico" },
      { text: "pala", icon: "🏖️", label: "Pala de playa" },
      { text: "pera", icon: "🍐", label: "Pera jugosa" },
      { text: "piedra", icon: "⛰️", label: "Piedra lisa" },
      { text: "joya", icon: "💍", label: "Joya brillante" },
      { text: "hoyo", icon: "⛳", label: "Hoyo de golf" },
      { text: "arroyo", icon: "🏞️", label: "Arroyo claro" },
      { text: "yeso", icon: "🎨", label: "Tiza de yeso" },
      { text: "apoyo", icon: "🤝", label: "Gran apoyo" },
      { text: "rayuela", icon: "🟨", label: "Juego de rayuela" },
      { text: "yegua", icon: "🐎", label: "Yegua veloz" },
      { text: "ayuda", icon: "🤝", label: "Ayuda rápida" },
      { text: "pulpo", icon: "🐙", label: "Pulpo viajero" }
    ]
  },

  "3-3": {
    id: "3-3",
    worldId: 3,
    stageNumber: 3,
    globalIndex: 10,
    isBoss: false,
    title: "Las Esquinas Superiores (Q y W)",
    shortTitle: "Teclas Q y W",
    description: "Meñique rosa en la Q y anular naranja en la W para completar la fila superior.",
    newKeys: ["q", "w"],
    allowedKeys: K_3_3,
    wordsGoal: 10,
    minAccuracy: 88,
    speech: "¡Completamos la fila superior con mucha práctica de Q y W! ¡Manos arriba con suavidad!",
    tip: "💡 Consejo de Roby: La Q siempre viaja acompañada de la U y la W usa el anular izquierdo.",
    words: [
      { text: "queso", icon: "🧀", label: "Queso rico" },
      { text: "quiere", icon: "💖", label: "Querer mucho" },
      { text: "quiero", icon: "⭐", label: "Deseo jugar" },
      { text: "parque", icon: "🌳", label: "Parque de juegos" },
      { text: "peque", icon: "🧒", label: "Pequeño campeón" },
      { text: "pequeño", icon: "🐣", label: "Chiquitito" },
      { text: "pequeña", icon: "🌸", label: "Chiquitita" },
      { text: "raqueta", icon: "🎾", label: "Raqueta de tenis" },
      { text: "paquete", icon: "📦", label: "Paquete sorpresa" },
      { text: "equipo", icon: "🤝", label: "Gran equipo" },
      { text: "quedar", icon: "🗓️", label: "Quedar juntos" },
      { text: "orquesta", icon: "🎻", label: "Gran orquesta" },
      { text: "taquilla", icon: "🎟️", label: "Taquilla del cine" },
      { text: "quitasol", icon: "⛱️", label: "Sombrilla de playa" },
      { text: "kiwi", icon: "🥝", label: "Kiwi verde" },
      { text: "kiwis", icon: "🥝", label: "Kiwis dulces" },
      { text: "dos kiwis", icon: "🥗", label: "Dos kiwis frescos" },
      { text: "waffle", icon: "🧇", label: "Waffle dulce" },
      { text: "waffles", icon: "🥞", label: "Waffles calientes" },
      { text: "waffle de pera", icon: "🍐", label: "Merienda rica" },
      { text: "wifi", icon: "📶", label: "Señal wifi" },
      { text: "el wifi fuerte", icon: "📡", label: "Conexión estable" },
      { text: "waterpolo", icon: "🤽", label: "Deporte en piscina" },
      { text: "walter", icon: "🧑", label: "Amigo Walter" },
      { text: "willy quiere queso", icon: "🧀", label: "Práctica W y Q" },
      { text: "qwerty", icon: "⌨️", label: "Secuencia Q-W-E-R-T-Y" }
    ]
  },

  "3-4": {
    id: "3-4",
    worldId: 3,
    stageNumber: 4,
    globalIndex: 11,
    isBoss: true,
    ordered: true,
    title: "Reto Fila Superior: Primeras Frases",
    shortTitle: "Reto Fila Arriba",
    description: "Historia secuencial de frases cortas combinando la fila guía y toda la fila superior.",
    newKeys: ["r", "t", "p", "y", "q", "w"],
    allowedKeys: K_3_4,
    wordsGoal: 12,
    minAccuracy: 88,
    speech: "¡Reto del Mundo 3! Acompaña a {NOMBRE} para recuperar las Alas Cósmicas.",
    tip: "💡 Consejo de Roby: Sube el dedito solo cuando toque y vuelve a la fila guía.",
    words: [
      { text: "hola {NOMBRE}", icon: "👋", label: "Capítulo 1: Saludo al piloto" },
      { text: "el yate espera", icon: "🛥️", label: "Capítulo 2: Listos para zarpar" },
      { text: "el pato salta al yate", icon: "🦆", label: "Capítulo 3: Sube el pato" },
      { text: "el perro guarda queso", icon: "🧀", label: "Capítulo 4: Provisiones listas" },
      { text: "la tortuga otea el faro", icon: "🐢", label: "Capítulo 5: Rumbo al faro" },
      { text: "el gato sigue la ruta", icon: "🐱", label: "Capítulo 6: Mirando la ruta" },
      { text: "la pelota roja rueda", icon: "⚽", label: "Capítulo 7: Juego en cubierta" },
      { text: "el rey saluda fuerte", icon: "👑", label: "Capítulo 8: Saludo real" },
      { text: "la puerta gira ligera", icon: "🚪", label: "Capítulo 9: Se abre la compuerta" },
      { text: "el agua fluye ligera", icon: "💧", label: "Capítulo 10: Corriente suave" },
      { text: "quiero sopa y kiwi", icon: "🥝", label: "Capítulo 11: Cena de viaje" },
      { text: "el tesoro es tuyo", icon: "🛸", label: "Capítulo 12: ¡Alas encontradas!" },
      { text: "despega {NOMBRE}", icon: "🚀", label: "Capítulo 13: Segundo impulso" },
      { text: "la estrella resalta", icon: "⭐", label: "Capítulo 14: Guía nocturna" },
      { text: "el equipo apoya al rey", icon: "🤝", label: "Capítulo 15: Trabajo en equipo" },
      { text: "walter trae waffle", icon: "🧇", label: "Capítulo 16: Desayuno estelar" },
      { text: "willy pide dos kiwis", icon: "🥝", label: "Capítulo 17: Fruta fresca" },
      { text: "la orquesta alegra", icon: "🎻", label: "Capítulo 18: Música a bordo" },
      { text: "la fruta roja gusta", icon: "🍓", label: "Capítulo 19: Sabor dulce" },
      { text: "el parque espera hoy", icon: "🌳", label: "Capítulo 20: Vuelta al puerto" },
      { text: "el yate llega a hawai", icon: "🏝️", label: "Capítulo 21: Parada tropical" },
      { text: "el equipo juega waterpolo", icon: "🤽", label: "Capítulo 22: Fiesta acuática" },
      { text: "el piloto saluda alegre", icon: "🛸", label: "Capítulo 23: Vuelo estable" },
      { text: "alegre fiesta {NOMBRE}", icon: "🎉", label: "Capítulo 24: ¡Alas instaladas!" }
    ]
  },

  // ===========================================================================
  // MUNDO 4: LA FILA INFERIOR I (N, M -> C, V -> B -> Reto)
  // ===========================================================================
  "4-1": {
    id: "4-1",
    worldId: 4,
    stageNumber: 1,
    globalIndex: 12,
    isBoss: false,
    title: "Bajando con el Índice Derecho (N y M)",
    shortTitle: "Teclas N y M",
    description: "El índice celeste baja con suavidad hacia la N y la M.",
    newKeys: ["n", "m"],
    allowedKeys: K_4_1,
    wordsGoal: 10,
    minAccuracy: 90,
    speech: "¡Exploramos el piso de abajo! Baja tu índice derecho para pulsar la N y la M.",
    tip: "💡 Consejo de Roby: Dobla suavemente el índice celeste hacia abajo sin mover la muñeca.",
    words: [
      { text: "mano", icon: "✋", label: "Mano amiga" },
      { text: "mono", icon: "🐒", label: "Mono travieso" },
      { text: "luna", icon: "🌙", label: "Luna brillante" },
      { text: "nido", icon: "🐣", label: "Nido de aves" },
      { text: "mesa", icon: "🪑", label: "Mesa de estudio" },
      { text: "tomate", icon: "🍅", label: "Tomate rojo" },
      { text: "mapa", icon: "🗺️", label: "Mapa del tesoro" },
      { text: "pino", icon: "🌲", label: "Pino del bosque" },
      { text: "moto", icon: "🏍️", label: "Moto veloz" },
      { text: "puma", icon: "🐆", label: "Puma ágil" },
      { text: "molino", icon: "🌬️", label: "Molino de viento" },
      { text: "montaña", icon: "⛰️", label: "Gran montaña" },
      { text: "limonero", icon: "🍋", label: "Árbol limonero" },
      { text: "mariposa", icon: "🦋", label: "Mariposa alegre" },
      { text: "marinero", icon: "⚓", label: "Marinero atento" },
      { text: "moneda", icon: "💰", label: "Moneda dorada" },
      { text: "animal", icon: "🐾", label: "Animal simpático" },
      { text: "amigo", icon: "🤝", label: "Buen amigo" },
      { text: "hermano", icon: "👦", label: "Hermano mayor" },
      { text: "hermana", icon: "👧", label: "Hermana menor" },
      { text: "semana", icon: "📅", label: "Toda la semana" },
      { text: "rana", icon: "🐸", label: "Rana saltarina" },
      { text: "jardinero", icon: "🌱", label: "Cuida flores" },
      { text: "mano amiga", icon: "🤝", label: "Ayuda cercana" },
      { text: "montaña alta", icon: "🏔️", label: "Cima alta" }
    ]
  },

  "4-2": {
    id: "4-2",
    worldId: 4,
    stageNumber: 2,
    globalIndex: 13,
    isBoss: false,
    title: "Cuentos y Verano (C y V)",
    shortTitle: "Teclas C y V",
    description: "Corazón izquierdo en la C e índice verde en la V en la fila inferior.",
    newKeys: ["c", "v"],
    allowedKeys: K_4_2,
    wordsGoal: 10,
    minAccuracy: 90,
    speech: "¡Ahora bajamos con la izquierda! Corazón amarillo en C e índice verde en V.",
    tip: "💡 Consejo de Roby: La C está justo debajo de la D y la V debajo de la F.",
    words: [
      { text: "casa", icon: "🏠", label: "Casa acogedora" },
      { text: "vaca", icon: "🐄", label: "Vaca lechera" },
      { text: "coche", icon: "🚗", label: "Coche veloz" },
      { text: "vela", icon: "🕯️", label: "Vela encendida" },
      { text: "verde", icon: "🌿", label: "Color verde" },
      { text: "cama", icon: "🛏️", label: "Cama cómoda" },
      { text: "nueve", icon: "9️⃣", label: "Número nueve" },
      { text: "cueva", icon: "🕳️", label: "Cueva secreta" },
      { text: "cuento", icon: "📖", label: "Libro de cuentos" },
      { text: "copa", icon: "🏆", label: "Copa dorada" },
      { text: "verano", icon: "☀️", label: "Días de verano" },
      { text: "nieve", icon: "❄️", label: "Copos de nieve" },
      { text: "cinco", icon: "5️⃣", label: "Número cinco" },
      { text: "cielo", icon: "🌤️", label: "Cielo claro" },
      { text: "viento", icon: "💨", label: "Viento fresco" },
      { text: "escuela", icon: "🏫", label: "Escuela alegre" },
      { text: "vacuna", icon: "🩺", label: "Salud cuidada" },
      { text: "volcanes", icon: "🌋", label: "Grandes volcanes" },
      { text: "avioneta", icon: "🛩️", label: "Avioneta ligera" },
      { text: "valiente", icon: "🦸", label: "Muy valiente" },
      { text: "cascada", icon: "🏞️", label: "Cascada brillante" },
      { text: "caracol", icon: "🐌", label: "Caracol tranquilo" },
      { text: "ciervo", icon: "🦌", label: "Ciervo del prado" },
      { text: "ventana", icon: "🏠", label: "Ventana abierta" },
      { text: "camino verde", icon: "🌲", label: "Sendero natural" }
    ]
  },

  "4-3": {
    id: "4-3",
    worldId: 4,
    stageNumber: 3,
    globalIndex: 14,
    isBoss: false,
    title: "El Salto del Índice (B)",
    shortTitle: "Tecla B",
    description: "El índice verde izquierdo se estira un poquito en diagonal hacia la B.",
    newKeys: ["b"],
    allowedKeys: K_4_3,
    wordsGoal: 10,
    minAccuracy: 90,
    speech: "¡Llega la B de barco y ballena! El índice izquierdo la alcanza fácil en el centro.",
    tip: "💡 Consejo de Roby: La B está justo entre la V y la N. ¡Púlsala con el índice izquierdo!",
    words: [
      { text: "barco", icon: "⛵", label: "Barco de vela" },
      { text: "bola", icon: "🔮", label: "Bola mágica" },
      { text: "beso", icon: "😘", label: "Beso volador" },
      { text: "nube", icon: "☁️", label: "Nube esponjosa" },
      { text: "lobo", icon: "🐺", label: "Lobo del bosque" },
      { text: "bota", icon: "🥾", label: "Bota de montaña" },
      { text: "boca", icon: "👄", label: "Sonrisa" },
      { text: "blanco", icon: "⬜", label: "Color blanco" },
      { text: "bosque", icon: "🌲", label: "Bosque encantado" },
      { text: "bueno", icon: "👍", label: "Muy bueno" },
      { text: "abuelo", icon: "👴", label: "Querido abuelo" },
      { text: "ballena", icon: "🐋", label: "Ballena azul" },
      { text: "bandera", icon: "🚩", label: "Bandera ondeando" },
      { text: "biblioteca", icon: "📚", label: "Sala de libros" },
      { text: "bicicleta", icon: "🚲", label: "Paseo en bici" },
      { text: "botella", icon: "🍼", label: "Botella de agua" },
      { text: "cabra", icon: "🐐", label: "Cabra montesa" },
      { text: "caballo", icon: "🐴", label: "Caballo veloz" },
      { text: "abeja", icon: "🐝", label: "Abeja trabajadora" },
      { text: "globo", icon: "🎈", label: "Globo flotante" },
      { text: "tambor", icon: "🥁", label: "Ritmo de tambor" },
      { text: "tiburones", icon: "🦈", label: "Tiburones marinos" },
      { text: "sabana", icon: "🦁", label: "Amplia sabana" },
      { text: "abril", icon: "🌷", label: "Mes de flores" },
      { text: "nube blanca", icon: "☁️", label: "Nube suave" }
    ]
  },

  "4-4": {
    id: "4-4",
    worldId: 4,
    stageNumber: 4,
    globalIndex: 15,
    isBoss: true,
    ordered: true,
    title: "Reto Fila Inferior: Aventuras en Frases",
    shortTitle: "Reto Fila Abajo",
    description: "Historia secuencial combinando N, M, C, V y B con todo lo aprendido.",
    newKeys: ["n", "m", "c", "v", "b"],
    allowedKeys: K_4_4,
    wordsGoal: 12,
    minAccuracy: 90,
    speech: "¡Reto del Mundo 4! Guía a {NOMBRE} hacia el Timón Espacial frase tras frase.",
    tip: "💡 Consejo de Roby: ¡Qué bien suenan estas aventuras! Mantén los ojos en la pantalla.",
    words: [
      { text: "hola {NOMBRE}", icon: "👋", label: "Capítulo 1: Inicio de travesía" },
      { text: "el barco espera en el puerto", icon: "⛵", label: "Capítulo 2: El barco listo" },
      { text: "la nube blanca flota arriba", icon: "☁️", label: "Capítulo 3: Nubes en el cielo" },
      { text: "mi abuelo cuenta un cuento", icon: "📖", label: "Capítulo 4: Leyenda del timón" },
      { text: "el barco navega en el mar", icon: "🌊", label: "Capítulo 5: Zarpamos juntos" },
      { text: "la ballena nada bajo la ola", icon: "🐋", label: "Capítulo 6: Escolta marina" },
      { text: "el mono salta con la pelota", icon: "🐒", label: "Capítulo 7: Diversión a bordo" },
      { text: "el lobo corre por el bosque", icon: "🐺", label: "Capítulo 8: Vista a la costa" },
      { text: "el viento suave mueve la vela", icon: "💨", label: "Capítulo 9: Viento a favor" },
      { text: "veo la luna nueva brillante", icon: "🌙", label: "Capítulo 10: Noche estrellada" },
      { text: "la bandera blanca sube alto", icon: "🚩", label: "Capítulo 11: Señal en el mástil" },
      { text: "llegamos a la isla {NOMBRE}", icon: "🎡", label: "Capítulo 12: ¡Timón encontrado!" },
      { text: "mi vaca come verde hierba", icon: "🐄", label: "Capítulo 13: Prado tranquilo" },
      { text: "el coche rojo sube la colina", icon: "🚗", label: "Capítulo 14: Camino por tierra" },
      { text: "el nido tiene cuatro huevos", icon: "🐣", label: "Capítulo 15: Aves amigas" },
      { text: "pon la vela en la mesa", icon: "🕯️", label: "Capítulo 16: Luz de cabaña" },
      { text: "dame una copa de agua pura", icon: "🏆", label: "Capítulo 17: Brindis de agua" },
      { text: "la cabra salta en la montaña", icon: "🐐", label: "Capítulo 18: Paso de cumbre" },
      { text: "el tambor suena en la fiesta", icon: "🥁", label: "Capítulo 19: Música alegre" },
      { text: "la bicicleta recorre el camino", icon: "🚲", label: "Capítulo 20: Paseo veloz" },
      { text: "la mariposa vuela en verano", icon: "🦋", label: "Capítulo 21: Brisa cálida" },
      { text: "el globo sube hasta las nubes", icon: "🎈", label: "Capítulo 22: Rumbo al cielo" },
      { text: "el equipo celebra con jugo", icon: "🧃", label: "Capítulo 23: Fiesta del timón" },
      { text: "buen viaje {NOMBRE}", icon: "🎡", label: "Capítulo 24: ¡Timón instalado!" }
    ]
  },

  // ===========================================================================
  // MUNDO 5: EL ABECEDARIO COMPLETO (Z, X -> , . -> Ritmo -> Minihistorias)
  // ===========================================================================
  "5-1": {
    id: "5-1",
    worldId: 5,
    stageNumber: 1,
    globalIndex: 16,
    isBoss: false,
    title: "Las Letras Especiales (Z y X)",
    shortTitle: "Teclas Z y X",
    description: "Meñique rosa en la Z y anular naranja en la X: ¡ya conoces las 27 letras!",
    newKeys: ["z", "x"],
    allowedKeys: K_5_1,
    wordsGoal: 10,
    minAccuracy: 90,
    speech: "¡Con la Z y la X ya dominas todo el abecedario español! ¡Eres increíble!",
    tip: "💡 Consejo de Roby: Meñique izquierdo baja a Z y anular izquierdo baja a X.",
    words: [
      { text: "zorro", icon: "🦊", label: "Zorro astuto" },
      { text: "zapato", icon: "👞", label: "Zapato nuevo" },
      { text: "taza", icon: "☕", label: "Taza caliente" },
      { text: "azul", icon: "🔵", label: "Color azul" },
      { text: "luz", icon: "💡", label: "Luz brillante" },
      { text: "pez", icon: "🐠", label: "Pez colorido" },
      { text: "manzana", icon: "🍎", label: "Manzana roja" },
      { text: "taxi", icon: "🚕", label: "Taxi amarillo" },
      { text: "texto", icon: "📝", label: "Texto escrito" },
      { text: "boxeo", icon: "🥊", label: "Guantes de boxeo" },
      { text: "galaxia", icon: "🌌", label: "Galaxia lejana" },
      { text: "examen", icon: "📋", label: "Prueba fácil" },
      { text: "lechuza", icon: "🦉", label: "Adivinanza: duermo de día y veo de noche." },
      { text: "estrella fugaz", icon: "🌠", label: "Adivinanza: luz veloz que cruza el cielo." },
      { text: "calabaza", icon: "🎃", label: "Adivinanza: fruto gigante de color naranja." },
      { text: "erizo", icon: "🦔", label: "Adivinanza: mamífero pequeño cubierto de púas." },
      { text: "avestruz", icon: "🐦", label: "Dato animal: ave veloz que no vuela." },
      { text: "cereza", icon: "🍒", label: "Fruta roja y dulce" },
      { text: "lombriz", icon: "🐛", label: "Dato curioso: ayuda a airear la tierra." },
      { text: "codorniz", icon: "🐦", label: "Pequeña ave de campo" },
      { text: "experto", icon: "🎓", label: "Mecanógrafo experto" },
      { text: "excavadora", icon: "🚜", label: "Máquina excavadora" },
      { text: "explorador", icon: "🧭", label: "Aventurero espacial" },
      { text: "luz solar", icon: "☀️", label: "Ciencia: energía del Sol" },
      { text: "el zorro azul lanza arroz", icon: "🦊", label: "Trabalenguas veloz con Z" }
    ]
  },

  "5-2": {
    id: "5-2",
    worldId: 5,
    stageNumber: 2,
    globalIndex: 17,
    isBoss: false,
    title: "La Coma y el Punto (, y .)",
    shortTitle: "Coma y Punto",
    description: "Dedo corazón derecho en la coma (,) y anular derecho en el punto (.).",
    newKeys: [",", "."],
    allowedKeys: K_5_2,
    wordsGoal: 10,
    minAccuracy: 90,
    speech: "¡Aprendamos las pausas! Coma con el corazón derecho y punto con el anular derecho.",
    tip: "💡 Consejo de Roby: Después de cada coma o punto va siempre un espacio con el pulgar.",
    words: [
      { text: "sol, luna y estrellas.", icon: "🌟", label: "Cielo estrellado" },
      { text: "perro, gato y pato.", icon: "🐾", label: "Animales amigos" },
      { text: "el zorro corre veloz.", icon: "🦊", label: "Zorro veloz" },
      { text: "tengo pan, queso y fruta.", icon: "🧺", label: "Merienda rica" },
      { text: "mi casa es bonita y azul.", icon: "🏠", label: "Casa azul" },
      { text: "la tortuga nada tranquila.", icon: "🐢", label: "Tortuga feliz" },
      { text: "quiero agua, sopa y tomate.", icon: "🍲", label: "Cena completa" },
      { text: "el taxi cruza la calle.", icon: "🚕", label: "Taxi en ciudad" },
      { text: "veo peces, olas y arena.", icon: "🏖️", label: "Día de playa" },
      { text: "rojo, verde, azul y amarillo.", icon: "🎨", label: "Cuatro colores" },
      { text: "los pulpos tienen tres corazones.", icon: "🐙", label: "Dato animal: los pulpos" },
      { text: "la luna gira alrededor de nuestro planeta.", icon: "🌙", label: "Dato espacial: la Luna" },
      { text: "las abejas bailan para avisar sobre flores.", icon: "🐝", label: "Dato curioso: abejas" },
      { text: "saturno luce anillos de hielo, polvo y roca.", icon: "🪐", label: "Ciencia: planeta Saturno" },
      { text: "las jirafas tienen la lengua muy larga.", icon: "🦒", label: "Dato animal: jirafas" },
      { text: "el agua cubre gran parte de la tierra.", icon: "🌍", label: "Ciencia: nuestro planeta" },
      { text: "la tortuga.", icon: "🐢", label: "Adivinanza: llevo mi casita a cuestas." },
      { text: "el caracol.", icon: "🐌", label: "Adivinanza: salgo tras la lluvia con antenas." },
      { text: "la manzana.", icon: "🍎", label: "Adivinanza: dulce fruta roja o verde." },
      { text: "la estrella.", icon: "⭐", label: "Adivinanza: brillo lejos al caer la noche." },
      { text: "tres tristes tigres tragan trigo.", icon: "🐯", label: "Trabalenguas de los tigres" },
      { text: "pepe pecas pica papas con un pico.", icon: "🥔", label: "Trabalenguas con P" },
      { text: "compadre, compre un poco de coco.", icon: "🥥", label: "Trabalenguas del coco" },
      { text: "zorros azules cruzan pozos secos.", icon: "🦊", label: "Trabalenguas con Z y X" },
      { text: "un buzo busca peces, algas y corales.", icon: "🤿", label: "Fondo marino" }
    ]
  },

  "5-3": {
    id: "5-3",
    worldId: 5,
    stageNumber: 3,
    globalIndex: 18,
    isBoss: false,
    title: "Ritmo con Todas las Letras",
    shortTitle: "Ritmo Abecedario",
    description: "Oraciones fluidas practicando las 27 letras junto a datos, acertijos y trabalenguas.",
    newKeys: ["k", "w", "x", "z"],
    allowedKeys: K_5_3,
    wordsGoal: 10,
    minAccuracy: 90,
    speech: "¡Ahora escribimos con ritmo! Practica las 27 letras sin mirar el teclado.",
    tip: "💡 Consejo de Roby: Busca un compás constante como el tictac de un reloj alegre.",
    words: [
      { text: "el koala come hojas de eucalipto verde.", icon: "🐨", label: "Koala tranquilo" },
      { text: "mi kiwi tiene buen sabor, es dulce y fresco.", icon: "🥝", label: "Kiwi fresco" },
      { text: "un zorro curioso salta entre las flores.", icon: "🦊", label: "Zorro en flores" },
      { text: "el joven explora el bosque, la cueva y el lago.", icon: "🧭", label: "Explorador" },
      { text: "el equipo gana la copa y celebra unido.", icon: "🏆", label: "Equipo campeón" },
      { text: "pedro toca el piano, baila y canta fuerte.", icon: "🎹", label: "Música en casa" },
      { text: "el viento suave mueve las ramas del pino.", icon: "🍃", label: "Brisa suave" },
      { text: "en el parque saltamos, corremos y jugamos.", icon: "🎠", label: "Tarde de juegos" },
      { text: "la luz azul ilumina toda la galaxia entera.", icon: "🌌", label: "Galaxia azul" },
      { text: "escribo textos largos con calma, orden y pulso.", icon: "⌨️", label: "Buen pulso" },
      { text: "los koalas duermen entre ramas casi todo el tiempo.", icon: "🐨", label: "Dato animal: koalas" },
      { text: "en marte hay volcanes enormes y polvo rojo.", icon: "🔴", label: "Dato espacial: Marte" },
      { text: "los elefantes recuerdan caminos y voces amigas.", icon: "🐘", label: "Dato animal: elefantes" },
      { text: "las estrellas brillan gracias a su enorme calor.", icon: "🌟", label: "Ciencia: estrellas" },
      { text: "el sonido viaja por el aire en forma de ondas.", icon: "🔊", label: "Ciencia: el sonido" },
      { text: "la ballena azul es el gigante de los mares.", icon: "🐋", label: "Dato animal: ballena azul" },
      { text: "las plantas fabrican su alimento usando luz solar.", icon: "🌱", label: "Ciencia: fotosíntesis" },
      { text: "la nube blanca.", icon: "☁️", label: "Adivinanza: floto suave en el cielo azul." },
      { text: "el viento.", icon: "💨", label: "Adivinanza: muevo las hojas sin tener manos." },
      { text: "el espejo.", icon: "✨", label: "Adivinanza: devuelvo tu sonrisa sin hablar." },
      { text: "el reloj.", icon: "🕒", label: "Adivinanza: camino con agujas y marco las horas." },
      { text: "paco pinta pocas copas, pocas copas pinta paco.", icon: "🎨", label: "Trabalenguas de Paco" },
      { text: "erre con erre cigarro, erre con erre barril.", icon: "🚂", label: "Trabalenguas clásico" },
      { text: "como poco coco como, poco coco compro.", icon: "🥥", label: "Trabalenguas del coco" },
      { text: "walter toca el saxo junto al kiwi y el zorro.", icon: "🎷", label: "Práctica W, X y Z" }
    ]
  },

  "5-4": {
    id: "5-4",
    worldId: 5,
    stageNumber: 4,
    globalIndex: 19,
    isBoss: true,
    ordered: true,
    title: "Reto Abecedario: Minihistorias",
    shortTitle: "Reto Minihistorias",
    description: "Historia espacial secuencial en minúsculas con todo el abecedario, comas y puntos.",
    newKeys: ["z", "x", ",", "."],
    allowedKeys: K_5_4,
    wordsGoal: 12,
    minAccuracy: 90,
    speech: "¡Reto del Mundo 5! Sigue la misión junto a {NOMBRE} para activar el Escudo Estelar.",
    tip: "💡 Consejo de Roby: Ya dominas las 27 letras; ¡pronto aprenderás las mayúsculas!",
    words: [
      { text: "hola, {NOMBRE}, encendemos los mapas del cielo.", icon: "👋", label: "Capítulo 1: Inicio de guardia" },
      { text: "el cohete espacial viaja hacia las estrellas.", icon: "🚀", label: "Capítulo 2: Despegue estelar" },
      { text: "el gato con botas salta en la cabina.", icon: "🐱", label: "Capítulo 3: Copiloto ágil" },
      { text: "el pequeño monstruo come helado de fresa.", icon: "👾", label: "Capítulo 4: Merienda espacial" },
      { text: "mi perrito corre feliz por la cubierta.", icon: "🐶", label: "Capítulo 5: Perrito atento" },
      { text: "la luna brilla, cuida mis sueños y me acompaña.", icon: "🌙", label: "Capítulo 6: Noche tranquila" },
      { text: "un zorro listo observa desde la alta roca.", icon: "🦊", label: "Capítulo 7: Vigía del escudo" },
      { text: "el barco pirata cruza el mar buscando tesoros.", icon: "🏴‍☠️", label: "Capítulo 8: Mapa antiguo" },
      { text: "mi amigo timi inventa juegos con piezas de madera.", icon: "🧩", label: "Capítulo 9: Pistas de Timi" },
      { text: "la tortuga nada tranquila en el lago azul.", icon: "🐢", label: "Capítulo 10: Lago brillante" },
      { text: "los delfines saltan felices sobre las olas.", icon: "🐬", label: "Capítulo 11: Escolta marina" },
      { text: "muy bien, {NOMBRE}, activamos el escudo estelar.", icon: "🛡️", label: "Capítulo 12: ¡Escudo encontrado!" },
      { text: "las mariposas juegan entre las flores rosas.", icon: "🦋", label: "Capítulo 13: Jardín del valle" },
      { text: "el oso pardo busca miel, frutas y agua fresca.", icon: "🐻", label: "Capítulo 14: Despensa natural" },
      { text: "una lechuza blanca vigila el bosque tranquilo.", icon: "🦉", label: "Capítulo 15: Guardiana nocturna" },
      { text: "el viento mueve hojas, ramas y semillas ligeras.", icon: "🍃", label: "Capítulo 16: Brisa de primavera" },
      { text: "en saturno brillan anillos de hielo y roca.", icon: "🪐", label: "Capítulo 17: Órbita segura" },
      { text: "el zorro azul cruza el puente sin hacer ruido.", icon: "🦊", label: "Capítulo 18: Paso sigiloso" },
      { text: "un buzo encuentra corales, algas y peces dorados.", icon: "🐠", label: "Capítulo 19: Tesoro submarino" },
      { text: "el kiwi verde llena la cesta de vitaminas.", icon: "🥝", label: "Capítulo 20: Energía fresca" },
      { text: "timi ajusta cables, luces y sensores del casco.", icon: "🔧", label: "Capítulo 21: Ajuste técnico" },
      { text: "la galaxia entera refleja un brillo azulado.", icon: "🌌", label: "Capítulo 22: Luz protectora" },
      { text: "todos celebran con palmas, baile y risas.", icon: "🎉", label: "Capítulo 23: Alegría a bordo" },
      { text: "gran trabajo, {NOMBRE}, la nave sigue protegida.", icon: "🛡️", label: "Capítulo 24: ¡Escudo instalado!" }
    ]
  },

  // ===========================================================================
  // MUNDO 6: MAYÚSCULAS Y TILDES (Mayús Der -> Mayús Izq -> Tildes -> Cuentos)
  // ===========================================================================
  "6-1": {
    id: "6-1",
    worldId: 6,
    stageNumber: 1,
    globalIndex: 20,
    isBoss: false,
    title: "Mayúsculas con Mano Derecha (Mayús Der)",
    shortTitle: "Mayús Derecha",
    description: "Mantén pulsada Mayús derecha (meñique lila) para poner en grande las letras de mano izquierda.",
    newKeys: ["Shift", "a", "s", "d", "e", "r"],
    allowedKeys: K_6_1,
    wordsGoal: 10,
    minAccuracy: 90,
    speech: "¡Las letras crecen! Pulsa Mayús derecha con el meñique lila y luego la letra izquierda.",
    tip: "💡 Consejo de Roby: Si la letra se escribe con la mano izquierda, usa la tecla Mayús derecha.",
    words: [
      { text: "Ana corre en el parque.", icon: "👧", label: "Ana corriendo" },
      { text: "Sara bebe agua fresca.", icon: "💧", label: "Sara bebe agua" },
      { text: "David dibuja un barco.", icon: "⛵", label: "Dibujo de David" },
      { text: "Fernando toca el tambor.", icon: "🥁", label: "Música de Fernando" },
      { text: "Gabriel mira las estrellas.", icon: "🔭", label: "Noche de estrellas" },
      { text: "Elena salta la cuerda.", icon: "🤸", label: "Elena saltando" },
      { text: "Rosa planta flores rojas.", icon: "🌹", label: "Jardín de Rosa" },
      { text: "Teresa lee un libro verde.", icon: "📚", label: "Lectura de Teresa" },
      { text: "Carlos viaja en tren.", icon: "🚆", label: "Viaje de Carlos" },
      { text: "Valeria pinta un paisaje.", icon: "🎨", label: "Cuadro de Valeria" },
      { text: "Bruno adopta un cachorro.", icon: "🐶", label: "Amigo de Bruno" },
      { text: "Zoe busca conchas en la playa.", icon: "🐚", label: "Paseo de Zoe" },
      { text: "Saturno tiene anillos de hielo y polvo.", icon: "🪐", label: "Dato espacial: Saturno" },
      { text: "Venus gira despacio en sentido contrario.", icon: "✨", label: "Dato espacial: Venus" },
      { text: "El sol ilumina todos los planetas.", icon: "☀️", label: "Ciencia: el Sol" },
      { text: "Algunos pulpos cambian de color.", icon: "🐙", label: "Dato animal: pulpos" },
      { text: "Casi todas las estrellas forman galaxias.", icon: "🌌", label: "Ciencia: galaxias" },
      { text: "Ballenas y delfines respiran aire.", icon: "🐋", label: "Dato animal: cetáceos" },
      { text: "Elefante.", icon: "🐘", label: "Adivinanza: tengo orejas grandes y trompa larga." },
      { text: "Serpiente.", icon: "🐍", label: "Adivinanza: camino sin patas dejando huellas." },
      { text: "Abeja.", icon: "🐝", label: "Adivinanza: fabrico dulce miel entre flores." },
      { text: "Tortuga.", icon: "🐢", label: "Adivinanza: llevo un escudo duro sobre la espalda." },
      { text: "Tres tristes tigres tragan trigo en el trigal.", icon: "🐯", label: "Trabalenguas del trigal" },
      { text: "Zorro veloz salta sobre zarzas azules.", icon: "🦊", label: "Trabalenguas con Z" },
      { text: "Rita riega rosas rojas junto al rosal.", icon: "🌹", label: "Trabalenguas de Rita" }
    ]
  },

  "6-2": {
    id: "6-2",
    worldId: 6,
    stageNumber: 2,
    globalIndex: 21,
    isBoss: false,
    title: "Mayúsculas con Mano Izquierda (Mayús Izq)",
    shortTitle: "Mayús Izquierda",
    description: "Mantén pulsada Mayús izquierda (meñique rosa) para poner en grande las letras de mano derecha.",
    newKeys: ["Shift", "h", "j", "l", "m", "p"],
    allowedKeys: K_6_2,
    wordsGoal: 10,
    minAccuracy: 90,
    speech: "¡Ahora al revés! Pulsa Mayús izquierda con el meñique rosa para letras de la derecha.",
    tip: "💡 Consejo de Roby: Usar siempre la tecla Mayús contraria hace tus manos superveloces.",
    words: [
      { text: "Hugo nada en la piscina.", icon: "🏊", label: "Hugo nadando" },
      { text: "Julia tiene un gato gris.", icon: "🐱", label: "Gato de Julia" },
      { text: "Kevin juega al baloncesto.", icon: "🏀", label: "Partida de Kevin" },
      { text: "Lucas pinta un cohete azul.", icon: "🚀", label: "Cohete de Lucas" },
      { text: "Noa lee un cuento corto.", icon: "📖", label: "Cuento de Noa" },
      { text: "Mateo come uvas dulces.", icon: "🍇", label: "Uvas de Mateo" },
      { text: "Paula mira la luna llena.", icon: "🌕", label: "Noche de Paula" },
      { text: "Olivia ordena su mochila.", icon: "🎒", label: "Mochila lista" },
      { text: "Irene escucha viento suave.", icon: "🌬️", label: "Tarde tranquila" },
      { text: "Yolanda lleva flores blancas.", icon: "💐", label: "Ramo de Yolanda" },
      { text: "Ulises viaja en barco.", icon: "🛳️", label: "Viaje de Ulises" },
      { text: "Javier toca la guitarra.", icon: "🎸", label: "Acordes de Javier" },
      { text: "Mercurio gira muy cerca del sol.", icon: "☄️", label: "Dato espacial: Mercurio" },
      { text: "Neptuno tiene vientos helados y color azul.", icon: "🔵", label: "Dato espacial: Neptuno" },
      { text: "Los castores construyen presas con ramas.", icon: "🌲", label: "Dato animal: castores" },
      { text: "Las hormigas levantan objetos muy pesados.", icon: "🐜", label: "Dato animal: hormigas" },
      { text: "La luz viaja por el espacio velozmente.", icon: "💡", label: "Ciencia: la luz" },
      { text: "Marte muestra rocas rojas y polvo fino.", icon: "🔴", label: "Dato espacial: Marte" },
      { text: "Jirafa.", icon: "🦒", label: "Adivinanza: tengo el cuello largo para alcanzar ramas." },
      { text: "Mariposa.", icon: "🦋", label: "Adivinanza: fui oruga y vuelo con alas de colores." },
      { text: "Loro.", icon: "🦜", label: "Adivinanza: tengo plumas verdes y repito palabras." },
      { text: "Nube.", icon: "☁️", label: "Adivinanza: floto en el cielo y traigo lluvia." },
      { text: "Pepe pela papas para su plato favorito.", icon: "🥔", label: "Trabalenguas de Pepe" },
      { text: "Pancha plancha con cuatro planchas.", icon: "👕", label: "Trabalenguas de Pancha" },
      { text: "Nadie nota nada nuevo en la nave nocturna.", icon: "🛸", label: "Trabalenguas con N" }
    ]
  },

  "6-3": {
    id: "6-3",
    worldId: 6,
    stageNumber: 3,
    globalIndex: 22,
    isBoss: false,
    title: "La Magia de las Tildes y Diéresis (´ y ¨)",
    shortTitle: "Tildes y Diéresis",
    description: "Pulsa primero la tecla muerta de tilde (´) o Mayús + ¨ y después la vocal.",
    newKeys: ["´", "¨", "a", "e", "i"],
    allowedKeys: K_6_3,
    wordsGoal: 10,
    minAccuracy: 90,
    speech: "¡Momento de magia! Practica las 5 vocales con tilde (á, é, í, ó, ú) y la diéresis (ü).",
    tip: "💡 Consejo de Roby: Pulsa ´ antes de la vocal para la tilde, y Mayús + ´ antes de la u para escribir ü.",
    words: [
      { text: "mamá", icon: "❤️", label: "Tilde en á: Mamá" },
      { text: "papá", icon: "⭐", label: "Tilde en á: Papá" },
      { text: "sofá", icon: "🛋️", label: "Tilde en á: Sofá cómodo" },
      { text: "árbol", icon: "🌳", label: "Tilde en á: Árbol grande" },
      { text: "pájaro", icon: "🐦", label: "Tilde en á: Pájaro cantor" },
      { text: "café", icon: "☕", label: "Tilde en é: Taza de café" },
      { text: "bebé", icon: "👶", label: "Tilde en é: Bebé alegre" },
      { text: "trébol", icon: "🍀", label: "Tilde en é: Trébol de suerte" },
      { text: "ciempiés", icon: "🐛", label: "Adivinanza: bicho caminante con muchísimos pies." },
      { text: "río", icon: "🏞️", label: "Tilde en í: Río azul" },
      { text: "frío", icon: "🧊", label: "Tilde en í: Hielo frío" },
      { text: "colibrí", icon: "🐦", label: "Dato animal: ave diminuta que vuela hacia atrás." },
      { text: "arcoíris", icon: "🌈", label: "Adivinanza: puente de siete colores tras la lluvia." },
      { text: "león", icon: "🦁", label: "Tilde en ó: León valiente" },
      { text: "ratón", icon: "🐭", label: "Tilde en ó: Ratón veloz" },
      { text: "dragón", icon: "🐉", label: "Tilde en ó: Dragón mágico" },
      { text: "camaleón", icon: "🦎", label: "Adivinanza: reptil experto en cambiar de color." },
      { text: "música", icon: "🎵", label: "Tilde en ú: Dulce música" },
      { text: "bambú", icon: "🎋", label: "Dato curioso: comida favorita del oso panda." },
      { text: "brújula", icon: "🧭", label: "Adivinanza: aguja viajera que señala el norte." },
      { text: "iglú", icon: "❄️", label: "Tilde en ú: Refugio de nieve" },
      { text: "pingüino", icon: "🐧", label: "Diéresis ü: ave polar elegante" },
      { text: "cigüeña", icon: "🦢", label: "Diéresis ü: gran ave viajera" },
      { text: "paragüero", icon: "☂️", label: "Diéresis ü: rincón para paraguas" },
      { text: "vergüenza", icon: "😊", label: "Diéresis ü: mejillas sonrojadas" },
      { text: "agüita", icon: "💧", label: "Diéresis ü: gota de agua fresca" }
    ]
  },

  "6-4": {
    id: "6-4",
    worldId: 6,
    stageNumber: 4,
    globalIndex: 23,
    isBoss: true,
    ordered: true,
    title: "Reto del Reino de los Cuentos",
    shortTitle: "Reto Cuentos",
    description: "Cuento secuencial con ortografía real: mayúsculas iniciales, tildes y diéresis.",
    newKeys: ["Shift", "´", "a", "e", "i"],
    allowedKeys: K_6_4,
    wordsGoal: 12,
    minAccuracy: 90,
    speech: "¡Reto del Mundo 6! Acompaña a {NOMBRE} en este cuento para recuperar el Cristal de Tildes.",
    tip: "💡 Consejo de Roby: Recuerda mayúscula al empezar cada frase y punto al terminar.",
    words: [
      { text: "Buenos días, {NOMBRE}, abre el libro mágico.", icon: "📖", label: "Capítulo 1: Comienza el cuento" },
      { text: "El pequeño dragón come helado de fresa.", icon: "🐉", label: "Capítulo 2: Dragón comilón" },
      { text: "El osito panda come ricas hojas de bambú.", icon: "🐼", label: "Capítulo 3: Osito panda" },
      { text: "Un arcoíris de colores cruza todo el cielo.", icon: "🌈", label: "Capítulo 4: Arcoíris mágico" },
      { text: "El pájaro azul canta sobre el árbol mágico.", icon: "🐦", label: "Capítulo 5: Pájaro cantor" },
      { text: "Sofía escucha música junto a su mamá.", icon: "🎵", label: "Capítulo 6: Tarde musical" },
      { text: "El león valiente camina por la cálida sabana.", icon: "🦁", label: "Capítulo 7: León de la sabana" },
      { text: "Martín dibuja un ratón simpático y veloz.", icon: "🐭", label: "Capítulo 8: Dibujo de Martín" },
      { text: "El avión cruza rápido entre nubes de algodón.", icon: "✈️", label: "Capítulo 9: Avión en nubes" },
      { text: "La canción del río alegra el bosque entero.", icon: "🌊", label: "Capítulo 10: Sonido del río" },
      { text: "Un pingüino alegre patina sobre el frío hielo.", icon: "🐧", label: "Capítulo 11: Pingüino patinador" },
      { text: "Lucía halló el Cristal de Tildes junto a {NOMBRE}.", icon: "💎", label: "Capítulo 12: ¡Cristal encontrado!" },
      { text: "El delfín saltó sobre la ola al caer la tarde.", icon: "🐬", label: "Capítulo 13: Delfín saltarín" },
      { text: "Una cigüeña blanca sobrevoló la torre antigua.", icon: "🦢", label: "Capítulo 14: Vuelo elegante" },
      { text: "Tomás guardó su paraguas azul en el paragüero.", icon: "☂️", label: "Capítulo 15: Lluvia pasajera" },
      { text: "El colibrí bebió néctar dulce de una flor roja.", icon: "🐦", label: "Capítulo 16: Visita rápida" },
      { text: "El camaleón cambió de tono sobre una rama verde.", icon: "🦎", label: "Capítulo 17: Magia natural" },
      { text: "En el túnel antiguo brillaba una lámpara dorada.", icon: "🔦", label: "Capítulo 18: Paso iluminado" },
      { text: "Inés preparó jugo de sandía para todo el equipo.", icon: "🍉", label: "Capítulo 19: Merienda fresca" },
      { text: "El búho sabio recitó un poema bajo la luna.", icon: "🦉", label: "Capítulo 20: Versos nocturnos" },
      { text: "Los árboles del jardín guardaban un trébol dorado.", icon: "🍀", label: "Capítulo 21: Amuleto verde" },
      { text: "Cada palabra bien escrita encendió una chispa azul.", icon: "✨", label: "Capítulo 22: Cristal cargado" },
      { text: "El corazón de la nave brilló con luz violeta.", icon: "🔮", label: "Capítulo 23: Energía completa" },
      { text: "Fantástico viaje, {NOMBRE}, el cristal ya brilla.", icon: "💎", label: "Capítulo 24: ¡Cristal instalado!" }
    ]
  },

  // ===========================================================================
  // MUNDO 7: NÚMEROS Y SIGNOS EXPRESIVOS (1-5 -> 6-0 -> ¡!¿?- -> Reto chistes)
  // ===========================================================================
  "7-1": {
    id: "7-1",
    worldId: 7,
    stageNumber: 1,
    globalIndex: 24,
    isBoss: false,
    title: "Los Primeros Números (1 al 5)",
    shortTitle: "Números 1 a 5",
    description: "Alcanza la fila numérica superior con la mano izquierda para escribir del 1 al 5.",
    newKeys: ["1", "2", "3", "4", "5"],
    allowedKeys: K_7_1,
    wordsGoal: 10,
    minAccuracy: 90,
    speech: "¡Subimos hasta la cima del teclado! Mano izquierda para los números del 1 al 5.",
    tip: "💡 Consejo de Roby: El índice izquierdo llega tanto al 4 como al 5.",
    words: [
      { text: "1 sol brillante.", icon: "☀️", label: "Un sol" },
      { text: "2 patos blancos.", icon: "🦆", label: "Dos patos" },
      { text: "3 flores rojas.", icon: "🌺", label: "Tres flores" },
      { text: "4 gatos amigos.", icon: "🐱", label: "Cuatro gatos" },
      { text: "5 estrellas mágicas.", icon: "⭐", label: "Cinco estrellas" },
      { text: "12 meses del año.", icon: "📅", label: "Doce meses" },
      { text: "24 horas al día.", icon: "⏰", label: "Veinticuatro horas" },
      { text: "35 lápices de colores.", icon: "🖍️", label: "Treinta y cinco lápices" },
      { text: "41 hojas verdes.", icon: "🍃", label: "Cuarenta y una hojas" },
      { text: "53 barcos azules.", icon: "⛵", label: "Cincuenta y tres barcos" },
      { text: "14 árboles altos.", icon: "🌳", label: "Catorce árboles" },
      { text: "25 pájaros cantores.", icon: "🐦", label: "Veinticinco pájaros" },
      { text: "La Tierra tarda 24 horas en girar sobre sí misma.", icon: "🌍", label: "Ciencia: rotación terrestre" },
      { text: "Cada año tiene 4 estaciones y 12 meses distintos.", icon: "🍂", label: "Ciencia: el calendario" },
      { text: "El pulpo marino tiene 3 corazones latiendo a la vez.", icon: "🐙", label: "Dato animal: pulpos" },
      { text: "Los humanos tenemos 5 sentidos para explorar el mundo.", icon: "👀", label: "Ciencia: los 5 sentidos" },
      { text: "La estrella de mar suele lucir 5 brazos simétricos.", icon: "⭐", label: "Dato animal: estrella de mar" },
      { text: "El triángulo.", icon: "🔺", label: "Adivinanza: tengo 3 lados y 3 vértices muy claros." },
      { text: "La mano.", icon: "✋", label: "Adivinanza: tengo 5 dedos y te ayudo a teclear." },
      { text: "El trébol de 4 hojas.", icon: "🍀", label: "Adivinanza: planta verde que da buena suerte." },
      { text: "La semana escolar dura 5 días antes del descanso.", icon: "🎒", label: "Vida diaria: la semana" },
      { text: "Pablito clavó 1 clavito en la calva de un calvito.", icon: "🔨", label: "Trabalenguas de Pablito" },
      { text: "1, 2, 3, 4 y 5 dedos listos para volar.", icon: "🚀", label: "Cuenta de despegue" },
      { text: "32 dientes ayudan a masticar la comida cada día.", icon: "😁", label: "Ciencia: salud dental" },
      { text: "Un reloj marca 12 horas en cada vuelta completa.", icon: "🕒", label: "Ciencia: el reloj" }
    ]
  },

  "7-2": {
    id: "7-2",
    worldId: 7,
    stageNumber: 2,
    globalIndex: 25,
    isBoss: false,
    title: "Más Números Mágicos (6 al 0)",
    shortTitle: "Números 6 a 0",
    description: "Completa toda la fila numérica superior con la mano derecha (6, 7, 8, 9 y 0).",
    newKeys: ["6", "7", "8", "9", "0"],
    allowedKeys: K_7_2,
    wordsGoal: 10,
    minAccuracy: 90,
    speech: "¡Ahora la mano derecha alcanza los números del 6 al 0! Ya sabes contar tecleando.",
    tip: "💡 Consejo de Roby: El índice celeste derecho cubre tanto el 6 como el 7.",
    words: [
      { text: "6 gatitos juguetones.", icon: "🐱", label: "Seis gatitos" },
      { text: "7 mares azules.", icon: "🌊", label: "Siete mares" },
      { text: "8 lunas llenas.", icon: "🌕", label: "Ocho lunas" },
      { text: "90 puntos mágicos.", icon: "🎯", label: "Noventa puntos" },
      { text: "100 estrellas doradas.", icon: "🌟", label: "Cien estrellas" },
      { text: "60 segundos en 1 minuto.", icon: "⏱️", label: "Sesenta segundos" },
      { text: "78 pájaros en el árbol.", icon: "🐦", label: "Setenta y ocho" },
      { text: "89 barcos en el puerto.", icon: "⚓", label: "Ochenta y nueve" },
      { text: "10 dedos rápidos.", icon: "🙌", label: "Diez dedos" },
      { text: "205 páginas leídas.", icon: "📖", label: "Doscientas cinco" },
      { text: "365 días del año.", icon: "🗓️", label: "Un año entero" },
      { text: "907 millas en cohete.", icon: "🚀", label: "Viaje espacial" },
      { text: "8 planetas giran alrededor del Sol en nuestro sistema.", icon: "🪐", label: "Dato espacial: Sistema Solar" },
      { text: "Las hormigas caminan con 6 patas muy ágiles.", icon: "🐜", label: "Dato animal: hormigas" },
      { text: "Las arañas tejen sus redes usando 8 patas.", icon: "🕷️", label: "Dato animal: arácnidos" },
      { text: "En 1969 los astronautas caminaron por la Luna.", icon: "👩‍🚀", label: "Historia espacial: Apolo 11" },
      { text: "El arcoíris brilla con 7 colores maravillosos.", icon: "🌈", label: "Ciencia: colores de la luz" },
      { text: "El cuerpo humano tiene 206 huesos fuertes.", icon: "🦴", label: "Ciencia: nuestro cuerpo" },
      { text: "Un día entero suma 1440 minutos llenos de juegos.", icon: "📅", label: "Matemáticas del día" },
      { text: "La luz tarda unos 8 minutos desde el Sol hasta aquí.", icon: "☀️", label: "Dato espacial: viaje de luz" },
      { text: "El agua se congela al llegar a 0 grados.", icon: "🧊", label: "Ciencia: estado del hielo" },
      { text: "El ciempiés.", icon: "🐛", label: "Adivinanza: aunque mi nombre diga 100, tengo muchas patas." },
      { text: "El número 0.", icon: "0️⃣", label: "Adivinanza: parezco un aro redondo y valgo nada solo." },
      { text: "6 tristes tigres saltan sobre 90 rocas redondas.", icon: "🐯", label: "Trabalenguas numérico" },
      { text: "70 barcos veleros navegan sobre 60 olas serenas.", icon: "⛵", label: "Trabalenguas marino" }
    ]
  },

  "7-3": {
    id: "7-3",
    worldId: 7,
    stageNumber: 3,
    globalIndex: 26,
    isBoss: false,
    title: "Emoción y Preguntas (¡ ! ¿ ? y -)",
    shortTitle: "Signos ¡! ¿? -",
    description: "Dale emoción y preguntas a tus textos con los signos de apertura, cierre y el guion.",
    newKeys: ["¡", "'", "-"],
    allowedKeys: K_7_3,
    wordsGoal: 10,
    minAccuracy: 90,
    speech: "¡Qué emoción! Vamos a preguntar con ¿? y celebrar con ¡! como en los cuentos.",
    tip: "💡 Consejo de Roby: Usa Mayús + ¡ para escribir ¿ y Mayús + ' para escribir ?.",
    words: [
      { text: "¡Hola amigo!", icon: "👋", label: "Saludo alegre" },
      { text: "¿Cómo estás hoy?", icon: "😊", label: "Pregunta amable" },
      { text: "¡Qué día tan bonito!", icon: "☀️", label: "Día soleado" },
      { text: "¿Quieres jugar conmigo?", icon: "🎮", label: "Invitación a jugar" },
      { text: "¡Vamos a escribir rápido!", icon: "⚡", label: "Con energía" },
      { text: "¿Dónde está el tesoro?", icon: "🗺️", label: "Búsqueda del tesoro" },
      { text: "¡Bien hecho campeón!", icon: "🏆", label: "Gran aplauso" },
      { text: "El tren hace chucu-chucu.", icon: "🚂", label: "Guion de sonido" },
      { text: "¡Mira ese arcoíris!", icon: "🌈", label: "Asombro" },
      { text: "¿Vienes al parque-jardín?", icon: "🌳", label: "Pregunta y guion" },
      { text: "¡Arriba esos 10 dedos!", icon: "🙌", label: "Ánimo total" },
      { text: "¿Cuántas estrellas lograste?", icon: "⭐", label: "Contar estrellas" },
      { text: "¿Qué animal vuela hacia atrás? ¡El pequeño colibrí!", icon: "🐦", label: "Dato animal: colibrí" },
      { text: "¡Asombroso! La ballena azul pesa como 30 elefantes.", icon: "🐋", label: "Dato animal: ballena azul" },
      { text: "¿Por qué brillan las estrellas? ¡Por su energía gigante!", icon: "🌟", label: "Ciencia: estrellas" },
      { text: "¿Cuál es la estrella más cercana? ¡Nuestro brillante Sol!", icon: "☀️", label: "Dato espacial: el Sol" },
      { text: "¡Increíble! En Júpiter caben más de 1300 planetas Tierra.", icon: "🪐", label: "Dato espacial: Júpiter" },
      { text: "¿Cuántos corazones tiene un pulpo? ¡Tiene 3 corazones!", icon: "🐙", label: "Pregunta animal" },
      { text: "¿Tiene dientes y no muerde? ¡El peine de la mañana!", icon: "💇", label: "Adivinanza cotidiana" },
      { text: "¿Sube llena y baja vacía? ¡La cuchara de la sopa!", icon: "🥄", label: "Adivinanza: a la mesa" },
      { text: "¿Vuela sin alas y silba sin boca? ¡El viento viajero!", icon: "💨", label: "Adivinanza: naturaleza" },
      { text: "¡Menudo lío! Tres tigres tragan trigo en el trigal.", icon: "🐯", label: "Trabalenguas con ¡!" },
      { text: "¡Qué rápido! Erre con erre cigarro, erre con erre barril.", icon: "🚂", label: "Trabalenguas clásico" },
      { text: "El robot hace tic-tac y pi-pi al saludar.", icon: "🤖", label: "Sonido con guiones" },
      { text: "La misión Eco-9 sigue la ruta azul-dorada.", icon: "🧭", label: "Práctica de guiones" }
    ]
  },

  "7-4": {
    id: "7-4",
    worldId: 7,
    stageNumber: 4,
    globalIndex: 27,
    isBoss: true,
    ordered: true,
    title: "Reto Club de Chistes y Trabalenguas",
    shortTitle: "Reto Chistes",
    description: "Aventura secuencial de chistes, acertijos, números y trabalenguas para calibrar el Radar Numérico.",
    newKeys: ["¡", "'", "1", "0"],
    allowedKeys: K_7_4,
    wordsGoal: 12,
    minAccuracy: 90,
    speech: "¡Reto del Mundo 7! Demuestra tu agilidad junto a {NOMBRE} entre chistes y acertijos.",
    tip: "💡 Consejo de Roby: El meñique lila derecho escribe ¡, ¿ y ayuda con Mayús izquierda.",
    words: [
      { text: "¡Atención, {NOMBRE}! Encendemos el Radar Numérico en 3, 2, 1.", icon: "📡", label: "Capítulo 1: Encendido del radar" },
      { text: "¡Qué día tan hermoso! El cielo brilla con 1 gran sol.", icon: "☀️", label: "Capítulo 2: Día hermoso" },
      { text: "Tres tristes tigres comían trigo en un trigal.", icon: "🐯", label: "Capítulo 3: Trabalenguas del tigre" },
      { text: "Pepe pela 5 patatas para hacer una rica tortilla.", icon: "🥔", label: "Capítulo 4: Cocina rápida" },
      { text: "¿Sabes qué hace el hipopótamo Hipo? ¡Salta con mucha alegría!", icon: "🦛", label: "Capítulo 5: Hipopótamo saltarín" },
      { text: "Cuca cose 2 camisas suaves para su amigo conejo.", icon: "🧵", label: "Capítulo 6: Costura divertida" },
      { text: "¿Dónde nada feliz un pez? ¡Bajo el agua del ancho río!", icon: "🐠", label: "Capítulo 7: Pez en el río" },
      { text: "¿Qué guarda la ardilla veloz? ¡100 bellotas en el roble!", icon: "🐿️", label: "Capítulo 8: Ardilla pizpireta" },
      { text: "¡Al abordaje! El barco pirata busca 7 islas llenas de tesoros.", icon: "🏴‍☠️", label: "Capítulo 9: Barco pirata" },
      { text: "¿Cuántas patas tienen 2 patos? ¡Tienen 4 patas y nadan genial!", icon: "🦆", label: "Capítulo 10: Acertijo de patos" },
      { text: "¿Qué le dice un pez a otro pez? ¡Nada de nada, amigo mío!", icon: "🐟", label: "Capítulo 11: Chiste marino" },
      { text: "¡Radar calibrado, {NOMBRE}! Detectamos 100 señales amigas.", icon: "📡", label: "Capítulo 12: ¡Radar encontrado!" },
      { text: "¡Menudo salto dio la rana verde entre 3 piedras del río!", icon: "🐸", label: "Capítulo 13: Rana saltarina" },
      { text: "¿Qué pesa más, 1 kilo de plumas o 1 kilo de rocas? ¡Pesan igual!", icon: "⚖️", label: "Capítulo 14: Acertijo lógico" },
      { text: "¡Zas! El zorro Zipo cruzó 6 puentes de madera en 9 segundos.", icon: "🦊", label: "Capítulo 15: Carrera del zorro" },
      { text: "¿Cuál es el colmo de un astronauta? ¡Tener mal de espacio!", icon: "👩‍🚀", label: "Capítulo 16: Chiste espacial" },
      { text: "Paco guarda 8 dados dorados dentro de 4 cajas rojas.", icon: "🎲", label: "Capítulo 17: Cuenta exacta" },
      { text: "¿Qué tiene agujas y no cose jamás? ¡El reloj de la torre!", icon: "🕰️", label: "Capítulo 18: Adivinanza clásica" },
      { text: "La nave Alfa-7 envió señales bip-bip hacia 20 satélites.", icon: "🛰️", label: "Capítulo 19: Guiones en órbita" },
      { text: "¿Por qué la escoba está contenta? ¡Porque barre-que-barre feliz!", icon: "🧹", label: "Capítulo 20: Chiste divertido" },
      { text: "Con 10 dedos mágicos escribo 10 historias sin parar.", icon: "✨", label: "Capítulo 21: Diez dedos ágiles" },
      { text: "El radar marca 360 grados despejados alrededor de la nave.", icon: "🧭", label: "Capítulo 22: Horizonte limpio" },
      { text: "¡Hurra por el equipo! Todos aplauden 50 veces seguidas.", icon: "👏", label: "Capítulo 23: Ovación final" },
      { text: "¡Misión 7 superada, {NOMBRE}! El Radar Numérico está activo.", icon: "📡", label: "Capítulo 24: ¡Radar instalado!" }
    ]
  },

  // ===========================================================================
  // MUNDO 8: GRAN DESAFÍO GALÁCTICO (Fluidez -> Diálogos/Intro -> Párrafos -> Jefe)
  // ===========================================================================
  "8-1": {
    id: "8-1",
    worldId: 8,
    stageNumber: 1,
    globalIndex: 28,
    isBoss: false,
    title: "Fluidez Espacial en Aventuras",
    shortTitle: "Fluidez Espacial",
    description: "Frases largas espaciales, datos científicos y acertijos para coger velocidad final.",
    newKeys: ["f", "j", "´", "¡"],
    allowedKeys: K_8_1,
    wordsGoal: 10,
    minAccuracy: 90,
    speech: "¡Bienvenido al Mundo 8! Encendemos los cohetes para practicar frases largas fluidas.",
    tip: "💡 Consejo de Roby: Respira tranquilo y deja que tus dedos encuentren solos las teclas.",
    words: [
      { text: "El capitán Roby revisó los 5 motores de la nave estelar antes del despegue.", icon: "🚀", label: "Despegue estelar" },
      { text: "Desde la ventana brillaban 1000 planetas de colores suaves en el cielo nocturno.", icon: "🪐", label: "Planetas lejanos" },
      { text: "¿Sabes dónde aterrizó nuestro cohete dorado? ¡Sobre un cráter de suave algodón!", icon: "🌕", label: "Aterrizaje suave" },
      { text: "La valiente astronauta Sara saludó desde la luna con una gran sonrisa.", icon: "👩‍🚀", label: "Saludo lunar" },
      { text: "Un simpático cometa azul cruzó rápido entre las 7 estrellas más brillantes.", icon: "☄️", label: "Cometa veloz" },
      { text: "¡Mira qué maravilla! Los robots musicales tocan melodías bajo las nubes.", icon: "🤖", label: "Robots músicos" },
      { text: "En el planeta Nube-8 todos los árboles dan manzanas dulces y brillantes.", icon: "🍏", label: "Planeta Nube-8" },
      { text: "Los exploradores anotaron 24 descubrimientos increíbles en su cuaderno mágico.", icon: "📓", label: "Diario espacial" },
      { text: "¿Viste pasar al dragón galáctico? ¡Dejaba una estela de polvo dorado!", icon: "🐉", label: "Estela dorada" },
      { text: "Cada letra escrita con cariño nos acerca un paso más al castillo final.", icon: "🏰", label: "Camino al castillo" },
      { text: "La Vía Láctea reúne más de 100 mil millones de estrellas brillantes.", icon: "🌌", label: "Dato espacial: nuestra galaxia" },
      { text: "En Saturno un día dura solo unas 10 horas porque gira rapidísimo.", icon: "🪐", label: "Dato espacial: rotación de Saturno" },
      { text: "Los delfines duermen descansando solo la mitad de su cerebro cada vez.", icon: "🐬", label: "Dato animal: delfines" },
      { text: "El corazón de una jirafa es enorme para llevar sangre por su largo cuello.", icon: "🦒", label: "Dato animal: jirafas" },
      { text: "La miel natural puede conservarse buena durante cientos de años.", icon: "🍯", label: "Ciencia: alimento duradero" },
      { text: "Los rayos del Sol tardan unos 8 minutos en llegar hasta nuestros ojos.", icon: "☀️", label: "Ciencia: viaje de la luz" },
      { text: "Las estrellas fugaces son en realidad granos de polvo espacial encendidos.", icon: "🌠", label: "Ciencia: meteoros" },
      { text: "¿Soy una roca helada con cola brillante cuando paso cerca del Sol? ¡El cometa!", icon: "☄️", label: "Adivinanza espacial" },
      { text: "¿Qué instrumento acerca las estrellas lejanas sin moverte del suelo? ¡El telescopio!", icon: "🔭", label: "Adivinanza científica" },
      { text: "¿Qué animal marino lleva su casa espiral de nácar por el océano? ¡El caracol marino!", icon: "🐚", label: "Adivinanza del océano" },
      { text: "¿Qué sube y baja en el mar siguiendo el tirón de la Luna? ¡Las mareas del océano!", icon: "🌊", label: "Adivinanza científica" },
      { text: "El cielo está enladrillado, ¿quién lo desenladrillará? ¡Un buen mecanógrafo!", icon: "🧱", label: "Trabalenguas clásico" },
      { text: "Cuando cuentes cuentos, cuenta cuántos cuentos cuentas con calma.", icon: "📚", label: "Trabalenguas de cuentos" },
      { text: "Parra tenía una perra y Guerra tenía una parra bajo la luna llena.", icon: "🐶", label: "Trabalenguas rítmico" },
      { text: "Compadre, cómpreme un coco, como poco coco como, poco coco compro.", icon: "🥥", label: "Trabalenguas veloz" }
    ]
  },

  "8-2": {
    id: "8-2",
    worldId: 8,
    stageNumber: 2,
    globalIndex: 29,
    isBoss: false,
    title: "Diálogos con Dos Puntos e Intro (: ; ↵)",
    shortTitle: "Diálogos e Intro",
    description: "Aprende dos puntos (:), punto y coma (;) y a cambiar de línea con la tecla Intro.",
    newKeys: [".", ",", "Enter"],
    allowedKeys: K_8_2,
    wordsGoal: 10,
    minAccuracy: 90,
    speech: "¡Llega la gran tecla Intro! Cuando veas el símbolo ↵, pulsa Intro con tu meñique lila.",
    tip: "💡 Consejo de Roby: Mayús + . escribe dos puntos (:) y Mayús + , escribe punto y coma (;).",
    words: [
      { text: "Roby dice:\n¡Vamos al espacio!", icon: "🤖", label: "Saludo de Roby" },
      { text: "Lista de viaje:\ncasco, mapa; botas y linterna.", icon: "🎒", label: "Equipaje listo" },
      { text: "El capitán avisa:\n¡Todos a bordo en 3 minutos!", icon: "🚀", label: "Aviso espacial" },
      { text: "Pregunta Sofía:\n¿Dónde guardamos la brújula?", icon: "🧭", label: "Diálogo de Sofía" },
      { text: "Ingredientes mágicos:\nmiel, fresas; agua y estrellas.", icon: "🍯", label: "Receta estelar" },
      { text: "Grita el pirata:\n¡Tierra a la vista, amigos!", icon: "🏴‍☠️", label: "Grito pirata" },
      { text: "Horarios del club:\nlunes, juegos; viernes, cuentos.", icon: "📅", label: "Horario escolar" },
      { text: "Responde el dragón:\n¡Soplo pompas de jabón!", icon: "🐉", label: "Respuesta dragón" },
      { text: "Colores de la nave:\nrojo arriba; azul debajo.", icon: "🎨", label: "Pintura de nave" },
      { text: "Dice la maestra:\n¡Hoy escribimos genial sin mirar!", icon: "🌟", label: "Felicitación" },
      { text: "Datos de la Tierra:\n1 luna; 71 por ciento de agua.", icon: "🌍", label: "Ciencia: nuestro planeta" },
      { text: "Planetas gigantes:\nJúpiter, Saturno; Urano y Neptuno.", icon: "🪐", label: "Dato espacial: gigantes" },
      { text: "Récords animales:\nguepardo veloz; colibrí diminuto.", icon: "🐆", label: "Dato animal: récords" },
      { text: "El telescopio capta:\nluz antigua; estrellas lejanas.", icon: "🔭", label: "Ciencia: astronomía" },
      { text: "Adivinanza espacial:\nBrillo de noche; giro sin parar. ¡Soy la Luna!", icon: "🌙", label: "Acertijo lunar" },
      { text: "Adivinanza del bosque:\nTengo copa sin agua; doy sombra fresca. ¡El árbol!", icon: "🌳", label: "Acertijo natural" },
      { text: "Adivinanza del mar:\nOcho brazos ágiles; tres corazones. ¡El pulpo!", icon: "🐙", label: "Acertijo marino" },
      { text: "Pregunta el búho:\n¿Quién duerme de día y vigila de noche?", icon: "🦉", label: "Pregunta nocturna" },
      { text: "Reto rápido:\nErre con erre cigarro; erre con erre barril.", icon: "🚂", label: "Trabalenguas en línea" },
      { text: "Juego de lengua:\nTres tigres tristes; trigo en un trigal.", icon: "🐯", label: "Trabalenguas con punto y coma" },
      { text: "Frase veloz:\nPablito clavó 1 clavito; ¡qué clavito tan chiquito!", icon: "🔨", label: "Trabalenguas expresivo" },
      { text: "Equipo de misión:\nRoby al mando; Timi en el radar.", icon: "🛰️", label: "Roles de cabina" },
      { text: "Estados del agua:\nhielo frío; agua líquida; vapor ligero.", icon: "💧", label: "Ciencia: ciclo del agua" },
      { text: "Comenta Timi:\n¡Detecto 8 planetas y 1 estrella dorada!", icon: "🤖", label: "Informe de Timi" },
      { text: "Norma de oro:\nMira la pantalla; confía en tus dedos.", icon: "⌨️", label: "Regla de maestro" }
    ]
  },

  "8-3": {
    id: "8-3",
    worldId: 8,
    stageNumber: 3,
    globalIndex: 30,
    isBoss: false,
    title: "Relatos de Dos Párrafos",
    shortTitle: "Relatos 2 Párrafos",
    description: "Historias cortas, datos científicos y acertijos separados en dos párrafos con doble Intro.",
    newKeys: ["Enter", "´", "Shift"],
    allowedKeys: K_8_3,
    wordsGoal: 10,
    minAccuracy: 90,
    speech: "¡Ya casi eres Gran Maestro! Separa cada párrafo pulsando Intro dos veces.",
    tip: "💡 Consejo de Roby: Mantén la calma en los saltos de línea; la flecha ↵ te guía siempre.",
    words: [
      {
        text: "El cohete despegó con suavidad al amanecer.\n\nArriba esperaba un mar brillante de 100 estrellas.",
        icon: "🚀",
        label: "Despegue al alba"
      },
      {
        text: "Luna abrió el mapa antiguo sobre la mesa.\n\n¡La X roja señalaba una isla llena de libros!",
        icon: "🗺️",
        label: "Mapa secreto"
      },
      {
        text: "El robot Timi encendió su linterna azul.\n\nEn el jardín nocturno bailaban 20 luciérnagas.",
        icon: "🤖",
        label: "Jardín nocturno"
      },
      {
        text: "El dragón Chispitas bosteza feliz cada mañana.\n\nLuego lanza pompas gigantes de 7 colores distintos.",
        icon: "🐉",
        label: "Mañana de Chispitas"
      },
      {
        text: "Hoy visitamos el observatorio de la colina.\n\nCon el telescopio vimos anillos alrededor de Saturno.",
        icon: "🔭",
        label: "Visita al observatorio"
      },
      {
        text: "El barco pirata navegó 8 días bajo el sol.\n\nAl fin descubrió un cofre con lápices mágicos.",
        icon: "🏴‍☠️",
        label: "Cofre mágico"
      },
      {
        text: "El pingüino Pipo se puso su bufanda roja.\n\n¡Patina tan veloz sobre el hielo que parece volar!",
        icon: "🐧",
        label: "Patín de Pipo"
      },
      {
        text: "En el bosque encantado cantan los pájaros madrugadores.\n\nLos árboles altos mueven sus hojas al compás.",
        icon: "🌲",
        label: "Canción del bosque"
      },
      {
        text: "Paula preparó una mochila con 4 cuadernos nuevos.\n\nQuería escribir cuentos sobre dragones y galaxias.",
        icon: "📓",
        label: "Cuadernos de Paula"
      },
      {
        text: "Al caer la tarde salió un arcoíris doble.\n\nTodos aplaudieron viendo brillar sus 7 colores.",
        icon: "🌈",
        label: "Arcoíris doble"
      },
      {
        text: "Dato espacial:\nEn Marte existe el Monte Olimpo, un volcán gigante.\n\nMide casi 3 veces la altura de la montaña alta de la Tierra.",
        icon: "🔴",
        label: "Ciencia: Marte gigante"
      },
      {
        text: "Dato animal:\nLas abejas baten sus alas unas 200 veces por segundo.\n\nPor eso escuchamos ese suave zumbido entre las flores.",
        icon: "🐝",
        label: "Ciencia: vuelo de abejas"
      },
      {
        text: "Curiosidad lunar:\nEn la Luna no hay viento ni lluvia que borre las huellas.\n\nLas marcas de los astronautas durarán millones de años.",
        icon: "🌕",
        label: "Dato espacial: la Luna"
      },
      {
        text: "Misterio del mar:\nLas nutrias marinas se toman de la mano al dormir.\n\nAsí flotan juntas sin separarse con las olas.",
        icon: "🦦",
        label: "Dato animal: nutrias"
      },
      {
        text: "Acertijo:\nNo tengo boca pero cuento mil historias en silencio.\n\nMis hojas guardan aventuras; ¿quién soy? ¡El libro!",
        icon: "📚",
        label: "Adivinanza literaria"
      },
      {
        text: "Acertijo cósmico:\nSoy gigante, brillo con luz propia y caliento tu planeta.\n\nDe día ilumino el cielo; ¿quién soy? ¡El Sol!",
        icon: "☀️",
        label: "Adivinanza espacial"
      },
      {
        text: "Acertijo animal:\nTengo 8 brazos flexibles y cambio de color en segundos.\n\nNado bajo el océano azul; ¿quién soy? ¡El pulpo!",
        icon: "🐙",
        label: "Adivinanza marina"
      },
      {
        text: "Trabalenguas doble:\nEl perro de San Roque no tiene rabo porque se escapó.\n\n¡Corre, perrito veloz; salta sobre 5 piedras del río!",
        icon: "🐶",
        label: "Trabalenguas en párrafos"
      },
      {
        text: "Trabalenguas musical:\nPancha plancha con 4 planchas limpias cada mañana.\n\n¿Con cuántas planchas plancha Pancha? ¡Con las 4!",
        icon: "👕",
        label: "Reto de Pancha"
      },
      {
        text: "Fábrica verde:\nLas hojas absorben luz solar, aire y agua cada día.\n\nGracias a ellas respiramos oxígeno limpio en la Tierra.",
        icon: "🌿",
        label: "Ciencia: las plantas"
      },
      {
        text: "Sonido en el agua:\nLas ballenas jorobadas cantan melodías bajo el océano.\n\nSus canciones viajan cientos de kilómetros bajo las olas.",
        icon: "🐋",
        label: "Dato animal: ballenas"
      },
      {
        text: "Viaje de la gravedad:\nSi lanzas una pelota arriba, siempre vuelve al suelo.\n\nLa gravedad es la fuerza invisible que nos abraza al planeta.",
        icon: "🍎",
        label: "Ciencia: la gravedad"
      },
      {
        text: "Diálogo en la estación:\nRoby preguntó: ¿Listos para encender los motores?\n\nTodos gritaron: ¡Sí, capitán! ¡Rumbo al núcleo estelar!",
        icon: "🛰️",
        label: "Escena de estación"
      },
      {
        text: "Club de inventores:\nSofía construyó un pequeño coche movido por energía solar.\n\nRodó por todo el patio sin gastar ni 1 gota de humo.",
        icon: "☀️",
        label: "Invento limpio"
      }
    ]
  },

  "8-4": {
    id: "8-4",
    worldId: 8,
    stageNumber: 4,
    globalIndex: 31,
    isBoss: true,
    ordered: true,
    title: "Jefe Final: El Dragón Robot Galáctico",
    shortTitle: "Dragón Galáctico",
    description: "Relatos espaciales completos de maestría total para coronarte Gran Maestro del Teclado.",
    newKeys: ["Enter", "´", "Shift"],
    allowedKeys: K_8_4,
    wordsGoal: 3,
    minAccuracy: 90,
    speech: "¡El reto definitivo, {NOMBRE}! Completa los relatos galácticos para restaurar el Núcleo Galáctico.",
    tip: "💡 Consejo de Roby: ¡Respira hondo y confía en tus deditos mágicos! ¡Tú puedes con todo!",
    words: [
      {
        text: "El capitán Roby y {NOMBRE} encendieron los motores de la nave estelar Orión con una gran sonrisa.\n\nA través de la ventanilla miles de estrellas brillaban como diamantes luminosos en el espacio infinito.\n\nSu misión secreta era explorar el fabuloso planeta Caramelo, donde los ríos fluyen con dulce chocolate.",
        icon: "🚀",
        label: "Capítulo 1: Viaje al Planeta Caramelo"
      },
      {
        text: "En lo alto de la colina de cristal vivía el simpático dragón Chispitas, guardián del viento estelar.\n\nEn lugar de lanzar fuego caliente, soplaba 7 pompas de jabón multicolor que flotaban por todo el valle.\n\nAl ver a {NOMBRE} y a Roby, les entregó una llave luminosa: ¡la ruta hacia el Núcleo Galáctico!",
        icon: "🐉",
        label: "Capítulo 2: El Dragón de Pompas"
      },
      {
        text: "El robot Timi giró la llave dorada junto a un viejo roble espacial en el corazón de la nebulosa.\n\nDe pronto, una puerta luminosa se abrió ante el equipo mostrando un inmenso jardín de planetas en miniatura.\n\nFlores que cantaban y luciérnagas brillantes celebraron la llegada triunfal del grupo.",
        icon: "🤖",
        label: "Capítulo 3: La Llave Secreta de Timi"
      },
      {
        text: "Dentro de la Biblioteca Cósmica esperaban 1000 libros flotantes escritos con tinta de estrella.\n\nCada página guardaba secretos científicos: cómo nacen los cometas, por qué giran las galaxias y cómo cantan las ballenas.\n\n{NOMBRE} leyó las coordenadas exactas en voz alta: ¡el Núcleo Galáctico descansaba en la cúpula central!",
        icon: "📚",
        label: "Capítulo 4: La Biblioteca Cósmica"
      },
      {
        text: "Ante la cúpula dorada, la nave de Roby encajó sus 7 piezas restauradas con un sonido cristalino:\nbrújula, motor, alas; timón, escudo, cristal y radar brillaron al unísono.\n\nUn haz de luz azul conectó el Núcleo Galáctico con la nave, devolviéndole toda su energía estelar.",
        icon: "🌟",
        label: "Capítulo 5: El Despertar del Núcleo"
      },
      {
        text: "Sonaron las campanas de la Ciudadela Estelar mientras fuegos artificiales dibujaban 8 constelaciones en el cielo.\n\nRoby se inclinó con orgullo y dijo:\n¡Gracias, {NOMBRE}! Sin tus diez dedos veloces jamás habríamos reconstruido nuestra nave.\n\nDesde hoy brillan juntos como auténticos Grandes Maestros del Teclado por toda la galaxia.",
        icon: "👑",
        label: "Capítulo 6: Coronación del Gran Maestro"
      }
    ]
  }
};

/** Claves de las 32 fases ordenadas secuencialmente ("1-1" a "8-4"). */
const STAGE_SEQUENCE = Object.keys(STAGES).sort(
  (a, b) => STAGES[a].globalIndex - STAGES[b].globalIndex
);

/** Alias retrocompatible para utilidades que referencien KIDS_LEVELS o LEVEL_SEQUENCE. */
const KIDS_LEVELS = STAGES;
const LEVEL_SEQUENCE = STAGE_SEQUENCE;

/** Diccionario de textos por fase derivado de STAGES. */
const WORD_LIST = Object.fromEntries(
  Object.entries(STAGES).map(([stageKey, stageObj]) => [
    stageKey,
    stageObj.words.map((w) => w.text)
  ])
);

const WORD_ICONS_MAP = {};
const WORD_TEMPLATE_MATCHERS = [];

function escapeRegExp(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

Object.values(STAGES).forEach((stageObj) => {
  stageObj.words.forEach((item) => {
    const lowerKey = item.text.toLowerCase().trim();
    const visual = { icon: item.icon, label: item.label };
    WORD_ICONS_MAP[lowerKey] = visual;

    if (lowerKey.includes("{nombre}")) {
      const pattern = "^" + lowerKey.split("{nombre}").map(escapeRegExp).join(".+?") + "$";
      WORD_TEMPLATE_MATCHERS.push({
        regex: new RegExp(pattern),
        visual
      });
    }
  });
});

const FALLBACK_VISUAL_HINTS = [
  ["pato", { icon: "🦆", label: "Pato" }],
  ["gato", { icon: "🐱", label: "Gato" }],
  ["perro", { icon: "🐶", label: "Perrito" }],
  ["perrito", { icon: "🐶", label: "Perrito" }],
  ["casa", { icon: "🏠", label: "Casa" }],
  ["sol", { icon: "☀️", label: "Sol" }],
  ["luna", { icon: "🌙", label: "Luna" }],
  ["estrella", { icon: "⭐", label: "Estrellas" }],
  ["dragon", { icon: "🐉", label: "Dragón" }],
  ["dragón", { icon: "🐉", label: "Dragón" }],
  ["cohete", { icon: "🚀", label: "Nave" }],
  ["nave", { icon: "🚀", label: "Nave" }],
  ["tomate", { icon: "🍅", label: "Tomate" }],
  ["moto", { icon: "🏍️", label: "Moto" }]
];

/** Obtiene el icono y la etiqueta amigable para cualquier palabra o relato. */
function getWordVisualInfo(text) {
  if (!text) return { icon: "🎯", label: "Misión" };
  const key = text.toLowerCase().trim();
  if (WORD_ICONS_MAP[key]) return WORD_ICONS_MAP[key];

  for (const entry of WORD_TEMPLATE_MATCHERS) {
    if (entry.regex.test(key)) return entry.visual;
  }

  for (const [needle, visual] of FALLBACK_VISUAL_HINTS) {
    if (key.includes(needle)) return visual;
  }
  return { icon: "⭐", label: "Palabra Mágica" };
}

/** Devuelve el objeto World correspondiente a un ID de mundo (1..8). */
function getWorldById(worldId) {
  return WORLDS.find((w) => w.id === worldId) || WORLDS[0];
}

/** Devuelve la meta de palabras configurada para el subnivel indicado. */
function getWordsGoalForLevel(stageKey) {
  return STAGES[stageKey]?.wordsGoal || 10;
}

/** Devuelve el array de textos objetivo del subnivel indicado (opcionalmente formateado para playerName). */
function getCurrentWordList(stageKey, playerName = null) {
  const stage = STAGES[stageKey];
  if (stage) {
    if (playerName !== null && playerName !== undefined) {
      return stage.words.map((w) =>
        formatStageTextForPlayer(w.text, playerName, stage.allowedKeys)
      );
    }
    return stage.words.map((w) => w.text);
  }
  return WORD_LIST["1-1"] || [];
}


// --- voice_manifest.js ---
// =============================================================================
// MANIFIESTO DE VOZ NEURONAL PRE-GENERADA (NO EDITAR A MANO)
// Regenerar con: python scripts/generate-voices.py
// =============================================================================

const STUDIO_VOICES = [
  {
    "id": "studio:ximena",
    "folder": "ximena",
    "label": "✨ Roby Cálida · Ximena (Natural)"
  },
  {
    "id": "studio:alvaro",
    "folder": "alvaro",
    "label": "✨ Prof. Roby · Álvaro (Natural)"
  }
];

const VOICE_EXACT_CLIPS = {
  "¡Hola! Descansa tus dedos índices en los bultitos de la F y la J. ¡Vamos allá!": "stage_1-1",
  "¡Turno de los dedos corazón! Pulsa D con la izquierda y K con la derecha.": "stage_1-2",
  "¡Ahora los dedos anulares! Dales fuerza con cariño sobre la S y la L.": "stage_1-3",
  "¡Reto del Mundo 1! Añadimos A y Ñ para escribir tus primeras palabras de verdad.": "stage_1-4",
  "¡Tus índices viajan al centro! Pulsa G con el izquierdo y H con el derecho.": "stage_2-1",
  "¡Llegan la E y la I! Sube el dedo corazón un pasito corto y vuelve abajo.": "stage_2-2",
  "¡Ya tenemos las cinco vocales! Estira suave la derecha para encontrar O y U.": "stage_2-3",
  "¡Desafío final del Mundo 2! Escribe parejas de palabras con las 5 vocales.": "stage_2-4",
  "¡Despegamos hacia la fila de arriba! Tu índice izquierdo alcanza la R y la T.": "stage_3-1",
  "¡Turno de la P con el meñique lila y de la Y con el índice celeste!": "stage_3-2",
  "¡Completamos la fila superior con la Q y la W! Qué palabras tan divertidas.": "stage_3-3",
  "¡Reto del Mundo 3! Ya puedes escribir frases reales con las dos filas superiores.": "stage_3-4",
  "¡Exploramos el piso de abajo! Baja tu índice derecho para pulsar la N y la M.": "stage_4-1",
  "¡Ahora bajamos con la izquierda! Corazón amarillo en C e índice verde en V.": "stage_4-2",
  "¡Llega la B de barco y ballena! El índice izquierdo la alcanza fácil en el centro.": "stage_4-3",
  "¡Reto del Mundo 4! Escribe frases enteras con N, M, C, V y B sin perder el ritmo.": "stage_4-4",
  "¡Con la Z y la X ya dominas todo el abecedario español! ¡Eres increíble!": "stage_5-1",
  "¡Aprendamos las pausas! Coma con el corazón derecho y punto con el anular derecho.": "stage_5-2",
  "¡Ahora escribimos con ritmo! Practica las 27 letras sin mirar el teclado.": "stage_5-3",
  "¡Reto del Mundo 5! Completa estas minihistorias usando todo el abecedario.": "stage_5-4",
  "¡Las letras crecen! Pulsa Mayús derecha con el meñique lila y luego la letra izquierda.": "stage_6-1",
  "¡Ahora al revés! Pulsa Mayús izquierda con el meñique rosa para letras de la derecha.": "stage_6-2",
  "¡Momento de magia! Pulsa primero la tilde junto a la Ñ y después la vocal.": "stage_6-3",
  "¡Reto del Mundo 6! Escribe cuentos preciosos con sus mayúsculas y tildes perfectas.": "stage_6-4",
  "¡Subimos hasta la cima del teclado! Mano izquierda para los números del 1 al 5.": "stage_7-1",
  "¡Ahora la mano derecha alcanza los números del 6 al 0! Ya sabes contar tecleando.": "stage_7-2",
  "¡Qué emoción! Vamos a preguntar con ¿? y celebrar con ¡! como en los cuentos.": "stage_7-3",
  "¡Reto del Mundo 7! Demuestra tu agilidad con chistes y trabalenguas divertidos.": "stage_7-4",
  "¡Bienvenido al Mundo 8! Encendemos los cohetes para practicar frases largas fluidas.": "stage_8-1",
  "¡Llega la gran tecla Intro! Cuando veas el símbolo , pulsa Intro con tu meñique lila.": "stage_8-2",
  "¡Ya casi eres Gran Maestro! Separa cada párrafo pulsando Intro dos veces.": "stage_8-3",
  "¡El reto definitivo de los campeones! Roby y el Dragón Robot te coronarán Gran Maestro.": "stage_8-4",
  "Postura de superhéroe: Espalda recta como un árbol y pies apoyados en el suelo.": "tip_0",
  "Las marcas secretas: Las teclas F y J tienen dos marquitas para encontrarlas sin mirar.": "tip_1",
  "Manitas de gatito: Curva tus dedos suavemente, como si acariciaras un gatito dormido.": "tip_2",
  "La pantalla mágica: Mira la pantalla en vez de las teclas y confía en tus deditos.": "tip_3",
  "Los pulgares amigos: Usa siempre cualquiera de tus dos pulgares para la barra de espacio.": "tip_4",
  "El ritmo cantarín: Más vale escribir a un ritmo constante que correr y tropezar.": "tip_5",
  "El meñique ágil: El dedito meñique es pequeño pero fuerte: úsalo para Intro y Mayús.": "tip_6",
  "Respira y relájate: Si una letra te cuesta, suelta los hombros y busca la luz del teclado.": "tip_7",
  "Paciencia de campeón: Aprender a teclear es como andar en bici: al principio cuesta, ¡luego vuelas!": "tip_8",
  "Cuida tus ojos: Parpadea a menudo y mira a lo lejos de vez en cuando para descansar.": "tip_9",
  "La fila guía: Deja tus dedos descansando en la fila central: A-S-D-F y J-K-L-Ñ.": "tip_10",
  "¡Jejeje, me haces cosquillas en los circuitos!": "click_0",
  "¡Hola! ¿Sabías que tecleas súper bien?": "click_1",
  "¡Bip bop! Mis sensores dicen que hoy conseguirás 3 estrellas.": "click_2",
  "¡Choca esos cinco conmigo!": "click_3",
  "¡Recuerda: manos curvadas como si sostuvieras una manzana!": "click_4",
  "¡Roby es tu fan número uno! ¡Sigue así!": "click_5",
  "¡Bip bop! ¡Tienes deditos de pianista veloz!": "click_6",
  "¡Si te cansas, sacude las manitas como mariposas al viento!": "click_7",
  "¡Aquí estoy para acompañarte en toda tu aventura!": "click_8",
  "¡Tú concéntrate en la tecla luminosa y verás qué magia!": "click_9",
  "¡Increíble! ¡Roby ha conseguido el Cinturón Amarillo! ¡Roby ha conseguido el Cinturón Amarillo!": "belt_amarillo",
  "¡Sensacional! ¡Tus dedos se mueven veloces como un ninja! ¡Roby ha conseguido el Cinturón Verde!": "belt_verde",
  "¡Perfección legendaria! ¡Eres el Gran Maestro del Teclado! ¡Roby ha conseguido el Cinturón Negro y Corona!": "belt_negro",
  "¡Mundo 2 con candado! Supera la fase final del Mundo 1 para abrir este mundo.": "locked_w2",
  "¡Mundo 3 con candado! Supera la fase final del Mundo 2 para abrir este mundo.": "locked_w3",
  "¡Mundo 4 con candado! Supera la fase final del Mundo 3 para abrir este mundo.": "locked_w4",
  "¡Mundo 5 con candado! Supera la fase final del Mundo 4 para abrir este mundo.": "locked_w5",
  "¡Mundo 6 con candado! Supera la fase final del Mundo 5 para abrir este mundo.": "locked_w6",
  "¡Mundo 7 con candado! Supera la fase final del Mundo 6 para abrir este mundo.": "locked_w7",
  "¡Mundo 8 con candado! Supera la fase final del Mundo 7 para abrir este mundo.": "locked_w8",
  "¡Hola! Soy Roby. ¿Te gusta cómo suena mi voz para aprender a escribir?": "test_voice",
  "¡Voz de Roby activada!": "voice_on",
  "¡Progreso reiniciado! ¡Vamos a divertirnos y aprender desde el principio!": "reset_progress",
  "¡Aquí tienes el mapa de aventuras! Elige un mundo para explorar.": "open_map",
  "¡Perfección absoluta! ¡Tus deditos parecen mágicos!": "win_perfect",
  "¡Sensacional! ¡Has superado el desafío con una gran precisión!": "win_great",
  "¡Fantástico! ¡Has dominado tus teclas difíciles como un auténtico maestro!": "practice_done_clean",
  "¡Buen repaso! Cada palabra te sale más fluida.": "practice_done_more",
  "¡Muy buen intento! Practiquemos de nuevo juntos, ¡tú puedes!": "try_again",
  "¡Candado cerrado! Supera primero la fase anterior para abrir este camino.": "locked_generic"
};

const VOICE_PREFIX_CLIPS = [
  [
    "¡Increíble! ¡Roby ha conseguido el Cinturón Amarillo!",
    "belt_amarillo"
  ],
  [
    "¡Sensacional! ¡Tus dedos se mueven veloces como un ninja!",
    "belt_verde"
  ],
  [
    "¡Perfección legendaria! ¡Eres el Gran Maestro del Teclado!",
    "belt_negro"
  ],
  [
    "¡Mundo 2 con candado!",
    "locked_w2"
  ],
  [
    "¡Mundo 3 con candado!",
    "locked_w3"
  ],
  [
    "¡Mundo 4 con candado!",
    "locked_w4"
  ],
  [
    "¡Mundo 5 con candado!",
    "locked_w5"
  ],
  [
    "¡Mundo 6 con candado!",
    "locked_w6"
  ],
  [
    "¡Mundo 7 con candado!",
    "locked_w7"
  ],
  [
    "¡Mundo 8 con candado!",
    "locked_w8"
  ],
  [
    "¡Muy buen intento!",
    "try_again"
  ],
  [
    "¡Buen repaso de",
    "practice_done_more"
  ],
  [
    "con candado!",
    "locked_generic"
  ]
];


// --- speech.js ---
// =============================================================================
// SÍNTESIS Y REPRODUCCIÓN DE VOZ ESPAÑOLA (ESTUDIO NEURAL + FALLBACK NATURAL)
// =============================================================================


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
function getVoiceScore(voice) {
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
function getBestSpanishVoice() {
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
function populateVoiceList(voiceSelect = domRefs.voiceSelect) {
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
function initSpeech(refs = {}) {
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
function setVoiceEnabled(enabled) {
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
function isVoiceEnabled() {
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
function speakText(text) {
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


// --- audio_sfx.js ---
// =============================================================================
// PAQUETES DE SONIDO: CLÁSICO (MP3) + SÍNTESIS WEB AUDIO (PIANO, BURBUJAS, ARCADE)
// =============================================================================

/** Catálogo de paquetes de sonido disponibles en la Mochila de Roby. */
const SOUND_PACKS = {
  classic: {
    id: "classic",
    icon: "🔔",
    name: "Clásico",
    desc: "Sonidos originales suaves del juego."
  },
  piano: {
    id: "piano",
    icon: "🎹",
    name: "Piano Mágico",
    desc: "Notas musicales cálidas al ritmo de tus dedos."
  },
  bubbles: {
    id: "bubbles",
    icon: "💧",
    name: "Burbujas",
    desc: "Pompas suaves y cristalinas en cada pulsación."
  },
  arcade: {
    id: "arcade",
    icon: "🕹️",
    name: "Arcade Retro",
    desc: "Efectos alegres estilo videojuego clásico."
  }
};

const CLASSIC_SOUND_FILES = {
  good: { src: "assets/sounds/good.mp3", volume: 0.45 },
  error: { src: "assets/sounds/error.mp3", volume: 0.3 },
  keyHit: { src: "assets/sounds/key-hit.mp3", volume: 0.2 },
  levelUp: { src: "assets/sounds/level-up.mp3", volume: 0.55 },
  click: { src: "assets/sounds/button-click.mp3", volume: 0.25 }
};

const classicAudioPool = {};
let sfxAudioCtx = null;
let sfxNoteStep = 0;

const PIANO_PENTATONIC_HZ = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5];

function getOrCreateSfxContext() {
  if (typeof window === "undefined") return null;
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return null;
  if (!sfxAudioCtx) {
    sfxAudioCtx = new AudioCtx();
  }
  if (sfxAudioCtx.state === "suspended") {
    sfxAudioCtx.resume().catch(() => {});
  }
  return sfxAudioCtx;
}

function playClassicAudioFile(type) {
  const spec = CLASSIC_SOUND_FILES[type] || CLASSIC_SOUND_FILES.click;
  if (typeof Audio === "undefined") return;
  try {
    if (!classicAudioPool[type]) {
      const audio = new Audio(spec.src);
      audio.volume = spec.volume;
      classicAudioPool[type] = audio;
    }
    const clip = classicAudioPool[type];
    clip.currentTime = 0;
    const promise = clip.play();
    if (promise && typeof promise.catch === "function") {
      promise.catch(() => {});
    }
  } catch {
    // Ignorar bloqueos de reproducción automática
  }
}

function scheduleSynthTone(ctx, {
  startOffset = 0,
  freq = 523.25,
  endFreq = null,
  duration = 0.1,
  gain = 0.08,
  wave = "sine"
}) {
  const now = ctx.currentTime + startOffset;
  const osc = ctx.createOscillator();
  const amp = ctx.createGain();

  osc.type = wave;
  osc.frequency.setValueAtTime(freq, now);
  if (endFreq && endFreq !== freq) {
    osc.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), now + duration);
  }

  amp.gain.setValueAtTime(0.0001, now);
  amp.gain.linearRampToValueAtTime(gain, now + 0.01);
  amp.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  osc.connect(amp);
  amp.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + duration + 0.02);
}

function playPianoSfx(ctx, type) {
  if (type === "keyHit") {
    const freq = PIANO_PENTATONIC_HZ[sfxNoteStep % PIANO_PENTATONIC_HZ.length];
    sfxNoteStep++;
    scheduleSynthTone(ctx, { freq, duration: 0.11, gain: 0.08, wave: "triangle" });
    scheduleSynthTone(ctx, { freq: freq * 2, duration: 0.07, gain: 0.02, wave: "sine" });
    return;
  }
  if (type === "click") {
    scheduleSynthTone(ctx, { freq: 587.33, duration: 0.07, gain: 0.07, wave: "triangle" });
    return;
  }
  if (type === "good") {
    [523.25, 659.25, 783.99].forEach((freq, idx) => {
      scheduleSynthTone(ctx, { startOffset: idx * 0.065, freq, duration: 0.2, gain: 0.09, wave: "triangle" });
    });
    return;
  }
  if (type === "error") {
    scheduleSynthTone(ctx, { freq: 293.66, endFreq: 246.94, duration: 0.16, gain: 0.07, wave: "sine" });
    return;
  }
  if (type === "levelUp") {
    [523.25, 659.25, 783.99, 1046.5].forEach((freq, idx) => {
      scheduleSynthTone(ctx, {
        startOffset: idx * 0.085,
        freq,
        duration: idx === 3 ? 0.34 : 0.18,
        gain: 0.1,
        wave: "triangle"
      });
    });
  }
}

function playBubblesSfx(ctx, type) {
  if (type === "keyHit") {
    const base = 420 + (sfxNoteStep % 5) * 45;
    sfxNoteStep++;
    scheduleSynthTone(ctx, { freq: base, endFreq: base * 1.75, duration: 0.075, gain: 0.085, wave: "sine" });
    return;
  }
  if (type === "click") {
    scheduleSynthTone(ctx, { freq: 480, endFreq: 820, duration: 0.065, gain: 0.075, wave: "sine" });
    return;
  }
  if (type === "good") {
    [480, 600, 740].forEach((base, idx) => {
      scheduleSynthTone(ctx, {
        startOffset: idx * 0.06,
        freq: base,
        endFreq: base * 1.8,
        duration: 0.11,
        gain: 0.09,
        wave: "sine"
      });
    });
    return;
  }
  if (type === "error") {
    scheduleSynthTone(ctx, { freq: 340, endFreq: 190, duration: 0.15, gain: 0.075, wave: "sine" });
    return;
  }
  if (type === "levelUp") {
    [440, 560, 680, 880].forEach((base, idx) => {
      scheduleSynthTone(ctx, {
        startOffset: idx * 0.075,
        freq: base,
        endFreq: base * 1.85,
        duration: idx === 3 ? 0.22 : 0.12,
        gain: 0.1,
        wave: "sine"
      });
    });
  }
}

function playArcadeSfx(ctx, type) {
  if (type === "keyHit") {
    const base = 620 + (sfxNoteStep % 4) * 55;
    sfxNoteStep++;
    scheduleSynthTone(ctx, { freq: base, endFreq: base * 1.25, duration: 0.05, gain: 0.055, wave: "square" });
    return;
  }
  if (type === "click") {
    scheduleSynthTone(ctx, { freq: 987.77, duration: 0.045, gain: 0.05, wave: "square" });
    return;
  }
  if (type === "good") {
    scheduleSynthTone(ctx, { startOffset: 0, freq: 987.77, duration: 0.065, gain: 0.065, wave: "square" });
    scheduleSynthTone(ctx, { startOffset: 0.065, freq: 1318.51, duration: 0.16, gain: 0.065, wave: "square" });
    return;
  }
  if (type === "error") {
    scheduleSynthTone(ctx, { startOffset: 0, freq: 330, duration: 0.08, gain: 0.07, wave: "triangle" });
    scheduleSynthTone(ctx, { startOffset: 0.075, freq: 220, duration: 0.13, gain: 0.07, wave: "triangle" });
    return;
  }
  if (type === "levelUp") {
    [523.25, 659.25, 783.99, 1046.5].forEach((freq, idx) => {
      scheduleSynthTone(ctx, {
        startOffset: idx * 0.08,
        freq,
        duration: idx === 3 ? 0.28 : 0.1,
        gain: 0.07,
        wave: "square"
      });
    });
  }
}

/**
 * Reproduce un efecto de sonido según el paquete equipado.
 * @param {"keyHit" | "good" | "error" | "levelUp" | "click"} type
 * @param {boolean} enabled
 * @param {"classic" | "piano" | "bubbles" | "arcade"} packId
 */
function playSfx(type, enabled = true, packId = "classic") {
  if (!enabled) return;
  const resolvedPack = SOUND_PACKS[packId] ? packId : "classic";

  if (resolvedPack === "classic") {
    playClassicAudioFile(type);
    return;
  }

  const ctx = getOrCreateSfxContext();
  if (!ctx) {
    playClassicAudioFile(type);
    return;
  }

  try {
    if (resolvedPack === "piano") playPianoSfx(ctx, type);
    else if (resolvedPack === "bubbles") playBubblesSfx(ctx, type);
    else if (resolvedPack === "arcade") playArcadeSfx(ctx, type);
  } catch {
    playClassicAudioFile(type);
  }
}


// --- mascot.js ---
// =============================================================================
// ROBY LA MASCOTA: SPRITES WEBP, ESTADOS, FRASES MOTIVACIONALES Y CONSEJOS
// =============================================================================



const MASCOT_SPRITES = {
  happy: "assets/robot_happy.webp",
  reading: "assets/robot_reading.webp",
  thinking: "assets/robot_thinking.webp",
  error: "assets/robot_error.webp",
  victory: "assets/robot_victory.webp",
  sleeping: "assets/robot_sleeping.webp"
};

const ROBY_PHRASES = {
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

const ROBY_TIPS = [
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
function initMascot(elements = {}) {
  els = { ...els, ...elements };
}

/** Devuelve una frase aleatoria de una lista de frases de Roby. */
function pickRandomPhrase(list) {
  if (!list || list.length === 0) return "";
  return list[Math.floor(Math.random() * list.length)];
}

/** Devuelve el estado de ánimo actual de Roby. */
function getMascotMood() {
  return mascotMood;
}

/** Devuelve el último mensaje hablado/mostrado por Roby. */
function getCurrentSpeechMessage() {
  return currentSpeechMessage;
}

/** Actualiza avatar, placa de humor, bocadillo y opcionalmente reproduce voz. */
function setMascotMood(mood, speechMessage, shouldSpeak = false, animateBubble = true) {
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
function cycleRobyTip(shouldSpeak = false) {
  currentTipIndex = (currentTipIndex + 1) % ROBY_TIPS.length;
  const tip = ROBY_TIPS[currentTipIndex];
  if (els.mascotLessonTip) {
    els.mascotLessonTip.textContent = tip.replace(/^💡\s*/, "");
  }
  setMascotMood("thinking", tip, shouldSpeak);
}

/** Reacciona al clic sobre el avatar de Roby con animación y frase simpática. */
function handleMascotClick() {
  if (els.mascotAvatar) {
    els.mascotAvatar.classList.remove("mascot-clicked");
    void els.mascotAvatar.offsetWidth;
    els.mascotAvatar.classList.add("mascot-clicked");
  }
  setMascotMood("happy", pickRandomPhrase(ROBY_PHRASES.clicks), true);
}

/** Limpia el temporizador de inactividad de Roby. */
function clearIdleTimer() {
  if (idleTimer) {
    clearTimeout(idleTimer);
    idleTimer = null;
  }
}

/** Reinicia el temporizador que duerme a Roby tras 45 segundos de pausa sin interrumpir con voz. */
function resetIdleTimer(canTriggerSleep) {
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
function updateLessonInfo(difficultyKey, speakLesson = false, customSpeech = null) {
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


// --- keyboard.js ---
// =============================================================================
// TECLADO ISO-ES, CLICS VIRTUALES Y GUÍA DE MANITAS SVG
// =============================================================================


/** Metadatos visuales y de color para cada dedo de las manos SVG. */
const FINGER_MAP = {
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
function initKeyboard(refs = {}) {
  uiRefs = { ...uiRefs, ...refs };
}

function getCharWithoutAccent(char) {
  return ACCENT_STRIP_MAP[char] || char;
}

function getAccentedChar(baseChar) {
  return ACUTE_MAP[baseChar] || baseChar;
}

function getDiaeresisChar(baseChar) {
  return DIAERESIS_MAP[baseChar] || baseChar;
}

function getGraveChar(baseChar) {
  return GRAVE_MAP[baseChar] || baseChar;
}

function getShiftNumberChar(numberKey) {
  return SHIFT_NUMBER_MAP[numberKey] || numberKey;
}

function hasAccent(char) {
  return /[áéíóúÁÉÍÓÚüÜïÏ]/.test(char);
}

function hasDiaeresis(char) {
  return /[üÜïÏ]/.test(char);
}

function hasGraveAccent(char) {
  return /[àèòÀÈÒ]/.test(char);
}

function requiresShift(char) {
  return /[!"·$%&/()=;:?_¿ª>*^]/.test(char);
}

/** Devuelve el identificador de dedo ("lp".."rp", "thumb") asociado a una tecla o símbolo. */
function getFingerForKey(keyToken) {
  if (!keyToken || keyToken === " ") return "thumb";
  if (keyToken === "Enter" || keyToken === "\n" || keyToken === "´" || keyToken === "`") return "rp";
  if (keyToken === "Shift") return "lp";
  const baseChar = getKeyBaseChar(keyToken);
  const el = document.querySelector(`.key[data-key="${baseChar}"]`);
  return el?.dataset.finger || "li";
}

function requiresAltGr(char) {
  return /[@#~€|\\{}[\]]/.test(char);
}

/** Resuelve el selector data-key físico correspondiente a cualquier carácter ISO-ES. */
function getKeyBaseChar(char) {
  if (CHAR_TO_BASE_KEY[char]) return CHAR_TO_BASE_KEY[char];
  if (/^[áéíóúÁÉÍÓÚüÜïÏàèòÀÈÒ]$/.test(char)) return getCharWithoutAccent(char).toLowerCase();
  if (/^[0-9]$/.test(char)) return char;
  if (/^[a-zñç]$/i.test(char)) return char.toLowerCase();
  return char;
}

/** Alterna la visibilidad de teclas según el modo infantil/completo y lo que exige el nivel o texto. */
function updateKeyboardVisibility(difficultyKey, keyboardType, customText = "") {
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
function updateFingerGuide(nextChar, pendingAccent = null) {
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
function clearKeyboardHighlight() {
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
function highlightTargetKey(nextChar, pendingAccent = null) {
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
function flashKey(keyChar, className, onRestoreTarget) {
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
function initVirtualKeyboardClicks({ onInput, onModifierClick }) {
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


// --- rewards.js ---
// =============================================================================
// CATÁLOGO DE MEDALLAS, ACCESORIOS, TEMAS DE TECLADO, SONIDOS, NAVE Y ARCADE
// =============================================================================


/** 8 medallas de Mundo desbloqueadas al superar cada fase jefe (.4). */
const WORLD_MEDALS = WORLDS.map((w) => ({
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
const ROBY_REWARDS = [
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
const KEYBOARD_THEMES = [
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
const SOUND_PACK_REWARDS = [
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
const ARCADE_BADGES = [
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
function computeUnlockedRewards(progress = {}, totalStars = 0) {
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
function getShipPartsProgress(progress = {}) {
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
function getWorldCompletionShowcase(worldId) {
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
function applyEquippedVisualsToRoby({ avatarWrappers = [], equipped = {} }) {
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
function applyKeyboardTheme(themeId = "classic") {
  const resolvedTheme = KEYBOARD_THEMES.some((t) => t.id === themeId) ? themeId : "classic";
  if (typeof document === "undefined") return resolvedTheme;
  const target = document.getElementById("keyboard") || document.body;
  if (target) {
    target.setAttribute("data-keyboard-theme", resolvedTheme);
  }
  return resolvedTheme;
}


// --- progress.js ---
// =============================================================================
// PROGRESO V3 MULTI-PERFIL EN LOCALSTORAGE, ANALÍTICA, CINTURONES Y MAPA (8x4)
// =============================================================================




const PROGRESS_STORAGE_KEY = "mecano_kids_progress";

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
function getTotalStars(stageStars) {
  if (!stageStars) return 0;
  return Object.values(stageStars).reduce((acc, val) => acc + (Number(val) || 0), 0);
}

/** Recalcula el cinturón de Roby según fase desbloqueada y estrellas sobre 96. */
function calculateBelt(stageStars, unlockedStageIndex = 0) {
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
function saveProgress(progress) {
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
function getProgress() {
  const store = loadV3Store();
  return store.profiles[store.activeProfileId] || store.profiles[store.profileOrder[0]];
}

/** Devuelve el perfil activo completo (alias explícito v3). */
function getActiveProfile() {
  return getProgress();
}

/** Devuelve un resumen de los hasta 3 perfiles locales y el perfil activo. */
function getProfilesSummary() {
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
function createProfile(name, avatar = "🦊", playerName = "Explorador") {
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
function switchProfile(profileId) {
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
function updateProfileDetails(profileId, { name, avatar, playerName } = {}) {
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
function deleteProfile(profileId) {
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
function getPlayerName() {
  return getProgress().playerName || "Explorador";
}

/** Guarda el nombre narrativo ({NOMBRE}) del perfil activo. */
function setPlayerName(name) {
  const updated = updateProfileDetails(null, { playerName: name });
  return updated?.playerName || "Explorador";
}

/** Reinicia el progreso del perfil activo al estado inicial (conservando perfil y textos propios). */
function resetStoredProgress() {
  const store = loadV3Store();
  const active = store.profiles[store.activeProfileId] || createEmptyProfile("p1");
  const reset = createEmptyProfile(active.id, active.name, active.avatar, active.playerName);
  reset.customTexts = Array.isArray(active.customTexts) ? active.customTexts : [];
  store.profiles[active.id] = reset;
  persistV3Store(store);
}

/** Actualiza el rango/cinturón visible de Roby en inicio y juego. */
function updateRobyBeltUI({ mascotBeltTag, startRobyRank }) {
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
function formatKeyPillLabel(keyToken) {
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
function renderLevelsMap({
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
function populateLevelSelects(selectElements, currentStageId) {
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
function updateLevelSelectLabels(selectElements) {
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
function saveLevelCompletion(stageId, newStars) {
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
function recordProblemKeyError(char) {
  if (typeof char !== "string" || char.length < 1 || char.length > 2) return {};
  const key = char.toLowerCase();
  const progress = getProgress();
  progress.problemKeys[key] = Math.min(99, (progress.problemKeys[key] || 0) + 1);
  saveProgress(progress);
  return progress.problemKeys;
}

/** Reduce o limpia una tecla problemática tras acertarla en Repaso Mágico. */
function decrementProblemKey(char, amount = 1) {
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
function getPendingProblemKeys(limit = 5) {
  const progress = getProgress();
  return Object.entries(progress.problemKeys || {})
    .filter(([, count]) => count > 0)
    .sort((a, b) => b[1] - a[1])
    .slice(0, Math.max(1, limit))
    .map(([char, count]) => ({ char, count }));
}

/** Registra la latencia y acierto/fallo por tecla en el perfil activo (80..4000 ms). */
function recordKeystrokeTiming(char, isHit, elapsedMs) {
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
function recordSessionSummary({ date, stageId, ppm, accuracy, errors } = {}) {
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
function getKeyStats() {
  const progress = getProgress();
  const copy = {};
  Object.entries(progress.keyStats || {}).forEach(([k, v]) => {
    copy[k] = { ...v };
  });
  return copy;
}

/** Devuelve el historial de hasta 15 sesiones del perfil activo. */
function getSessionHistory() {
  const progress = getProgress();
  return (progress.sessionHistory || []).map((s) => ({ ...s }));
}

/** Devuelve las teclas más flojas ordenadas por tasa de fallo, pendientes y velocidad. */
function getWeakestKeys(limit = 4) {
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
function getCustomTexts() {
  const progress = getProgress();
  return (progress.customTexts || []).map((pack) => ({
    ...pack,
    items: [...(pack.items || [])]
  }));
}

/** Persiste la lista de textos personalizados del perfil activo. */
function saveCustomTexts(list) {
  const progress = getProgress();
  progress.customTexts = normalizeCustomTextsList(Array.isArray(list) ? list : []);
  saveProgress(progress);
  return getCustomTexts();
}

/** Registra una puntuación en Arcade, actualiza récords y desbloquea insignias exclusivas. */
function recordArcadeScore(gameId, score) {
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
function syncProgressRewards() {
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
function setEquippedReward(slot, rewardId) {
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


// --- custom_texts.js ---
// =============================================================================
// MIS TEXTOS: DICTADOS PERSONALIZADOS, IMPORT/EXPORT JSON Y PACKS DE EJEMPLO
// =============================================================================


/** Divide un texto bruto en frases/líneas ("lines") o párrafos con saltos ("paragraphs"). */
function splitCustomText(rawText, splitMode = "lines") {
  if (typeof rawText !== "string") return [];
  const normalized = rawText.replace(/\r\n?/g, "\n").trim();
  if (!normalized) return [];

  if (splitMode === "paragraphs") {
    return normalized
      .split(/\n\s*\n+/)
      .map((para) =>
        para
          .split("\n")
          .map((line) => line.trim())
          .filter(Boolean)
          .join("\n")
      )
      .filter(Boolean);
  }

  const results = [];
  normalized.split(/\n+/).forEach((rawLine) => {
    const line = rawLine.trim();
    if (!line) return;
    const sentences = line
      .split(/(?<=[.!?])\s+(?=[A-ZÁÉÍÓÚÜÑÀÈÒÇ¿¡a-záéíóúüñàèòç0-9])/)
      .map((s) => s.trim())
      .filter(Boolean);
    sentences.forEach((s) => results.push(s));
  });
  return results;
}

const SAMPLE_ANIMALES_TEXT = [
  "El delfín azul salta alegre sobre las olas del mar.",
  "La pequeña ardilla guarda avellanas en su tronco hueco.",
  "El búho sabio vigila el bosque tranquilo bajo la luna.",
  "Un camaleón curioso cambia de color entre las hojas verdes.",
  "La tortuga marina viaja miles de kilómetros con calma.",
  "El colibrí mueve sus alas tan rápido como un rayo."
].join("\n");

const SAMPLE_CATALAN_ENGLISH_TEXT = [
  "Bon dia! Avui anem junts a la plaça del poble.",
  "La goril·la tranquil·la menja fruita dolça al matí.",
  "Aquest col·legi té una biblioteca preciosa i això em fa feliç.",
  "Demà prendrem un cafè amb llet i veurem una pel·lícula.",
  "Però ara estudiem català, anglès i música amb alegria.",
  "Hello my friend, the happy robot plays with a yellow star.",
  "Good morning school! Look at the green apple and blue sky."
].join("\n");

/** 2 packs iniciales editables y duplicables para estrenar Mis Textos. */
const DEFAULT_CUSTOM_PACKS = [
  {
    id: "sample-animales",
    title: "Dictado de animales",
    icon: "🐾",
    splitMode: "lines",
    rawText: SAMPLE_ANIMALES_TEXT,
    items: splitCustomText(SAMPLE_ANIMALES_TEXT, "lines"),
    isSample: true
  },
  {
    id: "sample-catalan-ingles",
    title: "Vocabulario catalán e inglés",
    icon: "🌍",
    splitMode: "lines",
    rawText: SAMPLE_CATALAN_ENGLISH_TEXT,
    items: splitCustomText(SAMPLE_CATALAN_ENGLISH_TEXT, "lines"),
    isSample: true
  }
];

function generateCustomPackId() {
  return `pack-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
}

function sanitizePackTitle(title, fallback = "Mi texto") {
  if (typeof title !== "string") return fallback;
  const cleaned = title.replace(/[<>]/g, "").replace(/\s+/g, " ").trim().slice(0, 48);
  return cleaned || fallback;
}

function sanitizePackIcon(icon, fallback = "📝") {
  if (typeof icon !== "string") return fallback;
  const cleaned = icon.replace(/[<>]/g, "").trim().slice(0, 6);
  return cleaned || fallback;
}

function buildPackObject(packInput, fallbackId = null) {
  const splitMode = packInput?.splitMode === "paragraphs" ? "paragraphs" : "lines";
  const rawText = typeof packInput?.rawText === "string"
    ? packInput.rawText.replace(/\r\n?/g, "\n")
    : Array.isArray(packInput?.items)
      ? packInput.items.join(splitMode === "paragraphs" ? "\n\n" : "\n")
      : "";
  const items = splitCustomText(rawText, splitMode);

  return {
    id: typeof packInput?.id === "string" && packInput.id.trim()
      ? packInput.id.trim()
      : (fallbackId || generateCustomPackId()),
    title: sanitizePackTitle(packInput?.title, "Nuevo dictado"),
    icon: sanitizePackIcon(packInput?.icon, "📝"),
    splitMode,
    rawText,
    items,
    isSample: Boolean(packInput?.isSample),
    updatedAt: Date.now()
  };
}

/** Garantiza que el perfil activo tenga sembrados los 2 packs de ejemplo si está vacío. */
function ensureSeededCustomPacks() {
  const existing = getCustomTexts();
  if (existing.length > 0) {
    return existing.map((p) => ({
      ...p,
      items: Array.isArray(p.items) && p.items.length > 0
        ? p.items
        : splitCustomText(p.rawText || "", p.splitMode)
    }));
  }
  const seeded = DEFAULT_CUSTOM_PACKS.map((p) => buildPackObject(p, p.id));
  return saveCustomTexts(seeded);
}

/** Crea o actualiza un pack personalizado en el perfil activo. */
function upsertCustomPack(packInput) {
  const current = getCustomTexts();
  const nextPack = buildPackObject(packInput);
  if (nextPack.items.length === 0) {
    return { ok: false, error: "Escribe al menos una palabra o frase.", pack: null, packs: current };
  }

  const idx = current.findIndex((p) => p.id === nextPack.id);
  const updatedList = [...current];
  if (idx >= 0) {
    updatedList[idx] = { ...nextPack, isSample: Boolean(current[idx].isSample && packInput?.isSample) };
  } else {
    updatedList.unshift(nextPack);
  }
  const saved = saveCustomTexts(updatedList);
  return { ok: true, pack: nextPack, packs: saved };
}

/** Duplica un pack existente para que el alumno o docente pueda adaptarlo libremente. */
function duplicateCustomPack(id) {
  const current = getCustomTexts();
  const source = current.find((p) => p.id === id);
  if (!source) return { ok: false, pack: null, packs: current };

  const copy = buildPackObject({
    ...source,
    id: generateCustomPackId(),
    title: `${source.title} (copia)`,
    isSample: false
  });
  const saved = saveCustomTexts([copy, ...current]);
  return { ok: true, pack: copy, packs: saved };
}

/** Elimina un pack por su ID del perfil activo y devuelve la lista resultante. */
function deleteCustomPack(id) {
  const current = getCustomTexts();
  const filtered = current.filter((p) => p.id !== id);
  return saveCustomTexts(filtered);
}

/** Exporta un pack a JSON legible para compartir entre dispositivos o aulas. */
function exportPackToJson(pack) {
  const clean = buildPackObject(pack);
  return JSON.stringify(
    {
      format: "mecano-kids-pack",
      version: 1,
      title: clean.title,
      icon: clean.icon,
      splitMode: clean.splitMode,
      rawText: clean.rawText
    },
    null,
    2
  );
}

/** Valida e importa un JSON de pack personalizado devolviendo { ok, pack, error }. */
function parseImportedPackJson(jsonStr) {
  if (typeof jsonStr !== "string" || !jsonStr.trim()) {
    return { ok: false, pack: null, error: "El archivo JSON está vacío." };
  }
  try {
    const parsed = JSON.parse(jsonStr);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return { ok: false, pack: null, error: "Formato JSON inválido para un pack de texto." };
    }
    const candidate = buildPackObject({
      ...parsed,
      id: generateCustomPackId(),
      isSample: false
    });
    if (candidate.items.length === 0) {
      return { ok: false, pack: null, error: "El pack importado no contiene ningún texto válido." };
    }
    return { ok: true, pack: candidate, error: null };
  } catch {
    return { ok: false, pack: null, error: "No se pudo leer el archivo JSON. Revisa su sintaxis." };
  }
}


// --- analytics.js ---
// =============================================================================
// RADIOGRAFÍA DE PROGRESO (SPRINT 3): HEATMAP ISO-ES, DEDOS Y GRÁFICA SVG
// =============================================================================


const ANALYTICS_HEATMAP_ROWS = [
  ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0"],
  ["q", "w", "e", "r", "t", "y", "u", "i", "o", "p"],
  ["a", "s", "d", "f", "g", "h", "j", "k", "l", "ñ", "ç"],
  ["z", "x", "c", "v", "b", "n", "m", ",", ".", "-"],
  [" "]
];

const ANALYTICS_FINGERS = [
  { id: "lp", label: "Meñique Izq.", emoji: "🌸", dotClass: "dot-lp" },
  { id: "lr", label: "Anular Izq.", emoji: "🟠", dotClass: "dot-lr" },
  { id: "lm", label: "Corazón Izq.", emoji: "🟡", dotClass: "dot-lm" },
  { id: "li", label: "Índice Izq.", emoji: "🟢", dotClass: "dot-li" },
  { id: "ri", label: "Índice Der.", emoji: "💎", dotClass: "dot-ri" },
  { id: "rm", label: "Corazón Der.", emoji: "🟡", dotClass: "dot-rm" },
  { id: "rr", label: "Anular Der.", emoji: "🟠", dotClass: "dot-rr" },
  { id: "rp", label: "Meñique Der.", emoji: "💜", dotClass: "dot-rp" }
];

const ANALYTICS_KEY_FINGER_FALLBACK = {
  "1": "lp", "2": "lr", "3": "lm", "4": "li", "5": "li",
  "6": "ri", "7": "ri", "8": "rm", "9": "rr", "0": "rp",
  q: "lp", w: "lr", e: "lm", r: "li", t: "li",
  y: "ri", u: "ri", i: "rm", o: "rr", p: "rp",
  a: "lp", s: "lr", d: "lm", f: "li", g: "li",
  h: "ri", j: "ri", k: "rm", l: "rr", "ñ": "rp", "ç": "rp",
  z: "lp", x: "lr", c: "lm", v: "li", b: "li",
  n: "ri", m: "ri", ",": "rm", ".": "rr", "-": "rp",
  " ": "thumb"
};

function analyticsEscapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function analyticsEnsureFallbackStyles() {
  if (typeof document === "undefined" || document.getElementById("analytics-fallback-styles")) return;
  const style = document.createElement("style");
  style.id = "analytics-fallback-styles";
  style.textContent = `
    :where(.analytics-heatmap-legend) { display: flex; flex-wrap: wrap; gap: 10px; font-size: 0.78rem; margin-bottom: 8px; color: #475569; }
    :where(.analytics-legend-item) { display: inline-flex; align-items: center; gap: 5px; font-weight: 700; }
    :where(.analytics-legend-dot) { width: 10px; height: 10px; border-radius: 3px; display: inline-block; }
    :where(.analytics-legend-dot.is-good) { background: #22c55e; }
    :where(.analytics-legend-dot.is-mid) { background: #f59e0b; }
    :where(.analytics-legend-dot.is-weak) { background: #fb7185; }
    :where(.analytics-legend-dot.is-none) { background: #cbd5e1; }
    :where(.analytics-heatmap-grid) { display: flex; flex-direction: column; gap: 5px; align-items: center; }
    :where(.analytics-heatmap-row) { display: flex; gap: 5px; justify-content: center; flex-wrap: nowrap; }
    :where(.heatmap-key) {
      min-width: 30px; height: 32px; border-radius: 8px; border: 2px solid #cbd5e1;
      font-weight: 800; font-size: 0.82rem; cursor: pointer; display: inline-flex;
      align-items: center; justify-content: center; padding: 0 6px; transition: transform 0.12s ease;
    }
    :where(.heatmap-key:hover, .heatmap-key:focus-visible) { transform: translateY(-2px); outline: 2px solid #38bdf8; }
    :where(.heatmap-key.is-space) { min-width: 148px; }
    :where(.heatmap-key.is-home) { box-shadow: inset 0 -3px 0 rgba(15, 23, 42, 0.25); }
    :where(.heatmap-key.is-none) { background: #f1f5f9; border-color: #cbd5e1; color: #64748b; }
    :where(.heatmap-key.is-good) { background: #dcfce7; border-color: #22c55e; color: #166534; }
    :where(.heatmap-key.is-mid) { background: #fef3c7; border-color: #f59e0b; color: #92400e; }
    :where(.heatmap-key.is-weak) { background: #ffe4e6; border-color: #f43f5e; color: #9f1239; }
    :where(.analytics-heatmap-tooltip) {
      margin-top: 8px; text-align: center; font-size: 0.85rem; font-weight: 700;
      color: #334155; background: #f8fafc; border-radius: 999px; padding: 5px 12px; border: 1px solid #e2e8f0;
    }
    :where(.analytics-fingers-highlights) { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 8px; }
    :where(.analytics-finger-callout) {
      flex: 1 1 170px; padding: 5px 9px; border-radius: 10px; font-size: 0.78rem; font-weight: 800;
      background: #f8fafc; border: 1px solid #e2e8f0; color: #1e293b;
    }
    :where(.analytics-finger-callout.is-strongest) { background: #f0fdf4; border-color: #86efac; color: #166534; }
    :where(.analytics-finger-callout.is-weakest) { background: #fff1f2; border-color: #fda4af; color: #9f1239; }
    :where(.analytics-fingers-list) { display: flex; flex-direction: column; gap: 5px; }
    :where(.finger-stat-row) { display: flex; align-items: center; gap: 8px; font-size: 0.76rem; font-weight: 700; color: #334155; }
    :where(.finger-stat-label) { flex: 0 0 auto; min-width: 108px; white-space: nowrap; }
    :where(.finger-stat-track) { flex: 1 1 64px; min-width: 54px; height: 10px; border-radius: 999px; background: #e2e8f0; overflow: hidden; }
    :where(.finger-stat-fill) { height: 100%; border-radius: 999px; background: #22c55e; transition: width 0.25s ease; }
    :where(.finger-stat-fill.is-good) { background: #22c55e; }
    :where(.finger-stat-fill.is-mid) { background: #f59e0b; }
    :where(.finger-stat-fill.is-weak) { background: #fb7185; }
    :where(.finger-stat-meta) { flex: 0 0 auto; min-width: 68px; text-align: right; white-space: nowrap; color: #475569; font-weight: 800; }
    :where(.analytics-chart-svg) { width: 100%; height: auto; max-height: 150px; display: block; }
  `;
  document.head.appendChild(style);
}

function analyticsMergeStatEntries(entries) {
  if (!entries || entries.length === 0) {
    return { hits: 0, errors: 0, attempts: 0, totalMs: 0, avgMs: 0, accuracy: 0 };
  }

  let hits = 0;
  let errors = 0;
  let totalMs = 0;

  entries.forEach((entry) => {
    const h = Math.max(0, Number(entry?.hits) || 0);
    const e = Math.max(0, Number(entry?.errors) || 0);
    const a = h + e;
    const ms = Number(entry?.totalMs) > 0
      ? Number(entry.totalMs)
      : (Number(entry?.avgMs) > 0 && a > 0 ? Number(entry.avgMs) * a : 0);
    hits += h;
    errors += e;
    totalMs += ms;
  });

  const attempts = hits + errors;
  let avgMs = 0;
  if (entries.length === 1 && Number(entries[0]?.avgMs) > 0) {
    avgMs = Math.round(Number(entries[0].avgMs));
  } else if (attempts > 0 && totalMs > 0) {
    avgMs = Math.round(totalMs / attempts);
  }
  const accuracy = attempts > 0 ? Math.round((hits / attempts) * 100) : 0;

  return { hits, errors, attempts, totalMs, avgMs, accuracy };
}

function analyticsClassifyState(stat) {
  if (!stat || stat.attempts <= 0) return "is-none";
  if (stat.accuracy < 85 || stat.avgMs > 1200) return "is-weak";
  if (stat.accuracy >= 93 && (stat.avgMs === 0 || stat.avgMs <= 750)) return "is-good";
  return "is-mid";
}

function analyticsResolveFinger(char) {
  if (ANALYTICS_KEY_FINGER_FALLBACK[char]) return ANALYTICS_KEY_FINGER_FALLBACK[char];
  const base = getKeyBaseChar(char);
  if (ANALYTICS_KEY_FINGER_FALLBACK[base]) return ANALYTICS_KEY_FINGER_FALLBACK[base];
  try {
    return getFingerForKey(char);
  } catch {
    return "li";
  }
}

function analyticsBuildBaseKeyMap(keyStats = {}) {
  const buckets = new Map();
  Object.entries(keyStats || {}).forEach(([char, rawStat]) => {
    if (!rawStat || typeof rawStat !== "object") return;
    const base = getKeyBaseChar(char);
    if (!base) return;
    if (!buckets.has(base)) buckets.set(base, []);
    buckets.get(base).push(rawStat);
  });

  const resolved = {};
  buckets.forEach((entries, base) => {
    resolved[base] = analyticsMergeStatEntries(entries);
  });
  return resolved;
}

function analyticsComputeWeakestKeys(keyStats = {}, limit = 4) {
  const baseMap = analyticsBuildBaseKeyMap(keyStats);
  return Object.entries(baseMap)
    .filter(([key, stat]) => key !== " " && key !== "\n" && stat.attempts > 0)
    .sort((a, b) => {
      const scoreA = a[1].accuracy - a[1].avgMs * 0.02;
      const scoreB = b[1].accuracy - b[1].avgMs * 0.02;
      if (scoreA !== scoreB) return scoreA - scoreB;
      return b[1].errors - a[1].errors;
    })
    .slice(0, Math.max(1, limit))
    .map(([key]) => key);
}

function analyticsRenderHeatmap(heatmapEl, baseMap) {
  if (!heatmapEl) return;

  const legendHtml = `
    <div class="analytics-heatmap-legend">
      <span class="analytics-legend-item"><span class="analytics-legend-dot is-good"></span>Dominada (≥93% y ≤750 ms)</span>
      <span class="analytics-legend-item"><span class="analytics-legend-dot is-mid"></span>En progreso</span>
      <span class="analytics-legend-item"><span class="analytics-legend-dot is-weak"></span>A reforzar (&lt;85% o lenta)</span>
      <span class="analytics-legend-item"><span class="analytics-legend-dot is-none"></span>Sin datos</span>
    </div>
  `;

  const rowsHtml = ANALYTICS_HEATMAP_ROWS.map((row) => {
    const keysHtml = row
      .map((baseKey) => {
        const stat = baseMap[baseKey] || { attempts: 0, accuracy: 0, avgMs: 0 };
        const stateClass = analyticsClassifyState(stat);
        const label = baseKey === " " ? "Espacio" : baseKey.toUpperCase();
        const tooltip =
          stat.attempts > 0
            ? `${stat.accuracy}% acierto · ${stat.avgMs} ms · ${stat.attempts} intentos`
            : "Sin datos aún";
        const fullTooltip = `${label}: ${tooltip}`;
        const extraClasses = [
          "heatmap-key",
          stateClass,
          baseKey === " " ? "is-space" : "",
          baseKey === "f" || baseKey === "j" ? "is-home" : ""
        ]
          .filter(Boolean)
          .join(" ");

        return `<button type="button" class="${extraClasses}" data-base-key="${analyticsEscapeHtml(baseKey)}" data-tooltip="${analyticsEscapeHtml(fullTooltip)}" title="${analyticsEscapeHtml(fullTooltip)}" aria-label="${analyticsEscapeHtml(fullTooltip)}">${analyticsEscapeHtml(label)}</button>`;
      })
      .join("");
    return `<div class="analytics-heatmap-row">${keysHtml}</div>`;
  }).join("");

  heatmapEl.innerHTML = `${legendHtml}<div class="analytics-heatmap-grid">${rowsHtml}</div><div class="analytics-heatmap-tooltip analytics-key-detail" id="analytics-key-detail" aria-live="polite">Pasa el ratón o toca una tecla para ver su detalle</div>`;

  const tooltipEl = heatmapEl.querySelector("#analytics-key-detail");
  if (tooltipEl) {
    const updateTip = (e) => {
      const btn = e.target.closest(".heatmap-key");
      if (!btn) return;
      tooltipEl.textContent = btn.dataset.tooltip || "";
    };
    heatmapEl.onpointerdown = updateTip;
    heatmapEl.onmouseover = updateTip;
    heatmapEl.onfocusin = updateTip;
  }
}

function analyticsRenderFingers(fingersEl, keyStats = {}) {
  const buckets = {};
  ANALYTICS_FINGERS.forEach((f) => {
    buckets[f.id] = [];
  });

  Object.entries(keyStats || {}).forEach(([char, rawStat]) => {
    if (!rawStat || typeof rawStat !== "object") return;
    const fingerId = analyticsResolveFinger(char);
    if (buckets[fingerId]) {
      buckets[fingerId].push(rawStat);
    }
  });

  const fingerSummaries = ANALYTICS_FINGERS.map((f) => {
    const merged = analyticsMergeStatEntries(buckets[f.id]);
    const score = merged.attempts > 0 ? merged.accuracy - merged.avgMs * 0.015 : null;
    return { ...f, ...merged, score };
  });

  const active = fingerSummaries.filter((f) => f.attempts > 0);
  const sortedActive = [...active].sort((a, b) => b.score - a.score);
  const strongestFinger = sortedActive[0] || null;
  const weakestFinger = sortedActive.length >= 2 ? sortedActive[sortedActive.length - 1] : null;

  if (!fingersEl) {
    return { strongestFinger, weakestFinger };
  }

  const calloutsHtml = `
    <div class="analytics-fingers-highlights">
      <div class="analytics-finger-callout is-strongest">
        💪 Dedo más fuerte: ${
          strongestFinger
            ? `${strongestFinger.emoji} ${analyticsEscapeHtml(strongestFinger.label)} (${strongestFinger.accuracy}% · ${strongestFinger.avgMs} ms)`
            : "Completa una fase para verlo"
        }
      </div>
      <div class="analytics-finger-callout is-weakest">
        🎯 Dedo a reforzar: ${
          weakestFinger
            ? `${weakestFinger.emoji} ${analyticsEscapeHtml(weakestFinger.label)} (${weakestFinger.accuracy}% · ${weakestFinger.avgMs} ms)`
            : active.length === 1
              ? "Sigue practicando más teclas"
              : "Completa una fase para verlo"
        }
      </div>
    </div>
  `;

  const barsHtml = fingerSummaries
    .map((f) => {
      const stateClass = analyticsClassifyState(f);
      const widthPct = f.attempts > 0 ? Math.max(6, Math.min(100, f.accuracy)) : 0;
      const metaText = f.attempts > 0 ? `${f.accuracy}% · ${f.avgMs}ms` : "Sin datos";
      return `
        <div class="finger-stat-row" data-finger="${f.id}">
          <span class="finger-stat-label">${f.emoji} ${analyticsEscapeHtml(f.label)}</span>
          <div class="finger-stat-track">
            <div class="finger-stat-fill ${stateClass}" style="width: ${widthPct}%"></div>
          </div>
          <span class="finger-stat-meta">${metaText}</span>
        </div>
      `;
    })
    .join("");

  fingersEl.innerHTML = `${calloutsHtml}<div class="analytics-fingers-list">${barsHtml}</div>`;
  return { strongestFinger, weakestFinger };
}

function analyticsRenderChart(chartEl, sessionHistory = []) {
  if (!chartEl) return;

  const sessions = (Array.isArray(sessionHistory) ? sessionHistory : []).slice(-15);
  const width = 480;
  const height = 150;
  const padL = 36;
  const padR = 36;
  const padT = 22;
  const padB = 26;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;

  if (sessions.length === 0) {
    chartEl.innerHTML = `
      <svg class="analytics-chart-svg" viewBox="0 0 ${width} ${height}" role="img" aria-label="Evolución de acierto y PPM">
        <rect x="0" y="0" width="${width}" height="${height}" rx="12" fill="#f8fafc" />
        <line x1="${padL}" y1="${padT + plotH}" x2="${width - padR}" y2="${padT + plotH}" stroke="#cbd5e1" stroke-dasharray="4 4" />
        <text x="${width / 2}" y="${height / 2 + 4}" text-anchor="middle" fill="#64748b" font-size="13" font-weight="700">
          Completa una ronda para ver tu evolución de Acierto y PPM ✨
        </text>
      </svg>
    `;
    return;
  }

  const maxRawPpm = Math.max(...sessions.map((s) => Number(s?.ppm) || 0), 20);
  const maxPpm = Math.max(40, Math.ceil(maxRawPpm / 10) * 10);
  const count = sessions.length;
  const slotW = plotW / Math.max(1, count);
  const barW = Math.min(20, Math.max(8, slotW * 0.52));

  const gridYs = [0, 50, 100].map((pct) => {
    const y = padT + plotH - (pct / 100) * plotH;
    const ppmTick = Math.round((pct / 100) * maxPpm);
    return `
      <line x1="${padL}" y1="${y.toFixed(1)}" x2="${width - padR}" y2="${y.toFixed(1)}" stroke="#e2e8f0" stroke-width="1" />
      <text x="${padL - 5}" y="${(y + 3).toFixed(1)}" text-anchor="end" fill="#16a34a" font-size="9.5" font-weight="700">${pct}%</text>
      <text x="${width - padR + 5}" y="${(y + 3).toFixed(1)}" text-anchor="start" fill="#0284c7" font-size="9.5" font-weight="700">${ppmTick}</text>
    `;
  }).join("");

  const points = [];
  const barsSvg = sessions
    .map((s, idx) => {
      const acc = Math.max(0, Math.min(100, Math.round(Number(s?.accuracy) || 0)));
      const ppm = Math.max(0, Math.round(Number(s?.ppm) || 0));
      const stageTag = analyticsEscapeHtml(String(s?.stageId || `#${idx + 1}`));
      const cx = padL + slotW * (idx + 0.5);
      const barH = Math.max(2, (ppm / maxPpm) * plotH);
      const barY = padT + plotH - barH;
      const accY = padT + plotH - (acc / 100) * plotH;
      points.push(`${cx.toFixed(1)},${accY.toFixed(1)}`);

      const labelStep = count > 10 ? 2 : 1;
      const xLabel =
        idx % labelStep === 0 || idx === count - 1
          ? `<text x="${cx.toFixed(1)}" y="${height - 8}" text-anchor="middle" fill="#64748b" font-size="9">${stageTag}</text>`
          : "";

      return `
        <rect x="${(cx - barW / 2).toFixed(1)}" y="${barY.toFixed(1)}" width="${barW.toFixed(1)}" height="${barH.toFixed(1)}" rx="3" fill="#38bdf8" opacity="0.42">
          <title>${stageTag}: ${ppm} PPM · ${acc}% acierto</title>
        </rect>
        ${xLabel}
      `;
    })
    .join("");

  const nodesSvg = sessions
    .map((s, idx) => {
      const acc = Math.max(0, Math.min(100, Math.round(Number(s?.accuracy) || 0)));
      const ppm = Math.max(0, Math.round(Number(s?.ppm) || 0));
      const stageTag = analyticsEscapeHtml(String(s?.stageId || `#${idx + 1}`));
      const cx = padL + slotW * (idx + 0.5);
      const accY = padT + plotH - (acc / 100) * plotH;
      return `
        <circle cx="${cx.toFixed(1)}" cy="${accY.toFixed(1)}" r="3.8" fill="#10b981" stroke="#ffffff" stroke-width="1.4">
          <title>${stageTag}: ${acc}% acierto · ${ppm} PPM</title>
        </circle>
      `;
    })
    .join("");

  const polylineSvg =
    points.length > 1
      ? `<polyline fill="none" stroke="#10b981" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" points="${points.join(" ")}" />`
      : "";

  chartEl.innerHTML = `
    <svg class="analytics-chart-svg" viewBox="0 0 ${width} ${height}" role="img" aria-label="Evolución de acierto y PPM">
      <rect x="0" y="0" width="${width}" height="${height}" rx="12" fill="#f8fafc" />
      <g>
        <circle cx="52" cy="11" r="4" fill="#10b981" />
        <text x="60" y="14" fill="#15803d" font-size="10" font-weight="800">Acierto (%)</text>
        <rect x="145" y="7" width="10" height="8" rx="2" fill="#38bdf8" opacity="0.7" />
        <text x="159" y="14" fill="#0369a1" font-size="10" font-weight="800">Velocidad (PPM)</text>
      </g>
      ${gridYs}
      ${barsSvg}
      ${polylineSvg}
      ${nodesSvg}
    </svg>
  `;
}

/**
 * Renderiza el contenido completo del modal de Radiografía de Progreso:
 * mapa de calor ISO-ES, rendimiento por dedo, gráfica SVG y botón de refuerzo.
 */
function renderAnalyticsModal({
  containerEls = {},
  keyStats = {},
  sessionHistory = [],
  onTrainWeakest = null
} = {}) {
  analyticsEnsureFallbackStyles();

  const heatmapEl = containerEls.heatmapEl || (typeof document !== "undefined" ? document.getElementById("analytics-heatmap") : null);
  const fingersEl = containerEls.fingersEl || (typeof document !== "undefined" ? document.getElementById("analytics-fingers") : null);
  const chartEl = containerEls.chartEl || (typeof document !== "undefined" ? document.getElementById("analytics-chart") : null);
  const summaryEl = containerEls.summaryEl || (typeof document !== "undefined" ? document.getElementById("analytics-summary") : null);
  const trainWeakestBtn =
    containerEls.trainWeakestBtn || (typeof document !== "undefined" ? document.getElementById("train-weakest-btn") : null);

  const baseMap = analyticsBuildBaseKeyMap(keyStats);
  analyticsRenderHeatmap(heatmapEl, baseMap);
  const { strongestFinger, weakestFinger } = analyticsRenderFingers(fingersEl, keyStats);
  analyticsRenderChart(chartEl, sessionHistory);

  const weakestKeys = analyticsComputeWeakestKeys(keyStats, 4);

  if (summaryEl) {
    const sessions = Array.isArray(sessionHistory) ? sessionHistory : [];
    const totalAttempts = Object.values(baseMap).reduce((sum, s) => sum + s.attempts, 0);
    const totalHits = Object.values(baseMap).reduce((sum, s) => sum + s.hits, 0);
    const overallAcc = totalAttempts > 0 ? Math.round((totalHits / totalAttempts) * 100) : 100;
    const bestPpm = sessions.length > 0 ? Math.max(...sessions.map((s) => Number(s?.ppm) || 0)) : 0;
    summaryEl.textContent =
      totalAttempts > 0
        ? `⌨️ ${totalAttempts} pulsaciones · ✨ ${overallAcc}% acierto global · ⚡ Mejor PPM: ${bestPpm}`
        : "Completa tu primera fase para llenar tu radiografía de progreso";
  }

  if (trainWeakestBtn) {
    trainWeakestBtn.disabled = weakestKeys.length === 0;
    trainWeakestBtn.textContent = "🎯 Entrenar mis 4 teclas más flojas";
    trainWeakestBtn.title =
      weakestKeys.length > 0
        ? `Entrenar: ${weakestKeys.map((k) => k.toUpperCase()).join(", ")}`
        : "Juega al menos una fase para detectar tus teclas a mejorar";
    trainWeakestBtn.onclick = () => {
      if (weakestKeys.length > 0 && typeof onTrainWeakest === "function") {
        onTrainWeakest(weakestKeys);
      }
    };
  }

  return { weakestKeys, strongestFinger, weakestFinger };
}


// --- arcade.js ---
// =============================================================================
// ZONA ARCADE (SPRINT 5): 3 MINIJUEGOS DE 60s NO PUNITIVOS CON GUÍA ACTIVA
// =============================================================================


/** Catálogo oficial de minijuegos Arcade de 60 segundos. */
const ARCADE_GAMES = [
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
function isArcadeGameUnlocked(gameOrId, unlockedStageIndex = 0, stageStars = {}) {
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
function createArcadeController({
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


// --- confetti.js ---
// =============================================================================
// CONFETI CELEBRATORIO EN CANVAS
// =============================================================================

const CONFETTI_COLORS = [
  "#ff7675",
  "#74b9ff",
  "#ffeaa7",
  "#55efc4",
  "#a29bfe",
  "#fd79a8",
  "#ffd32a",
  "#00cec9"
];

/** Lanza una lluvia celebratoria de confeti en #confetti-canvas. */
function launchConfetti(duration = 2600) {
  const canvas = document.getElementById("confetti-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const particles = Array.from({ length: 90 }, () => ({
    x: canvas.width / 2 + (Math.random() - 0.5) * 260,
    y: canvas.height * 0.45 + (Math.random() - 0.5) * 120,
    vx: (Math.random() - 0.5) * 16,
    vy: (Math.random() - 1) * 14 - 3,
    size: Math.random() * 9 + 5,
    color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
    rotation: Math.random() * 360,
    vRot: (Math.random() - 0.5) * 12,
    opacity: 1
  }));

  const startTime = Date.now();

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const elapsed = Date.now() - startTime;

    particles.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.38;
      p.rotation += p.vRot;

      if (elapsed > duration * 0.7) {
        p.opacity = Math.max(0, 1 - (elapsed - duration * 0.7) / (duration * 0.3));
      }

      ctx.save();
      ctx.globalAlpha = p.opacity;
      ctx.translate(p.x, p.y);
      ctx.rotate((p.rotation * Math.PI) / 180);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
      ctx.restore();
    });

    if (elapsed < duration) {
      requestAnimationFrame(animate);
    } else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }

  requestAnimationFrame(animate);
}


// --- main.js ---
// =============================================================================
// MECANO AVENTURA KIDS - ORQUESTADOR PRINCIPAL (ES MODULE)
// Conecta currículo, perfiles, biomas, mochila, analítica, textos propios y arcade
// =============================================================================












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

})();
