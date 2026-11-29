// =============================================================================
// GENERADOR DE BUNDLE PARA APERTURA DIRECTA (file://) SIN SERVIDOR HTTP
// Combina los módulos ES de /js/ en js/app.bundle.js manteniendo una única fuente.
// =============================================================================

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const jsDir = path.join(rootDir, "js");

const MODULE_ORDER = [
  "levels.js",
  "voice_manifest.js",
  "speech.js",
  "audio_sfx.js",
  "mascot.js",
  "keyboard.js",
  "rewards.js",
  "progress.js",
  "custom_texts.js",
  "analytics.js",
  "arcade.js",
  "confetti.js",
  "main.js"
];

function stripModuleSyntax(source, filename) {
  // Elimina bloques import (una o varias líneas) y prefijos export
  const withoutImports = source.replace(
    /^import\s+(?:[\s\S]*?\s+from\s+)?["'][^"']+["'];?\s*$/gm,
    ""
  );
  const withoutExports = withoutImports
    .replace(/^export\s+default\s+/gm, "")
    .replace(/^export\s+(?=(?:const|let|var|function|async\s+function|class)\b)/gm, "");

  return `\n// --- ${filename} ---\n${withoutExports.trim()}\n`;
}

const chunks = MODULE_ORDER.map((file) => {
  const fullPath = path.join(jsDir, file);
  const content = fs.readFileSync(fullPath, "utf8");
  return stripModuleSyntax(content, file);
});

const banner = `// =============================================================================
// ARCHIVO GENERADO AUTOMÁTICAMENTE DESDE /js/*.js (NO EDITAR A MANO)
// Permite abrir index.html directamente desde el explorador (file://) sin CORS.
// Regenerar con: node scripts/build-bundle.mjs
// =============================================================================
(() => {
  "use strict";
`;

const footer = `\n})();\n`;

const outputPath = path.join(jsDir, "app.bundle.js");
fs.writeFileSync(outputPath, banner + chunks.join("\n") + footer, "utf8");
console.log(`Bundle generado correctamente en ${path.relative(rootDir, outputPath)}`);
