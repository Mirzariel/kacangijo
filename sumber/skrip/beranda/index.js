/* Beranda: tiap bagian punya adegan 3D sendiri. Satu mesin gambar di luar layar melukis semuanya,
   lalu hasilnya disalin ke kanvas tiap bagian, jadi halaman bebas digulir biasa. */
import {
  CanvasTexture,
  Color,
  Group,
  HemisphereLight,
  Mesh,
  MeshLambertMaterial,
  NeutralToneMapping,
  PerspectiveCamera,
  PlaneGeometry,
  Raycaster,
  SRGBColorSpace,
  Scene,
  Vector2,
  WebGLRenderer,
} from 'three'
import mukaKunyah from '../3d/stiker/muka-kunyah.webp'
import mukaSeruput from '../3d/stiker/muka-seruput.webp'
import mukaTeguk from '../3d/stiker/muka-teguk.webp'
import { alatBotol } from '../3d/botol.js'
import { halus, jepit } from '../bantu.js'
import { $, $$, adaWebGL, tenang, uji } from '../dom.js'
import { adeganBahan } from './adegan/bahan.js'
import { adeganLedakan } from './adegan/ledakan.js'
import { adeganPembuka } from './adegan/pembuka.js'
import { adeganPesan } from './adegan/pesan.js'
import { JARAK, adeganProses } from './adegan/proses.js'
import { adeganTanya } from './adegan/tanya.js'
import { adeganTebu } from './adegan/tebu.js'
import { adeganVarian } from './adegan/varian.js'
import { buatAlat } from './alat.js'

const RAD = Math.PI / 180
const LEBAR_HP = 760
const akar = document.documentElement

try {
  mulai()
} catch (e) {
  console.warn(e)
  akar.classList.add('datar') // tanpa WebGL, foto botol biasa yang tampil
}

/* Dinding, lantai, dan lampu yang warnanya diganti untuk tiap bagian */
function buatStudio(adegan, kunci) {
  Object.assign(kunci, { intensity: 2.5, castShadow: true })
  Object.assign(kunci.shadow, { bias: -0.0004, normalBias: 0.06, radius: 5 })
  kunci.shadow.mapSize.set(2048, 2048)
  Object.assign(kunci.shadow.camera, { left: -30, right: 30, top: 34, bottom: -20, near: 10, far: 140 })
  const langit = new HemisphereLight('#fff', '#fff', 1.15)
  const bahanDinding = new MeshLambertMaterial({ toneMapped: false, map: cahayaDinding() })
  const bahanLantai = new MeshLambertMaterial({ toneMapped: false })
  const dinding = new Mesh(new PlaneGeometry(700, 400), bahanDinding)
  const lantai = new Mesh(new PlaneGeometry(700, 200).rotateX(-Math.PI / 2), bahanLantai)
  dinding.position.z = -15
  dinding.receiveShadow = lantai.receiveShadow = true
  adegan.background = new Color()
  adegan.environmentIntensity = 0.42
  adegan.add(kunci.target, langit, dinding, lantai)

  return function atur({ dinding: d, lantai: l }, [arah, tinggi, warna], lebarBayangan) {
    const a = arah * RAD,
      e = tinggi * RAD
    bahanDinding.color.set(d)
    bahanLantai.color.set(l)
    adegan.background.set(d)
    langit.groundColor.set(l).lerp(new Color('#fff'), 0.55)
    kunci.color.set(warna)
    kunci.position.set(Math.sin(a) * Math.cos(e) * 70, 8 + Math.sin(e) * 70, Math.cos(a) * Math.cos(e) * 70)
    kunci.target.position.set(0, 8, 0)
    /* Kekuatan lampu dihitung supaya dinding yang terang sama dengan warna aslinya */
    kunci.intensity = Math.min(3.4, (Math.PI - 0.94 - langit.intensity * 0.86) / (Math.cos(e) * Math.cos(a)))
    const k = kunci.shadow.camera
    if (k.right !== lebarBayangan) {
      k.left = -lebarBayangan
      k.right = lebarBayangan
      k.updateProjectionMatrix()
    }
  }
}

/* Cahaya dinding memusat di belakang panggung */
function cahayaDinding() {
  const c = document.createElement('canvas'),
    x = c.getContext('2d')
  c.width = c.height = 256
  const g = x.createRadialGradient(128, 128, 10, 128, 128, 128)
  g.addColorStop(0, '#fff')
  g.addColorStop(1, '#ebe6e6')
  x.fillStyle = g
  x.fillRect(0, 0, 256, 256)
  const t = new CanvasTexture(c)
  t.colorSpace = SRGBColorSpace
  t.repeat.set(7, 5)
  t.offset.set(-3, -2.13)
  return t
}

function mulai() {
  if (!adaWebGL()) throw new Error('WebGL tidak ada')
  const r = new WebGLRenderer({ antialias: true, powerPreference: 'high-performance' }),
    kanvas = r.domElement
  r.toneMapping = NeutralToneMapping
  r.toneMappingExposure = 1.04
  r.shadowMap.enabled = true
  r.setScissorTest(true)
  kanvas.addEventListener('webglcontextlost', e => {
    e.preventDefault()
    akar.classList.add('datar')
  })
  kanvas.addEventListener('webglcontextrestored', () => location.reload())

  let siap = false,
    jeda = false,
    t = 0
  let sorotX = 0,
    sorotY = 0,
    pandangX = 0,
    pandangY = 0 // arah kursor, dan arah kamera yang mengejarnya
  const diamkah = () => jeda || tenang.matches

  const adegan = new Scene(),
    kamera = new PerspectiveCamera(28, 1, 1, 400)
  const gambarBaruDatang = () => {
    if (siap && diamkah()) gambarDiam()
  }
  const dasar = alatBotol(r, adegan, gambarBaruDatang)
  const atur = buatStudio(adegan, dasar.sinar)
  const alat = buatAlat(dasar, adegan, gambarBaruDatang, tenang),
    { W } = alat

  /* Tiap adegan mengembalikan kotak pandang [lebar, tinggi, tengah], lampu [arah, tinggi, warna],
     dan gerak(waktu sejak mulai, selisih waktu, waktu, arah botol). */
  const daftar = [
    ['beranda', adeganPembuka(alat)],
    ['isi', adeganBahan(alat)],
    ['proses', adeganProses(alat)],
    ['tebu', adeganTebu(alat)],
    ['pesan', adeganPesan(alat)],
    ['tanya', adeganTanya(alat)],
    ['untung', adeganLedakan(alat)],
    ['v-teguk', adeganVarian(alat, { varian: 'teguk', urutan: 0, gambar: mukaTeguk, tepi: W.krem, alas: W.pink, tiang: W.langit })],
    ['v-seruput', adeganVarian(alat, { varian: 'seruput', urutan: 1, gambar: mukaSeruput, tepi: W.krem, alas: W.biru, tiang: W.merah })],
    ['v-kunyah', adeganVarian(alat, { varian: 'kunyah', urutan: 2, gambar: mukaKunyah, tepi: W.krem, alas: W.kuning, tiang: W.tua })],
  ].map(([id, isi], i) => {
    const g = new Group()
    adegan.add(g)
    /* Hanya beranda yang punya adegan pembuka, sisanya mulai dari keadaan jadi */
    return { id, i, g, el: document.getElementById(id), umur: i || tenang.matches ? 9 : 0, utang: 0, ...isi(g) }
  })
  const proses = daftar.find(a => a.id === 'proses')

  /* Bidang gambar: satu kanvas per bagian. Di HP, bagian proses memakai satu kanvas kecil per langkah. */
  const bidang = daftar.map(a => ({ a, c: $(':scope > canvas', a.el), set: $('.set', a.el), langkah: null }))
  $$('#proses li canvas').forEach((c, i) => bidang.push({ a: proses, c, set: c, langkah: i }))

  let hemat = 1
  function ukur() {
    const sempit = (alat.layar.sempit = innerWidth <= LEBAR_HP)
    const rasio = Math.min(devicePixelRatio, sempit ? 2 : 1.5) * hemat
    let lebar = 1,
      tinggi = 1
    for (const v of bidang) {
      const a = v.c.getBoundingClientRect(),
        b = v.set.getBoundingClientRect()
      v.w = Math.round(a.width)
      v.h = Math.round(a.height)
      if (!v.w || !v.h) {
        v.w = 0
        continue
      }
      const w = Math.floor(v.w * rasio),
        h = Math.floor(v.h * rasio)
      if (v.c.width !== w || v.c.height !== h) {
        v.c.width = w
        v.c.height = h
        v.terlukis = false
      }
      lebar = Math.max(lebar, v.w)
      tinggi = Math.max(tinggi, v.h)
      const [kw, kh, ky] = v.langkah === null ? v.a.kotak : [18.5, 25.5, 11.6]
      const skala = Math.min(b.height / kh, b.width / (kw * ((sempit && v.a.rapat) || 1)))
      v.jauh = v.h / skala / 2 / Math.tan(14 * RAD)
      v.x = v.langkah === null ? 0 : (v.langkah - 1.5) * JARAK
      v.y = ky
      v.geserX = v.w / 2 - (b.left - a.left + b.width / 2)
      v.geserY = v.h / 2 - (b.top - a.top + b.height / 2)
    }
    r.setPixelRatio(rasio)
    r.setSize(lebar, tinggi, false)
    if (!siap) return
    if (diamkah()) gambarDiam()
    else for (const v of bidang) if (v.tampak && !v.terlukis) lukis(v)
  }

  function arahkan(v, dekat = 0) {
    kamera.aspect = v.w / v.h
    kamera.setViewOffset(v.w, v.h, v.geserX, v.geserY, v.w, v.h)
    const g = v.a.guncang || 0
    kamera.position.set(
      v.x + pandangX * 6 + dekat * 16 + Math.sin(t * 71) * g,
      v.y + v.jauh * 0.13 - pandangY * 2.5 + dekat * 5 + Math.cos(t * 83) * g,
      v.jauh * (1 - dekat * 0.16),
    )
    kamera.lookAt(v.x, v.y, 0)
    kamera.updateMatrixWorld()
  }

  function siapkan(v) {
    for (const a of daftar) a.g.visible = a === v.a
    atur(v.a.el.dataset, v.a.lampu, v.a === proses ? 48 : 30)
    if (v.a === proses)
      proses.teluk.forEach((q, i) => {
        q.visible = v.langkah === null || v.langkah === i
      })
  }

  function lukis(v) {
    if (!v.w) return
    siapkan(v)
    arahkan(v, v.a.i || tenang.matches ? 0 : 1 - halus(0, 1.1, v.a.umur))
    r.setViewport(0, 0, v.w, v.h)
    r.setScissor(0, 0, v.w, v.h)
    r.render(adegan, kamera)
    const { width: w, height: h } = v.c
    v.x2 ??= v.c.getContext('2d', { alpha: false })
    v.x2.drawImage(kanvas, 0, kanvas.height - h, w, h, 0, 0, w, h)
    v.terlukis = true
  }

  function gerak(a, dt) {
    a.umur += dt
    for (const [bola, turun] of alat.daftarMata) bola.rotation.set(turun + pandangY * 0.45, pandangX * 0.6, 0)
    a.gerak(a.umur, dt, t, -0.08 + pandangX * 0.3 + (diamkah() ? 0 : Math.sin(t * 0.6) * 0.06))
  }

  /* Saat dijeda atau gerak dikurangi: hitung sampai tenang, lalu gambar sekali */
  function gambarDiam() {
    for (const a of daftar) for (let n = 0; n < 40; n++) gerak(a, 0.03)
    bidang.forEach(lukis)
  }

  const pengintai = new IntersectionObserver(
    a => {
      for (const e of a) {
        const v = bidang.find(v => v.c === e.target)
        v.tampak = e.isIntersecting
        if (v.tampak && !v.terlukis && siap) lukis(v)
      }
    },
    { rootMargin: '250px 0px' },
  )
  bidang.forEach(v => pengintai.observe(v.c))
  const pengukur = new ResizeObserver(ukur)
  daftar.forEach(a => pengukur.observe(a.el))
  document.fonts?.ready.then(ukur)
  addEventListener('pesanan', () => {
    if (diamkah()) gambarDiam()
  })

  pasangTarikan()
  pasangJeda()

  for (const a of daftar) a.g.visible = true
  ukur()
  r.compile(adegan, kamera)
  siap = true
  if (uji) {
    window.__beranda = {
      ukur,
      daftar: daftar.map(a => a.id),
      maju(id, n) {
        const a = daftar.find(a => a.id === id)
        for (let i = 0; i < n; i++) {
          t += 0.03
          gerak(a, 0.03)
        }
        bidang.filter(v => v.a === a).forEach(lukis)
      },
    }
    return
  }
  daftar.forEach(a => gerak(a, 0))
  if (tenang.matches) gambarDiam()
  putar()

  /* Botol bisa diputar dengan ditarik ke samping. Geser naik turun di HP tetap menggulir halaman. */
  function pasangTarikan() {
    const sinar = new Raycaster(),
      titik = new Vector2()
    let pegang = null,
      x0 = 0,
      jejak = 0
    for (const v of bidang)
      v.c.addEventListener('pointerdown', e => {
        const k = v.c.getBoundingClientRect(),
          botol = []
        siapkan(v)
        arahkan(v)
        titik.set(((e.clientX - k.left) / k.width) * 2 - 1, 1 - ((e.clientY - k.top) / k.height) * 2)
        sinar.setFromCamera(titik, kamera)
        v.a.g.traverse(q => {
          if (q.userData.o?.g.visible) botol.push(q)
        })
        pegang = sinar.intersectObjects(botol, false)[0]?.object.userData.o || null
        x0 = e.clientX
        jejak = 0
        if (pegang) {
          pegang.tahan = true
          v.c.setPointerCapture(e.pointerId)
        }
      })
    addEventListener(
      'pointermove',
      e => {
        if (e.pointerType === 'mouse') {
          sorotX = (e.clientX / innerWidth) * 2 - 1
          sorotY = (e.clientY / innerHeight) * 2 - 1
        }
        if (!pegang) return
        const dx = e.clientX - x0
        x0 = e.clientX
        jejak += Math.abs(dx)
        pegang.putar += dx * 0.011
        pegang.laju = dx * 0.5
        pegang.lm -= dx * 0.02
      },
      { passive: true },
    )
    const lepas = e => {
      if (!pegang) return
      pegang.tahan = false
      if (jejak < 8 && e.type === 'pointerup' && !diamkah()) {
        pegang.ll = 20
        pegang.laju += 8
      }
      pegang = null
    }
    addEventListener('pointerup', lepas)
    addEventListener('pointercancel', lepas)
  }

  function pasangJeda() {
    const tombol = $('[data-jeda]')
    tombol.hidden = tenang.matches
    tombol.addEventListener('click', () => {
      jeda = !jeda
      tombol.textContent = jeda ? 'Putar animasi' : 'Jeda animasi'
      akar.classList.toggle('jeda', jeda)
    })
    tenang.addEventListener('change', () => {
      tombol.hidden = tenang.matches
      if (tenang.matches) gambarDiam()
    })
  }

  function putar() {
    const sentuh = matchMedia('(hover: none)').matches
    let lama = performance.now(),
      nomor = 0,
      rata = 16,
      hitung = 0
    requestAnimationFrame(function bingkai(w) {
      requestAnimationFrame(bingkai)
      const asli = w - lama,
        dt = jepit(asli / 1000, 0, 0.033)
      lama = w
      if (document.hidden || diamkah() || !dt) return
      t += dt
      nomor++
      if (sentuh) {
        sorotX = Math.sin(t * 0.5) * 0.45
        sorotY = Math.cos(t * 0.37) * 0.3
      }
      const kejar = Math.min(1, dt * 4)
      pandangX += (sorotX - pandangX) * kejar
      pandangY += (sorotY - pandangY) * kejar

      /* Bagian yang paling terlihat digambar tiap bingkai, sisanya selang-seling */
      const luas = daftar.map(() => 0)
      const terlihat = bidang.filter(v => {
        if (!v.tampak || !v.w) return false
        const k = v.c.getBoundingClientRect(),
          tinggi = Math.min(innerHeight, k.bottom) - Math.max(0, k.top)
        luas[v.a.i] += Math.max(0, tinggi)
        return tinggi > 0
      })
      const utama = luas.indexOf(Math.max(...luas))
      for (const a of daftar) {
        if (!luas[a.i]) {
          a.utang = 0
          continue
        }
        a.utang += dt
        if (a.i !== utama && (nomor + a.i) % 2) continue
        gerak(a, a.utang)
        a.utang = 0
        for (const v of terlihat) if (v.a === a) lukis(v)
      }

      /* Perangkat yang kewalahan dapat gambar lebih ringan */
      if (asli < 200) rata += (asli - rata) * 0.04
      if (++hitung > 120 && rata > 30 && hemat > 0.5) {
        hemat *= 0.75
        hitung = 0
        ukur()
      }
    })
  }
}
