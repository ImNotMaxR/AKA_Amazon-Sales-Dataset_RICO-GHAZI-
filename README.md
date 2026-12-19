# Pencarian Produk Amazon Sales Dataset Menggunakan Linear Search (Iteratif) dan Binary Search (Rekursif)

- **Mata Kuliah:** Analisis Kompleksitas Algoritma (CAK2BAB2)
- **Semester:** Ganjil 2026/2027
- **Kelas:** SE 49-04
- **Repositori:** `AKA_Amazon-Sales-Dataset_RICO-GHAZI-`
- **Status:** WIP (Work In Progress) - Masih dalam proses pengerjaan

Repositori ini dibuat untuk memenuhi tugas besar mata kuliah Analisis Kompleksitas Algoritma. Fokus projeknya sendiri ada di pembuatan tool internal marketplace sederhana untuk mencari produk berdasarkan `product_id` dari 1.000+ data produk pada Amazon Sales Dataset. Di sini, kita membandingkan performa Linear Search versi iteratif dan Binary Search versi rekursif supaya kelihatan langsung perbedaan efisiensi kedua algoritma ketika ukuran data yang dicari makin besar.

## Tim Pengembang

```text
+-----------------------------------------------------------------------+
|                            TIM PENGEMBANG                             |
+---------------------+----------------+--------------------------------+
| Nama & NIM          | Algoritma      | Fokus Pengerjaan               |
+---------------------+----------------+--------------------------------+
| Rico Rezkya         | Linear Search  | Implementasi pencarian         |
| NIM: 103022500008   | (Iteratif)     | sekuensial tanpa sorting       |
+---------------------+----------------+--------------------------------+
| Ghazi Adila Ghifari | Binary Search  | Sorting manual dan pencarian   |
| NIM: 103022500009   | (Rekursif)     | bagi dua pada data terurut     |
+---------------------+----------------+--------------------------------+
```

Untuk pembagian tugasnya, tiap anggota memegang penuh satu algoritma mulai dari implementasi sampai penjelasan cara kerjanya saat presentasi. Bagian integrasi aplikasi, pengujian performa, dan penyusunan dokumentasi dikerjakan bersama.

## Deskripsi Studi Kasus dan Permasalahan

Dalam operasional marketplace, staf customer service sering perlu mengecek ulang detail produk ketika ada keluhan atau pertanyaan dari pelanggan. Masalahnya, kalau jumlah produknya sudah mencapai lebih dari 1.000 item dan data masih dicari secara manual atau lewat cara yang kurang efisien, waktu pengecekan jadi lebih lama dan bisa memperlambat penanganan tiket. Karena itu, dibutuhkan fitur pencarian produk berbasis `product_id` yang bisa membantu staf menemukan informasi produk dengan cepat, sekaligus jadi sarana buat melihat sejauh mana pengaruh pemilihan algoritma terhadap waktu pencarian.

### User Story

> Sebagai staf customer service, saya ingin mencari produk berdasarkan product_id dari 1.000+ produk, sehingga saya bisa cepat memverifikasi detail produk saat menangani keluhan pelanggan.

### Dataset yang Digunakan

- **Nama dataset:** Amazon Sales Dataset
- **Sumber:** [Kaggle - Amazon Sales Dataset](https://www.kaggle.com/datasets/karkavelrajaj/amazon-sales-dataset)
- **Kolom yang diambil:** `product_id`, `product_name`, `category`, `[ISI KOLOM PENDUKUNG LAIN JIKA DIPAKAI]`
- **Jumlah data asli hasil import:** `[ISI JUMLAH BARIS DAN JUMLAH product_id UNIK]`
- **Pengelolaan data uji:** Data uji diambil langsung dari dataset asli tanpa membuat data acak sendiri. Untuk ukuran data kecil dipakai metode sampling, sedangkan bila ukuran pengujian melebihi jumlah baris dataset asli akan dipakai duplikasi atau bootstrap dari data asli tersebut.

### Fitur dan Ketentuan Aplikasi

- Mengimpor data dari Amazon Sales Dataset dan mengambil minimal kolom `product_id`, `product_name`, serta `category`.
- Menyediakan fitur pencarian produk berdasarkan `product_id` dalam aplikasi sederhana berbasis `[ISI: web / desktop]`.
- Menyediakan pilihan dua mode algoritma melalui `[ISI: dropdown / toggle]`, yaitu Linear Search (iteratif) dan Binary Search (rekursif).
- Mengurutkan data berdasarkan `product_id` terlebih dahulu sebelum Binary Search dijalankan.
- Menampilkan jumlah langkah atau perbandingan setiap kali proses pencarian selesai dijalankan.
- Menggunakan Strategy Pattern sehingga kedua algoritma diakses lewat satu interface atau kontrak yang sama, maksudnya biar algoritma bisa saling ditukar tanpa perlu mengubah kode pemanggil utamanya.
- Seluruh algoritma pencarian dan sorting ditulis sendiri tanpa memakai fungsi bawaan bahasa pemrograman atau library pihak ketiga (seperti `Array.sort()`, `sorted()`, dan sejenisnya).

## Algoritma yang Dipilih dan Relevansinya

Untuk menjawab kebutuhan pencarian produk dari 1.000+ data, kita membandingkan dua algoritma yang punya pendekatan berbeda tapi menyelesaikan masalah yang sama. Dari perbandingan ini nantinya kelihatan jelas kapan cara sederhana sudah cukup dan kapan pendekatan yang lebih terstruktur baru terasa manfaatnya.

### 1. Linear Search (Iteratif)

Linear Search bekerja dengan cara memeriksa data satu per satu secara berurutan menggunakan perulangan, dimulai dari elemen pertama sampai `product_id` yang dicari ketemu atau sampai seluruh data habis dicek. Kalau di tengah jalan datanya sudah ketemu, pencarian langsung berhenti dan mengembalikan hasil produk beserta jumlah langkah perbandingannya.

Dari sisi relevansi dengan studi kasus, algoritma ini tetap penting buat dibahas karena tidak butuh data yang terurut terlebih dahulu. Kalau data produk di marketplace sering berubah atau baru ditambah terus, Linear Search langsung bisa jalan tanpa perlu keluar waktu ekstra buat sorting ulang. Kekurangannya, ketika jumlah produk bertambah besar dan data yang dicari ada di bagian belakang atau memang tidak ada di dataset, waktu pencariannya ikut naik lurus mengikuti jumlah data.

### 2. Binary Search (Rekursif)

Binary Search bekerja dengan membagi ruang pencarian menjadi dua bagian di setiap langkah melalui pemanggilan fungsi secara rekursif. Prosesnya membandingkan `product_id` target dengan elemen di tengah (`mid`). Kalau belum cocok, pencarian langsung lanjut hanya ke setengah kiri atau setengah kanan sampai datanya ketemu atau batas pencarian habis (`low > high`).

Karena cara kerjanya memotong ruang pencarian berdasarkan urutan, data wajib diurutkan berdasarkan `product_id` terlebih dahulu. Sesuai aturan pengerjaan, proses pengurutan ini juga dibuat manual menggunakan algoritma `[ISI NAMA ALGORITMA SORTING MANUAL, misal Merge Sort / Quick Sort / Insertion Sort]` tanpa fungsi sorting bawaan. Relevansinya dengan studi kasus sangat terasa ketika jumlah produk sudah mencapai ribuan dan staf customer service melakukan pencarian berulang kali pada daftar produk yang relatif stabil, karena jumlah langkahnya tumbuh jauh lebih pelan dibanding mengecek data satu per satu.

### 3. Penerapan Strategy Pattern

Agar perpindahan mode pencarian di aplikasi lebih rapi, kedua algoritma dibungkus dalam satu kontrak atau interface yang seragam. Jadi bagian kode pemanggil cukup memanggil fungsi pencarian dari strategi yang sedang dipilih pengguna lewat dropdown atau toggle, tanpa perlu tahu detail cara kerja internal iteratif maupun rekursif di belakangnya.

`[MASIH WORK IN PROGRESS]`

## Struktur Repositori

Struktur folder repositori ini mengikuti ketentuan pengumpulan tugas besar:

```text
AKA_Amazon-Sales-Dataset_RICO-GHAZI-/
├── README.md          -> dokumentasi utama dan laporan hasil pengujian
├── src/               -> seluruh source code aplikasi dan implementasi algoritma
└── screenshots/       -> seluruh gambar screenshot aplikasi dan grafik pengujian
```

`[ISI CATATAN RINCIAN FILE DI DALAM src/ SETELAH STRUKTUR KODE FINAL]`

## Cara Menjalankan Aplikasi

Bagian ini masih dalam proses pengerjaan dan akan diperbarui setelah aplikasi selesai dibangun.

- **Bahasa / Framework:** `[MASIH WORK IN PROGRESS]`
- **Prasyarat:** `[MASIH WORK IN PROGRESS]`

1. Clone repositori ke komputer lokal:
   ```bash
   git clone (https://github.com/ImNotMaxR/AKA_Amazon-Sales-Dataset_RICO-GHAZI)
   ```
2. Install kebutuhan atau dependency (kalau ada):
   ```bash
   `[MASIH WORK IN PROGRESS]`
   ```
3. Jalankan aplikasi secara lokal:
   ```bash
   `[MASIH WORK IN PROGRESS]`
   ```
4. Akses aplikasi dan cara pakai fitur:
   - `[MASIH WORK IN PROGRESS]`
   - `[MASIH WORK IN PROGRESS]`

## Screenshot Aplikasi

Bagian ini masih kosong karena tampilan aplikasi masih dikerjakan. Setelah aplikasi berjalan, simpan seluruh file gambar di dalam folder `screenshots/` lalu ganti baris di bawah.

1. **Tampilan awal aplikasi dan pemuatan dataset**
   - `[MASIH WORK IN PROGRESS]`
   - Penjelasan: `abcd`

2. **Hasil pencarian dengan Linear Search (iteratif)**
   - `[MASIH WORK IN PROGRESS]`
   - Penjelasan: `abcd`

3. **Hasil pencarian dengan Binary Search (rekursif)**
   - `[MASIH WORK IN PROGRESS]`
   - Penjelasan: `abcd`

4. **Kondisi ketika `product_id` tidak ditemukan**
   - `[MASIH WORK IN PROGRESS]`
   - Penjelasan: `abcd`

## Metodologi Pengujian

Agar hasil pengujian adil dan bisa dibandingkan dengan teori, proses pengukuran dijalankan dengan aturan berikut:

- **Fungsi pengukur waktu:** Menggunakan fungsi timer berdasarkan hasil log saat program dijalankan.
- **Bagian yang diukur:** Pengukuran hanya membungkus waktu eksekusi murni algoritma pencarian saja. Waktu sorting manual diukur terpisah agar biaya di depan bisa dianalisis secara jelas, sedangkan waktu load dataset dan render tampilan tidak ikut dihitung.
- **Pengulangan pengukuran:** `[MASIH WORK IN PROGRESS]`
- **Environtment pengujian:** `Laptop Ghazi: abcabcabcba,  PC Rico : VGA = GTX 1650 TI, CPU = AMD Ryzen 5 3600, RAM = 16GB`
- **Variasi ukuran data (`n`):** Minimal 6 ukuran data dalam rentang `masih ditentuin ukurannya`

### Skenario Pengujian

Penentuan target pencarian untuk tiap skenario akan dilengkapi saat skrip pengujian selesai dijalankan:

- **Best Case:**
  - Linear Search: `[ISI TARGET product_id, misal elemen di indeks pertama]`
  - Binary Search: `[ISI TARGET product_id, misal elemen di posisi tengah awal]`
  - Alasan pemilihan skenario: `[JELASKAN KENAPA SKENARIO INI MEWAKILI KONDISI TERBAIK MASING-MASING ALGORITMA]`
- **Average Case:**
  - Linear Search & Binary Search: `[ISI TARGET product_id ATAU METODE PENGAMBILAN RATA-RATA]`
  - Alasan pemilihan skenario: `[JELASKAN ALASAN PEMILIHAN SKENARIO RATA-RATA]`
- **Worst Case:**
  - Linear Search: `[ISI TARGET product_id, misal elemen paling akhir atau ID yang tidak ada]`
  - Binary Search: `[ISI TARGET product_id, misal elemen di kedalaman maksimum atau ID yang tidak ada]`
  - Alasan pemilihan skenario: `[JELASKAN KENAPA SKENARIO INI MEWAKILI KONDISI TERBURUK MASING-MASING ALGORITMA]`

## Kelas Kompleksitas dan Hasil Pengujian

### Rangkuman Kompleksitas 
Jelasin Hasil Kompleksitas yang didapatkan dari Linear dan Binary Search bisa table atau penjelasan intinya buat tau Setiap Aspek Case nya dan nanti Masuk ke bagian Kompleksitas apa dan nanti dijelaskan berdasarkan teorema teorema yang pernah ada yaitu S1, S2, R1, R2

### Tabel Hasil Pengukuran Aktual (WIP)

Satuan waktu yang dipakai: `[ISI SATUAN, misal ms atau mikrodetik]`

#### 1. Best Case

Gambar Table atau hasil output saat testing melalui coding aja.

Penjelasan:
abcd

#### 2. Average Case

Gambar Table atau hasil output saat testing melalui coding aja.

Penjelasan:
abcd

#### 3. Worst Case

Gambar Table atau hasil output saat testing melalui coding aja.

Penjelasan:
abcd


## Grafik Perbandingan Running Time

Bagian ini akan diisi gambar grafik hasil pengujian yang disimpan di dalam folder `screenshots/`. Pastikan setiap grafik mencantumkan judul yang jelas, label sumbu X (ukuran data `n`), label sumbu Y (waktu eksekusi beserta satuannya), dan legenda pembeda tiap algoritma agar mudah dibaca.

1. **Grafik Best Case (Running Time vs Ukuran Data)**
   - `![Grafik Best Case](screenshots/05-grafik-best-case.png)`
2. **Grafik Average Case (Running Time vs Ukuran Data)**
   - `![Grafik Average Case](screenshots/06-grafik-average-case.png)`
3. **Grafik Worst Case (Running Time vs Ukuran Data)**
   - `![Grafik Worst Case](screenshots/07-grafik-worst-case.png)` 
4. **Grafik Perbandingan dengan Biaya Sorting Awal**
   - `![Grafik Dengan Biaya Sorting](screenshots/08-grafik-dengan-biaya-sorting.png)` 

## Analisis Perbandingan

Bagian ini masih menunggu data aktual hasil pengujian. Setelah tabel dan grafik lengkap, tuliskan analisis naratif yang merangkum poin-poin berikut secara mengalir:

- **Kesesuaian hasil empiris dengan teori:** `[BANDINGKAN POLA GRAFIK LINEAR SEARCH TERHADAP O(n) DAN BINARY SEARCH TERHADAP O(log n) DI TIAP SKENARIO]`
- **Perbandingan jumlah langkah nyata:** `[JELASKAN SELISIH JUMLAH PERBANDINGAN ANTARA KEDUA ALGORITMA DARI n TERKECIL SAMPAI n = 1000]`
- **Pengaruh rekursi pada Binary Search:** `[BAHAS DAMPAK CALL STACK REKURSIF DAN OVERHEAD PEMANGGILAN FUNGSI, TERUTAMA SAAT n MASIH KECIL]`
- **Dampak biaya sorting di depan:** `[ANALISIS APAKAH WAKTU SORTING MANUAL MEMBUAT TOTAL WAKTU BINARY SEARCH LEBIH LAMA UNTUK PENCARIAN SATU KALI]`
- **Catatan fluktuasi atau anomali pengukuran:** `[JELASKAN JIKA ADA LONJAKAN KECIL DI GRAFIK AKIBAT PROSES LATAR BELAKANG, CACHE, ATAU TIMER RESOLUSI RENDAH]`

## Mini ADR (Architecture Decision Record)

**Status:** WIP (menunggu hasil pengujian final)

**Topik:** Pemilihan algoritma pencarian produk berdasarkan `product_id` untuk tool internal customer service.

**Konteks:** Staf customer service perlu memverifikasi detail produk secara cepat dari 1.000+ produk. Aplikasi mendukung dua algoritma yang dapat ditukar lewat Strategy Pattern, yaitu Linear Search (iteratif) dan Binary Search (rekursif) yang butuh sorting manual di awal.

**Pertimbangan Keputusan:**

- **Kapan Linear Search sudah cukup dipakai:** Saat ukuran data masih tergolong kecil, pencarian cuma sesekali dilakukan, atau daftar produk sangat sering berubah sehingga melakukan sorting ulang setiap saat justru memakan waktu lebih besar dibanding langsung mengecek data satu per satu.
- **Kapan Binary Search lebih unggul:** Saat jumlah produk sudah besar, data relatif stabil tidak berubah tiap pencarian, dan staf customer service melakukan banyak pencarian berulang kali. Dalam kondisi ini, biaya sorting manual di awal bisa tertutupi oleh proses pencarian `O(log n)` yang jauh lebih cepat.

**Keputusan Akhir dan Titik Impas (Break-Even Point):**

- `[HITUNG PERKIRAAN JUMLAH PENCARIAN (k) SUPAYA: waktu_sorting + k * waktu_binary < k * waktu_linear]`
- `[TULIS KESIMPULAN REKOMENDASI FINAL BERDASARKAN ANGKA PENGUJIAN NYATA]`

## Referensi

- Dataset Amazon Sales Dataset di Kaggle: https://www.kaggle.com/datasets/karkavelrajaj/amazon-sales-dataset
- `[TAMBAHKAN REFERENSI MATERI KULIAH / SLIDE ANALISIS KOMPLEKSITAS ALGORITMA CAK2BAB2]`
- `[TAMBAHKAN REFERENSI BUKU TEKS, misal Levitin / Cormen et al.]`
- `[TAMBAHKAN REFERENSI STRATEGY PATTERN]`
- `[TAMBAHKAN DOKUMENTASI FUNGSI TIMER ATAU LIBRARY GRAFIK YANG DIPAKAI]`
