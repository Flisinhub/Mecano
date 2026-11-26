// =============================================================================
// MECANO AVENTURA KIDS - MUNDOS DIDÁCTICOS, CINTURONES Y APOYOS VISUALES
// Fuente única de verdad pedagógica (6 a 8 años)
// =============================================================================

/** Rangos y cinturones evolutivos de Roby según estrellas y avance. */
export const ROBY_BELTS = {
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
export const KIDS_LEVELS = {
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
export const LEVEL_SEQUENCE = Object.keys(KIDS_LEVELS).sort(
  (a, b) => KIDS_LEVELS[a].levelNumber - KIDS_LEVELS[b].levelNumber
);

/** Diccionario de textos por nivel derivado de KIDS_LEVELS. */
export const WORD_LIST = Object.fromEntries(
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
export function getWordVisualInfo(text) {
  if (!text) return { icon: "🎯", label: "Misión" };
  const key = text.toLowerCase().trim();
  if (WORD_ICONS_MAP[key]) return WORD_ICONS_MAP[key];

  for (const [needle, visual] of FALLBACK_VISUAL_HINTS) {
    if (key.includes(needle)) return visual;
  }
  return { icon: "⭐", label: "Palabra Mágica" };
}

/** Devuelve la meta de palabras configurada para el nivel indicado. */
export function getWordsGoalForLevel(difficultyKey) {
  return KIDS_LEVELS[difficultyKey]?.wordsGoal || 8;
}

/** Devuelve el array de textos objetivo del nivel indicado. */
export function getCurrentWordList(difficultyKey) {
  if (KIDS_LEVELS[difficultyKey]) {
    return KIDS_LEVELS[difficultyKey].words.map((w) => w.text);
  }
  return WORD_LIST["1-indices"] || [];
}
