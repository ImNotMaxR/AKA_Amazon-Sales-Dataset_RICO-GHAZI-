/**
 * Dependency Injection Container
 *
 * Merakit seluruh dependencies backend (algorithms, repository, services, dan
 * controllers) di satu titik pusat.
 */

import path from "node:path";
import { fileURLToPath } from "node:url";

import { loadDataset } from "./services/dataLoader.js";
import { mergeSort } from "./algorithms/mergeSort.js";
import { LinearSearch } from "./algorithms/linearSearch.js";
import { BinarySearch } from "./algorithms/binarySearch.js";

import { CatalogRepository } from "./services/catalogRepository.js";
import { CatalogFilterService } from "./services/catalogFilterService.js";
import { SearchService } from "./services/searchService.js";
import { BenchmarkService } from "./services/benchmarkService.js";

import { createHealthController } from "./controllers/healthController.js";
import { createCatalogController } from "./controllers/catalogController.js";
import { createSearchController } from "./controllers/searchController.js";
import { createBenchmarkController } from "./controllers/benchmarkController.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export function createAppContainer() {
  const linearStrategy = new LinearSearch();
  const binaryStrategy = new BinarySearch();

  const catalogRepository = new CatalogRepository({
    loadDataset,
    sortFn: mergeSort,
    binaryStrategy,
  });

  const catalogFilterService = new CatalogFilterService(catalogRepository);
  const searchService = new SearchService({
    catalogRepository,
    strategies: [linearStrategy, binaryStrategy],
  });
  const benchmarkService = new BenchmarkService(
    path.resolve(__dirname, "benchmark/benchmark-results.json"),
  );

  const controllers = {
    healthController: createHealthController({
      catalogRepository,
      searchService,
    }),
    catalogController: createCatalogController({ catalogFilterService }),
    searchController: createSearchController({ searchService }),
    benchmarkController: createBenchmarkController({ benchmarkService }),
  };

  return {
    catalogRepository,
    catalogFilterService,
    searchService,
    benchmarkService,
    controllers,
  };
}
