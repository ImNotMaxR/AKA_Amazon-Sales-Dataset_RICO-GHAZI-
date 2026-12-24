/**
 * Search Interface (Strategy Pattern) — Kontrak Bersama untuk Algoritma Pencarian
 *
 * File ini mendefinisikan interface/base class `SearchInterface` dan class
 * pemanggil `ProductSearchContext` sehingga `LinearSearch` (Rico) dan
 * `BinarySearch` (Ghazi) diakses melalui satu interface/kontrak yang sama
 * dan dapat saling ditukar saat runtime tanpa mengubah kode pemanggil.
 */

/**
 * @interface
 */
export class SearchInterface {
  /**
   * Nama algoritma untuk ditampilkan di UI dan laporan benchmark.
   * @returns {string}
   */
  get name() {
    throw new Error(
      'Property "name" harus diimplementasikan oleh subclass SearchInterface.',
    );
  }

  /**
   * Key pendek untuk identifikasi algoritma ("linear" | "binary").
   * @returns {string}
   */
  get key() {
    throw new Error(
      'Property "key" harus diimplementasikan oleh subclass SearchInterface.',
    );
  }

  /**
   * Menandakan apakah algoritma membutuhkan data terurut berdasarkan product_id.
   * @returns {boolean}
   */
  get requiresSorted() {
    return false;
  }

  /**
   * Ringkasan kompleksitas waktu asimtotik untuk informasi pada UI.
   * @returns {{ best: string, average: string, worst: string, space: string }}
   */
  get complexity() {
    throw new Error(
      'Property "complexity" harus diimplementasikan oleh subclass SearchInterface.',
    );
  }

  /**
   * Kontrak pencarian produk berdasarkan product_id.
   * Wajib mengembalikan objek seragam:
   * {
   *   found: boolean,
   *   product: object | null,
   *   index: number,
   *   comparisons: number,
   *   executionTimeMs: number,
   *   algorithmName: string,
   *   algorithmKey: string
   * }
   *
   * @param {Array<object>} products
   * @param {string} targetId
   */
  search(products, targetId) {
    throw new Error(
      'Method "search(products, targetId)" harus diimplementasikan oleh subclass SearchInterface.',
    );
  }
}

/**
 * Context pada Strategy Pattern yang mengakses algoritma lewat `SearchInterface`.
 * Kode pemanggil cukup berinteraksi dengan class ini tanpa mengetahui detail
 * implementasi iteratif maupun rekursif di balik algoritma yang aktif.
 */
export class ProductSearchContext {
  /**
   * @param {SearchInterface | null} initialAlgorithm
   */
  constructor(initialAlgorithm = null) {
    this._algorithm = null;
    if (initialAlgorithm) {
      this.setStrategy(initialAlgorithm);
    }
  }

  /**
   * Menukar implementasi `SearchInterface` saat runtime.
   * @param {SearchInterface} algorithm
   */
  setStrategy(algorithm) {
    if (!(algorithm instanceof SearchInterface)) {
      throw new TypeError(
        "Algoritma harus merupakan turunan dari SearchInterface.",
      );
    }
    this._algorithm = algorithm;
  }

  /**
   * @returns {SearchInterface}
   */
  getStrategy() {
    if (!this._algorithm) {
      throw new Error(
        "Belum ada implementasi SearchInterface yang ditetapkan pada ProductSearchContext.",
      );
    }
    return this._algorithm;
  }

  /**
   * Mengeksekusi pencarian menggunakan implementasi `SearchInterface` yang aktif.
   * @param {Array<object>} products
   * @param {string} targetId
   */
  executeSearch(products, targetId) {
    const algorithm = this.getStrategy();
    return algorithm.search(products, targetId);
  }
}
