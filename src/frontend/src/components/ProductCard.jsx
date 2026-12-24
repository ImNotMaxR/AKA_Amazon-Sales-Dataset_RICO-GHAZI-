import React from "react";
import { ArrowRight } from "lucide-react";

/**
 * ProductCard (Table Row Presentation)
 * Menampilkan satu baris produk dalam tabel katalog sesuai referensi UI.
 */
export default function ProductCard({
  product,
  onTestSearch,
  isHighlighted = false,
}) {
  // Ubah titik desimal rating jadi koma biar sesuai format tampilan Indonesia
  const formattedRating = Number.isFinite(Number(product.rating))
    ? Number(product.rating).toFixed(1).replace(".", ",")
    : product.rating;

  return (
    <tr className={`catalog-row ${isHighlighted ? "highlighted" : ""}`}>
      <td className="col-id">
        <code className="table-product-id">{product.product_id}</code>
      </td>
      <td className="col-name" title={product.product_name}>
        <span className="table-product-name">{product.product_name}</span>
      </td>
      <td className="col-cat">{product.main_category_label}</td>
      <td className="col-price">{product.actual_price || "N/A"}</td>
      <td className="col-rating">{formattedRating}</td>
      <td className="col-action">
        <button
          type="button"
          className="table-action-link"
          onClick={() => onTestSearch(product.product_id)}
        >
          <span>Lihat hasil</span>
          <ArrowRight size={13} />
        </button>
      </td>
    </tr>
  );
}
