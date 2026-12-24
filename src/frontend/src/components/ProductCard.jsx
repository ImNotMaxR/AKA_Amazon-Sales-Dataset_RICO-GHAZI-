import React, { useState } from 'react';
import { ExternalLink, ImageOff, Search, Star } from 'lucide-react';

export default function ProductCard({ product, onTestSearch, isHighlighted = false }) {
  const [imgError, setImgError] = useState(false);

  return (
    <article className={`product-card ${isHighlighted ? 'highlighted' : ''}`}>
      <div className="product-image-box">
        {!imgError && product.img_link ? (
          <img
            src={product.img_link}
            alt={product.product_name}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="image-fallback">
            <ImageOff size={28} />
            <span>Gambar tidak tersedia</span>
          </div>
        )}
        <span className="product-id-badge">{product.product_id}</span>
      </div>

      <div className="product-body">
        <span className="product-category-pill">{product.main_category_label}</span>
        <h3 className="product-title" title={product.product_name}>
          {product.product_name}
        </h3>

        <div className="product-meta-row">
          <div className="product-price">{product.actual_price || 'N/A'}</div>
          <div className="product-rating">
            <Star size={14} className="star-filled" />
            <span>{product.rating}</span>
          </div>
        </div>

        <div className="product-actions">
          <button
            type="button"
            className="btn-test-id"
            onClick={() => onTestSearch(product.product_id)}
          >
            <Search size={14} /> Cari ID Ini
          </button>
          {product.product_link && (
            <a
              href={product.product_link}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-amazon-link"
              title="Buka halaman produk di Amazon"
            >
              <ExternalLink size={14} />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
