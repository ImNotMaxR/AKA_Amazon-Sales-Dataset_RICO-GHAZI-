import React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const PAGE_SIZE_OPTIONS = [10, 25, 50, 100];

/**
 * PaginationBar
 * Komponen pagination bawah tabel katalog dengan pemilih baris per halaman.
 */
export default function PaginationBar({
  pageSize,
  onPageSizeChange,
  pagination,
  onPageChange,
}) {
  // Pindah halaman tabel sekaligus scroll pelan balik ke bagian atas daftar
  const handleNavigate = (nextPage) => {
    onPageChange(nextPage);
    window.scrollTo({ top: 180, behavior: "smooth" });
  };

  const total = pagination.totalItems || 0;
  const startItem = total === 0 ? 0 : (pagination.page - 1) * pagination.limit + 1;
  const endItem = Math.min(total, pagination.page * pagination.limit);

  return (
    <div className="table-pagination-bar">
      <div className="page-size-picker">
        <label htmlFor="pageSizeSelect">Baris per halaman</label>
        <select
          id="pageSizeSelect"
          value={pageSize}
          onChange={(e) => onPageSizeChange(Number(e.target.value))}
        >
          {PAGE_SIZE_OPTIONS.map((size) => (
            <option key={size} value={size}>
              {size}
            </option>
          ))}
        </select>
      </div>

      <div className="pagination-controls">
        <span className="page-range-indicator">
          {startItem}–{endItem} dari {total.toLocaleString("id-ID")}
        </span>
        <button
          type="button"
          className="page-icon-btn"
          disabled={pagination.page <= 1}
          onClick={() => handleNavigate(pagination.page - 1)}
          aria-label="Halaman sebelumnya"
        >
          <ChevronLeft size={16} />
        </button>
        <button
          type="button"
          className="page-icon-btn"
          disabled={pagination.page >= pagination.totalPages}
          onClick={() => handleNavigate(pagination.page + 1)}
          aria-label="Halaman berikutnya"
        >
          <ChevronRight size={16} />
        </button>
      </div>
    </div>
  );
}
