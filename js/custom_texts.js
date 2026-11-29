// =============================================================================
// MIS TEXTOS: DICTADOS PERSONALIZADOS, IMPORT/EXPORT JSON Y PACKS DE EJEMPLO
// =============================================================================

import { getCustomTexts, saveCustomTexts } from "./progress.js";

/** Divide un texto bruto en frases/líneas ("lines") o párrafos con saltos ("paragraphs"). */
export function splitCustomText(rawText, splitMode = "lines") {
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
export const DEFAULT_CUSTOM_PACKS = [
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
export function ensureSeededCustomPacks() {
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
export function upsertCustomPack(packInput) {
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
export function duplicateCustomPack(id) {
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
export function deleteCustomPack(id) {
  const current = getCustomTexts();
  const filtered = current.filter((p) => p.id !== id);
  return saveCustomTexts(filtered);
}

/** Exporta un pack a JSON legible para compartir entre dispositivos o aulas. */
export function exportPackToJson(pack) {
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
export function parseImportedPackJson(jsonStr) {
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
