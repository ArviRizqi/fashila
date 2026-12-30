# Fashila

Toko fashion Next.js dengan katalog Sanity, akun Clerk dan checkout COD.
Gunakan Node.js 24+ dengan SQLite bawaan (diuji dengan 26.15). Jika memakai NVM, cek node -v di terminal yang menjalankan server.

## Menjalankan

1. npm ci --legacy-peer-deps (versi React dan Clerk saat ini memiliki konflik peer).
2. Isi .env.local: NEXT_PUBLIC_SANITY_PROJECT_ID, NEXT_PUBLIC_SANITY_DATASET, NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY dan CLERK_SECRET_KEY. Gunakan dataset produk yang dapat dibaca publik. Jangan commit rahasia.
3. Tambahkan FASHILA_ADMIN_ID berisi ID user Clerk pengelola, bukan email. Restart server. Tanpa ID ini tidak ada akun yang dapat melihat semua pesanan.
4. npm run dev, lalu buka http://localhost:3000. Untuk produksi: npm run build lalu npm start. Gunakan HTTPS dan kunci produksi Clerk.
5. npm test memeriksa harga, ongkir, stok, isolasi pemilik, duplikasi dan pembatalan pada database sementara. npm run lint untuk pemeriksaan kode.

## Operasional

- /studio: kelola produk. Harga dan diskon nominal dalam USD. Isi slug, nama, harga dan stok. Stok Sanity adalah jumlah awal ditambah pengadaan berikutnya. Jangan mengurangi stok Sanity lagi ketika barang terjual: toko mengurangi semua pesanan selain cancelled secara lokal.
- /shop: cari nama/kategori, filter jenis, urutkan harga. /favorite dan /cart disimpan per browser. Tambahkan produk kembali bila harga berubah.
- /checkout: nominal uji pengiriman $5, gratis mulai $200, diatur di src/lib/commerce.ts. Konfirmasi tarif dan area layanan sebelum membuka toko. Hanya COD, tanpa gateway pembayaran atau API kurir.
- /orders: riwayat akun dan pesanan tamu pada browser yang sama. Cookie tamu berlaku satu tahun; hindari perangkat bersama. Admin melihat semua pesanan dan mengubah pending → confirmed → shipped → delivered. Pembatalan sebelum dikirim mengembalikan stok. Konfirmasi pelanggan dan penagihan COD dilakukan manual.
- Data alamat dan pesanan tersimpan di .data/orders.sqlite, bukan Sanity. Gunakan satu server Node dengan volume persisten, batasi akses file, dan cadangkan secara aman. Jangan gunakan filesystem sementara/serverless. Sebelum publikasi, tetapkan kebijakan privasi, retensi, perlindungan spam checkout dan pantau pesanan pending.
