/**
 * BenchmarkController
 * Menangani endpoint data benchmark (`/api/benchmark`).
 */

export function createBenchmarkController({ benchmarkService }) {
  return {
    getBenchmark(_req, res) {
      const { statusCode, payload } = benchmarkService.getBenchmarkResults();
      return res.status(statusCode).json(payload);
    },
  };
}
