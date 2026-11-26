// =============================================================================
// ARCHIVO GENERADO AUTOMÁTICAMENTE DESDE /js/*.js (NO EDITAR A MANO)
// Permite abrir index.html directamente desde el explorador (file://) sin CORS.
// Regenerar con: node scripts/build-bundle.mjs
// =============================================================================
(() => {
  "use strict";

// --- levels.js ---
// =============================================================================
// MECANO AVENTURA KIDS - MUNDOS DIDÁCTICOS, CINTURONES Y APOYOS VISUALES
// Fuente única de verdad pedagógica (6 a 8 años)
// =============================================================================

/** Rangos y cinturones evolutivos de Roby según estrellas y avance. */
const ROBY_BELTS = {
  blanco: {
    id: "blanco",
    name: "Cinturón Blanco",
    title: "Roby Aprendiz",
    color: "#f1f2f6",
    emoji: "🥋⚪",
    minLevel: 1,
    minStars: 0,
    cheer: "¡Has comenzado tu camino de supermecanógrafo con Roby!"
  },
  amarillo: {
    id: "amarillo",
    name: "Cinturón Amarillo",
    title: "Roby Explorador",
    color: "#ffd32a",
    emoji: "🥋🟡",
    minLevel: 3,
    minStars: 5,
    cheer: "¡Increíble! ¡Roby ha conseguido el Cinturón Amarillo!"
  },
  verde: {
    id: "verde",
    name: "Cinturón Verde",
    title: "Roby Ninja del Teclado",
    color: "#2ed573",
    emoji: "🥋🟢",
    minLevel: 5,
    minStars: 11,
    cheer: "¡Sensacional! ¡Tus dedos se mueven veloces como un ninja!"
  },
  negro: {
    id: "negro",
    name: "Cinturón Negro y Corona",
    title: "Gran Maestro Roby",
    color: "#ffa502",
    emoji: "🥋⚫👑",
    minLevel: 7,
    minStars: 18,
    cheer: "¡Perfección legendaria! ¡Eres el Gran Maestro del Teclado!"
  }
};

/** Definición única de los 8 mundos y lecciones de Mecano Aventura Kids. */
const KIDS_LEVELS = {
  "1-indices": {
    id: "1-indices",
    levelNumber: 1,
    icon: "🎯",
    title: "Los Índices en Casa (F y J)",
    name: "1 - 🎯 Los Índices en Casa (F y J)",
    shortName: "Índices (F y J)",
    description: "¡Los índices en casa! Pulsa la F y la J al ritmo de la música. ¡Sin prisas ni estrés!",
    beltTier: "blanco",
    wordsGoal: 8,
    minAccuracy: 85,
    allowedKeys: ["f", "j", " "],
    objective: "Ubicar los índices en las marcas táctiles del teclado",
    speech: "¡Hola! Coloca tus dedos índices en las marcas de la F y la J. ¡Sigue el ritmo de las luces!",
    tip: "💡 Consejo de Roby: Fíjate en los pequeños bultitos en las teclas F y J. ¡Ahí descansan tus dedos índices!",
    words: [
      { text: "f", icon: "👈", label: "Índice Izquierdo" },
      { text: "j", icon: "👉", label: "Índice Derecho" },
      { text: "ff", icon: "⚡", label: "Doble F" },
      { text: "jj", icon: "⚡", label: "Doble J" },
      { text: "fj", icon: "🎵", label: "Paso Izq-Der" },
      { text: "jf", icon: "🎵", label: "Paso Der-Izq" },
      { text: "ffjj", icon: "🚀", label: "Carrera F-J" },
      { text: "jjff", icon: "🚀", label: "Carrera J-F" },
      { text: "f j", icon: "🎹", label: "Ritmo con espacio" },
      { text: "j f", icon: "🎹", label: "Ritmo con espacio" },
      { text: "f j f", icon: "🎶", label: "Compás suave" },
      { text: "j f j", icon: "🎶", label: "Compás suave" }
    ]
  },

  "2-filaguia": {
    id: "2-filaguia",
    levelNumber: 2,
    icon: "🏠",
    title: "La Fila Guía Básica (A S D F / J K L Ñ)",
    name: "2 - 🏠 La Fila Guía Básica (A S D F / J K L Ñ)",
    shortName: "Fila Guía Central",
    description: "La fila guía central (A S D F / J K L Ñ). Todos tus deditos descansan en su casita.",
    beltTier: "blanco",
    wordsGoal: 8,
    minAccuracy: 85,
    allowedKeys: ["a", "s", "d", "f", "j", "k", "l", "ñ", " "],
    objective: "Descansar todos los dedos en la posición base",
    speech: "¡Muy bien! Ahora dejamos descansar todos los deditos en la fila central como patitas de gatito.",
    tip: "💡 Consejo de Roby: Cada dedo tiene su tecla: Meñique en la A, anular en la S, corazón en la D e índice en la F.",
    words: [
      { text: "as", icon: "🐾", label: "Paso suave" },
      { text: "fa", icon: "🎼", label: "Nota musical" },
      { text: "la", icon: "🎶", label: "Música" },
      { text: "da", icon: "🎁", label: "Dar" },
      { text: "sal", icon: "🧂", label: "Sal" },
      { text: "ala", icon: "🪽", label: "Ala de pájaro" },
      { text: "asa", icon: "☕", label: "Asa de taza" },
      { text: "sala", icon: "🛋️", label: "Sala de casa" },
      { text: "falda", icon: "👗", label: "Falda" },
      { text: "faja", icon: "🎀", label: "Lazo faja" },
      { text: "las", icon: "✨", label: "Las estrellas" },
      { text: "alla", icon: "👉", label: "Allá lejos" }
    ]
  },

  "3-vocales-ei": {
    id: "3-vocales-ei",
    levelNumber: 3,
    icon: "✨",
    title: "Vocales Superiores (E, I) y Palabras",
    name: "3 - ✨ Vocales Superiores (E, I) y Palabras",
    shortName: "Vocales E / I",
    description: "Las vocales superiores E e I con un pasito corto hacia arriba de los dedos corazón.",
    beltTier: "amarillo",
    wordsGoal: 8,
    minAccuracy: 90,
    allowedKeys: ["a", "s", "d", "f", "j", "k", "l", "ñ", "e", "i", " "],
    objective: "Movimiento vertical corto de los dedos medios manteniendo la mano anclada",
    speech: "¡Atención! Añadimos las vocales E e I. Los dedos corazón suben un pasito y vuelven a casa.",
    tip: "💡 Consejo de Roby: Sube el dedo corazón a la E o la I y devuélvelo enseguida a su casa.",
    words: [
      { text: "isla", icon: "🏝️", label: "Isla mágica" },
      { text: "lila", icon: "🌸", label: "Flor lila" },
      { text: "fiel", icon: "🐶", label: "Perro fiel" },
      { text: "sed", icon: "💧", label: "Gota de agua" },
      { text: "dia", icon: "☀️", label: "Día soleado" },
      { text: "idea", icon: "💡", label: "Buena idea" },
      { text: "seda", icon: "🧣", label: "Seda suave" },
      { text: "fila", icon: "🚶", label: "Fila de niños" },
      { text: "ella", icon: "👧", label: "Ella" },
      { text: "el", icon: "👦", label: "Él" },
      { text: "leal", icon: "🤝", label: "Amigo leal" },
      { text: "fide", icon: "🍜", label: "Fideos ricos" }
    ]
  },

  "4-expansion": {
    id: "4-expansion",
    levelNumber: 4,
    icon: "🍎",
    title: "Vocales (O, U) y Letras (C, M, P, T)",
    name: "4 - 🍎 Vocales (O, U) y Letras (C, M, P, T)",
    shortName: "Vocales O/U y C,M,P,T",
    description: "¡Vocales O, U y letras C, M, P, T! Palabras dulces como pato, casa, sol y tomate.",
    beltTier: "amarillo",
    wordsGoal: 8,
    minAccuracy: 90,
    allowedKeys: ["a", "s", "d", "f", "j", "k", "l", "ñ", "e", "i", "o", "u", "c", "m", "p", "t", " "],
    objective: "Consolidar el alcance arriba y abajo con la mano anclada en el escritorio",
    speech: "¡Llegan las vocales O y U y las consonantes C, M, P y T! ¡Mira qué palabras tan chulas!",
    tip: "💡 Consejo de Roby: Mantén las muñecas relajadas sobre la mesa como si sostuvieras una manzana.",
    words: [
      { text: "mapa", icon: "🗺️", label: "Mapa del tesoro" },
      { text: "pato", icon: "🦆", label: "Pato simpático" },
      { text: "casa", icon: "🏠", label: "Casa bonita" },
      { text: "moto", icon: "🏍️", label: "Moto veloz" },
      { text: "tomate", icon: "🍅", label: "Tomate rojo" },
      { text: "sol", icon: "☀️", label: "Sol brillante" },
      { text: "oso", icon: "🐻", label: "Oso panda" },
      { text: "sopa", icon: "🥣", label: "Sopa calentita" },
      { text: "copa", icon: "🏆", label: "Copa de campeón" },
      { text: "pino", icon: "🌲", label: "Pino del bosque" },
      { text: "mesa", icon: "🪑", label: "Mesa de estudio" },
      { text: "puma", icon: "🐆", label: "Puma ágil" }
    ]
  },

  "5-frases": {
    id: "5-frases",
    levelNumber: 5,
    icon: "🌟",
    title: "Frases Cortas y Barra Espaciadora",
    name: "5 - 🌟 Frases Cortas y Barra Espaciadora",
    shortName: "Frases con Espacio",
    description: "Frases cortas separadas con el pulgar en la barra espaciadora. ¡El pato, la casa, mi mamá!",
    beltTier: "verde",
    wordsGoal: 8,
    minAccuracy: 90,
    allowedKeys: ["a", "s", "d", "f", "j", "k", "l", "ñ", "e", "i", "o", "u", "c", "m", "p", "t", "b", "r", "z", " "],
    objective: "Coordinar palabras independientes separadas por el pulgar en la barra espaciadora",
    speech: "¡Increíble! Ahora escribiremos frases de dos o tres palabras usando el pulgar para dar espacios.",
    tip: "💡 Consejo de Roby: Al terminar una palabra, pulsa la barra espaciadora con el pulgar para respirar.",
    words: [
      { text: "el pato", icon: "🦆", label: "El pato" },
      { text: "la casa", icon: "🏠", label: "La casa" },
      { text: "mi mama", icon: "❤️", label: "Mi mamá" },
      { text: "mi papa", icon: "⭐", label: "Mi papá" },
      { text: "el sol sale", icon: "🌅", label: "El sol sale" },
      { text: "el tomate rojo", icon: "🍅", label: "El tomate rojo" },
      { text: "la moto corre", icon: "🏍️", label: "La moto corre" },
      { text: "dame sopa", icon: "🥣", label: "Dame sopa" },
      { text: "mi oso duerme", icon: "🐻", label: "Mi oso duerme" },
      { text: "la sopa quema", icon: "🍲", label: "La sopa quema" },
      { text: "un pato nada", icon: "🦆", label: "Un pato nada" },
      { text: "la luna brilla", icon: "🌙", label: "La luna brilla" }
    ]
  },

  "6-cuentos": {
    id: "6-cuentos",
    levelNumber: 6,
    icon: "🏰",
    title: "El Reino de los Cuentos y Aventuras",
    name: "6 - 🏰 El Reino de los Cuentos y Aventuras",
    shortName: "Cuentos Divertidos",
    description: "Frases completas de historias mágicas con dragones, estrellas y animales marinos.",
    beltTier: "verde",
    wordsGoal: 8,
    minAccuracy: 90,
    allowedKeys: "abcdefghijklmnñopqrstuvwxyz .,áéíóú".split(""),
    objective: "Lectura fluida y coordinación de frases enteras",
    speech: "¡Había una vez...! Vamos a escribir historias mágicas de una línea completa.",
    tip: "💡 Consejo de Roby: Para escribir acentos, pulsa primero la tecla del acento (´) y luego la vocal.",
    words: [
      { text: "el gato con botas baila en el tejado.", icon: "🐱", label: "El gato con botas" },
      { text: "el pequeño dragón come helado de fresa.", icon: "🐉", label: "Dragón comilón" },
      { text: "mi perrito corre feliz por el parque verde.", icon: "🐶", label: "Perrito veloz" },
      { text: "la luna brilla y cuida todos mis sueños.", icon: "🌙", label: "Noche de luna" },
      { text: "el cohete espacial viaja hacia las estrellas.", icon: "🚀", label: "Cohete estelar" },
      { text: "la tortuga nada tranquila en el lago azul.", icon: "🐢", label: "Tortuga en el lago" },
      { text: "los delfines saltan felices sobre las olas.", icon: "🐬", label: "Delfines en el mar" },
      { text: "el osito panda come ricas hojas de bambú.", icon: "🐼", label: "Osito panda" },
      { text: "un arcoíris de colores cruza todo el cielo.", icon: "🌈", label: "Arcoíris mágico" },
      { text: "las mariposas juegan entre las flores rosas.", icon: "🦋", label: "Mariposas jugando" }
    ]
  },

  "7-chistes": {
    id: "7-chistes",
    levelNumber: 7,
    icon: "😂",
    title: "Club de Chistes y Trabalenguas",
    name: "7 - 😂 Club de Chistes y Trabalenguas",
    shortName: "Chistes y Retos",
    description: "Chistes y trabalenguas traviesos con signos de exclamación y retos de agilidad.",
    beltTier: "negro",
    wordsGoal: 8,
    minAccuracy: 90,
    allowedKeys: "abcdefghijklmnñopqrstuvwxyzABCDEFGHIJKLMNÑOPQRSTUVWXYZ .,:;!¡¿?áéíóúÁÉÍÓÚ".split(""),
    objective: "Dominar signos de puntuación, mayúsculas y reflejos rápidos",
    speech: "¡A reírnos y desafiar a los dedos! Cuidado que no se te trabe la lengua.",
    tip: "💡 Consejo de Roby: El dedo meñique es pequeño pero muy ágil. ¡Úsalo para la tecla Mayús!",
    words: [
      { text: "Tres tristes tigres comían trigo en un trigal.", icon: "🐯", label: "Trabalenguas del tigre" },
      { text: "¡Qué día tan hermoso! El cielo está despejado y brilla un gran sol.", icon: "☀️", label: "Día hermoso" },
      { text: "Pepe pela patatas para hacer una rica tortilla.", icon: "🥔", label: "Cocina rica" },
      { text: "¿Sabes qué hace el hipopótamo Hipo? ¡Salta con mucha alegría!", icon: "🦛", label: "Hipopótamo saltarín" },
      { text: "Cuca cose una camisa suave para su amigo conejo.", icon: "🧵", label: "Costura divertida" },
      { text: "¿Dónde nada feliz un pez? ¡Bajo el agua del ancho río!", icon: "🐠", label: "Pez en el río" },
      { text: "¿Qué guarda la ardilla veloz? ¡Muchas bellotas en el roble!", icon: "🐿️", label: "Ardilla pizpireta" },
      { text: "¡Al abordaje! El barco pirata busca una isla llena de tesoros.", icon: "🏴‍☠️", label: "Barco pirata" }
    ]
  },

  "8-galaxia": {
    id: "8-galaxia",
    levelNumber: 8,
    icon: "🐉",
    title: "Desafío Galáctico del Dragón Robot",
    name: "8 - 🐉 Desafío Galáctico del Dragón Robot",
    shortName: "Desafío Galáctico",
    description: "¡El Desafío Galáctico del Dragón Robot! Relatos espaciales para maestros de la mecanografía.",
    beltTier: "negro",
    wordsGoal: 3,
    minAccuracy: 90,
    allowedKeys: "abcdefghijklmnñopqrstuvwxyzABCDEFGHIJKLMNÑOPQRSTUVWXYZ .,:;!¡¿?áéíóúÁÉÍÓÚüÜ\n".split(""),
    objective: "Fluidez absoluta de mecanógrafo con párrafos completos",
    speech: "¡El reto definitivo de los campeones! Roby y el Dragón Robot te coronarán como maestro del teclado.",
    tip: "💡 Consejo de Roby: ¡Respira hondo y confía en tus deditos mágicos! ¡Tú tienes superpoderes!",
    words: [
      {
        text: "El capitán Roby encendió los motores de la nave estelar Orión con una gran sonrisa.\n\nA través de la ventanilla miles de estrellas brillaban como diamantes luminosos en el espacio infinito.\n\nSu misión secreta era explorar el fabuloso planeta Caramelo donde los ríos son de chocolate con leche.",
        icon: "🚀",
        label: "Viaje al Planeta Caramelo"
      },
      {
        text: "En lo alto de la colina de cristal vive el simpático dragón Chispitas.\n\nEn vez de lanzar fuego caliente lanza divertidas pompas de jabón multicolor que flotan por todo el valle.\n\nTodos los animales del bosque juegan a atraparlas mientras cantan canciones alegres bajo la luz de la luna llena.",
        icon: "🐉",
        label: "El Dragón de Pompas"
      },
      {
        text: "El misterioso robot Timi encontró una llave dorada enterrada junto a un viejo roble mágico.\n\nAl girarla en la cerradura de la roca secreta una puerta luminosa se abrió ante él mostrando un inmenso jardín encantado.\n\nFlores que cantaban y mariposas de purpurina le dieron una cálida bienvenida a su nuevo hogar.",
        icon: "🤖",
        label: "La Llave Secreta de Timi"
      }
    ]
  }
};

/** Claves de nivel ordenadas numéricamente (1 a 8). */
const LEVEL_SEQUENCE = Object.keys(KIDS_LEVELS).sort(
  (a, b) => KIDS_LEVELS[a].levelNumber - KIDS_LEVELS[b].levelNumber
);

/** Diccionario de textos por nivel derivado de KIDS_LEVELS. */
const WORD_LIST = Object.fromEntries(
  Object.entries(KIDS_LEVELS).map(([lvlKey, lvlObj]) => [
    lvlKey,
    lvlObj.words.map((w) => w.text)
  ])
);

const WORD_ICONS_MAP = {};
Object.values(KIDS_LEVELS).forEach((levelObj) => {
  levelObj.words.forEach((item) => {
    WORD_ICONS_MAP[item.text.toLowerCase().trim()] = {
      icon: item.icon,
      label: item.label
    };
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
  ["cohete", { icon: "🚀", label: "Nave" }],
  ["nave", { icon: "🚀", label: "Nave" }],
  ["tomate", { icon: "🍅", label: "Tomate" }],
  ["moto", { icon: "🏍️", label: "Moto" }]
];

/** Obtiene el icono y la etiqueta amigable para una palabra o relato. */
function getWordVisualInfo(text) {
  if (!text) return { icon: "🎯", label: "Misión" };
  const key = text.toLowerCase().trim();
  if (WORD_ICONS_MAP[key]) return WORD_ICONS_MAP[key];

  for (const [needle, visual] of FALLBACK_VISUAL_HINTS) {
    if (key.includes(needle)) return visual;
  }
  return { icon: "⭐", label: "Palabra Mágica" };
}

/** Devuelve la meta de palabras configurada para el nivel indicado. */
function getWordsGoalForLevel(difficultyKey) {
  return KIDS_LEVELS[difficultyKey]?.wordsGoal || 8;
}

/** Devuelve el array de textos objetivo del nivel indicado. */
function getCurrentWordList(difficultyKey) {
  if (KIDS_LEVELS[difficultyKey]) {
    return KIDS_LEVELS[difficultyKey].words.map((w) => w.text);
  }
  return WORD_LIST["1-indices"] || [];
}


// --- progress.js ---
// =============================================================================
// GESTIÓN DE PROGRESO EN LOCALSTORAGE, MAPA DE AVENTURAS Y CINTURONES DE ROBY
// =============================================================================


const PROGRESS_STORAGE_KEY = "mecano_kids_progress";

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
function getTotalStars(starsObj) {
  if (!starsObj) return 0;
  return Object.values(starsObj).reduce((acc, val) => acc + (Number(val) || 0), 0);
}

/** Calcula el cinturón correspondiente al progreso y estrellas acumuladas. */
function calculateBelt(starsObj, unlockedLevel = 1) {
  const totalStars = getTotalStars(starsObj);
  if (unlockedLevel >= 7 && totalStars >= 18) return "negro";
  if (unlockedLevel >= 5 && totalStars >= 11) return "verde";
  if (unlockedLevel >= 3 && totalStars >= 5) return "amarillo";
  return "blanco";
}

/** Guarda el objeto de progreso en localStorage. */
function saveProgress(progress) {
  try {
    localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(progress));
  } catch (err) {
    console.warn("Error guardando progreso:", err);
  }
}

/** Lee el progreso actual con retrocompatibilidad desde mecano_stars_progress. */
function getProgress() {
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
function resetStoredProgress() {
  saveProgress(cloneDefaultProgress());
}

/** Actualiza el rango/cinturón visible de Roby tanto en inicio como en juego. */
function updateRobyBeltUI({ mascotBeltTag, startRobyRank }) {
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
function renderLevelsMap({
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
function updateLevelSelectLabels(selectElements) {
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
function saveLevelCompletion(levelNumber, newStars) {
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


// --- speech.js ---
// =============================================================================
// SÍNTESIS DE VOZ ESPAÑOLA (WEB SPEECH API CON VOCES NATURALES)
// =============================================================================

let voiceEnabled = true;
let availableVoices = [];
let selectedVoiceURI = localStorage.getItem("mecano_selected_voice") || "auto";

let domRefs = {
  voiceSelect: null,
  mascotAvatar: null,
  voiceWaveIndicator: null,
  getMascotMood: () => "happy"
};

/**
 * Puntúa la calidad y naturalidad de una voz española,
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

/** Devuelve la mejor voz disponible en español o la elegida por el usuario. */
function getBestSpanishVoice() {
  if (!window.speechSynthesis) return null;
  const voices = window.speechSynthesis.getVoices();
  if (!voices || voices.length === 0) return null;

  if (selectedVoiceURI && selectedVoiceURI !== "auto") {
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

/** Rellena el selector de voces de Ajustes ordenado por calidad en español. */
function populateVoiceList(voiceSelect = domRefs.voiceSelect) {
  if (!window.speechSynthesis || !voiceSelect) return;
  availableVoices = window.speechSynthesis.getVoices();
  if (!availableVoices || availableVoices.length === 0) return;

  const esVoices = availableVoices.filter((v) =>
    (v.lang || "").toLowerCase().startsWith("es")
  );
  esVoices.sort((a, b) => getVoiceScore(b) - getVoiceScore(a));

  voiceSelect.innerHTML = "";

  const autoOption = document.createElement("option");
  autoOption.value = "auto";
  const bestVoice = esVoices[0];
  const bestName = bestVoice
    ? ` (${bestVoice.name.replace(/Microsoft |Google /g, "")})`
    : "";
  autoOption.textContent = `⭐ Automática (Más Natural)${bestName}`;
  voiceSelect.appendChild(autoOption);

  esVoices.forEach((voice) => {
    const opt = document.createElement("option");
    opt.value = voice.voiceURI || voice.name;
    const isNatural =
      voice.name.toLowerCase().includes("natural") ||
      voice.name.toLowerCase().includes("google");
    opt.textContent = `${isNatural ? "✨ " : "👤 "}${voice.name} (${voice.lang})`;
    voiceSelect.appendChild(opt);
  });

  const matchesSelection =
    selectedVoiceURI === "auto" ||
    esVoices.some((v) => (v.voiceURI || v.name) === selectedVoiceURI);
  voiceSelect.value = matchesSelection ? selectedVoiceURI : "auto";
}

/** Inicializa listeners y referencias de voz. */
function initSpeech(refs = {}) {
  domRefs = { ...domRefs, ...refs };

  if (typeof window !== "undefined" && "speechSynthesis" in window) {
    window.speechSynthesis.onvoiceschanged = () => {
      populateVoiceList();
    };
    populateVoiceList();
  }

  if (domRefs.voiceSelect) {
    domRefs.voiceSelect.addEventListener("change", () => {
      selectedVoiceURI = domRefs.voiceSelect.value;
      localStorage.setItem("mecano_selected_voice", selectedVoiceURI);
    });
  }
}

/** Activa o desactiva la narración de Roby. */
function setVoiceEnabled(enabled) {
  voiceEnabled = Boolean(enabled);
  if (!voiceEnabled && window.speechSynthesis) {
    window.speechSynthesis.cancel();
  }
}

/** Indica si la voz está activada. */
function isVoiceEnabled() {
  return voiceEnabled;
}

/** Reproduce un texto en voz infantil pausada (rate 0.90, pitch 1.15). */
function speakText(text) {
  if (!voiceEnabled || !window.speechSynthesis) return;
  try {
    window.speechSynthesis.cancel();
    const cleanText = text
      .replace(/<[^>]*>/g, "")
      .replace(/[💡⭐🎉🔥🚀😂🐉🌀🏰🧩🌲🏴‍☠️🤚✋👉👈🌸🟠🟡🟢👍💎💜🍎🏎️🐾🎈🌟🦊🐢💖☀️💤👏🕊️🎨🦸🪄💥]/g, "")
      .replace(/\s+/g, " ")
      .trim();
    if (!cleanText) return;

    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.pitch = 1.15;
    utterance.rate = 0.9;

    const bestVoice = getBestSpanishVoice();
    if (bestVoice) {
      utterance.voice = bestVoice;
      utterance.lang = bestVoice.lang || "es-ES";
    } else {
      utterance.lang = "es-ES";
    }

    const { voiceWaveIndicator, mascotAvatar, getMascotMood } = domRefs;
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

    const MOOD_IDLE_CLASS = {
      happy: "mascot-idle",
      thinking: "mascot-thinking",
      reading: "mascot-thinking",
      victory: "mascot-cheering",
      error: "mascot-comfort",
      sleeping: "mascot-sleeping"
    };

    const onSpeechEnd = () => {
      if (voiceWaveIndicator) voiceWaveIndicator.classList.remove("is-speaking");
      if (mascotAvatar) {
        mascotAvatar.classList.remove("mascot-talking");
        const moodClass = MOOD_IDLE_CLASS[getMascotMood()];
        if (moodClass) mascotAvatar.classList.add(moodClass);
      }
    };

    utterance.onend = onSpeechEnd;
    utterance.onerror = onSpeechEnd;

    window.speechSynthesis.speak(utterance);
  } catch (err) {
    console.warn("Speech synthesis unavailable:", err);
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
      "¡Increíble! ¡Tienes superpoderes en las manos! 🦸",
      "¡15 aciertos! ¡Te mereces un trofeo galáctico! 🏆"
    ],
    20: [
      "¡Modo robot súper maestro activado! ¡Imparable! 🤖💥",
      "¡20 seguidas! ¡La magia de la mecanografía fluye en ti! 🪄✨"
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
  reading: { avatarClass: "mascot-thinking", badgeText: "Roby 📖", badgeClass: "badge-tip" },
  thinking: { avatarClass: "mascot-thinking", badgeText: "Roby 💡", badgeClass: "badge-tip" },
  error: { avatarClass: "mascot-comfort", badgeText: "Roby 💖", badgeClass: "badge-comfort" },
  victory: { avatarClass: "mascot-cheering", badgeText: "Roby 🏆", badgeClass: "badge-victory" },
  sleeping: { avatarClass: "mascot-sleeping", badgeText: "Roby 💤", badgeClass: "badge-sleeping" }
};

let mascotMood = "happy";
let currentSpeechMessage = "";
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
function setMascotMood(mood, speechMessage, shouldSpeak = false) {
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
    currentSpeechMessage = speechMessage;
    els.mascotSpeechText.textContent = speechMessage;

    if (els.mascotBubble) {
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

/** Reinicia el temporizador que duerme a Roby tras 14 segundos sin teclas. */
function resetIdleTimer(canTriggerSleep) {
  clearIdleTimer();
  if (!canTriggerSleep) return;

  if (mascotMood === "sleeping") {
    setMascotMood("happy", pickRandomPhrase(ROBY_PHRASES.wakeUp), false);
  }

  idleTimer = setTimeout(() => {
    setMascotMood("sleeping", "Zzz... ¿Te has dormido? Pulsa una tecla para despertar a Roby.", true);
  }, 14000);
}

/** Actualiza el título limpio del header y el mensaje/consejo de la lección. */
function updateLessonInfo(difficultyKey, speakLesson = false) {
  const lesson = KIDS_LEVELS[difficultyKey] || KIDS_LEVELS["1-indices"];
  if (!lesson) return;
  if (els.levelTitleDisplay) {
    els.levelTitleDisplay.textContent = lesson.title || lesson.name;
  }
  if (els.mascotLessonTip) {
    els.mascotLessonTip.textContent = lesson.tip;
  }
  setMascotMood("reading", lesson.speech, speakLesson);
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
  "ü": "u", "Ü": "u"
};

const ACUTE_MAP = {
  a: "á", e: "é", i: "í", o: "ó", u: "ú",
  A: "Á", E: "É", I: "Í", O: "Ó", U: "Ú"
};

const DIAERESIS_MAP = { u: "ü", U: "Ü" };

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
  "?": "'", "'": "'", "¿": "¡", "¡": "¡", "_": "-", "-": "-"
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

function getShiftNumberChar(numberKey) {
  return SHIFT_NUMBER_MAP[numberKey] || numberKey;
}

function hasAccent(char) {
  return /[áéíóúÁÉÍÓÚüÜ]/.test(char);
}

function hasDiaeresis(char) {
  return /[üÜ]/.test(char);
}

function requiresShift(char) {
  return /[!"·$%&/()\=?¿ª>*^]/.test(char);
}

function requiresAltGr(char) {
  return /[@#~€|\\{}[\]]/.test(char);
}

/** Resuelve el selector data-key físico correspondiente a cualquier carácter ISO-ES. */
function getKeyBaseChar(char) {
  if (CHAR_TO_BASE_KEY[char]) return CHAR_TO_BASE_KEY[char];
  if (/^[áéíóúÁÉÍÓÚüÜ]$/.test(char)) return getCharWithoutAccent(char).toLowerCase();
  if (/^[0-9]$/.test(char)) return char;
  if (/^[a-zñç]$/i.test(char)) return char.toLowerCase();
  return char;
}

/** Alterna la visibilidad de teclas según el modo infantil/completo y lo que exige el nivel. */
function updateKeyboardVisibility(difficultyKey, keyboardType) {
  const keyboard = document.getElementById("keyboard");
  if (!keyboard) return;

  const levelConfig = KIDS_LEVELS[difficultyKey];
  const levelText = levelConfig ? levelConfig.words.map((w) => w.text).join("") : "";

  keyboard.classList.toggle("keyboard-infantil", keyboardType === "infantil");
  keyboard.classList.toggle("keyboard-needs-shift", /[A-ZÑÁÉÍÓÚÜ!"·$%&/()=;:?_¿*^>]/.test(levelText));
  keyboard.classList.toggle("keyboard-needs-numbers", /[0-9¡¿!?"·$%&/()='ª\\|@#~$]/.test(levelText));
  keyboard.classList.toggle("keyboard-needs-accent", /[áéíóúÁÉÍÓÚüÜ]/.test(levelText));
  keyboard.classList.toggle("keyboard-needs-enter", levelText.includes("\n"));
  keyboard.classList.toggle("keyboard-needs-comma", /[,;]/.test(levelText));
  keyboard.classList.toggle("keyboard-needs-period", /[.:]/.test(levelText));
  keyboard.classList.toggle("keyboard-needs-dash", /[-_]/.test(levelText));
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

  if (hasAccent(nextChar) && !hasDiaeresis(nextChar)) {
    if (pendingAccent === "accent") {
      activateFingerIds(baseFinger);
      applyHandStates(isLeft ? "is-active-hand" : "is-dimmed-hand", isLeft ? "is-dimmed-hand" : "is-active-hand");
      setHintCapsule(
        isLeft ? "👈 Mano Izquierda" : "👉 Mano Derecha",
        `hint-badge dot-${baseFinger}`,
        `2º Vocal ${baseChar.toUpperCase()} ${baseFingerData.emoji}`
      );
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

  if (requiresAltGr(nextChar)) {
    document.querySelector(".key-altgr")?.classList.add("key--target");
  }

  if (nextChar === nextChar.toUpperCase() && nextChar !== nextChar.toLowerCase()) {
    highlightShiftForBaseKey(baseKeyChar);
  }

  if (hasDiaeresis(nextChar) && !pendingAccent) {
    highlightShiftForBaseKey(baseKeyChar);
    document.querySelector(".key-accent")?.classList.add("key--target");
  }

  if (/[;:?_¿]/.test(nextChar) || requiresShift(nextChar)) {
    highlightShiftForBaseKey(baseKeyChar);
  }

  if (hasAccent(nextChar) && !pendingAccent) {
    document.querySelector(".key-accent")?.classList.add("key--target");
  }

  document.querySelector(`.key[data-key="${baseKeyChar}"]`)?.classList.add("key--target");
}

/** Aplica un destello breve de acierto o error en la tecla pulsada y restaura el objetivo. */
function flashKey(keyChar, className, onRestoreTarget) {
  let keyEl;
  let needsShift = false;
  let needsAccent = false;
  let needsAltGr = false;

  if (keyChar === " ") {
    keyEl = document.querySelector(".key-spacebar");
  } else if (keyChar === "\n" || keyChar === "Enter") {
    keyEl = document.querySelector(".key-enter");
  } else if (keyChar === "´" || keyChar === "¨") {
    keyEl = document.querySelector(".key-accent");
  } else {
    const baseKeyChar = getKeyBaseChar(keyChar);
    if (!baseKeyChar) return;
    if (keyChar === keyChar.toUpperCase() && keyChar !== keyChar.toLowerCase()) needsShift = true;
    if (hasDiaeresis(keyChar) || /[;:?_¿]/.test(keyChar) || requiresShift(keyChar)) needsShift = true;
    if (hasAccent(keyChar)) needsAccent = true;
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

    if (dataKey === "´") {
      const shiftState = virtualShiftActive;
      if (virtualShiftActive) {
        virtualShiftActive = false;
        document.querySelectorAll(".key-shift").forEach((el) => el.classList.remove("key--target"));
      }
      onInput({ key: "Dead", shiftKey: shiftState, preventDefault: () => {} });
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
// Conecta niveles, progreso, Roby, teclado SVG, voz española y confeti
// =============================================================================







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

})();
