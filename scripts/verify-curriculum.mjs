// =============================================================================
// VERIFICACIÓN AUTOMÁTICA DEL CURRÍCULO (8 MUNDOS × 4 SUBNIVELES = 32 FASES)
// Ejecución: node scripts/verify-curriculum.mjs
// =============================================================================

import assert from "node:assert/strict";
import {
  ROBY_BELTS,
  ROBY_SHIP_PARTS,
  WORLDS,
  STAGES,
  STAGE_SEQUENCE,
  formatStageTextForPlayer,
  getCurrentWordList,
  getWordVisualInfo
} from "../js/levels.js";

assert.equal(WORLDS.length, 8, `Se esperaban 8 mundos, hay ${WORLDS.length}`);
assert.equal(ROBY_SHIP_PARTS.length, 8, `Se esperaban 8 piezas de nave, hay ${ROBY_SHIP_PARTS.length}`);
assert.equal(STAGE_SEQUENCE.length, 32, `Se esperaban 32 subniveles, hay ${STAGE_SEQUENCE.length}`);

// Comprobar que el cheer de Cinturón Amarillo no duplica el título del cinturón
assert.ok(
  !ROBY_BELTS.amarillo.cheer.includes(ROBY_BELTS.amarillo.name),
  `ROBY_BELTS.amarillo.cheer no debe duplicar "${ROBY_BELTS.amarillo.name}"`
);

// Comprobar integridad de ROBY_SHIP_PARTS y WORLDS[i].intro
ROBY_SHIP_PARTS.forEach((part, idx) => {
  assert.equal(part.worldId, idx + 1, `worldId incorrecto en ROBY_SHIP_PARTS[${idx}]`);
  assert.ok(part.id && part.icon && part.name && part.desc, `Faltan campos en pieza ${idx + 1}`);
  const world = WORLDS[idx];
  assert.ok(world.intro && world.intro.includes("{NOMBRE}"), `Falta intro con {NOMBRE} en Mundo ${idx + 1}`);
});

const expectedOrder = [];
for (let w = 1; w <= 8; w++) {
  for (let s = 1; s <= 4; s++) {
    expectedOrder.push(`${w}-${s}`);
  }
}
assert.deepEqual(STAGE_SEQUENCE, expectedOrder, "El orden de STAGE_SEQUENCE debe ser 1-1 a 8-4");

let allText = "";
const samplePlayerNames = [undefined, "", "Explorador", "Sofía", "Ana", "Mateo", "Ángel-123!", "X Æ A-12"];

STAGE_SEQUENCE.forEach((stageId, idx) => {
  const st = STAGES[stageId];
  assert.ok(st, `Falta el subnivel ${stageId}`);
  assert.equal(st.globalIndex, idx, `globalIndex incorrecto en ${stageId}`);

  if (stageId === "8-4") {
    assert.ok(
      Array.isArray(st.words) && st.words.length === 6,
      `Se esperaban exactamente 6 relatos completos en 8-4, hay ${st.words?.length}`
    );
    for (const story of st.words) {
      assert.ok(story.text.includes("\n"), `El relato "${story.label}" de 8-4 debe tener saltos de línea (\\n)`);
    }
  } else {
    assert.ok(
      Array.isArray(st.words) && st.words.length >= 24 && st.words.length <= 28,
      `Se esperaban entre 24 y 28 elementos en ${stageId}, hay ${st.words?.length}`
    );
  }

  if (stageId.endsWith("-4")) {
    assert.equal(st.isBoss, true, `La fase jefe ${stageId} debe tener isBoss: true`);
    assert.equal(st.ordered, true, `La fase jefe ${stageId} debe tener ordered: true`);
  }

  const seenTexts = new Set();
  const allowed = new Set(st.allowedKeys);

  for (const w of st.words) {
    assert.ok(w.text && w.text.length > 0, `Texto vacío en ${stageId}`);
    assert.ok(w.icon && w.label, `Falta icon o label en ${stageId}: "${w.text}"`);
    assert.ok(!seenTexts.has(w.text), `Texto duplicado en ${stageId}: "${w.text}"`);
    seenTexts.add(w.text);

    const stripped = w.text.replace(/\{NOMBRE\}/g, "");
    assert.ok(stripped.length > 0, `Texto solo con marcador en ${stageId}`);

    for (const ch of stripped) {
      assert.ok(
        allowed.has(ch),
        `Fuga de letra en ${stageId}: carácter ${JSON.stringify(ch)} en "${w.text}" no está en allowedKeys`
      );
      allText += ch;
    }

    for (const pName of samplePlayerNames) {
      const formatted = formatStageTextForPlayer(w.text, pName, st.allowedKeys);
      assert.ok(!formatted.includes("{NOMBRE}"), `Marcador sin reemplazar en ${stageId} para "${pName}"`);
      assert.ok(formatted.length > 0, `Texto formateado vacío en ${stageId}`);
      for (const ch of formatted) {
        assert.ok(
          allowed.has(ch),
          `Fuga tras formatStageTextForPlayer en ${stageId} con nombre ${JSON.stringify(pName)}: carácter ${JSON.stringify(ch)} en "${formatted}"`
        );
      }
      const visual = getWordVisualInfo(formatted);
      assert.ok(visual.icon && visual.label, `Visual faltante tras formateo en ${stageId}`);
    }
  }
});

// Validaciones de equilibrio curricular específicas
// 1-1: equilibrio entre items sin espacio y con espacio para fase 1 / fase 2
const words11 = getCurrentWordList("1-1");
assert.ok(words11.filter((t) => !t.includes(" ")).length >= 10, "1-1 debe tener al menos 10 items sin espacio");
assert.ok(words11.filter((t) => t.includes(" ")).length >= 10, "1-1 debe tener al menos 10 items con espacio");

// 1-4: al menos 10 palabras/combinaciones con ñ estrictamente en K_1_4
const ntilde14Count = STAGES["1-4"].words.filter((w) => w.text.includes("ñ")).length;
assert.ok(ntilde14Count >= 10, `1-4 debe tener al menos 10 items con "ñ", tiene ${ntilde14Count}`);

// 3-3: práctica reforzada de q y w
const q33Count = STAGES["3-3"].words.filter((w) => w.text.includes("q")).length;
const w33Count = STAGES["3-3"].words.filter((w) => w.text.includes("w")).length;
assert.ok(q33Count >= 10, `3-3 debe tener al menos 10 items con "q", tiene ${q33Count}`);
assert.ok(w33Count >= 10, `3-3 debe tener al menos 10 items con "w", tiene ${w33Count}`);

// 6-3: práctica equilibrada de las 5 vocales acentuadas + al menos 4 palabras con diéresis (ü)
for (const vowel of "áéíóú") {
  const count = STAGES["6-3"].words.filter((w) => w.text.includes(vowel)).length;
  assert.ok(count >= 4, `6-3 debe practicar "${vowel}" al menos 4 veces, tiene ${count}`);
}
const diaeresis63Count = STAGES["6-3"].words.filter((w) => w.text.includes("ü")).length;
assert.ok(diaeresis63Count >= 4, `6-3 debe incluir al menos 4 palabras con diéresis (ü), tiene ${diaeresis63Count}`);

// Comprobación explícita de coberturas exigidas globales
for (const ch of "abcdefghijklmnñopqrstuvwxyz") {
  assert.ok(allText.includes(ch), `Falta cubrir la letra minúscula "${ch}" en el currículo`);
}
for (const d of "0123456789") {
  assert.ok(allText.includes(d), `Falta cubrir el dígito "${d}" en el currículo`);
}
for (const t of "áéíóúü") {
  assert.ok(allText.includes(t), `Falta cubrir la vocal especial "${t}" en el currículo`);
}
assert.ok(/[A-ZÑ]/.test(allText), "Falta cubrir mayúsculas en el currículo");
for (const s of ",.-¡!¿?:;\n") {
  assert.ok(
    allText.includes(s),
    `Falta cubrir el signo o salto ${JSON.stringify(s)} en el currículo`
  );
}

// Comprobar que formatStageTextForPlayer sin allowedKeys respeta nombres libres en intros
assert.ok(
  formatStageTextForPlayer(WORLDS[0].intro, "Sofía").includes("Sofía"),
  "formatStageTextForPlayer debe insertar playerName en intros sin allowedKeys"
);
assert.ok(
  formatStageTextForPlayer(WORLDS[0].intro, "").includes("Explorador"),
  "formatStageTextForPlayer debe usar 'Explorador' si playerName está vacío"
);

console.log("✅ VERIFICACIÓN DE CURRÍCULO SUPERADA:");
console.log(`   - Mundos: ${WORLDS.length} | Piezas Nave de Roby: ${ROBY_SHIP_PARTS.length}`);
console.log(`   - Subniveles: ${STAGE_SEQUENCE.length} (${STAGE_SEQUENCE[0]} -> ${STAGE_SEQUENCE[31]})`);
console.log(`   - 1-4 items con "ñ": ${ntilde14Count} | 3-3 con "q"/"w": ${q33Count}/${w33Count} | 6-3 con "ü": ${diaeresis63Count}`);
console.log("   - Cero fugas de caracteres en textos base y tras formatStageTextForPlayer().");
console.log("   - Cobertura completa verificada: 27 letras (a-z + ñ), dígitos 0-9, tildes (áéíóú), diéresis (ü), mayúsculas, signos (, . - ¡ ! ¿ ? : ;) e Intro (\\n).");
