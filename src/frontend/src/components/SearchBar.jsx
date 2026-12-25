import React from "react";
import { Search, X } from "lucide-react";

/**
 * SearchBar
 * Baris pencarian `product_id` di bagian atas kartu katalog dengan tombol Reset filter.
 */
export default function SearchBar({
  productId,
  onProductIdChange,
  algorithm,
  onSearch,
  isSearching,
  onResetFilters,
  hasActiveFilters,
}) {
  // Pencarian hanya dijalankan saat tombol Cari diklik user
  const handleSearchClick = () => {
    if (productId.trim()) {
      onSearch(productId.trim(), algorithm);
    }
  };

  return (
    <div className="catalog-search-row">
      <form
        className="catalog-search-form"
        onSubmit={(e) => e.preventDefault()}
      >
        <div className="search-input-wrap">
          <Search size={16} className="search-icon" aria-hidden="true" />
          <input
            type="text"
            className="search-input"
            placeholder="Cari product_id (contoh: B07JW9H4J1)"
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
              aria-label="Bersihkan input"
            >
              <X size={14} />
            </button>
          )}
        </div>
        <button
          type="button"
          className="search-inline-submit"
          onClick={handleSearchClick}
          disabled={isSearching || !productId.trim()}
        >
          {isSearching ? "Mencari..." : "Cari"}
        </button>
      </form>

      <button
        type="button"
        className={`reset-filter-link ${hasActiveFilters ? "is-active" : ""}`}
        onClick={onResetFilters}
      >
        Reset filter
      </button>
    </div>
  );
}
