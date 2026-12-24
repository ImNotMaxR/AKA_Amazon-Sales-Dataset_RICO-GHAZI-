/**
 * CatalogController
 * Menangani endpoint daftar katalog produk (`/api/products`).
 */

export function createCatalogController({ catalogFilterService }) {
  return {
    getProducts(req, res) {
      const result = catalogFilterService.filterAndPaginate(req.query);
      return res.json(result);
    },
  };
}
