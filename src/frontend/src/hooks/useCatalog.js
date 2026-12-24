import { useCallback, useEffect, useState } from "react";
import { apiClient } from "../services/apiClient.js";
import { useDebounce } from "./useDebounce.js";

/**
 * Custom Hook useCatalog
 * Mengelola seluruh state filter katalog (Kategori, Range Harga ter-debounce,
 * Rating 0..5 step 0.5) dan pagination produk.
 */
export function useCatalog(client = apiClient) {
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [debouncedMinPrice, setDebouncedMinPrice] = useDebounce(minPrice);
  const [debouncedMaxPrice, setDebouncedMaxPrice] = useDebounce(maxPrice);
  const [minRating, setMinRating] = useState(0);

  const [products, setProducts] = useState([]);
  const [pageSize, setPageSize] = useState(25);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 25,
    totalItems: 0,
    totalPages: 1,
  });
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchProducts = useCallback(
    async (pageNumber = 1) => {
      setIsLoading(true);
      setError("");
      try {
        const data = await client.getProducts({
          page: pageNumber,
          limit: pageSize,
          categories: selectedCategories,
          minPrice: debouncedMinPrice,
          maxPrice: debouncedMaxPrice,
          minRating,
        });
        setProducts(data.items);
        setPagination(data.pagination);
      } catch (err) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    },
    [
      client,
      selectedCategories,
      debouncedMinPrice,
      debouncedMaxPrice,
      minRating,
      pageSize,
    ],
  );

  useEffect(() => {
    fetchProducts(1);
  }, [fetchProducts]);

  const toggleCategory = (catKey) => {
    setSelectedCategories((prev) =>
      prev.includes(catKey)
        ? prev.filter((c) => c !== catKey)
        : [...prev, catKey],
    );
  };

  const clearCategories = () => setSelectedCategories([]);

  const applyPricePreset = (min, max) => {
    if (minPrice === min && maxPrice === max) {
      setMinPrice("");
      setMaxPrice("");
      setDebouncedMinPrice("");
      setDebouncedMaxPrice("");
    } else {
      setMinPrice(min);
      setMaxPrice(max);
      setDebouncedMinPrice(min);
      setDebouncedMaxPrice(max);
    }
  };

  const resetFilters = () => {
    setSelectedCategories([]);
    setMinPrice("");
    setMaxPrice("");
    setDebouncedMinPrice("");
    setDebouncedMaxPrice("");
    setMinRating(0);
  };

  const hasActiveFilters =
    selectedCategories.length > 0 ||
    minPrice !== "" ||
    maxPrice !== "" ||
    minRating > 0;

  return {
    selectedCategories,
    minPrice,
    maxPrice,
    minRating,
    products,
    pageSize,
    pagination,
    isLoading,
    error,
    hasActiveFilters,
    setMinPrice,
    setMaxPrice,
    setMinRating,
    setPageSize,
    toggleCategory,
    clearCategories,
    applyPricePreset,
    resetFilters,
    goToPage: fetchProducts,
  };
}
