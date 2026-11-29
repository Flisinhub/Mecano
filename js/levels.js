// =============================================================================
// MECANO AVENTURA KIDS - CURRÍCULO PROGRESIVO (8 MUNDOS × 4 SUBNIVELES = 32 FASES)
// Fuente única de verdad pedagógica ISO-ES (96 estrellas)
// =============================================================================

/** Cinturones evolutivos de Roby recalibrados para 32 fases (96 estrellas máx.). */
export const ROBY_BELTS = {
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
export const ROBY_SHIP_PARTS = [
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
export function formatStageTextForPlayer(text, playerName = "Explorador", allowedKeys = null) {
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
export const WORLDS = [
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
export const STAGES = {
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
export const STAGE_SEQUENCE = Object.keys(STAGES).sort(
  (a, b) => STAGES[a].globalIndex - STAGES[b].globalIndex
);

/** Alias retrocompatible para utilidades que referencien KIDS_LEVELS o LEVEL_SEQUENCE. */
export const KIDS_LEVELS = STAGES;
export const LEVEL_SEQUENCE = STAGE_SEQUENCE;

/** Diccionario de textos por fase derivado de STAGES. */
export const WORD_LIST = Object.fromEntries(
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
export function getWordVisualInfo(text) {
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
export function getWorldById(worldId) {
  return WORLDS.find((w) => w.id === worldId) || WORLDS[0];
}

/** Devuelve la meta de palabras configurada para el subnivel indicado. */
export function getWordsGoalForLevel(stageKey) {
  return STAGES[stageKey]?.wordsGoal || 10;
}

/** Devuelve el array de textos objetivo del subnivel indicado (opcionalmente formateado para playerName). */
export function getCurrentWordList(stageKey, playerName = null) {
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
