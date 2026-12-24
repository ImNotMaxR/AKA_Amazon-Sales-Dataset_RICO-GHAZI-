import React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const PAGE_SIZE_OPTIONS = [10, 25, 50, 100];

/**
 * PaginationBar
 * Komponen pagination bawah dan pemilihan jumlah produk per halaman.
 */
export default function PaginationBar({
  pageSize,
  onPageSizeChange,
  pagination,
  onPageChange,
}) {
  const handleNavigate = (nextPage) => {
    onPageChange(nextPage);
    window.scrollTo({ top: 320, behavior: "smooth" });
  };

  return (
    <div className="bottom-pagination-bar">
      <div className="page-size-picker">
        <label htmlFor="pageSizeSelect">Tampilkan:</label>
        <select
          id="pageSizeSelect"
          value={pageSize}
          onChange={(e) => onPageSizeChange(Number(e.target.value))}
        >
          {PAGE_SIZE_OPTIONS.map((size) => (
            <option key={size} value={size}>
              {size} produk
            </option>
          ))}
        </select>
        <span className="page-size-total">
          dari <strong>{pagination.totalItems.toLocaleString("id-ID")}</strong>{" "}
          produk
        </span>
      </div>

      <div className="pagination-controls">
        <button
          type="button"
          className="page-nav-btn"
          disabled={pagination.page <= 1}
          onClick={() => handleNavigate(pagination.page - 1)}
        >
          <ChevronLeft size={16} /> Sebelumnya
        </button>
        <span className="page-indicator">
          Halaman <strong>{pagination.page}</strong> dari{" "}
          <strong>{pagination.totalPages}</strong>
        </span>
        <button
          type="button"
          className="page-nav-btn"
          disabled={pagination.page >= pagination.totalPages}
          onClick={() => handleNavigate(pagination.page + 1)}
        >
          Berikutnya <ChevronRight size={16} />
        </button>
      </div>
    </div>
  );
}
