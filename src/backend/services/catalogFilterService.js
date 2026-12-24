/**
 * CatalogFilterService
 * Menangani filtering katalog (Kategori, Range Harga, Rating) serta pagination produk.
 */

export class CatalogFilterService {
  /**
   * @param {import('./catalogRepository.js').CatalogRepository} catalogRepository
   */
  constructor(catalogRepository) {
    this.catalogRepository = catalogRepository;
  }

  filterAndPaginate({
    category = "",
    minPrice = "",
    maxPrice = "",
    minRating = "",
    page = "1",
    limit = "25",
  }) {
    const products = this.catalogRepository.getUnsortedProducts();
    const selectedCategories = category
      ? String(category)
          .split(",")
          .map((c) => c.trim())
          .filter(Boolean)
      : [];
    const minP = minPrice !== "" ? Number.parseFloat(minPrice) : null;
    const maxP = maxPrice !== "" ? Number.parseFloat(maxPrice) : null;
    const minR = minRating !== "" ? Number.parseFloat(minRating) : null;

    const filtered = [];
    for (let i = 0; i < products.length; i++) {
      const p = products[i];

      if (
        selectedCategories.length > 0 &&
        !selectedCategories.includes(p.main_category)
      ) {
        continue;
      }
      if (minP !== null && Number.isFinite(minP) && p.actual_price_num < minP) {
        continue;
      }
      if (maxP !== null && Number.isFinite(maxP) && p.actual_price_num > maxP) {
        continue;
      }
      if (minR !== null && Number.isFinite(minR)) {
        if (p.rating_num === null || p.rating_num < minR) {
          continue;
        }
      }

      filtered.push(p);
    }

    const pageNum = Math.max(1, Number.parseInt(page, 10) || 1);
    const limitNum = Math.min(
      100,
      Math.max(1, Number.parseInt(limit, 10) || 25),
    );
    const totalItems = filtered.length;
    const totalPages = Math.max(1, Math.ceil(totalItems / limitNum));
    const safePage = Math.min(pageNum, totalPages);
    const start = (safePage - 1) * limitNum;

    return {
      items: filtered.slice(start, start + limitNum),
      pagination: {
        page: safePage,
        limit: limitNum,
        totalItems,
        totalPages,
      },
    };
  }
}
