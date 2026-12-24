/**
 * CatalogRepository
 * Mengelola penyimpanan in-memory dataset produk (belum terurut & terurut via
 * Merge Sort manual) beserta metadata dan skenario Uji Cepat.
 */

export class CatalogRepository {
  /**
   * @param {{ loadDataset: Function, sortFn: Function, binaryStrategy: object }} deps
   */
  constructor({ loadDataset, sortFn, binaryStrategy }) {
    const { products, categories, priceRange, stats } = loadDataset();
    this.unsortedProducts = products;
    this.categories = categories;
    this.priceRange = priceRange;
    this.stats = stats;

    const sortResult = sortFn(this.unsortedProducts);
    this.sortedProducts = sortResult.sorted;
    this.initialSortStats = {
      algorithmName: sortResult.algorithmName,
      comparisons: sortResult.comparisons,
      executionTimeMs: sortResult.executionTimeMs,
      itemCount: this.sortedProducts.length,
    };

    this.quickTestIds = this._buildQuickTestIds(binaryStrategy);
  }

  _buildQuickTestIds(binaryStrategy) {
    const midIndex = Math.floor((this.sortedProducts.length - 1) / 2);
    const linearAvgIndex = Math.floor(this.unsortedProducts.length / 2);

    const expectedBinaryAvgSteps = Math.max(
      1,
      Math.round(Math.log2(this.sortedProducts.length) - 1),
    );
    let binaryAvgProduct =
      this.sortedProducts[Math.floor(this.sortedProducts.length / 4)];

    for (let i = 0; i < this.sortedProducts.length; i++) {
      const probe = binaryStrategy.search(
        this.sortedProducts,
        this.sortedProducts[i].product_id,
      );
      if (probe.comparisons === expectedBinaryAvgSteps) {
        binaryAvgProduct = this.sortedProducts[i];
        break;
      }
    }

    return [
      {
        caseType: "best",
        label: "Best Case Linear (Indeks 0)",
        productId: this.unsortedProducts[0].product_id,
        hint: "Langkah ke-1 pada Linear Search — O(1)",
      },
      {
        caseType: "best",
        label: "Best Case Binary (Indeks Tengah)",
        productId: this.sortedProducts[midIndex].product_id,
        hint: "Langkah ke-1 pada Binary Search — O(1)",
      },
      {
        caseType: "average",
        label: `Average Case Linear (Indeks ${linearAvgIndex})`,
        productId: this.unsortedProducts[linearAvgIndex].product_id,
        hint: `Langkah ke-${linearAvgIndex + 1} (~(n+1)/2) pada Linear Search — O(n)`,
      },
      {
        caseType: "average",
        label: `Average Case Binary (~${expectedBinaryAvgSteps} Langkah)`,
        productId: binaryAvgProduct.product_id,
        hint: `Membutuhkan ${expectedBinaryAvgSteps} langkah (~log2(n) - 1) pada Binary Search — O(log n)`,
      },
      {
        caseType: "worst",
        label: "Worst Case (ID Tidak Ditemukan)",
        productId: "ZZZZZZZZZZ",
        hint: "Menguji kasus produk tidak ditemukan pada kedua algoritma",
      },
    ];
  }

  getUnsortedProducts() {
    return this.unsortedProducts;
  }

  getSortedProducts() {
    return this.sortedProducts;
  }

  getDatasetFor(requiresSorted) {
    return requiresSorted ? this.sortedProducts : this.unsortedProducts;
  }

  getHealthInfo() {
    return {
      status: "ok",
      dataset: this.stats,
      initialSort: this.initialSortStats,
    };
  }

  getMetaInfo(algorithmsMeta) {
    return {
      stats: this.stats,
      initialSort: this.initialSortStats,
      categories: this.categories,
      priceRange: this.priceRange,
      quickTestIds: this.quickTestIds,
      algorithms: algorithmsMeta,
    };
  }

  getStartupSummary() {
    return {
      stats: this.stats,
      initialSortStats: this.initialSortStats,
    };
  }
}
