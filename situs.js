/* Dipakai semua halaman: menu HP, kontak di footer, harga, dan hitungan pesanan. Isinya diatur di isi.js. */
{
const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)]
document.documentElement.classList.add('js')

const tm = $('.buka-menu'), menu = $('#menu')
if (tm) {
  const bukaMenu = b => { menu.classList.toggle('buka', b); tm.setAttribute('aria-expanded', b); tm.textContent = b ? 'Tutup' : 'Menu' }
  tm.hidden = false
  tm.addEventListener('click', () => bukaMenu(!menu.classList.contains('buka')))
  menu.addEventListener('click', e => { if (e.target.closest('a')) bukaMenu(false) })
  addEventListener('keydown', e => { if (e.key === 'Escape' && menu.classList.contains('buka')) { bukaMenu(false); tm.focus() } })
  for (const a of $$('a', menu)) if (a.pathname === location.pathname && !a.hash) a.setAttribute('aria-current', 'page')
}

const { harga: h, whatsapp, shopeefood, jam } = window.NORMAN || {}
const angka = v => Number(String(v ?? '').replace(/\D/g, '')) || 0   // '12.000' dan 12000 sama saja
const harga = (j, varian = 'teguk') => { const v = h?.[varian]; return angka(v && typeof v === 'object' ? v[j] : v) }
const rupiah = n => n ? 'Rp' + Math.round(n).toLocaleString('id-ID') : 'Harga menyusul'
let wa = String(whatsapp ?? '').replace(/\D/g, '').replace(/^(62)?0?/, '62')
if (wa.length < 10) wa = ''
const shopee = /^https:\/\//.test(shopeefood) ? shopeefood : ''

/* Kontak hanya tampil kalau sudah diisi */
if (shopee) for (const e of $$('[data-segera]')) e.remove()
const kontak = $('[data-kontak]')
for (const [url, teks] of [[wa && 'https://wa.me/' + wa, 'WhatsApp'], [shopee, 'ShopeeFood']]) if (url) {
  const li = document.createElement('li'), a = document.createElement('a')
  a.href = url; a.target = '_blank'; a.rel = 'noopener'; a.textContent = teks; li.append(a); kontak.append(li)
}
if (jam) { const p = $('[data-jam]'); p.textContent = 'Buka ' + jam; p.hidden = false }

for (const e of $$('[data-harga]')) e.textContent = rupiah(harga(e.dataset.harga, e.dataset.varian))
const murah = Math.min(...['langsung', 'shopeefood'].map(j => harga(j)).filter(Boolean))
for (const e of $$('[data-mulai]')) e.textContent = Number.isFinite(murah) ? 'Mulai ' + rupiah(murah) : 'Menyusul'

/* Nomor di bawah tombol pesan ikut isi.js. Pesannya langsung terisi. */
const SAPA = 'Halo, aku mau pesan minuman kacang ijo dong'
const nomor = $('[data-nomor] a')
if (nomor && wa) { nomor.href = `https://wa.me/${wa}?text=${encodeURIComponent(SAPA)}`; nomor.textContent = ('0' + wa.slice(2)).replace(/(\d{4})(\d{4})(\d+)/, '$1-$2-$3') }

const nota = $('.nota')
if (nota) {
  let jalur = 'langsung', n = 1
  const aksi = $('[data-aksi]'), kurang = $('[data-d="-1"]')
  const isi = () => {
    const satu = harga(jalur), buka = jalur === 'langsung' ? wa : shopee
    $('[data-satuan]').textContent = satu ? rupiah(satu) + ' per botol' : 'Harga menyusul'
    $('output', nota).textContent = n; kurang.disabled = n < 2
    dispatchEvent(new CustomEvent('pesanan', { detail: n }))
    $('.total').hidden = !satu; $('.total b').textContent = rupiah(satu * n)
    $('[data-status]').textContent = buka
      ? [satu && 'Total belum termasuk ongkir.', jam && `Buka ${jam}.`].filter(Boolean).join(' ')
      : (jalur === 'langsung' ? 'Pemesanan langsung' : 'Toko ShopeeFood') + ' belum dibuka. Harganya sudah bisa kamu lihat di sini.'
    aksi.hidden = !buka; aksi.target = '_blank'; aksi.rel = 'noopener'
    $('[data-nomor]').hidden = jalur !== 'langsung' || !wa
    aksi.textContent = jalur === 'langsung' ? 'Pesan via WhatsApp' : 'Buka di ShopeeFood'
    if (buka) aksi.href = jalur === 'langsung'
      ? `https://wa.me/${wa}?text=${encodeURIComponent(`${SAPA}\n\nNorman Teguk: ${n} botol${satu ? `\nTotal ${rupiah(satu * n)}` : ''}\n\nNama:\nAlamat:`)}` : shopee
  }
  $$('[data-jalur]').forEach(b => b.addEventListener('click', () => { jalur = b.dataset.jalur; $$('[data-jalur]').forEach(x => x.setAttribute('aria-pressed', x === b)); isi() }))
  $$('[data-d]').forEach(b => b.addEventListener('click', () => { n = Math.max(1, Math.min(99, n + Number(b.dataset.d))); isi() }))
  $('.nota .jalur').hidden = $('[data-atur]').hidden = false
  isi()
}

/* Tautan ke satu pertanyaan langsung membukanya */
const bukaTanya = () => { const d = location.hash && document.getElementById(location.hash.slice(1)); if (d?.tagName === 'DETAILS') d.open = true }
addEventListener('hashchange', bukaTanya); bukaTanya()
}
