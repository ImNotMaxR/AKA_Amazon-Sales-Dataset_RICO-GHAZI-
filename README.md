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

- **Sidebar Navigasi & Tata Letak Modern:** Navigasi samping bertajuk **Amazon Sales Dataset** dengan 3 menu utama: **Katalog produk**, **Uji cepat**, dan **Laporan pengujian**.
- **Searchbar Pencarian `product_id` & Dropdown Algoritma:** Input `product_id` dilengkapi debouncing, tombol hapus (`X`), dropdown pilihan `Linear Search (Iteratif)` dan `Binary Search (Rekursif)`, serta tombol perbandingan cepat ke algoritma lawan.
- **Filter Katalog & Pagination Bawah:** Chip **Kategori** yang dapat digeser horizontal, input **Range Harga** (`Min — Max`), serta pemilih **Rating Minimal 5 Bintang** kelipatan `0.5` (`0, 0.5, 1, ..., 5`) dengan debouncing, dilengkapi grid kartu produk dan pagination bawah (`10`, `25`, `50`, atau `100` produk per halaman).
- **Halaman Detail Hasil Pencarian:** Menampilkan ringkasan metrik eksekusi dan detail produk lengkap dalam tata letak dua kolom disertai *breadcrumb* kembali ke katalog, memuat status ditemukan/tidak, algoritma aktif, **jumlah langkah/perbandingan**, **waktu eksekusi murni (`performance.now()`)**, serta biaya _pre-sorting_ Merge Sort.
- **Halaman Uji Cepat (Card View):** Menu khusus berisi 5 kartu skenario uji cepat (**Best Case Linear**, **Best Case Binary**, **Average Case Linear**, **Average Case Binary**, dan **Worst Case ID Tidak Ditemukan**) untuk demo langsung perbandingan langkah dan waktu eksekusi.
- **Halaman Laporan Pengujian Interaktif:** Menampilkan 4 grafik perbandingan dari `src/backend/benchmark/benchmark-results.json` menggunakan Chart.js, mendukung pemilihan hasil pengukuran lintas perangkat berdasarkan CPU & RAM.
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
├── screenshots/                           # 4 grafik benchmark PNG (tersedia) & 4 screenshot UI [TODO]
│   ├── 01-tampilan-awal.png               # [TODO] Tampilan halaman Katalog produk & filter
│   ├── 02-linear-search.png               # [TODO] Detail hasil pencarian Linear Search (iteratif)
│   ├── 03-binary-search.png               # [TODO] Detail hasil pencarian Binary Search (rekursif)
│   ├── 04-not-found.png                   # [TODO] Kondisi product_id tidak ditemukan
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
                ├── Navbar.jsx             # Sidebar navigasi 3 menu (Katalog produk, Uji cepat, Laporan pengujian)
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
   git clone https://github.com/ImNotMaxR/AKA_Amazon-Sales-Dataset_RICO-GHAZI-.git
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

4. **Jalankan verifikasi unit & benchmark dari root:**

   ```bash
   npm test          # Memverifikasi 100% kecocokan hasil Linear Search, Merge Sort, dan Binary Search
   npm run benchmark # Menjalankan benchmark 20 ukuran data & menghasilkan 4 grafik PNG di screenshots/
   ```

5. **Cara menggunakan fitur:**
   - Masukkan `product_id` (misalnya `B07JW9H4J1`) pada searchbar di halaman **Katalog produk**, pilih mode **Linear Search (Iteratif)** atau **Binary Search (Rekursif)** lewat dropdown, lalu jalankan pencarian untuk melihat halaman **Detail Hasil Pencarian**.
   - Gunakan bar filter di atas katalog untuk menyaring produk berdasarkan **Chip Kategori**, **Range Harga (₹)**, dan **Rating Minimal 5 Bintang** (`0` s.d. `5` kelipatan `0.5`).
   - Atur jumlah produk per halaman (`10`, `25`, `50`, `100`) dan navigasi halaman pada pagination di bagian bawah katalog.
   - Buka menu **Uji cepat** di sidebar untuk menguji langsung 5 kartu skenario (Best Case, Average Case, dan Worst Case), atau menu **Laporan pengujian** untuk melihat visualisasi interaktif hasil benchmark lintas perangkat.

---

## Screenshot Aplikasi

> **Status:** `[TODO — 4 grafik benchmark (05–08) sudah tersedia di screenshots/. Simpan 4 tangkapan layar aplikasi berjalan (01–04) dari http://localhost:5173/ ke folder screenshots/]`

1. **Tampilan awal halaman Katalog produk dan filter**
   - `[TODO: screenshots/01-tampilan-awal.png]`
   - Penjelasan: Menampilkan sidebar navigasi (**Katalog produk**, **Uji cepat**, **Laporan pengujian**), searchbar `product_id` beserta dropdown algoritma, filter katalog (chip kategori horizontal, range harga, rating 5 bintang `0–5` step `0.5`), grid _product cards_, dan pagination bawah.

2. **Detail hasil pencarian dengan Linear Search (Iteratif)**
   - `[TODO: screenshots/02-linear-search.png]`
   - Penjelasan: Menampilkan halaman **Detail Hasil Pencarian** menggunakan `LinearSearch` melalui `ProductSearchContext` dalam tata letak dua kolom, memperlihatkan jumlah langkah/perbandingan linear, waktu eksekusi murni (`performance.now()`), status iteratif tanpa sorting, serta detail produk lengkap beserta tautan ke Amazon (`product_link`).

3. **Detail hasil pencarian dengan Binary Search (Rekursif)**
   - `[TODO: screenshots/03-binary-search.png]`
   - Penjelasan: Menampilkan halaman **Detail Hasil Pencarian** pada `product_id` yang sama menggunakan `BinarySearch`, memperlihatkan penurunan drastis jumlah langkah/perbandingan (maksimal 11 langkah untuk 1.351 produk) serta informasi biaya _pre-sorting_ Merge Sort manual di awal.

4. **Kondisi ketika `product_id` tidak ditemukan**
   - `[TODO: screenshots/04-not-found.png]`
   - Penjelasan: Menampilkan penanganan _worst case_ saat pengguna memasukkan ID tidak terdaftar (`ZZZZZZZZZZ`), menunjukkan status _Produk Tidak Ditemukan_ beserta jumlah langkah penuh yang ditempuh algoritma.

---

## Metodologi Pengujian

- **Fungsi pengukur waktu:** `performance.now()` dari modul bawaan Node.js `node:perf_hooks` (resolusi sub-microsecond).
- **Bagian yang diukur:** Timer dipasang **hanya membungkus eksekusi murni algoritma pencarian** di dalam `linearSearch()` dan `binarySearch()`. Waktu `mergeSort()` diukur pada blok terpisah agar biaya sorting awal dapat dianalisis tersendiri. Proses pembacaan CSV, HTTP, dan render React tidak ikut diukur.
- **Warm-up & Pengulangan:** Sebelum pencatatan dimulai, dilakukan fase _warm-up_ V8 JIT (4.000 iterasi pencarian dan 40 iterasi Merge Sort) agar kompilasi JIT awal tidak memengaruhi ukuran `n` kecil. Pada pengujian utama di Laptop Ghazi, setiap titik data diambil dari **median 10 trial**, di mana tiap trial menjalankan **10.000 repetisi** untuk Best & Worst Case, multi-pass penuh terhadap seluruh `n` elemen untuk Average Case, serta **30 repetisi** untuk Merge Sort (pada PC Rico: median 9 trial, 8.000 repetisi Best/Worst, dan 100 repetisi Merge Sort).
- **Environment pengujian:**
  - **Laptop Ghazi (data utama tabel & 4 grafik PNG):** Windows 11 x64 (`10.0.26300`), CPU AMD Ryzen 5 5600H with Radeon Graphics, RAM 16 GB (`13.9 GB` usable), Node.js `v24.16.0`.
  - **PC Rico (data pembanding lintas perangkat):** Windows 10 x64 (`10.0.19045`), CPU AMD Ryzen 5 3500 6-Core Processor, RAM 16 GB (`15.9 GB` terbaca di Node.js), Node.js `v24.21.0`.
  - _(Skrip `benchmark.js` otomatis menyimpan hasil tiap perangkat ke dalam satu file `src/backend/benchmark/benchmark-results.json` sebagai array objek terpisah berdasarkan kecocokan `environment.cpu` dan `environment.ramGB`.)_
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
- **Worst Case (Relasi Rekurens & Substitusi Mundur):** Setiap pemanggilan rekursif melakukan 1 evaluasi tengah lalu memangkas ukuran masalah menjadi separuhnya:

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

### Tabel Hasil Pengukuran Empiris

Data utama di bawah ini diambil dari hasil benchmark terbaru pada **Laptop Ghazi** (`AMD Ryzen 5 5600H with Radeon Graphics`, RAM `13.9 GB`, Node.js `v24.16.0`) yang juga digunakan untuk menghasilkan 4 grafik PNG di `screenshots/`. Hasil pengujian pembanding pada **PC Rico** turut tersimpan di `src/backend/benchmark/benchmark-results.json` dan dirangkum pada tabel validasi lintas perangkat di bawah.

Satuan waktu pencarian: **microsecond (µs)** · Satuan waktu Merge Sort: **milidetik (ms)** · Sumber: `src/backend/benchmark/benchmark-results.json`.

#### 1. Best Case

| Ukuran Data (`n`) | Target Linear | Langkah Linear | Waktu Linear (µs) | Target Binary | Langkah Binary | Waktu Binary (µs) |
| :---------------: | :-----------: | :------------: | :---------------: | :-----------: | :------------: | :---------------: |
|        114        | `B07JW9H4J1`  |       1        |       0.044       | `B08Y1SJVV5`  |       1        |       0.046       |
|        163        | `B07JW9H4J1`  |       1        |       0.043       | `B08RX8G496`  |       1        |       0.045       |
|        208        | `B07JW9H4J1`  |       1        |       0.044       | `B08TGG316Z`  |       1        |       0.045       |
|        257        | `B07JW9H4J1`  |       1        |       0.044       | `B08TGG316Z`  |       1        |       0.045       |
|        304        | `B07JW9H4J1`  |       1        |       0.044       | `B08XMSKKMM`  |       1        |       0.046       |
|        349        | `B07JW9H4J1`  |       1        |       0.044       | `B08YXJJW8H`  |       1        |       0.045       |
|        392        | `B07JW9H4J1`  |       1        |       0.044       | `B093ZNQZ2Y`  |       1        |       0.045       |
|        438        | `B07JW9H4J1`  |       1        |       0.043       | `B094YFFSMY`  |       1        |       0.044       |
|        486        | `B07JW9H4J1`  |       1        |       0.043       | `B096MSW6CT`  |       1        |       0.044       |
|        531        | `B07JW9H4J1`  |       1        |       0.044       | `B098NS6PVG`  |       1        |       0.045       |
|        579        | `B07JW9H4J1`  |       1        |       0.044       | `B098QXR9X2`  |       1        |       0.045       |
|        624        | `B07JW9H4J1`  |       1        |       0.043       | `B095244Q22`  |       1        |       0.045       |
|        672        | `B07JW9H4J1`  |       1        |       0.043       | `B08ZN4B121`  |       1        |       0.044       |
|        718        | `B07JW9H4J1`  |       1        |       0.043       | `B08XXVXP3J`  |       1        |       0.044       |
|        761        | `B07JW9H4J1`  |       1        |       0.044       | `B08VFF6JQ8`  |       1        |       0.045       |
|        809        | `B07JW9H4J1`  |       1        |       0.043       | `B08V9C4B1J`  |       1        |       0.044       |
|        853        | `B07JW9H4J1`  |       1        |       0.043       | `B08TDJNM3G`  |       1        |       0.044       |
|        897        | `B07JW9H4J1`  |       1        |       0.043       | `B08QX1CC14`  |       1        |       0.044       |
|        944        | `B07JW9H4J1`  |       1        |       0.043       | `B08P9RYPLR`  |       1        |       0.044       |
|        988        | `B07JW9H4J1`  |       1        |       0.043       | `B08MCD9JFY`  |       1        |       0.044       |

_Penjelasan:_ Pada Best Case, kedua algoritma berhenti tepat pada pemeriksaan pertama (`1` perbandingan) di seluruh 20 ukuran data. Waktu eksekusinya sangat konstan di kisaran `0.043–0.044 µs` untuk Linear Search dan `0.044–0.046 µs` untuk Binary Search — membuktikan kompleksitas $O(1)$ yang tidak dipengaruhi pertambahan `n`. Selisih tipis sekitar `0.001–0.002 µs` berasal dari overhead pemanggilan fungsi rekursif pada Binary Search.

#### 2. Average Case

| Ukuran Data (`n`) | Rata-rata Langkah Linear | Waktu Linear (µs) | Rata-rata Langkah Binary | Waktu Binary (µs) | Percepatan Binary |
| :---------------: | :----------------------: | :---------------: | :----------------------: | :---------------: | :---------------: |
|        114        |          57.50           |       0.285       |           5.95           |       0.121       |       2.36x       |
|        163        |          82.00           |       0.392       |           6.48           |       0.130       |       3.01x       |
|        208        |          104.50          |       0.485       |           6.81           |       0.137       |       3.55x       |
|        257        |          129.00          |       0.592       |           7.05           |       0.141       |       4.20x       |
|        304        |          152.50          |       0.691       |           7.35           |       0.146       |       4.73x       |
|        349        |          175.00          |       0.788       |           7.56           |       0.152       |       5.18x       |
|        392        |          196.50          |       0.876       |           7.72           |       0.153       |       5.72x       |
|        438        |          219.50          |       0.971       |           7.85           |       0.156       |       6.24x       |
|        486        |          243.50          |       1.082       |           7.97           |       0.160       |       6.76x       |
|        531        |          266.00          |       1.191       |           8.09           |       0.161       |       7.39x       |
|        579        |          290.00          |       1.297       |           8.25           |       0.165       |       7.86x       |
|        624        |          312.50          |       1.389       |           8.38           |       0.167       |       8.34x       |
|        672        |          336.50          |       1.488       |           8.49           |       0.167       |       8.89x       |
|        718        |          359.50          |       1.577       |           8.59           |       0.169       |       9.34x       |
|        761        |          381.00          |       1.686       |           8.67           |       0.172       |       9.82x       |
|        809        |          405.00          |       1.765       |           8.75           |       0.173       |      10.22x       |
|        853        |          427.00          |       1.874       |           8.81           |       0.175       |      10.72x       |
|        897        |          449.00          |       1.965       |           8.87           |       0.176       |      11.14x       |
|        944        |          472.50          |       2.103       |           8.93           |       0.177       |      11.91x       |
|        988        |          494.50          |       2.193       |           8.97           |       0.177       |      12.41x       |

_Penjelasan:_ Rata-rata langkah Linear Search tepat mengikuti rumus teoritis $(n + 1) / 2$, naik dari `57.50` (`n = 114`) menjadi `494.50` (`n = 988`), dengan waktu eksekusi meningkat secara linear dan monoton dari `0.285 µs` menjadi `2.193 µs` (`7.69x`). Sebaliknya, Binary Search hanya meningkat dari `5.95` menjadi `8.97` langkah dengan waktu `0.121 µs` ke `0.177 µs` (`1.46x`), sehingga mencapai percepatan **`12.41x`** pada `n = 988`.

#### 3. Worst Case & Biaya Merge Sort Awal

| Ukuran Data (`n`) | Langkah Linear | Waktu Linear (µs) | Langkah Binary | Waktu Binary (µs) | Percepatan Binary | Perbandingan Merge Sort | Waktu Merge Sort (ms) |
| :---------------: | :------------: | :---------------: | :------------: | :---------------: | :---------------: | :---------------------: | :-------------------: |
|        114        |      114       |       0.521       |       7        |       0.127       |       4.11x       |           645           |        0.0090         |
|        163        |      163       |       0.738       |       8        |       0.140       |       5.26x       |          1.000          |        0.0140         |
|        208        |      208       |       0.937       |       8        |       0.141       |       6.65x       |          1.355          |        0.0181         |
|        257        |      257       |       1.146       |       9        |       0.153       |       7.47x       |          1.767          |        0.0243         |
|        304        |      304       |       1.348       |       9        |       0.155       |       8.70x       |          2.147          |        0.0296         |
|        349        |      349       |       1.552       |       9        |       0.151       |      10.30x       |          2.542          |        0.0372         |
|        392        |      392       |       1.734       |       9        |       0.152       |      11.39x       |          2.911          |        0.0420         |
|        438        |      438       |       1.941       |       9        |       0.153       |      12.67x       |          3.299          |        0.0501         |
|        486        |      486       |       2.163       |       9        |       0.153       |      14.12x       |          3.753          |        0.0566         |
|        531        |      531       |       2.368       |       10       |       0.169       |      13.99x       |          4.165          |        0.0666         |
|        579        |      579       |       2.576       |       10       |       0.169       |      15.26x       |          4.619          |        0.0764         |
|        624        |      624       |       2.778       |       10       |       0.167       |      16.61x       |          5.049          |        0.0854         |
|        672        |      672       |       2.937       |       10       |       0.167       |      17.61x       |          5.495          |        0.0928         |
|        718        |      718       |       3.173       |       10       |       0.168       |      18.88x       |          5.954          |        0.1007         |
|        761        |      761       |       3.350       |       10       |       0.168       |      20.00x       |          6.336          |        0.1110         |
|        809        |      809       |       3.575       |       10       |       0.166       |      21.48x       |          6.846          |        0.1200         |
|        853        |      853       |       3.769       |       10       |       0.167       |      22.53x       |          7.242          |        0.1301         |
|        897        |      897       |       4.077       |       10       |       0.166       |      24.54x       |          7.674          |        0.1363         |
|        944        |      944       |       4.228       |       10       |       0.165       |      25.65x       |          8.150          |        0.1462         |
|        988        |      988       |       4.458       |       10       |       0.166       |      26.83x       |          8.601          |        0.1596         |

_Penjelasan:_ Karena ID `ZZZZZZZZZZ` tidak terdaftar di dataset, Linear Search harus memeriksa seluruh elemen (`n` langkah), sehingga waktunya naik lurus dari `0.521 µs` menjadi `4.458 µs` (`8.55x`). Sebaliknya, Binary Search hanya naik bertahap mengikuti batas pangkat dua $\lfloor \log_2 n \rfloor + 1$: `7` langkah (`n = 114`: `0.127 µs`), `8` langkah (`n = 163–208`: `0.140–0.141 µs`), `9` langkah (`n = 257–486`: `0.151–0.155 µs`), hingga `10` langkah (`n = 531–988`: `0.165–0.169 µs`), menghasilkan percepatan **`26.83x`** pada `n = 988`. Waktu Merge Sort awal meningkat mulus dari `0.0090 ms` (`645` perbandingan) menjadi `0.1596 ms` (`8.601` perbandingan) sesuai $\Theta(n \log n)$, dan hanya dijalankan satu kali di awal.

#### 4. Ringkasan Validasi Lintas Perangkat (`n = 988`)

| Perangkat & Spesifikasi CPU                       | Linear Avg (µs) | Binary Avg (µs) | Percepatan Avg | Linear Worst (µs) | Binary Worst (µs) | Percepatan Worst | Merge Sort (ms) | Break-Even $q_{\text{avg}}^*$ | Break-Even $q_{\text{worst}}^*$ |
| :------------------------------------------------ | :-------------: | :-------------: | :------------: | :---------------: | :---------------: | :--------------: | :-------------: | :---------------------------: | :-----------------------------: |
| **Laptop Ghazi** (`Ryzen 5 5600H`, RAM `13.9 GB`) |      2.193      |      0.177      |   **12.41x**   |       4.458       |       0.166       |    **26.83x**    |     0.1596      |            **80**             |             **38**              |
| **PC Rico** (`Ryzen 5 3500`, RAM `15.9 GB`)       |      3.020      |      0.236      |   **12.80x**   |       5.937       |       0.225       |    **26.36x**    |     0.2050      |            **74**             |             **36**              |

---

## Grafik Perbandingan Running Time

4 grafik PNG berikut dihasilkan otomatis dari benchmark 20 ukuran data (`n = 114` s.d. `988`) pada **Laptop Ghazi** (`10.000` repetisi × median `10` trial) dan tersimpan di folder `screenshots/`.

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
   Dari 20 ukuran data (`n = 114` s.d. `988`), hasil pengukuran empiris sangat konsisten dengan analisis asimtotik teoritisnya. Pada **Best Case**, kedua algoritma datar pada kisaran `0.043–0.046 µs` karena langsung berhenti pada pengecekan pertama (`1` langkah, $\Theta(1)$). Ketika ukuran data meningkat **`8.67x`** (`114 → 988`), waktu eksekusi **Linear Search** meningkat sebanding secara linear: **`7.69x`** pada Average Case (`0.285 → 2.193 µs`) dan **`8.55x`** pada Worst Case (`0.521 → 4.458 µs`). Sebaliknya, **Binary Search** hanya meningkat **`1.46x`** pada Average Case (`0.121 → 0.177 µs`) dan **`1.31x`** pada Worst Case (`0.127 → 0.166 µs`), bahkan menunjukkan pola loncatan bertingkat tepat di batas perpangkatan dua ($2^7=128$, $2^8=256$, $2^9=512$) sesuai kurva $\Theta(\log n)$.
2. **Efisiensi Jumlah Langkah (Operasi Dasar):**
   Pada `n = 988` untuk **Average Case**, Linear Search rata-rata memerlukan `494.50` perbandingan, sedangkan Binary Search hanya `8.97` perbandingan — menghemat **`98.19%`** operasi perbandingan. Pada **Worst Case** (`ZZZZZZZZZZ`), Linear Search memeriksa penuh `988` elemen sementara Binary Search hanya menempuh `10` langkah, atau hemat **`98.99%`** dengan kecepatan eksekusi **`26.83x`** lebih cepat.
3. **Pengaruh Overhead Rekursi pada Binary Search:**
   Implementasi rekursif Binary Search memang memiliki sedikit overhead _call stack_ di tiap pemanggilan fungsi, yang terlihat dari selisih tipis `0.001–0.002 µs` pada Best Case dibanding Linear Search iteratif. Namun, begitu pencarian berjalan pada Average maupun Worst Case sejak ukuran terkecil (`n = 114`), penghematan langkah logaritmik jauh melampaui overhead rekursi tersebut sehingga Binary Search tetap unggul signifikan.
4. **Dampak Biaya Sorting di Depan:**
   Karena Binary Search mensyaratkan data terurut, terdapat biaya awal Merge Sort manual sebesar **`0.1596 ms`** (`159.6 µs`, `8.601` perbandingan) untuk `n = 988`. Untuk satu kali pencarian saja, biaya sorting ini jauh lebih besar daripada satu kali Linear Search — sekitar **`72.8x`** lebih lama dibandingkan Linear Search Average (`2.193 µs`) atau **`35.8x`** dibandingkan Linear Search Worst (`4.458 µs`). Tingginya biaya awal ini juga dipengaruhi oleh jenis data yang diurutkan: Merge Sort membandingkan `product_id` bertipe **string** (bukan angka primitif) karakter per karakter, sekaligus menyalin objek dan membuat sub-array di setiap tahap penggabungan, sedangkan Linear Search cukup memeriksa kecocokan ID dalam satu perulangan tanpa menyalin data. Meski demikian, karena sorting hanya dijalankan satu kali saat katalog dimuat ke memori, biaya tersebut segera tertutupi ketika pencarian dilakukan berulang kali.
5. **Pengujian pada Dua Perangkat:**
   Pengujian pada dua perangkat berbeda dalam `benchmark-results.json` — **Laptop Ghazi** (`AMD Ryzen 5 5600H`) dan **PC Rico** (`AMD Ryzen 5 3500`) — menunjukkan bahwa meskipun waktu eksekusi berbeda akibat arsitektur dan _clock speed_ CPU, **jumlah perbandingan 100% identik**, rasio percepatan Binary Search pada `n = 988` sangat konsisten (**`12.41x` vs `12.80x`** di Average Case; **`26.83x` vs `26.36x`** di Worst Case), serta nilai Break-Even Point berada pada rentang yang berdekatan (`80` vs `74` pencarian pada Average Case; `38` vs `36` pencarian pada Worst Case).

---

## Mini ADR (Architecture Decision Record)

- **Status:** Accepted (Berdasarkan hasil benchmark 20 ukuran data pada Laptop Ghazi dan tervalidasi pada PC Rico)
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

Substitusi angka pengukuran utama pada **`n = 988`** (**Laptop Ghazi**):

- $T_{\text{sort}}(988) = 0{,}1596\text{ ms}$
- **Skenario Average Case:**
  - $q_{\text{avg}}^* = \left\lceil \frac{0{,}1596}{0{,}002193 - 0{,}000177} \right\rceil = \mathbf{80\text{ pencarian}}$
- **Skenario Worst Case:**
  - $q_{\text{worst}}^* = \left\lceil \frac{0{,}1596}{0{,}004458 - 0{,}000166} \right\rceil = \mathbf{38\text{ pencarian}}$

_(Hasil pembanding pada **PC Rico** menunjukkan pola serupa: dengan $T_{\text{sort}}(988) = 0{,}2050\text{ ms}$, diperoleh $q_{\text{avg}}^* = \mathbf{74\text{ pencarian}}$ dan $q_{\text{worst}}^* = \mathbf{36\text{ pencarian}}$.)\_

_(Sebagai catatan, jika dihitung hanya dari jumlah perbandingan, Break-Even Point berada di sekitar `18` pencarian pada Average Case dan `9` pencarian pada Worst Case. Nilai Break-Even berdasarkan waktu nyata menjadi lebih tinggi — `80` dan `38` pencarian — karena setiap langkah Merge Sort membandingkan `product_id` bertipe **string** bukan angka primitif serta melibatkan penyalinan array, sehingga satu langkah sorting membutuhkan waktu lebih besar dibandingkan satu langkah pengecekan pada Linear Search.)_

### Keputusan Akhir

Untuk kebutuhan tool internal _customer service_ marketplace dengan **1.351 produk unik** yang bersifat jauh lebih sering dicari daripada diubah, **Binary Search (Rekursif) dengan pre-sorting Merge Sort manual** ditetapkan sebagai algoritma pencarian utama. Berdasarkan perhitungan Break-Even Point pada `n = 988`, biaya sorting awal (`0,1596 ms` di Laptop Ghazi / `0,2050 ms` di PC Rico) sudah tertutupi mulai **`80` pencarian** (atau `74` di PC Rico) pada Average Case dan hanya **`38` pencarian** (atau `36` di PC Rico) pada Worst Case. Setelah melewati ambang tersebut, setiap pencarian berikutnya jauh lebih hemat langkah dan waktu dibandingkan Linear Search. Sementara itu, **Linear Search (Iteratif)** tetap dipertahankan melalui kontrak `SearchInterface` (Strategy Pattern) sebagai pembanding langsung maupun opsi untuk dataset kecil atau data mentah yang sering berubah tanpa biaya sorting awal.

---

## Referensi

1. **Amazon Sales Dataset (Kaggle):** Karkavelraja J., _Amazon Sales Dataset_, [https://www.kaggle.com/datasets/karkavelrajaj/amazon-sales-dataset](https://www.kaggle.com/datasets/karkavelrajaj/amazon-sales-dataset).
2. **Algoritma Merge Sort (W3Schools DSA):** W3Schools, _DSA Merge Sort_, [https://www.w3schools.com/dsa/dsa_algo_mergesort.php](https://www.w3schools.com/dsa/dsa_algo_mergesort.php).
3. **Konsep Computational Overhead (Wikipedia):** _Overhead (computing)_, [https://en.wikipedia.org/wiki/Overhead\_(computing)](<https://en.wikipedia.org/wiki/Overhead_(computing)>).
4. **Materi Kuliah:** Slide & Modul Perkuliahan _Analisis Kompleksitas Algoritma (CAK2BAB2)_, Fakultas Informatika, Telkom University, 2026.
5. **Dokumentasi Pengukuran Waktu & Visualisasi:**
   - Node.js Performance Measurement APIs (`perf_hooks` — `performance.now()`): [https://nodejs.org/api/perf_hooks.html](https://nodejs.org/api/perf_hooks.html)
   - Chart.js Documentation: [https://www.chartjs.org/docs/latest/](https://www.chartjs.org/docs/latest/)
