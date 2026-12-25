# Norman

Website minuman kacang ijo Norman, tayang di https://kacangijo.vercel.app. Tanpa proses build: buka `index.html`, atau jalankan `python3 -m http.server`.

## Mengisi harga, WhatsApp, dan ShopeeFood
Ubah `isi.js` saja. Di GitHub: buka berkasnya, klik ikon pensil, isi, lalu Commit changes. Halamannya ikut berubah sebentar kemudian.

- Harga yang kosong tampil sebagai "Harga menyusul".
- Tombol pesan baru muncul setelah nomor WhatsApp atau tautan ShopeeFood diisi.

Yang dijual sekarang baru Norman Alus. Harga Utuh dan ketan tetap ada di `isi.js`, tapi belum ditampilkan.

## Isi
| Berkas | Isinya |
| --- | --- |
| `index.html` | Beranda |
| `alus/` | Halaman produk Norman Alus |
| `cara-membuat/` | Resep dengan pengatur jumlah botol dan timer |
| `tanya-jawab/` | Pertanyaan soal bahan, daya simpan, harga, privasi |
| `404.html` | Halaman saat alamat salah |
| `isi.js` | Harga, kontak, jam buka |
| `situs.css`, `situs.js` | Tampilan, menu, kontak di footer, hitungan pesanan |
| `botol3d.js` | Botol 3D, hasil bundel dari `sumber/botol3d.js`. Perintahnya ada di baris atas berkas itu |
| `assets/` | Gambar botol, stiker, dan huruf |
| `banding/` | Website pembanding Muda dan Elegan |
| `rencana-bubur/` | Presentasi rencana awal |

Kepala dan footer ditulis langsung di tiap halaman. Kalau mengubah salah satunya, ubah di semua halaman.
