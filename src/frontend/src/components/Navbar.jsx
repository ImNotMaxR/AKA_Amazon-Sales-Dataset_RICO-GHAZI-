import React from "react";
import {
  BarChart3,
  Database,
  PackageSearch,
  Sparkles,
  Store,
} from "lucide-react";

/**
 * Navbar
 * Komponen navigasi 3 tab utama dan ringkasan jumlah produk unik.
 */
export default function Navbar({ activeTab, onChangeTab, uniqueProductCount }) {
  return (
    <header className="navbar">
      <div className="navbar-inner">
        <div className="brand">
          <div className="brand-logo">
            <Store size={20} />
          </div>
          <div>
            <span className="brand-name">Amazon CS Lookup</span>
            <span className="brand-tag">AKA CAK2BAB2 · SE-49-04</span>
          </div>
        </div>

        <nav className="nav-tabs">
          <button
            type="button"
            className={`nav-tab ${activeTab === "catalog" ? "active" : ""}`}
            onClick={() => onChangeTab("catalog")}
          >
            <PackageSearch size={16} /> Katalog &amp; Pencarian
          </button>
          <button
            type="button"
            className={`nav-tab ${activeTab === "quicktest" ? "active" : ""}`}
            onClick={() => onChangeTab("quicktest")}
          >
            <Sparkles size={16} /> Uji Cepat
          </button>
          <button
            type="button"
            className={`nav-tab ${activeTab === "benchmark" ? "active" : ""}`}
            onClick={() => onChangeTab("benchmark")}
          >
            <BarChart3 size={16} /> Grafik Benchmark
          </button>
        </nav>

        {typeof uniqueProductCount === "number" && (
          <div
            className="dataset-pill"
            title="Data unik dari src/data/amazon.csv"
          >
            <Database size={14} />
            <span>
              <strong>{uniqueProductCount.toLocaleString("id-ID")}</strong>{" "}
              produk unik
            </span>
          </div>
        )}
      </div>
    </header>
  );
}
