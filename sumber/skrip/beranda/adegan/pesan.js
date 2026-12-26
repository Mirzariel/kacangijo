/* Warung: jumlah botol di meja mengikuti jumlah pesanan. */
import { CylinderGeometry, Group } from 'three'
import { jepit, halus, campur, pental } from '../../bantu.js'
import { $ } from '../../dom.js'
import { SEMUA } from '../../pesanan.js'

const TEMPAT = 6 // paling banyak botol di meja

/* Tiap varian yang dipesan pasti kebagian tempat, sisanya diisi bergiliran */
function susun(jumlah) {
  const sisa = { ...jumlah },
    hasil = []
  while (hasil.length < TEMPAT && Object.values(sisa).some(Boolean)) {
    for (const v in sisa)
      if (sisa[v] && hasil.length < TEMPAT) {
        sisa[v]--
        hasil.push(v)
      }
  }
  return hasil.sort((a, b) => SEMUA.indexOf(a) - SEMUA.indexOf(b))
}

export function adeganPesan(alat) {
  const { acak, langkah, cat, W, buat, kotak, kacang, pelompat, botol, taruh, geser, tenang } = alat
  const rak = []
  let urutan = susun(JSON.parse($('.nota').dataset.pesanan || '{"teguk":1}')),
    koinT = -9,
    baru = false
  addEventListener('pesanan', e => {
    urutan = susun(e.detail)
    baru = true
  })

  return g => {
    const utama = botol()
    utama.ada = false
    utama.jatuh = 30
    g.add(utama.g)
    const meja = new Group()
    g.add(meja)
    kotak(23, 5, 10, W.biru, 0, 0, 0, meja, 0.5)
    kotak(24.4, 1, 11.4, W.krem, 0, 5, 0, meja, 0.4)
    for (let i = 0; i < 5; i++) buat(new CylinderGeometry(1, 1, 0.3, 48).rotateX(Math.PI / 2), W.kuning, -8.4 + i * 4.2, 2.6, 5.05, meja)
    const kanopi = new Group()
    g.add(kanopi)
    for (let i = 0; i < 9; i++) {
      const x = (i - 4) * 2.9,
        m = i % 2 ? W.krem : W.merah,
        p = kotak(2.9, 0.6, 9, m, x, 25.6, -5.4, kanopi, 0.1)
      p.rotation.x = 0.42
      buat(
        new CylinderGeometry(1.45, 1.45, 0.6, 40, 1, false, -Math.PI / 2, Math.PI).rotateX(Math.PI / 2),
        m,
        x,
        24.1,
        -1.2,
        kanopi,
      ).rotation.z = 0
    }
    for (const x of [-11.6, 11.6]) buat(new CylinderGeometry(0.35, 0.35, 26, 24), W.krem, x, 13, -7.5, kanopi)
    const koin = [
      [-9.6, 0],
      [-9.3, 0.5],
      [-9.7, 1],
    ].map(([x, y]) =>
      buat(new CylinderGeometry(1.15, 1.15, 0.42, 48), cat('#ffc400', { roughness: 0.3, metalness: 0.3 }), x, 6.2 + y, 3.4, g),
    )
    for (let i = 0; i < 5; i++) {
      const o = botol()
      o.jatuh = 30
      o.lj = 0
      o.ada = false
      g.add(o.g)
      rak.push(o)
    }
    const kc = pelompat(kacang(18, q => q.position.set(6 + acak() * 5, 6.32, 2.4 + acak() * 2.6), g))
    const tempat = {
      1: [[0, 0]],
      2: [
        [-3.4, 0],
        [3.4, 0],
      ],
      3: [
        [-6.2, 0],
        [0, 0],
        [6.2, 0],
      ],
    }
    return {
      utama,
      kotak: [25.5, 30, 13.4],
      lampu: [44, 42, '#fff0e0'],
      gerak(m, dt, t, h1) {
        if (baru) {
          baru = false
          koinT = t
        }
        geser(meja, -12, pental(m / 0.6))
        geser(kanopi, 22, pental((m - 0.2) / 0.6))
        koin.forEach((k, i) => {
          geser(k, 14, halus(0.4 + i * 0.08, 0.7 + i * 0.08, m))
          const z = jepit((t - koinT) / 0.7 - i * 0.12)
          k.position.y += Math.sin(z * Math.PI) * (4 + i * 1.6)
          k.rotation.x = z * 12.566
        })
        kanopi.children.forEach((k, i) => {
          if (i < 18 && i % 2) k.rotation.x = tenang.matches ? 0 : Math.sin(t * 2.2 + i * 0.45) * 0.13
        })
        kc.jalan(dt)
        const n = urutan.length,
          dep = Math.min(3, n)
        ;[utama, ...rak].forEach((o, i) => {
          const ada = i < n
          if (ada) o.ganti(urutan[i])
          {
            if (ada && !o.ada) {
              o.ada = true
              o.jatuh = 24
              o.lj = 0
            }
            if (!ada && o.ada) {
              o.ada = false
              o.lj = 20
            }
            o.lj += (ada ? -130 : 110) * dt
            o.jatuh += o.lj * dt
            if (ada && o.jatuh < 0) {
              o.jatuh = 0
              if (o.lj < -14) {
                o.lsx += 4
                kc.loncat(14)
              }
              o.lj = o.lj < -14 ? -o.lj * 0.28 : 0
            }
            if (!ada && o.jatuh > 40) {
              o.jatuh = 40
              o.lj = 0
            }
            o.g.visible = o.jatuh < 34
            if (!o.g.visible) return
          }
          const depan = i < dep || (!ada && i < 3),
            [x, z] = depan ? (tempat[Math.max(dep, i + 1)] || tempat[3])[i] : [tempat[3][i - 3][0] + 3.1, -3.6]
          o.tx = o.tx === undefined ? x : campur(o.tx, x, Math.min(1, dt * 9))
          o.tz = o.tz === undefined ? z : campur(o.tz, z, Math.min(1, dt * 9))
          langkah(o, dt, t, { x: o.tx, kx: 0, jauh: 99, hadap: h1 })
          taruh(o, 0, 6 + o.jatuh, n > 3 ? o.tz + (depan ? 2.2 : 0) : o.tz)
        })
      },
    }
  }
}
