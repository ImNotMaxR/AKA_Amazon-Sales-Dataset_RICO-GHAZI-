import React, { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, RotateCcw } from "lucide-react";

const PRICE_PRESETS = [
  { label: "< ₹500", min: "", max: "500" },
  { label: "₹500 – ₹2.000", min: "500", max: "2000" },
  { label: "₹2.000 – ₹10.000", min: "2000", max: "10000" },
  { label: "> ₹10.000", min: "10000", max: "" },
];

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
  onApplyPricePreset,
  minRating,
  onMinRatingChange,
  onResetFilters,
  priceRange,
  hasActiveFilters,
}) {
  const chipScrollRef = useRef(null);
  const [hoverRating, setHoverRating] = useState(null);

  const currentRating = Number(minRating) || 0;
  const displayRating = hoverRating !== null ? hoverRating : currentRating;

  const scrollChips = (direction) => {
    if (!chipScrollRef.current) return;
    chipScrollRef.current.scrollBy({
      left: direction * 280,
      behavior: "smooth",
    });
  };

  const handleSelectRating = (value) => {
    // Klik nilai yang sama untuk mengembalikan ke 0
    if (currentRating === value) {
      onMinRatingChange(0);
    } else {
      onMinRatingChange(value);
    }
  };

  return (
    <section className="filter-bar-card">
      {/* Baris 1: Chip Kategori horizontal dengan panah scroll */}
      <div className="category-chips-row">
        <span className="filter-inline-label">Kategori</span>
        <div className="chips-scroller-shell">
          <button
            type="button"
            className="chip-arrow-btn"
            onClick={() => scrollChips(-1)}
            aria-label="Geser kategori ke kiri"
          >
            <ChevronLeft size={18} />
          </button>

          <div className="category-chips-track" ref={chipScrollRef}>
            <button
              type="button"
              className={`category-chip ${selectedCategories.length === 0 ? "active" : ""}`}
              onClick={onClearCategories}
            >
              Semua Kategori
            </button>
            {categories.map((cat) => {
              const isActive = selectedCategories.includes(cat.key);
              return (
                <button
                  key={cat.key}
                  type="button"
                  className={`category-chip ${isActive ? "active" : ""}`}
                  onClick={() => onToggleCategory(cat.key)}
                >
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
            <ChevronRight size={18} />
          </button>
        </div>
      </div>

      {/* Baris 2: Range Harga (kiri) & Rating Minimal 5 Bintang 0..5 step 0.5 (kanan) */}
      <div className="filter-controls-row">
        {/* Kiri: Range Harga */}
        <div className="filter-control-group">
          <div className="control-header">
            <span className="filter-inline-label">Range Harga (₹)</span>
            {priceRange && (
              <span className="control-hint">
                ₹{priceRange.min.toLocaleString("id-ID")} – ₹
                {priceRange.max.toLocaleString("id-ID")}
              </span>
            )}
          </div>

          <div className="price-range-inline">
            <input
              type="number"
              min="0"
              placeholder="Min (₹)"
              value={minPrice}
              onChange={(e) => onMinPriceChange(e.target.value)}
              aria-label="Harga Minimum"
            />
            <span className="range-dash">—</span>
            <input
              type="number"
              min="0"
              placeholder="Max (₹)"
              value={maxPrice}
              onChange={(e) => onMaxPriceChange(e.target.value)}
              aria-label="Harga Maksimum"
            />
          </div>

          <div className="price-preset-row">
            {PRICE_PRESETS.map((preset) => {
              const isActive =
                minPrice === preset.min && maxPrice === preset.max;
              return (
                <button
                  key={preset.label}
                  type="button"
                  className={`preset-chip ${isActive ? "active" : ""}`}
                  onClick={() => onApplyPricePreset(preset.min, preset.max)}
                >
                  {preset.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Kanan: Rating Minimal 5 Bintang (0, 0.5, 1, ..., 5) */}
        <div className="filter-control-group rating-control-group">
          <div className="control-header">
            <span className="filter-inline-label">Rating Minimal</span>
            <span className="rating-value-badge">
              {displayRating === 0
                ? "0.0 ★ (Semua)"
                : `≥ ${displayRating.toFixed(1)} ★`}
            </span>
          </div>

          <div
            className="star-rating-picker"
            onMouseLeave={() => setHoverRating(null)}
            role="group"
            aria-label="Pilih rating minimal dari 0 sampai 5"
          >
            <button
              type="button"
              className={`zero-rating-btn ${currentRating === 0 ? "active" : ""}`}
              onClick={() => onMinRatingChange(0)}
              onMouseEnter={() => setHoverRating(0)}
              title="Semua rating (0)"
            >
              0
            </button>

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

            {hasActiveFilters && (
              <button
                type="button"
                className="reset-filter-pill"
                onClick={onResetFilters}
              >
                <RotateCcw size={13} /> Reset Filter
              </button>
            )}
          </div>

          <p className="rating-helper-text">
            Klik sisi kiri bintang untuk kelipatan <strong>0.5</strong> atau
            sisi kanan untuk angka bulat (0 – 5).
          </p>
        </div>
      </div>
    </section>
  );
}
