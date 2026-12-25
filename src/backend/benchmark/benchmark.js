/**
 * Benchmark Runner & Chart Generator (Full JavaScript — Node.js)
 *
 * Menguji Linear Search (Iteratif) vs Binary Search (Rekursif) + Merge Sort Manual
 * pada 20 ukuran data asli dari Amazon Sales Dataset (n = 100 s.d. 1000)
 * untuk skenario Best Case, Average Case, dan Worst Case menggunakan `performance.now()`
 */

import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { Resvg } from "@resvg/resvg-js";

import { loadDataset } from "../services/dataLoader.js";
import { ProductSearchContext } from "../algorithms/searchInterface.js";
import { LinearSearch } from "../algorithms/linearSearch.js";
import { BinarySearch } from "../algorithms/binarySearch.js";
import { mergeSort } from "../algorithms/mergeSort.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// 20 ukuran data dalam rentang 100 s.d. 1000
const SIZES = [
  114, 163, 208, 257, 304, 349, 392, 438, 486, 531, 579, 624, 672, 718, 761,
  809, 853, 897, 944, 988,
];
const BEST_WORST_REPS = 10000; // Repetisi pencarian Best/Worst Case per trial untuk rata-rata waktu
const TRIALS = 10; // Jumlah trial per ukuran data (diambil nilai median agar stabil)
const SORT_REPS = 30; // Repetisi Merge Sort per trial untuk rata-rata waktu 1x sorting

const SCREENSHOTS_DIR = path.resolve(__dirname, "../../../screenshots");
const OUTPUT_JSON_PATH = path.resolve(__dirname, "benchmark-results.json");

function median(values) {
  const copy = [...values];
  // Insertion sort manual (tanpa Array.prototype.sort)
  for (let i = 1; i < copy.length; i++) {
    const cur = copy[i];
    let j = i - 1;
    while (j >= 0 && copy[j] > cur) {
      copy[j + 1] = copy[j];
      j--;
    }
    copy[j + 1] = cur;
  }
  const mid = Math.floor(copy.length / 2);
  return copy.length % 2 !== 0 ? copy[mid] : (copy[mid - 1] + copy[mid]) / 2;
}

/**
 * Mengukur satu target pencarian secara berulang (median dari beberapa trial)
 * untuk menstabilkan hasil pengukuran `performance.now()`
 */
function measureSingleTarget(
  context,
  strategy,
  dataset,
  targetId,
  reps = BEST_WORST_REPS,
) {
  context.setStrategy(strategy);

  // Verifikasi hasil dan jumlah perbandingan satu kali
  const sample = context.executeSearch(dataset, targetId);

  const trialAvgUs = [];
  for (let t = 0; t < TRIALS; t++) {
    let totalMs = 0;
    for (let r = 0; r < reps; r++) {
      const res = context.executeSearch(dataset, targetId);
      totalMs += res.executionTimeMs;
    }
    trialAvgUs.push((totalMs / reps) * 1000);
  }

  return {
    targetId,
    found: sample.found,
    comparisons: sample.comparisons,
    avgTimeUs: median(trialAvgUs),
    avgTimeMs: median(trialAvgUs) / 1000,
  };
}

/**
 * Mengukur Average Case dengan menjalankan pencarian pada seluruh n elemen
 * yang ada di subset (indeks 0 s.d. n-1) lalu mengambil rata-rata langkah & waktu.
 */
function measureAverageCase(context, strategy, dataset) {
  context.setStrategy(strategy);
  const n = dataset.length;
  const passes = Math.max(4, Math.floor(4000 / n));

  let totalComparisons = 0;
  for (let i = 0; i < n; i++) {
    const res = context.executeSearch(dataset, dataset[i].product_id);
    totalComparisons += res.comparisons;
  }

  const trialAvgUs = [];
  for (let t = 0; t < TRIALS; t++) {
    let totalMs = 0;
    for (let p = 0; p < passes; p++) {
      for (let i = 0; i < n; i++) {
        const res = context.executeSearch(dataset, dataset[i].product_id);
        totalMs += res.executionTimeMs;
      }
    }
    trialAvgUs.push((totalMs / (passes * n)) * 1000);
  }

  return {
    comparisons: Number((totalComparisons / n).toFixed(2)),
    avgTimeUs: median(trialAvgUs),
    avgTimeMs: median(trialAvgUs) / 1000,
  };
}

/**
 * Mengukur biaya Merge Sort manual secara terpisah pada ukuran subset n.
 */
function measureMergeSort(subset) {
  const sample = mergeSort(subset);
  const trialAvgMs = [];

  for (let t = 0; t < TRIALS; t++) {
    let totalMs = 0;
    for (let r = 0; r < SORT_REPS; r++) {
      const res = mergeSort(subset);
      totalMs += res.executionTimeMs;
    }
    trialAvgMs.push(totalMs / SORT_REPS);
  }

  return {
    sorted: sample.sorted,
    comparisons: sample.comparisons,
    avgTimeMs: median(trialAvgMs),
    avgTimeUs: median(trialAvgMs) * 1000,
  };
}

/**
 * Merender grafik garis (line chart) dari data benchmark ke format PNG.
 */
function renderLineChartPng({
  outputPath,
  title,
  subtitle,
  xLabel,
  yLabel,
  xLabels,
  series,
  verticalMarker = null,
}) {
  const width = 1100;
  const height = 670;
  const pad = { top: 124, right: 56, bottom: 86, left: 102 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;
  const innerPadX = 26;

  let maxVal = 0;
  for (const s of series) {
    for (const v of s.values) {
      if (v > maxVal) maxVal = v;
    }
  }
  const yMax = maxVal > 0 ? maxVal * 1.18 : 1;
  const yTicks = 6;

  const xPos = (idx) =>
    xLabels.length === 1
      ? pad.left + plotW / 2
      : pad.left +
        innerPadX +
        (idx / (xLabels.length - 1)) * (plotW - innerPadX * 2);
  const yPos = (val) => pad.top + plotH - (val / yMax) * plotH;

  const formatTick = (v) => {
    if (v >= 100) return v.toFixed(0);
    if (v >= 10) return v.toFixed(1);
    if (v >= 1) return v.toFixed(2);
    return v.toFixed(3);
  };

  let gridSvg = "";
  for (let i = 0; i <= yTicks; i++) {
    const val = (yMax / yTicks) * i;
    const y = yPos(val);
    gridSvg += `
      <line x1="${pad.left}" y1="${y.toFixed(1)}" x2="${pad.left + plotW}" y2="${y.toFixed(1)}"
            stroke="${i === 0 ? "#94a3b8" : "#e2e8f0"}" stroke-width="${i === 0 ? 1.5 : 1}" />
      <text x="${pad.left - 12}" y="${(y + 4).toFixed(1)}" text-anchor="end"
            font-size="13" fill="#475569">${formatTick(val)}</text>
    `;
  }

  const xLabelFontSize = xLabels.length > 12 ? 11.5 : 13;
  const pointLabelFontSize = xLabels.length > 12 ? 9.5 : 11;
  const pointRadius = xLabels.length > 12 ? 4 : 4.8;

  let xAxisSvg = "";
  for (let i = 0; i < xLabels.length; i++) {
    const x = xPos(i);
    xAxisSvg += `
      <line x1="${x.toFixed(1)}" y1="${pad.top}" x2="${x.toFixed(1)}" y2="${pad.top + plotH}"
            stroke="#f1f5f9" stroke-width="1" />
      <text x="${x.toFixed(1)}" y="${pad.top + plotH + 24}" text-anchor="middle"
            font-size="${xLabelFontSize}" fill="#334155">${xLabels[i]}</text>
    `;
  }

  let markerSvg = "";
  if (verticalMarker) {
    const mx =
      pad.left + innerPadX + verticalMarker.fraction * (plotW - innerPadX * 2);
    const clampedX = Math.max(
      pad.left + innerPadX,
      Math.min(pad.left + plotW - innerPadX, mx),
    );
    const boxW = 260;
    const boxX =
      clampedX + 12 + boxW > pad.left + plotW
        ? clampedX - boxW - 12
        : clampedX + 12;
    markerSvg = `
      <line x1="${clampedX.toFixed(1)}" y1="${pad.top}" x2="${clampedX.toFixed(1)}" y2="${pad.top + plotH}"
            stroke="#059669" stroke-width="2" stroke-dasharray="6,5" />
      <rect x="${boxX.toFixed(1)}" y="${pad.top + 14}" width="${boxW}" height="52" rx="8"
            fill="#ecfdf5" stroke="#059669" stroke-width="1.5" />
      <text x="${(boxX + 12).toFixed(1)}" y="${pad.top + 36}" font-size="13" font-weight="700" fill="#065f46">${verticalMarker.title}</text>
      <text x="${(boxX + 12).toFixed(1)}" y="${pad.top + 55}" font-size="12" fill="#047857">${verticalMarker.detail}</text>
    `;
  }

  let seriesSvg = "";
  for (let sIdx = 0; sIdx < series.length; sIdx++) {
    const s = series[sIdx];
    const other = series.length === 2 ? series[1 - sIdx] : null;
    const points = s.values
      .map((v, i) => `${xPos(i).toFixed(1)},${yPos(v).toFixed(1)}`)
      .join(" ");
    seriesSvg += `
      <polyline fill="none" stroke="${s.color}" stroke-width="3" stroke-linejoin="round"
                stroke-linecap="round" points="${points}" />
    `;
    for (let i = 0; i < s.values.length; i++) {
      const cx = xPos(i);
      const cy = yPos(s.values[i]);
      let offsetY = s.labelOffsetY ?? -12;
      if (other && s.autoAvoidOverlap) {
        offsetY = s.values[i] >= other.values[i] ? -13 : 19;
      }
      const labelY = Math.min(
        pad.top + plotH - 4,
        Math.max(pad.top + 14, cy + offsetY),
      );
      seriesSvg += `
        <circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${pointRadius}" fill="#ffffff" stroke="${s.color}" stroke-width="2.3" />
        ${
          s.showPointLabels
            ? `<text x="${cx.toFixed(1)}" y="${labelY.toFixed(1)}" text-anchor="middle" font-size="${pointLabelFontSize}" font-weight="600" fill="${s.color}">${formatTick(s.values[i])}</text>`
            : ""
        }
      `;
    }
  }

  // Legend
  let legendSvg = "";
  let lx = pad.left;
  for (const s of series) {
    legendSvg += `
      <rect x="${lx}" y="88" width="16" height="4" rx="2" fill="${s.color}" />
      <text x="${lx + 24}" y="94" font-size="13" font-weight="600" fill="#1e293b">${s.label}</text>
    `;
    lx += s.label.length * 7.4 + 54;
  }

  const escapeXml = (str) =>
    String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");

  const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
  <style>
    text { font-family: "Segoe UI", Arial, sans-serif; }
  </style>
  <rect width="100%" height="100%" fill="#ffffff" />
  <rect x="12" y="12" width="${width - 24}" height="${height - 24}" rx="12" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5" />

  <text x="${pad.left}" y="42" font-size="20" font-weight="700" fill="#0f172a">${escapeXml(title)}</text>
  <text x="${pad.left}" y="64" font-size="12.5" fill="#64748b">${escapeXml(subtitle)}</text>

  ${legendSvg}
  ${xAxisSvg}
  ${gridSvg}

  <line x1="${pad.left}" y1="${pad.top}" x2="${pad.left}" y2="${pad.top + plotH}" stroke="#94a3b8" stroke-width="1.5" />

  ${markerSvg}
  ${seriesSvg}

  <text x="${pad.left + plotW / 2}" y="${height - 26}" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">${escapeXml(xLabel)}</text>
  <text x="30" y="${pad.top + plotH / 2}" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a"
        transform="rotate(-90 30 ${pad.top + plotH / 2})">${escapeXml(yLabel)}</text>
</svg>`;

  const resvg = new Resvg(svg, {
    fitTo: { mode: "width", value: 1650 },
    font: {
      loadSystemFonts: true,
      defaultFontFamily: "Segoe UI",
    },
  });
  const pngBuffer = resvg.render().asPng();
  fs.writeFileSync(outputPath, pngBuffer);
}

function runBenchmark() {
  fs.mkdirSync(SCREENSHOTS_DIR, { recursive: true });

  const { products, stats } = loadDataset();
  const linearStrategy = new LinearSearch();
  const binaryStrategy = new BinarySearch();
  const context = new ProductSearchContext();

  console.log(
    `Memulai benchmark pada dataset asli (${stats.uniqueProductCount} produk unik)...`,
  );
  console.log(`Ukuran data: [${SIZES.join(", ")}]`);

  // Fase warm-up V8 JIT (Best, Average, Worst Case, dan Merge Sort)
  const warmupSubset = products.slice(0, 1000);
  const warmupSorted = mergeSort(warmupSubset).sorted;
  const warmupMidId =
    warmupSorted[Math.floor((warmupSorted.length - 1) / 2)].product_id;
  for (let i = 0; i < 4000; i++) {
    context.setStrategy(linearStrategy);
    context.executeSearch(warmupSubset, warmupSubset[0].product_id);
    context.executeSearch(warmupSubset, warmupSubset[i % 1000].product_id);
    context.executeSearch(warmupSubset, "ZZZZZZZZZZ");
    context.setStrategy(binaryStrategy);
    context.executeSearch(warmupSorted, warmupMidId);
    context.executeSearch(warmupSorted, warmupSorted[i % 1000].product_id);
    context.executeSearch(warmupSorted, "ZZZZZZZZZZ");
  }
  for (let i = 0; i < 40; i++) {
    mergeSort(warmupSubset);
  }

  const results = [];

  for (const n of SIZES) {
    const subset = products.slice(0, n);
    const sortBench = measureMergeSort(subset);
    const sortedSubset = sortBench.sorted;

    // Best Case:
    // - Linear Search: indeks 0 pada array asli -> 1 perbandingan
    // - Binary Search: indeks tengah awal Math.floor((n - 1) / 2) pada array terurut -> 1 perbandingan
    const linearBestTarget = subset[0].product_id;
    const binaryBestTarget = sortedSubset[Math.floor((n - 1) / 2)].product_id;

    const bestLinear = measureSingleTarget(
      context,
      linearStrategy,
      subset,
      linearBestTarget,
    );
    const bestBinary = measureSingleTarget(
      context,
      binaryStrategy,
      sortedSubset,
      binaryBestTarget,
    );

    // Average Case: rata-rata seluruh n elemen di subset
    const avgLinear = measureAverageCase(context, linearStrategy, subset);
    const avgBinary = measureAverageCase(context, binaryStrategy, sortedSubset);

    // Worst Case: produk tidak ditemukan
    const worstTargetId = "ZZZZZZZZZZ";
    const worstLinear = measureSingleTarget(
      context,
      linearStrategy,
      subset,
      worstTargetId,
    );
    const worstBinary = measureSingleTarget(
      context,
      binaryStrategy,
      sortedSubset,
      worstTargetId,
    );

    results.push({
      n,
      mergeSort: {
        comparisons: sortBench.comparisons,
        avgTimeMs: sortBench.avgTimeMs,
        avgTimeUs: sortBench.avgTimeUs,
      },
      best: { linear: bestLinear, binary: bestBinary },
      average: { linear: avgLinear, binary: avgBinary },
      worst: { linear: worstLinear, binary: worstBinary },
    });

    console.log(
      `n=${String(n).padStart(4)} | Sort=${sortBench.avgTimeMs.toFixed(4)}ms | ` +
        `Best(µs): L=${bestLinear.avgTimeUs.toFixed(3)} B=${bestBinary.avgTimeUs.toFixed(3)} | ` +
        `Avg(µs): L=${avgLinear.avgTimeUs.toFixed(3)} B=${avgBinary.avgTimeUs.toFixed(3)} | ` +
        `Worst(µs): L=${worstLinear.avgTimeUs.toFixed(3)} B=${worstBinary.avgTimeUs.toFixed(3)}`,
    );
  }

  // Analisis Break-Even Point pada ukuran data terbesar
  const rLast = results[results.length - 1];
  const sortTimeMs = rLast.mergeSort.avgTimeMs;
  const avgDiffMs =
    rLast.average.linear.avgTimeMs - rLast.average.binary.avgTimeMs;
  const worstDiffMs =
    rLast.worst.linear.avgTimeMs - rLast.worst.binary.avgTimeMs;

  const breakEvenQAverage =
    avgDiffMs > 0 ? Math.ceil(sortTimeMs / avgDiffMs) : null;
  const breakEvenQWorst =
    worstDiffMs > 0 ? Math.ceil(sortTimeMs / worstDiffMs) : null;

  // Menyusun titik kurva Break-Even Point (0 hingga ~2.2x breakEvenQAverage)
  const maxQ = breakEvenQAverage
    ? Math.max(50, Math.ceil((breakEvenQAverage * 2.2) / 10) * 10)
    : 200;
  const stepQ = Math.max(5, Math.round(maxQ / 10));
  const points = [];
  for (let q = 0; q <= maxQ; q += stepQ) {
    points.push({
      q,
      linearTotalMs: q * rLast.average.linear.avgTimeMs,
      binaryWithSortTotalMs: sortTimeMs + q * rLast.average.binary.avgTimeMs,
    });
  }

  const output = {
    generatedAt: new Date().toISOString(),
    environment: {
      nodeVersion: process.version,
      platform: `${os.type()} ${os.release()} (${os.arch()})`,
      cpu: os.cpus()[0]?.model?.trim() || "Unknown CPU",
      ramGB: Number((os.totalmem() / 1024 ** 3).toFixed(1)),
    },
    datasetStats: stats,
    sizes: SIZES,
    config: {
      bestWorstRepetitionsPerTrial: BEST_WORST_REPS,
      trials: TRIALS,
      sortRepetitionsPerTrial: SORT_REPS,
    },
    results,
    breakEvenAnalysis: {
      n: rLast.n,
      sortTimeMs,
      linearAvgMs: rLast.average.linear.avgTimeMs,
      binaryAvgMs: rLast.average.binary.avgTimeMs,
      linearWorstMs: rLast.worst.linear.avgTimeMs,
      binaryWorstMs: rLast.worst.binary.avgTimeMs,
      breakEvenQAverage,
      breakEvenQWorst,
      points,
    },
  };

  // Membaca riwayat benchmark dan mencocokkan berdasarkan CPU serta RAM
  let records = [];
  if (fs.existsSync(OUTPUT_JSON_PATH)) {
    const content = fs.readFileSync(OUTPUT_JSON_PATH, "utf-8").trim();
    if (content) {
      const parsed = JSON.parse(content);
      if (Array.isArray(parsed)) {
        records = parsed;
      }
    }
  }

  let existingIndex = -1;
  for (let i = 0; i < records.length; i++) {
    const env = records[i]?.environment;
    if (
      env &&
      env.cpu === output.environment.cpu &&
      env.ramGB === output.environment.ramGB
    ) {
      existingIndex = i;
      break;
    }
  }

  if (existingIndex !== -1) {
    records[existingIndex] = output;
  } else {
    records.push(output);
  }

  fs.writeFileSync(OUTPUT_JSON_PATH, JSON.stringify(records, null, 2), "utf-8");
  console.log(
    `\nHasil JSON disimpan di: ${OUTPUT_JSON_PATH} (total perangkat: ${records.length}, CPU: ${output.environment.cpu}, RAM: ${output.environment.ramGB} GB)`,
  );

  generateAllCharts(output);
}

function generateAllCharts(output) {
  fs.mkdirSync(SCREENSHOTS_DIR, { recursive: true });
  const { sizes, results, breakEvenAnalysis } = output;
  const {
    n: beN,
    sortTimeMs,
    breakEvenQAverage,
    breakEvenQWorst,
    points,
  } = breakEvenAnalysis;

  // Menghasilkan 4 grafik PNG ke folder screenshots/
  const xLabels = sizes.map((n) => String(n));
  const minN = sizes[0];
  const maxN = sizes[sizes.length - 1];

  renderLineChartPng({
    outputPath: path.join(SCREENSHOTS_DIR, "05-grafik-best-case.png"),
    title: "Perbandingan Running Time — Best Case",
    subtitle: `Amazon Sales Dataset (n = ${minN} s.d. ${maxN}) · Pengukuran performance.now() (microsecond)`,
    xLabel: "Ukuran Data (n)",
    yLabel: "Waktu Eksekusi Rata-rata (µs)",
    xLabels,
    series: [
      {
        label: "Linear Search Iteratif — O(1)",
        color: "#ea580c",
        values: results.map((r) => r.best.linear.avgTimeUs),
        showPointLabels: true,
        autoAvoidOverlap: true,
      },
      {
        label: "Binary Search Rekursif — O(1)",
        color: "#2563eb",
        values: results.map((r) => r.best.binary.avgTimeUs),
        showPointLabels: true,
        autoAvoidOverlap: true,
      },
    ],
  });

  renderLineChartPng({
    outputPath: path.join(SCREENSHOTS_DIR, "06-grafik-average-case.png"),
    title: "Perbandingan Running Time — Average Case",
    subtitle:
      "Rata-rata seluruh n elemen subset Amazon Sales Dataset · performance.now() (microsecond)",
    xLabel: "Ukuran Data (n)",
    yLabel: "Waktu Eksekusi Rata-rata (µs)",
    xLabels,
    series: [
      {
        label: "Linear Search Iteratif — O(n)",
        color: "#ea580c",
        values: results.map((r) => r.average.linear.avgTimeUs),
        showPointLabels: true,
        labelOffsetY: -12,
      },
      {
        label: "Binary Search Rekursif — O(log n)",
        color: "#2563eb",
        values: results.map((r) => r.average.binary.avgTimeUs),
        showPointLabels: true,
        labelOffsetY: 18,
      },
    ],
  });

  renderLineChartPng({
    outputPath: path.join(SCREENSHOTS_DIR, "07-grafik-worst-case.png"),
    title: "Perbandingan Running Time — Worst Case (ID Tidak Ditemukan)",
    subtitle: `Amazon Sales Dataset (n = ${minN} s.d. ${maxN}) · performance.now() (microsecond)`,
    xLabel: "Ukuran Data (n)",
    yLabel: "Waktu Eksekusi Rata-rata (µs)",
    xLabels,
    series: [
      {
        label: "Linear Search Iteratif — O(n)",
        color: "#ea580c",
        values: results.map((r) => r.worst.linear.avgTimeUs),
        showPointLabels: true,
        labelOffsetY: -12,
      },
      {
        label: "Binary Search Rekursif — O(log n)",
        color: "#2563eb",
        values: results.map((r) => r.worst.binary.avgTimeUs),
        showPointLabels: true,
        labelOffsetY: -12,
      },
    ],
  });

  const lastQ = points[points.length - 1].q;
  renderLineChartPng({
    outputPath: path.join(
      SCREENSHOTS_DIR,
      "08-grafik-dengan-biaya-sorting.png",
    ),
    title: `Analisis Break-Even Point (n = ${beN}, Average Case)`,
    subtitle: `Memperhitungkan biaya Merge Sort awal (${sortTimeMs.toFixed(4)} ms) vs akumulasi q kali pencarian`,
    xLabel: "Jumlah Pencarian Kumulatif (q)",
    yLabel: "Total Waktu Kumulatif (ms)",
    xLabels: points.map((p) => `${p.q}`),
    series: [
      {
        label: "Linear Search Kumulatif (q × T_linear)",
        color: "#ea580c",
        values: points.map((p) => p.linearTotalMs),
        showPointLabels: false,
      },
      {
        label: "Merge Sort Awal + Binary Search (T_sort + q × T_binary)",
        color: "#2563eb",
        values: points.map((p) => p.binaryWithSortTotalMs),
        showPointLabels: false,
      },
    ],
    verticalMarker: breakEvenQAverage
      ? {
          fraction: breakEvenQAverage / lastQ,
          title: `Break-Even Point: q* ≈ ${breakEvenQAverage} pencarian`,
          detail: `T_sort = ${sortTimeMs.toFixed(3)} ms · Worst q* ≈ ${breakEvenQWorst}`,
        }
      : null,
  });

  console.log("4 grafik PNG berhasil dibuat di folder screenshots/!");
  console.log(
    `Break-Even Point (n=${beN}): Average Case q* ≈ ${breakEvenQAverage} pencarian | Worst Case q* ≈ ${breakEvenQWorst} pencarian`,
  );
}

if (process.argv.includes("--charts-only")) {
  const content = fs.readFileSync(OUTPUT_JSON_PATH, "utf-8").trim();
  const records = content ? JSON.parse(content) : [];
  if (!Array.isArray(records) || records.length === 0) {
    console.error("Data benchmark-results.json masih kosong.");
    process.exit(1);
  }
  const indexArg = process.argv.find((a) => a.startsWith("--index="));
  const idx = indexArg
    ? Number.parseInt(indexArg.slice("--index=".length), 10)
    : records.length - 1;
  const targetData = records[idx] || records[records.length - 1];
  generateAllCharts(targetData);
} else {
  runBenchmark();
}
