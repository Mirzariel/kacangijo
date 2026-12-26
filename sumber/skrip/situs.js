/* Dipakai semua halaman: menu HP, kontak, harga, pesanan, dan tautan ke satu pertanyaan. Isinya diatur di isi.js. */
import { $, $$ } from './dom.js'
import {
  MAKS,
  SAPAAN,
  SEMUA,
  TANYA_TEBU,
  TEBU,
  VARIAN,
  alamatAman,
  hargaSatuan,
  nomorWa,
  pesanWa,
  rupiah,
  tautanWa,
  totalHarga,
  tulisNomor,
} from './pesanan.js'

document.documentElement.classList.add('js')
pasangMenu()
pasangTanya()

/* Kalau isi.js salah ketik, halaman tetap memakai harga dan nomor yang tertulis di HTML */
const isi = window.NORMAN
if (isi) {
  const kontak = { wa: nomorWa(isi.whatsapp), shopee: alamatAman(isi.shopeefood), jam: String(isi.jam ?? '').trim() }
  tulisHarga(isi.harga)
  tulisKontak(kontak)
  if ($('.nota')) {
    pasangTebu(isi.harga, kontak.wa)
    pasangPesanan(isi.harga, kontak)
  }
} else console.warn('isi.js tidak terbaca. Periksa tanda kutip dan komanya.')

function pasangMenu() {
  const tombol = $('.buka-menu'),
    menu = $('#menu')
  const buka = ya => {
    menu.classList.toggle('buka', ya)
    tombol.setAttribute('aria-expanded', ya)
    tombol.textContent = ya ? 'Tutup' : 'Menu'
  }
  const terbuka = () => menu.classList.contains('buka')
  tombol.hidden = false
  tombol.addEventListener('click', () => buka(!terbuka()))
  menu.addEventListener('click', e => {
    if (e.target.closest('a')) buka(false)
  })
  addEventListener('keydown', e => {
    if (e.key === 'Escape' && terbuka()) {
      buka(false)
      tombol.focus()
    }
  })
  addEventListener('pointerdown', e => {
    if (terbuka() && !e.target.closest('.atas')) buka(false)
  })
  for (const a of $$('a', menu)) if (a.pathname === location.pathname && !a.hash) a.setAttribute('aria-current', 'page')
}

function pasangTanya() {
  const buka = () => {
    const d = location.hash && document.getElementById(location.hash.slice(1))
    if (d?.tagName === 'DETAILS') d.open = true
  }
  addEventListener('hashchange', buka)
  buka()
}

function tulisHarga(harga) {
  for (const e of $$('[data-harga]')) e.textContent = rupiah(hargaSatuan(harga, e.dataset.varian || VARIAN[0], e.dataset.harga))
}

function tulisKontak({ wa, shopee, jam }) {
  const daftar = $('[data-kontak]')
  for (const [url, teks] of [
    [wa && tautanWa(wa), 'WhatsApp'],
    [shopee, 'ShopeeFood'],
  ])
    if (url) {
      const li = document.createElement('li'),
        a = document.createElement('a')
      Object.assign(a, { href: url, target: '_blank', rel: 'noopener', textContent: teks })
      li.append(a)
      daftar.append(li)
    }
  if (shopee) for (const e of $$('[data-belum-buka]')) e.remove()
  if (jam) {
    const p = $('[data-jam]')
    p.textContent = 'Buka ' + jam
    p.hidden = false
  }
}

/* Air tebu yang harganya dikosongkan tidak masuk nota. Kalau dua-duanya kosong, tombolnya jadi bertanya di WhatsApp. */
function pasangTebu(harga, wa) {
  const aksi = $('[data-tebu]'),
    dijual = TEBU.filter(v => hargaSatuan(harga, v, 'langsung'))
  for (const v of TEBU) $(`[data-pilih="${v}"]`).hidden = !dijual.includes(v)
  if (dijual.length) return
  if (wa) Object.assign(aksi, { href: tautanWa(wa, TANYA_TEBU), target: '_blank', rel: 'noopener', textContent: 'Tanya harga di WhatsApp' })
  else aksi.hidden = true
}

function pasangPesanan(harga, { wa, shopee, jam }) {
  const nota = $('.nota'),
    aksi = $('[data-aksi]'),
    nomor = $('[data-nomor]')
  const mau = new URLSearchParams(location.search).get('varian')
  const jumlah = Object.fromEntries(SEMUA.map(v => [v, 0]))
  jumlah[SEMUA.includes(mau) ? mau : VARIAN[0]] = 1
  let jalur = 'langsung'

  if (wa) {
    const a = $('a', nomor)
    a.href = tautanWa(wa, SAPAAN)
    a.textContent = tulisNomor(wa)
  }

  function tulis() {
    const langsung = jalur === 'langsung',
      buka = langsung ? wa : shopee
    const botol = SEMUA.reduce((n, v) => n + jumlah[v], 0),
      total = totalHarga(harga, jumlah, jalur)
    for (const baris of $$('[data-pilih]', nota)) {
      const v = baris.dataset.pilih,
        satu = hargaSatuan(harga, v, jalur)
      $('[data-satuan]', baris).textContent = satu ? rupiah(satu) + ' per botol' : 'Harga menyusul'
      $('output', baris).textContent = jumlah[v]
      $('[data-ubah="-1"]', baris).disabled = !jumlah[v]
      $('[data-ubah="1"]', baris).disabled = jumlah[v] >= MAKS
    }
    $('.total', nota).hidden = !total
    $('.total b', nota).textContent = rupiah(total)
    $('[data-status]').textContent = !buka
      ? `${langsung ? 'Pemesanan langsung' : 'Toko ShopeeFood'} belum dibuka. Harganya sudah bisa kamu lihat di sini.`
      : !botol
        ? 'Pilih dulu mau berapa botol.'
        : [langsung && total && 'Total belum termasuk ongkir.', jam && `Buka ${jam}.`].filter(Boolean).join(' ')
    aksi.hidden = !buka || !botol
    nomor.hidden = !langsung || !wa
    aksi.textContent = langsung ? 'Pesan via WhatsApp' : 'Buka di ShopeeFood'
    if (buka) aksi.href = langsung ? tautanWa(wa, pesanWa(jumlah, total)) : shopee
    nota.dataset.pesanan = JSON.stringify(jumlah) // dibaca adegan 3D yang baru dimuat belakangan
    dispatchEvent(new CustomEvent('pesanan', { detail: { ...jumlah } }))
  }

  for (const b of $$('[data-jalur]', nota))
    b.addEventListener('click', () => {
      jalur = b.dataset.jalur
      for (const x of $$('[data-jalur]', nota)) x.setAttribute('aria-pressed', x === b)
      tulis()
    })
  for (const b of $$('[data-ubah]', nota))
    b.addEventListener('click', () => {
      const v = b.closest('[data-pilih]').dataset.pilih
      jumlah[v] = Math.max(0, Math.min(MAKS, jumlah[v] + Number(b.dataset.ubah)))
      tulis()
    })
  $('.jalur', nota).hidden = false
  for (const e of $$('.jumlah', nota)) e.hidden = false
  tulis()
}
