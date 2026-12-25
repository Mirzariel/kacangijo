/* Beranda: lima ruang berwarna, satu botol. Hasil bundel: ../ruang.js, dibuat dengan
   npx esbuild ruang.js --bundle --minify --format=iife --loader:.webp=dataurl --outfile=../ruang.js */
import {
  WebGLRenderer, Scene, PerspectiveCamera, Color, Group, Mesh, InstancedMesh, Object3D, Vector2, Vector3, Raycaster, NeutralToneMapping,
  HemisphereLight, MeshLambertMaterial, MeshStandardMaterial, MeshPhysicalMaterial, Shape, ExtrudeGeometry, CylinderGeometry, SphereGeometry, BoxGeometry, PlaneGeometry, LatheGeometry, TorusGeometry, ConeGeometry, DoubleSide, CanvasTexture, SRGBColorSpace,
} from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import { alatBotol, jepit, halus, campur } from './botol.js'

const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)]
const akar = document.documentElement, tenang = matchMedia('(prefers-reduced-motion: reduce)'), uji = new URLSearchParams(location.search).has('uji')
const cukup = matchMedia('(min-height: 540px)')
const pental = t => { t = jepit(t); return t === 0 || t === 1 ? t : 1 + 2.2 * (t - 1) ** 3 + 1.2 * (t - 1) ** 2 }

/* ---------- Pindah ruang ---------- */
const ruang = $$('.ruang'), id = ruang.map(r => r.id), tautan = $$('[data-ke]'), tirai = $('.tirai'), kabar = $('#kabar')
let kini = Math.max(0, id.indexOf(location.hash.slice(1))), pindah = false, antre = null, saatTukar = () => {}
const nama = ruang.map(r => r.dataset.nama)

function tampilkan(i) {
  kini = i
  const r = ruang[i], n = ruang[i + 1], satu = akar.classList.contains('satu')
  ruang.forEach((x, k) => { x.inert = satu && k !== i; x.classList.toggle('kini', k === i) })
  for (const k of ['dinding', 'lantai', 'teks']) akar.style.setProperty('--' + k, r.dataset[k])
  $('meta[name=theme-color]').content = r.dataset.dinding
  $$('.menu [data-ke], .tab [data-ke]').forEach(a => a.dataset.ke === r.id ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'))
  $('.hitung').textContent = `${i + 1} / ${ruang.length}`
  const lanjut = $('.lanjut'), balik = $('.balik')
  lanjut.hidden = !n; balik.disabled = !i
  if (n) { lanjut.dataset.ke = n.id; lanjut.textContent = 'Lanjut: ' + nama[i + 1]; lanjut.style.setProperty('--w', n.dataset.dinding); lanjut.style.setProperty('--t', n.dataset.teks) }
  if (i) balik.dataset.ke = id[i - 1]
  document.title = i ? `${nama[i]}, Norman` : 'Norman, minuman kacang ijo dalam botol'
  saatTukar(i)
}
async function ke(i, { sejarah = true, fokus = false } = {}) {
  if (i < 0 || i >= ruang.length) return
  if (pindah) { antre = [i, { sejarah, fokus }]; return }
  if (i === kini) return
  if (sejarah) history.pushState(null, '', i ? '#' + id[i] : location.pathname + location.search)
  if (!akar.classList.contains('satu')) { kini = i; ruang[i].scrollIntoView(); return }
  pindah = true
  const maju = i > kini, asal = document.activeElement
  if (tenang.matches || uji) tampilkan(i)
  else {
    tirai.style.setProperty('--w', ruang[i].dataset.dinding); tirai.hidden = false
    const a = 'translateX(calc(-100% - 30vh))', b = 'translateX(calc(100% + 30vh))', o = { duration: 340, easing: 'cubic-bezier(.6,0,.75,.4)', fill: 'forwards' }
    await tirai.animate([{ transform: maju ? b : a }, { transform: 'none' }], o).finished
    tampilkan(i)
    await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)))
    const f = tirai.animate([{ transform: 'none' }, { transform: maju ? a : b }], { ...o, duration: 420, easing: 'cubic-bezier(.2,.6,.3,1)' }).finished
    setTimeout(() => { pindah = false; if (antre) { const x = antre; antre = null; ke(...x) } }, 200)
    f.then(() => { if (!pindah) tirai.hidden = true })
  }
  if (tenang.matches || uji) pindah = false
  kabar.textContent = `${nama[i]}, bagian ${i + 1} dari ${ruang.length}`
  if (fokus || !asal || asal === document.body || asal.closest('.ruang') || asal.hidden || asal.disabled) $('h1,h2', ruang[i]).focus({ preventScroll: true })
}
tautan.forEach(a => a.addEventListener('click', e => { e.preventDefault(); const dari = info.open; if (dari) info.close(); ke(id.indexOf(a.dataset.ke), { fokus: dari }) }))
addEventListener('popstate', () => { if (location.hash && !id.includes(location.hash.slice(1))) return; if ($('#info').open) $('#info').close(); ke(Math.max(0, id.indexOf(location.hash.slice(1))), { sejarah: false }) })
addEventListener('keydown', e => {
  if ($('dialog[open]') || e.ctrlKey || e.metaKey || e.altKey || !akar.classList.contains('satu')) return
  if (e.key === 'ArrowRight') ke(kini + 1); if (e.key === 'ArrowLeft') ke(kini - 1)
})
let pegang = null

/* Footer lengkap */
const info = $('#info'); $$('[data-info]').forEach(b => b.addEventListener('click', () => info.showModal()))
const stiker = $('#stiker'); $('[data-stiker]').addEventListener('click', () => stiker.showModal())
for (const d of [info, stiker]) { $('.tutup', d).addEventListener('click', () => d.close()); d.addEventListener('click', e => { if (e.target === d) d.close() }) }

/* Isi dan langkah */
const bahan = $$('[data-bahan]'), tahap = $$('[data-tahap]'); let pilih = 1, langkahKe = 0, waktuTahap = 0, putar = !tenang.matches, saatBahan = () => {}, saatTahap = () => {}
function pilihBahan(i) { pilih = i; bahan.forEach((b, k) => b.setAttribute('aria-pressed', k === i)); $('#ketBahan').textContent = bahan[i].dataset.ket; saatBahan(i) }
bahan.forEach((b, i) => b.addEventListener('click', () => pilihBahan(i)))
function pilihTahap(i, sendiri) {
  langkahKe = i; waktuTahap = 0; if (!sendiri) aturPutar(false)
  tahap.forEach((b, k) => b.setAttribute('aria-pressed', k === i)); $('#judulTahap').textContent = tahap[i].dataset.judul; $('#ketTahap').textContent = tahap[i].dataset.ket; saatTahap(i)
}
const jeda = $('#jeda'); function aturPutar(b) { putar = b; jeda.textContent = b ? 'Jeda' : 'Putar'; $('.tahap').classList.toggle('jalan', b) }
tahap.forEach((b, i) => b.addEventListener('click', () => pilihTahap(i)))
jeda.addEventListener('click', () => { const b = !putar; if (b && langkahKe === 3) pilihTahap(0); aturPutar(b) })

function aturMode() { akar.classList.toggle('satu', cukup.matches); tampilkan(kini); if (!cukup.matches && kini) ruang[kini].scrollIntoView() }
/* Di halaman bersusun, ingat bagian yang sedang dibaca */
const baca = new IntersectionObserver(a => { if (!akar.classList.contains('satu')) for (const e of a) if (e.isIntersecting) kini = ruang.indexOf(e.target) }, { rootMargin: '-45% 0px -45%' }); ruang.forEach(r => baca.observe(r))
cukup.addEventListener('change', aturMode)
pilihBahan(1); pilihTahap(0, true); aturPutar(putar); aturMode()

/* ---------- Tiga dimensi ---------- */
try { mulai() } catch (e) { console.warn(e); akar.classList.add('datar') }

function mulai() {
  const kanvas = $('#panggung')
  if (!document.createElement('canvas').getContext('webgl2')) throw new Error('WebGL tidak ada')
  const r = new WebGLRenderer({ canvas: kanvas, antialias: true, powerPreference: 'high-performance' })
  r.toneMapping = NeutralToneMapping; r.toneMappingExposure = 1.04; r.shadowMap.enabled = true
  kanvas.addEventListener('webglcontextlost', e => { e.preventDefault(); akar.classList.add('datar') }); kanvas.addEventListener('webglcontextrestored', () => location.reload())
  const adegan = new Scene(), kamera = new PerspectiveCamera(28, 1, 1, 400); adegan.background = new Color()
  const alat = alatBotol(r, adegan, () => {}), { acak, langkah, gk, mk } = alat
  adegan.environmentIntensity = .42
  const kunci = alat.sinar; kunci.intensity = 2.5; kunci.castShadow = true; kunci.shadow.mapSize.set(2048, 2048); kunci.shadow.bias = -.0004; kunci.shadow.normalBias = .06; kunci.shadow.radius = 5
  Object.assign(kunci.shadow.camera, { left: -30, right: 30, top: 34, bottom: -20, near: 10, far: 140 }); adegan.add(kunci.target)
  const isi = new HemisphereLight('#fff', '#fff', 1.15); adegan.add(isi)

  const cat = (c, o) => new MeshStandardMaterial({ color: c, roughness: .72, ...o })
  const W = { krem: cat('#fff4de'), merah: cat('#ff5429'), kuning: cat('#ffc62e'), pink: cat('#ff9dbb'), biru: cat('#2f55d4'), langit: cat('#9fd2f2'), tinta: cat('#1f1816', { roughness: .45 }), hijau: cat('#5d8f2c'), tua: cat('#2f7d52'), putih: cat('#fffdf8'), cokelat: cat('#6b3f26', { roughness: .95 }) }
  const bening = c => new MeshPhysicalMaterial({ color: c, transparent: true, opacity: .3, roughness: .06, envMapIntensity: 2.4, side: DoubleSide, depthWrite: false })
  const mDinding = new MeshLambertMaterial({ toneMapped: false }), mLantai = new MeshLambertMaterial({ toneMapped: false })
  const dinding = new Mesh(new PlaneGeometry(700, 400), mDinding), lantai = new Mesh(new PlaneGeometry(700, 200).rotateX(-Math.PI / 2), mLantai)
  /* Cahaya dinding memusat di belakang panggung */
  { const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d'), q = x.createRadialGradient(128, 128, 10, 128, 128, 128); q.addColorStop(0, '#fff'); q.addColorStop(1, '#ebe6e6'); x.fillStyle = q; x.fillRect(0, 0, 256, 256)
    const p = new CanvasTexture(c); p.colorSpace = SRGBColorSpace; p.repeat.set(7, 5); p.offset.set(-3, -2.13); mDinding.map = p }
  dinding.position.z = -15; dinding.receiveShadow = lantai.receiveShadow = true; adegan.add(dinding, lantai)

  const buat = (g, m, x = 0, y = 0, z = 0, induk) => { const q = new Mesh(g, m); q.position.set(x, y, z); q.castShadow = !m.transparent; q.receiveShadow = true; induk?.add(q); return q }
  const kotak = (w, h, d, m, x, y, z, g, j = .25) => buat(new RoundedBoxGeometry(w, h, d, 3, Math.min(j, h / 2.1)), m, x, y + h / 2, z, g)
  const tabung = (a, h, m, x, y, z, g, b = a) => {   // tepi atas dan bawah sedikit membulat
    const p = [[0, 0], [b - .15, 0], [b, .15], [a, h - .15], [a - .15, h], [0, h]].map(v => new Vector2(...v)); return buat(new LatheGeometry(p, 72), m, x, y, z, g)
  }
  const lengkung = (w, h, tebal, dalam, m, x, y, z, g) => {
    const s = new Shape(), a = w / 2, b = a - tebal, t = h - a
    s.moveTo(-a, 0); s.lineTo(-a, t); s.absarc(0, t, a, Math.PI, 0, true); s.lineTo(a, 0); s.lineTo(b, 0); s.lineTo(b, t); s.absarc(0, t, b, 0, Math.PI, false); s.lineTo(-b, 0); s.closePath()
    return buat(new ExtrudeGeometry(s, { depth: dalam, bevelEnabled: true, bevelSize: .14, bevelThickness: .14, bevelSegments: 3, curveSegments: 40 }), m, x, y, z, g)
  }
  const kacang = (n, taruh, g) => {
    const m = new InstancedMesh(gk, mk, n), b = new Object3D(); m.castShadow = m.receiveShadow = true; m.frustumCulled = false
    for (let i = 0; i < n; i++) { m.setColorAt(i, new Color().setHSL(.255 + acak() * .035, .66 + acak() * .14, .19 + acak() * .09)); b.scale.setScalar(.9 + acak() * .25); b.rotation.set((acak() - .5) * 1.5, acak() * 6.3, 0); taruh(b, i); b.updateMatrix(); m.setMatrixAt(i, b.matrix) }
    g.add(m); return m
  }
  /* Kacang di lantai melompat kalau ada yang mendarat di dekatnya */
  const pelompat = m => {
    const a = m.instanceMatrix.array, n = m.count, y0 = Float32Array.from({ length: n }, (_, i) => a[i * 16 + 13]), y = new Float32Array(n), v = new Float32Array(n); let hidup = false
    return {
      loncat(k) { if (tenang.matches) return; hidup = true; for (let i = 0; i < n; i++) v[i] = Math.max(v[i], k * (.45 + acak() * .8) / (1 + Math.hypot(a[i * 16 + 12], a[i * 16 + 14]) * .06)) },
      jalan(dt) {
        if (!hidup) return; hidup = false
        for (let i = 0; i < n; i++) if (v[i] || y[i]) { v[i] -= 75 * dt; y[i] += v[i] * dt; if (y[i] <= 0) { y[i] = 0; v[i] = v[i] < -8 ? -v[i] * .35 : 0 } a[i * 16 + 13] = y0[i] + y[i]; hidup = true }
        m.instanceMatrix.needsUpdate = true
      },
    }
  }
  const botol = () => { const o = alat.botol('alus', true); adegan.remove(o.bayang); o.badan.children[0].castShadow = o.badan.children[3].castShadow = true; o.badan.children[0].receiveShadow = false; return o }
  const taruh = (o, x, y, z) => { o.g.position.x += x; o.g.position.y += y; o.g.position.z += z; const u = o.u.titik.value; u.x += x; u.y += y; u.z += z }
  /* Botol di dalam teluk ikut naik turun, jadi permukaan isinya dihitung ulang */
  const taruhDi = (q, o, y) => { q.updateWorldMatrix(true, false); const u = o.u.titik.value.clone(); o.g.position.y += y; o.g.updateWorldMatrix(false, false); u.y = u.y - q.position.y + y; u.y += q.position.y; o.u.titik.value.copy(u) }
  const utama = botol(), kedua = botol()

  /* Tiap ruang: grup, kotak pandang [lebar, tinggi, tengah], lampu [arah, tinggi, warna], gerak(t sejak masuk, dt, t) */
  const S = [], ruangBaru = f => { const g = new Group(); adegan.add(g); S.push({ g, ...f(g) }) }
  const geser = (m, dy, k) => { m.userData.y ??= m.position.y; m.position.y = m.userData.y + dy * (1 - k) }

  ruangBaru(g => {   // Beranda
    const a = lengkung(19, 24, 2.7, 2.4, W.pink, 0, 0, -9, g), b = lengkung(13, 19.5, 2, 2.4, W.langit, 0, 0, -6.4, g), c = tabung(5.6, 3, W.krem, 0, 0, 0, g)
    const d = kotak(6, 1.6, 6, W.kuning, 10, 0, 1.5, g), e = kotak(4.4, 3.4, 4.4, W.biru, 11.6, 0, -3.6, g), bola = buat(new SphereGeometry(1.9, 48, 32), W.merah, 10, 3.5, 1.5, g)
    const f1 = tabung(2.6, 5.4, W.kuning, -10.4, 0, -3, g), h = buat(new SphereGeometry(2.6, 48, 24, 0, 6.3, 0, 1.571), W.biru, -10.4, 5.4, -3, g)
    const kc = pelompat(kacang(46, (q, i) => { let x, z; do { x = (acak() - .5) * 27; z = 2 + acak() * 9 } while (Math.hypot(x, z) < 6.4 || x > 6 && z < 5.4); q.position.set(x, .32, z) }, g)); let turun = 0, lompatan = 0
    return { kotak: [25, 27, 11], lampu: [-42, 42, '#ffe9c8'], gerak(m, dt, t, h1) {
      ;[a, b].forEach((x, i) => geser(x, -26, pental((m - i * .1) / .75))); [c, d, e, f1, h].forEach((x, i) => geser(x, -7, pental((m - .15 - i * .06) / .6)))
      geser(bola, 16, halus(.2, .75, m))
      if (m < .1) { turun = 0; lompatan = 0 }
      if (!turun && m > .6) { turun = 1; kc.loncat(17); utama.lsx += 5 }
      /* bola melompat bolak-balik antara dua tangga */
      const u = Math.max(0, m - 1.6) / 2.6, ke2 = Math.floor(u) % 2, f = u % 1, w = jepit(f / .32), k1 = ke2 ? 1 - w : w
      if (m > 1.6 && !tenang.matches) {
        if (Math.floor(u) !== lompatan && w > .98) { lompatan = Math.floor(u); kc.loncat(7) }
        bola.position.set(campur(10, 11.6, k1), campur(3.5, 5.3, k1) + Math.sin(w * Math.PI) * 5 + Math.abs(Math.sin(jepit((f - .32) / .18) * Math.PI)) * .7, campur(1.5, -3.6, k1)); const g1 = w < 1 ? 0 : (1 - jepit((f - .32) / .08)) * .22; bola.scale.set(1 + g1, 1 - g1, 1 + g1)
      } else bola.position.set(10, bola.position.y, 1.5)
      if (utama.ll < 0 && utama.lompat < .4 && utama.ll < -14) kc.loncat(13)
      kc.jalan(dt); d.rotation.y = halus(0, 1, m) * 6.283; f1.rotation.y = 0
      langkah(utama, dt, t, { x: 0, kx: 0, jauh: 99, hadap: h1 }); taruh(utama, 0, 3 + 14 * (1 - halus(.15, .62, m)), 0)
    } }
  })

  let hop = [0, 0, 0, 0, 0], benda = []
  ruangBaru(g => {   // Isi
    const piring = buat(new CylinderGeometry(11, 11, 1.2, 96).rotateX(Math.PI / 2), W.kuning, 0, 11, -11, g), pusat = tabung(4.4, 2.2, W.pink, 0, 0, -3.6, g)
    const sinarnya = new Group(); sinarnya.position.z = -13; g.add(sinarnya); for (let i = 0; i < 18; i++) { const a = i / 18 * 6.283, q = kotak(1.5, 3.4, .8, i % 2 ? W.langit : W.pink, 0, 0, 0, sinarnya, .35); q.position.set(Math.sin(a) * 14, Math.cos(a) * 14, 0); q.rotation.z = -a }
    const P = [[-9.6, -1.5, 5.6, W.langit], [0, 5.4, 1.6, W.krem], [9.6, -1.5, 6.4, W.merah], [-6.1, 3.4, 3.2, W.pink], [6.1, 3.4, 3.6, W.kuning]]
    benda = P.map(([x, z, h, m], i) => { const q = new Group(); tabung(2.5, h, m, 0, 0, 0, q); const b = new Group(); b.position.y = h; q.add(b); q.position.set(x, 0, z); g.add(q); q.userData = { b, h, i }; return q })
    const [air, biji, santan, gula, garam] = benda.map(q => q.userData.b)
    const gelas = p => new LatheGeometry(p.map(v => new Vector2(...v)), 64)
    buat(gelas([[0, .1], [1.35, .1], [1.75, 4.6]]), bening('#dff3ff'), 0, 0, 0, air); buat(gelas([[0, .25], [1.25, .25], [1.55, 3.6], [0, 3.6]]), new MeshPhysicalMaterial({ color: '#6fbdf0', transparent: true, opacity: .62, roughness: .04, envMapIntensity: 1.8 }), 0, 0, 0, air)
    buat(gelas([[0, 0], [1.2, 0], [2.1, 1.1], [2.02, 1.15], [0, .5]]), cat('#fffaf0', { side: DoubleSide }), 0, 0, 0, biji)
    kacang(70, (q, i) => { const a = i * 2.4, k = Math.sqrt(i / 70); q.position.set(Math.cos(a) * k * 1.6, .95 + (1 - k * k) * 1.25, Math.sin(a) * k * 1.6) }, biji)
    const kel = new Group(); kel.rotation.x = .5; kel.position.y = 1.75; santan.add(kel)
    buat(new SphereGeometry(2.15, 48, 24, 0, 6.3, 1.571, 1.571), W.cokelat, 0, 0, 0, kel); buat(gelas([[1.6, -.5], [1.62, 0], [2.14, 0]]), cat('#fffaf0', { side: DoubleSide }), 0, .02, 0, kel); buat(new CylinderGeometry(1.62, 1.5, .1, 48), cat('#fffdf6', { roughness: .25 }), 0, -.32, 0, kel)
    for (const [x, y, z, a] of [[-.85, 0, .4, .2], [.75, 0, .7, -.3], [.1, 0, -.9, .6], [0, 1.25, .1, .9]]) { const k = kotak(1.25, 1.25, 1.25, W.putih, x, y, z, gula, .14); k.rotation.y = a }
    buat(gelas([[0, 0], [1, 0], [1.9, 1.3], [1.82, 1.34], [0, .6]]), cat('#2f55d4', { side: DoubleSide }), 0, 0, 0, garam); buat(new ConeGeometry(1.6, 1.5, 48), W.putih, 0, 1.75, 0, garam)
    return { kotak: [26, 28, 11.4], lampu: [38, 50, '#fff1d6'], gerak(m, dt, t, h1) {
      const s = sempit ? .74 : 1
      geser(piring, -26, pental(m / .7)); sinarnya.position.y = piring.position.y; sinarnya.rotation.z = t * .12; sinarnya.scale.setScalar(pental((m - .3) / .7) || .001); geser(pusat, -4, halus(.05, .4, m))
      benda.forEach((q, i) => { q.position.x = P[i][0] * s; const k = pental((m - .15 - i * .07) / .6); q.scale.y = Math.max(.02, k); q.position.y = tenang.matches ? 0 : -.55 + Math.sin(t * 1.5 + i * 1.26) * .5; hop[i] = Math.max(0, hop[i] - dt / .7); const b = q.userData.b; b.position.y = q.userData.h + Math.sin(hop[i] * Math.PI) * 2.6; b.rotation.y += (pilih === i ? dt * .7 : 0); b.scale.setScalar(campur(b.scale.x, pilih === i ? 1.16 : 1, Math.min(1, dt * 9))) })
      langkah(utama, dt, t, { x: 0, kx: 0, jauh: 99, hadap: h1 }); taruh(utama, 0, 2.2 + 12 * (1 - halus(.1, .55, m)), -3.6)
    } }
  })
  saatBahan = i => { hop[i] = 1 }

  let mt = 0; const naik = [0, 0, 0, 0]
  let teluk4
  ruangBaru(g => {   // Proses
    const jalur = new Group(); g.add(jalur)
    const warna = [[W.biru, W.langit], [W.merah, W.krem], [W.langit, W.biru], [W.pink, W.merah]]
    const teluk = warna.map(([a, b], i) => { const q = new Group(); jalur.add(q); lengkung(17, 21, 2.2, 2.4, a, 0, 0, -9, q); if (i > 1) { kotak(13, 14, .8, W.tua, 0, 0, -8.6, q, .1); buat(new CylinderGeometry(6.4, 6.4, .8, 64).rotateX(Math.PI / 2), W.tua, 0, 13.4, -8.6, q) } kotak(14, 1.6, 11, b, 0, 0, 0, q, .5); return q })
    teluk4 = teluk[3]
    /* 1. Panci */
    const panci = new Group(); panci.position.y = 1.6; teluk[0].add(panci)
    buat(new LatheGeometry([[0, 0], [4, 0], [4.5, .5], [4.5, 6], [4.75, 6.1], [4.7, 6.3], [4.3, 6.2], [4.2, .6], [0, .5]].map(v => new Vector2(...v)), 72), cat('#ff5429', { roughness: .32, side: DoubleSide }), 0, 0, 0, panci)
    for (const s of [-1, 1]) { const t = buat(new TorusGeometry(1.1, .32, 16, 40), W.tinta, s * 4.9, 4.7, 0, panci); t.rotation.x = Math.PI / 2 }
    buat(new CylinderGeometry(4.2, 4.2, .1, 64), cat('#9aa94f', { roughness: .18 }), 0, 5.1, 0, panci)
    const rebus = kacang(60, q => q.position.set(0, 5, 0), panci), R = Array.from({ length: 60 }, () => [Math.sqrt(acak()) * 3.7, acak() * 6.28, acak() * 6.28, 1 + acak()])
    const uap = Array.from({ length: 7 }, (_, i) => buat(new SphereGeometry(1, 24, 16), new MeshStandardMaterial({ color: '#fff', transparent: true, opacity: .5, roughness: 1, depthWrite: false }), 0, 0, 0, panci))
    /* 2. Blender dan saringan */
    const bl = new Group(); bl.position.set(-3, 1.6, -.4); teluk[1].add(bl)
    tabung(2.5, 3.2, W.tinta, 0, 0, 0, bl, 3); buat(new CylinderGeometry(.55, .55, .4, 32).rotateX(Math.PI / 2), W.kuning, 0, 1.6, 2.75, bl)
    buat(new LatheGeometry([[1.8, 0], [2.7, 8]].map(v => new Vector2(...v)), 64), bening('#f2fbff'), 0, 3.2, 0, bl); tabung(2.8, .9, W.tinta, 0, 11.2, 0, bl)
    const jus = buat(new LatheGeometry([[0, .1], [1.7, .1], [2.3, 5.4], [1.4, 4.9], [0, 3.9]].map(v => new Vector2(...v)), 64), cat('#9fb052', { roughness: .3 }), 0, 3.2, 0, bl)
    const pecah = kacang(26, q => q.position.set(0, 6, 0), bl)
    const sr = new Group(); sr.position.set(4, 1.6, 1.6); teluk[1].add(sr)
    buat(new LatheGeometry([[0, .1], [1.9, .1], [2.2, 4]].map(v => new Vector2(...v)), 64), bening('#f2fbff'), 0, 0, 0, sr); const tampung = buat(new CylinderGeometry(1.95, 1.85, 1, 48), cat('#c3cb98', { roughness: .3 }), 0, .7, 0, sr)
    buat(new ConeGeometry(2.7, 3.6, 48, 1, true).rotateX(Math.PI), cat('#fff4de', { side: DoubleSide, roughness: 1 }), 0, 4.9, 0, sr); const rim = buat(new TorusGeometry(2.7, .2, 16, 64), W.biru, 0, 6.7, 0, sr); rim.rotation.x = Math.PI / 2; buat(new CylinderGeometry(2.45, 1.8, .9, 48), cat('#8c9c45'), 0, 6, 0, sr)
    const tetes = Array.from({ length: 3 }, () => buat(new SphereGeometry(.24, 16, 12), cat('#c3cb98', { roughness: .2 }), 0, 0, 0, sr))
    /* 3. Es */
    const bak = new Group(); bak.position.y = 1.6; teluk[2].add(bak)
    buat(new LatheGeometry([[0, 0], [5, 0], [5.9, 3], [5.6, 3.05], [4.8, .4], [0, .4]].map(v => new Vector2(...v)), 72), cat('#ff9dbb', { side: DoubleSide, roughness: .4 }), 0, 0, 0, bak)
    const es = new MeshPhysicalMaterial({ color: '#d9f1ff', transparent: true, opacity: .8, roughness: .08, envMapIntensity: 1.7 })
    for (let i = 0; i < 26; i++) { const a = i * 2.4, j = 3.1 + (i % 3) * .75, k = buat(new RoundedBoxGeometry(1.45, 1.45, 1.45, 2, .2), es, Math.cos(a) * j, 1.5 + (i % 2) * 1.1, Math.sin(a) * j, bak); k.rotation.set(i, i * 2, i * .7); k.castShadow = true }
    teluk[2].add(kedua.g)
    /* 4. Santan */
    const batok = new Group(); teluk[3].add(batok)
    buat(new SphereGeometry(2.6, 48, 24, 0, 6.3, 1.571, 1.571), cat('#6b3f26', { roughness: .95, side: DoubleSide }), 0, 0, 0, batok); buat(new CylinderGeometry(2.4, 2.3, .15, 48), cat('#fffdf6', { roughness: .2 }), 0, -.35, 0, batok); buat(new TorusGeometry(2.45, .2, 16, 64).rotateX(Math.PI / 2), W.putih, 0, 0, 0, batok)
    const kucur = buat(new CylinderGeometry(.26, .2, 1, 24), cat('#fffdf6', { roughness: .2 }), 0, 0, 0, teluk[3]), b = new Object3D()
    return { kotak: [20, 24, 11.2], lampu: [-52, 38, '#fff8ea'], gerak(m, dt, t, h1) {
      mt += dt
      teluk.forEach((q, i) => {   // langkah lama tenggelam sambil berputar, langkah baru naik dari lantai
        const aktif = i === langkahKe; naik[i] = tenang.matches ? +aktif : jepit(naik[i] + (aktif ? dt / .65 : -dt / .35)); if (aktif && teluk.some((_, k) => k !== i && naik[k] > .35)) naik[i] = 0
        const k = aktif ? pental(naik[i]) : naik[i] ** 2; q.position.y = -30 * (1 - k); q.rotation.y = (aktif ? 1 : -1) * (1 - Math.min(1, k)) * 1.5; q.visible = naik[i] > 0
      })
      if (langkahKe === 0) { R.forEach(([j, a, f, w], i) => { b.position.set(Math.cos(a + t * .2 * w) * j, 5.15 + Math.sin(t * 4 * w + f) * .28, Math.sin(a + t * .2 * w) * j); b.rotation.set(f + t * w, a, f); b.scale.setScalar(1); b.updateMatrix(); rebus.setMatrixAt(i, b.matrix) }); rebus.instanceMatrix.needsUpdate = true }
      uap.forEach((u, i) => { const k = (t * .3 + i / 7) % 1; u.position.set(Math.sin(i * 2.1 + k * 3) * (1.4 + k), 6 + k * 8, Math.cos(i * 3.3) * 1.2); u.scale.setScalar(.4 + k * .8); u.material.opacity = .75 * Math.sin(k * Math.PI) })
      if (langkahKe === 1) for (let i = 0; i < 26; i++) { const a = i * 2.4 + t * 13, k = (i / 26 + t * .35) % 1, j = 1 + k * .95; b.position.set(Math.cos(a) * j, 4 + k * 4, Math.sin(a) * j); b.rotation.set(a, i, a); b.scale.setScalar(.75); b.updateMatrix(); pecah.setMatrixAt(i, b.matrix) }
      pecah.instanceMatrix.needsUpdate = true; bl.rotation.z = langkahKe === 1 ? Math.sin(t * 60) * .006 : 0
      tetes.forEach((x, i) => { const k = (t * .9 + i / 3) % 1; x.position.y = 3 - k * k * 2.2; x.scale.setScalar(.6 + k * .4) })
      const lama = langkahKe === 1 ? jepit(mt / 5) : 1; tampung.scale.y = .4 + lama * 1.5; tampung.position.y = .2 + tampung.scale.y / 2
      const penuh = langkahKe === 2 ? halus(.5, 3.4, mt) : langkahKe > 2 ? 1 : 0
      langkah(kedua, dt, t, { x: 0, kx: 0, jauh: 99, hadap: h1, isi: penuh * .82, santan: 0, buka: 1 }); taruhDi(teluk[2], kedua, 2); kedua.tutup.visible = false
      const tu = langkahKe === 3 ? halus(.7, 1.2, mt) * (1 - halus(3.6, 4.1, mt)) : 0, isi2 = langkahKe === 3 ? halus(1, 3.7, mt) : 0
      langkah(utama, dt, t, { x: 0, kx: 0, jauh: 99, hadap: h1, isi: .82 + .18 * isi2, santan: isi2, buka: langkahKe === 3 ? 1 - halus(4.1, 4.8, mt) : 1 }); taruhDi(teluk[3], utama, 1.6)
      batok.position.set(-3.3 - (1 - tu) * 2, 21.4, 0); batok.rotation.z = -.95 * tu - .1
      kucur.visible = tu > .5; const atas = 20.4, bawah = 1.7 + .12 + (.82 + .18 * isi2) * 11.6; kucur.scale.y = atas - bawah; kucur.position.set(-1.1 * .3, (atas + bawah) / 2, 0)
      if (putar && kini === 2 && !uji) { waktuTahap += dt; if (waktuTahap > 6) langkahKe < 3 ? pilihTahap(langkahKe + 1, true) : aturPutar(false) }
      $('.tahap').style.setProperty('--maju', putar ? jepit(waktuTahap / 6) : 0)
    } }
  })
  saatTahap = () => { mt = 0 }

  const rak = [], jumlah = { n: 1 }; let koinT = -9; const waktuKini = () => t
  ruangBaru(g => {   // Pesan
    const meja = new Group(); g.add(meja); kotak(23, 5, 10, W.biru, 0, 0, 0, meja, .5); kotak(24.4, 1, 11.4, W.krem, 0, 5, 0, meja, .4)
    for (let i = 0; i < 5; i++) buat(new CylinderGeometry(1, 1, .3, 48).rotateX(Math.PI / 2), W.kuning, -8.4 + i * 4.2, 2.6, 5.05, meja)
    const kanopi = new Group(); g.add(kanopi)
    for (let i = 0; i < 9; i++) { const x = (i - 4) * 2.9, m = i % 2 ? W.krem : W.merah, p = kotak(2.9, .6, 9, m, x, 25.6, -5.4, kanopi, .1); p.rotation.x = .42; buat(new CylinderGeometry(1.45, 1.45, .6, 40, 1, false, -Math.PI / 2, Math.PI).rotateX(Math.PI / 2), m, x, 24.1, -1.2, kanopi).rotation.z = 0 }
    for (const x of [-11.6, 11.6]) buat(new CylinderGeometry(.35, .35, 26, 24), W.krem, x, 13, -7.5, kanopi)
    const koin = [[-9.6, 0], [-9.3, .5], [-9.7, 1]].map(([x, y]) => buat(new CylinderGeometry(1.15, 1.15, .42, 48), cat('#ffc62e', { roughness: .3, metalness: .3 }), x, 6.2 + y, 3.4, g))
    for (let i = 0; i < 5; i++) { const o = botol(); o.jatuh = 30; o.lj = 0; o.ada = false; g.add(o.g); rak.push(o) }
    const kc = pelompat(kacang(18, q => q.position.set(6 + acak() * 5, 6.32, 2.4 + acak() * 2.6), g))
    const tempat = { 1: [[0, 0]], 2: [[-3.4, 0], [3.4, 0]], 3: [[-6.2, 0], [0, 0], [6.2, 0]] }
    return { kotak: [25.5, 30, 13.4], lampu: [44, 42, '#fff0e0'], gerak(m, dt, t, h1) {
      geser(meja, -12, pental(m / .6)); geser(kanopi, 22, pental((m - .2) / .6)); koin.forEach((k, i) => { geser(k, 14, halus(.4 + i * .08, .7 + i * .08, m)); const z = jepit((t - koinT) / .7 - i * .12); k.position.y += Math.sin(z * Math.PI) * (4 + i * 1.6); k.rotation.x = z * 12.566 })
      kanopi.children.forEach((k, i) => { if (i < 18 && i % 2) k.rotation.x = tenang.matches ? 0 : Math.sin(t * 2.2 + i * .45) * .13 }); kc.jalan(dt)
      const n = Math.min(6, jumlah.n), dep = Math.min(3, n), bel = n - dep
      ;[utama, ...rak].forEach((o, i) => {
        const ada = i < n; if (i) { if (ada && !o.ada) { o.ada = true; o.jatuh = 24; o.lj = 0 } if (!ada && o.ada) { o.ada = false; o.lj = 20 }
          o.lj += (ada ? -130 : 110) * dt; o.jatuh += o.lj * dt; if (ada && o.jatuh < 0) { o.jatuh = 0; if (o.lj < -14) { o.lsx += 4; kc.loncat(14) } o.lj = o.lj < -14 ? -o.lj * .28 : 0 } if (!ada && o.jatuh > 40) { o.jatuh = 40; o.lj = 0 } o.g.visible = o.jatuh < 34; if (!o.g.visible) return }
        const depan = i < dep || !ada && i < 3, [x, z] = depan ? (tempat[Math.max(dep, i + 1)] || tempat[3])[i] : [tempat[3][i - 3][0] + 3.1, -3.6]
        o.tx = o.tx === undefined ? x : campur(o.tx, x, Math.min(1, dt * 9)); o.tz = o.tz === undefined ? z : campur(o.tz, z, Math.min(1, dt * 9))
        langkah(o, dt, t, { x: o.tx, kx: 0, jauh: 99, hadap: h1 }); taruh(o, 0, 6 + (i ? o.jatuh : 12 * (1 - halus(.3, .7, m))), (n > 3 ? o.tz + (depan ? 2.2 : 0) : o.tz))
      })
    } }
  })
  addEventListener('pesanan', e => { jumlah.n = e.detail; koinT = waktuKini() }); jumlah.n = Number($('.nota output')?.textContent) || 1

  let condong = 0, mauCondong = 0
  ruangBaru(g => {   // Tanya
    const u = [[13, 1.5, W.tua], [10, 3, W.langit], [6.8, 4.5, W.pink]].map(([a, h, m], i) => tabung(a, h, m, 0, 0, -1, g))
    const a = lengkung(11, 19, 2, 2.2, W.kuning, -8.6, 0, -11, g), b = lengkung(11, 23, 2, 2.2, W.merah, 8.2, 0, -11.5, g)
    const besar = new Group(); g.add(besar); besar.position.set(9.6, 1.5, 5.4); const bj = buat(new SphereGeometry(2, 48, 32), cat('#5f9a2a', { roughness: .3 }), 0, 1.9, 0, besar); bj.scale.set(1.3, 1, 1); const hil = buat(new SphereGeometry(.5, 24, 16), W.krem, .3, 3.55, 1, besar); hil.scale.set(1.6, .5, .7); hil.rotation.x = .5
    const bola = buat(new SphereGeometry(1.5, 40, 24), W.biru, -9.8, 3, 5, g), kerucut = buat(new ConeGeometry(1.8, 4.4, 48), W.krem, -8.2, 5.2, .6, g)
    return { kotak: [27, 26, 11.2], lampu: [-30, 48, '#ffe2ad'], gerak(m, dt, t, h1) {
      u.forEach((x, i) => geser(x, -8, pental((m - i * .1) / .6))); [a, b].forEach((x, i) => geser(x, -26, pental((m - .1 - i * .1) / .7))); geser(bola, 18, halus(.3, .7, m)); geser(kerucut, 18, halus(.35, .75, m)); geser(besar, 20, halus(.4, .8, m))
      condong += (mauCondong - condong) * Math.min(1, dt * 6); besar.rotation.y = condong * 2; if (!tenang.matches && m > 1) { besar.rotation.z = Math.sin(t * 1.7) * .09; besar.position.x = 9.6 - Math.sin(t * 1.7) * .25; const z = (t % 2.4) / .8; bola.position.y += z < 1 ? Math.sin(z * Math.PI) * 4.5 : z < 1.4 ? Math.sin((z - 1) / .4 * Math.PI) * 1 : 0; kerucut.rotation.z = Math.sin(t * 1.2) * .06 }
      langkah(utama, dt, t, { x: 0, kx: 0, jauh: 99, hadap: h1 - condong * 2.2, miring: .05 + condong }); taruh(utama, 0, 4.5 + 14 * (1 - halus(.15, .6, m)) + Math.abs(condong) * .5, -1)
    } }
  })
  $$('#tanya details').forEach(d => d.addEventListener('toggle', () => { mauCondong = $('#tanya details[open]') ? .13 : 0; ukur(); if (d.open) utama.lsx += 5 }))

  /* Bingkai: ruang kosong di samping atau di atas tulisan, supaya set selalu pas */
  let sempit = false, bingkai = [1, 1, 0, 0], jauh = 60, tujuan = null
  function ukur() {
    if (!akar.classList.contains('satu')) return
    const w = innerWidth, h = kanvas.clientHeight; r.setPixelRatio(Math.min(devicePixelRatio, w < 760 ? 2 : 1.75)); r.setSize(w, h, false)
    const k = $('.kata', ruang[kini]).getBoundingClientRect(), a = innerWidth < 760 ? 14 : $('.atas').getBoundingClientRect().bottom, bawah = $('.navigasi').getBoundingClientRect().top; sempit = w < 760
    const lx = sempit ? 0 : k.right + 10, ly = a, lw = w - lx - (sempit ? 0 : 20), lh = (sempit ? k.top : Math.min(h, bawah - 26)) - a
    $$('.kata').forEach(q => q.classList.toggle('luber', q.scrollHeight > q.clientHeight + 2))
    const [bw, bh, by] = S[kini].kotak, p = Math.min(lh / bh, lw / (bw * (sempit && kini === 1 ? .78 : 1)))
    jauh = h / p / 2 / Math.tan(14 * Math.PI / 180); tujuan = by
    kamera.aspect = w / h; kamera.setViewOffset(w, h, w / 2 - (lx + lw / 2), h / 2 - (ly + lh / 2), w, h)
  }
  new ResizeObserver(ukur).observe(kanvas); $$('.kata').forEach(k => new ResizeObserver(() => { if (sempit) ukur() }).observe(k)); document.fonts?.ready.then(ukur)

  let m = 0, t = 0
  saatTukar = i => {
    if (!akar.classList.contains('satu')) return
    m = 0; mt = 0; S.forEach((x, k) => { x.g.visible = k === i }); (i === 2 ? teluk4 : S[i].g).add(utama.g); utama.g.visible = true; utama.aduk = 0
    mDinding.color.set(ruang[i].dataset.dinding); mLantai.color.set(ruang[i].dataset.lantai); adegan.background.set(ruang[i].dataset.dinding)
    const [az, el, c] = S[i].lampu, A = az * Math.PI / 180, E = el * Math.PI / 180; kunci.position.set(Math.sin(A) * Math.cos(E) * 70, 8 + Math.sin(E) * 70, Math.cos(A) * Math.cos(E) * 70); kunci.target.position.set(0, 8, 0); kunci.color.set(c)
    isi.groundColor.set(ruang[i].dataset.lantai).lerp(new Color('#fff'), .55)
    /* Kekuatan lampu dihitung supaya dinding yang terang sama dengan warna aslinya */
    kunci.intensity = (Math.PI - .94 - isi.intensity * .86) / (Math.cos(E) * Math.cos(A))
    if (kunci.intensity > 3.4) kunci.intensity = 3.4
    if (i === 2) { pilihTahap(0, true); naik.fill(0); aturPutar(!tenang.matches) }
    ukur(); gambar(0)
  }

  /* Tarik botol, ketuk bahan */
  const sorot = new Raycaster(), arah = new Vector2(); let jejak = 0, px = 0, py = 0, lx = 0, ly = 0, kx = 0, ky = 0, turun = null; const sentuh = matchMedia('(hover: none)').matches
  const bidik = e => { arah.set(e.clientX / innerWidth * 2 - 1, 1 - (e.clientY - kanvas.getBoundingClientRect().top) / kanvas.clientHeight * 2); sorot.setFromCamera(arah, kamera) }
  const kenaBotol = () => { const d = [utama, kedua, ...rak].filter(o => o.g.visible && o.g.parent === S[kini].g || o === utama || o === kedua && kini === 2); return sorot.intersectObjects(d.map(o => o.badan.children[1]))[0]?.object.userData.o }
  kanvas.addEventListener('pointerdown', e => {
    bidik(e); pegang = kenaBotol() || null; jejak = 0; px = e.clientX; py = e.clientY; turun = e.pointerId
    if (pegang) { pegang.tahan = true; kanvas.setPointerCapture(e.pointerId); kanvas.classList.add('pegang') }
  })
  addEventListener('pointermove', e => {
    if (e.pointerType === 'mouse') { lx = e.clientX / innerWidth * 2 - 1; ly = e.clientY / innerHeight * 2 - 1 }
    const dx = e.clientX - px, dy = e.clientY - py; if (turun !== null) jejak += Math.abs(dx) + Math.abs(dy); px = e.clientX; py = e.clientY
    if (pegang) { pegang.putar += dx * .011; pegang.laju = dx * .5; pegang.lm -= dx * .02 }
  }, { passive: true })
  const lepas = e => {
    if (turun === null) return; turun = null; const ketuk = jejak < 8 && e.type === 'pointerup'
    if (pegang) { pegang.tahan = false; if (ketuk && !tenang.matches) { pegang.ll = 20; pegang.laju += 8 } kanvas.classList.remove('pegang'); setTimeout(() => { pegang = null }) }
    else if (ketuk && kini === 1 && e.target === kanvas) { bidik(e); let x = sorot.intersectObjects(benda, true)[0]?.object; while (x && x.userData.i === undefined) x = x.parent; if (x) pilihBahan(x.userData.i) }
  }
  addEventListener('pointerup', lepas); addEventListener('pointercancel', lepas)

  function gambar(dt) {
    m += tenang.matches ? 9 : dt; if (!tenang.matches) t += dt
    if (sentuh && !tenang.matches) { lx = Math.sin(t * .5) * .45; ly = Math.cos(t * .37) * .3 }
    const s = Math.min(1, dt * 4); kx += ((tenang.matches ? 0 : lx) - kx) * s; ky += ((tenang.matches ? 0 : ly) - ky) * s
    const dekat = tenang.matches ? 0 : 1 - halus(0, 1.1, m); kamera.position.set(kx * 6 + dekat * 16, tujuan + jauh * .15 - ky * 2.5 + dekat * 5, jauh * (1 - dekat * .16)); kamera.lookAt(0, tujuan, 0)
    S[kini].gerak(m, dt, t, -.08 + kx * .3 + (tenang.matches ? 0 : Math.sin(t * .6) * .06)); r.render(adegan, kamera)
  }
  /* Siapkan semua bahan di awal, supaya pindah ruang tidak tersendat */
  S.forEach(x => { x.g.visible = true }); r.compile(adegan, kamera)
  saatTukar(kini); akar.classList.add('hidup')
  if (uji) { window.__u = { ke: i => ke(i, { sejarah: false }), maju: (n, d = .03) => { for (let i = 0; i < n - 1; i++) { m += d; t += d; S[kini].gerak(m, d, t, -.08) } gambar(d) }, tahap: pilihTahap, bahan: pilihBahan, ukur, info: r.info }; return }
  let lama = performance.now()
  const jalan = w => { requestAnimationFrame(jalan); const dt = jepit((w - lama) / 1000, 0, .033); lama = w; if (!document.hidden && !info.open && akar.classList.contains('satu') && dt > 0) gambar(dt) }
  requestAnimationFrame(jalan)
}
