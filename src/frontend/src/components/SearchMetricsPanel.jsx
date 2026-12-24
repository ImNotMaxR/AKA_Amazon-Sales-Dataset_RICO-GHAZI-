import React, { useEffect, useState } from "react";
import {
  ArrowLeftRight,
  Check,
  ExternalLink,
  ImageOff,
  Search,
  ShoppingBag,
  X,
} from "lucide-react";

// Format waktu eksekusi ke µs kalau di bawah 1 ms biar angkanya gampang dibaca
function formatExecutionTime(ms) {
  const safeMs = Number.isFinite(Number(ms)) ? Number(ms) : 0;
  if (safeMs < 1) {
    const us = safeMs * 1000;
    if (us < 0.01) {
      return { value: "< 0,01", unit: "µs" };
    }
    return { value: us.toFixed(2).replace(".", ","), unit: "µs" };
  }
  return { value: safeMs.toFixed(4).replace(".", ","), unit: "ms" };
}

// Mapping simbol notasi kompleksitas sesuai aturan Best (Big-O), Average (Big-Theta), Worst (Big-Omega)
function getTheoreticalComplexity(result, mode = "case") {
  if (!result?.complexity) return "-";
  if (mode === "worst") {
    const val = (result.complexity.worst || "-").replace("O(", "Ω(");
    return val === "-" ? "-" : `${val} (Big-Omega)`;
  }
  if (result.comparisons === 1 && result.found) {
    const val = result.complexity.best || "-";
    return val === "-" ? "-" : `${val} (Big-O)`;
  }
  if (!result.found) {
    const val = (result.complexity.worst || "-").replace("O(", "Ω(");
    return val === "-" ? "-" : `${val} (Big-Omega)`;
  }
  const val = (result.complexity.average || "-").replace("O(", "Θ(");
  return val === "-" ? "-" : `${val} (Big-Theta)`;
}

function formatAlgorithmShort(result) {
  if (result?.algorithmKey === "linear") return "Linear iteratif";
  if (result?.algorithmKey === "binary") return "Binary rekursif";
  return result?.algorithmName || "-";
}

/**
 * SearchMetricsPanel
 * Menampilkan ringkasan hasil pengujian:
 * - variant="inline": kartu tunggal pada halaman Uji cepat
 * - variant="detail": halaman 2 kolom "Detail Hasil Pencarian" dari Katalog
 */
export default function SearchMetricsPanel({
  result,
  onCompareOther,
  onClose,
  scenarioLabel = "",
  showEmptyState = false,
  variant = "inline",
}) {
  const [imgError, setImgError] = useState(false);

  // Reset status error gambar tiap kali produk hasil pencarian berganti
  useEffect(() => {
    setImgError(false);
  }, [result?.product?.product_id, result?.product?.img_link]);

  if (!result) {
    if (!showEmptyState) return null;
    return (
      <section className="result-card result-card-empty">
        <div className="result-card-header">
          <div className="result-header-title">
            <Search size={15} className="result-icon-muted" />
            <span>Hasil pengujian</span>
          </div>
        </div>
        <div className="result-empty-body">
          Pilih Linear atau Binary pada salah satu skenario untuk melihat
          hasilnya di sini.
        </div>
      </section>
    );
  }

  const isFound = Boolean(result.found);
  const comparisonsCount = Number.isFinite(Number(result.comparisons))
    ? Number(result.comparisons)
    : 0;
  const datasetSizeCount = Number.isFinite(Number(result.datasetSize))
    ? Number(result.datasetSize)
    : 0;
  const indexVal = Number.isFinite(Number(result.index)) ? Number(result.index) : -1;

  const otherAlgoKey = result.algorithmKey === "linear" ? "binary" : "linear";
  const otherAlgoLabel =
    otherAlgoKey === "binary" ? "Binary Search" : "Linear Search";

  const time = formatExecutionTime(result.executionTimeMs);
  const formattedRating =
    isFound &&
    result.product &&
    Number.isFinite(Number(result.product.rating))
      ? Number(result.product.rating).toFixed(1).replace(".", ",")
      : result.product?.rating;

  const caseComplexityLabel = getTheoreticalComplexity(result, "case");
  const worstComplexityLabel = getTheoreticalComplexity(result, "worst");

  if (variant === "detail") {
    return (
      <div className="detail-result-grid">
        {/* Kolom Kiri: Ringkasan pengujian */}
        <section className="detail-card">
          <div className="detail-card-header">
            <div className="detail-card-title">
              <Search size={15} className="detail-card-icon" />
              <h2>Ringkasan pengujian</h2>
            </div>

            {onCompareOther && (
              <button
                type="button"
                className="result-action-btn"
                onClick={() => onCompareOther(result.query, otherAlgoKey)}
                title={`Uji ID yang sama dengan ${otherAlgoLabel}`}
              >
                <ArrowLeftRight size={13} />
                <span>Uji {otherAlgoLabel}</span>
              </button>
            )}
          </div>

          <div className="detail-card-body">
            <div className="detail-status-row">
              <span
                className={`detail-status-pill ${isFound ? "pill-found" : "pill-not-found"}`}
              >
                {isFound ? <Check size={13} /> : <X size={13} />}
                <span>{isFound ? "Ditemukan" : "Tidak ditemukan"}</span>
              </span>
              <code className="detail-product-id">{result.query}</code>
            </div>

            <div className="detail-kpi-grid">
              <div className="detail-kpi-item">
                <span className="detail-kpi-label">Jumlah perbandingan</span>
                <div className="detail-kpi-value">
                  {comparisonsCount.toLocaleString("id-ID")}
                </div>
              </div>

              <div className="detail-kpi-item">
                <span className="detail-kpi-label">Waktu eksekusi</span>
                <div className="detail-kpi-value">
                  {time.value}{" "}
                  <span className="detail-kpi-unit">{time.unit}</span>
                </div>
              </div>
            </div>

            <div className="detail-meta-grid">
              <div className="detail-meta-item">
                <span className="detail-meta-key">Algoritma</span>
                <strong className="detail-meta-val">
                  {formatAlgorithmShort(result)}
                </strong>
              </div>
              <div className="detail-meta-item">
                <span className="detail-meta-key">Batas worst case</span>
                <strong className="detail-meta-val">
                  {worstComplexityLabel}
                </strong>
              </div>

              <div className="detail-meta-item">
                <span className="detail-meta-key">Indeks</span>
                <strong className="detail-meta-val">
                  {isFound ? indexVal : -1}
                </strong>
              </div>
              <div className="detail-meta-item">
                <span className="detail-meta-key">Ukuran sampel (n)</span>
                <strong className="detail-meta-val">
                  {datasetSizeCount.toLocaleString("id-ID")}
                </strong>
              </div>

              <div className="detail-meta-item detail-meta-last">
                <span className="detail-meta-key">Metode ukur</span>
                <strong className="detail-meta-val">
                  Server (performance.now)
                </strong>
              </div>
              <div className="detail-meta-item detail-meta-last">
                <span className="detail-meta-key">Pre-sorting</span>
                <strong className="detail-meta-val">
                  {result.initialSort
                    ? `${result.initialSort.executionTimeMs.toFixed(3).replace(".", ",")} ms`
                    : "Tanpa sorting"}
                </strong>
              </div>
            </div>
          </div>
        </section>

        {/* Kolom Kanan: Detail produk */}
        <section className="detail-card">
          <div className="detail-card-header">
            <div className="detail-card-title">
              <ShoppingBag size={15} className="detail-card-icon" />
              <h2>Detail produk</h2>
            </div>
          </div>

          <div className="detail-card-body detail-product-body">
            {isFound && result.product ? (
              <>
                <div className="detail-image-box">
                  {!imgError && result.product.img_link ? (
                    <img
                      src={result.product.img_link}
                      alt={result.product.product_name}
                      referrerPolicy="no-referrer"
                      onError={() => setImgError(true)}
                    />
                  ) : (
                    <div className="detail-image-fallback">
                      <ImageOff size={26} />
                    </div>
                  )}
                </div>

                <div className="detail-product-meta">
                  <span className="detail-product-cat">
                    {result.product.main_category_label}
                  </span>
                  <h3 className="detail-product-name">
                    {result.product.product_name}
                  </h3>
                </div>

                <div className="detail-product-stats">
                  <strong className="detail-product-price">
                    {result.product.actual_price || "N/A"}
                  </strong>
                  <span className="detail-product-rating">
                    Rating {formattedRating}
                  </span>
                </div>

                {result.product.product_link && (
                  <a
                    href={result.product.product_link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="detail-amazon-link"
                  >
                    <span>Lihat di Amazon</span>
                    <ExternalLink size={13} />
                  </a>
                )}
              </>
            ) : (
              <div className="detail-not-found-box">
                <p>
                  Produk dengan <code>product_id</code>{" "}
                  <strong>&ldquo;{result.query}&rdquo;</strong> tidak ditemukan
                  di dalam {datasetSizeCount.toLocaleString("id-ID")} produk
                  unik dataset.
                </p>
              </div>
            )}
          </div>
        </section>
      </div>
    );
  }

  return (
    <section
      className={`result-card ${isFound ? "status-found" : "status-not-found"}`}
    >
      <div className="result-card-header">
        <div className="result-header-title">
          {isFound ? (
            <Check size={16} className="result-icon-found" />
          ) : (
            <X size={16} className="result-icon-not-found" />
          )}
          <span>{isFound ? "Produk ditemukan" : "Produk tidak ditemukan"}</span>
        </div>

        <div className="result-header-right">
          {scenarioLabel && (
            <span className="result-scenario-label">{scenarioLabel}</span>
          )}
          <button
            type="button"
            className="result-action-btn"
            onClick={() => onCompareOther(result.query, otherAlgoKey)}
            title={`Uji ID yang sama dengan ${otherAlgoLabel}`}
          >
            <ArrowLeftRight size={13} />
            <span>Uji {otherAlgoLabel}</span>
          </button>
          <button
            type="button"
            className="result-close-btn"
            onClick={onClose}
            aria-label="Tutup hasil pencarian"
          >
            <X size={15} />
          </button>
        </div>
      </div>

      <div className="result-card-body">
        <div className="result-id-row">
          <span className="result-id-label">ID yang diuji</span>
          <code
            className={`result-id-pill ${isFound ? "pill-found" : "pill-not-found"}`}
          >
            {result.query}
          </code>
        </div>

        <div className="result-kpi-grid">
          <div className="result-kpi-item">
            <span className="result-kpi-label">
              Jumlah langkah / perbandingan
            </span>
            <div className="result-kpi-value">
              {comparisonsCount.toLocaleString("id-ID")}
            </div>
          </div>

          <div className="result-kpi-item">
            <span className="result-kpi-label">Waktu eksekusi pencarian</span>
            <div className="result-kpi-value">
              {time.value} <span className="result-kpi-unit">{time.unit}</span>
            </div>
          </div>
        </div>

        <div className="result-meta-list">
          <div className="result-meta-row">
            <span className="result-meta-key">Algoritma aktif</span>
            <strong className="result-meta-val">{result.algorithmName}</strong>
          </div>
          <div className="result-meta-row">
            <span className="result-meta-key">
              {result.requiresSorted ? "Indeks terurut" : "Indeks asli"}
            </span>
            <strong className="result-meta-val">
              {isFound ? `${indexVal} (mulai dari 0)` : "-1 (tidak ditemukan)"}
            </strong>
          </div>
          <div className="result-meta-row">
            <span className="result-meta-key">
              Kompleksitas kasus (teoretis)
            </span>
            <strong className="result-meta-val">{caseComplexityLabel}</strong>
          </div>
          {result.initialSort && (
            <div className="result-meta-row">
              <span className="result-meta-key">
                Biaya pre-sorting (Merge Sort)
              </span>
              <strong className="result-meta-val">
                {result.initialSort.executionTimeMs.toFixed(3).replace(".", ",")}{" "}
                ms ({result.initialSort.comparisons.toLocaleString("id-ID")}{" "}
                perbandingan)
              </strong>
            </div>
          )}
        </div>

        {isFound && result.product ? (
          <div className="result-product-summary">
            <div className="result-product-info">
              <strong className="result-product-name">
                {result.product.product_name}
              </strong>
              <span className="result-product-sub">
                {result.product.main_category_label} /{" "}
                {result.product.actual_price} / Rating {formattedRating}
              </span>
            </div>
            {result.product.product_link && (
              <a
                href={result.product.product_link}
                target="_blank"
                rel="noopener noreferrer"
                className="result-amazon-link"
              >
                <span>Lihat di Amazon</span>
                <ExternalLink size={13} />
              </a>
            )}
          </div>
        ) : (
          <div className="result-not-found-note">
            Tidak ada produk dengan <code>product_id</code>{" "}
            <strong>&ldquo;{result.query}&rdquo;</strong> di dalam{" "}
            {datasetSizeCount.toLocaleString("id-ID")} produk unik dataset.
          </div>
        )}
      </div>
    </section>
  );
}
