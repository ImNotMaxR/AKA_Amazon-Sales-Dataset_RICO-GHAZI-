# Pencarian Produk Amazon Sales Dataset Menggunakan Linear Search (Iteratif) dan Binary Search (Rekursif)

- **Mata Kuliah:** Analisis Kompleksitas Algoritma (CAK2BAB2)
- **Semester:** Ganjil 2026/2027
- **Kelas:** SE-49-04
- **Studi Kasus:** #21 — Fitur Pencarian Produk (Tool Internal Marketplace)
- **Repositori:** `AKA_Amazon-Sales-Dataset_RICO-GHAZI-`

Repositori ini dibuat untuk memenuhi Tugas Besar mata kuliah **Analisis Kompleksitas Algoritma (CAK2BAB2)**. Aplikasi yang dibangun merupakan tool internal marketplace berbasis web bergaya e-commerce bagi staf _customer service_ untuk mencari dan memverifikasi detail produk berdasarkan `product_id` dari **1.351 produk unik** pada **Amazon Sales Dataset**. Proyek ini membandingkan secara teoritis dan empiris efisiensi algoritma **Linear Search (Iteratif)** dan **Binary Search (Rekursif)** (didukung **Merge Sort manual**) yang diakses melalui satu kontrak interface bersama (**Strategy Pattern**).

---

## Tim Pengembang

```text
+------------------------------------------------------------------------------+
|                                TIM PENGEMBANG                                |
+---------------------+----------------------+---------------------------------+
| Nama & NIM          | Modul Algoritma      | Fokus Pengerjaan                |
+---------------------+----------------------+---------------------------------+
| Rico Rezkya         | Linear Search        | Implementasi linear             |
| NIM: 103022500008   | (Iteratif)           | search (linearSearch.js)        |
+---------------------+----------------------+---------------------------------+
| Ghazi Adila Ghifari | Merge Sort Manual &  | Sorting manual (mergeSort.js) & |
| NIM: 103022500009   | Binary Search (Rek.) | bagi dua rekursif (binarySearch)|
+---------------------+----------------------+---------------------------------+
```

Setiap algoritma pencarian dan pengurutan dipisahkan ke dalam file modul independen di dalam `src/backend/algorithms/` dan dihubungkan melalui satu kontrak bersama (`searchInterface.js`) agar pembagian tanggung jawab jelas serta memudahkan pengujian dan presentasi.

---

## Deskripsi Studi Kasus dan Permasalahan

Dalam operasional marketplace, staf _customer service_ sering menerima keluhan atau pertanyaan pelanggan yang menyertakan kode identifikasi produk (`product_id` , misalnya `B07JW9H4J1`). Ketika katalog sudah mencapai lebih dari 1.000 produk, pengecekan secara manual atau penggunaan algoritma pencarian yang tidak optimal akan memperlambat verifikasi tiket pelanggan, terutama ketika volume pencarian tinggi atau ID produk tidak terdaftar di sistem.

Proyek ini membangun aplikasi pencarian produk internal sekaligus membandingkan dua pendekatan algoritma berbeda pencarian linear iteratif tanpa pengurutan awal (**Linear Search**) versus pencarian bagi-dua rekursif pada data terurut (**Binary Search** dengan **Merge Sort manual**) — untuk membuktikan perbedaan pertumbuhan waktu eksekusi dan jumlah langkah pada berbagai ukuran masukan.

### User Story

> _"Sebagai staf customer service, saya ingin mencari produk berdasarkan `product_id` dari 1.000+ produk, sehingga saya bisa cepat memverifikasi detail produk saat menangani keluhan pelanggan."_

### Dataset yang Digunakan

- **Nama dataset:** Amazon Sales Dataset
- **Sumber:** [Kaggle - Amazon Sales Dataset (`karkavelrajaj/amazon-sales-dataset`)](https://www.kaggle.com/datasets/karkavelrajaj/amazon-sales-dataset)
- **Lokasi file lokal:** `src/data/amazon.csv`
- **Jumlah data asli hasil import:** **1.465 baris mentah** dengan **1.351 `product_id` unik** (terdapat 114 baris dengan `product_id` berulang pada sub-kategori berbeda). Proses loader melakukan deduplikasi dengan mempertahankan kemunculan pertama agar hasil pencarian antara Linear Search dan Binary Search selalu deterministik dan konsisten.
- **Kolom yang digunakan (7 kolom):**
  - `product_id` — Kunci utama pencarian (format ASIN Amazon).
  - `product_name` — Nama lengkap produk pada _product card_.
  - `category` — Hierarki kategori produk (kategori utama sebelum pemisah `|` diekstrak untuk filter chip kategori).
  - `actual_price` — Harga asli produk dalam Rupee (`₹`) atau mata uang India, sekaligus diparsing ke nilai numerik untuk filter _range price_.
  - `rating` — Nilai rating produk untuk mendukung filter rating minimal 5 bintang (kelipatan `0.5`).
  - `img_link` — Tautan gambar produk yang ditampilkan pada _product card_ (dilengkapi _fallback_ jika gambar gagal dimuat).
  - `product_link` — Tautan langsung menuju halaman produk di Amazon.
- **Pengelolaan data uji:** Seluruh 20 ukuran data uji dalam rentang `100` s.d. `1.000` (`n = 114` s.d. `988`) diambil langsung via _sampling_ berurutan dari 1.351 data unik asli `amazon.csv` tanpa membuat data acak buatan.

### Fitur Aplikasi

- **Searchbar Pencarian `product_id` & Dropdown Algoritma:** Input `product_id` di bagian atas halaman utama dilengkapi dropdown pilihan `Linear Search (Iteratif)` dan `Binary Search (Rekursif)` serta tombol perbandingan cepat ke algoritma lawan.
- **Filter Katalog Horizontal (Tanpa Sidebar):** Chip **Kategori** yang dapat digeser horizontal, input **Range Harga** (`Min — Max` dengan debouncing 400 ms & preset harga), serta pemilih **Rating Minimal 5 Bintang** dengan presisi kelipatan `0.5` (`0, 0.5, 1, ..., 5`).
- **Katalog Produk Full-Width & Pagination Bawah:** Grid kartu produk dilengkapi pagination di bagian bawah dengan pilihan jumlah data per halaman (`10`, `25`, `50`, atau `100` produk).
- **Halaman Uji Cepat (Card View):** Tab khusus berisi 5 kartu skenario uji cepat (**Best Case Linear**, **Best Case Binary**, **Average Case Linear**, **Average Case Binary**, dan **Worst Case ID Tidak Ditemukan**) untuk demo langsung perbandingan langkah dan waktu eksekusi.
- **Panel Metrik Eksekusi:** Menampilkan status ditemukan/tidak, nama algoritma aktif, **jumlah langkah/perbandingan**, **waktu eksekusi murni (`performance.now()`)**, serta biaya _pre-sorting_ Merge Sort.
- **Tab Grafik Benchmark Interaktif:** Menampilkan 4 grafik perbandingan dari `src/backend/benchmark/benchmark-results.json` menggunakan Chart.js, mendukung perbandingan multi-perangkat berdasarkan CPU & RAM.
- **100% Implementasi Manual:** Tidak memakai `.find()`, `.indexOf()`, `.includes()`, maupun `Array.prototype.sort()` pada algoritma pencarian dan pengurutan.

---

## Algoritma yang Dipilih dan Relevansinya

### 1. Linear Search (Iteratif) — `src/backend/algorithms/linearSearch.js`

> **Status implementasi:** Selesai (Dikerjakan oleh Rico Rezkya — NIM: 103022500008, terverifikasi `8 PASS, 0 FAILED`)

Linear Search memeriksa elemen array satu per satu dari indeks `0` hingga `n - 1` menggunakan perulangan `for`. Pada setiap iterasi, penghitung langkah (`comparisons`) bertambah 1 lalu `products[i].product_id` dibandingkan dengan `targetId`. Jika cocok, perulangan langsung berhenti (_early exit_).

- **Relevansi terhadap studi kasus:** Linear Search tidak memerlukan data terurut. Pada marketplace dengan katalog kecil atau daftar produk yang sangat sering berubah (_insert/update_ terus-menerus), Linear Search langsung siap dipakai tanpa biaya sorting di awal. Namun, ketika jumlah produk meningkat dan ID yang dicari berada di posisi belakang atau tidak ada di dataset, waktu pencarian meningkat lurus mengikuti jumlah produk ($O(n)$).

### 2. Merge Sort Manual & Binary Search (Rekursif) — `mergeSort.js` & `binarySearch.js`

- **Merge Sort Manual (`src/backend/algorithms/mergeSort.js`):** Sebelum Binary Search dijalankan, salinan daftar produk diurutkan menaik (_ascending_) berdasarkan `product_id` secara manual menggunakan pendekatan _Divide and Conquer_ (`sorting()` dan `merge()` top-level dengan perbandingan string `left[i].product_id <= right[j].product_id`). Merge Sort dipilih karena memiliki kompleksitas stabil $\Theta(n \log n)$ pada semua kasus tanpa risiko degradasi $O(n^2)$.
- **Binary Search Rekursif (`src/backend/algorithms/binarySearch.js`):** Bekerja dengan membagi dua ruang pencarian (`low` hingga `high`) pada setiap pemanggilan fungsi rekursif. Elemen tengah `mid = Math.floor((low + high) / 2)` dibandingkan dengan `targetId`. Jika lebih kecil, rekursi berlanjut ke belahan kiri (`low .. mid - 1`); jika lebih besar, ke belahan kanan (`mid + 1 .. high`), hingga ditemukan atau batas habis (`low > high`).
- **Relevansi terhadap studi kasus:** Pada tool internal _customer service_ dengan lebih dari 1.000 produk yang relatif stabil dan dicari berulang kali sepanjang hari, Binary Search memangkas jumlah perbandingan secara drastis — maksimal hanya **10 langkah** untuk 1.000 produk (atau 11 langkah untuk 1.351 produk) dibandingkan hingga 1.000+ langkah pada Linear Search.

### 3. Penerapan Search Interface (Strategy Pattern) — `src/backend/algorithms/searchInterface.js`

Kedua algoritma diakses melalui satu kontrak interface seragam:

- **`SearchInterface` (Interface / Base Class):** Mewajibkan setiap algoritma (`LinearSearch` dan `BinarySearch`) mengimplementasikan properti `name`, `key`, `requiresSorted`, `complexity`, dan method `search(products, targetId)` dengan format return seragam (`found`, `product`, `index`, `comparisons`, `executionTimeMs`, `algorithmName`).
- **`ProductSearchContext` (Context):** Digunakan oleh `server.js`, `benchmark.js`, dan `test.js`. Perpindahan algoritma saat runtime cukup dilakukan dengan `searchContext.setStrategy(selectedStrategy)` lalu `searchContext.executeSearch(dataset, targetId)` tanpa mengubah kode pemanggil utama.

---

## Struktur Repositori

```text
AKA_Amazon-Sales-Dataset_RICO-GHAZI-/
├── package.json                           # Skrip root (concurrently) untuk menjalankan backend & frontend sekaligus
├── README.md                              # Dokumentasi utama dan laporan hasil pengujian
├── screenshots/                           # [TODO] Screenshot aplikasi berjalan & 4 grafik benchmark PNG
│   ├── 01-tampilan-awal.png               # Tampilan katalog e-commerce & bar filter horizontal
│   ├── 02-linear-search.png               # Hasil pencarian menggunakan Linear Search (iteratif)
│   ├── 03-binary-search.png               # Hasil pencarian menggunakan Binary Search (rekursif)
│   ├── 04-not-found.png                   # Kondisi product_id tidak ditemukan
│   ├── 05-grafik-best-case.png            # Grafik Best Case (Running Time vs n)
│   ├── 06-grafik-average-case.png         # Grafik Average Case (Running Time vs n)
│   ├── 07-grafik-worst-case.png           # Grafik Worst Case (Running Time vs n)
│   └── 08-grafik-dengan-biaya-sorting.png # Grafik Break-Even Point dengan biaya Merge Sort
└── src/
    ├── data/
    │   └── amazon.csv                     # Dataset asli Amazon Sales Dataset (Kaggle)
    ├── backend/
    │   ├── package.json                   # Dependency & skrip backend Node.js (ESM)
    │   ├── server.js                      # Entry point REST API Express (port 3001)
    │   ├── container.js                   # Dependency injection container (services & controllers)
    │   ├── routes/
    │   │   ├── index.js                   # Agregator seluruh domain route /api
    │   │   ├── catalogRoutes.js           # Route /health, /meta, /products
    │   │   ├── searchRoutes.js            # Route /search, /search/linear, /search/binary
    │   │   └── benchmarkRoutes.js         # Route /benchmark
    │   ├── controllers/
    │   │   ├── healthController.js        # Controller health & metadata
    │   │   ├── catalogController.js       # Controller katalog & filter produk
    │   │   ├── searchController.js        # Controller pencarian (/search, /search/linear, /search/binary)
    │   │   └── benchmarkController.js     # Controller data benchmark
    │   ├── algorithms/
    │   │   ├── searchInterface.js         # Kontrak SearchInterface (Strategy Pattern) & Context
    │   │   ├── linearSearch.js            # [Rico] Linear Search iteratif murni
    │   │   ├── mergeSort.js               # [Ghazi] Merge Sort rekursif manual
    │   │   └── binarySearch.js            # [Ghazi] Binary Search rekursif murni
    │   ├── services/
    │   │   ├── dataLoader.js              # Parser CSV & normalisasi amazon.csv
    │   │   ├── catalogRepository.js       # Repository dataset (unsorted, sorted, quick-test)
    │   │   ├── catalogFilterService.js    # Service filtering katalog & pagination
    │   │   ├── searchService.js           # Service pencarian berbasis SearchInterface
    │   │   └── benchmarkService.js        # Service untuk load benchmark-results.json
    │   ├── benchmark/
    │   │   ├── benchmark.js               # Skrip benchmark 20 ukuran data + generator 4 grafik PNG
    │   │   └── benchmark-results.json     # Data pengukuran empiris per perangkat (array objek)
    │   └── tests/
    │       └── test.js                    # Skrip verifikasi kebenaran algoritma ([PASS]/[FAILED])
    └── frontend/
        ├── package.json                   # React, Vite, Lucide Icons, Chart.js
        ├── vite.config.js                 # Proxy /api -> http://127.0.0.1:3001
        ├── index.html
        └── src/
            ├── main.jsx
            ├── App.jsx                    # Komponen utama aplikasi frontend
            ├── index.css                  # Styling antarmuka modern & responsif
            ├── services/
            │   └── apiClient.js           # Abstraksi HTTP client backend API
            ├── hooks/
            │   ├── useDebounce.js         # Custom hook debouncing
            │   ├── useCatalog.js          # Custom hook state katalog, filter & pagination
            │   └── useProductSearch.js    # Custom hook state pencarian product_id
            └── components/
                ├── Navbar.jsx             # Navigasi 3 tab & info dataset
                ├── SearchBar.jsx          # Searchbar product_id & dropdown mode algoritma
                ├── CatalogFilterBar.jsx   # Filter horizontal: Chip Kategori, Range Harga, Rating 5 Bintang (0–5 step 0.5)
                ├── PaginationBar.jsx      # Pagination bawah & pemilih jumlah data (10/25/50/100)
                ├── QuickTestPage.jsx      # Halaman Uji Cepat berbentuk 5 kartu skenario
                ├── SearchMetricsPanel.jsx # Metrik jumlah langkah, waktu eksekusi, kartu hasil
                ├── ProductCard.jsx        # Kartu produk (img_link, harga, rating, product_link)
                └── BenchmarkCharts.jsx    # Visualisasi interaktif 4 grafik & tabel benchmark
```

---

## Cara Menjalankan Aplikasi

- **Bahasa / Framework:** Full-Stack JavaScript — Backend **Node.js (ESM) + Express.js**, Frontend **React 18 + Vite**, Grafik **Chart.js** & **@resvg/resvg-js**.
- **Prasyarat:** Node.js v18+ (diuji pada Node.js v24.16.0) dan npm.

1. **Clone repositori ke komputer lokal:**

   ```bash
   git clone https://github.com/ImNotMaxR/AKA_Amazon-Sales-Dataset_RICO-GHAZI.git
   cd AKA_Amazon-Sales-Dataset_RICO-GHAZI-
   ```

2. **Install seluruh dependency (root, backend, dan frontend) sekaligus:**

   ```bash
   npm run install:all
   ```

3. **Jalankan backend dan frontend secara bersamaan dalam satu terminal (`concurrently`):**

   ```bash
   npm run dev
   ```

   - Backend API aktif di `http://localhost:3001`
   - Frontend Web App aktif di **`http://localhost:5173`**

4. **(Setelah `linearSearch.js` selesai) Jalankan verifikasi unit & benchmark dari root:**

   ```bash
   npm test          # Memverifikasi 100% kecocokan hasil Linear Search, Merge Sort, dan Binary Search
   npm run benchmark # Menjalankan benchmark 20 ukuran data & menghasilkan 4 grafik PNG di screenshots/
   ```

5. **Cara menggunakan fitur:**
   - Masukkan `product_id` (misalnya `B07JW9H4J1`) pada searchbar di halaman **Katalog & Pencarian**, pilih mode **Linear Search (Iteratif)** atau **Binary Search (Rekursif)** lewat dropdown, lalu klik **Cari Produk**.
   - Gunakan bar filter horizontal di bawah searchbar untuk menyaring katalog berdasarkan **Chip Kategori**, **Range Harga (₹)** (dengan debouncing 400 ms), dan **Rating Minimal 5 Bintang** (`0` s.d. `5` kelipatan `0.5`).
   - Atur jumlah produk per halaman (`10`, `25`, `50`, `100`) dan navigasi halaman pada pagination di bagian bawah katalog.
   - Buka tab **Uji Cepat** untuk menguji langsung 5 kartu skenario (Best Case, Average Case, dan Worst Case), atau tab **Grafik Benchmark** untuk melihat visualisasi interaktif hasil pengujian.

---

## Screenshot Aplikasi

> **Status:** `[TODO — Menunggu implementasi linearSearch.js selesai, lalu simpan 4 tangkapan layar aplikasi dari http://localhost:5173/ ke folder screenshots/]`

1. **Tampilan awal aplikasi, katalog e-commerce, dan bar filter horizontal**
   - `[TODO: screenshots/01-tampilan-awal.png]`
   - Penjelasan: Menampilkan header navigasi (Katalog & Pencarian, Uji Cepat, Grafik Benchmark), searchbar `product_id` beserta dropdown algoritma, bar filter horizontal (chip kategori, range harga, rating 5 bintang `0–5` step `0.5`), grid _product cards_, dan pagination bawah.

2. **Hasil pencarian dengan Linear Search (Iteratif)**
   - `[TODO: screenshots/02-linear-search.png]`
   - Penjelasan: Menampilkan panel metrik pencarian menggunakan `LinearSearch` melalui `ProductSearchContext`, memperlihatkan jumlah langkah/perbandingan linear, waktu eksekusi murni (`performance.now()`), status iteratif tanpa sorting, serta detail produk lengkap beserta tautan ke Amazon (`product_link`).

3. **Hasil pencarian dengan Binary Search (Rekursif)**
   - `[TODO: screenshots/03-binary-search.png]`
   - Penjelasan: Menampilkan hasil pencarian pada `product_id` yang sama menggunakan `BinarySearch`, memperlihatkan penurunan drastis jumlah langkah/perbandingan (maksimal 11 langkah untuk 1.351 produk) serta informasi biaya _pre-sorting_ Merge Sort manual di awal.

4. **Kondisi ketika `product_id` tidak ditemukan**
   - `[TODO: screenshots/04-not-found.png]`
   - Penjelasan: Menampilkan penanganan _worst case_ saat pengguna memasukkan ID tidak terdaftar (`ZZZZZZZZZZ`), menunjukkan status _Produk Tidak Ditemukan_ beserta jumlah langkah penuh yang ditempuh algoritma.

---

## Metodologi Pengujian

- **Fungsi pengukur waktu:** `performance.now()` dari modul bawaan Node.js `node:perf_hooks` (resolusi sub-microsecond).
- **Bagian yang diukur:** Timer dipasang **hanya membungkus eksekusi murni algoritma pencarian** di dalam `linearSearch()` dan `binarySearch()`. Waktu `mergeSort()` diukur pada blok terpisah agar biaya sorting awal dapat dianalisis tersendiri. Proses pembacaan CSV, HTTP, dan render React tidak ikut diukur.
- **Warm-up & Pengulangan:** Sebelum pencatatan dimulai, dilakukan fase _warm-up_ V8 JIT (4.000 iterasi pencarian dan 40 iterasi Merge Sort) agar kompilasi JIT awal tidak memengaruhi ukuran `n` kecil. Setiap titik data diambil dari **median 9 trial**, di mana tiap trial menjalankan **8.000 repetisi** untuk Best & Worst Case, multi-pass penuh terhadap seluruh `n` elemen untuk Average Case, serta **100 repetisi** untuk Merge Sort.
- **Environment pengujian:**
  - **Laptop Ghazi:** Windows 11 x64, CPU AMD Ryzen 5 5600H (12 threads @ 4.25 GHz), RAM 16 GB (13.9 GiB usable), Node.js `v24.16.0`.
  - **PC Rico (data benchmark aktif saat ini):** Windows 10 x64 (`10.0.19045`), CPU AMD Ryzen 5 3500 6-Core Processor, RAM 16 GB (`15.9 GB` terbaca di Node.js), Node.js `v24.21.0`.
  - *(Skrip `benchmark.js` otomatis menyimpan hasil tiap perangkat ke dalam satu file `src/backend/benchmark/benchmark-results.json` sebagai array objek terpisah berdasarkan kecocokan `environment.cpu` dan `environment.ramGB`.)*
- **Variasi ukuran data (`n`):** 20 ukuran data dalam rentang `100` s.d. `1.000`:
  **`n = [114, 163, 208, 257, 304, 349, 392, 438, 486, 531, 579, 624, 672, 718, 761, 809, 853, 897, 944, 988]`**.

### Skenario Pengujian

- **Best Case:**
  - _Linear Search:_ Target adalah `product_id` pada indeks pertama (`0`, yaitu `B07JW9H4J1`) di array asli.
  - _Binary Search:_ Target adalah `product_id` tepat di indeks tengah awal `mid = Math.floor((n - 1) / 2)` pada array terurut di masing-masing ukuran `n`.
  - _Alasan:_ Kedua skenario menghentikan algoritma tepat pada pemeriksaan pertama (`1` perbandingan), merepresentasikan batas bawah teoritis $O(1)$.
- **Average Case:**
  - _Linear Search & Binary Search:_ Menjalankan pencarian untuk **seluruh `n` elemen yang ada** di dalam subset (indeks `0` hingga `n - 1`) dengan probabilitas seragam $1/n$, lalu menghitung rata-rata jumlah perbandingan dan rata-rata waktu eksekusinya.
  - _Alasan:_ Menguji seluruh elemen subset secara merata menghilangkan bias pemilihan sampel tunggal dan menghasilkan nilai rata-rata empiris yang presisi mendekati ekspektasi matematis $(n + 1)/2$ untuk Linear Search dan $\approx \log_2 n - 1$ untuk Binary Search.
- **Worst Case:**
  - _Linear Search & Binary Search:_ Menggunakan 1 skenario yang sama, yaitu target `product_id` yang **tidak terdaftar di dataset** (`ZZZZZZZZZZ`). Pada Linear Search perulangan wajib memeriksa seluruh `n` elemen dari indeks `0` hingga `n - 1`, sedangkan pada Binary Search rekursi turun hingga kedalaman maksimum $\lfloor \log_2 n \rfloor + 1$ sampai kondisi basis `low > high`.
  - _Alasan:_ Kondisi ID tidak ditemukan (misalnya pelanggan salah mengetik kode produk) adalah kondisi nyata terburuk pada aplikasi CS karena kedua algoritma wajib menelusuri ruang pencarian secara maksimal.

---

## Kelas Kompleksitas dan Hasil Pengujian

### Rangkuman Kelas Kompleksitas

| Algoritma                      | Pendekatan |      Best Case       |          Average Case          |           Worst Case           | Prasyarat Data       |
| :----------------------------- | :--------- | :------------------: | :----------------------------: | :----------------------------: | :------------------- |
| **Linear Search**              | Iteratif   | $\Theta(1)$ / $O(1)$ |      $\Theta(n)$ / $O(n)$      |      $\Theta(n)$ / $O(n)$      | Tidak perlu terurut  |
| **Binary Search**              | Rekursif   | $\Theta(1)$ / $O(1)$ | $\Theta(\log n)$ / $O(\log n)$ | $\Theta(\log n)$ / $O(\log n)$ | Wajib terurut menaik |
| **Merge Sort** _(Pre-sorting)_ | Rekursif   |  $\Theta(n \log n)$  |       $\Theta(n \log n)$       |       $\Theta(n \log n)$       | —                    |

### Pembuktian Teoritis (Aturan S1, S2, R1, R2 & Relasi Rekurens)

Mengacu pada aturan penjumlahan (_summation formulas_) dan aturan manipulatif pada mata kuliah Analisis Kompleksitas Algoritma:

- **S1:** $\sum_{i=l}^{u} 1 = u - l + 1$ (khususnya $\sum_{i=1}^{n} 1 = n$)
- **S2:** $\sum_{i=1}^{n} i = \frac{n(n+1)}{2}$
- **R1:** $\sum_{i=l}^{u} c \cdot a_i = c \sum_{i=l}^{u} a_i$ (faktor konstanta dapat dikeluarkan dari sigma)
- **R2:** $\sum_{i=l}^{u} (a_i \pm b_i) = \sum_{i=l}^{u} a_i \pm \sum_{i=l}^{u} b_i$

#### 1. Analisis Linear Search (Iteratif)

Operasi dasar (_basic operation_): perbandingan `products[i].product_id === targetId`.

- **Best Case:** Elemen ditemukan pada `i = 0`, sehingga $C_{\text{best}}(n) = 1 \in \Theta(1)$.
- **Worst Case:** Elemen tidak ditemukan di dalam dataset, sehingga perulangan berjalan penuh dari `i = 0` sampai `n - 1`. Menggunakan **S1**:

  $$
  C_{\text{worst}}(n) = \sum_{i=0}^{n-1} 1 = (n - 1) - 0 + 1 = n \in \Theta(n)
  $$

- **Average Case:** Diasumsikan peluang target ditemukan di posisi ke-$i$ ($i = 1, 2, \dots, n$) seragam sebesar $\frac{1}{n}$. Menggunakan **R1** dan **S2**:

  $$
  C_{\text{avg}}(n) = \sum_{i=1}^{n} \left(\frac{1}{n} \cdot i\right) \stackrel{\text{R1}}{=} \frac{1}{n} \sum_{i=1}^{n} i \stackrel{\text{S2}}{=} \frac{1}{n} \cdot \frac{n(n+1)}{2} = \frac{n+1}{2} \in \Theta(n)
  $$

  _(Prediksi teoritis pada `n = 988`: $(988 + 1)/2 = 494{,}5$ perbandingan.)_

#### 2. Analisis Binary Search (Rekursif)

Operasi dasar: evaluasi elemen tengah `sortedProducts[mid].product_id` pada tiap panggilan rekursif.

- **Best Case:** Target tepat berada di `mid` awal → $C_{\text{best}}(n) = 1 \in \Theta(1)$.
- **Worst Case (Relasi Rekurens & Backward Substitution):** Setiap pemanggilan rekursif melakukan 1 evaluasi tengah lalu memangkas ukuran masalah menjadi separuhnya:

  $$
  T(n) = T\left(\left\lfloor \frac{n}{2} \right\rfloor\right) + 1, \quad T(1) = 1
  $$

  Dengan substitusi untuk $n = 2^k$ ($k = \log_2 n$):

  $$
  T(2^k) = T(2^{k-1}) + 1 = T(2^{k-2}) + 2 = \dots = T(2^0) + k = 1 + \log_2 n
  $$

  Untuk sembarang $n \ge 1$, diperoleh $C_{\text{worst}}(n) = \lfloor \log_2 n \rfloor + 1 \in \Theta(\log n)$. Melalui **Master Theorem** ($a = 1, b = 2, d = 0 \Rightarrow a = b^d$), hasilnya konsisten $\Theta(n^0 \log n) = \Theta(\log n)$.
  _(Prediksi teoritis pada `n = 988`: $\lfloor \log_2 988 \rfloor + 1 = 9 + 1 = 10$ langkah.)_

- **Average Case:** Rata-rata kedalaman pohon keputusan biner untuk $n$ elemen mendekati $\log_2 n - 1 \in \Theta(\log n)$ (prediksi teoritis pada `n = 988` sekitar `8,95` langkah).

#### 3. Analisis Merge Sort (Manual Rekursif)

Relasi rekurens untuk pembagian menjadi 2 sub-masalah ukuran $n/2$ dan proses penggabungan linear $O(n)$:

$$
T(n) = 2T\left(\frac{n}{2}\right) + n, \quad T(1) = 0
$$

Dengan **Master Theorem** ($a = 2, b = 2, d = 1 \Rightarrow a = b^d$), diperoleh $T(n) \in \Theta(n \log n)$ pada seluruh kasus.

---

### Tabel Hasil Pengukuran Aktual

Data di bawah ini diambil langsung dari hasil benchmark pada **PC Rico** (`AMD Ryzen 5 3500 6-Core Processor`, RAM `15.9 GB`, Node.js `v24.21.0`) yang tersimpan di `src/backend/benchmark/benchmark-results.json`.

Satuan waktu pencarian: **microsecond (µs)** · Satuan waktu Merge Sort: **milidetik (ms)** · Sumber: `src/backend/benchmark/benchmark-results.json`.

#### 1. Best Case

| Ukuran Data (`n`) | Target Linear | Langkah Linear | Waktu Linear (µs) | Target Binary | Langkah Binary | Waktu Binary (µs) |
| :---------------: | :-----------: | :------------: | :---------------: | :-----------: | :------------: | :---------------: |
|        114        |  `B07JW9H4J1` |       1        |       0.048       |  `B08Y1SJVV5` |       1        |       0.049       |
|        163        |  `B07JW9H4J1` |       1        |       0.046       |  `B08RX8G496` |       1        |       0.049       |
|        208        |  `B07JW9H4J1` |       1        |       0.049       |  `B08TGG316Z` |       1        |       0.049       |
|        257        |  `B07JW9H4J1` |       1        |       0.047       |  `B08TGG316Z` |       1        |       0.049       |
|        304        |  `B07JW9H4J1` |       1        |       0.052       |  `B08XMSKKMM` |       1        |       0.049       |
|        349        |  `B07JW9H4J1` |       1        |       0.048       |  `B08YXJJW8H` |       1        |       0.049       |
|        392        |  `B07JW9H4J1` |       1        |       0.047       |  `B093ZNQZ2Y` |       1        |       0.049       |
|        438        |  `B07JW9H4J1` |       1        |       0.049       |  `B094YFFSMY` |       1        |       0.049       |
|        486        |  `B07JW9H4J1` |       1        |       0.048       |  `B096MSW6CT` |       1        |       0.050       |
|        531        |  `B07JW9H4J1` |       1        |       0.047       |  `B098NS6PVG` |       1        |       0.050       |
|        579        |  `B07JW9H4J1` |       1        |       0.048       |  `B098QXR9X2` |       1        |       0.049       |
|        624        |  `B07JW9H4J1` |       1        |       0.049       |  `B095244Q22` |       1        |       0.050       |
|        672        |  `B07JW9H4J1` |       1        |       0.048       |  `B08ZN4B121` |       1        |       0.053       |
|        718        |  `B07JW9H4J1` |       1        |       0.048       |  `B08XXVXP3J` |       1        |       0.052       |
|        761        |  `B07JW9H4J1` |       1        |       0.048       |  `B08VFF6JQ8` |       1        |       0.051       |
|        809        |  `B07JW9H4J1` |       1        |       0.048       |  `B08V9C4B1J` |       1        |       0.051       |
|        853        |  `B07JW9H4J1` |       1        |       0.048       |  `B08TDJNM3G` |       1        |       0.051       |
|        897        |  `B07JW9H4J1` |       1        |       0.049       |  `B08QX1CC14` |       1        |       0.054       |
|        944        |  `B07JW9H4J1` |       1        |       0.048       |  `B08P9RYPLR` |       1        |       0.048       |
|        988        |  `B07JW9H4J1` |       1        |       0.048       |  `B08MCD9JFY` |       1        |       0.049       |

_Penjelasan:_ Pada Best Case ini, dua-duanya sama-sama ketemu di langkah pertama (`1` perbandingan) mulai dari `n = 114` sampai `n = 988`. Waktunya pun relatif konstan di kisaran `0.046–0.052 µs` untuk Linear Search dan `0.048–0.054 µs` untuk Binary Search, jadi ga ikut naik walaupun ukuran datanya makin gede. Selisih tipisnya lebih karena overhead pemanggilan fungsi rekursif sama kondisi cache CPU saat pengujian jalan.

#### 2. Average Case

| Ukuran Data (`n`) | Rata-rata Langkah Linear | Waktu Linear (µs) | Rata-rata Langkah Binary | Waktu Binary (µs) | Percepatan Binary |
| :---------------: | :----------------------: | :---------------: | :----------------------: | :---------------: | :---------------: |
|        114        |          57.50           |       0.377       |           5.95           |       0.167       |       2.26x       |
|        163        |          82.00           |       0.522       |           6.48           |       0.174       |       3.00x       |
|        208        |          104.50          |       0.655       |           6.81           |       0.182       |       3.59x       |
|        257        |          129.00          |       0.797       |           7.05           |       0.191       |       4.16x       |
|        304        |          152.50          |       0.932       |           7.35           |       0.196       |       4.75x       |
|        349        |          175.00          |       1.111       |           7.56           |       0.202       |       5.50x       |
|        392        |          196.50          |       1.245       |           7.72           |       0.221       |       5.64x       |
|        438        |          219.50          |       1.361       |           7.85           |       0.213       |       6.38x       |
|        486        |          243.50          |       1.485       |           7.97           |       0.211       |       7.04x       |
|        531        |          266.00          |       1.620       |           8.09           |       0.216       |       7.51x       |
|        579        |          290.00          |       1.743       |           8.25           |       0.218       |       8.01x       |
|        624        |          312.50          |       1.892       |           8.38           |       0.219       |       8.63x       |
|        672        |          336.50          |       2.069       |           8.49           |       0.226       |       9.15x       |
|        718        |          359.50          |       2.303       |           8.59           |       0.233       |       9.90x       |
|        761        |          381.00          |       2.353       |           8.67           |       0.231       |      10.20x       |
|        809        |          405.00          |       2.577       |           8.75           |       0.249       |      10.33x       |
|        853        |          427.00          |       2.705       |           8.81           |       0.247       |      10.96x       |
|        897        |          449.00          |       2.776       |           8.87           |       0.236       |      11.76x       |
|        944        |          472.50          |       2.960       |           8.93           |       0.258       |      11.49x       |
|        988        |          494.50          |       3.020       |           8.97           |       0.236       |      12.80x       |

_Penjelasan:_ Di Average Case kelihatan jelas bedanya. Rata-rata langkah Linear Search pas persis sama hitungan teorinya `(n + 1) / 2`, misalnya waktu `n = 114` itu `57.50` langkah dan waktu `n = 988` naik jadi `494.50` langkah. Waktunya juga naik lurus dari `0.377 µs` ke `3.020 µs` (`8.01x`). Sedangkan Binary Search cuma naik dari `5.95` ke `8.97` langkah dengan waktu `0.167 µs` ke `0.236 µs` (`1.41x`), jadi pas `n = 988` Binary Search sudah `12.80x` lebih cepat dibanding Linear Search.

#### 3. Worst Case & Biaya Merge Sort Awal

| Ukuran Data (`n`) | Langkah Linear | Waktu Linear (µs) | Langkah Binary | Waktu Binary (µs) | Percepatan Binary | Perbandingan Merge Sort | Waktu Merge Sort (ms) |
| :---------------: | :------------: | :---------------: | :------------: | :---------------: | :---------------: | :---------------------: | :-------------------: |
|        114        |      114       |       0.710       |       7        |       0.172       |       4.12x       |           645           |        0.0117         |
|        163        |      163       |       1.000       |       8        |       0.192       |       5.22x       |          1.000          |        0.0190         |
|        208        |      208       |       1.373       |       8        |       0.204       |       6.74x       |          1.355          |        0.0262         |
|        257        |      257       |       1.571       |       9        |       0.210       |       7.47x       |          1.767          |        0.0363         |
|        304        |      304       |       2.154       |       9        |       0.214       |      10.05x       |          2.147          |        0.0442         |
|        349        |      349       |       2.211       |       9        |       0.209       |      10.56x       |          2.542          |        0.0666         |
|        392        |      392       |       2.492       |       9        |       0.211       |      11.81x       |          2.911          |        0.0651         |
|        438        |      438       |       2.711       |       9        |       0.212       |      12.76x       |          3.299          |        0.0731         |
|        486        |      486       |       2.941       |       9        |       0.209       |      14.10x       |          3.753          |        0.0869         |
|        531        |      531       |       3.293       |       10       |       0.227       |      14.54x       |          4.165          |        0.0908         |
|        579        |      579       |       3.502       |       10       |       0.228       |      15.33x       |          4.619          |        0.1062         |
|        624        |      624       |       3.772       |       10       |       0.224       |      16.82x       |          5.049          |        0.1149         |
|        672        |      672       |       4.082       |       10       |       0.228       |      17.88x       |          5.495          |        0.1319         |
|        718        |      718       |       4.749       |       10       |       0.238       |      19.95x       |          5.954          |        0.1506         |
|        761        |      761       |       4.801       |       10       |       0.226       |      21.24x       |          6.336          |        0.1592         |
|        809        |      809       |       5.014       |       10       |       0.226       |      22.18x       |          6.846          |        0.1617         |
|        853        |      853       |       5.355       |       10       |       0.229       |      23.36x       |          7.242          |        0.1804         |
|        897        |      897       |       5.434       |       10       |       0.224       |      24.22x       |          7.674          |        0.1897         |
|        944        |      944       |       5.859       |       10       |       0.228       |      25.70x       |          8.150          |        0.2039         |
|        988        |      988       |       5.937       |       10       |       0.225       |      26.36x       |          8.601          |        0.2050         |

_Penjelasan:_ Karena ID `ZZZZZZZZZZ` emang ga ada di dataset, Linear Search mesti ngecek seluruh elemen dari awal sampai akhir (`n` langkah), sehingga waktunya naik dari `0.710 µs` ke `5.937 µs` (`8.36x`). Sementara Binary Search cuma naik dari `7` langkah (`n = 114`) jadi `10` langkah (`n = 988`) dengan waktu yang stabil di `0.172–0.238 µs`. Waktu Merge Sort awal ikut naik dari `0.0117 ms` (`645` perbandingan) ke `0.2050 ms` (`8.601` perbandingan), dan ini wajar karena kompleksitasnya $\Theta(n \log n)$ yang cuma perlu dijalankan sekali di depan sebelum pencarian berulang dilakukan.

---

## Grafik Perbandingan Running Time

4 grafik PNG berikut sudah dihasilkan otomatis dari benchmark 20 ukuran data (`n = 114` s.d. `988`) dan tersimpan di folder `screenshots/`.

1. **Grafik Best Case (Running Time vs Ukuran Data)**
   - ![Grafik Best Case](screenshots/05-grafik-best-case.png)
2. **Grafik Average Case (Running Time vs Ukuran Data)**
   - ![Grafik Average Case](screenshots/06-grafik-average-case.png)
3. **Grafik Worst Case (Running Time vs Ukuran Data)**
   - ![Grafik Worst Case](screenshots/07-grafik-worst-case.png)
4. **Grafik Perbandingan dengan Biaya Sorting Awal (Break-Even Point)**
   - ![Grafik Dengan Biaya Sorting](screenshots/08-grafik-dengan-biaya-sorting.png)

---

## Analisis Perbandingan

1. **Kesesuaian Hasil Empiris dengan Teori:**
   Dari 20 ukuran data (`n = 114` sampai `988`), hasil pengujian aslinya sejalan sama analisis teoritisnya. Di Best Case, dua-duanya stabil di kisaran `0.046–0.054 µs` karena langsung berhenti di pengecekan pertama (`1` langkah). Nah pas masuk Average dan Worst Case, ukuran data naik `8.67x` (dari `114` ke `988`), dan waktu Linear Search ikut naik hampir sejajar yaitu `8.01x` di Average (`0.377` → `3.020 µs`) dan `8.36x` di Worst (`0.710` → `5.937 µs`). Sementara Binary Search cuma naik `1.41x` di Average (`0.167` → `0.236 µs`) dan `1.31x` di Worst (`0.172` → `0.225 µs`), jadi kelihatan banget kurva lurus Linear vs kurva landai logaritmiknya Binary.
2. **Perbandingan Jumlah Langkah Nyata:**
   Kalau dilihat dari jumlah perbandingan, perbedaannya makin kerasa pas datanya makin besar. Pada `n = 988` untuk Average Case, Linear Search rata-rata butuh `494.50` langkah sedangkan Binary Search cuma `8.97` langkah — artinya berkurang **`98.19%`**. Terus di Worst Case (`ZZZZZZZZZZ`), Linear Search mesti ngecek penuh `988` langkah sedangkan Binary Search cukup `10` langkah saja, alias hemat **`98.99%`** dengan kecepatan eksekusi **`26.36x`** lebih cepat.
3. **Pengaruh Rekursi pada Binary Search:**
   Walaupun Binary Search pake fungsi rekursif yang bikin ada tambahan overhead call stack di tiap pemanggilan, di Best Case selisihnya cuma sekitar `0.001–0.005 µs` dibanding Linear iteratif. Begitu ruang pencariannya agak gede (mulai dari `n = 114` ke atas di Average dan Worst Case), penghematan langkah `log n`-nya jauh nutupin overhead rekursi itu, sehingga waktu total Binary Search tetap menang telak.
4. **Dampak Biaya Sorting di Depan:**
   Karena Binary Search wajib pakai data terurut, di awal harus keluar biaya Merge Sort manual sebesar **`0.2050 ms`** (`205.0 µs`, `8.601` perbandingan) untuk `n = 988`. Kalau cuma nyari produk sekali aja, angka itu jelas jauh lebih mahal daripada 1 kali Linear Search — sekitar **`67.9x`** lebih lama dibanding Linear Average (`3.020 µs`) atau **`34.5x`** dibanding Linear Worst (`5.937 µs`). Tapi karena sorting cuma dilakukan sekali di awal waktu data dimuat, biaya itu langsung ketutup begitu pencarian jalan berulang kali.
5. **Catatan Fluktuasi Mikro & Validasi Lintas Perangkat:**
   Di beberapa titik ada sedikit naik-turun kecil (misalnya Linear Best Case di `n = 304` sempat `0.052 µs`, atau Binary Average di `n = 944` sempat `0.258 µs` lalu turun ke `0.236 µs` di `n = 988`). Hal kayak gitu normal terjadi karena faktor OS background task, CPU cache, sama optimasi V8 JIT saat benchmark berjalan. Data saat ini berasal dari pengujian **PC Rico** (`AMD Ryzen 5 3500 6-Core Processor`, RAM `15.9 GB`, Node.js `v24.21.0`), dan kalau nanti pengujian di **Laptop Ghazi** juga ikut dijalankan lalu disimpan ke `benchmark-results.json`, tren garisnya tetap bakal konsisten walau angka waktunya bisa sedikit beda karena spesifikasi CPU.

---

## Mini ADR (Architecture Decision Record)

- **Status:** Accepted (Berdasarkan hasil benchmark 20 ukuran data pada PC Rico)
- **Topik:** Pemilihan algoritma pencarian produk berdasarkan `product_id` untuk tool internal _customer service_ marketplace.
- **Konteks:** Staf _customer service_ perlu memverifikasi detail produk secara cepat dari **1.351 produk unik** (dan terus berkembang ke ribuan produk). Aplikasi menyediakan **Linear Search (Iteratif)** dan **Binary Search (Rekursif + Merge Sort Manual)** melalui **Search Interface / Strategy Pattern** (`ProductSearchContext`).

### Pertimbangan Keputusan

- **Kapan Linear Search cukup dipakai:**
  1. Daftar produk masih sangat kecil (`n < 100`) sehingga selisih waktu tidak terasa oleh pengguna.
  2. Pencarian hanya dilakukan beberapa kali saja (di bawah Break-Even Point $q^*$) pada data mentah yang belum terurut.
  3. Katalog produk mengalami mutasi (_insert/delete/reorder_) sangat tinggi hampir di setiap permintaan sehingga biaya pengurutan ulang $O(n \log n)$ akan membebani sistem terus-menerus.

- **Kapan Binary Search lebih unggul:**
  1. Katalog produk berukuran besar (`n >= 1.000` dan berpotensi bertambah menjadi puluhan ribu).
  2. Data produk bersifat _read-heavy_ (relatif stabil, hanya diperbarui secara periodik/batch, misalnya saat sinkronisasi katalog harian).
  3. Banyak staf _customer service_ melakukan pencarian `product_id` berulang kali sepanjang hari, termasuk pencarian ID yang tidak valid (_worst case_).

### Perhitungan Break-Even Point pada `n = 988`

Binary Search dengan biaya sorting awal Merge Sort ($T_{\text{sort}}$) mulai lebih hemat total waktu dibandingkan Linear Search setelah $q$ kali pencarian (_query_) ketika:

$$
T_{\text{sort}}(n) + q \cdot T_{\text{binary}}(n) < q \cdot T_{\text{linear}}(n) \implies q > \frac{T_{\text{sort}}(n)}{T_{\text{linear}}(n) - T_{\text{binary}}(n)}
$$

Substitusi angka pengukuran pada **`n = 988`**:

- $T_{\text{sort}}(988) = 0{,}2050\text{ ms}$
- **Skenario Average Case:**
  - $q_{\text{avg}}^* = \left\lceil \frac{0{,}2050}{0{,}003020 - 0{,}000236} \right\rceil = \mathbf{74\text{ pencarian}}$
- **Skenario Worst Case:**
  - $q_{\text{worst}}^* = \left\lceil \frac{0{,}2050}{0{,}005937 - 0{,}000225} \right\rceil = \mathbf{36\text{ pencarian}}$

### Keputusan Akhir

Untuk kebutuhan tool internal _customer service_ marketplace dengan **1.351 produk unik** yang sifatnya lebih banyak dibaca dan dicari berulang kali dibanding diubah datanya, **Binary Search (Rekursif) dengan pre-sorting Merge Sort manual** paling pas dijadikan algoritma utama. Alasannya jelas dari angka Break-Even Point tadi: biaya sorting awal (`0,2050 ms`) sudah ketutup cuma dalam **`74 pencarian`** di Average Case (dan bahkan **`36 pencarian`** aja di Worst Case). Setelah lewat titik itu, setiap pencarian produk jadi jauh lebih hemat langkah dan waktu dibanding Linear Search. Sementara **Linear Search (Iteratif)** tetap dipertahankan lewat kontrak `SearchInterface` (Strategy Pattern) buat keperluan perbandingan atau kalau semisal suatu saat dipakai di katalog kecil dan data yang sering berubah terus-menerus tanpa perlu repot sorting ulang.

---

## Referensi

1. **Amazon Sales Dataset (Kaggle):** Karkavelraja J., _Amazon Sales Dataset_, [https://www.kaggle.com/datasets/karkavelrajaj/amazon-sales-dataset](https://www.kaggle.com/datasets/karkavelrajaj/amazon-sales-dataset).
2. **Algoritma Merge Sort (W3Schools DSA):** W3Schools, _DSA Merge Sort_, [https://www.w3schools.com/dsa/dsa_algo_mergesort.php](https://www.w3schools.com/dsa/dsa_algo_mergesort.php).
3. **Konsep Computational Overhead (Wikipedia):** _Overhead (computing)_, [https://en.wikipedia.org/wiki/Overhead_(computing)](https://en.wikipedia.org/wiki/Overhead_(computing)).
4. **Materi Kuliah:** Slide & Modul Perkuliahan _Analisis Kompleksitas Algoritma (CAK2BAB2)_, Fakultas Informatika, Telkom University, 2026.
5. **Dokumentasi Pengukuran Waktu & Visualisasi:**
   - Node.js Performance Measurement APIs (`perf_hooks` — `performance.now()`): [https://nodejs.org/api/perf_hooks.html](https://nodejs.org/api/perf_hooks.html)
   - Chart.js Documentation: [https://www.chartjs.org/docs/latest/](https://www.chartjs.org/docs/latest/)
