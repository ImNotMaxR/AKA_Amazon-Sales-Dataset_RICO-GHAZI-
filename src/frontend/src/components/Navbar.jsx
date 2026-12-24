import React from "react";
import { Play, ShoppingBag, TrendingUp } from "lucide-react";

/**
 * Navbar (Sidebar Navigation)
 * Komponen navigasi samping dengan teks brand tanpa ikon logo
 * sesuai standar layout referensi.
 */
export default function Navbar({ activeTab, onChangeTab }) {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <span className="brand-name">Amazon Sales Dataset</span>
      </div>

      {/* Navigasi sidebar yang dibagi jadi layanan pelanggan dan analisis */}
      <nav className="sidebar-nav" aria-label="Navigasi Utama">
        <div className="sidebar-group">
          <span className="sidebar-group-label">Layanan pelanggan</span>
          <button
            type="button"
            className={`sidebar-link ${activeTab === "catalog" ? "active" : ""}`}
            onClick={() => onChangeTab("catalog")}
          >
            <ShoppingBag size={16} />
            <span>Katalog produk</span>
          </button>
        </div>

        <div className="sidebar-group">
          <span className="sidebar-group-label">Analisis</span>
          <button
            type="button"
            className={`sidebar-link ${activeTab === "quicktest" ? "active" : ""}`}
            onClick={() => onChangeTab("quicktest")}
          >
            <Play size={16} />
            <span>Uji cepat</span>
          </button>
          <button
            type="button"
            className={`sidebar-link ${activeTab === "benchmark" ? "active" : ""}`}
            onClick={() => onChangeTab("benchmark")}
          >
            <TrendingUp size={16} />
            <span>Laporan pengujian</span>
          </button>
        </div>
      </nav>
    </aside>
  );
}
