/* Beranda: lima bagian berwarna, masing-masing punya set 3D yang bergerak sendiri. Hasil bundel: ../ruang.js, dibuat dengan
   npx esbuild ruang.js --bundle --minify --format=iife --loader:.webp=dataurl --outfile=../ruang.js */
import {
  WebGLRenderer, Scene, PerspectiveCamera, Color, Group, Mesh, InstancedMesh, Object3D, Vector2, Vector3, Raycaster, NeutralToneMapping,
  HemisphereLight, MeshLambertMaterial, MeshStandardMaterial, MeshPhysicalMaterial, Shape, ExtrudeGeometry, CylinderGeometry, SphereGeometry, BoxGeometry, PlaneGeometry, LatheGeometry, TorusGeometry, ConeGeometry, DoubleSide, CanvasTexture, TextureLoader, SRGBColorSpace,
} from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import mukaTeguk from './stiker/muka-teguk.webp'
import mukaSeruput from './stiker/muka-seruput.webp'
import mukaKunyah from './stiker/muka-kunyah.webp'
import { alatBotol, jepit, halus, campur } from './botol.js'

const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)]
const akar = document.documentElement, tenang = matchMedia('(prefers-reduced-motion: reduce)'), uji = new URLSearchParams(location.search).has('uji')
const pental = t => { t = jepit(t); return t === 0 || t === 1 ? t : 1 + 2.2 * (t - 1) ** 3 + 1.2 * (t - 1) ** 2 }
const ruang = ['beranda', 'isi', 'proses', 'pesan', 'tanya', 'untung', 'v-teguk', 'v-seruput', 'v-kunyah'].map(x => document.getElementById(x)), bahan = $$('[data-bahan]')

try { mulai() } catch (e) { console.warn(e); akar.classList.add('datar') }

function mulai() {
  if (!document.createElement('canvas').getContext('webgl2')) throw new Error('WebGL tidak ada')
  /* Satu mesin gambar di luar layar. Hasilnya disalin ke kanvas tiap bagian, jadi halaman bebas digulir biasa. */
  const r = new WebGLRenderer({ antialias: true, powerPreference: 'high-performance' }), kanvas = r.domElement
  r.toneMapping = NeutralToneMapping; r.toneMappingExposure = 1.04; r.shadowMap.enabled = true; r.setScissorTest(true)
  kanvas.addEventListener('webglcontextlost', e => { e.preventDefault(); akar.classList.add('datar') }); kanvas.addEventListener('webglcontextrestored', () => location.reload())
  const adegan = new Scene(), kamera = new PerspectiveCamera(28, 1, 1, 400); adegan.background = new Color()
  const alat = alatBotol(r, adegan, () => {}), { acak, langkah, gk, mk } = alat
  adegan.environmentIntensity = .42
  let siap = false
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
  const botol = (v = 'teguk') => { const o = alat.botol(v, true); adegan.remove(o.bayang); o.badan.children[0].castShadow = o.badan.children[3].castShadow = true; o.badan.children[0].receiveShadow = false; return o }
  /* Mata Norman: kelopak turun untuk Teguk, melotot untuk Seruput. Bola matanya mengikuti kursor. */
  const daftarMata = [], mMata = cat('#fffaf0', { roughness: .22 }), mHitam = cat('#17110f', { roughness: .18 })
  const mata = (j, kelopak, x, y, z, g) => {
    const q = new Group(), k = new Group(); q.position.set(x, y, z); q.add(k); g.add(q); buat(new SphereGeometry(j, 48, 32), mMata, 0, 0, 0, k)
    buat(new SphereGeometry(j * 1.015, 40, 20, 0, 6.3, 0, .56).rotateX(Math.PI / 2), mHitam, 0, 0, 0, k); buat(new SphereGeometry(j * 1.03, 24, 12, 0, 6.3, 0, .16).rotateX(Math.PI / 2 - .3).rotateY(.26), mMata, 0, 0, 0, k)
    if (kelopak) buat(new SphereGeometry(j * 1.07, 48, 24, 0, 6.3, 0, 1.5).rotateX(.12), kelopak, 0, 0, 0, q)
    daftarMata.push([k, kelopak ? .22 : 0]); return q
  }
  /* Papan muka, seperti stiker yang dibesarkan */
  const muatGambar = new TextureLoader()
  const papan = (gambar, tepi, g) => {
    const q = new Group(); g.add(q); buat(new RoundedBoxGeometry(18.4, 16.6, 1.4, 4, .6), tepi, 0, 0, 0, q)
    const p = muatGambar.load(gambar, () => { if (siap && diamkah()) gambarDiam() }); p.colorSpace = SRGBColorSpace; p.anisotropy = 8
    buat(new PlaneGeometry(17.2, 15.44), new MeshStandardMaterial({ map: p, roughness: .6 }), 0, 0, .72, q).castShadow = false; return q
  }
  const taruh = (o, x, y, z) => { o.g.position.x += x; o.g.position.y += y; o.g.position.z += z; const u = o.u.titik.value; u.x += x; u.y += y; u.z += z }

  /* Tiap bagian: grup, kotak pandang [lebar, tinggi, tengah], lampu [arah, tinggi, warna], gerak(t sejak mulai, dt, t, arah botol) */
  const S = [], ruangBaru = f => { const g = new Group(); adegan.add(g); S.push({ g, ...f(g) }) }
  const geser = (m, dy, k) => { m.userData.y ??= m.position.y; m.position.y = m.userData.y + dy * (1 - k) }

  ruangBaru(g => {   // Beranda
    const utama = botol(); g.add(utama.g)
    const a = lengkung(24, 25.4, 2.5, 2.4, W.pink, 0, 0, -9, g), b = lengkung(18.4, 21.6, 1.9, 2.4, W.langit, 0, 0, -6.4, g), c = tabung(9.4, 3, W.krem, 0, 0, 0, g), lain = [botol('seruput'), botol('kunyah')]; lain.forEach(o => g.add(o.g))
    const d = kotak(6, 1.6, 6, W.kuning, 12.6, 0, 1.5, g), e = kotak(4.4, 3.4, 4.4, W.biru, 14.2, 0, -3.6, g), bola = mata(2, null, 12.6, 3.6, 1.5, g)
    const f1 = tabung(2.6, 5.4, W.kuning, -13.2, 0, -1, g), h = mata(2.7, W.biru, -13.2, 7.9, -1, g)
    const kc = pelompat(kacang(46, (q, i) => { let x, z; do { x = (acak() - .5) * 31; z = 2 + acak() * 10 } while (Math.hypot(x, z) < 10.2 || x > 8 && z < 5.4); q.position.set(x, .32, z) }, g)); let turun = 0, lompatan = 0
    return { utama, kotak: [32, 28, 11.6], lampu: [-42, 42, '#ffe9c8'], gerak(m, dt, t, h1) {
      ;[a, b].forEach((x, i) => geser(x, -26, pental((m - i * .1) / .75))); [c, d, e, f1, h].forEach((x, i) => geser(x, -7, pental((m - .15 - i * .06) / .6)))
      geser(bola, 16, halus(.2, .75, m))
      if (m < .1) { turun = 0; lompatan = 0 }
      if (!turun && m > .6) { turun = 1; kc.loncat(17); utama.lsx += 5 }
      /* bola melompat bolak-balik antara dua tangga */
      const u = Math.max(0, m - 1.6) / 2.6, ke2 = Math.floor(u) % 2, f = u % 1, w = jepit(f / .32), k1 = ke2 ? 1 - w : w
      if (m > 1.6 && !tenang.matches) {
        if (Math.floor(u) !== lompatan && w > .98) { lompatan = Math.floor(u); kc.loncat(7) }
        bola.position.set(campur(12.6, 14.2, k1), campur(3.6, 5.4, k1) + Math.sin(w * Math.PI) * 5 + Math.abs(Math.sin(jepit((f - .32) / .18) * Math.PI)) * .7, campur(1.5, -3.6, k1)); const g1 = w < 1 ? 0 : (1 - jepit((f - .32) / .08)) * .22; bola.scale.set(1 + g1, 1 - g1, 1 + g1)
      } else bola.position.set(12.6, bola.position.y, 1.5)
      if (utama.ll < 0 && utama.lompat < .4 && utama.ll < -14) kc.loncat(13)
      kc.jalan(dt); d.rotation.y = halus(0, 1, m) * 6.283; f1.rotation.y = 0
      langkah(utama, dt, t, { x: -5.7, kx: 0, jauh: 99, hadap: h1 + .14 }); taruh(utama, 0, 3 + 14 * (1 - halus(.15, .62, m)), 0)
      lain.forEach((o, i) => { langkah(o, dt, t, { x: i * 5.7, kx: 0, jauh: 99, hadap: h1 - i * .14 }); taruh(o, 0, 3 + 14 * (1 - halus(.27 + i * .12, .74 + i * .12, m)), i ? 0 : 1.6) })
    } }
  })

  let hop = [0, 0, 0, 0, 0], benda = [], pilih = 0, giliran = 0
  ruangBaru(g => {   // Isi
    const utama = botol(); g.add(utama.g)
    const piring = buat(new CylinderGeometry(11, 11, 1.2, 96).rotateX(Math.PI / 2), W.kuning, 0, 11, -11, g), pusat = tabung(8.6, 2.2, W.pink, 0, 0, -5.4, g), lain = [botol('seruput'), botol('kunyah')]; lain.forEach(o => g.add(o.g))
    const sinarnya = new Group(); sinarnya.position.z = -13; g.add(sinarnya); for (let i = 0; i < 18; i++) { const a = i / 18 * 6.283, q = kotak(1.5, 3.4, .8, i % 2 ? W.langit : W.pink, 0, 0, 0, sinarnya, .35); q.position.set(Math.sin(a) * 14, Math.cos(a) * 14, 0); q.rotation.z = -a }
    const P = [[-11.4, -.6, 4.6, W.langit], [0, 5.4, 1.6, W.krem], [11.4, -.6, 5.2, W.merah], [-6.2, 4.4, 2.6, W.pink], [6.2, 4.4, 2.8, W.kuning]]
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
    return { utama, kotak: [28, 28, 11.4], lampu: [38, 50, '#fff1d6'], gerak(m, dt, t, h1) {
      const s = sempit ? .74 : 1
      if (!tenang.matches && (giliran += dt) > 2.4) sorotBahan((pilih + 1) % 5)
      geser(piring, -26, pental(m / .7)); sinarnya.position.y = piring.position.y; sinarnya.rotation.z = t * .12; sinarnya.scale.setScalar(pental((m - .3) / .7) || .001); geser(pusat, -4, halus(.05, .4, m))
      benda.forEach((q, i) => { q.position.x = P[i][0] * s; const k = pental((m - .15 - i * .07) / .6); q.scale.y = Math.max(.02, k); q.position.y = tenang.matches ? 0 : -.55 + Math.sin(t * 1.5 + i * 1.26) * .5; hop[i] = Math.max(0, hop[i] - dt / .7); const b = q.userData.b; b.position.y = q.userData.h + Math.sin(hop[i] * Math.PI) * 2.6; b.rotation.y += (pilih === i ? dt * .7 : 0); b.scale.setScalar(campur(b.scale.x, pilih === i ? 1.16 : 1, Math.min(1, dt * 9))) })
      langkah(utama, dt, t, { x: -5.5, kx: 0, jauh: 99, hadap: h1 + .1 }); taruh(utama, 0, 2.2, -4.8); lain.forEach((o, i) => { langkah(o, dt, t, { x: i * 5.5, kx: 0, jauh: 99, hadap: h1 - i * .1 }); taruh(o, 0, 2.2, i ? -4.8 : -4) })
    } }
  })
  /* Bahan disorot bergantian, dan ikut kursor kalau daftarnya ditunjuk */
  const sorotBahan = i => { giliran = 0; pilih = i; hop[i] = 1; bahan.forEach((b, k) => b.classList.toggle('kini', k === i)) }
  bahan.forEach((b, i) => b.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse' && i !== pilih) sorotBahan(i) }))

  const JARAK = 20.4; let teluk = []
  ruangBaru(g => {   // Proses
    const utama = botol('seruput'); g.add(utama.g)
    const jalur = new Group(); g.add(jalur)
    const warna = [[W.biru, W.langit], [W.merah, W.krem], [W.langit, W.biru], [W.pink, W.merah]]
    const kedua = botol()
    teluk = warna.map(([a, b], i) => { const q = new Group(); q.position.x = (i - 1.5) * JARAK; jalur.add(q); lengkung(17, 21, 2.2, 2.4, a, 0, 0, -9, q); if (i > 1) { kotak(13, 14, .8, W.tua, 0, 0, -8.6, q, .1); buat(new CylinderGeometry(6.4, 6.4, .8, 64).rotateX(Math.PI / 2), W.tua, 0, 13.4, -8.6, q) } kotak(14, 1.6, 11, b, 0, 0, 0, q, .5); return q })
    teluk[3].add(utama.g)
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
    return { utama, kotak: [81.6, 26, 11.8], lampu: [-34, 46, '#fff8ea'], gerak(m, dt, t, h1) {
      const diam = tenang.matches, muncul = (c, n) => diam ? 1 : Math.max(.01, pental(c / .5) * (1 - halus(n - .4, n, c)))
      R.forEach(([j, a, f, w], i) => { b.position.set(Math.cos(a + t * .2 * w) * j, 5.15 + Math.sin(t * 4 * w + f) * .28, Math.sin(a + t * .2 * w) * j); b.rotation.set(f + t * w, a, f); b.scale.setScalar(1); b.updateMatrix(); rebus.setMatrixAt(i, b.matrix) }); rebus.instanceMatrix.needsUpdate = true
      uap.forEach((u, i) => { const k = (t * .3 + i / 7) % 1; u.position.set(Math.sin(i * 2.1 + k * 3) * (1.4 + k), 6 + k * 8, Math.cos(i * 3.3) * 1.2); u.scale.setScalar(.4 + k * .8); u.material.opacity = .75 * Math.sin(k * Math.PI) })
      for (let i = 0; i < 26; i++) { const a = i * 2.4 + t * 13, k = (i / 26 + t * .35) % 1, j = 1 + k * .95; b.position.set(Math.cos(a) * j, 4 + k * 4, Math.sin(a) * j); b.rotation.set(a, i, a); b.scale.setScalar(.75); b.updateMatrix(); pecah.setMatrixAt(i, b.matrix) }
      pecah.instanceMatrix.needsUpdate = true; bl.rotation.z = diam ? 0 : Math.sin(t * 60) * .006
      tetes.forEach((x, i) => { const k = (t * .9 + i / 3) % 1; x.position.y = 3 - k * k * 2.2; x.scale.setScalar(.6 + k * .4) })
      const c1 = diam ? 5 : t % 7, lama = jepit(c1 / 5.5) * (1 - halus(6.3, 7, c1)); tampung.scale.y = .4 + lama * 1.5; tampung.position.y = .2 + tampung.scale.y / 2
      const c2 = diam ? 5 : (t + 2.5) % 8, k2 = muncul(c2, 8); kedua.g.scale.setScalar(k2)
      langkah(kedua, dt, t, { x: 0, kx: 0, jauh: 99, hadap: h1, isi: halus(.7, 4.2, c2) * .82, santan: 0, buka: 1 }); taruh(kedua, 0, 2 - 8 * (1 - k2), 0); kedua.tutup.visible = false
      const c3 = diam ? 7 : t % 9, k3 = muncul(c3, 9), tu = halus(.7, 1.2, c3) * (1 - halus(3.6, 4.1, c3)), isi2 = halus(1, 3.7, c3); utama.g.scale.setScalar(k3)
      langkah(utama, dt, t, { x: 0, kx: 0, jauh: 99, hadap: h1, isi: .82 + .18 * isi2, santan: isi2, buka: 1 - halus(4.1, 4.8, c3) }); taruh(utama, 0, 1.6 - 8 * (1 - k3), 0); utama.tutup.visible = c3 > 4.05
      batok.position.set(-3.3 - (1 - tu) * 2, 21.4, 0); batok.rotation.z = -.95 * tu - .1
      kucur.visible = tu > .5; const atas = 20.4, bawah = 1.72 + (.82 + .18 * isi2) * 11.6; kucur.scale.y = atas - bawah; kucur.position.set(-.33, (atas + bawah) / 2, 0)
    } }
  })

  const rak = [], jumlah = { n: 1 }; let koinT = -9; const waktuKini = () => t
  ruangBaru(g => {   // Pesan
    const utama = botol(); g.add(utama.g)
    const meja = new Group(); g.add(meja); kotak(23, 5, 10, W.biru, 0, 0, 0, meja, .5); kotak(24.4, 1, 11.4, W.krem, 0, 5, 0, meja, .4)
    for (let i = 0; i < 5; i++) buat(new CylinderGeometry(1, 1, .3, 48).rotateX(Math.PI / 2), W.kuning, -8.4 + i * 4.2, 2.6, 5.05, meja)
    const kanopi = new Group(); g.add(kanopi)
    for (let i = 0; i < 9; i++) { const x = (i - 4) * 2.9, m = i % 2 ? W.krem : W.merah, p = kotak(2.9, .6, 9, m, x, 25.6, -5.4, kanopi, .1); p.rotation.x = .42; buat(new CylinderGeometry(1.45, 1.45, .6, 40, 1, false, -Math.PI / 2, Math.PI).rotateX(Math.PI / 2), m, x, 24.1, -1.2, kanopi).rotation.z = 0 }
    for (const x of [-11.6, 11.6]) buat(new CylinderGeometry(.35, .35, 26, 24), W.krem, x, 13, -7.5, kanopi)
    const koin = [[-9.6, 0], [-9.3, .5], [-9.7, 1]].map(([x, y]) => buat(new CylinderGeometry(1.15, 1.15, .42, 48), cat('#ffc62e', { roughness: .3, metalness: .3 }), x, 6.2 + y, 3.4, g))
    for (let i = 0; i < 5; i++) { const o = botol(); o.jatuh = 30; o.lj = 0; o.ada = false; g.add(o.g); rak.push(o) }
    const kc = pelompat(kacang(18, q => q.position.set(6 + acak() * 5, 6.32, 2.4 + acak() * 2.6), g))
    const tempat = { 1: [[0, 0]], 2: [[-3.4, 0], [3.4, 0]], 3: [[-6.2, 0], [0, 0], [6.2, 0]] }
    return { utama, kotak: [25.5, 30, 13.4], lampu: [44, 42, '#fff0e0'], gerak(m, dt, t, h1) {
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
  addEventListener('pesanan', e => { jumlah.n = e.detail; koinT = waktuKini(); if (diamkah()) gambarDiam() }); jumlah.n = Number($('.nota output')?.textContent) || 1

  let condong = 0, mauCondong = 0
  ruangBaru(g => {   // Tanya
    const utama = botol('kunyah'); g.add(utama.g)
    const u = [[13, 1.5, W.tua], [10, 3, W.langit], [6.8, 4.5, W.pink]].map(([a, h, m], i) => tabung(a, h, m, 0, 0, -1, g))
    const a = lengkung(11, 19, 2, 2.2, W.kuning, -8.6, 0, -11, g), b = lengkung(11, 23, 2, 2.2, W.merah, 8.2, 0, -11.5, g)
    const besar = new Group(); g.add(besar); besar.position.set(9.6, 1.5, 5.4); const bj = buat(new SphereGeometry(2, 48, 32), cat('#5f9a2a', { roughness: .3 }), 0, 1.9, 0, besar); bj.scale.set(1.3, 1, 1); const hil = buat(new SphereGeometry(.5, 24, 16), W.krem, .3, 3.55, 1, besar); hil.scale.set(1.6, .5, .7); hil.rotation.x = .5
    const bola = mata(1.9, null, -9.6, 3.4, 5, g), kerucut = buat(new ConeGeometry(1.8, 4.4, 48), W.krem, -8.2, 5.2, .6, g)
    return { utama, kotak: [27, 26, 11.2], lampu: [-30, 48, '#ffe2ad'], gerak(m, dt, t, h1) {
      u.forEach((x, i) => geser(x, -8, pental((m - i * .1) / .6))); [a, b].forEach((x, i) => geser(x, -26, pental((m - .1 - i * .1) / .7))); geser(bola, 18, halus(.3, .7, m)); geser(kerucut, 18, halus(.35, .75, m)); geser(besar, 20, halus(.4, .8, m))
      condong += (mauCondong - condong) * Math.min(1, dt * 6); besar.rotation.y = condong * 2; if (!tenang.matches && m > 1) { besar.rotation.z = Math.sin(t * 1.7) * .09; besar.position.x = 9.6 - Math.sin(t * 1.7) * .25; const z = (t % 2.4) / .8; bola.position.y += z < 1 ? Math.sin(z * Math.PI) * 4.5 : z < 1.4 ? Math.sin((z - 1) / .4 * Math.PI) * 1 : 0; kerucut.rotation.z = Math.sin(t * 1.2) * .06 }
      langkah(utama, dt, t, { x: 0, kx: 0, jauh: 99, hadap: h1 - condong * 2.2, miring: .05 + condong }); taruh(utama, 0, 4.5 + 14 * (1 - halus(.15, .6, m)) + Math.abs(condong) * .5, -1)
    } }
  })
  $$('#tanya details').forEach(d => d.addEventListener('toggle', () => { mauCondong = $('#tanya details[open]') ? .13 : 0; if (d.open) S[4].utama.lsx += 5 }))

  ruangBaru(g => {   // Keuntungan: dikocok, dibuka, lalu mulai lagi
    const utama = botol(); g.add(utama.g)
    const lain = [botol('seruput'), botol('kunyah')]; lain.forEach(o => g.add(o.g)); tabung(11, 1.6, W.merah, 0, 0, 0, g); tabung(9.4, 1.4, W.kuning, 0, 1.6, 0, g); lengkung(25, 25.4, 2.5, 2.4, W.biru, 0, 0, -9, g); lengkung(19.4, 21.6, 1.9, 2.4, W.pink, 0, 0, -6.6, g)
    const n = 40, awan = kacang(n, () => {}, g), b = new Object3D(), A = Array.from({ length: n }, (_, i) => [i / n * 6.283, 11.4 + acak() * 1.6, acak() * 6.283, .5 + acak() * .7])
    return { utama, kotak: [27.5, 28.5, 11.8], lampu: [26, 38, '#fff3dc'], gerak(m, dt, t, h1) {
      const diam = tenang.matches, a = t * .32
      A.forEach(([s, j, f, k], i) => { const x = s + a; b.position.set(Math.cos(x) * j, 10 + Math.sin(x) * 3.4 + Math.sin(t * 1.4 + f) * k, Math.sin(x) * j * .8); b.rotation.set(f + t * k, s, f); b.scale.setScalar(1.25); b.updateMatrix(); awan.setMatrixAt(i, b.matrix) }); awan.instanceMatrix.needsUpdate = true
      ;[utama, ...lain].forEach((o, i) => {
        const c = diam ? 0 : (t + i * 3.33) % 10, sisi = i - 1; o.aduk = halus(1.2, 3.2, c) * (1 - halus(7.4, 9.8, c))
        langkah(o, dt, t, { tegak: true, x: sisi * 5.8, kx: 0, jauh: 99, hadap: h1 - sisi * .1, kocok: halus(1, 1.4, c) * (1 - halus(2.9, 3.4, c)) * .7, buka: halus(3.9, 4.6, c) * (1 - halus(6.4, 7.1, c)) * .8 }); taruh(o, 0, 3 + halus(.7, 1, c) * (1 - halus(3.2, 3.7, c)) * 1.6, sisi ? 0 : 1.4)
      })
    } }
  })

  /* Tiga varian: muka stikernya jadi papan besar di belakang botol */
  for (const [v, gambar, tepi, alas, tiang] of [['teguk', mukaTeguk, W.krem, W.pink, W.langit], ['seruput', mukaSeruput, W.krem, W.biru, W.merah], ['kunyah', mukaKunyah, W.krem, W.kuning, W.tua]]) ruangBaru(g => {
    const urut = ['teguk', 'seruput', 'kunyah'].indexOf(v), a = 1, utama = botol(v); g.add(utama.g)
    const p = papan(gambar, tepi, g), alasnya = tabung(4.6, 2.4, alas, 7.2 * a, 0, 3.6, g); kotak(17, 2.2, 5, tiang, -2.6 * a, 0, -4, g, .5)
    const kc = pelompat(kacang(26, q => { let x, z; do { x = (acak() - .5) * 27; z = 1.5 + acak() * 8 } while (Math.hypot(x - 7.2 * a, z - 3.6) < 5.4); q.position.set(x, .32, z) }, g)); let giliran = 0
    return { utama, kotak: [25.4, 24.5, 9.8], lampu: [-24 * a, 44, '#fff1dc'], gerak(m, dt, t, h1) {
      const diam = tenang.matches, n = Math.floor((t + urut * 1.5) / 4.5); if (!diam && n !== giliran) { giliran = n; utama.ll = 22; utama.laju += 6.5; kc.loncat(9) }
      p.position.set(-2.6 * a, 10.3 + (diam ? 0 : Math.sin(t * 1.3 + urut * 2) * .22), -4); p.rotation.set(0, .1 * a + (diam ? 0 : Math.sin(t * .8) * .05), diam ? 0 : Math.sin(t * 1.1 + urut * 2) * .035); kc.jalan(dt)
      langkah(utama, dt, t, { x: 7.2 * a, kx: 0, jauh: 99, hadap: h1 - .12 * a }); taruh(utama, 0, 2.4, 3.6)
    } }
  })

  /* Bidang gambar: satu kanvas per bagian. Di HP, bagian proses memakai satu kanvas kecil per langkah. */
  const bidang = ruang.map((q, i) => ({ c: $(':scope > canvas', q), s: i, set: $('.set', q) }))
  $$('#proses li canvas').forEach((c, i) => bidang.push({ c, s: 2, set: c, langkah: i }))
  let sempit = false, rasio = 1, hemat = 1, W0 = 1, H0 = 1
  function ukur() {
    sempit = innerWidth <= 760; rasio = Math.min(devicePixelRatio, sempit ? 2 : 1.5) * hemat; W0 = H0 = 1
    for (const v of bidang) {
      const a = v.c.getBoundingClientRect(), b = v.set.getBoundingClientRect(); v.w = Math.round(a.width); v.h = Math.round(a.height); if (!v.w || !v.h) { v.w = 0; continue }
      const w = Math.floor(v.w * rasio), h = Math.floor(v.h * rasio); if (v.c.width !== w || v.c.height !== h) { v.c.width = w; v.c.height = h; v.lukis = false }
      W0 = Math.max(W0, v.w); H0 = Math.max(H0, v.h)
      const [bw, bh, by] = v.langkah === undefined ? S[v.s].kotak : [18.5, 25.5, 11.6]
      const p = Math.min(b.height / bh, b.width / (bw * (sempit && v.s === 1 ? .78 : 1)))
      v.jauh = v.h / p / 2 / Math.tan(14 * Math.PI / 180); v.y = by; v.x = v.langkah === undefined ? 0 : (v.langkah - 1.5) * JARAK
      v.gx = v.w / 2 - (b.left - a.left + b.width / 2); v.gy = v.h / 2 - (b.top - a.top + b.height / 2)
    }
    r.setPixelRatio(rasio); r.setSize(W0, H0, false)
    if (siap) diamkah() ? gambarDiam() : bidang.forEach(v => { if (v.tampak && !v.lukis) lukis(v) })
  }

  let t = 0, jeda = false, lx = 0, ly = 0, kx = 0, ky = 0; const diamkah = () => jeda || tenang.matches
  S.forEach((x, i) => { x.m = i || tenang.matches ? 9 : 0; x.utang = 0 })   // hanya beranda yang punya adegan pembuka
  function siapkan(i) {
    const d = ruang[i].dataset, [az, el, c] = S[i].lampu, A = az * Math.PI / 180, E = el * Math.PI / 180, k = kunci.shadow.camera
    S.forEach((x, n) => { x.g.visible = n === i })
    mDinding.color.set(d.dinding); mLantai.color.set(d.lantai); adegan.background.set(d.dinding); isi.groundColor.set(d.lantai).lerp(new Color('#fff'), .55); kunci.color.set(c)
    kunci.position.set(Math.sin(A) * Math.cos(E) * 70, 8 + Math.sin(E) * 70, Math.cos(A) * Math.cos(E) * 70); kunci.target.position.set(0, 8, 0)
    /* Kekuatan lampu dihitung supaya dinding yang terang sama dengan warna aslinya */
    kunci.intensity = Math.min(3.4, (Math.PI - .94 - isi.intensity * .86) / (Math.cos(E) * Math.cos(A)))
    const l = i === 2 ? 48 : 30; if (k.right !== l) { k.left = -l; k.right = l; k.updateProjectionMatrix() }
  }
  const sikap = (v, dekat = 0) => {
    kamera.aspect = v.w / v.h; kamera.setViewOffset(v.w, v.h, v.gx, v.gy, v.w, v.h)
    kamera.position.set(v.x + kx * 6 + dekat * 16, v.y + v.jauh * .13 - ky * 2.5 + dekat * 5, v.jauh * (1 - dekat * .16)); kamera.lookAt(v.x, v.y, 0); kamera.updateMatrixWorld()
  }
  const gerak = (i, dt) => { const x = S[i]; x.m += dt; daftarMata.forEach(([k, turun]) => k.rotation.set(turun + ky * .45, kx * .6, 0)); x.gerak(x.m, dt, t, -.08 + kx * .3 + (diamkah() ? 0 : Math.sin(t * .6) * .06)) }
  function lukis(v) {
    if (!v.w) return
    siapkan(v.s); if (v.s === 2) teluk.forEach((q, k) => { q.visible = v.langkah === undefined || v.langkah === k })
    sikap(v, v.s || tenang.matches ? 0 : 1 - halus(0, 1.1, S[0].m))
    r.setViewport(0, 0, v.w, v.h); r.setScissor(0, 0, v.w, v.h); r.render(adegan, kamera)
    const w = v.c.width, h = v.c.height; (v.x2 ??= v.c.getContext('2d', { alpha: false })).drawImage(kanvas, 0, kanvas.height - h, w, h, 0, 0, w, h); v.lukis = true
  }
  /* Saat dijeda atau gerak dikurangi: hitung sampai tenang, lalu gambar sekali */
  function gambarDiam() { S.forEach((x, i) => { for (let n = 0; n < 40; n++) gerak(i, .03) }); bidang.forEach(lukis) }

  const lihat = new IntersectionObserver(a => { for (const e of a) { const v = bidang.find(v => v.c === e.target); v.tampak = e.isIntersecting; if (v.tampak && !v.lukis && siap) lukis(v) } }, { rootMargin: '250px 0px' })
  bidang.forEach(v => lihat.observe(v.c)); const awas = new ResizeObserver(ukur); ruang.forEach(q => awas.observe(q)); document.fonts?.ready.then(ukur)

  /* Botol bisa diputar dengan ditarik ke samping. Geser naik turun di HP tetap menggulir halaman. */
  const sorot = new Raycaster(), arah = new Vector2(), sentuh = matchMedia('(hover: none)').matches; let pegang = null, px = 0, jejak = 0
  for (const v of bidang) v.c.addEventListener('pointerdown', e => {
    const a = v.c.getBoundingClientRect(); siapkan(v.s); sikap(v); arah.set((e.clientX - a.left) / a.width * 2 - 1, 1 - (e.clientY - a.top) / a.height * 2); sorot.setFromCamera(arah, kamera)
    const semua = []; S[v.s].g.traverse(q => { if (q.userData.o && q.userData.o.g.visible) semua.push(q) })
    pegang = sorot.intersectObjects(semua, false)[0]?.object.userData.o || null; px = e.clientX; jejak = 0
    if (pegang) { pegang.tahan = true; v.c.setPointerCapture(e.pointerId) }
  })
  addEventListener('pointermove', e => {
    if (e.pointerType === 'mouse') { lx = e.clientX / innerWidth * 2 - 1; ly = e.clientY / innerHeight * 2 - 1 }
    if (pegang) { const dx = e.clientX - px; px = e.clientX; jejak += Math.abs(dx); pegang.putar += dx * .011; pegang.laju = dx * .5; pegang.lm -= dx * .02 }
  }, { passive: true })
  const lepas = e => { if (!pegang) return; pegang.tahan = false; if (jejak < 8 && e.type === 'pointerup' && !diamkah()) { pegang.ll = 20; pegang.laju += 8 } pegang = null }
  addEventListener('pointerup', lepas); addEventListener('pointercancel', lepas)

  const tombol = $('[data-jeda]'); tombol.hidden = tenang.matches
  tombol.addEventListener('click', () => { jeda = !jeda; tombol.textContent = jeda ? 'Putar animasi' : 'Jeda animasi' })
  tenang.addEventListener('change', () => { tombol.hidden = tenang.matches; if (tenang.matches) gambarDiam() })

  S.forEach(x => { x.g.visible = true }); ukur(); r.compile(adegan, kamera); siap = true; akar.classList.add('hidup')
  if (uji) { window.__u = { ukur, info: r.info, maju: (i, n) => { for (let k = 0; k < n; k++) { t += .03; gerak(i, .03) } bidang.filter(v => v.s === i).forEach(lukis) } }; return }
  gambarAwal(); function gambarAwal() { S.forEach((_, i) => gerak(i, 0)); if (tenang.matches) gambarDiam() }

  let lama = performance.now(), nomor = 0, rata = 16, hitung = 0
  function jalan(w) {
    requestAnimationFrame(jalan); const asli = w - lama, dt = jepit(asli / 1000, 0, .033); lama = w; if (document.hidden || diamkah() || !dt) return
    t += dt; nomor++
    if (sentuh) { lx = Math.sin(t * .5) * .45; ly = Math.cos(t * .37) * .3 }
    const s = Math.min(1, dt * 4); kx += (lx - kx) * s; ky += (ly - ky) * s
    /* Bagian yang paling terlihat digambar tiap bingkai, sisanya selang-seling */
    const luas = S.map(() => 0), daftar = bidang.filter(v => v.tampak && v.w && (() => { const a = v.c.getBoundingClientRect(), l = Math.min(innerHeight, a.bottom) - Math.max(0, a.top); luas[v.s] += Math.max(0, l); return l > 0 })())
    const kepala = luas.indexOf(Math.max(...luas))
    S.forEach((x, i) => {
      if (!luas[i]) { x.utang = 0; return }
      x.utang += dt; if (i !== kepala && (nomor + i) % 2) return
      gerak(i, x.utang); x.utang = 0; daftar.forEach(v => { if (v.s === i) lukis(v) })
    })
    /* Perangkat yang kewalahan dapat gambar lebih ringan */
    if (asli < 200) rata += (asli - rata) * .04
    if (++hitung > 120 && rata > 30 && hemat > .5) { hemat *= .75; hitung = 0; ukur() }
  }
  requestAnimationFrame(jalan)
}
