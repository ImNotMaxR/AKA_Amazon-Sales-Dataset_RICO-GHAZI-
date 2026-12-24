/**
 * BenchmarkService
 * Mengelola load hasil benchmark dari file JSON.
 */

import fs from "node:fs";

export class BenchmarkService {
  /**
   * @param {string} resultsFilePath
   */
  constructor(resultsFilePath) {
    this.resultsFilePath = resultsFilePath;
  }

  getBenchmarkResults() {
    if (!fs.existsSync(this.resultsFilePath)) {
      return {
        statusCode: 404,
        payload: {
          error:
            'File benchmark-results.json belum tersedia. Jalankan "npm run benchmark" setelah linearSearch.js selesai.',
        },
      };
    }

    const rawContent = fs.readFileSync(this.resultsFilePath, "utf-8").trim();
    if (!rawContent) {
      return {
        statusCode: 404,
        payload: {
          error:
            'Data benchmark masih kosong. Jalankan "npm run benchmark" setelah linearSearch.js selesai.',
        },
      };
    }

    return {
      statusCode: 200,
      payload: JSON.parse(rawContent),
    };
  }
}
