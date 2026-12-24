import React, { useState } from "react";
import { Check, Play } from "lucide-react";
import SearchMetricsPanel from "./SearchMetricsPanel.jsx";

export default function QuickTestPage({
  quickTestIds = [],
  datasetSize,
  onRunQuickTest,
  isSearching,
  searchResult,
  onCompareOther,
  onClearResult,
}) {
  // Simpan skenario yang lagi diklik biar hasil dari katalog ga ikut nyangkut di sini
  const [activeSelection, setActiveSelection] = useState(null);

  const handleRun = async (item, algo) => {
    setActiveSelection({
      key: `${item.label}-${item.productId}`,
      label: item.label,
      productId: item.productId,
      algo,
    });
    await onRunQuickTest(item.productId, algo);
  };

  const handleCompare = async (id, otherAlgo) => {
    if (activeSelection) {
      setActiveSelection({ ...activeSelection, algo: otherAlgo });
    }
    await onCompareOther(id, otherAlgo);
  };

  const handleClear = () => {
    setActiveSelection(null);
    onClearResult();
  };

  // Hanya tampilin hasil yang emang berasal dari tombol skenario di halaman Uji cepat
  const quickTestResult =
    activeSelection &&
    searchResult &&
    searchResult.query === activeSelection.productId
      ? searchResult
      : null;

  const activeScenarioLabel = quickTestResult ? activeSelection.label : "";

  return (
    <div className="quick-test-page">
      <div className="page-header-row">
        <div>
          <h1 className="page-title">Pengujian cepat skenario algoritma</h1>
          <p className="page-subtitle">
            Pilih skenario untuk mengukur jumlah langkah dan waktu eksekusi
            Linear Search atau Binary Search.
          </p>
        </div>

        {typeof datasetSize === "number" && (
          <div className="qt-dataset-badge">
            <strong>n = {datasetSize.toLocaleString("id-ID")}</strong>
            <span className="qt-dataset-sep">/</span>
            <span>indeks mulai dari 0</span>
          </div>
        )}
      </div>

      <p className="qt-note">
        Best dan Average memakai ID dari dataset asli. ID pada skenario Worst
        sengaja tidak ada di sampel.
      </p>

      {/* Kartu Skenario Uji Cepat */}
      <div className="quick-test-grid">
        {quickTestIds.map((item) => {
          const type =
            item.caseType ||
            (item.label.toLowerCase().includes("worst")
              ? "worst"
              : item.label.toLowerCase().includes("average")
                ? "average"
                : "best");
          const badgeLabel =
            type === "worst"
              ? "Worst case"
              : type === "average"
                ? "Average case"
                : "Best case";
          const itemKey = `${item.label}-${item.productId}`;
          const isLinearActive =
            activeSelection?.key === itemKey &&
            activeSelection?.algo === "linear" &&
            searchResult?.query === item.productId;
          const isBinaryActive =
            activeSelection?.key === itemKey &&
            activeSelection?.algo === "binary" &&
            searchResult?.query === item.productId;

          return (
            <article key={`${type}-${itemKey}`} className="quick-test-card">
              <div className="qt-card-top">
                <span className={`qt-badge qt-badge-${type}`}>
                  {badgeLabel}
                </span>
                <code className="qt-id">{item.productId}</code>
              </div>

              <h3 className="qt-card-title">{item.label}</h3>
              <p className="qt-hint">{item.hint}</p>

              <div className="qt-actions">
                <button
                  type="button"
                  className={`qt-btn ${isLinearActive ? "is-selected" : ""}`}
                  disabled={isSearching}
                  onClick={() => handleRun(item, "linear")}
                >
                  {isLinearActive ? <Check size={14} /> : <Play size={13} />}
                  <span>Linear Search</span>
                </button>
                <button
                  type="button"
                  className={`qt-btn ${isBinaryActive ? "is-selected" : ""}`}
                  disabled={isSearching}
                  onClick={() => handleRun(item, "binary")}
                >
                  {isBinaryActive ? <Check size={14} /> : <Play size={13} />}
                  <span>Binary Search</span>
                </button>
              </div>
            </article>
          );
        })}
      </div>

      {/* Hasil & Metrik langsung muncul di halaman ini */}
      <SearchMetricsPanel
        result={quickTestResult}
        onCompareOther={handleCompare}
        onClose={handleClear}
        scenarioLabel={activeScenarioLabel}
        showEmptyState
      />
    </div>
  );
}
