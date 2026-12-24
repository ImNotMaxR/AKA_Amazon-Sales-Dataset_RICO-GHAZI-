/**
 * Search Routes (`/api/search`, `/api/search/linear`, `/api/search/binary`)
 */

import { Router } from "express";

export function createSearchRoutes({ searchController }) {
  const router = Router();

  router.get("/search", searchController.searchProduct);
  router.get("/search/linear", searchController.searchLinear);
  router.get("/search/binary", searchController.searchBinary);

  return router;
}
