/**
 * SearchController
 * Menangani endpoint pencarian produk (`/api/search`, `/api/search/linear`, `/api/search/binary`).
 */

export function createSearchController({ searchService }) {
  function executeSearchRequest(req, res, algorithm) {
    const productId =
      typeof req.query.productId === "string"
        ? req.query.productId.trim()
        : "";

    if (!productId) {
      return res.status(400).json({
        error: 'Parameter "productId" wajib diisi.',
      });
    }

    const { statusCode, payload } = searchService.search(productId, algorithm);
    return res.status(statusCode).json(payload);
  }

  return {
    searchProduct(req, res) {
      const algorithm =
        typeof req.query.algorithm === "string"
          ? req.query.algorithm.trim().toLowerCase()
          : "binary";

      return executeSearchRequest(req, res, algorithm);
    },

    searchLinear(req, res) {
      return executeSearchRequest(req, res, "linear");
    },

    searchBinary(req, res) {
      return executeSearchRequest(req, res, "binary");
    },
  };
}
