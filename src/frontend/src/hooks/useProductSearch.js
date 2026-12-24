import { useCallback, useState } from "react";
import { apiClient } from "../services/apiClient.js";
import { useDebounce } from "./useDebounce.js";

/**
 * Custom Hook useProductSearch
 * Mengelola state input `product_id` (ter-debounce), pemilihan mode algoritma,
 * dan hasil pencarian.
 */
export function useProductSearch(client = apiClient) {
  const [productId, setProductId] = useState("");
  const [debouncedProductId, setDebouncedProductId] = useDebounce(productId);
  // Simpan ID terakhir yang udah dicari biar debounce ga jalan dua kali
  const [lastExecutedId, setLastExecutedId] = useState("");
  const [algorithm, setAlgorithm] = useState("linear");
  const [searchResult, setSearchResult] = useState(null);
  const [isSearching, setIsSearching] = useState(false);
  const [searchError, setSearchError] = useState("");

  // Eksekusi pencarian ke backend dan langsung sinkronin state debounce-nya
  const executeSearch = useCallback(
    async (targetId, algoKey = algorithm) => {
      const trimmed = targetId.trim();
      if (!trimmed) return null;

      setLastExecutedId(trimmed);
      setProductId(trimmed);
      setDebouncedProductId(trimmed);
      setAlgorithm(algoKey);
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
    [algorithm, client, setDebouncedProductId],
  );

  // Kalau input dikosongin lewat tombol X, ikut kosongin nilai debounce biar ga cari ulang
  const handleProductIdChange = useCallback(
    (value) => {
      setProductId(value);
      if (!value.trim()) {
        setDebouncedProductId("");
        setLastExecutedId("");
      }
    },
    [setDebouncedProductId],
  );

  const clearResult = useCallback(() => {
    setSearchResult(null);
  }, []);

  // Cek apakah nilai input hasil debounce ini emang baru dan perlu dicari
  const trimmedDebouncedId = debouncedProductId.trim();
  const shouldSearchDebounced =
    Boolean(trimmedDebouncedId) && trimmedDebouncedId !== lastExecutedId;

  return {
    productId,
    debouncedProductId,
    shouldSearchDebounced,
    algorithm,
    searchResult,
    isSearching,
    searchError,
    setProductId: handleProductIdChange,
    setAlgorithm,
    executeSearch,
    clearResult,
  };
}
