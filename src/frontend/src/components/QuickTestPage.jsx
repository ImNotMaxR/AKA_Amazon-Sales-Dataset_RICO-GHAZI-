import React from "react";
import { Play, Sparkles, Zap } from "lucide-react";
import SearchMetricsPanel from "./SearchMetricsPanel.jsx";

export default function QuickTestPage({
  quickTestIds = [],
  onRunQuickTest,
  isSearching,
  searchResult,
  onCompareOther,
  onClearResult,
}) {
  return (
    <div className="quick-test-page">
      <div className="quick-test-header">
        <div className="quick-test-title-row">
          <div className="quick-test-icon">
            <Sparkles size={20} />
          </div>
          <div>
            <h2>Pengujian Cepat Skenario Algoritma</h2>
            <p>
              Pilih salah satu kartu skenario di bawah untuk langsung menguji{" "}
              <strong>Linear Search (Iteratif)</strong> atau{" "}
              <strong>Binary Search (Rekursif)</strong> melalui{" "}
              <code>ProductSearchContext</code> dan membandingkan jumlah langkah
              serta waktu eksekusinya.
            </p>
          </div>
        </div>
      </div>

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
              ? "Worst Case"
              : type === "average"
                ? "Average Case"
                : "Best Case";
          return (
            <article
              key={`${type}-${item.label}-${item.productId}`}
              className={`quick-test-card card-${type}`}
            >
              <div className="qt-card-top">
                <span className={`qt-badge qt-badge-${type}`}>
                  {badgeLabel}
                </span>
                <code className="qt-id">{item.productId}</code>
              </div>

              <h3>{item.label}</h3>
              <p className="qt-hint">{item.hint}</p>

              <div className="qt-actions">
                <button
                  type="button"
                  className="qt-btn qt-btn-linear"
                  disabled={isSearching}
                  onClick={() => onRunQuickTest(item.productId, "linear")}
                >
                  <Play size={14} /> Linear Search
                </button>
                <button
                  type="button"
                  className="qt-btn qt-btn-binary"
                  disabled={isSearching}
                  onClick={() => onRunQuickTest(item.productId, "binary")}
                >
                  <Zap size={14} /> Binary Search
                </button>
              </div>
            </article>
          );
        })}
      </div>

      {/* Hasil & Metrik langsung muncul di halaman ini */}
      <SearchMetricsPanel
        result={searchResult}
        onCompareOther={onCompareOther}
        onClose={onClearResult}
      />
    </div>
  );
}
