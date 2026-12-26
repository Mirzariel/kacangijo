# Norman

Website minuman kacang ijo Norman, tayang di https://kacangijo.vercel.app. Setiap push ke `main` langsung tayang lewat Vercel.

## Ganti harga, WhatsApp, ShopeeFood, atau jam buka

Ubah `isi.js` saja. Di GitHub: buka berkasnya, klik ikon pensil, isi, lalu Commit changes. Tidak perlu build.

- Harga yang kosong tampil sebagai "Harga menyusul".
- Tanda "belum buka" di ShopeeFood hilang sendiri setelah tautannya diisi.

## Resep khusus owner

Resep ada di `/cara-membuat/` (tautan "Khusus owner" di footer) dan terkunci password. Yang diunggah hanya `assets/resep-terkunci.json`. Naskah aslinya, `sumber/rahasia/resep.html`, sengaja tidak masuk GitHub. Setelah mengubah naskah atau password:

```sh
cd sumber
SANDI=... npm run kunci
```

## Ganti teks, tampilan, atau 3D

Sumbernya di `sumber/`. Berkas HTML, `skrip/`, `gaya/`, dan `sitemap.xml` di folder utama dibuat otomatis, jadi jangan diubah langsung. Butuh Node 22 atau lebih baru.

```sh
cd sumber
npm install
npm run dev      # build, lalu buka http://localhost:5173
npm run build    # perbarui folder utama
npm run lint
npm test         # hitungan harga, takaran, tautan, dan hasil build
npm run test:browser   # tes di Chromium, sekali saja: npx playwright install chromium
```

Setelah mengubah `sumber/`, jalankan `npm run build` lalu commit hasilnya juga.

| Folder di `sumber/` | Isinya |
| --- | --- |
| `halaman/` | Isi tiap halaman. `varian.html` dipakai bersama oleh Teguk, Seruput, dan Kunyah |
| `data/varian.json` | Teks, komposisi, dan warna tiap varian |
| `bagian/` | Kepala, menu, dan footer semua halaman |
| `gambar/` | Gambar SVG untuk resep yang dikunci |
| `gaya/` | CSS |
| `skrip/situs.js` | Menu, kontak, harga, pesanan |
| `skrip/pesanan.js`, `skrip/takaran.js` | Hitungan tanpa halaman, ada tesnya |
| `skrip/3d/` | Bentuk botol, isi botol, dan gambar stiker |
| `skrip/beranda/` | `index.js` mesin gambar, `alat.js` benda bersama, `adegan/` satu berkas per bagian |
| `skrip/produk.js` | Botol 3D di halaman produk |
| `bangun.mjs` | Pembuat website |
| `tes/` | Tes otomatis |

## Folder lain

- `assets/`: foto botol, huruf, ikon.
- `banding/` dan `rencana-bubur/`: website lama, tidak ikut dibangun.
- `vercel.json`: alamat lama `/alus` dan `/utuh` dialihkan ke `/teguk/` dan `/seruput/`.
