import React from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";

export default function SearchBar({
  productId,
  onProductIdChange,
  algorithm,
  onAlgorithmChange,
  onSearch,
  isSearching,
}) {
  const handleSubmit = (e) => {
    e.preventDefault();
    if (productId.trim()) {
      onSearch(productId.trim(), algorithm);
    }
  };

  return (
    <section className="search-hero">
      <div className="search-hero-inner">
        <div className="search-hero-header">
          <div>
            <h1>Verifikasi Produk Customer Service</h1>
            <p>
              Cari produk berdasarkan <code>product_id</code> dari Amazon Sales
              Dataset dan bandingkan langkah serta waktu eksekusi antara Linear
              Search (iteratif) dan Binary Search (rekursif).
            </p>
          </div>
        </div>

        <form className="search-form" onSubmit={handleSubmit}>
          <div className="search-input-wrap">
            <Search size={18} className="search-icon" />
            <input
              type="text"
              className="search-input"
              placeholder="Masukkan product_id (contoh: B07JW9H4J1)..."
              value={productId}
              onChange={(e) => onProductIdChange(e.target.value)}
              aria-label="Product ID"
            />
            {productId && (
              <button
                type="button"
                className="clear-input-btn"
                onClick={() => onProductIdChange("")}
                title="Bersihkan input"
              >
                <X size={15} />
              </button>
            )}
          </div>

          <div className="algo-select-wrap">
            <SlidersHorizontal size={16} className="algo-icon" />
            <select
              className="algo-select"
              value={algorithm}
              onChange={(e) => onAlgorithmChange(e.target.value)}
              aria-label="Pilih Mode Algoritma"
            >
              <option value="linear">Linear Search (Iteratif — O(n))</option>
              <option value="binary">Binary Search (Rekursif — O(log n))</option>
            </select>
          </div>

          <button
            type="submit"
            className="search-submit-btn"
            disabled={isSearching || !productId.trim()}
          >
            {isSearching ? "Mencari..." : "Cari Produk"}
          </button>
        </form>
      </div>
    </section>
  );
}
