const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)]
const tenang = matchMedia('(prefers-reduced-motion:reduce)')
document.documentElement.classList.add('js')

/* Mata mengikuti kursor atau sentuhan terakhir */
const mata = $$('.mata').map(e => ({ e, bola: $('.bola', e), x: 0, y: 0, tx: 0, ty: 0 }))
let jalan = 0
function lihat(x, y) {
  for (const m of mata) {
    const k = m.e.getBoundingClientRect()
    if (k.bottom < -200 || k.top > innerHeight + 200) continue
    const dx = x - (k.left + k.width / 2), dy = y - (k.top + k.height / 2), j = Math.hypot(dx, dy) || 1, t = Math.min(1, j / 260)
    m.tx = dx / j * t * 92; m.ty = dy / j * t * (m.e.classList.contains('mataA') ? 40 : 84)
  }
  jalan ||= requestAnimationFrame(gerak)
}
function gerak() {
  let lagi = false
  for (const m of mata) {
    const s = tenang.matches ? 1 : .2
    m.x += (m.tx - m.x) * s; m.y += (m.ty - m.y) * s
    if (Math.abs(m.tx - m.x) + Math.abs(m.ty - m.y) > .4) lagi = true
    m.bola.setAttribute('transform', `translate(${m.x.toFixed(1)} ${m.y.toFixed(1)})`)
  }
  jalan = lagi ? requestAnimationFrame(gerak) : 0
}
addEventListener('pointermove', e => lihat(e.clientX, e.clientY), { passive: true })
addEventListener('pointerdown', e => lihat(e.clientX, e.clientY), { passive: true })

/* Kedip sesekali, dan kaget kalau mukanya diketuk */
const panggung = $('.panggung'), muka = $('.muka')
let tampak = true
new IntersectionObserver(([e]) => tampak = e.isIntersecting).observe(panggung)
setInterval(() => {
  if (!tampak || document.hidden || tenang.matches || muka.classList.contains('kaget')) return
  muka.classList.add('merem'); setTimeout(() => muka.classList.remove('merem'), 190)
}, 4200)
let kaget
panggung.addEventListener('click', () => {
  muka.classList.remove('merem'); muka.classList.add('kaget')
  clearTimeout(kaget); kaget = setTimeout(() => muka.classList.remove('kaget'), 900)
})

/* Coretan digambar sekali saat terlihat */
new IntersectionObserver(([e], o) => { if (e.isIntersecting) { e.target.classList.add('tampak'); o.disconnect() } }, { threshold: .35 }).observe($('.biasa'))

/* Kocok: lewat tombol, atau geser botolnya */
const botol = $('.botol'), tombol = $('#tombol-kocok'), kabar = $('.kabar')
let campur = 0, tarik = null
tombol.hidden = false
function aduk(n) {
  const rata = campur >= 1
  campur = Math.min(1, campur + n); botol.style.setProperty('--c', campur)
  if (campur >= 1 && !rata) { kabar.textContent = 'Sudah rata. Tinggal diminum.'; tombol.textContent = 'Ulangi' }
  else if (campur < 1) kabar.textContent = campur > .5 ? 'Dikit lagi.' : ''
}
tombol.addEventListener('click', () => {
  if (campur >= 1) { campur = 0; botol.style.setProperty('--c', 0); kabar.textContent = ''; tombol.textContent = 'Kocok botolnya'; return }
  botol.classList.remove('guncang'); void botol.offsetWidth; botol.classList.add('guncang')
  aduk(.34)
})
botol.addEventListener('pointerdown', e => { tarik = { x: e.clientX, awal: e.clientX }; botol.classList.remove('guncang'); botol.setPointerCapture(e.pointerId) })
botol.addEventListener('pointermove', e => {
  if (!tarik) return
  if (campur < 1) aduk(Math.abs(e.clientX - tarik.x) / 900)
  tarik.x = e.clientX
  if (!tenang.matches) botol.style.setProperty('--miring', Math.max(-24, Math.min(24, (e.clientX - tarik.awal) / 5)))
})
for (const n of ['pointerup', 'pointercancel']) botol.addEventListener(n, () => { tarik = null; botol.style.setProperty('--miring', 0) })

/* Harga dan pesanan, isinya dari isi.js */
const { harga: h, whatsapp, shopeefood, jam } = window.NORMAN || {}
const angka = v => Number(String(v ?? '').replace(/\D/g, '')) || 0   // '12.000' dan 12000 sama saja
const harga = { alus: angka(h?.alus), utuh: angka(h?.utuh), ketan: angka(h?.ketan) }
const rupiah = n => 'Rp' + n.toLocaleString('id-ID')
let wa = String(whatsapp ?? '').replace(/\D/g, '').replace(/^(62)?0?/, '62')
if (wa.length < 10) wa = ''
const shopee = /^https:\/\//.test(shopeefood) ? shopeefood : ''
const jumlah = { alus: 0, utuh: 0, ketan: 0 }, nama = { alus: 'Norman Alus', utuh: 'Norman Utuh', ketan: 'Ketan hitam' }
const ringkas = $('.ringkas'), tautan = $('.tautan')
for (const li of $$('[data-menu]')) {
  const k = li.dataset.menu
  if (harga[k] > 0) $('.harga', li).textContent = rupiah(harga[k])
  if (!wa) continue
  const d = document.createElement('div'); d.className = 'jumlah'; d.setAttribute('role', 'group'); d.setAttribute('aria-label', 'Jumlah ' + nama[k])
  const o = document.createElement('output'); o.textContent = 0
  const tb = (t, l, n) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = t; b.setAttribute('aria-label', l + ' ' + nama[k]); b.addEventListener('click', () => { jumlah[k] = Math.max(0, Math.min(99, jumlah[k] + n)); o.textContent = jumlah[k]; hitung() }); return b }
  d.append(tb('−', 'Kurangi', -1), o, tb('+', 'Tambah', 1)); li.append(d)
}
const buat = (teks, href) => { const a = document.createElement('a'); a.textContent = teks; if (href) { a.href = href; a.target = '_blank'; a.rel = 'noopener' } tautan.append(a); return a }
let aWa
if (wa) {
  aWa = buat('Pesan lewat WhatsApp'); aWa.tabIndex = 0; aWa.setAttribute('role', 'link')
  const ingat = () => { if (!aWa.href) ringkas.textContent = 'Tambah jumlahnya dulu, baru bisa dikirim.' }
  aWa.addEventListener('click', ingat); aWa.addEventListener('keydown', e => { if (e.key === 'Enter') ingat() })
}
if (shopee) buat('Buka di ShopeeFood', shopee)
if (wa || shopee) $('.ke-pesan').textContent = 'Pesan'
function hitung() {
  const isi = Object.keys(jumlah).filter(k => jumlah[k]), buka = jam ? ` Buka ${jam}.` : ''
  if (!isi.length) {
    ringkas.textContent = 'Tentukan jumlahnya dulu.' + buka
    aWa.removeAttribute('href'); aWa.setAttribute('aria-disabled', 'true'); return
  }
  const lengkap = isi.every(k => harga[k] > 0), total = isi.reduce((t, k) => t + jumlah[k] * (harga[k] || 0), 0)
  ringkas.textContent = isi.map(k => `${jumlah[k]} ${nama[k]}`).join(', ') + '.' + (lengkap ? ` Totalnya ${rupiah(total)}, belum termasuk ongkir.` : '') + buka
  const pesan = 'Halo Norman, saya mau pesan:\n' + isi.map(k => `${jumlah[k]} x ${nama[k]}`).join('\n') + (lengkap ? `\nTotal ${rupiah(total)}` : '') + '\n\nNama:\nAlamat:'
  aWa.href = `https://wa.me/${wa}?text=${encodeURIComponent(pesan)}`; aWa.removeAttribute('aria-disabled')
}
if (wa) hitung()
else if (shopee) ringkas.textContent = 'Pesannya lewat ShopeeFood.' + (jam ? ` Buka ${jam}.` : '')
