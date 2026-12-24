/**
 * ============================================================================
 * MODUL ALGORITMA: MERGE SORT (REKURSIF MANUAL)
 * Penanggung Jawab : Ghazi Adila Ghifari (NIM: 103022500009)
 * ============================================================================
 *
 * Implementasi algoritma pengurutan manual Merge Sort (Divide and Conquer)
 * untuk mengurutkan array produk secara menaik (ascending) berdasarkan
 * `product_id` sebelum Binary Search dijalankan.
 *
 */

import { performance } from "node:perf_hooks";

/**
 * Menggabungkan dua sub-array terurut berdasarkan `product_id`.
 *
 * @param {Array<object>} left
 * @param {Array<object>} right
 * @returns {{ sorted: Array<object>, comparisons: number }}
 */
function merge(left, right) {
  const sorted = new Array(left.length + right.length);
  let i = 0;
  let j = 0;
  let k = 0;
  let comparisons = 0;

  while (i < left.length && j < right.length) {
    comparisons++;
    if (left[i].product_id <= right[j].product_id) {
      sorted[k++] = left[i++];
    } else {
      sorted[k++] = right[j++];
    }
  }

  while (i < left.length) {
    sorted[k++] = left[i++];
  }

  while (j < right.length) {
    sorted[k++] = right[j++];
  }

  return { sorted, comparisons };
}

/**
 * Fungsi rekursif Merge Sort (Divide & Conquer).
 * Bagi array menjadi dua bagian, sorting masing-masing secara rekursif,
 * lalu menggabungkannya dan menjumlahkan total perbandingannya.
 *
 * @param {Array<object>} arr
 * @returns {{ sorted: Array<object>, comparisons: number }}
 */
export function sorting(arr) {
  const n = arr.length;
  if (n <= 1) {
    return { sorted: arr, comparisons: 0 };
  }

  const mid = Math.floor(n / 2);
  const left = new Array(mid);
  const right = new Array(n - mid);

  for (let i = 0; i < mid; i++) {
    left[i] = arr[i];
  }
  for (let i = mid; i < n; i++) {
    right[i - mid] = arr[i];
  }

  const leftResult = sorting(left);
  const rightResult = sorting(right);
  const merged = merge(leftResult.sorted, rightResult.sorted);

  return {
    sorted: merged.sorted,
    comparisons:
      leftResult.comparisons + rightResult.comparisons + merged.comparisons,
  };
}

/**
 * Pengukuran waktu eksekusi untuk Merge Sort manual.
 *
 * @param {Array<object>} products
 * @returns {{
 *   sorted: Array<object>,
 *   comparisons: number,
 *   executionTimeMs: number,
 *   algorithmName: string
 * }}
 */
export function mergeSort(products) {
  const startTime = performance.now();
  const { sorted, comparisons } = sorting(products);
  const endTime = performance.now();

  return {
    sorted,
    comparisons,
    executionTimeMs: endTime - startTime,
    algorithmName: "Merge Sort (Manual Rekursif)",
  };
}
