import React, { useMemo, useState } from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";
import { Line } from "react-chartjs-2";
import {
  BarChart3,
  Monitor,
  Scale,
  Table2,
  TrendingUp,
} from "lucide-react";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
);

const COLOR_LINEAR = "#7c4d1f";
const COLOR_BINARY = "#504060";
const COLOR_GRID = "#ebe3d9";
const COLOR_TICK = "#6e6357";

const CASE_COMPLEXITY = {
  best: { linear: "O(1)", binary: "O(1)", notation: "Big-O" },
  average: { linear: "Θ(n)", binary: "Θ(log n)", notation: "Big-Theta" },
  worst: { linear: "Ω(n)", binary: "Ω(log n)", notation: "Big-Omega" },
};

function formatUs(value) {
  if (!Number.isFinite(value)) return "-";
  if (value > 0 && value < 0.01) return "< 0,01";
  return value.toFixed(2).replace(".", ",");
}

function formatMs(value, decimals = 4) {
  if (!Number.isFinite(value)) return "-";
  return value.toFixed(decimals).replace(".", ",");
}

// Hitung titik potong Break Even Point antara Linear tanpa sort dan Binary + Merge Sort
function computeBreakEvenSeries(row, caseKey) {
  const sortMs = row.mergeSort?.avgTimeMs || 0;
  const linMs = row[caseKey]?.linear?.avgTimeMs || 0;
  const binMs = row[caseKey]?.binary?.avgTimeMs || 0;
  const diff = linMs - binMs;

  const hasBreakEven = diff > 0 && sortMs > 0;
  const breakEvenK = hasBreakEven ? Math.ceil(sortMs / diff) : null;

  const rawMaxK = hasBreakEven ? Math.ceil(breakEvenK * 1.18) : 150;
  const stepCount = 6;
  const niceStep = hasBreakEven
    ? Math.max(5, Math.ceil(rawMaxK / stepCount / 5) * 5)
    : 25;
  const maxK = niceStep * stepCount;

  const points = [];
  for (let i = 0; i <= stepCount; i++) {
    const k = i * niceStep;
    points.push({
      k,
      linearTotalMs: Number((k * linMs).toFixed(4)),
      binaryWithSortTotalMs: Number((sortMs + k * binMs).toFixed(4)),
    });
  }

  return {
    n: row.n,
    sortMs,
    hasBreakEven,
    breakEvenK,
    points,
    linMs,
    binMs,
  };
}

// Plugin Chart.js buat gambar garis putus-putus vertikal dan label k tepat di titik BEP
function createBepMarkerPlugin(breakEvenK, maxK) {
  return {
    id: "bepVerticalMarker",
    afterDatasetsDraw(chart) {
      if (!breakEvenK || !maxK) return;
      const { ctx, chartArea, scales } = chart;
      if (!chartArea || !scales?.x) return;

      const fraction = breakEvenK / maxK;
      if (fraction < 0 || fraction > 1) return;

      const xPos = chartArea.left + fraction * (chartArea.right - chartArea.left);

      ctx.save();
      ctx.beginPath();
      ctx.setLineDash([4, 4]);
      ctx.strokeStyle = "#b8a895";
      ctx.lineWidth = 1.2;
      ctx.moveTo(xPos, chartArea.top + 8);
      ctx.lineTo(xPos, chartArea.bottom);
      ctx.stroke();
      ctx.setLineDash([]);

      const label = `k = ${breakEvenK.toLocaleString("id-ID")}`;
      ctx.font = '600 12px "Inter", system-ui, sans-serif';
      const textWidth = ctx.measureText(label).width;
      const padX = 10;
      const boxW = textWidth + padX * 2;
      const boxH = 26;
      const boxX = Math.min(
        Math.max(xPos - boxW / 2, chartArea.left),
        chartArea.right - boxW,
      );
      const boxY = Math.max(chartArea.top - 12, 2);

      ctx.fillStyle = "#f9f3ec";
      ctx.strokeStyle = "#dfd2c3";
      ctx.lineWidth = 1;
      ctx.beginPath();
      if (ctx.roundRect) {
        ctx.roundRect(boxX, boxY, boxW, boxH, 6);
      } else {
        ctx.rect(boxX, boxY, boxW, boxH);
      }
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = "#0d0a05";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(label, boxX + boxW / 2, boxY + boxH / 2 + 0.5);
      ctx.restore();
    },
  };
}

function buildTimeChartOptions(yUnitLabel, xLabel) {
  return {
    responsive: true,
    maintainAspectRatio: false,
    interaction: { mode: "index", intersect: false },
    plugins: {
      legend: { display: false },
      title: { display: false },
      tooltip: {
        backgroundColor: "#0d0a05",
        titleFont: { family: "Inter, sans-serif", size: 12, weight: "600" },
        bodyFont: { family: "JetBrains Mono, monospace", size: 12 },
        padding: 10,
        cornerRadius: 8,
      },
    },
    layout: {
      padding: { top: 24, right: 12, bottom: 4, left: 4 },
    },
    scales: {
      x: {
        title: {
          display: true,
          text: xLabel,
          color: COLOR_TICK,
          font: { family: "Inter, sans-serif", size: 12, weight: "500" },
          padding: { top: 8 },
        },
        ticks: {
          color: COLOR_TICK,
          font: { family: "Inter, sans-serif", size: 11 },
        },
        grid: { display: false },
        border: { color: "#dfd2c3" },
      },
      y: {
        beginAtZero: true,
        title: {
          display: true,
          text: yUnitLabel,
          color: COLOR_TICK,
          font: { family: "Inter, sans-serif", size: 11.5, weight: "500" },
        },
        ticks: {
          color: COLOR_TICK,
          font: { family: "Inter, sans-serif", size: 11 },
          callback: (val) =>
            Number(val).toFixed(yUnitLabel.includes("ms") ? 2 : val < 0.1 ? 3 : 2).replace(".", ","),
        },
        grid: {
          color: COLOR_GRID,
          borderDash: [3, 3],
        },
        border: { display: false },
      },
    },
  };
}

function MethodologyAdrCard({ datasetRangeLabel }) {
  return (
    <section className="methodology-card">
      <div className="methodology-header">
        <Scale size={16} className="methodology-icon" />
        <h3>Metodologi &amp; mini ADR</h3>
      </div>

      <div className="methodology-grid">
        <div className="methodology-col">
          <h4>Definisi kasus uji</h4>
          <p>
            <strong>Best (Notasi Big-O, O):</strong> target di baris pertama
            untuk Linear dan di indeks tengah setelah sorting untuk Binary;
            keduanya cukup satu pemeriksaan.
          </p>
          <p>
            <strong>Average (Notasi Big-Theta, Θ):</strong> pengujian merata
            terhadap seluruh elemen subset agar hasil tidak bergantung pada satu
            lokasi saja.
          </p>
          <p>
            <strong>Worst (Notasi Big-Omega, Ω):</strong> ID absen yang tidak
            terdapat di sampel; Linear memeriksa seluruh baris dan Binary
            membagi rentang hingga habis.
          </p>
          <p className="methodology-note">
            Seluruh ukuran data uji ({datasetRangeLabel}) diambil langsung dari
            data unik asli Amazon Sales Dataset (<code>amazon.csv</code>).
          </p>
        </div>

        <div className="methodology-col">
          <h4>ADR 01: Memilih strategi pencarian</h4>
          <p>
            Pakai <strong>Linear</strong> untuk pencarian sesekali atau data
            yang sering berubah; tidak perlu mengurutkan lebih dulu.
          </p>
          <p>
            Pakai <strong>Binary</strong> untuk banyak pencarian pada data
            terurut yang sama, jika penghematan per pencarian menutup biaya
            Merge Sort.
          </p>
          <p>
            Ambang:{" "}
            <strong>
              k = ⌈biaya sorting ÷ (waktu Linear − waktu Binary)⌉
            </strong>
            . Jika Binary tidak lebih cepat, tidak ada Break Even Point.
          </p>
          <p className="methodology-note">
            Kedua strategi mengikuti kontrak <code>SearchInterface</code>{" "}
            (Strategy Pattern). Hasil waktu dipengaruhi perangkat dan beban
            sistem.
          </p>
        </div>
      </div>
    </section>
  );
}

export default function BenchmarkCharts({
  benchmarkData,
  activeView = "chart",
  onChangeView,
}) {
  const records = Array.isArray(benchmarkData)
    ? benchmarkData
    : benchmarkData?.results
      ? [benchmarkData]
      : [];

  const [selectedIndex, setSelectedIndex] = useState(0);
  const [selectedCase, setSelectedCase] = useState("average");
  const [localView, setLocalView] = useState("chart");

  const currentView = onChangeView ? activeView : localView;
  const setCurrentView = onChangeView || setLocalView;

  const safeIndex = selectedIndex < records.length ? selectedIndex : 0;
  const activeData = records[safeIndex];

  // Hitung ulang kurva Break Even Point waktu perangkat atau kasus uji berubah
  const bepAnalysis = useMemo(() => {
    if (!activeData?.results?.length) return null;
    const lastRow = activeData.results[activeData.results.length - 1];
    return computeBreakEvenSeries(lastRow, selectedCase);
  }, [activeData, selectedCase]);

  const bepPlugins = useMemo(() => {
    if (!bepAnalysis?.hasBreakEven) return [];
    const maxK = bepAnalysis.points[bepAnalysis.points.length - 1]?.k || 0;
    return [createBepMarkerPlugin(bepAnalysis.breakEvenK, maxK)];
  }, [bepAnalysis]);

  if (records.length === 0) {
    return (
      <div className="benchmark-page">
        <div className="page-header-row">
          <div>
            <h1 className="page-title">Running time</h1>
            <p className="page-subtitle">
              Laporan perbandingan Linear dan Binary Search.
            </p>
          </div>
        </div>

        <div className="benchmark-empty">
          <BarChart3 size={34} />
          <h2>Data benchmark belum tersedia</h2>
          <p>
            Jalankan perintah <code>npm run benchmark</code> dari root proyek
            untuk menjalankan pengukuran pada 20 ukuran data asli (114–988).
          </p>
        </div>

        <MethodologyAdrCard datasetRangeLabel="rentang n = 100–1.000" />
      </div>
    );
  }

  const rows = activeData.results;
  const labels = rows.map((r) => r.n.toLocaleString("id-ID"));
  const minN = activeData.sizes[0];
  const maxN = activeData.sizes[activeData.sizes.length - 1];
  const datasetRangeLabel = `${activeData.sizes.length} ukuran data (${minN}–${maxN.toLocaleString("id-ID")})`;

  const caseChartData = {
    labels,
    datasets: [
      {
        label: `Linear iteratif ${CASE_COMPLEXITY[selectedCase].linear}`,
        data: rows.map((r) => Number(r[selectedCase].linear.avgTimeUs.toFixed(4))),
        borderColor: COLOR_LINEAR,
        backgroundColor: COLOR_LINEAR,
        borderWidth: 2,
        pointRadius: 3.5,
        pointHoverRadius: 5,
        pointStyle: "circle",
        tension: 0,
      },
      {
        label: `Binary rekursif ${CASE_COMPLEXITY[selectedCase].binary}`,
        data: rows.map((r) => Number(r[selectedCase].binary.avgTimeUs.toFixed(4))),
        borderColor: COLOR_BINARY,
        backgroundColor: COLOR_BINARY,
        borderWidth: 2,
        borderDash: [5, 4],
        pointRadius: 3.5,
        pointHoverRadius: 5,
        pointStyle: "rect",
        tension: 0,
      },
    ],
  };

  const bepChartData = bepAnalysis
    ? {
        labels: bepAnalysis.points.map((p) => p.k.toLocaleString("id-ID")),
        datasets: [
          {
            label: "Linear iteratif tanpa sorting",
            data: bepAnalysis.points.map((p) => p.linearTotalMs),
            borderColor: COLOR_LINEAR,
            backgroundColor: COLOR_LINEAR,
            borderWidth: 2,
            pointRadius: 3.5,
            pointHoverRadius: 5,
            pointStyle: "circle",
            tension: 0,
          },
          {
            label: "Binary rekursif dengan Merge Sort",
            data: bepAnalysis.points.map((p) => p.binaryWithSortTotalMs),
            borderColor: COLOR_BINARY,
            backgroundColor: COLOR_BINARY,
            borderWidth: 2,
            borderDash: [5, 4],
            pointRadius: 3.5,
            pointHoverRadius: 5,
            pointStyle: "rect",
            tension: 0,
          },
        ],
      }
    : null;

  return (
    <div className="benchmark-page">
      <div className="page-header-row">
        <div>
          <h1 className="page-title">Running time</h1>
          <p className="page-subtitle">
            Laporan perbandingan Linear dan Binary Search.
          </p>
        </div>

        {records.length > 1 && (
          <div className="machine-switcher">
            <Monitor size={14} />
            <select
              className="machine-select"
              value={safeIndex}
              onChange={(e) => setSelectedIndex(Number(e.target.value))}
              aria-label="Pilih Perangkat Pengujian"
            >
              {records.map((entry, idx) => (
                <option
                  key={`${entry.environment?.cpu}-${entry.environment?.ramGB}-${idx}`}
                  value={idx}
                >
                  {entry.environment?.cpu || `Perangkat #${idx + 1}`} (
                  {entry.environment?.ramGB} GB)
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      {/* Ringkasan Metadata Benchmark */}
      <div className="benchmark-meta-strip">
        <div className="benchmark-meta-left">
          <span>
            <strong>{activeData.sizes.length}</strong> ukuran data ({minN}–
            {maxN.toLocaleString("id-ID")})
          </span>
          <span>
            <strong>3</strong> kasus uji
          </span>
          <span>
            <strong>2</strong> algoritma
          </span>
        </div>
        <div className="benchmark-meta-right">
          Node.js / Median {activeData.config?.trials || 9} trial ×{" "}
          {(activeData.config?.bestWorstRepetitionsPerTrial || 8000).toLocaleString("id-ID")}{" "}
          pencarian
          {activeData.environment?.cpu ? ` · ${activeData.environment.cpu}` : ""}
        </div>
      </div>

      {/* Underline Sub-Tabs: Grafik | Tabel | Break Even Point */}
      <div className="report-tabs" role="tablist" aria-label="Tampilan Laporan">
        <button
          type="button"
          role="tab"
          aria-selected={currentView === "chart"}
          className={`report-tab ${currentView === "chart" ? "active" : ""}`}
          onClick={() => setCurrentView("chart")}
        >
          <TrendingUp size={15} />
          <span>Grafik</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={currentView === "table"}
          className={`report-tab ${currentView === "table" ? "active" : ""}`}
          onClick={() => setCurrentView("table")}
        >
          <Table2 size={15} />
          <span>Tabel</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={currentView === "breakeven"}
          className={`report-tab ${currentView === "breakeven" ? "active" : ""}`}
          onClick={() => setCurrentView("breakeven")}
        >
          <Scale size={15} />
          <span>Break Even Point</span>
        </button>
      </div>

      {currentView === "chart" && (
        <section className="report-section">
          <div className="report-section-header">
            <div>
              <h2>Waktu eksekusi menurut ukuran data</h2>
              <p>
                Kedua algoritma memakai skala waktu yang sama, tanpa menghitung
                biaya Merge Sort.
              </p>
            </div>

            <div className="segmented-control" role="group" aria-label="Pilih Kasus Uji">
              {[
                { key: "best", label: "Best" },
                { key: "average", label: "Average" },
                { key: "worst", label: "Worst" },
              ].map((item) => (
                <button
                  key={item.key}
                  type="button"
                  className={`segmented-btn ${selectedCase === item.key ? "active" : ""}`}
                  onClick={() => setSelectedCase(item.key)}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <div className="report-chart-card">
            <div className="chart-canvas-wrap">
              <Line
                data={caseChartData}
                options={buildTimeChartOptions(
                  "Waktu eksekusi (µs)",
                  "Ukuran data (n)",
                )}
              />
            </div>

            <div className="custom-chart-legend">
              <div className="legend-item">
                <span className="legend-marker marker-linear" />
                <strong>Linear iteratif</strong>
                <span className="legend-complexity">
                  {CASE_COMPLEXITY[selectedCase].linear} ·{" "}
                  {CASE_COMPLEXITY[selectedCase].notation}
                </span>
              </div>
              <div className="legend-item">
                <span className="legend-marker marker-binary" />
                <strong>Binary rekursif</strong>
                <span className="legend-complexity">
                  {CASE_COMPLEXITY[selectedCase].binary} ·{" "}
                  {CASE_COMPLEXITY[selectedCase].notation}
                </span>
              </div>
            </div>
          </div>
        </section>
      )}

      {currentView === "table" && (
        <section className="report-section">
          <div className="report-section-header">
            <div>
              <h2>Perbandingan tiga kasus uji</h2>
              <p>
                Kompleksitas teoretis per kasus, tanpa biaya Merge Sort.
              </p>
            </div>
          </div>

          <div className="report-table-card">
            <div className="table-scroll">
              <table className="grouped-benchmark-table">
                <thead>
                  <tr>
                    <th rowSpan={2} className="th-size">
                      Ukuran
                      <br />
                      (n)
                    </th>
                    <th colSpan={2} className="th-group">
                      Best case (Big-O)
                    </th>
                    <th colSpan={2} className="th-group">
                      Average case (Big-Theta)
                    </th>
                    <th colSpan={2} className="th-group">
                      Worst case (Big-Omega)
                    </th>
                  </tr>
                  <tr>
                    <th className="th-sub">
                      Linear (µs)
                      <span className="th-theta">O(1)</span>
                    </th>
                    <th className="th-sub th-divider">
                      Binary (µs)
                      <span className="th-theta">O(1)</span>
                    </th>
                    <th className="th-sub">
                      Linear (µs)
                      <span className="th-theta">Θ(n)</span>
                    </th>
                    <th className="th-sub th-divider">
                      Binary (µs)
                      <span className="th-theta">Θ(log n)</span>
                    </th>
                    <th className="th-sub">
                      Linear (µs)
                      <span className="th-theta">Ω(n)</span>
                    </th>
                    <th className="th-sub">
                      Binary (µs)
                      <span className="th-theta">Ω(log n)</span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((r) => (
                    <tr key={r.n}>
                      <td className="td-size">
                        <strong>{r.n.toLocaleString("id-ID")}</strong>
                      </td>
                      <td className="td-num">{formatUs(r.best.linear.avgTimeUs)}</td>
                      <td className="td-num td-divider">
                        {formatUs(r.best.binary.avgTimeUs)}
                      </td>
                      <td className="td-num">
                        {formatUs(r.average.linear.avgTimeUs)}
                      </td>
                      <td className="td-num td-divider">
                        {formatUs(r.average.binary.avgTimeUs)}
                      </td>
                      <td className="td-num">
                        {formatUs(r.worst.linear.avgTimeUs)}
                      </td>
                      <td className="td-num">
                        {formatUs(r.worst.binary.avgTimeUs)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}

      {currentView === "breakeven" && bepAnalysis && bepChartData && (
        <section className="report-section">
          <div className="report-section-header">
            <div>
              <h2>Break Even Point</h2>
              <p>
                n = {bepAnalysis.n.toLocaleString("id-ID")} / Merge Sort{" "}
                {formatMs(bepAnalysis.sortMs)} ms
              </p>
            </div>

            <div className="segmented-control" role="group" aria-label="Pilih Kasus BEP">
              {[
                { key: "best", label: "Best" },
                { key: "average", label: "Average" },
                { key: "worst", label: "Worst" },
              ].map((item) => (
                <button
                  key={item.key}
                  type="button"
                  className={`segmented-btn ${selectedCase === item.key ? "active" : ""}`}
                  onClick={() => setSelectedCase(item.key)}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <div className="report-chart-card report-bep-card">
            <div className="bep-callout">
              {bepAnalysis.hasBreakEven ? (
                <span>
                  Biaya sorting tertutup pada{" "}
                  <strong>
                    {bepAnalysis.breakEvenK.toLocaleString("id-ID")} pencarian
                  </strong>
                  .
                </span>
              ) : (
                <span>
                  Tidak ada Break Even Point: Binary tidak lebih cepat pada
                  pengukuran ini.
                </span>
              )}
            </div>

            <div className="chart-canvas-wrap">
              <Line
                key={`bep-${safeIndex}-${selectedCase}`}
                data={bepChartData}
                options={buildTimeChartOptions(
                  "Total waktu (ms)",
                  "Jumlah pencarian (k)",
                )}
                plugins={bepPlugins}
              />
            </div>

            <div className="custom-chart-legend">
              <div className="legend-item">
                <span className="legend-marker marker-linear" />
                <strong>Linear iteratif</strong>
                <span className="legend-complexity">tanpa sorting</span>
              </div>
              <div className="legend-item">
                <span className="legend-marker marker-binary" />
                <strong>Binary rekursif</strong>
                <span className="legend-complexity">dengan Merge Sort</span>
              </div>
            </div>
          </div>
        </section>
      )}

      <MethodologyAdrCard datasetRangeLabel={datasetRangeLabel} />
    </div>
  );
}
