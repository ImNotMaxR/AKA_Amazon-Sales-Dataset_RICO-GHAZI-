/**
 * Entry Point Backend REST API — Amazon CS Product Lookup (Node.js + Express)
 */

import express from "express";
import cors from "cors";

import { createAppContainer } from "./container.js";
import { createApiRouter } from "./routes/index.js";

const app = express();
const PORT = process.env.PORT || 3001;

const container = createAppContainer();

app.use(cors());
app.use(express.json());
app.use("/api", createApiRouter(container.controllers));

app.listen(PORT, () => {
  const { stats, initialSortStats } =
    container.catalogRepository.getStartupSummary();
  console.log("=============================================================");
  console.log(
    ` Amazon CS Product Lookup API berjalan di http://localhost:${PORT}`,
  );
  console.log(
    ` Dataset : ${stats.uniqueProductCount} produk unik (dari ${stats.totalRawRows} baris CSV)`,
  );
  console.log(
    ` Pre-Sort: ${initialSortStats.algorithmName} -> ${initialSortStats.comparisons} perbandingan (${initialSortStats.executionTimeMs.toFixed(3)} ms)`,
  );
  console.log("=============================================================");
});
