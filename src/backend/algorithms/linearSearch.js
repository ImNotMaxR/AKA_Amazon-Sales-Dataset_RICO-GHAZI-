/**
 * ============================================================================
 * MODUL ALGORITMA: LINEAR SEARCH (ITERATIF)
 * Penanggung Jawab : Rico Rezkya (NIM: 103022500008)
 * ============================================================================
 *
 * TODO (Rico):
 * Implementasikan algoritma Linear Search secara iteratif manual di dalam
 * fungsi `linearSearch(products, targetId)` di bawah ini.
 *
 * Ketentuan wajib:
 * - DILARANG memakai fungsi pencarian bawaan JavaScript (.find(), .indexOf(),
 *   .includes(), .filter(), dll.). Gunakan perulangan manual (for / while).
 * - Hitung setiap langkah perbandingan (`comparisons++`) ketika mengecek
 *   `products[i].product_id === targetId`.
 * - Ukur waktu eksekusi murni blok perulangan saja menggunakan
 *   `performance.now()` (dari `node:perf_hooks`).
 * - Kembalikan objek hasil sesuai kontrak `SearchInterface`:
 *   {
 *     found: boolean,
 *     product: object | null,
 *     index: number,          // indeks ditemukan, atau -1 jika tidak ditemukan
 *     comparisons: number,    // jumlah perbandingan yang dilakukan
 *     executionTimeMs: number,
 *     algorithmName: 'Linear Search (Iteratif)',
 *     algorithmKey: 'linear',
 *   }
 * - Setelah selesai, verifikasi dengan menjalankan `npm test` dan perbarui
 *   hasil benchmark dengan `npm run benchmark` dari root proyek.
 */

import { performance } from 'node:perf_hooks';
import { SearchInterface } from './searchInterface.js';

/**
 * Mencari produk berdasarkan `product_id` secara sekuensial (iteratif).
 *
 * @param {Array<object>} products - Array data produk (tidak wajib terurut)
 * @param {string} targetId - `product_id` yang dicari
 * @returns {{
 *   found: boolean,
 *   product: object | null,
 *   index: number,
 *   comparisons: number,
 *   executionTimeMs: number,
 *   algorithmName: string,
 *   algorithmKey: string
 * }}
 */
export function linearSearch(products, targetId) {
  // TODO (Rico): Hapus error di bawah ini dan tulis implementasi Linear Search iteratif.
  // Contoh struktur:
  //   let foundIndex = -1;
  //   let comparisons = 0;
  //   const startTime = performance.now();
  //   // ... loop for manual memeriksa products[i].product_id === targetId ...
  //   const endTime = performance.now();
  //   return { found: ..., product: ..., index: ..., comparisons, executionTimeMs: endTime - startTime, algorithmName: 'Linear Search (Iteratif)', algorithmKey: 'linear' };
  void products;
  void targetId;
  void performance;
  throw new Error(
    'TODO (Rico): Fungsi linearSearch() belum diimplementasikan di src/backend/algorithms/linearSearch.js'
  );
}

/**
 * Implementasi SearchInterface untuk Linear Search (Iteratif).
 * Sudah terhubung dengan `ProductSearchContext` di `server.js` dan `benchmark.js`.
 */
export class LinearSearch extends SearchInterface {
  get name() {
    return 'Linear Search (Iteratif)';
  }

  get key() {
    return 'linear';
  }

  get requiresSorted() {
    return false;
  }

  get complexity() {
    return {
      best: 'O(1)',
      average: 'O(n)',
      worst: 'O(n)',
      space: 'O(1)',
    };
  }

  search(products, targetId) {
    return linearSearch(products, targetId);
  }
}
