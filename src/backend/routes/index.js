/**
 * Root API Router — Menggabungkan seluruh domain route di bawah `/api`
 */

import { Router } from "express";
import { createCatalogRoutes } from "./catalogRoutes.js";
import { createSearchRoutes } from "./searchRoutes.js";
import { createBenchmarkRoutes } from "./benchmarkRoutes.js";

export function createApiRouter(controllers) {
  const router = Router();

  router.use(createCatalogRoutes(controllers));
  router.use(createSearchRoutes(controllers));
  router.use(createBenchmarkRoutes(controllers));

  return router;
}
