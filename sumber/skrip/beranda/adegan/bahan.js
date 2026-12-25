/* Lima bahan di atas alas, disorot bergantian mengikuti daftar di halaman. */
import { ConeGeometry, CylinderGeometry, DoubleSide, Group, LatheGeometry, MeshPhysicalMaterial, SphereGeometry, Vector2 } from 'three'
import { halus, campur, pental } from '../../bantu.js'
import { $$ } from '../../dom.js'

export function adeganBahan(alat) {
  const { langkah, cat, W, bening, buat, kotak, tabung, kacang, botol, taruh, geser, tenang, layar } = alat
  const hop = [0, 0, 0, 0, 0],
    daftar = $$('[data-bahan]')
  let benda = [],
    pilih = 0,
    giliran = 0
  /* Bahan disorot bergantian, dan ikut kursor kalau daftarnya ditunjuk */
  const sorotBahan = i => {
    giliran = 0
    pilih = i
    hop[i] = 1
    daftar.forEach((b, k) => b.classList.toggle('kini', k === i))
  }
  daftar.forEach((b, i) =>
    b.addEventListener('pointerenter', e => {
      if (e.pointerType === 'mouse' && i !== pilih) sorotBahan(i)
    }),
  )

  return g => {
    const utama = botol()
    g.add(utama.g)
    const piring = buat(new CylinderGeometry(11, 11, 1.2, 96).rotateX(Math.PI / 2), W.kuning, 0, 11, -11, g),
      pusat = tabung(8.6, 2.2, W.pink, 0, 0, -5.4, g),
      lain = [botol('seruput'), botol('kunyah')]
    lain.forEach(o => g.add(o.g))
    const sinarnya = new Group()
    sinarnya.position.z = -13
    g.add(sinarnya)
    for (let i = 0; i < 18; i++) {
      const a = (i / 18) * 6.283,
        q = kotak(1.5, 3.4, 0.8, i % 2 ? W.langit : W.pink, 0, 0, 0, sinarnya, 0.35)
      q.position.set(Math.sin(a) * 14, Math.cos(a) * 14, 0)
      q.rotation.z = -a
    }
    const P = [
      [-11.4, -0.6, 4.6, W.langit],
      [0, 5.4, 1.6, W.krem],
      [11.4, -0.6, 5.2, W.merah],
      [-6.2, 4.4, 2.6, W.pink],
      [6.2, 4.4, 2.8, W.kuning],
    ]
    benda = P.map(([x, z, h, m], i) => {
      const q = new Group()
      tabung(2.5, h, m, 0, 0, 0, q)
      const b = new Group()
      b.position.y = h
      q.add(b)
      q.position.set(x, 0, z)
      g.add(q)
      q.userData = { b, h, i }
      return q
    })
    const [air, biji, santan, gula, garam] = benda.map(q => q.userData.b)
    const gelas = p =>
      new LatheGeometry(
        p.map(v => new Vector2(...v)),
        64,
      )
    buat(
      gelas([
        [0, 0.1],
        [1.35, 0.1],
        [1.75, 4.6],
      ]),
      bening('#dff3ff'),
      0,
      0,
      0,
      air,
    )
    buat(
      gelas([
        [0, 0.25],
        [1.25, 0.25],
        [1.55, 3.6],
        [0, 3.6],
      ]),
      new MeshPhysicalMaterial({ color: '#6fbdf0', transparent: true, opacity: 0.62, roughness: 0.04, envMapIntensity: 1.8 }),
      0,
      0,
      0,
      air,
    )
    buat(
      gelas([
        [0, 0],
        [1.2, 0],
        [2.1, 1.1],
        [2.02, 1.15],
        [0, 0.5],
      ]),
      cat('#fffaf0', { side: DoubleSide }),
      0,
      0,
      0,
      biji,
    )
    kacang(
      70,
      (q, i) => {
        const a = i * 2.4,
          k = Math.sqrt(i / 70)
        q.position.set(Math.cos(a) * k * 1.6, 0.95 + (1 - k * k) * 1.25, Math.sin(a) * k * 1.6)
      },
      biji,
    )
    const kel = new Group()
    kel.rotation.x = 0.5
    kel.position.y = 1.75
    santan.add(kel)
    buat(new SphereGeometry(2.15, 48, 24, 0, 6.3, 1.571, 1.571), W.cokelat, 0, 0, 0, kel)
    buat(
      gelas([
        [1.6, -0.5],
        [1.62, 0],
        [2.14, 0],
      ]),
      cat('#fffaf0', { side: DoubleSide }),
      0,
      0.02,
      0,
      kel,
    )
    buat(new CylinderGeometry(1.62, 1.5, 0.1, 48), cat('#fffdf6', { roughness: 0.25 }), 0, -0.32, 0, kel)
    for (const [x, y, z, a] of [
      [-0.85, 0, 0.4, 0.2],
      [0.75, 0, 0.7, -0.3],
      [0.1, 0, -0.9, 0.6],
      [0, 1.25, 0.1, 0.9],
    ]) {
      const k = kotak(1.25, 1.25, 1.25, W.putih, x, y, z, gula, 0.14)
      k.rotation.y = a
    }
    buat(
      gelas([
        [0, 0],
        [1, 0],
        [1.9, 1.3],
        [1.82, 1.34],
        [0, 0.6],
      ]),
      cat('#1f45f0', { side: DoubleSide }),
      0,
      0,
      0,
      garam,
    )
    buat(new ConeGeometry(1.6, 1.5, 48), W.putih, 0, 1.75, 0, garam)
    return {
      utama,
      kotak: [28, 28, 11.4],
      rapat: 0.78,
      lampu: [38, 50, '#fff1d6'],
      gerak(m, dt, t, h1) {
        const s = layar.sempit ? 0.74 : 1
        if (!tenang.matches && (giliran += dt) > 2.4) sorotBahan((pilih + 1) % 5)
        geser(piring, -26, pental(m / 0.7))
        sinarnya.position.y = piring.position.y
        sinarnya.rotation.z = t * 0.12
        sinarnya.scale.setScalar(pental((m - 0.3) / 0.7) || 0.001)
        geser(pusat, -4, halus(0.05, 0.4, m))
        benda.forEach((q, i) => {
          q.position.x = P[i][0] * s
          const k = pental((m - 0.15 - i * 0.07) / 0.6)
          q.scale.y = Math.max(0.02, k)
          q.position.y = tenang.matches ? 0 : -0.55 + Math.sin(t * 1.5 + i * 1.26) * 0.5
          hop[i] = Math.max(0, hop[i] - dt / 0.7)
          const b = q.userData.b
          b.position.y = q.userData.h + Math.sin(hop[i] * Math.PI) * 2.6
          b.rotation.y += pilih === i ? dt * 0.7 : 0
          b.scale.setScalar(campur(b.scale.x, pilih === i ? 1.16 : 1, Math.min(1, dt * 9)))
        })
        langkah(utama, dt, t, { x: -5.5, kx: 0, jauh: 99, hadap: h1 + 0.1 })
        taruh(utama, 0, 2.2, -4.8)
        lain.forEach((o, i) => {
          langkah(o, dt, t, { x: i * 5.5, kx: 0, jauh: 99, hadap: h1 - i * 0.1 })
          taruh(o, 0, 2.2, i ? -4.8 : -4)
        })
      },
    }
  }
}
