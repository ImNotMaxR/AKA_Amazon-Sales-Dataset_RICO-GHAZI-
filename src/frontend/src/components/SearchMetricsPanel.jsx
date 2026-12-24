import React, { useState } from "react";
import {
  Activity,
  ArrowLeftRight,
  CheckCircle2,
  Clock,
  Cpu,
  ExternalLink,
  ImageOff,
  Layers,
  Star,
  XCircle,
} from "lucide-react";

export default function SearchMetricsPanel({
  result,
  onCompareOther,
  onClose,
}) {
  const [imgError, setImgError] = useState(false);

  if (!result) return null;

  const otherAlgoKey = result.algorithmKey === "linear" ? "binary" : "linear";
  const otherAlgoLabel =
    otherAlgoKey === "binary"
      ? "Binary Search (Rekursif)"
      : "Linear Search (Iteratif)";

  const formatTime = (ms) => {
    if (ms < 1) {
      return `${(ms * 1000).toFixed(2)} µs`;
    }
    return `${ms.toFixed(4)} ms`;
  };

  return (
    <section
      className={`metrics-panel ${result.found ? "status-found" : "status-not-found"}`}
    >
      <div className="metrics-panel-header">
        <div className="status-group">
          {result.found ? (
            <CheckCircle2 size={22} className="icon-found" />
          ) : (
            <XCircle size={22} className="icon-not-found" />
          )}
          <div>
            <h2>
              {result.found ? "Produk Ditemukan" : "Produk Tidak Ditemukan"} —{" "}
              <code className="query-code">{result.query}</code>
            </h2>
            <p className="status-subtitle">
              Dieksekusi melalui <strong>Strategy Pattern</strong> (
              <code>ProductSearchContext</code>) pada{" "}
              <strong>{result.datasetSize.toLocaleString("id-ID")}</strong>{" "}
              produk unik.
            </p>
          </div>
        </div>

        <div className="metrics-header-actions">
          <button
            type="button"
            className="btn-compare"
            onClick={() => onCompareOther(result.query, otherAlgoKey)}
          >
            <ArrowLeftRight size={15} /> Uji ID Sama dengan {otherAlgoLabel}
          </button>
          <button type="button" className="btn-dismiss" onClick={onClose}>
            Tutup
          </button>
        </div>
      </div>

      {/* 4 Kartu Metrik Algoritma */}
      <div className="metrics-grid">
        <div className="metric-box">
          <div className="metric-label">
            <Cpu size={15} /> Algoritma Aktif
          </div>
          <div className="metric-value-sm">{result.algorithmName}</div>
          <div className="metric-sub">
            Best: {result.complexity?.best} · Avg: {result.complexity?.average}{" "}
            · Worst: {result.complexity?.worst}
          </div>
        </div>

        <div className="metric-box metric-highlight">
          <div className="metric-label">
            <Activity size={15} /> Jumlah Langkah / Perbandingan
          </div>
          <div className="metric-value">
            {result.comparisons.toLocaleString("id-ID")}
          </div>
          <div className="metric-sub">
            {result.found
              ? `Ditemukan pada indeks #${result.index}`
              : "Seluruh ruang pencarian diperiksa"}
          </div>
        </div>

        <div className="metric-box">
          <div className="metric-label">
            <Clock size={15} /> Waktu Eksekusi Murni
          </div>
          <div className="metric-value">
            {formatTime(result.executionTimeMs)}
          </div>
        </div>

        <div className="metric-box">
          <div className="metric-label">
            <Layers size={15} />{" "}
            {result.requiresSorted
              ? "Prasyarat & Pre-Sorting"
              : "Sifat Eksekusi"}
          </div>
          <div className="metric-value-sm">
            {result.requiresSorted
              ? "Rekursif (Data Terurut)"
              : "Iteratif (Tanpa Sorting)"}
          </div>
          <div className="metric-sub">
            {result.initialSort
              ? `Merge Sort awal: ${result.initialSort.executionTimeMs.toFixed(3)} ms (${result.initialSort.comparisons.toLocaleString("id-ID")} perbandingan)`
              : "Langsung memindai array asli tanpa biaya sorting awal"}
          </div>
        </div>
      </div>

      {/* Detail Produk jika Ditemukan */}
      {result.found && result.product ? (
        <div className="found-product-detail">
          <div className="found-img-wrap">
            {!imgError && result.product.img_link ? (
              <img
                src={result.product.img_link}
                alt={result.product.product_name}
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
              />
            ) : (
              <div className="image-fallback">
                <ImageOff size={28} />
                <span>Gambar tidak tersedia</span>
              </div>
            )}
          </div>

          <div className="found-info">
            <div className="found-badges">
              <span className="badge-id">{result.product.product_id}</span>
              <span className="badge-cat">
                {result.product.main_category_label}
              </span>
              <span className="badge-rating">
                <Star size={13} className="star-filled" />{" "}
                {result.product.rating}
              </span>
            </div>
            <h3>{result.product.product_name}</h3>
            <p className="found-category-path">
              <strong>Hierarki Kategori:</strong>{" "}
              {result.product.category.split("|").join(" › ")}
            </p>
            <div className="found-footer">
              <div>
                <span className="price-label">Actual Price</span>
                <div className="found-price">{result.product.actual_price}</div>
              </div>
              {result.product.product_link && (
                <a
                  href={result.product.product_link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-open-amazon"
                >
                  Lihat di Amazon <ExternalLink size={15} />
                </a>
              )}
            </div>
          </div>
        </div>
      ) : (
        <div className="not-found-box">
          <p>
            Tidak ada produk dengan <code>product_id</code>{" "}
            <strong>&ldquo;{result.query}&rdquo;</strong> di dalam dataset.
            Pastikan ID produk benar (format ASIN 10 karakter seperti{" "}
            <code>B07JW9H4J1</code>) atau klik tombol{" "}
            <strong>&ldquo;Cari ID Ini&rdquo;</strong> pada salah satu kartu
            produk di bawah.
          </p>
        </div>
      )}
    </section>
  );
}
