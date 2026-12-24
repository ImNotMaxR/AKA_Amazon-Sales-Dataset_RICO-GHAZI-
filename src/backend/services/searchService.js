/**
 * SearchService
 * Mengeksekusi pencarian produk berdasarkan `product_id` melalui kontrak
 * `SearchInterface` dan `ProductSearchContext`. Algoritma baru dapat didaftarkan
 * lewat `registerStrategy()` tanpa mengubah kode service ini.
 */

import {
  ProductSearchContext,
  SearchInterface,
} from "../algorithms/searchInterface.js";

export class SearchService {
  /**
   * @param {{ catalogRepository: import('./catalogRepository.js').CatalogRepository, strategies: SearchInterface[] }} deps
   */
  constructor({ catalogRepository, strategies = [] }) {
    this.catalogRepository = catalogRepository;
    this.context = new ProductSearchContext();
    this.registry = new Map();

    for (const strategy of strategies) {
      this.registerStrategy(strategy);
    }
  }

  /**
   * Mendaftarkan implementasi `SearchInterface` baru ke registry.
   * @param {SearchInterface} strategy
   */
  registerStrategy(strategy) {
    if (!(strategy instanceof SearchInterface)) {
      throw new TypeError("Strategi harus merupakan turunan SearchInterface.");
    }
    this.registry.set(strategy.key, strategy);
  }

  listAlgorithms() {
    return Array.from(this.registry.values()).map((s) => ({
      key: s.key,
      name: s.name,
      requiresSorted: s.requiresSorted,
      complexity: s.complexity,
    }));
  }

  search(productId, algorithmKey) {
    const selectedStrategy = this.registry.get(algorithmKey);
    if (!selectedStrategy) {
      const available = Array.from(this.registry.keys()).join('", "');
      return {
        statusCode: 400,
        payload: {
          error: `Algoritma "${algorithmKey}" tidak dikenali. Gunakan "${available}".`,
        },
      };
    }

    this.context.setStrategy(selectedStrategy);
    const targetDataset = this.catalogRepository.getDatasetFor(
      selectedStrategy.requiresSorted,
    );

    try {
      const result = this.context.executeSearch(targetDataset, productId);
      return {
        statusCode: 200,
        payload: {
          query: productId,
          ...result,
          executionTimeUs: result.executionTimeMs * 1000,
          requiresSorted: selectedStrategy.requiresSorted,
          complexity: selectedStrategy.complexity,
          datasetSize: targetDataset.length,
          initialSort: selectedStrategy.requiresSorted
            ? this.catalogRepository.initialSortStats
            : null,
        },
      };
    } catch (err) {
      return {
        statusCode: 501,
        payload: {
          error: err.message || "Algoritma pencarian belum diimplementasikan.",
        },
      };
    }
  }
}
