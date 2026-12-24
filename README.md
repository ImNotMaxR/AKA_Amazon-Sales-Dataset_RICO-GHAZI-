# Pencarian Produk Amazon Sales Dataset Menggunakan Linear Search (Iteratif) dan Binary Search (Rekursif)

- **Mata Kuliah:** Analisis Kompleksitas Algoritma (CAK2BAB2)
- **Semester:** Ganjil 2026/2027
- **Kelas:** SE-49-04
- **Studi Kasus:** #21 — Fitur Pencarian Produk (Tool Internal Marketplace)
- **Repositori:** `AKA_Amazon-Sales-Dataset_RICO-GHAZI-`
- **Status:** WIP (Menunggu implementasi `linearSearch.js`, eksekusi benchmark 20 ukuran data, dan screenshot aplikasi)

Repositori ini dibuat untuk memenuhi Tugas Besar mata kuliah **Analisis Kompleksitas Algoritma (CAK2BAB2)**. Aplikasi yang dibangun merupakan tool internal marketplace berbasis web bergaya e-commerce bagi staf _customer service_ untuk mencari dan memverifikasi detail produk berdasarkan `product_id` dari **1.351 produk unik** pada **Amazon Sales Dataset**. Proyek ini membandingkan secara teoritis dan empiris efisiensi algoritma **Linear Search (Iteratif)** dan **Binary Search (Rekursif)** (didukung **Merge Sort manual**) yang diakses melalui satu kontrak interface bersama (**Strategy Pattern**).

---

## Tim Pengembang

```text
+------------------------------------------------------------------------------+
|                                TIM PENGEMBANG                                |
+---------------------+----------------------+---------------------------------+
| Nama & NIM          | Modul Algoritma      | Fokus Pengerjaan                |
+---------------------+----------------------+---------------------------------+
| Rico Rezkya         | Linear Search        | Implementasi pencarian          |
| NIM: 103022500008   | (Iteratif)           | sekuensial (linearSearch.js)    |
+---------------------+----------------------+---------------------------------+
| Ghazi Adila Ghifari | Merge Sort Manual &  | Sorting manual (mergeSort.js) & |
| NIM: 103022500009   | Binary Search (Rek.) | bagi dua rekursif (binarySearch)|
+---------------------+----------------------+---------------------------------+
```

Setiap algoritma pencarian dan pengurutan dipisahkan ke dalam file modul independen di dalam `src/backend/algorithms/` dan dihubungkan melalui satu kontrak bersama (`searchInterface.js`) agar pembagian tanggung jawab jelas serta memudahkan pengujian dan presentasi.

---

## Deskripsi Studi Kasus dan Permasalahan

Dalam operasional marketplace, staf _customer service_ sering menerima keluhan atau pertanyaan pelanggan yang menyertakan kode identifikasi produk (`product_id` / ASIN Amazon, misalnya `B07JW9H4J1`). Ketika katalog sudah mencapai lebih dari 1.000 produk, pengecekan secara manual atau penggunaan algoritma pencarian yang tidak optimal akan memperlambat verifikasi tiket pelanggan, terutama ketika volume pencarian tinggi atau ID produk tidak terdaftar di sistem.

Proyek ini membangun aplikasi pencarian produk internal sekaligus membandingkan dua pendekatan algoritma berbeda — pencarian sekuensial iteratif tanpa pengurutan awal (**Linear Search**) versus pencarian bagi-dua rekursif pada data terurut (**Binary Search** dengan **Merge Sort manual**) — untuk membuktikan perbedaan pertumbuhan waktu eksekusi dan jumlah langkah pada berbagai ukuran masukan.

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
  - `actual_price` — Harga asli produk dalam Rupee (`₹`), sekaligus diparsing ke nilai numerik untuk filter _range price_.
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

> **Status implementasi:** `[TODO — Dikerjakan oleh Rico Rezkya (NIM: 103022500008)]`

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
    │   │   ├── linearSearch.js            # [Rico] Linear Search iteratif murni (TODO)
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
   - Penjelasan: Menampilkan panel metrik pencarian menggunakan `LinearSearch` melalui `ProductSearchContext`, memperlihatkan jumlah langkah/perbandingan sekuensial, waktu eksekusi murni (`performance.now()`), status iteratif tanpa sorting, serta detail produk lengkap beserta tautan ke Amazon (`product_link`).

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
  - **PC Rico:** CPU AMD Ryzen 5 3600, VGA GTX 1650 Ti, RAM 16 GB.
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

| Algoritma                      | Pendekatan |      Best Case       |          Average Case          |           Worst Case           | Space Complexity | Prasyarat Data       |
| :----------------------------- | :--------- | :------------------: | :----------------------------: | :----------------------------: | :--------------: | :------------------- |
| **Linear Search**              | Iteratif   | $\Theta(1)$ / $O(1)$ |      $\Theta(n)$ / $O(n)$      |      $\Theta(n)$ / $O(n)$      |      $O(1)$      | Tidak perlu terurut  |
| **Binary Search**              | Rekursif   | $\Theta(1)$ / $O(1)$ | $\Theta(\log n)$ / $O(\log n)$ | $\Theta(\log n)$ / $O(\log n)$ |   $O(\log n)$    | Wajib terurut menaik |
| **Merge Sort** _(Pre-sorting)_ | Rekursif   |  $\Theta(n \log n)$  |       $\Theta(n \log n)$       |       $\Theta(n \log n)$       |      $O(n)$      | —                    |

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

### Tabel Hasil Pengukuran Aktual (WIP)

> **Status:** `[TODO — Menunggu implementasi linearSearch.js selesai lalu jalankan "npm run benchmark" untuk mengisi angka aktual 20 ukuran data dari src/backend/benchmark/benchmark-results.json]`

Satuan waktu pencarian: **microsecond (µs)** · Satuan waktu Merge Sort: **milidetik (ms)** · Sumber: `src/backend/benchmark/benchmark-results.json`.

#### 1. Best Case

| Ukuran Data (`n`) | Target Linear | Langkah Linear | Waktu Linear (µs) | Target Binary | Langkah Binary | Waktu Binary (µs) |
| :---------------: | :-----------: | :------------: | :---------------: | :-----------: | :------------: | :---------------: |
|        114        |    `TODO`     |     `TODO`     |      `TODO`       |    `TODO`     |     `TODO`     |      `TODO`       |
|        163        |    `TODO`     |     `TODO`     |      `TODO`       |    `TODO`     |     `TODO`     |      `TODO`       |
|        208        |    `TODO`     |     `TODO`     |      `TODO`       |    `TODO`     |     `TODO`     |      `TODO`       |
|        257        |    `TODO`     |     `TODO`     |      `TODO`       |    `TODO`     |     `TODO`     |      `TODO`       |
|        304        |    `TODO`     |     `TODO`     |      `TODO`       |    `TODO`     |     `TODO`     |      `TODO`       |
|        349        |    `TODO`     |     `TODO`     |      `TODO`       |    `TODO`     |     `TODO`     |      `TODO`       |
|        392        |    `TODO`     |     `TODO`     |      `TODO`       |    `TODO`     |     `TODO`     |      `TODO`       |
|        438        |    `TODO`     |     `TODO`     |      `TODO`       |    `TODO`     |     `TODO`     |      `TODO`       |
|        486        |    `TODO`     |     `TODO`     |      `TODO`       |    `TODO`     |     `TODO`     |      `TODO`       |
|        531        |    `TODO`     |     `TODO`     |      `TODO`       |    `TODO`     |     `TODO`     |      `TODO`       |
|        579        |    `TODO`     |     `TODO`     |      `TODO`       |    `TODO`     |     `TODO`     |      `TODO`       |
|        624        |    `TODO`     |     `TODO`     |      `TODO`       |    `TODO`     |     `TODO`     |      `TODO`       |
|        672        |    `TODO`     |     `TODO`     |      `TODO`       |    `TODO`     |     `TODO`     |      `TODO`       |
|        718        |    `TODO`     |     `TODO`     |      `TODO`       |    `TODO`     |     `TODO`     |      `TODO`       |
|        761        |    `TODO`     |     `TODO`     |      `TODO`       |    `TODO`     |     `TODO`     |      `TODO`       |
|        809        |    `TODO`     |     `TODO`     |      `TODO`       |    `TODO`     |     `TODO`     |      `TODO`       |
|        853        |    `TODO`     |     `TODO`     |      `TODO`       |    `TODO`     |     `TODO`     |      `TODO`       |
|        897        |    `TODO`     |     `TODO`     |      `TODO`       |    `TODO`     |     `TODO`     |      `TODO`       |
|        944        |    `TODO`     |     `TODO`     |      `TODO`       |    `TODO`     |     `TODO`     |      `TODO`       |
|        988        |    `TODO`     |     `TODO`     |      `TODO`       |    `TODO`     |     `TODO`     |      `TODO`       |

_Penjelasan:_ `[TODO — Lengkapi ringkasan hasil empiris Best Case setelah benchmark selesai dijalankan.]`

#### 2. Average Case

| Ukuran Data (`n`) | Rata-rata Langkah Linear | Waktu Linear (µs) | Rata-rata Langkah Binary | Waktu Binary (µs) | Percepatan Binary |
| :---------------: | :----------------------: | :---------------: | :----------------------: | :---------------: | :---------------: |
|        114        |          `TODO`          |      `TODO`       |          `TODO`          |      `TODO`       |      `TODO`       |
|        163        |          `TODO`          |      `TODO`       |          `TODO`          |      `TODO`       |      `TODO`       |
|        208        |          `TODO`          |      `TODO`       |          `TODO`          |      `TODO`       |      `TODO`       |
|        257        |          `TODO`          |      `TODO`       |          `TODO`          |      `TODO`       |      `TODO`       |
|        304        |          `TODO`          |      `TODO`       |          `TODO`          |      `TODO`       |      `TODO`       |
|        349        |          `TODO`          |      `TODO`       |          `TODO`          |      `TODO`       |      `TODO`       |
|        392        |          `TODO`          |      `TODO`       |          `TODO`          |      `TODO`       |      `TODO`       |
|        438        |          `TODO`          |      `TODO`       |          `TODO`          |      `TODO`       |      `TODO`       |
|        486        |          `TODO`          |      `TODO`       |          `TODO`          |      `TODO`       |      `TODO`       |
|        531        |          `TODO`          |      `TODO`       |          `TODO`          |      `TODO`       |      `TODO`       |
|        579        |          `TODO`          |      `TODO`       |          `TODO`          |      `TODO`       |      `TODO`       |
|        624        |          `TODO`          |      `TODO`       |          `TODO`          |      `TODO`       |      `TODO`       |
|        672        |          `TODO`          |      `TODO`       |          `TODO`          |      `TODO`       |      `TODO`       |
|        718        |          `TODO`          |      `TODO`       |          `TODO`          |      `TODO`       |      `TODO`       |
|        761        |          `TODO`          |      `TODO`       |          `TODO`          |      `TODO`       |      `TODO`       |
|        809        |          `TODO`          |      `TODO`       |          `TODO`          |      `TODO`       |      `TODO`       |
|        853        |          `TODO`          |      `TODO`       |          `TODO`          |      `TODO`       |      `TODO`       |
|        897        |          `TODO`          |      `TODO`       |          `TODO`          |      `TODO`       |      `TODO`       |
|        944        |          `TODO`          |      `TODO`       |          `TODO`          |      `TODO`       |      `TODO`       |
|        988        |          `TODO`          |      `TODO`       |          `TODO`          |      `TODO`       |      `TODO`       |

_Penjelasan:_ `[TODO — Lengkapi ringkasan hasil empiris Average Case setelah benchmark selesai dijalankan.]`

#### 3. Worst Case & Biaya Merge Sort Awal

| Ukuran Data (`n`) | Langkah Linear | Waktu Linear (µs) | Langkah Binary | Waktu Binary (µs) | Percepatan Binary | Perbandingan Merge Sort | Waktu Merge Sort (ms) |
| :---------------: | :------------: | :---------------: | :------------: | :---------------: | :---------------: | :---------------------: | :-------------------: |
|        114        |     `TODO`     |      `TODO`       |     `TODO`     |      `TODO`       |      `TODO`       |         `TODO`          |        `TODO`         |
|        163        |     `TODO`     |      `TODO`       |     `TODO`     |      `TODO`       |      `TODO`       |         `TODO`          |        `TODO`         |
|        208        |     `TODO`     |      `TODO`       |     `TODO`     |      `TODO`       |      `TODO`       |         `TODO`          |        `TODO`         |
|        257        |     `TODO`     |      `TODO`       |     `TODO`     |      `TODO`       |      `TODO`       |         `TODO`          |        `TODO`         |
|        304        |     `TODO`     |      `TODO`       |     `TODO`     |      `TODO`       |      `TODO`       |         `TODO`          |        `TODO`         |
|        349        |     `TODO`     |      `TODO`       |     `TODO`     |      `TODO`       |      `TODO`       |         `TODO`          |        `TODO`         |
|        392        |     `TODO`     |      `TODO`       |     `TODO`     |      `TODO`       |      `TODO`       |         `TODO`          |        `TODO`         |
|        438        |     `TODO`     |      `TODO`       |     `TODO`     |      `TODO`       |      `TODO`       |         `TODO`          |        `TODO`         |
|        486        |     `TODO`     |      `TODO`       |     `TODO`     |      `TODO`       |      `TODO`       |         `TODO`          |        `TODO`         |
|        531        |     `TODO`     |      `TODO`       |     `TODO`     |      `TODO`       |      `TODO`       |         `TODO`          |        `TODO`         |
|        579        |     `TODO`     |      `TODO`       |     `TODO`     |      `TODO`       |      `TODO`       |         `TODO`          |        `TODO`         |
|        624        |     `TODO`     |      `TODO`       |     `TODO`     |      `TODO`       |      `TODO`       |         `TODO`          |        `TODO`         |
|        672        |     `TODO`     |      `TODO`       |     `TODO`     |      `TODO`       |      `TODO`       |         `TODO`          |        `TODO`         |
|        718        |     `TODO`     |      `TODO`       |     `TODO`     |      `TODO`       |      `TODO`       |         `TODO`          |        `TODO`         |
|        761        |     `TODO`     |      `TODO`       |     `TODO`     |      `TODO`       |      `TODO`       |         `TODO`          |        `TODO`         |
|        809        |     `TODO`     |      `TODO`       |     `TODO`     |      `TODO`       |      `TODO`       |         `TODO`          |        `TODO`         |
|        853        |     `TODO`     |      `TODO`       |     `TODO`     |      `TODO`       |      `TODO`       |         `TODO`          |        `TODO`         |
|        897        |     `TODO`     |      `TODO`       |     `TODO`     |      `TODO`       |      `TODO`       |         `TODO`          |        `TODO`         |
|        944        |     `TODO`     |      `TODO`       |     `TODO`     |      `TODO`       |      `TODO`       |         `TODO`          |        `TODO`         |
|        988        |     `TODO`     |      `TODO`       |     `TODO`     |      `TODO`       |      `TODO`       |         `TODO`          |        `TODO`         |

_Penjelasan:_ `[TODO — Lengkapi ringkasan hasil empiris Worst Case & Merge Sort setelah benchmark selesai dijalankan.]`

---

## Grafik Perbandingan Running Time

> **Status:** `[TODO — Jalankan "npm run benchmark" setelah linearSearch.js selesai untuk menghasilkan 4 grafik PNG (20 ukuran data: n = 114 s.d. 988) di folder screenshots/]`

1. **Grafik Best Case (Running Time vs Ukuran Data)**
   - `[TODO: ![Grafik Best Case](screenshots/05-grafik-best-case.png)]`
2. **Grafik Average Case (Running Time vs Ukuran Data)**
   - `[TODO: ![Grafik Average Case](screenshots/06-grafik-average-case.png)]`
3. **Grafik Worst Case (Running Time vs Ukuran Data)**
   - `[TODO: ![Grafik Worst Case](screenshots/07-grafik-worst-case.png)]`
4. **Grafik Perbandingan dengan Biaya Sorting Awal (Break-Even Point)**
   - `[TODO: ![Grafik Dengan Biaya Sorting](screenshots/08-grafik-dengan-biaya-sorting.png)]`

---

## Analisis Perbandingan

> **Status:** `[TODO — Menunggu data empiris final dari 20 ukuran data (n = 114 s.d. 988)]`

1. **Kesesuaian Hasil Empiris dengan Teori:**
   `[TODO — Bandingkan kurva empiris Best Case Θ(1), Average Case Θ(n) vs Θ(log n), dan Worst Case Θ(n) vs Θ(log n) pada 20 ukuran data n = 114 s.d. 988.]`
2. **Perbandingan Jumlah Langkah Nyata:**
   `[TODO — Bandingkan lonjakan jumlah perbandingan Linear Search vs Binary Search dari n = 114 hingga n = 988 serta persentase penghematannya.]`
3. **Pengaruh Rekursi pada Binary Search:**
   `[TODO — Bahas overhead pemanggilan fungsi rekursif (call stack frame) dibandingkan penghematan jumlah perbandingan O(log n).]`
4. **Dampak Biaya Sorting di Depan:**
   `[TODO — Bandingkan waktu Merge Sort manual pada n = 988 terhadap pencarian tunggal vs pencarian berulang.]`
5. **Catatan Fluktuasi Mikro & Validasi Lintas Perangkat:**
   `[TODO — Jelaskan fluktuasi mikro akibat OS/cache/V8 JIT serta konsistensi tren kompleksitas antara Laptop Ghazi dan PC Rico.]`

---

## Mini ADR (Architecture Decision Record)

- **Status:** Draft / WIP (menunggu hasil pengujian final 20 ukuran data)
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

- $T_{\text{sort}}(988) = \text{[TODO] ms}$
- **Skenario Average Case:**
  - $q_{\text{avg}}^* = \left\lceil \frac{T_{\text{sort}}(988)}{T_{\text{linear, avg}}(988) - T_{\text{binary, avg}}(988)} \right\rceil = \mathbf{\text{[TODO] pencarian}}$
- **Skenario Worst Case:**
  - $q_{\text{worst}}^* = \left\lceil \frac{T_{\text{sort}}(988)}{T_{\text{linear, worst}}(988) - T_{\text{binary, worst}}(988)} \right\rceil = \mathbf{\text{[TODO] pencarian}}$

### Keputusan Akhir

`[TODO — Lengkapi kesimpulan rekomendasi final berdasarkan angka Break-Even Point q* aktual pada n = 988 setelah benchmark selesai dijalankan.]`

---

## Referensi

1. **Amazon Sales Dataset (Kaggle):** Karkavelraja J., _Amazon Sales Dataset_, [https://www.kaggle.com/datasets/karkavelrajaj/amazon-sales-dataset](https://www.kaggle.com/datasets/karkavelrajaj/amazon-sales-dataset).
2. **Algoritma Merge Sort (W3Schools DSA):** W3Schools, _DSA Merge Sort_, [https://www.w3schools.com/dsa/dsa_algo_mergesort.php](https://www.w3schools.com/dsa/dsa_algo_mergesort.php).
3. **Konsep Computational Overhead (Wikipedia):** _Overhead (computing)_, [https://en.wikipedia.org/wiki/Overhead_(computing)](https://en.wikipedia.org/wiki/Overhead_(computing)).
4. **Materi Kuliah:** Slide & Modul Perkuliahan _Analisis Kompleksitas Algoritma (CAK2BAB2)_, Fakultas Informatika, Telkom University, 2026.
5. **Dokumentasi Pengukuran Waktu & Visualisasi:**
   - Node.js Performance Measurement APIs (`perf_hooks` — `performance.now()`): [https://nodejs.org/api/perf_hooks.html](https://nodejs.org/api/perf_hooks.html)
   - Chart.js Documentation: [https://www.chartjs.org/docs/latest/](https://www.chartjs.org/docs/latest/)
