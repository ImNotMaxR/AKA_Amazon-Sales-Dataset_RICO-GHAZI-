/**
 * API Client Service
 * Mengisolasi seluruh komunikasi HTTP dengan backend REST API.
 */

// Helper buat nahan request fetch JSON ke backend dan lempar error kalau status bukan ok
async function requestJson(url) {
  const res = await fetch(url);
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || `Request gagal (${res.status})`);
  }
  return data;
}

export const apiClient = {
  getMeta() {
    return requestJson("/api/meta");
  },

  async getBenchmark() {
    try {
      return await requestJson("/api/benchmark");
    } catch {
      return null;
    }
  },

  // Susun query param filter katalog sebelum dikirim ke endpoint /api/products
  getProducts({
    page = 1,
    limit = 25,
    categories = [],
    minPrice = "",
    maxPrice = "",
    minRating = 0,
  }) {
    const params = new URLSearchParams();
    params.set("page", String(page));
    params.set("limit", String(limit));
    if (categories.length > 0) params.set("category", categories.join(","));
    if (minPrice !== "") params.set("minPrice", minPrice);
    if (maxPrice !== "") params.set("maxPrice", maxPrice);
    if (minRating > 0) params.set("minRating", String(minRating));

    return requestJson(`/api/products?${params.toString()}`);
  },

  // Panggil endpoint pencarian sesuai productId dan algoritma yang dipilih
  searchProduct(productId, algorithm) {
    const params = new URLSearchParams({
      productId,
      algorithm,
    });
    return requestJson(`/api/search?${params.toString()}`);
  },
};
