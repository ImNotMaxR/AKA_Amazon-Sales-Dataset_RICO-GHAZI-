/**
 * Benchmark Routes (`/api/benchmark`)
 */

import { Router } from "express";

export function createBenchmarkRoutes({ benchmarkController }) {
  const router = Router();

  router.get("/benchmark", benchmarkController.getBenchmark);

  return router;
}
