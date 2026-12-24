const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)]
const tenang = matchMedia('(prefers-reduced-motion:reduce)')
document.documentElement.classList.add('js')

/* Mata mengikuti kursor, hanya selama kursornya di atas muka */
const mata = $$('.mata').map(e => ({ e, bola: $('.bola', e), x: 0, y: 0, tx: 0, ty: 0 }))
let jalan = 0
function lihat(x, y) {
  for (const m of mata) {
    const k = m.e.getBoundingClientRect()
    if (k.bottom < -200 || k.top > innerHeight + 200) continue
    const dx = x - (k.left + k.width / 2), dy = y - (k.top + k.height / 2), j = Math.hypot(dx, dy) || 1, t = Math.min(1, j / 260)
    m.tx = dx / j * t * 60; m.ty = dy / j * t * (m.e.classList.contains('mataA') ? 28 : 54)
  }
  jalan ||= requestAnimationFrame(gerak)
}
function gerak() {
  let lagi = false
  for (const m of mata) {
    const s = tenang.matches ? 1 : .12
    m.x += (m.tx - m.x) * s; m.y += (m.ty - m.y) * s
    if (Math.abs(m.tx - m.x) + Math.abs(m.ty - m.y) > .4) lagi = true
    m.bola.setAttribute('transform', `translate(${m.x.toFixed(1)} ${m.y.toFixed(1)})`)
  }
  jalan = lagi ? requestAnimationFrame(gerak) : 0
}

/* Kedip sesekali, dan kaget kalau mukanya diketuk */
const panggung = $('.panggung'), muka = $('.muka')
for (const n of ['pointermove', 'pointerdown']) panggung.addEventListener(n, e => lihat(e.clientX, e.clientY), { passive: true })
let tampak = true
new IntersectionObserver(([e]) => tampak = e.isIntersecting).observe(panggung)
setInterval(() => {
  if (!tampak || document.hidden || tenang.matches || muka.classList.contains('kaget')) return
  muka.classList.add('merem'); setTimeout(() => muka.classList.remove('merem'), 190)
}, 7000)
let kaget
panggung.addEventListener('click', e => {
  muka.classList.remove('merem'); muka.classList.add('kaget')
  clearTimeout(kaget); kaget = setTimeout(() => muka.classList.remove('kaget'), 900)
  lempar(e.clientX); $('.ketuk').hidden = true
})
if (!tenang.matches) { muka.classList.add('merem'); setTimeout(() => muka.classList.remove('merem'), 650) }
$('.ketuk').hidden = false

/* Kacang lepas dari gigi, jatuh, lalu menumpuk di tepi bawah */
const jatuh = []
function lempar(x) {
  const k = panggung.getBoundingClientRect(), m = $('.mulut', muka).getBoundingClientRect()
  const b = document.createElement('i'); b.className = 'kacang'; panggung.append(b)
  jatuh.push(b); if (jatuh.length > 14) jatuh.shift().remove()
  const x0 = m.left - k.left + m.width * .75, y0 = m.top - k.top + m.height * .4, y1 = k.height - 30
  const arah = Math.sign(x - k.left - x0) || 1, x1 = Math.max(14, Math.min(k.width - 40, x0 + arah * (50 + Math.random() * 190)))
  const puncak = Math.max(6, y0 - 70 - Math.random() * 40), r = arah * (200 + Math.random() * 260)
  b.style.transform = `translate(${x1}px,${y1}px) rotate(${r}deg)`
  if (tenang.matches) return
  const f = []
  for (let i = 0; i <= 16; i++) {
    const t = i / 16, naik = .35
    const y = t < naik ? y0 + (puncak - y0) * (1 - (1 - t / naik) ** 2) : puncak + (y1 - puncak) * ((t - naik) / (1 - naik)) ** 2
    f.push({ transform: `translate(${x0 + (x1 - x0) * t}px,${y}px) rotate(${r * t}deg)` })
  }
  b.animate(f, { duration: 850 })
}

/* Botol naik dan cup mendarat sekali, saat bagiannya terlihat */
const io = new IntersectionObserver(l => l.forEach(e => { if (e.isIntersecting) { e.target.classList.add('muncul'); io.unobserve(e.target) } }), { threshold: .3 })
$$('.varian article,.ketan').forEach(e => io.observe(e))

/* Colek botolnya, ia menjawab */
const jawab = {
  alus: ['Hmm?', 'Pelan-pelan dong.', 'Udah disaring, tenang aja.', 'Merem lagi, ya.'],
  utuh: ['APA?!', 'Eh, ada kacang di gigi?', 'Kunyah dulu, baru telan.', 'Colek lagi dong!'],
}
for (const v of ['alus', 'utuh']) {
  const a = $('.varian .' + v), t = $('.colek', a); let n = 0
  t.addEventListener('click', () => {
    $('.balon', a).textContent = jawab[v][n++ % jawab[v].length]
    for (const e of [t, $('.balon', a)]) { e.classList.remove('goyang'); void e.offsetWidth; e.classList.add('goyang') }
  })
}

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
const harga = (k, j) => { const v = h?.[k]; return angka(v && typeof v === 'object' ? v[j] : v) }
const rupiah = n => 'Rp' + Math.round(n).toLocaleString('id-ID')
let wa = String(whatsapp ?? '').replace(/\D/g, '').replace(/^(62)?0?/, '62')
if (wa.length < 10) wa = ''
const shopee = /^https:\/\//.test(shopeefood) ? shopeefood : ''
const nama = { alus: 'Norman Alus', utuh: 'Norman Utuh', ketan: 'Ketan hitam' }, jumlah = { alus: 0, utuh: 0, ketan: 0 }
const ringkas = $('.ringkas'), tautan = $('.tautan'), baris = {}
let jalur = 'langsung', total = 0

/* Angka berjalan ke nilai baru */
function hitungNaik(el, dari, ke) {
  cancelAnimationFrame(el._r); el._n = ke
  if (tenang.matches || dari === ke) { el.textContent = rupiah(ke); return }
  const t0 = performance.now()
  const f = t => { const p = Math.min(1, (t - t0) / 380); el.textContent = rupiah(dari + (ke - dari) * (1 - (1 - p) ** 3)); if (p < 1) el._r = requestAnimationFrame(f) }
  el._r = requestAnimationFrame(f)
}
for (const li of $$('[data-menu]')) {
  const k = li.dataset.menu, d = document.createElement('div'), o = document.createElement('output')
  baris[k] = $('.harga', li)
  d.className = 'jumlah'; d.setAttribute('role', 'group'); d.setAttribute('aria-label', 'Jumlah ' + nama[k]); o.textContent = 0
  const tb = (t, l, n) => {
    const b = document.createElement('button'); b.type = 'button'; b.textContent = t; b.setAttribute('aria-label', l + ' ' + nama[k])
    b.addEventListener('click', () => {
      const lama = jumlah[k]; jumlah[k] = Math.max(0, Math.min(99, lama + n)); o.textContent = jumlah[k]
      if (jumlah[k] !== lama) { const g = $('img', li); g.classList.remove('goyang'); void g.offsetWidth; g.classList.add('goyang') }
      hitung()
    }); return b
  }
  d.append(tb('−', 'Kurangi', -1), o, tb('+', 'Tambah', 1)); li.append(d)
}
const angkaTotal = document.createElement('p'); angkaTotal.className = 'total'; angkaTotal.setAttribute('aria-hidden', 'true'); $('.kasir').prepend(angkaTotal)
const aksi = document.createElement('a'); aksi.target = '_blank'; aksi.rel = 'noopener'
const ingat = () => { if (!aksi.hasAttribute('href')) ringkas.textContent = 'Tambah jumlahnya dulu, baru bisa dikirim.' }
aksi.addEventListener('click', ingat); aksi.addEventListener('keydown', e => { if (e.key === 'Enter') ingat() })
if (wa || shopee) $('.ke-pesan').textContent = 'Pesan'

$('.jalur').hidden = false
for (const b of $$('.jalur button')) b.addEventListener('click', () => {
  jalur = b.dataset.jalur; $$('.jalur button').forEach(x => x.setAttribute('aria-pressed', x === b)); pasangHarga(); hitung()
})
function pasangHarga() {
  for (const k in baris) { const n = harga(k, jalur); if (n) hitungNaik(baris[k], baris[k]._n || n, n); else baris[k].textContent = 'Harga menyusul' }
}
function hitung() {
  const isi = Object.keys(jumlah).filter(k => jumlah[k]), tanpa = isi.filter(k => !harga(k, jalur)), baru = isi.reduce((t, k) => t + jumlah[k] * harga(k, jalur), 0)
  hitungNaik(angkaTotal, total, baru); total = baru; angkaTotal.hidden = !baru
  const kalimat = []
  if (isi.length) kalimat.push(isi.map(k => `${jumlah[k]} ${nama[k]}`).join(', ') + (baru ? `, ${rupiah(baru)}.` : '.'))
  if (tanpa.length && isi.length) kalimat.push(`Harga ${tanpa.map(k => nama[k].toLowerCase().replace('norman', 'Norman')).join(' dan ')} menyusul.`)
  const buka = jalur === 'langsung' ? wa : shopee
  if (!isi.length) kalimat.push(buka ? 'Tentukan jumlahnya dulu.' : 'Coba hitung dulu mau berapa.')
  else if (baru && buka) kalimat.push('Belum termasuk ongkir.')
  if (!buka) kalimat.push(jalur === 'langsung' ? 'Pesanan langsung belum dibuka.' : 'Toko ShopeeFood-nya belum dibuka.')
  else if (jam) kalimat.push(`Buka ${jam}.`)
  ringkas.textContent = kalimat.join(' ')
  if (!buka) { aksi.remove(); return }
  tautan.append(aksi); aksi.textContent = jalur === 'langsung' ? 'Pesan lewat WhatsApp' : 'Buka di ShopeeFood'
  if (jalur === 'shopeefood') aksi.href = shopee
  else if (isi.length) aksi.href = `https://wa.me/${wa}?text=${encodeURIComponent('Halo Norman, saya mau pesan:\n' + isi.map(k => `${jumlah[k]} x ${nama[k]}`).join('\n') + (baru && !tanpa.length ? `\nTotal ${rupiah(baru)}` : '') + '\n\nNama:\nAlamat:')}`
  else aksi.removeAttribute('href')
  if (aksi.hasAttribute('href')) { aksi.removeAttribute('aria-disabled'); aksi.removeAttribute('role'); aksi.removeAttribute('tabindex') }
  else { aksi.setAttribute('aria-disabled', 'true'); aksi.setAttribute('role', 'link'); aksi.tabIndex = 0 }
}
pasangHarga(); hitung()
