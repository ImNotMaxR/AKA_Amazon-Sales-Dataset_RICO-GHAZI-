import { useCallback, useEffect, useState } from "react";
import { apiClient } from "../services/apiClient.js";
import { useDebounce } from "./useDebounce.js";

/**
 * Custom Hook useCatalog
 * Mengelola seluruh state filter katalog (Kategori, Range Harga, dan
 * Rating 0..5 step 0.5 yang seluruhnya ter-debounce) serta pagination produk.
 */
export function useCatalog(client = apiClient) {
  // Semua filter pakai debounce biar ga nembak API terus waktu user lagi milih cepat
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [debouncedCategoryKey, setDebouncedCategoryKey] = useDebounce(
    selectedCategories.join(","),
  );
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [debouncedMinPrice, setDebouncedMinPrice] = useDebounce(minPrice);
  const [debouncedMaxPrice, setDebouncedMaxPrice] = useDebounce(maxPrice);
  const [minRating, setMinRating] = useState(0);
  const [debouncedMinRating, setDebouncedMinRating] = useDebounce(minRating);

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

  // Ambil daftar produk dari API pakai nilai filter yang udah lewat masa debounce
  const fetchProducts = useCallback(
    async (pageNumber = 1) => {
      setIsLoading(true);
      setError("");
      try {
        const categories = debouncedCategoryKey
          ? debouncedCategoryKey.split(",")
          : [];
        const data = await client.getProducts({
          page: pageNumber,
          limit: pageSize,
          categories,
          minPrice: debouncedMinPrice,
          maxPrice: debouncedMaxPrice,
          minRating: debouncedMinRating,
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
      debouncedCategoryKey,
      debouncedMinPrice,
      debouncedMaxPrice,
      debouncedMinRating,
      pageSize,
    ],
  );

  useEffect(() => {
    fetchProducts(1);
  }, [fetchProducts]);

  // Tambah atau lepas kategori yang dipilih user di bar chip horizontal
  const toggleCategory = (catKey) => {
    setSelectedCategories((prev) =>
      prev.includes(catKey)
        ? prev.filter((c) => c !== catKey)
        : [...prev, catKey],
    );
  };

  const clearCategories = () => {
    setSelectedCategories([]);
    setDebouncedCategoryKey("");
  };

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

  // Bersihin semua filter sekaligus biar tampilan balik ke katalog awal
  const resetFilters = () => {
    setSelectedCategories([]);
    setDebouncedCategoryKey("");
    setMinPrice("");
    setMaxPrice("");
    setDebouncedMinPrice("");
    setDebouncedMaxPrice("");
    setMinRating(0);
    setDebouncedMinRating(0);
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
