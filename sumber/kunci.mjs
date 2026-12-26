/* Mengunci rahasia/resep.html menjadi ../assets/resep-terkunci.json.
   SANDI=... npm run kunci
   Folder rahasia/ tidak ikut diunggah ke GitHub. */
import { readFile, writeFile } from 'node:fs/promises'
import { pasangKunci } from './skrip/kunci.js'

const { SANDI } = process.env
if (!SANDI) {
  console.error('Isi passwordnya dulu: SANDI=... npm run kunci')
  process.exit(1)
}
const dari = f => new URL(f, import.meta.url)
let isi = (await readFile(dari('rahasia/resep.html'), 'utf8')).trim()
for (const [tanda, nama] of isi.matchAll(/\{\{gambar:(\w+)\}\}/g))
  isi = isi.replace(tanda, (await readFile(dari(`gambar/${nama}.svg`), 'utf8')).trim())
await writeFile(dari('../assets/resep-terkunci.json'), JSON.stringify(await pasangKunci(isi, SANDI)))
console.log('Resep terkunci. Commit assets/resep-terkunci.json.')
