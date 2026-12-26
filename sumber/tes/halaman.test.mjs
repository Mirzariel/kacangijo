/* Memeriksa hasil akhir di folder utama: tautan, jangkar, id, dan aturan penulisan merek. */
import assert from 'node:assert/strict'
import { existsSync, readFileSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { test } from 'node:test'

const AKAR = join(import.meta.dirname, '../..')
const HALAMAN = ['index.html', '404.html', ...['teguk', 'seruput', 'kunyah', 'cara-membuat', 'tanya-jawab'].map(d => `${d}/index.html`)]
const baca = f => readFileSync(join(AKAR, f), 'utf8')
const daftarId = f => [...baca(f).matchAll(/\sid="([^"]+)"/g)].map(m => m[1])

for (const f of HALAMAN) {
  test(`${f}: semua tautan dan jangkar ada tujuannya`, () => {
    for (const [, url] of baca(f).matchAll(/(?:href|src)="([^"]+)"/g)) {
      if (/^https?:/.test(url)) continue
      assert.match(url, /^[/#]/, `${url} harus diawali / supaya benar dari alamat mana pun`)
      const { pathname, hash } = new URL(url, `http://x/${f}`)
      let tujuan = pathname.slice(1)
      if (!tujuan || (existsSync(join(AKAR, tujuan)) && statSync(join(AKAR, tujuan)).isDirectory())) tujuan = join(tujuan, 'index.html')
      assert.ok(existsSync(join(AKAR, tujuan)), `${url} tidak ada`)
      if (hash) assert.ok(daftarId(tujuan).includes(hash.slice(1)), `${url} tidak punya jangkar`)
    }
  })

  test(`${f}: id tidak ganda dan nama varian tanpa nama merek`, () => {
    const id = daftarId(f)
    assert.equal(new Set(id).size, id.length)
    assert.doesNotMatch(baca(f), /Norman (Teguk|Seruput|Kunyah)|\{\{/)
  })
}

test('huruf dan gambar yang disebut di CSS ada', () => {
  for (const f of ['situs', 'beranda', 'resep']) {
    for (const [, url] of baca(`gaya/${f}.css`).matchAll(/url\(["']?(\/[^)"']+)/g)) assert.ok(existsSync(join(AKAR, url)), url)
  }
})

test('takaran resep tidak ikut terunggah', () => {
  for (const f of HALAMAN) assert.doesNotMatch(baca(f), /\d+ (g|sdt)\b|data-x/, f)
  for (const f of ['gaya/resep.css', 'skrip/resep.js']) assert.doesNotMatch(baca(f), /Kacang hijau<|Gula pasir</, f)
  assert.deepEqual(Object.keys(JSON.parse(baca('assets/resep-terkunci.json'))), ['putaran', 'garam', 'iv', 'isi'])
  assert.match(baca('.gitignore'), /sumber\/rahasia/)
})
