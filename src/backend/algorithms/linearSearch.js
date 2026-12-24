/**
 * MODUL ALGORITMA: LINEAR SEARCH (ITERATIF)
 * Penanggung Jawab : Rico Rezkya (NIM: 103022500008)
 * 
 * Implementasikan algoritma Linear Search secara iteratif manual di dalam fungsi `linearSearch(products, targetId)` di bawah ini.
 */

import { performance } from 'node:perf_hooks';
import { SearchInterface } from './searchInterface.js';

/**
 * Mencari produk berdasarkan `product_id` secara sekuensial (iteratif).
 *
 * @param {Array<object>} products - Array data produk (tidak wajib terurut dan tidak butuh diurutkan pada kasus linear search)
 * @param {string} targetId - `product_id` yang dicari pada linear search nanti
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

// Fungsi Linear Search
export function linearSearch(products, targetId) {
  let found = -1;
  let comparisons = 0;

  const startTime = performance.now(); //perfomance.now buat ngukur seberapa cepat algoritma berjalan dalam perulangan nanti.

  //Perulangan for dari 0 sampai panjang array produk dan sampai ditemukan 
  for (let i = 0; i < products.length && found == -1; i++) {
    comparisons++;
    if (products[i].product_id == targetId) {
      found = i;
    }
  }
  const endTime = performance.now();

  //nilai pengembalian hasil dari cari id produk yang diisi found saat produk id ditemukan sesuai dengan parameter targetId.
  return {
    found: found !== -1,
    product: found !== -1 ? products[found] : null,
    index: found,
    comparisons,
    executionTimeMs: endTime - startTime,
    algorithmName: 'Linear Search (Iteratif)',
    algorithmKey: 'linear',
  };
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
