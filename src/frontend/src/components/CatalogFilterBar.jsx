import React, { useRef, useState } from "react";
import { Check, ChevronLeft, ChevronRight } from "lucide-react";

function StarIcon({ fillPercent }) {
  return (
    <span className="star-svg-wrap" aria-hidden="true">
      {/* Bintang dasar kosong */}
      <svg viewBox="0 0 24 24" className="star-svg star-base">
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
      </svg>
      {/* Layer bintang terisi (0%, 50%, atau 100%) */}
      {fillPercent > 0 && (
        <svg
          viewBox="0 0 24 24"
          className="star-svg star-fill"
          style={{
            clipPath:
              fillPercent === 50 ? "inset(0 50% 0 0)" : "inset(0 0 0 0)",
          }}
        >
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      )}
    </span>
  );
}

export default function CatalogFilterBar({
  categories = [],
  selectedCategories = [],
  onToggleCategory,
  onClearCategories,
  minPrice,
  maxPrice,
  onMinPriceChange,
  onMaxPriceChange,
  minRating,
  onMinRatingChange,
  priceRange,
}) {
  const chipScrollRef = useRef(null);
  const [hoverRating, setHoverRating] = useState(null);

  const currentRating = Number(minRating) || 0;
  const displayRating = hoverRating !== null ? hoverRating : currentRating;

  // Geser daftar chip kategori ke kiri atau kanan pakai tombol panah
  const scrollChips = (direction) => {
    if (!chipScrollRef.current) return;
    chipScrollRef.current.scrollBy({
      left: direction * 280,
      behavior: "smooth",
    });
  };

  // Kalau rating yang diklik sama persis dengan yang aktif, balikin ke 0 (semua rating)
  const handleSelectRating = (value) => {
    // Klik nilai yang sama untuk mengembalikan ke 0
    if (currentRating === value) {
      onMinRatingChange(0);
    } else {
      onMinRatingChange(value);
    }
  };

  return (
    <div className="catalog-filters">
      {/* Baris 1: Chip Kategori horizontal dengan panah scroll */}
      <div className="filter-block">
        <div className="filter-block-header">
          <span className="filter-label">Kategori</span>
          {selectedCategories.length > 0 && (
            <button
              type="button"
              className="filter-selected-count"
              onClick={onClearCategories}
              title="Klik untuk hapus semua pilihan kategori"
            >
              {selectedCategories.length} dipilih
            </button>
          )}
        </div>

        <div className="chips-scroller-shell">
          <button
            type="button"
            className="chip-arrow-btn"
            onClick={() => scrollChips(-1)}
            aria-label="Geser kategori ke kiri"
          >
            <ChevronLeft size={16} />
          </button>

          <div className="category-chips-track" ref={chipScrollRef}>
            {categories.map((cat) => {
              const isActive = selectedCategories.includes(cat.key);
              return (
                <button
                  key={cat.key}
                  type="button"
                  className={`category-chip ${isActive ? "active" : ""}`}
                  onClick={() => onToggleCategory(cat.key)}
                >
                  {isActive && <Check size={14} className="chip-check" />}
                  <span>{cat.label}</span>
                  <span className="chip-badge">{cat.count}</span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            className="chip-arrow-btn"
            onClick={() => scrollChips(1)}
            aria-label="Geser kategori ke kanan"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>

      {/* Baris 2: Rentang harga (kiri) & Rating minimum (kanan) */}
      <div className="filter-controls-row">
        <div className="filter-control-group price-control-group">
          <div className="control-header">
            <span className="filter-label">Rentang harga</span>
            {priceRange && (
              <span className="control-hint">
                ₹{priceRange.min.toLocaleString("id-ID")}–₹
                {priceRange.max.toLocaleString("id-ID")}
              </span>
            )}
          </div>

          <div className="price-range-inline">
            <input
              type="number"
              min="0"
              placeholder="Min. (₹)"
              value={minPrice}
              onChange={(e) => onMinPriceChange(e.target.value)}
              aria-label="Harga Minimum"
            />
            <span className="range-dash">–</span>
            <input
              type="number"
              min="0"
              placeholder="Maks. (₹)"
              value={maxPrice}
              onChange={(e) => onMaxPriceChange(e.target.value)}
              aria-label="Harga Maksimum"
            />
          </div>
        </div>

        <div className="filter-control-group rating-control-group">
          <div className="control-header">
            <span className="filter-label">
              Rating minimum{" "}
              <span className="rating-header-value">
                /{" "}
                {displayRating === 0
                  ? "Semua rating"
                  : displayRating.toFixed(1).replace(".", ",")}
              </span>
            </span>
          </div>

          <div
            className="star-rating-picker"
            onMouseLeave={() => setHoverRating(null)}
            role="group"
            aria-label="Pilih rating minimal dari 0 sampai 5"
          >
            <div className="stars-row">
              {[1, 2, 3, 4, 5].map((starIndex) => {
                const halfVal = starIndex - 0.5;
                const fullVal = starIndex;
                let fillPercent = 0;
                if (displayRating >= fullVal) fillPercent = 100;
                else if (displayRating >= halfVal) fillPercent = 50;

                return (
                  <div key={starIndex} className="star-slot">
                    <StarIcon fillPercent={fillPercent} />
                    <button
                      type="button"
                      className="star-hit-zone star-hit-left"
                      onMouseEnter={() => setHoverRating(halfVal)}
                      onClick={() => handleSelectRating(halfVal)}
                      aria-label={`Rating minimal ${halfVal} bintang`}
                      title={`Minimal ${halfVal} ★`}
                    />
                    <button
                      type="button"
                      className="star-hit-zone star-hit-right"
                      onMouseEnter={() => setHoverRating(fullVal)}
                      onClick={() => handleSelectRating(fullVal)}
                      aria-label={`Rating minimal ${fullVal} bintang`}
                      title={`Minimal ${fullVal} ★`}
                    />
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
