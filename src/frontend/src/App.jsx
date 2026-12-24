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

const BENCHMARK_VIEW_LABELS = {
  chart: "Grafik",
  table: "Tabel",
  breakeven: "Break Even Point",
};

export default function App() {
  const [activeTab, setActiveTab] = useState("catalog");
  const [catalogView, setCatalogView] = useState("list");
  const [benchmarkView, setBenchmarkView] = useState("chart");
  const [meta, setMeta] = useState(null);
  const [benchmarkData, setBenchmarkData] = useState(null);
  const [metaError, setMetaError] = useState("");

  const catalog = useCatalog(apiClient);
  const search = useProductSearch(apiClient);

  // Ambil metadata dataset dan hasil benchmark waktu halaman pertama kali dibuka
  useEffect(() => {
    apiClient
      .getMeta()
      .then((data) => setMeta(data))
      .catch((err) => setMetaError(err.message));

    apiClient.getBenchmark().then((data) => setBenchmarkData(data));
  }, []);

  // Tiap buka tab Laporan pengujian, ambil ulang data benchmark biar selalu update
  useEffect(() => {
    if (activeTab === "benchmark") {
      apiClient.getBenchmark().then((data) => {
        if (data) setBenchmarkData(data);
      });
    }
  }, [activeTab]);

  // Pindah tab utama dan reset tampilan katalog balik ke tabel daftar produk
  const handleChangeTab = (tab) => {
    setActiveTab(tab);
    if (tab === "catalog") {
      setCatalogView("list");
    }
  };

  // Jalanin pencarian lalu pindah ke halaman Detail Hasil Pencarian kalau ada hasilnya
  const handleCatalogSearch = async (id, algo) => {
    setActiveTab("catalog");
    const res = await search.executeSearch(id, algo);
    if (res) {
      setCatalogView("detail");
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  // Otomatis cari produk begitu user selesai ngetik dan jeda debounce lewat
  useEffect(() => {
    if (activeTab !== "catalog" || catalogView !== "list") return;
    if (!search.shouldSearchDebounced) return;

    search.executeSearch(search.debouncedProductId, search.algorithm).then((res) => {
      if (res) {
        setCatalogView("detail");
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    });
  }, [
    activeTab,
    catalogView,
    search.debouncedProductId,
    search.shouldSearchDebounced,
    search.algorithm,
    search.executeSearch,
  ]);

  // Balik dari halaman detail ke tabel katalog sambil bersihin hasil lama
  const handleBackToCatalog = () => {
    setCatalogView("list");
    search.clearResult();
  };

  const apiError = metaError || catalog.error;
  const isDetailView =
    activeTab === "catalog" && catalogView === "detail" && search.searchResult;

  const uniqueCount = meta?.stats?.uniqueProductCount;

  return (
    <div className="app-shell">
      <Navbar activeTab={activeTab} onChangeTab={handleChangeTab} />

      <div className="app-content">
        <header className="topbar">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            {isDetailView ? (
              <>
                <span className="breadcrumb-parent">Pencarian produk</span>
                <span className="breadcrumb-sep">/</span>
                <button
                  type="button"
                  className="breadcrumb-link"
                  onClick={handleBackToCatalog}
                >
                  Katalog
                </button>
                <span className="breadcrumb-sep">/</span>
                <strong className="breadcrumb-current">
                  Detail Hasil Pencarian
                </strong>
              </>
            ) : activeTab === "catalog" ? (
              <>
                <span className="breadcrumb-parent">Pencarian produk</span>
                <span className="breadcrumb-sep">/</span>
                <strong className="breadcrumb-current">Katalog</strong>
              </>
            ) : activeTab === "quicktest" ? (
              <>
                <span className="breadcrumb-parent">Analisis</span>
                <span className="breadcrumb-sep">/</span>
                <strong className="breadcrumb-current">Uji cepat</strong>
              </>
            ) : (
              <>
                <span className="breadcrumb-parent">Analisis</span>
                <span className="breadcrumb-sep">/</span>
                <strong className="breadcrumb-current">
                  {BENCHMARK_VIEW_LABELS[benchmarkView] || "Grafik"}
                </strong>
              </>
            )}
          </nav>
        </header>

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
            <BenchmarkCharts
              benchmarkData={benchmarkData}
              activeView={benchmarkView}
              onChangeView={setBenchmarkView}
            />
          ) : activeTab === "quicktest" ? (
            <QuickTestPage
              quickTestIds={meta?.quickTestIds || []}
              datasetSize={uniqueCount}
              onRunQuickTest={(id, algo) => search.executeSearch(id, algo)}
              isSearching={search.isSearching}
              searchResult={search.searchResult}
              onCompareOther={(id, otherAlgo) =>
                search.executeSearch(id, otherAlgo)
              }
              onClearResult={search.clearResult}
            />
          ) : isDetailView ? (
            <div className="detail-result-page">
              <div className="page-header-row">
                <div>
                  <h1 className="page-title">Detail Hasil Pencarian</h1>
                  <p className="page-subtitle">
                    Lihat status verifikasi, detail produk, dan metrik uji.
                  </p>
                </div>

                <button
                  type="button"
                  className="btn-back-catalog"
                  onClick={handleBackToCatalog}
                >
                  Kembali ke katalog
                </button>
              </div>

              <SearchMetricsPanel
                variant="detail"
                result={search.searchResult}
                onCompareOther={handleCatalogSearch}
                onClose={handleBackToCatalog}
              />
            </div>
          ) : (
            <div className="catalog-page">
              <div className="page-header-row">
                <div>
                  <h1 className="page-title">Katalog produk</h1>
                  <p className="page-subtitle">
                    {typeof uniqueCount === "number"
                      ? `${uniqueCount.toLocaleString("id-ID")} produk unik dari Amazon Sales Dataset.`
                      : "Daftar produk unik dari Amazon Sales Dataset."}
                  </p>
                </div>

                <div className="algo-toggle-group">
                  <span className="algo-toggle-label">Algoritma pencarian</span>
                  <div
                    className="segmented-control"
                    role="group"
                    aria-label="Pilih Algoritma Pencarian"
                  >
                    <button
                      type="button"
                      className={`segmented-btn ${search.algorithm === "linear" ? "active" : ""}`}
                      onClick={() => search.setAlgorithm("linear")}
                    >
                      Linear iteratif
                    </button>
                    <button
                      type="button"
                      className={`segmented-btn ${search.algorithm === "binary" ? "active" : ""}`}
                      onClick={() => search.setAlgorithm("binary")}
                    >
                      Binary rekursif
                    </button>
                  </div>
                </div>
              </div>

              <section className="catalog-card">
                <SearchBar
                  productId={search.productId}
                  onProductIdChange={search.setProductId}
                  algorithm={search.algorithm}
                  onSearch={handleCatalogSearch}
                  isSearching={search.isSearching}
                  onResetFilters={catalog.resetFilters}
                  hasActiveFilters={catalog.hasActiveFilters}
                />

                <CatalogFilterBar
                  categories={meta?.categories || []}
                  selectedCategories={catalog.selectedCategories}
                  onToggleCategory={catalog.toggleCategory}
                  onClearCategories={catalog.clearCategories}
                  minPrice={catalog.minPrice}
                  maxPrice={catalog.maxPrice}
                  onMinPriceChange={catalog.setMinPrice}
                  onMaxPriceChange={catalog.setMaxPrice}
                  minRating={catalog.minRating}
                  onMinRatingChange={catalog.setMinRating}
                  priceRange={meta?.priceRange}
                />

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
                      className={`catalog-table-wrap ${catalog.isLoading ? "is-updating" : ""}`}
                    >
                      <table className="catalog-table">
                        <thead>
                          <tr>
                            <th className="col-id">product_id</th>
                            <th className="col-name">Nama produk</th>
                            <th className="col-cat">Kategori</th>
                            <th className="col-price">Harga</th>
                            <th className="col-rating">Rating</th>
                            <th className="col-action">Aksi</th>
                          </tr>
                        </thead>
                        <tbody>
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
                        </tbody>
                      </table>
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
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
