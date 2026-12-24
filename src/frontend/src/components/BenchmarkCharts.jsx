import React, { useState } from 'react';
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
} from 'chart.js';
import { Line } from 'react-chartjs-2';
import { BarChart3, Info, Monitor } from 'lucide-react';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler);

function buildLineOptions(title, xLabel, yLabel) {
  return {
    responsive: true,
    maintainAspectRatio: false,
    interaction: { mode: 'index', intersect: false },
    plugins: {
      legend: { position: 'top', labels: { usePointStyle: true, padding: 16 } },
      title: {
        display: true,
        text: title,
        font: { size: 15, weight: '600' },
        padding: { bottom: 14 },
        color: '#0f172a',
      },
    },
    scales: {
      x: {
        title: { display: true, text: xLabel, font: { weight: '600' } },
        grid: { color: '#f1f5f9' },
      },
      y: {
        beginAtZero: true,
        title: { display: true, text: yLabel, font: { weight: '600' } },
        grid: { color: '#e2e8f0' },
      },
    },
  };
}

export default function BenchmarkCharts({ benchmarkData }) {
  const records = Array.isArray(benchmarkData)
    ? benchmarkData
    : benchmarkData?.results
      ? [benchmarkData]
      : [];

  const [selectedIndex, setSelectedIndex] = useState(0);

  if (records.length === 0) {
    return (
      <div className="benchmark-empty">
        <BarChart3 size={40} />
        <h2>Data Benchmark Belum Tersedia</h2>
        <p>
          Jalankan perintah <code>npm run benchmark</code> dari root proyek untuk menjalankan pengukuran pada 20 ukuran data (100–1000).
        </p>
      </div>
    );
  }

  const safeIndex = selectedIndex < records.length ? selectedIndex : 0;
  const activeData = records[safeIndex];

  const labels = activeData.sizes.map((n) => `n = ${n}`);
  const rows = activeData.results;

  const makeCaseData = (caseKey) => ({
    labels,
    datasets: [
      {
        label: 'Linear Search (Iteratif)',
        data: rows.map((r) => Number(r[caseKey].linear.avgTimeUs.toFixed(3))),
        borderColor: '#ea580c',
        backgroundColor: 'rgba(234, 88, 12, 0.12)',
        borderWidth: 2.5,
        pointRadius: 4,
        tension: 0.2,
      },
      {
        label: 'Binary Search (Rekursif)',
        data: rows.map((r) => Number(r[caseKey].binary.avgTimeUs.toFixed(3))),
        borderColor: '#2563eb',
        backgroundColor: 'rgba(37, 99, 235, 0.12)',
        borderWidth: 2.5,
        pointRadius: 4,
        tension: 0.2,
      },
    ],
  });

  const breakEven = activeData.breakEvenAnalysis;
  const breakEvenChartData = {
    labels: breakEven.points.map((p) => `${p.q}x`),
    datasets: [
      {
        label: 'Total Waktu Linear Search (q × T_linear)',
        data: breakEven.points.map((p) => Number(p.linearTotalMs.toFixed(4))),
        borderColor: '#ea580c',
        backgroundColor: 'rgba(234, 88, 12, 0.10)',
        borderWidth: 2.5,
        pointRadius: 3.5,
        tension: 0.15,
      },
      {
        label: 'Total Waktu Merge Sort + Binary Search (T_sort + q × T_binary)',
        data: breakEven.points.map((p) => Number(p.binaryWithSortTotalMs.toFixed(4))),
        borderColor: '#2563eb',
        backgroundColor: 'rgba(37, 99, 235, 0.10)',
        borderWidth: 2.5,
        pointRadius: 3.5,
        tension: 0.15,
      },
    ],
  };

  return (
    <div className="benchmark-page">
      {records.length > 0 && (
        <div className="machine-switcher">
          <span className="machine-switcher-label">
            <Monitor size={15} /> Perangkat Pengujian:
          </span>
          <div className="machine-pills">
            {records.map((entry, idx) => (
              <button
                key={`${entry.environment?.cpu}-${entry.environment?.ramGB}-${idx}`}
                type="button"
                className={`machine-pill ${safeIndex === idx ? 'active' : ''}`}
                onClick={() => setSelectedIndex(idx)}
              >
                {entry.environment?.cpu || `Perangkat #${idx + 1}`} ({entry.environment?.ramGB} GB)
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="benchmark-summary-banner">
        <Info size={20} />
        <div>
          <h3>
            Hasil Benchmark Aktual — {activeData.environment?.cpu || 'Node.js'} ({activeData.environment?.ramGB} GB RAM)
          </h3>
          <p>
            Diuji pada <strong>{activeData.sizes.length} ukuran data</strong> (n ={' '}
            {activeData.sizes[0]} s.d. {activeData.sizes[activeData.sizes.length - 1]}) dari dataset asli{' '}
            <code>amazon.csv</code>. Pada <strong>n = {breakEven.n}</strong> (Average Case), biaya Merge Sort awal sebesar{' '}
            <strong>{breakEven.sortTimeMs.toFixed(4)} ms</strong> sudah tertutupi mulai{' '}
            <strong>q ≈ {breakEven.breakEvenQAverage} pencarian</strong> (Worst Case:{' '}
            <strong>q ≈ {breakEven.breakEvenQWorst} pencarian</strong>).
          </p>
        </div>
      </div>

      <div className="charts-grid">
        <div className="chart-card">
          <div className="chart-container">
            <Line
              data={makeCaseData('best')}
              options={buildLineOptions(
                'Best Case — Running Time vs Ukuran Data (n)',
                'Ukuran Data (n)',
                'Waktu Eksekusi (µs)'
              )}
            />
          </div>
        </div>

        <div className="chart-card">
          <div className="chart-container">
            <Line
              data={makeCaseData('average')}
              options={buildLineOptions(
                'Average Case — Running Time vs Ukuran Data (n)',
                'Ukuran Data (n)',
                'Waktu Eksekusi (µs)'
              )}
            />
          </div>
        </div>

        <div className="chart-card">
          <div className="chart-container">
            <Line
              data={makeCaseData('worst')}
              options={buildLineOptions(
                'Worst Case — Running Time vs Ukuran Data (n)',
                'Ukuran Data (n)',
                'Waktu Eksekusi (µs)'
              )}
            />
          </div>
        </div>

        <div className="chart-card">
          <div className="chart-container">
            <Line
              data={breakEvenChartData}
              options={buildLineOptions(
                `Break-Even Point (n = ${breakEven.n}, Average Case): Biaya Sorting Awal`,
                'Jumlah Pencarian Kumulatif (q)',
                'Total Waktu Kumulatif (ms)'
              )}
            />
          </div>
        </div>
      </div>

      <div className="benchmark-table-card">
        <h3>Tabel Ringkasan Pengukuran (Worst Case & Merge Sort)</h3>
        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th>Ukuran (n)</th>
                <th>Linear Langkah (Worst)</th>
                <th>Linear Waktu (µs)</th>
                <th>Binary Langkah (Worst)</th>
                <th>Binary Waktu (µs)</th>
                <th>Merge Sort Waktu (ms)</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.n}>
                  <td><strong>{r.n}</strong></td>
                  <td>{r.worst.linear.comparisons}</td>
                  <td>{r.worst.linear.avgTimeUs.toFixed(3)}</td>
                  <td>{r.worst.binary.comparisons}</td>
                  <td>{r.worst.binary.avgTimeUs.toFixed(3)}</td>
                  <td>{r.mergeSort.avgTimeMs.toFixed(4)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
