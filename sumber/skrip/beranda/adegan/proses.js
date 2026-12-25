/* Empat langkah masak: rebus, blender, dinginkan, santan. */
import {
  ConeGeometry,
  CylinderGeometry,
  DoubleSide,
  Group,
  LatheGeometry,
  MeshPhysicalMaterial,
  MeshStandardMaterial,
  Object3D,
  SphereGeometry,
  TorusGeometry,
  Vector2,
} from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import { jepit, halus, pental } from '../../bantu.js'

export const JARAK = 20.4 // jarak antarlangkah

export function adeganProses(alat) {
  const { acak, langkah, cat, W, bening, buat, kotak, tabung, lengkung, kacang, botol, taruh, tenang } = alat

  return g => {
    const utama = botol('seruput')
    g.add(utama.g)
    const jalur = new Group()
    g.add(jalur)
    const warna = [
      [W.biru, W.langit],
      [W.merah, W.krem],
      [W.langit, W.biru],
      [W.pink, W.merah],
    ]
    const kedua = botol()
    const teluk = warna.map(([a, b], i) => {
      const q = new Group()
      q.position.x = (i - 1.5) * JARAK
      jalur.add(q)
      lengkung(17, 21, 2.2, 2.4, a, 0, 0, -9, q)
      if (i > 1) {
        kotak(13, 14, 0.8, W.tua, 0, 0, -8.6, q, 0.1)
        buat(new CylinderGeometry(6.4, 6.4, 0.8, 64).rotateX(Math.PI / 2), W.tua, 0, 13.4, -8.6, q)
      }
      kotak(14, 1.6, 11, b, 0, 0, 0, q, 0.5)
      return q
    })
    teluk[3].add(utama.g)
    /* 1. Panci */
    const panci = new Group()
    panci.position.y = 1.6
    teluk[0].add(panci)
    buat(
      new LatheGeometry(
        [
          [0, 0],
          [4, 0],
          [4.5, 0.5],
          [4.5, 6],
          [4.75, 6.1],
          [4.7, 6.3],
          [4.3, 6.2],
          [4.2, 0.6],
          [0, 0.5],
        ].map(v => new Vector2(...v)),
        72,
      ),
      cat('#ff431a', { roughness: 0.32, side: DoubleSide }),
      0,
      0,
      0,
      panci,
    )
    for (const s of [-1, 1]) {
      const t = buat(new TorusGeometry(1.1, 0.32, 16, 40), W.tinta, s * 4.9, 4.7, 0, panci)
      t.rotation.x = Math.PI / 2
    }
    buat(new CylinderGeometry(4.2, 4.2, 0.1, 64), cat('#7cc22e', { roughness: 0.18 }), 0, 5.1, 0, panci)
    const rebus = kacang(60, q => q.position.set(0, 5, 0), panci),
      R = Array.from({ length: 60 }, () => [Math.sqrt(acak()) * 3.7, acak() * 6.28, acak() * 6.28, 1 + acak()])
    const uap = Array.from({ length: 7 }, () =>
      buat(
        new SphereGeometry(1, 24, 16),
        new MeshStandardMaterial({ color: '#fff', transparent: true, opacity: 0.5, roughness: 1, depthWrite: false }),
        0,
        0,
        0,
        panci,
      ),
    )
    /* 2. Blender dan saringan */
    const bl = new Group()
    bl.position.set(-3, 1.6, -0.4)
    teluk[1].add(bl)
    tabung(2.5, 3.2, W.tinta, 0, 0, 0, bl, 3)
    buat(new CylinderGeometry(0.55, 0.55, 0.4, 32).rotateX(Math.PI / 2), W.kuning, 0, 1.6, 2.75, bl)
    buat(
      new LatheGeometry(
        [
          [1.8, 0],
          [2.7, 8],
        ].map(v => new Vector2(...v)),
        64,
      ),
      bening('#f2fbff'),
      0,
      3.2,
      0,
      bl,
    )
    tabung(2.8, 0.9, W.tinta, 0, 11.2, 0, bl)
    buat(
      new LatheGeometry(
        [
          [0, 0.1],
          [1.7, 0.1],
          [2.3, 5.4],
          [1.4, 4.9],
          [0, 3.9],
        ].map(v => new Vector2(...v)),
        64,
      ),
      cat('#7ccb2a', { roughness: 0.3 }),
      0,
      3.2,
      0,
      bl,
    )
    const pecah = kacang(26, q => q.position.set(0, 6, 0), bl)
    const sr = new Group()
    sr.position.set(4, 1.6, 1.6)
    teluk[1].add(sr)
    buat(
      new LatheGeometry(
        [
          [0, 0.1],
          [1.9, 0.1],
          [2.2, 4],
        ].map(v => new Vector2(...v)),
        64,
      ),
      bening('#f2fbff'),
      0,
      0,
      0,
      sr,
    )
    const tampung = buat(new CylinderGeometry(1.95, 1.85, 1, 48), cat('#a6e05a', { roughness: 0.3 }), 0, 0.7, 0, sr)
    buat(new ConeGeometry(2.7, 3.6, 48, 1, true).rotateX(Math.PI), cat('#fff4de', { side: DoubleSide, roughness: 1 }), 0, 4.9, 0, sr)
    const rim = buat(new TorusGeometry(2.7, 0.2, 16, 64), W.biru, 0, 6.7, 0, sr)
    rim.rotation.x = Math.PI / 2
    buat(new CylinderGeometry(2.45, 1.8, 0.9, 48), cat('#62a822'), 0, 6, 0, sr)
    const tetes = Array.from({ length: 3 }, () => buat(new SphereGeometry(0.24, 16, 12), cat('#a6e05a', { roughness: 0.2 }), 0, 0, 0, sr))
    /* 3. Es */
    const bak = new Group()
    bak.position.y = 1.6
    teluk[2].add(bak)
    buat(
      new LatheGeometry(
        [
          [0, 0],
          [5, 0],
          [5.9, 3],
          [5.6, 3.05],
          [4.8, 0.4],
          [0, 0.4],
        ].map(v => new Vector2(...v)),
        72,
      ),
      cat('#ff77aa', { side: DoubleSide, roughness: 0.4 }),
      0,
      0,
      0,
      bak,
    )
    const es = new MeshPhysicalMaterial({ color: '#d9f1ff', transparent: true, opacity: 0.8, roughness: 0.08, envMapIntensity: 1.7 })
    for (let i = 0; i < 26; i++) {
      const a = i * 2.4,
        j = 3.1 + (i % 3) * 0.75,
        k = buat(new RoundedBoxGeometry(1.45, 1.45, 1.45, 2, 0.2), es, Math.cos(a) * j, 1.5 + (i % 2) * 1.1, Math.sin(a) * j, bak)
      k.rotation.set(i, i * 2, i * 0.7)
      k.castShadow = true
    }
    teluk[2].add(kedua.g)
    /* 4. Santan */
    const batok = new Group()
    teluk[3].add(batok)
    buat(new SphereGeometry(2.6, 48, 24, 0, 6.3, 1.571, 1.571), cat('#6b3f26', { roughness: 0.95, side: DoubleSide }), 0, 0, 0, batok)
    buat(new CylinderGeometry(2.4, 2.3, 0.15, 48), cat('#fffdf6', { roughness: 0.2 }), 0, -0.35, 0, batok)
    buat(new TorusGeometry(2.45, 0.2, 16, 64).rotateX(Math.PI / 2), W.putih, 0, 0, 0, batok)
    const kucur = buat(new CylinderGeometry(0.26, 0.2, 1, 24), cat('#fffdf6', { roughness: 0.2 }), 0, 0, 0, teluk[3]),
      b = new Object3D()
    return {
      utama,
      teluk,
      kotak: [81.6, 26, 11.8],
      lampu: [-34, 46, '#fff8ea'],
      gerak(m, dt, t, h1) {
        const diam = tenang.matches,
          muncul = (c, n) => (diam ? 1 : Math.max(0.01, pental(c / 0.5) * (1 - halus(n - 0.4, n, c))))
        R.forEach(([j, a, f, w], i) => {
          b.position.set(Math.cos(a + t * 0.2 * w) * j, 5.15 + Math.sin(t * 4 * w + f) * 0.28, Math.sin(a + t * 0.2 * w) * j)
          b.rotation.set(f + t * w, a, f)
          b.scale.setScalar(1)
          b.updateMatrix()
          rebus.setMatrixAt(i, b.matrix)
        })
        rebus.instanceMatrix.needsUpdate = true
        uap.forEach((u, i) => {
          const k = (t * 0.3 + i / 7) % 1
          u.position.set(Math.sin(i * 2.1 + k * 3) * (1.4 + k), 6 + k * 8, Math.cos(i * 3.3) * 1.2)
          u.scale.setScalar(0.4 + k * 0.8)
          u.material.opacity = 0.75 * Math.sin(k * Math.PI)
        })
        for (let i = 0; i < 26; i++) {
          const a = i * 2.4 + t * 13,
            k = (i / 26 + t * 0.35) % 1,
            j = 1 + k * 0.95
          b.position.set(Math.cos(a) * j, 4 + k * 4, Math.sin(a) * j)
          b.rotation.set(a, i, a)
          b.scale.setScalar(0.75)
          b.updateMatrix()
          pecah.setMatrixAt(i, b.matrix)
        }
        pecah.instanceMatrix.needsUpdate = true
        bl.rotation.z = diam ? 0 : Math.sin(t * 60) * 0.006
        tetes.forEach((x, i) => {
          const k = (t * 0.9 + i / 3) % 1
          x.position.y = 3 - k * k * 2.2
          x.scale.setScalar(0.6 + k * 0.4)
        })
        const c1 = diam ? 5 : t % 7,
          lama = jepit(c1 / 5.5) * (1 - halus(6.3, 7, c1))
        tampung.scale.y = 0.4 + lama * 1.5
        tampung.position.y = 0.2 + tampung.scale.y / 2
        const c2 = diam ? 5 : (t + 2.5) % 8,
          k2 = muncul(c2, 8)
        kedua.g.scale.setScalar(k2)
        langkah(kedua, dt, t, { x: 0, kx: 0, jauh: 99, hadap: h1, isi: halus(0.7, 4.2, c2) * 0.82, santan: 0, buka: 1 })
        taruh(kedua, 0, 2 - 8 * (1 - k2), 0)
        kedua.tutup.visible = false
        const c3 = diam ? 7 : t % 9,
          k3 = muncul(c3, 9),
          tu = halus(0.7, 1.2, c3) * (1 - halus(3.6, 4.1, c3)),
          isi2 = halus(1, 3.7, c3)
        utama.g.scale.setScalar(k3)
        langkah(utama, dt, t, { x: 0, kx: 0, jauh: 99, hadap: h1, isi: 0.82 + 0.18 * isi2, santan: isi2, buka: 1 - halus(4.1, 4.8, c3) })
        taruh(utama, 0, 1.6 - 8 * (1 - k3), 0)
        utama.tutup.visible = c3 > 4.05
        batok.position.set(-3.3 - (1 - tu) * 2, 21.4, 0)
        batok.rotation.z = -0.95 * tu - 0.1
        kucur.visible = tu > 0.5
        const atas = 20.4,
          bawah = 1.72 + (0.82 + 0.18 * isi2) * 11.6
        kucur.scale.y = atas - bawah
        kucur.position.set(-0.33, (atas + bawah) / 2, 0)
      },
    }
  }
}
