/**
 * ============================================================================
 * MODUL ALGORITMA: BINARY SEARCH (REKURSIF)
 * Penanggung Jawab : Ghazi Adila Ghifari (NIM: 103022500009)
 * ============================================================================
 *
 * Implementasi Binary Search dengan metode Divide and Conquer
 * pada array produk yang sudah diurutkan ascending berdasarkan `product_id`
 * menggunakan Merge Sort pada `mergeSort.js`.
 *
 * Pengukuran waktu dilakukan pada pemanggilan fungsi rekursif menggunakan `performance.now()`.
 */

import { performance } from "node:perf_hooks";
import { SearchInterface } from "./searchInterface.js";

/**
 * Fungsi rekursif Binary Search.
 *
 * @param {Array<object>} sortedProducts - Array produk terurut ascending berdasarkan product_id
 * @param {string} targetId - `product_id` yang dicari
 * @param {number} low - Batas bawah
 * @param {number} high - Batas atas
 * @param {number} comparisons - Jumlah perbandingan
 * @returns {{ index: number, comparisons: number }}
 */
export function binarySearchRecursive(
  sortedProducts,
  targetId,
  low,
  high,
  comparisons = 0,
) {
  if (low > high) {
    return { index: -1, comparisons };
  }

  const nextComparisons = comparisons + 1;
  const mid = Math.floor((low + high) / 2);
  const midId = sortedProducts[mid].product_id;

  if (midId === targetId) {
    return { index: mid, comparisons: nextComparisons };
  }

  if (targetId < midId) {
    return binarySearchRecursive(
      sortedProducts,
      targetId,
      low,
      mid - 1,
      nextComparisons,
    );
  }

  return binarySearchRecursive(
    sortedProducts,
    targetId,
    mid + 1,
    high,
    nextComparisons,
  );
}

/**
 * Pengukuran untuk Binary Search Rekursif.
 *
 * @param {Array<object>} sortedProducts
 * @param {string} targetId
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
export function binarySearch(sortedProducts, targetId) {
  const startTime = performance.now();
  const { index: foundIndex, comparisons } = binarySearchRecursive(
    sortedProducts,
    targetId,
    0,
    sortedProducts.length - 1,
  );
  const endTime = performance.now();

  return {
    found: foundIndex !== -1,
    product: foundIndex !== -1 ? sortedProducts[foundIndex] : null,
    index: foundIndex,
    comparisons,
    executionTimeMs: endTime - startTime,
    algorithmName: "Binary Search (Rekursif)",
    algorithmKey: "binary",
  };
}

/**
 * Implementasi SearchInterface untuk Binary Search (Rekursif).
 * Membutuhkan data yang telah diurutkan terlebih dahulu menggunakan mergeSort.js.
 */
export class BinarySearch extends SearchInterface {
  get name() {
    return "Binary Search (Rekursif)";
  }

  get key() {
    return "binary";
  }

  get requiresSorted() {
    return true;
  }

  get complexity() {
    return {
      best: "O(1)",
      average: "O(log n)",
      worst: "O(log n)",
      space: "O(log n)",
    };
  }

  search(sortedProducts, targetId) {
    return binarySearch(sortedProducts, targetId);
  }
}
