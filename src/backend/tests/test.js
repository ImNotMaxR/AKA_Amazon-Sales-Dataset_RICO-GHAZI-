/**
 * Verifikasi Kebenaran Algoritma (Unit & Consistency Check)
 * Memastikan Merge Sort, Binary Search, Linear Search, dan SearchInterface
 * bekerja akurat pada dataset asli amazon.csv dengan laporan berwarna [PASS] / [FAILED].
 */

import assert from "node:assert/strict";
import { loadDataset } from "../services/dataLoader.js";
import { ProductSearchContext } from "../algorithms/searchInterface.js";
import { LinearSearch } from "../algorithms/linearSearch.js";
import { BinarySearch } from "../algorithms/binarySearch.js";
import { mergeSort } from "../algorithms/mergeSort.js";

const COLOR = {
  reset: "\x1b[0m",
  bold: "\x1b[1m",
  green: "\x1b[32m",
  red: "\x1b[31m",
  cyan: "\x1b[36m",
  dim: "\x1b[2m",
};

const DIVIDER = "========================================";

let passed = 0;
let failed = 0;

function printSection(title) {
  console.log(`\n${COLOR.cyan}${COLOR.bold}${DIVIDER}`);
  console.log(title);
  console.log(`${DIVIDER}${COLOR.reset}`);
}

function runTest(name, fn) {
  try {
    const detail = fn();
    passed++;
    const suffix = detail ? ` ${COLOR.dim}— ${detail}${COLOR.reset}` : "";
    console.log(`${COLOR.green}${COLOR.bold}[PASS]${COLOR.reset} ${name}${suffix}`);
  } catch (err) {
    failed++;
    console.error(
      `${COLOR.red}${COLOR.bold}[FAILED]${COLOR.reset} ${name} ${COLOR.dim}— ${err.message}${COLOR.reset}`,
    );
  }
}

const { products, stats } = loadDataset();
const linearStrategy = new LinearSearch();
const binaryStrategy = new BinarySearch();
const context = new ProductSearchContext();
const WORST_CASE_NOT_FOUND_ID = "ZZZZZZZZZZ";

console.log(
  `Dataset dimuat: ${stats.uniqueProductCount} produk unik (raw: ${stats.totalRawRows})`,
);

// Merge Sort manual
printSection("MERGE SORT TEST");
let sorted = [];
runTest("Merge Sort manual (ascending by product_id)", () => {
  const result = mergeSort(products);
  sorted = result.sorted;
  assert.equal(
    sorted.length,
    products.length,
    "Panjang array hasil Merge Sort harus sama",
  );
  for (let i = 1; i < sorted.length; i++) {
    assert.ok(
      sorted[i - 1].product_id <= sorted[i].product_id,
      `Array tidak terurut pada indeks ${i}: ${sorted[i - 1].product_id} > ${sorted[i].product_id}`,
    );
  }
  return `${result.comparisons} perbandingan, ${result.executionTimeMs.toFixed(3)} ms`;
});

const maxBinarySteps = Math.floor(Math.log2(sorted.length || 1)) + 1;

// Binary Search (Rekursif)
printSection("BINARY SEARCH TEST");
runTest("Best Case (indeks tengah)", () => {
  const midIdx = Math.floor((sorted.length - 1) / 2);
  context.setStrategy(binaryStrategy);
  const res = context.executeSearch(sorted, sorted[midIdx].product_id);
  assert.equal(res.found, true, "Produk tengah harus ditemukan");
  assert.equal(res.comparisons, 1, "Best case Binary Search harus 1 langkah");
  assert.equal(res.index, midIdx, "Indeks ditemukan harus sesuai posisi mid");
  return `ID ${sorted[midIdx].product_id}, ${res.comparisons} langkah`;
});

runTest(`Semua ${products.length} produk unik`, () => {
  context.setStrategy(binaryStrategy);
  for (let i = 0; i < products.length; i++) {
    const targetId = products[i].product_id;
    const res = context.executeSearch(sorted, targetId);
    assert.equal(res.found, true, `Binary harus menemukan ${targetId}`);
    assert.equal(res.product.product_id, targetId);
    assert.ok(
      res.comparisons <= maxBinarySteps,
      `Langkah Binary (${res.comparisons}) melebihi batas teoritis (${maxBinarySteps})`,
    );
  }
  return `100% ditemukan, maks <= ${maxBinarySteps} langkah`;
});

runTest("Worst Case (ID tidak ditemukan)", () => {
  context.setStrategy(binaryStrategy);
  const res = context.executeSearch(sorted, WORST_CASE_NOT_FOUND_ID);
  assert.equal(
    res.found,
    false,
    "ID tidak terdaftar harus mengembalikan found=false",
  );
  assert.equal(
    res.comparisons,
    maxBinarySteps,
    `Worst case Binary Search harus ${maxBinarySteps} langkah`,
  );
  return `ID ${WORST_CASE_NOT_FOUND_ID}, ${res.comparisons} langkah`;
});

// Linear Search (Iteratif)
printSection("LINEAR SEARCH TEST");
runTest("Best Case (indeks 0)", () => {
  context.setStrategy(linearStrategy);
  const res = context.executeSearch(products, products[0].product_id);
  assert.equal(res.found, true, "Produk indeks 0 harus ditemukan");
  assert.equal(res.comparisons, 1, "Best case Linear Search harus 1 langkah");
  assert.equal(res.index, 0, "Indeks ditemukan harus 0");
  return `ID ${products[0].product_id}, ${res.comparisons} langkah`;
});

runTest(`Semua ${products.length} produk unik`, () => {
  context.setStrategy(linearStrategy);
  for (let i = 0; i < products.length; i++) {
    const targetId = products[i].product_id;
    const res = context.executeSearch(products, targetId);
    assert.equal(res.found, true, `Linear harus menemukan ${targetId}`);
    assert.equal(res.product.product_id, targetId);
  }
  return "100% ditemukan";
});

runTest("Worst Case (ID tidak ditemukan)", () => {
  context.setStrategy(linearStrategy);
  const res = context.executeSearch(products, WORST_CASE_NOT_FOUND_ID);
  assert.equal(
    res.found,
    false,
    "ID tidak terdaftar harus mengembalikan found=false",
  );
  assert.equal(
    res.comparisons,
    products.length,
    `Worst case Linear Search harus ${products.length} langkah`,
  );
  return `ID ${WORST_CASE_NOT_FOUND_ID}, ${res.comparisons} langkah`;
});

// Konsistensi penuh Linear Search vs Binary Search
printSection("CONSISTENCY TEST (LINEAR VS BINARY)");
runTest("Konsistensi hasil Linear Search vs Binary Search", () => {
  for (let i = 0; i < products.length; i++) {
    const targetId = products[i].product_id;

    context.setStrategy(linearStrategy);
    const rLin = context.executeSearch(products, targetId);

    context.setStrategy(binaryStrategy);
    const rBin = context.executeSearch(sorted, targetId);

    assert.equal(rLin.product?.product_id, rBin.product?.product_id);
    assert.equal(rLin.product?.product_name, rBin.product?.product_name);
  }
  return `Seluruh ${products.length} produk identik antara kedua algoritma`;
});

printSection("RINGKASAN PENGUJIAN");
console.log(
  `${COLOR.green}${COLOR.bold}${passed} PASS${COLOR.reset}, ${COLOR.red}${COLOR.bold}${failed} FAILED${COLOR.reset}\n`,
);
if (failed > 0) {
  process.exitCode = 1;
}
