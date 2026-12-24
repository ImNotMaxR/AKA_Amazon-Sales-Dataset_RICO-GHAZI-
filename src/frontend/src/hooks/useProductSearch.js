import { useState } from "react";
import { apiClient } from "../services/apiClient.js";

/**
 * Custom Hook useProductSearch
 * Mengelola state input `product_id`, pemilihan mode algoritma, dan hasil pencarian.
 */
export function useProductSearch(client = apiClient) {
  const [productId, setProductId] = useState("");
  const [algorithm, setAlgorithm] = useState("binary");
  const [searchResult, setSearchResult] = useState(null);
  const [isSearching, setIsSearching] = useState(false);
  const [searchError, setSearchError] = useState("");

  const executeSearch = async (targetId, algoKey = algorithm) => {
    const trimmed = targetId.trim();
    if (!trimmed) return null;

    setProductId(trimmed);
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
  };

  const clearResult = () => setSearchResult(null);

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
