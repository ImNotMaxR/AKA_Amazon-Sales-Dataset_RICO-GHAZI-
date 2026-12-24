/**
 * HealthController
 * Menangani endpoint `/api/health` dan `/api/meta`.
 */

export function createHealthController({ catalogRepository, searchService }) {
  return {
    getHealth(_req, res) {
      return res.json(catalogRepository.getHealthInfo());
    },

    getMeta(_req, res) {
      return res.json(
        catalogRepository.getMetaInfo(searchService.listAlgorithms()),
      );
    },
  };
}
