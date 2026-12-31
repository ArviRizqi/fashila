# Fashila — Fashion Boutique

Fashila adalah butik digital yang memadukan majalah gaya dengan toko pakaian. Pengunjung bisa mulai dari sebuah pertanyaan sederhana: **bagaimana memadukan mantel berpotongan lebar tanpa membuat seluruh tampilan terasa berat?** Di Fashila, mereka bisa membaca tipsnya, mencoba kombinasi pakaian, lalu memilih barang yang ingin dibeli.

![Editorial Fashila: mantel merah anggur, proses membentuk lipatan kain, dan anting emas](./public/images/editorial/journal.png)

## Dari inspirasi ke ruang ganti

Beranda Fashila dibuka dengan sampul **Style Journal**. Pengunjung bisa menggeser sampul di ponsel atau menggunakan tombol panah untuk memilih satu dari tiga cerita:

- **The Art of Form** membahas bagaimana garis bahu, panjang lengan, dan warna lapisan dalam memengaruhi siluet mantel.
- **Inside the Fold** mengajak pembaca mengamati bagaimana lipatan pada kemeja memberi ruang gerak, lalu mencoba tekniknya dengan selembar kain.
- **A Touch of Gold** membahas cara memilih perhiasan berdasarkan bentuk kerah dan pencahayaan.

Setiap artikel mengarah ke koleksi terkait. Dari sampul, pengunjung juga bisa langsung menekan lingkaran **Shop the Collections** untuk menjelajahi koleksi Women, Men, dan Accessories.

### Build a Look

Di ruang padu padan, pengunjung bisa memilih pakaian, sepatu, dan aksesori dari katalog yang tersedia. Misalnya, pertahankan kemeja favorit, ganti sepatunya, lalu lihat perubahan total harga. Tombol **Shuffle look** menyusun kombinasi baru sekaligus.

Setiap barang bisa dibuka lewat **Quick View** untuk memperbesar foto, membaca deskripsi, menyimpan ke favorit, atau menambahkannya ke keranjang tanpa meninggalkan kombinasi yang sedang dicoba.

### Saat sudah tahu apa yang dicari

Panel pencarian menampilkan produk dan artikel saat pengunjung mengetik. Coba ketik `shirt` untuk melihat foto dan harga kemeja, atau `fold` untuk menemukan artikel tentang lipatan kain. Gunakan tombol ↑ dan ↓ untuk berpindah hasil, Enter untuk membuka pilihan, dan Esc untuk menutup panel.

Di katalog, produk bisa disaring berdasarkan jenis dan diurutkan menurut harga. Pengunjung dapat memesan sebagai tamu atau masuk dengan akun untuk mengakses riwayat pesanan dari perangkat lain.

## Cara kerja Fashila

| Bagian | Teknologi dan fungsi |
| --- | --- |
| Antarmuka | Next.js App Router, React, TypeScript, dan Tailwind CSS |
| Tipografi dan gerak | Cormorant Garamond dan DM Sans, dengan animasi GSAP dan ScrollTrigger yang mengikuti preferensi pengurangan gerak |
| Konten | Sanity Studio untuk produk, identitas butik, koleksi, sampul dan jurnal |
| Akun dan belanja | Clerk untuk akun, Zustand untuk keranjang dan favorit yang tersimpan di browser |
| Pesanan | Server Actions memeriksa ulang harga dan stok sebelum menyimpan pesanan di PostgreSQL (SQLite jika DATABASE_URL tidak disetel) |

**Status:** alur belanja mendukung pembayaran di tempat (COD). Konfirmasi pelanggan dan penagihan masih manual. Belum ada integrasi pembayaran online atau API kurir.

## Struktur proyek

| Lokasi | Isi |
| --- | --- |
| [src/app](./src/app) | Rute pengunjung di `(client)`, API katalog di `api`, dan Sanity Studio di `studio` |
| [src/components](./src/components) | Komponen berdasarkan fungsi: `layout`, `home`, `catalog`, `journal`, dan `cart`. Komponen dasar ada di `ui`; versi lama yang tidak digunakan halaman aktif ada di `legacy`. |
| [src/actions](./src/actions) dan [src/lib](./src/lib) | Server Actions untuk pesanan, perhitungan harga, pencarian, dan akses database |
| [src/hooks](./src/hooks) dan [src/store](./src/store) | Hook React bersama dan state keranjang serta favorit |
| [src/sanity](./src/sanity) dan [src/constants](./src/constants) | Skema dan klien Sanity, data kategori, serta artikel jurnal |
| [src/styles](./src/styles) dan [public/images/editorial](./public/images/editorial) | CSS toko dan foto kampanye |
| [tests](./tests) | Pengujian logika pesanan |

Gunakan `@/` untuk impor dari `src/` dan `@sanity-types` untuk tipe hasil generasi Sanity di root proyek.

## Menjalankan secara lokal

Gunakan **Node.js 24+** dengan SQLite bawaan. Proyek telah diuji dengan Node.js 26.15. Jika memakai NVM, periksa versi Node di terminal yang menjalankan server.

### 1. Instal dependensi

```sh
node -v
npm ci --legacy-peer-deps
```

Opsi `--legacy-peer-deps` digunakan karena versi React dan Clerk saat ini memiliki konflik dependensi.

### 2. Siapkan konfigurasi

Buat `.env.local` di direktori utama proyek. Isi dengan konfigurasi Sanity dan Clerk milik Anda:

```dotenv
NEXT_PUBLIC_SANITY_PROJECT_ID=
NEXT_PUBLIC_SANITY_DATASET=
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=
CLERK_SECRET_KEY=
FASHILA_ADMIN_ID=
```

Gunakan dataset Sanity yang dapat dibaca publik untuk katalog. Isi `FASHILA_ADMIN_ID` dengan **ID pengguna Clerk**, bukan email, jika ingin mengelola seluruh pesanan. Tanpa ID ini, tidak ada akun yang mendapat akses admin pesanan. Jangan masukkan kunci rahasia ke Git.

### 3. Database dan konten

Untuk PostgreSQL yang sudah ada, isi `DATABASE_URL` di `.env.local`. Untuk instance terpisah di mesin pengembangan, instal PostgreSQL 18 lalu jalankan `npm run db:start` (atur `PG_BIN` bila lokasi binari berbeda). Skrip membuat koneksi lokal pada port 55439. Jalankan `npm run db:migrate` sebelum menjalankan situs; hentikan checkout selama migrasi. Skrip membuat tabel dan menyalin pesanan SQLite tanpa menghapus sumber. Gunakan `npm run db:stop` hanya untuk instance lokal tersebut.

Di Studio, buka **Boutique · Homepage & Journal**, lalu publikasikan pengaturan awal. Alternatif: `npx sanity login` lalu `npm run cms:seed`. Jika dokumen belum terbit, situs memakai konten awal lokal. Ganti foto pada masing-masing artikel dan koleksi untuk menggunakan aset Sanity.

### 4. Jalankan aplikasi

```sh
npm run dev
```

Buka [beranda](http://localhost:3000), [katalog](http://localhost:3000/shop), atau [Sanity Studio](http://localhost:3000/studio). Jalankan ulang server setelah mengubah konfigurasi.

### 5. Pengujian dan build

| Perintah | Fungsi |
| --- | --- |
| `npm test` | Menguji harga, ongkir, stok, pemisahan pesanan antar pengguna, duplikasi, dan pembatalan pada database sementara |
| `npm run lint` | Memeriksa kode dengan ESLint |
| `npm run build` | Membuat build produksi |
| `npm start` | Menjalankan hasil build |

## Catatan untuk pengelola butik

- **Produk dan stok:** di `/studio`, isi nama, slug, harga, dan stok. Harga dan diskon nominal menggunakan USD. Stok di Sanity adalah jumlah awal ditambah pengadaan berikutnya. Aplikasi sudah mengurangi jumlah barang dalam pesanan yang tidak dibatalkan. Jangan kurangi stok Sanity lagi saat barang terjual.
- **Harga dan pengiriman:** jika harga berubah, hapus produk dari keranjang lalu tambahkan kembali. [Aturan ongkir](./src/lib/commerce.ts) saat ini memakai tarif uji $5, gratis untuk subtotal mulai $200. Konfirmasikan tarif dan area layanan sebelum membuka toko.
- **Pesanan:** di `/orders`, admin dapat memperbarui status dari `pending` → `confirmed` → `shipped` → `delivered`. Pembatalan sebelum pengiriman mengembalikan stok. Pesanan tamu terhubung ke cookie browser selama satu tahun. Hindari perangkat bersama.
- **Penyimpanan:** gunakan PostgreSQL dengan DATABASE_URL di server. Tanpa URL, SQLite lokal di .data/orders.sqlite memerlukan disk persisten dan satu instance. Jangan simpan alamat pelanggan di dataset Sanity publik.
- **Sebelum publikasi:** aktifkan HTTPS, gunakan kunci produksi Clerk, tetapkan kebijakan privasi dan retensi data, tambahkan perlindungan spam checkout, serta pantau pesanan yang menunggu konfirmasi.

## Menyiapkan katalog dan layanan pelanggan

Di Studio → Products, isi **Design details**, **Cut & silhouette**, **Materials & care**, **Size & fit** (ukuran cm), dan hingga empat referensi **Complete the look**. Panduan mengukur bukan ukuran aktual. Jika spesifikasi belum diisi, halaman menandai data yang belum tersedia dan menampilkan petunjuk sesuai jenis produk. Riwayat produk terakhir disimpan di browser.

- Tanpa **Stock by color and size**, produk memakai Stock lama. Dengan varian, setiap baris warna dan ukuran menjadi SKU dengan harga produk induk. Kunci baris Sanity merupakan identitas permanen; jangan gunakan ulang baris untuk SKU berbeda.
- Saat beralih ke varian, masukkan stok awal yang sudah memperhitungkan pesanan lama tanpa varian. Rekonsiliasi pembatalan pesanan lama secara manual. Pesanan baru selain yang dibatalkan dikurangi otomatis dari stok awal SKU. Jangan kurangi stok dua kali. Setel stok SKU yang dihentikan ke nol, jangan hapus semua baris.
- Isi FASHILA_RETURNS_POLICY dengan ketentuan resmi dan FASHILA_SUPPORT_EMAIL dengan alamat layanan di konfigurasi server, lalu restart. Periksa /help sebelum peluncuran. Pembayaran masih COD dalam USD.
