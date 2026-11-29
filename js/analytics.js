// =============================================================================
// RADIOGRAFÍA DE PROGRESO (SPRINT 3): HEATMAP ISO-ES, DEDOS Y GRÁFICA SVG
// =============================================================================

import { getKeyBaseChar, getFingerForKey } from "./keyboard.js";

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
export function renderAnalyticsModal({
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
