/* Air tebu Asya: botol murni dan lemon di depan batang tebu. */
import {
  CanvasTexture,
  CylinderGeometry,
  DoubleSide,
  Group,
  LatheGeometry,
  Mesh,
  PlaneGeometry,
  SRGBColorSpace,
  SphereGeometry,
  Vector2,
} from 'three'

const RUAS = 3.5 // jarak antar buku batang tebu

/* Irisan lemon: kulit, lapisan putih, dan delapan juring */
function gambarLemon() {
  const c = document.createElement('canvas'),
    x = c.getContext('2d')
  c.width = c.height = 256
  x.translate(128, 128)
  for (const [j, warna] of [
    [128, '#ffdc00'],
    [114, '#fff6cf'],
  ]) {
    x.fillStyle = warna
    x.beginPath()
    x.arc(0, 0, j, 0, 7)
    x.fill()
  }
  x.fillStyle = x.strokeStyle = '#ffe640'
  x.lineJoin = 'round'
  x.lineWidth = 12
  for (let i = 0; i < 8; i++) {
    x.beginPath()
    x.moveTo(24, 0)
    x.arc(0, 0, 94, -0.23, 0.23)
    x.closePath()
    x.fill()
    x.stroke()
    x.rotate(Math.PI / 4)
  }
  const t = new CanvasTexture(c)
  t.colorSpace = SRGBColorSpace
  return t
}

/* Sekeliling batang tebu dengan n ruas, menebal di tiap buku */
const sisiTebu = (n, j) => {
  const p = [new Vector2(0, 0)]
  for (let i = 0; i < n; i++)
    for (const [y, k] of [
      [0, 1.1],
      [0.35, 1.1],
      [0.7, 0.96],
      [RUAS / 2, 0.92],
      [RUAS - 0.3, 1],
    ])
      p.push(new Vector2(j * k, i * RUAS + y))
  p.push(new Vector2(j, n * RUAS), new Vector2(0, n * RUAS))
  return p
}

export function adeganTebu(alat) {
  const { acak, langkah, cat, W, buat, tabung, botol, taruh, tenang } = alat
  const mBatang = cat('#b7c63a', { roughness: 0.5 }),
    mBuku = cat('#7c3f63', { roughness: 0.6 }),
    mDaging = cat('#f6efb4'),
    mDaun = cat('#1f8a3c', { side: DoubleSide }),
    mLemon = cat('#ffe00f', { roughness: 0.42 }),
    mIris = cat('#fff', { map: gambarLemon(), roughness: 0.45 })

  const batang = (x, z, n, j, miring, g) => {
    const q = new Group()
    q.position.set(x, 0, z)
    q.userData.miring = miring
    g.add(q)
    buat(new LatheGeometry(sisiTebu(n, j), 40), mBatang, 0, 0, 0, q)
    for (let i = 0; i < n; i++) buat(new CylinderGeometry(j * 1.13, j * 1.13, 0.34, 40), mBuku, 0, i * RUAS + 0.2, 0, q)
    return q
  }
  /* Daun panjang yang melengkung turun */
  const daun = (panjang, lebar, arah, y, q) => {
    const bentuk = new PlaneGeometry(lebar, panjang, 4, 18).translate(0, panjang / 2, 0),
      p = bentuk.attributes.position
    for (let i = 0; i < p.count; i++) {
      const t = p.getY(i) / panjang,
        x = p.getX(i) * Math.sin(Math.PI * Math.min(1, 0.14 + t * 0.86)) ** 0.7
      p.setXYZ(i, x, panjang * (t * 0.92 - t * t * 0.62), panjang * t * t * 0.78 + Math.abs(x) * 0.35)
    }
    bentuk.computeVertexNormals()
    buat(bentuk, mDaun, 0, y, 0, q).rotation.y = arah
  }
  const potongan = (x, z, arah, g) => {
    const q = new Group()
    q.position.set(x, 1.05, z)
    q.rotation.set(0, arah, Math.PI / 2)
    g.add(q)
    buat(new CylinderGeometry(1, 1, 5, 40), mBatang, 0, 0, 0, q)
    buat(new CylinderGeometry(1.08, 1.08, 0.34, 40), mBuku, 0, 0.7, 0, q)
    for (const y of [-2.52, 2.52]) buat(new CylinderGeometry(0.86, 0.86, 0.06, 40), mDaging, 0, y, 0, q)
  }
  const lemonBulat = (x, z, arah, g) => {
    const q = new Group()
    q.position.set(x, 1.45, z)
    q.rotation.y = arah
    g.add(q)
    buat(new SphereGeometry(1.45, 40, 28).scale(1.2, 1, 1), mLemon, 0, 0, 0, q)
    for (const s of [-1, 1]) buat(new SphereGeometry(0.42, 24, 16).scale(1.3, 1, 1), mLemon, s * 1.68, 0, 0, q)
    return q
  }
  const irisan = (j, g) => {
    const q = new Mesh(new CylinderGeometry(j, j, 0.4, 56), [mLemon, mIris, mIris])
    q.castShadow = true
    g.add(q)
    return q
  }
  return g => {
    const rumpun = [
      batang(-10.4, -6.5, 8, 1.15, 0.05, g),
      batang(-6.9, -8, 9, 1.3, -0.03, g),
      batang(-0.4, -8.4, 9, 1.2, 0.03, g),
      batang(6.6, -8, 9, 1.3, 0.05, g),
      batang(10.2, -6.4, 6, 1.1, -0.06, g),
    ]
    for (const [i, y] of [
      [0, 20],
      [1, 15.6],
      [2, 20.4],
      [3, 15.4],
      [4, 18.4],
    ])
      for (let n = 0; n < 3; n++) daun(9 + acak() * 3, 1.5, (n - 1) * 1.15 + (i - 2) * 0.3 + (acak() - 0.5) * 0.4, y, rumpun[i])

    tabung(4.3, 1.4, W.krem, -4.7, 0, 1.4, g)
    tabung(4.3, 3, W.pink, 4.8, 0, 0.4, g)
    const murni = botol('tebuMurni'),
      lemon = botol('tebuLemon')
    g.add(murni.g, lemon.g)
    const iris = irisan(1.9, g)
    iris.position.set(7.6, 4.8, 2.4)
    const lantai = irisan(1.9, g)
    lantai.position.set(1.5, 0.22, 7.2)
    const bulat = [lemonBulat(8.6, 6, 0.5, g), lemonBulat(5.3, 7.6, -0.5, g)]
    potongan(-8.8, 6.4, 0.35, g)
    potongan(-4, 8, -0.2, g)

    let giliran = 0
    return {
      kotak: [27, 25, 9.6],
      lampu: [-30, 44, '#fff3dc'],
      gerak(m, dt, t, h1) {
        const diam = tenang.matches,
          n = Math.floor(t / 2.8)
        if (!diam && n !== giliran) {
          giliran = n
          const o = n % 2 ? lemon : murni
          o.ll = 20
          o.laju += 6.5
        }
        rumpun.forEach((q, i) => {
          q.rotation.z = q.userData.miring + (diam ? 0 : Math.sin(t * 0.9 + i * 1.3) * 0.022)
        })
        langkah(murni, dt, t, { x: -4.7, kx: 0, jauh: 99, hadap: h1 + 0.1 })
        taruh(murni, 0, 1.4, 1.4)
        langkah(lemon, dt, t, { x: 4.8, kx: 0, jauh: 99, hadap: h1 - 0.08 })
        taruh(lemon, 0, 3, 0.4)
        iris.rotation.set(Math.PI / 2 - 0.35, 0, -0.3)
        bulat.forEach((q, i) => {
          q.rotation.z = diam ? 0 : Math.sin(t * 1.4 + i * 2) * 0.1
        })
      },
    }
  }
}
