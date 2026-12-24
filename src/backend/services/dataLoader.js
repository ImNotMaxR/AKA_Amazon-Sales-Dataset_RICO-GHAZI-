/**
 * Loader & Normalizer untuk Amazon Sales Dataset (src/data/amazon.csv)
 *
 * Mengambil kolom yang digunakan pada aplikasi:
 * - product_id
 * - product_name
 * - category (+ main_category untuk filter sidebar)
 * - actual_price (+ actual_price_num untuk filter range price)
 * - rating (+ rating_num untuk filter rating pada sidebar)
 * - img_link
 * - product_link
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { parse } from "csv-parse/sync";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const DEFAULT_CSV_PATH = path.resolve(__dirname, "../../data/amazon.csv");

/**
 * Mengubah format harga menjadi angka.
 * @param {string} priceStr
 * @returns {number}
 */
export function parsePrice(priceStr) {
  if (!priceStr) return 0;
  const cleaned = String(priceStr).replace(/[^0-9.]/g, "");
  const value = Number.parseFloat(cleaned);
  return Number.isFinite(value) ? value : 0;
}

/**
 * Mengubah string rating menjadi angka.
 * @param {string} ratingStr
 * @returns {number | null}
 */
export function parseRating(ratingStr) {
  if (!ratingStr) return null;
  const value = Number.parseFloat(String(ratingStr).trim());
  return Number.isFinite(value) ? value : null;
}

/**
 * Format label kategori utama.
 * @param {string} rawCategory
 * @returns {{ key: string, label: string }}
 */
export function extractMainCategory(rawCategory) {
  if (!rawCategory) return { key: "Uncategorized", label: "Uncategorized" };
  const primary = String(rawCategory).split("|")[0].trim() || "Uncategorized";
  const label = primary
    .replace(/&/g, " & ")
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .replace(/\s+/g, " ")
    .trim();
  return { key: primary, label };
}

/**
 * Membaca amazon.csv, cleaning data produk berdasarkan product_id (kemunculan pertama),
 * serta menyiapkan metadata kategori dan rentang harga untuk UI e-commerce.
 *
 * @param {string} csvPath
 */
export function loadDataset(csvPath = DEFAULT_CSV_PATH) {
  if (!fs.existsSync(csvPath)) {
    throw new Error(`File dataset tidak ditemukan di: ${csvPath}`);
  }

  const rawContent = fs.readFileSync(csvPath, "utf-8");
  const records = parse(rawContent, {
    columns: true,
    skip_empty_lines: true,
    bom: true,
    relax_quotes: true,
  });

  const seenIds = new Set();
  const products = [];
  const categoryCountMap = new Map();
  let minPrice = Infinity;
  let maxPrice = 0;

  for (let i = 0; i < records.length; i++) {
    const row = records[i];
    const productId = (row.product_id || "").trim();
    if (!productId || seenIds.has(productId)) {
      continue;
    }

    seenIds.add(productId);
    const { key: mainCategoryKey, label: mainCategoryLabel } =
      extractMainCategory(row.category);
    const priceNum = parsePrice(row.actual_price);
    const ratingNum = parseRating(row.rating);

    if (priceNum > 0 && priceNum < minPrice) minPrice = priceNum;
    if (priceNum > maxPrice) maxPrice = priceNum;

    const existingCat = categoryCountMap.get(mainCategoryKey);
    if (existingCat) {
      existingCat.count++;
    } else {
      categoryCountMap.set(mainCategoryKey, {
        key: mainCategoryKey,
        label: mainCategoryLabel,
        count: 1,
      });
    }

    products.push({
      product_id: productId,
      product_name: (row.product_name || "").trim(),
      category: (row.category || "").trim(),
      main_category: mainCategoryKey,
      main_category_label: mainCategoryLabel,
      actual_price: (row.actual_price || "").trim(),
      actual_price_num: priceNum,
      rating: ratingNum !== null ? String(ratingNum.toFixed(1)) : "N/A",
      rating_num: ratingNum,
      img_link: (row.img_link || "").trim(),
      product_link: (row.product_link || "").trim(),
    });
  }

  const categories = Array.from(categoryCountMap.values());

  return {
    products,
    categories,
    priceRange: {
      min: minPrice === Infinity ? 0 : Math.floor(minPrice),
      max: Math.ceil(maxPrice),
    },
    stats: {
      totalRawRows: records.length,
      uniqueProductCount: products.length,
      duplicateCount: records.length - products.length,
    },
  };
}
