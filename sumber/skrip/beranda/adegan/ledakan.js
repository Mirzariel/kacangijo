/* Keuntungan: tiap botol dikocok, dibuka, lalu isinya menyembur. Bergantian Teguk, Seruput, Kunyah. */
import { ExtrudeGeometry, InstancedMesh, MeshStandardMaterial, Object3D, Shape, SphereGeometry, TorusGeometry } from 'three'
import { campur, halus, jepit, pental } from '../../bantu.js'

const PUTARAN = 4.6,
  KOCOK = 0.55,
  BUKA = 1.65,
  PULANG = 4 // detik dalam satu putaran
const MULUT = 19.4,
  GRAVITASI = 42
const KACANG = 90,
  TETES = 150

function bintang(jari, dalam, sudut) {
  const s = new Shape()
  for (let i = 0; i < sudut * 2; i++) {
    const a = (i / sudut) * Math.PI,
      j = i % 2 ? dalam : jari * (i % 4 ? 1 : 0.86)
    s[i ? 'lineTo' : 'moveTo'](Math.sin(a) * j, Math.cos(a) * j)
  }
  s.closePath()
  return new ExtrudeGeometry(s, { depth: 0.9, bevelEnabled: true, bevelSize: 0.15, bevelThickness: 0.15, bevelSegments: 2 })
}

export function adeganLedakan(alat) {
  const { acak, langkah, cat, W, buat, tabung, kacang, botol, taruh, tenang } = alat
  const el = document.getElementById('untung')
  /* Halaman ikut berganti: kata di judul menyala dan kartunya melonjak bersamaan dengan ledakan */
  const kabari = fase => {
    if (el.dataset.fase !== fase) el.dataset.fase = fase
  }

  return g => {
    const isi = ['teguk', 'seruput', 'kunyah'].map(v => {
      const o = botol(v)
      g.add(o.g)
      return o
    })
    const luar = buat(bintang(19, 12.4, 15), W.merah, 0, 12.5, -12.6, g)
    const tengah = buat(bintang(14.6, 9.6, 13), W.kuning, 0, 12.5, -11, g)
    const pusat = buat(bintang(10.4, 7.2, 11), W.putih, 0, 12.5, -9.4, g)
    const panggung = tabung(7.6, 1.8, W.merah, 0, 0, 0, g),
      tutup = tabung(6.2, 1.2, W.kuning, 0, 1.8, 0, g)
    const cincin = [0, 1].map(() => buat(new TorusGeometry(1, 0.03, 12, 96), W.krem, 0, 13, -7.6, g))

    /* Lintasan tiap butir sudah ditentukan dari awal, jadi letaknya cukup dihitung dari waktu */
    const lempar = (n, kuat) =>
      Array.from({ length: n }, () => {
        const a = acak() * 6.283,
          k = Math.sqrt(acak())
        return {
          vx: Math.cos(a) * k * 21,
          vz: Math.sin(a) * k * 13 + 6,
          vy: kuat * (0.5 + acak() * 0.55),
          telat: acak() ** 2 * 0.55,
          putar: (acak() - 0.5) * 16,
          besar: 0.7 + acak(),
        }
      })
    const butir = lempar(KACANG, 42),
      percik = lempar(TETES, 40)
    const biji = kacang(KACANG, () => {}, g)
    const tetes = new InstancedMesh(new SphereGeometry(0.42, 16, 12), new MeshStandardMaterial({ roughness: 0.16 }), TETES)
    tetes.castShadow = true
    tetes.frustumCulled = false
    g.add(tetes)
    const putih = cat('#fffdf6').color,
      hijau = cat('#8ed13a').color
    percik.forEach((_, i) => tetes.setColorAt(i, i % 5 < 3 ? putih : hijau))
    const b = new Object3D()

    const semburkan = (awan, daftar, ukuran, sejak, licin) => {
      daftar.forEach((q, i) => {
        const s = sejak - q.telat
        if (s <= 0) b.scale.setScalar(0)
        else {
          const y = MULUT + q.vy * s - (GRAVITASI * s * s) / 2,
            laju = q.vy - GRAVITASI * s
          b.position.set(q.vx * s, y, q.vz * s)
          b.rotation.set(
            licin ? 0 : q.putar * s,
            licin ? 0 : i,
            licin ? Math.atan2(-q.vx, Math.abs(laju) + 4) * Math.sign(laju || 1) : q.putar * s * 0.7,
          )
          const k = q.besar * ukuran * jepit(s / 0.1)
          b.scale.set(k, licin ? k * (1 + Math.min(1.1, Math.abs(laju) * 0.035)) : k, k)
        }
        b.updateMatrix()
        awan.setMatrixAt(i, b.matrix)
      })
      awan.instanceMatrix.needsUpdate = true
    }

    const adegan = {
      utama: isi[0],
      kotak: [31, 31, 13.6],
      lampu: [26, 38, '#fff3dc'],
      guncang: 0,
      gerak(umur, dt, t, hadap) {
        const diam = tenang.matches
        const c = diam ? BUKA + 0.62 : t % PUTARAN,
          giliran = diam ? 0 : Math.floor(t / PUTARAN) % 3
        const sejak = c - BUKA,
          meledak = sejak > 0 ? Math.exp(-sejak * 3.4) : 0
        kabari(c < KOCOK || c > PULANG ? '' : c < BUKA - 0.25 ? 'kocok' : c < BUKA ? 'buka' : 'boom')
        adegan.guncang = diam ? 0 : meledak * 0.55

        const tegang = halus(KOCOK, BUKA, c) * (sejak < 0 ? 1 : 0),
          denyut = 1 + meledak * 0.42 - tegang * 0.16
        luar.rotation.z = t * 0.22
        tengah.rotation.z = -t * 0.3
        pusat.rotation.z = t * 0.4
        luar.scale.setScalar(denyut)
        tengah.scale.setScalar(1 + (denyut - 1) * 1.25)
        pusat.scale.setScalar(1 + (denyut - 1) * 1.5)
        panggung.scale.y = 1 - meledak * 0.3
        tutup.position.y = 1.8 * panggung.scale.y
        cincin.forEach((x, i) => {
          const k = sejak - i * 0.16
          x.visible = k > 0 && k < 0.8
          if (x.visible) x.scale.setScalar(4 + k * 34)
        })

        isi.forEach((o, i) => {
          o.g.visible = i === giliran
          if (!o.g.visible) return
          const muncul = diam ? 1 : pental(c / 0.5) * (1 - halus(PULANG, PUTARAN, c)),
            buka = sejak > 0
          o.aduk = halus(KOCOK, BUKA, c)
          const kocok = halus(KOCOK, KOCOK + 0.35, c) * (1 - halus(BUKA - 0.12, BUKA, c))
          langkah(o, dt, t, { x: 0, kx: 0, jauh: 99, hadap: hadap + (1 - muncul) * 5, kocok, isi: 1 - halus(0, 1.4, sejak) * 0.22 })
          /* Badan botol memendek saat tutupnya lepas, lalu kembali */
          const gepeng = buka ? Math.exp(-sejak * 5) * Math.cos(sejak * 22) * 0.13 : 0
          o.g.scale.set(1 + gepeng, 1 - gepeng, 1 + gepeng)
          if (buka) {
            o.tutup.position.set(sejak * 7, -8 + sejak * 44 - sejak * sejak * 13, sejak * 5)
            o.tutup.rotation.set(sejak * 9, 0, sejak * -7)
          }
          taruh(o, 0, campur(-20, 3, muncul), 0)
        })
        semburkan(biji, butir, 1.7, sejak, false)
        semburkan(tetes, percik, 1.35, sejak, true)
      },
    }
    return adegan
  }
}
