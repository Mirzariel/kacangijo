/* Botol 3D di halaman produk. */
import { WebGLRenderer, Scene, PerspectiveCamera, Color, Vector2, Object3D, Raycaster, NeutralToneMapping } from 'three'
import { alatBotol } from './3d/botol.js'
import { jepit } from './bantu.js'
import { $$, adaWebGL, tenang, uji } from './dom.js'

function panggung(el) {
  const kanvas = document.createElement('canvas')
  const r = new WebGLRenderer({ canvas: kanvas, antialias: true })
  r.toneMapping = NeutralToneMapping
  r.toneMappingExposure = 1.05
  const adegan = new Scene(),
    kamera = new PerspectiveCamera(28, 1, 1, 300)
  adegan.background = new Color(el.dataset.latar)
  /* Kalau kartu grafisnya mati di tengah jalan, foto botol biasa muncul lagi */
  kanvas.addEventListener('webglcontextlost', () => {
    kanvas.remove()
    el.classList.remove('hidup')
  })
  let kotor = true
  const minta = () => {
    kotor = true
  }

  const { botol, kacang, acak, langkah } = alatBotol(r, adegan, minta)

  function ukuran() {
    const w = el.clientWidth,
      h = el.clientHeight
    if (!w || !h) return 1
    r.setPixelRatio(Math.min(devicePixelRatio, 2))
    r.setSize(w, h, false)
    kamera.aspect = w / h
    minta()
    return w / h
  }
  /* Menggambar hanya saat terlihat di layar */
  function jalankan(gambar) {
    let tampak = false,
      lama = 0,
      id = 0,
      t = 0
    const putar = w => {
      id = tampak && !document.hidden ? requestAnimationFrame(putar) : 0
      const dt = jepit((w - lama) / 1000, 0.001, 0.033)
      lama = w
      if (!tenang.matches) t += dt
      if (gambar(dt, t) || kotor || !tenang.matches) {
        kotor = false
        r.render(adegan, kamera)
      }
    }
    const bangun = () => {
      if (!id && tampak && !document.hidden && !uji) id = requestAnimationFrame(putar)
    }
    new IntersectionObserver(
      ([e]) => {
        tampak = e.isIntersecting
        bangun()
      },
      { rootMargin: '80px' },
    ).observe(el)
    document.addEventListener('visibilitychange', bangun)
    gambar(0.016, 0)
    r.render(adegan, kamera)
    el.append(kanvas)
    el.classList.add('hidup')
    if (uji)
      (window.__produk ||= []).push(n => {
        for (let i = 0; i < n; i++) gambar(0.016, (t += 0.016))
        r.render(adegan, kamera)
      })
  }
  return { el, kanvas, r, adegan, kamera, botol, kacang, acak, langkah, ukuran, jalankan, minta }
}

/* Botol yang dipajang: bisa ditarik, dicolek, dan dikocok lewat tombol */
function pajang(el) {
  const p = panggung(el),
    daftar = el.dataset.botol.split(' ').map(v => p.botol(v, true)),
    n = daftar.length,
    sela = 6.8
  const m = p.kacang(n * 26),
    b = new Object3D(),
    lebar = n * sela + 7
  for (let i = 0; i < n * 26; i++) {
    let x, z
    do {
      x = (p.acak() - 0.5) * lebar * 1.15
      z = -7 + p.acak() * 15
    } while (daftar.some((_, j) => Math.hypot(x - (j - (n - 1) / 2) * sela, z) < 3.4))
    b.position.set(x, 0.3, z)
    b.rotation.set((p.acak() - 0.5) * 1.4, p.acak() * 6.3, 0)
    b.scale.setScalar(0.85 + p.acak() * 0.3)
    b.updateMatrix()
    m.setMatrixAt(i, b.matrix)
  }
  let jauh = 60
  const ukur = () => {
    const a = p.ukuran(),
      tinggi = Math.max(21.5, (lebar - 1) / a)
    jauh = tinggi / 2 / Math.tan((14 * Math.PI) / 180)
    p.kamera.position.set(0, 7.6 + jauh * 0.13, jauh)
    p.kamera.lookAt(0, 7.7, 0)
    p.kamera.updateProjectionMatrix()
  }
  ukur()
  new ResizeObserver(ukur).observe(el)

  const sorot = new Raycaster(),
    arah = new Vector2()
  let pegang = null,
    geser = 0,
    px = 0,
    py = 0,
    lihat = 0,
    kini = 0
  const kena = e => {
    const k = p.kanvas.getBoundingClientRect()
    arah.set(((e.clientX - k.left) / k.width) * 2 - 1, 1 - ((e.clientY - k.top) / k.height) * 2)
    sorot.setFromCamera(arah, p.kamera)
    return sorot.intersectObjects(daftar.map(o => o.badan.children[1]))[0]?.object.userData.o
  }
  p.kanvas.addEventListener('pointerdown', e => {
    pegang = kena(e)
    geser = 0
    px = e.clientX
    py = e.clientY
    if (pegang) {
      pegang.tahan = true
      p.kanvas.setPointerCapture(e.pointerId)
      p.kanvas.classList.add('pegang')
    }
  })
  addEventListener(
    'pointermove',
    e => {
      const k = el.getBoundingClientRect()
      if (e.pointerType === 'mouse') lihat = jepit((e.clientX - k.left - k.width / 2) / innerWidth, -1, 1)
      if (!pegang) return
      const dx = e.clientX - px
      geser += Math.abs(dx) + Math.abs(e.clientY - py)
      px = e.clientX
      py = e.clientY
      pegang.putar += dx * 0.011
      pegang.laju = dx * 0.5
      pegang.lm -= dx * 0.02
      p.minta()
    },
    { passive: true },
  )
  const lepas = e => {
    if (!pegang) return
    pegang.tahan = false
    if (geser < 7 && e.type === 'pointerup' && !tenang.matches) {
      pegang.ll = 20
      pegang.laju += 8
    }
    pegang = null
    p.kanvas.classList.remove('pegang')
  }
  addEventListener('pointerup', lepas)
  addEventListener('pointercancel', lepas)

  /* Tombol sebelum dan sesudah dikocok, di halaman produk */
  let mau = 0
  const tb = $$('[data-kocok]')
  if (n === 1 && tb.length) {
    tb[0].parentElement.hidden = false
    tb.forEach(x =>
      x.addEventListener('click', () => {
        mau = +x.dataset.kocok
        tb.forEach(y => y.setAttribute('aria-pressed', y === x))
        if (tenang.matches) daftar[0].aduk = mau
        p.minta()
      }),
    )
  }
  p.jalankan((dt, t) => {
    kini += ((tenang.matches ? 0 : lihat) - kini) * Math.min(1, dt * 4)
    daftar.forEach((o, i) => {
      let g = 0
      if (o.aduk < mau) {
        o.aduk = Math.min(mau, o.aduk + dt / 1.5)
        g = Math.sin(o.aduk * 3.1416)
      } else if (o.aduk > mau) o.aduk = Math.max(mau, o.aduk - dt * 1.6)
      p.langkah(o, dt, t, {
        x: (i - (n - 1) / 2) * sela,
        kx: 0,
        jauh,
        kocok: g,
        hadap: (n > 1 ? (i ? -0.12 : 0.12) : -0.1) + kini * 0.7 + Math.sin(t * 0.6 + i * 1.7) * 0.06,
      })
    })
    return (
      pegang || daftar.some(o => Math.abs(o.laju) > 0.01 || Math.abs(o.putar % 6.2832) > 0.002 || Math.abs(o.sx) + Math.abs(o.sz) > 0.002)
    )
  })
}

try {
  if (!adaWebGL()) throw new Error('WebGL tidak ada')
  $$('[data-botol]').forEach(pajang)
} catch (e) {
  console.warn(e)
} // tanpa WebGL, gambar botol biasa tetap tampil
