import React, { useEffect, useState } from "react";
import { apiClient } from "./services/apiClient.js";
import { useCatalog } from "./hooks/useCatalog.js";
import { useProductSearch } from "./hooks/useProductSearch.js";

import Navbar from "./components/Navbar.jsx";
import SearchBar from "./components/SearchBar.jsx";
import CatalogFilterBar from "./components/CatalogFilterBar.jsx";
import SearchMetricsPanel from "./components/SearchMetricsPanel.jsx";
import ProductCard from "./components/ProductCard.jsx";
import PaginationBar from "./components/PaginationBar.jsx";
import QuickTestPage from "./components/QuickTestPage.jsx";
import BenchmarkCharts from "./components/BenchmarkCharts.jsx";

export default function App() {
  const [activeTab, setActiveTab] = useState("catalog");
  const [meta, setMeta] = useState(null);
  const [benchmarkData, setBenchmarkData] = useState(null);
  const [metaError, setMetaError] = useState("");

  const catalog = useCatalog(apiClient);
  const search = useProductSearch(apiClient);

  useEffect(() => {
    apiClient
      .getMeta()
      .then((data) => setMeta(data))
      .catch((err) => setMetaError(err.message));

    apiClient.getBenchmark().then((data) => setBenchmarkData(data));
  }, []);

  const handleCatalogSearch = async (id, algo) => {
    setActiveTab("catalog");
    const res = await search.executeSearch(id, algo);
    if (res) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const apiError = metaError || catalog.error;

  return (
    <div className="app-shell">
      <Navbar
        activeTab={activeTab}
        onChangeTab={setActiveTab}
        uniqueProductCount={meta?.stats?.uniqueProductCount}
      />

      {activeTab === "catalog" && (
        <SearchBar
          productId={search.productId}
          onProductIdChange={search.setProductId}
          algorithm={search.algorithm}
          onAlgorithmChange={search.setAlgorithm}
          onSearch={handleCatalogSearch}
          isSearching={search.isSearching}
        />
      )}

      <main className="main-container">
        {apiError && (
          <div className="error-banner">
            <strong>Koneksi Backend Gagal:</strong> {apiError}. Pastikan server
            Node.js berjalan di port 3001 (<code>npm run dev</code> dari root
            proyek).
          </div>
        )}

        {search.searchError && (
          <div className="error-banner">
            <strong>Kesalahan Pencarian:</strong> {search.searchError}
          </div>
        )}

        {activeTab === "benchmark" ? (
          <BenchmarkCharts benchmarkData={benchmarkData} />
        ) : activeTab === "quicktest" ? (
          <QuickTestPage
            quickTestIds={meta?.quickTestIds || []}
            onRunQuickTest={(id, algo) => search.executeSearch(id, algo)}
            isSearching={search.isSearching}
            searchResult={search.searchResult}
            onCompareOther={(id, otherAlgo) =>
              search.executeSearch(id, otherAlgo)
            }
            onClearResult={search.clearResult}
          />
        ) : (
          <>
            <CatalogFilterBar
              categories={meta?.categories || []}
              selectedCategories={catalog.selectedCategories}
              onToggleCategory={catalog.toggleCategory}
              onClearCategories={catalog.clearCategories}
              minPrice={catalog.minPrice}
              maxPrice={catalog.maxPrice}
              onMinPriceChange={catalog.setMinPrice}
              onMaxPriceChange={catalog.setMaxPrice}
              onApplyPricePreset={catalog.applyPricePreset}
              minRating={catalog.minRating}
              onMinRatingChange={catalog.setMinRating}
              onResetFilters={catalog.resetFilters}
              priceRange={meta?.priceRange}
              hasActiveFilters={catalog.hasActiveFilters}
            />

            <SearchMetricsPanel
              result={search.searchResult}
              onCompareOther={handleCatalogSearch}
              onClose={search.clearResult}
            />

            <section className="catalog-section">
              <div className="catalog-toolbar">
                <div>
                  <h2>Katalog Produk Amazon</h2>
                  <p>
                    Menampilkan <strong>{catalog.products.length}</strong> dari{" "}
                    <strong>
                      {catalog.pagination.totalItems.toLocaleString("id-ID")}
                    </strong>{" "}
                    produk
                    {catalog.hasActiveFilters ? " sesuai filter aktif" : " unik"}
                  </p>
                </div>
              </div>

              {catalog.isLoading && catalog.products.length === 0 ? (
                <div className="catalog-empty">Memuat katalog produk...</div>
              ) : catalog.products.length === 0 ? (
                <div className="catalog-empty">
                  <p>
                    Tidak ada produk yang cocok dengan kombinasi filter saat
                    ini.
                  </p>
                  <button
                    type="button"
                    className="btn-reset-inline"
                    onClick={catalog.resetFilters}
                  >
                    Reset Semua Filter
                  </button>
                </div>
              ) : (
                <>
                  <div
                    className={`product-grid ${catalog.isLoading ? "is-updating" : ""}`}
                  >
                    {catalog.products.map((product) => (
                      <ProductCard
                        key={product.product_id}
                        product={product}
                        onTestSearch={(id) =>
                          handleCatalogSearch(id, search.algorithm)
                        }
                        isHighlighted={
                          search.searchResult?.found &&
                          search.searchResult.product?.product_id ===
                            product.product_id
                        }
                      />
                    ))}
                  </div>

                  <PaginationBar
                    pageSize={catalog.pageSize}
                    onPageSizeChange={catalog.setPageSize}
                    pagination={catalog.pagination}
                    onPageChange={catalog.goToPage}
                  />
                </>
              )}
            </section>
          </>
        )}
      </main>

      <footer className="footer">
        <p>
          Tugas Besar Analisis Kompleksitas Algoritma (CAK2BAB2) · Kelompok
          SE-49-04: Rico Rezkya (Linear Search) &amp; Ghazi Adila Ghifari (Merge
          Sort + Binary Search)
        </p>
      </footer>
    </div>
  );
}
