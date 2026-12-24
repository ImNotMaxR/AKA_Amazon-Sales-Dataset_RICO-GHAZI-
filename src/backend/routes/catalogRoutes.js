/**
 * Catalog & Metadata Routes (`/api/health`, `/api/meta`, `/api/products`)
 */

import { Router } from "express";

export function createCatalogRoutes({ healthController, catalogController }) {
  const router = Router();

  router.get("/health", healthController.getHealth);
  router.get("/meta", healthController.getMeta);
  router.get("/products", catalogController.getProducts);

  return router;
}
