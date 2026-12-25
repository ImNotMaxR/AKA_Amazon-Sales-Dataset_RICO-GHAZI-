import { useCallback, useState } from "react";
import { apiClient } from "../services/apiClient.js";

/**
 * Custom Hook useProductSearch
 * Mengelola state input `product_id`, pemilihan mode algoritma,
 * dan hasil pencarian saat tombol Cari diklik.
 */
export function useProductSearch(client = apiClient) {
  const [productId, setProductId] = useState("");
  const [algorithm, setAlgorithm] = useState("linear");
  const [searchResult, setSearchResult] = useState(null);
  const [isSearching, setIsSearching] = useState(false);
  const [searchError, setSearchError] = useState("");

  // Eksekusi pencarian ke backend sesuai targetId dan algoritma aktif
  // syncInput=false dipakai biar ID dari Uji cepat ga kebawa ke searchbar Katalog
  const executeSearch = useCallback(
    async (targetId, algoKey = algorithm, { syncInput = true } = {}) => {
      const trimmed = targetId.trim();
      if (!trimmed) return null;

      if (syncInput) {
        setProductId(trimmed);
        setAlgorithm(algoKey);
      }
      setIsSearching(true);
      setSearchError("");

      try {
        const data = await client.searchProduct(trimmed, algoKey);
        setSearchResult(data);
        return data;
      } catch (err) {
        setSearchError(err.message);
        return null;
      } finally {
        setIsSearching(false);
      }
    },
    [algorithm, client],
  );

  const clearResult = useCallback(() => {
    setSearchResult(null);
  }, []);

  return {
    productId,
    algorithm,
    searchResult,
    isSearching,
    searchError,
    setProductId,
    setAlgorithm,
    executeSearch,
    clearResult,
  };
}
