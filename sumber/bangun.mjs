/* Membuat website dari folder sumber/ ke folder utama.
   node bangun.mjs          sekali jalan
   node bangun.mjs --cek    gagal kalau hasil di folder utama belum diperbarui */
import { build } from 'esbuild'
import { mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises'
import { dirname, join, relative } from 'node:path'
import { fileURLToPath } from 'node:url'

const SUMBER = dirname(fileURLToPath(import.meta.url)),
  AKAR = dirname(SUMBER)
const SITUS = 'https://kacangijo.vercel.app'
const TANPA_INDEKS = '<meta name="robots" content="noindex">'
const HASIL = ['skrip', 'gaya'] // folder yang isinya selalu dibuat ulang

const baca = f => readFile(join(SUMBER, f), 'utf8')

/** Mengganti {{nama}}. Nama yang tidak dikenal membuat build gagal, jadi salah ketik langsung ketahuan. */
function isi(teks, data, asal) {
  return teks.replace(/\{\{([\w-]+)\}\}/g, (_, k) => {
    if (!(k in data)) throw new Error(`{{${k}}} tidak dikenal di ${asal}`)
    return data[k]
  })
}

/** Halaman diawali <!-- JSON -->: judul, ringkas, alamat, dan berkas tambahan yang dipakai. */
async function bacaHalaman(nama) {
  const teks = await baca(`halaman/${nama}.html`),
    [semua, json] = teks.match(/^<!--\n([\s\S]*?)\n-->\n/)
  return { ...JSON.parse(json), isi: teks.slice(semua.length).trim() }
}

async function daftarHalaman() {
  const halaman = await Promise.all(['index', '404', 'cara-membuat', 'tanya-jawab'].map(bacaHalaman))
  const pola = await bacaHalaman('varian')
  for (const v of JSON.parse(await baca('data/varian.json'))) {
    const bahan = v.komposisi.replace(/, (?=[^,]*$)/, ', dan ')
    const judul = `${v.nama}, ${v.cara} | Norman`
    halaman.push({
      ...pola,
      alamat: `/${v.id}/`,
      judul,
      ogjudul: judul,
      ringkas: `${v.nama}, minuman kacang hijau dari Norman yang ${v.cara}. Isi 220 ml. Komposisi, harga, dan cara simpan.`,
      isi: isi(pola.isi, { ...v, bahan }, 'halaman/varian.html'),
    })
  }
  return halaman
}

async function buatHalaman() {
  const [rangka, atas, kaki] = await Promise.all(['rangka', 'atas', 'kaki'].map(f => baca(`bagian/${f}.html`)))
  const gambar = {}
  for (const f of await readdir(join(SUMBER, 'gambar'))) gambar[f.replace('.svg', '')] = (await baca(`gambar/${f}`)).trim()

  return (await daftarHalaman()).map(h => {
    const beranda = h.alamat === '/' ? '' : '/'
    const html = isi(
      rangka,
      {
        ...h,
        situs: SITUS,
        'mesin-cari': h.sembunyi ? TANPA_INDEKS : `<link rel="canonical" href="${SITUS}${h.alamat}">`,
        gaya: ['situs', ...(h.gaya || [])].map(g => `<link rel="stylesheet" href="/gaya/${g}.css">`).join('\n'),
        skrip: ['situs', ...(h.skrip || [])].map(s => `<script type="module" src="/skrip/${s}.js"></script>`).join('\n'),
        atas: isi(atas, { beranda }, 'bagian/atas.html').trim(),
        kaki: isi(
          kaki,
          { beranda, jeda: h.jeda ? '<button type="button" data-jeda hidden>Jeda animasi</button>\n      ' : '' },
          'bagian/kaki.html',
        ).trim(),
        isi: h.isi.replace(/\{\{gambar:(\w+)\}\}/g, (_, n) => gambar[n]),
      },
      'bagian/rangka.html',
    )
    return {
      jalur: h.alamat.endsWith('.html') ? h.alamat.slice(1) : `${h.alamat.slice(1)}index.html`,
      isi: Buffer.from(html),
      alamat: h.alamat,
      sembunyi: h.sembunyi,
    }
  })
}

const petaSitus = halaman => `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${halaman
  .filter(h => !h.sembunyi)
  .map(h => `<url><loc>${SITUS}${h.alamat}</loc></url>`)
  .join('\n')}
</urlset>
`

async function buatSkripDanGaya() {
  const { outputFiles } = await build({
    absWorkingDir: SUMBER,
    outdir: AKAR,
    write: false,
    bundle: true,
    minify: true,
    format: 'esm',
    splitting: true,
    target: 'es2022',
    entryPoints: {
      'skrip/situs': 'skrip/situs.js',
      'skrip/beranda': 'skrip/beranda/index.js',
      'skrip/produk': 'skrip/produk.js',
      'skrip/resep': 'skrip/resep.js',
      'gaya/situs': 'gaya/situs.css',
      'gaya/beranda': 'gaya/beranda.css',
      'gaya/resep': 'gaya/resep.css',
    },
    chunkNames: 'skrip/bersama-[hash]',
    assetNames: 'skrip/stiker/[name]-[hash]',
    publicPath: '/',
    loader: { '.webp': 'file' },
    external: ['/assets/*'],
    logLevel: 'warning',
    legalComments: 'none',
  })
  return outputFiles.map(f => ({ jalur: relative(AKAR, f.path), isi: Buffer.from(f.contents) }))
}

export async function rakit() {
  const halaman = await buatHalaman()
  return [...halaman, { jalur: 'sitemap.xml', isi: Buffer.from(petaSitus(halaman)) }, ...(await buatSkripDanGaya())]
}

const berkas = await rakit()
if (process.argv.includes('--cek')) {
  const beda = []
  for (const { jalur, isi } of berkas) if (!(await readFile(join(AKAR, jalur)).catch(() => null))?.equals(isi)) beda.push(jalur)
  if (beda.length) {
    console.error('Belum diperbarui, jalankan npm run build:\n' + beda.join('\n'))
    process.exit(1)
  }
  console.log(`${berkas.length} berkas sudah sesuai dengan sumbernya`)
} else {
  for (const f of HASIL) await rm(join(AKAR, f), { recursive: true, force: true })
  for (const { jalur, isi } of berkas) {
    await mkdir(dirname(join(AKAR, jalur)), { recursive: true })
    await writeFile(join(AKAR, jalur), isi)
  }
  console.log(`${berkas.length} berkas dibuat`)
}
