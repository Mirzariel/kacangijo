/* Tes di Chromium sungguhan: npm run test:browser. Setel CHROMIUM kalau browsernya ada di tempat lain. */
import assert from 'node:assert/strict'
import { chromium } from 'playwright'
import { jalankan } from '../server.mjs'
import { pasangKunci } from '../skrip/kunci.js'

const PORT = 5199, URL_ = `http://localhost:${PORT}/`
const executablePath = process.env.CHROMIUM || undefined
const server = await jalankan(PORT)
const biasa = await chromium.launch({ executablePath, args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] })
const tanpa3D = await chromium.launch({ executablePath, args: ['--disable-gpu', '--disable-3d-apis'] })
let gagal = 0

async function tes(nama, jalankanTes, pilihan = {}, browser = biasa) {
  const konteks = await browser.newContext({ viewport: { width: 1000, height: 700 }, ...pilihan }), p = await konteks.newPage(), galat = []
  p.on('pageerror', e => galat.push(e.message))
  p.on('response', r => r.status() >= 400 && !r.url().includes('tidak-ada') && galat.push(`${r.status()} ${r.url()}`))
  try {
    await jalankanTes(p)
    assert.deepEqual(galat, [])
    console.log('✓', nama)
  } catch (e) {
    gagal++
    console.error('✗', nama, '\n ', e.message)
  } finally { await konteks.close() }
}

/** Sidik jari isi kanvas, untuk tahu gambarnya bergerak atau diam. */
const sidik = (p, pilih) => p.$eval(pilih, c => {
  const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data
  let h = 0
  for (let i = 0; i < d.length; i += 404) h = (h * 31 + d[i] + d[i + 1]) | 0
  return h
})

await tes('halaman digulir biasa, tidak melompat', async p => {
  await p.goto(URL_)
  await p.mouse.move(300, 300)
  for (let i = 1; i <= 3; i++) {
    await p.mouse.wheel(0, 130)
    await p.waitForTimeout(600)
    assert.equal(await p.evaluate(() => scrollY), i * 130)
  }
})

await tes('adegan 3D bergerak, dan berhenti saat dijeda', async p => {
  await p.goto(URL_ + '#untung')
  await p.waitForTimeout(3000)
  const a = await sidik(p, '#untung > canvas')
  await p.waitForTimeout(1500)
  assert.notEqual(await sidik(p, '#untung > canvas'), a)
  await p.$eval('[data-jeda]', b => b.click())
  await p.waitForTimeout(500)
  const b = await sidik(p, '#untung > canvas')
  await p.waitForTimeout(1200)
  assert.equal(await sidik(p, '#untung > canvas'), b)
})

await tes('pesan beberapa varian sekaligus', async p => {
  await p.goto(URL_ + '?varian=seruput#pesan')
  await p.waitForSelector('[data-pilih=kunyah] .jumlah:not([hidden])')
  await p.click('[data-pilih=seruput] [data-ubah="1"]')
  await p.click('[data-pilih=kunyah] [data-ubah="1"]')
  assert.equal(await p.textContent('.total b'), 'Rp36.000')
  const pesan = new URL(await p.getAttribute('[data-aksi]', 'href')).searchParams.get('text')
  assert.match(pesan, /Seruput: 2 botol\nKunyah: 1 botol\nTotal Rp36\.000/)
  assert.doesNotMatch(pesan, /Teguk/)
  for (const v of ['seruput', 'seruput', 'kunyah']) await p.click(`[data-pilih=${v}] [data-ubah="-1"]`)
  assert.ok(await p.isHidden('[data-aksi]'), 'tombol pesan harus hilang kalau belum pilih botol')
  await p.click('[data-jalur=shopeefood]')
  assert.match(await p.textContent('[data-status]'), /belum dibuka/)
})

await tes('air tebu: tanpa harga bertanya di WhatsApp', async p => {
  await p.route('**/isi.js', r => r.fulfill({ contentType: 'text/javascript', body: "window.NORMAN = { harga: { teguk: 12000 }, whatsapp: '081220743606' }" }))
  await p.goto(URL_)
  await p.waitForSelector('.jumlah:not([hidden])')
  assert.match(new URL(await p.getAttribute('[data-tebu]', 'href')).searchParams.get('text'), /tanya air tebu/i)
  assert.ok(await p.isHidden('[data-pilih=tebuMurni]'))
})

await tes('air tebu: dipesan bareng kacang ijo, yang tanpa harga tidak muncul', async p => {
  const isi = "window.NORMAN = { harga: { teguk: 12000, tebuMurni: { langsung: 9000 } }, whatsapp: '081220743606' }"
  await p.route('**/isi.js', r => r.fulfill({ contentType: 'text/javascript', body: isi }))
  await p.goto(URL_)
  await p.click('[data-pilih=tebuMurni] [data-ubah="1"]')
  assert.equal(await p.textContent('.total b'), 'Rp21.000')
  assert.equal(await p.getAttribute('[data-tebu]', 'href'), '#pesan')
  assert.ok(await p.isHidden('[data-pilih=tebuLemon]'))
  await p.waitForTimeout(800)
})

await tes('menu HP terbuka dan tertutup', async p => {
  await p.goto(URL_ + 'teguk/')
  await p.click('.buka-menu')
  assert.ok(await p.isVisible('#menu'))
  await p.keyboard.press('Escape')
  assert.ok(await p.isHidden('#menu'))
}, { viewport: { width: 390, height: 844 } })

await tes('resep: terkunci, terbuka dengan password, takaran dan timer jalan', async p => {
  /* Resep contoh dengan password contoh, jadi tes ini tidak perlu tahu yang asli */
  const contoh = `<div class="porsi" hidden><button data-porsi="-5">-</button><output></output><button data-porsi="5">+</button></div>
    <p class="banyak" hidden></p><section class="masak"><ol><li><span data-x>10 g</span> <button class="timer" data-menit="10">Timer</button></li></ol></section>`
  const terkunci = await pasangKunci(contoh, 'contoh', 1000)
  await p.route('**/resep-terkunci.json', r => r.fulfill({ json: terkunci }))
  await p.goto(URL_ + 'cara-membuat/')
  await p.fill('#sandi', 'salah')
  await p.click('[data-pintu] button')
  await p.getByText('Passwordnya salah').waitFor()
  await p.fill('#sandi', 'contoh')
  await p.click('[data-pintu] button')
  await p.click('[data-porsi="5"]')
  assert.equal(await p.textContent('[data-x]'), '20 g')
  await p.click('.timer')
  assert.match(await p.textContent('.timer'), /^\d\d:\d\d/)
})

await tes('tautan ke satu pertanyaan langsung membukanya', async p => {
  await p.goto(URL_ + 'tanya-jawab/#tahan')
  await p.waitForSelector('#tahan[open]')
})

await tes('isi.js salah ketik: harga dan tombol pesan tetap ada', async p => {
  await p.route('**/isi.js', r => r.fulfill({ contentType: 'text/javascript', body: '/* kosong */' }))
  await p.goto(URL_)
  await p.waitForTimeout(500)
  assert.equal(await p.textContent('.kabar span'), 'Rp12.000')
  assert.match(await p.getAttribute('[data-aksi]', 'href'), /wa\.me\/62/)
})

await tes('gerak dikurangi: gambar diam tetap muncul', async p => {
  await p.goto(URL_)
  await p.waitForTimeout(5000)
  assert.ok(await p.isHidden('[data-jeda]'))
  const a = await sidik(p, '#beranda > canvas')
  await p.waitForTimeout(800)
  assert.equal(await sidik(p, '#beranda > canvas'), a)
}, { reducedMotion: 'reduce', viewport: { width: 390, height: 844 } })

await tes('tanpa WebGL: foto botol yang tampil', async p => {
  await p.goto(URL_)
  await p.waitForSelector('html.datar')
  assert.match(await p.$eval('#v-kunyah .set', e => getComputedStyle(e).backgroundImage), /botol-kunyah/)
}, {}, tanpa3D)

await tes('tanpa JavaScript: isi dan tombol WhatsApp tetap ada', async p => {
  await p.goto(URL_)
  assert.ok(await p.isVisible('[data-aksi]'))
  assert.ok(await p.isVisible('#menu'))
}, { javaScriptEnabled: false, viewport: { width: 390, height: 844 } })

for (const lebar of [360, 820, 1366]) {
  await tes(`tidak ada yang meluber di lebar ${lebar}`, async p => {
    for (const h of ['', 'teguk/', 'kunyah/', 'cara-membuat/', 'tanya-jawab/', 'tidak-ada/']) {
      await p.goto(URL_ + h + '?uji')
      assert.ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), h || 'beranda')
    }
  }, { viewport: { width: lebar, height: 800 } })
}

await Promise.all([biasa.close(), tanpa3D.close()])
server.close()
process.exit(gagal ? 1 : 0)
