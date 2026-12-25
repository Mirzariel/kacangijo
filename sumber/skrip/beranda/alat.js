/* Bahan, bentuk, dan benda yang dipakai bersama oleh semua adegan beranda. */
import {
  Color,
  DoubleSide,
  ExtrudeGeometry,
  Group,
  InstancedMesh,
  LatheGeometry,
  Mesh,
  MeshPhysicalMaterial,
  MeshStandardMaterial,
  Object3D,
  PlaneGeometry,
  SRGBColorSpace,
  Shape,
  SphereGeometry,
  TextureLoader,
  Vector2,
} from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'

export function buatAlat(dasar, adegan, minta, tenang) {
  const { acak, langkah, gk, mk } = dasar
  const layar = { sempit: false } // diisi mesin saat ukuran layar berubah
  const cat = (c, o) => new MeshStandardMaterial({ color: c, roughness: 0.72, ...o })
  const W = {
    krem: cat('#fff4de'),
    merah: cat('#ff431a'),
    kuning: cat('#ffc400'),
    pink: cat('#ff77aa'),
    biru: cat('#1f45f0'),
    langit: cat('#74c8ff'),
    tinta: cat('#1f1816', { roughness: 0.45 }),
    hijau: cat('#5d8f2c'),
    tua: cat('#12894a'),
    putih: cat('#fffdf8'),
    cokelat: cat('#6b3f26', { roughness: 0.95 }),
  }
  const bening = c =>
    new MeshPhysicalMaterial({
      color: c,
      transparent: true,
      opacity: 0.3,
      roughness: 0.06,
      envMapIntensity: 2.4,
      side: DoubleSide,
      depthWrite: false,
    })
  const buat = (g, m, x = 0, y = 0, z = 0, induk) => {
    const q = new Mesh(g, m)
    q.position.set(x, y, z)
    q.castShadow = !m.transparent
    q.receiveShadow = true
    induk?.add(q)
    return q
  }
  const kotak = (w, h, d, m, x, y, z, g, j = 0.25) => buat(new RoundedBoxGeometry(w, h, d, 3, Math.min(j, h / 2.1)), m, x, y + h / 2, z, g)
  const tabung = (a, h, m, x, y, z, g, b = a) => {
    // tepi atas dan bawah sedikit membulat
    const p = [
      [0, 0],
      [b - 0.15, 0],
      [b, 0.15],
      [a, h - 0.15],
      [a - 0.15, h],
      [0, h],
    ].map(v => new Vector2(...v))
    return buat(new LatheGeometry(p, 72), m, x, y, z, g)
  }
  const lengkung = (w, h, tebal, dalam, m, x, y, z, g) => {
    const s = new Shape(),
      a = w / 2,
      b = a - tebal,
      t = h - a
    s.moveTo(-a, 0)
    s.lineTo(-a, t)
    s.absarc(0, t, a, Math.PI, 0, true)
    s.lineTo(a, 0)
    s.lineTo(b, 0)
    s.lineTo(b, t)
    s.absarc(0, t, b, 0, Math.PI, false)
    s.lineTo(-b, 0)
    s.closePath()
    return buat(
      new ExtrudeGeometry(s, {
        depth: dalam,
        bevelEnabled: true,
        bevelSize: 0.14,
        bevelThickness: 0.14,
        bevelSegments: 3,
        curveSegments: 40,
      }),
      m,
      x,
      y,
      z,
      g,
    )
  }
  const kacang = (n, taruh, g) => {
    const m = new InstancedMesh(gk, mk, n),
      b = new Object3D()
    m.castShadow = m.receiveShadow = true
    m.frustumCulled = false
    for (let i = 0; i < n; i++) {
      m.setColorAt(i, new Color().setHSL(0.255 + acak() * 0.035, 0.78 + acak() * 0.14, 0.2 + acak() * 0.1))
      b.scale.setScalar(0.9 + acak() * 0.25)
      b.rotation.set((acak() - 0.5) * 1.5, acak() * 6.3, 0)
      taruh(b, i)
      b.updateMatrix()
      m.setMatrixAt(i, b.matrix)
    }
    g.add(m)
    return m
  }
  /* Kacang di lantai melompat kalau ada yang mendarat di dekatnya */
  const pelompat = m => {
    const a = m.instanceMatrix.array,
      n = m.count,
      y0 = Float32Array.from({ length: n }, (_, i) => a[i * 16 + 13]),
      y = new Float32Array(n),
      v = new Float32Array(n)
    let hidup = false
    return {
      loncat(k) {
        if (tenang.matches) return
        hidup = true
        for (let i = 0; i < n; i++)
          v[i] = Math.max(v[i], (k * (0.45 + acak() * 0.8)) / (1 + Math.hypot(a[i * 16 + 12], a[i * 16 + 14]) * 0.06))
      },
      jalan(dt) {
        if (!hidup) return
        hidup = false
        for (let i = 0; i < n; i++)
          if (v[i] || y[i]) {
            v[i] -= 75 * dt
            y[i] += v[i] * dt
            if (y[i] <= 0) {
              y[i] = 0
              v[i] = v[i] < -8 ? -v[i] * 0.35 : 0
            }
            a[i * 16 + 13] = y0[i] + y[i]
            hidup = true
          }
        m.instanceMatrix.needsUpdate = true
      },
    }
  }
  const botol = (v = 'teguk') => {
    const o = dasar.botol(v, true)
    adegan.remove(o.bayang)
    o.badan.children[0].castShadow = o.badan.children[3].castShadow = true
    o.badan.children[0].receiveShadow = false
    return o
  }
  /* Mata Norman: kelopak turun untuk Teguk, melotot untuk Seruput. Bola matanya mengikuti kursor. */
  const daftarMata = [],
    mMata = cat('#fffaf0', { roughness: 0.22 }),
    mHitam = cat('#17110f', { roughness: 0.18 })
  const mata = (j, kelopak, x, y, z, g) => {
    const q = new Group(),
      k = new Group()
    q.position.set(x, y, z)
    q.add(k)
    g.add(q)
    buat(new SphereGeometry(j, 48, 32), mMata, 0, 0, 0, k)
    buat(new SphereGeometry(j * 1.015, 40, 20, 0, 6.3, 0, 0.56).rotateX(Math.PI / 2), mHitam, 0, 0, 0, k)
    buat(new SphereGeometry(j * 1.03, 24, 12, 0, 6.3, 0, 0.16).rotateX(Math.PI / 2 - 0.3).rotateY(0.26), mMata, 0, 0, 0, k)
    if (kelopak) buat(new SphereGeometry(j * 1.07, 48, 24, 0, 6.3, 0, 1.5).rotateX(0.12), kelopak, 0, 0, 0, q)
    daftarMata.push([k, kelopak ? 0.22 : 0])
    return q
  }
  /* Papan muka, seperti stiker yang dibesarkan */
  const muatGambar = new TextureLoader()
  const papan = (gambar, tepi, g) => {
    const q = new Group()
    g.add(q)
    buat(new RoundedBoxGeometry(18.4, 16.6, 1.4, 4, 0.6), tepi, 0, 0, 0, q)
    const p = muatGambar.load(gambar, minta)
    p.colorSpace = SRGBColorSpace
    p.anisotropy = 8
    buat(new PlaneGeometry(17.2, 15.44), new MeshStandardMaterial({ map: p, roughness: 0.6 }), 0, 0, 0.72, q).castShadow = false
    return q
  }
  const taruh = (o, x, y, z) => {
    o.g.position.x += x
    o.g.position.y += y
    o.g.position.z += z
    const u = o.u.titik.value
    u.x += x
    u.y += y
    u.z += z
  }

  const geser = (m, dy, k) => {
    m.userData.y ??= m.position.y
    m.position.y = m.userData.y + dy * (1 - k)
  }
  return {
    acak,
    langkah,
    cat,
    W,
    bening,
    buat,
    kotak,
    tabung,
    lengkung,
    kacang,
    pelompat,
    botol,
    mata,
    papan,
    taruh,
    geser,
    tenang,
    layar,
    daftarMata,
  }
}
