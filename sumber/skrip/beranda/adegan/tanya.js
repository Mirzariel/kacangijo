/* Botol Kunyah di atas panggung, condong saat ada pertanyaan dibuka. */
import { ConeGeometry, Group, SphereGeometry } from 'three'
import { halus, pental } from '../../bantu.js'
import { $, $$ } from '../../dom.js'

export function adeganTanya(alat) {
  const { langkah, cat, W, buat, tabung, lengkung, botol, mata, taruh, geser, tenang } = alat
  let condong = 0,
    mauCondong = 0

  return g => {
    const utama = botol('kunyah')
    g.add(utama.g)
    $$('#tanya details').forEach(d =>
      d.addEventListener('toggle', () => {
        mauCondong = $('#tanya details[open]') ? 0.13 : 0
        if (d.open) utama.lsx += 5
      }),
    )
    const u = [
      [13, 1.5, W.tua],
      [10, 3, W.langit],
      [6.8, 4.5, W.pink],
    ].map(([a, h, m]) => tabung(a, h, m, 0, 0, -1, g))
    const a = lengkung(11, 19, 2, 2.2, W.kuning, -8.6, 0, -11, g),
      b = lengkung(11, 23, 2, 2.2, W.merah, 8.2, 0, -11.5, g)
    const besar = new Group()
    g.add(besar)
    besar.position.set(9.6, 1.5, 5.4)
    const bj = buat(new SphereGeometry(2, 48, 32), cat('#57b81c', { roughness: 0.3 }), 0, 1.9, 0, besar)
    bj.scale.set(1.3, 1, 1)
    const hil = buat(new SphereGeometry(0.5, 24, 16), W.krem, 0.3, 3.55, 1, besar)
    hil.scale.set(1.6, 0.5, 0.7)
    hil.rotation.x = 0.5
    const bola = mata(1.9, null, -9.6, 3.4, 5, g),
      kerucut = buat(new ConeGeometry(1.8, 4.4, 48), W.krem, -8.2, 5.2, 0.6, g)
    return {
      utama,
      kotak: [27, 26, 11.2],
      lampu: [-30, 48, '#ffe2ad'],
      gerak(m, dt, t, h1) {
        u.forEach((x, i) => geser(x, -8, pental((m - i * 0.1) / 0.6)))
        ;[a, b].forEach((x, i) => geser(x, -26, pental((m - 0.1 - i * 0.1) / 0.7)))
        geser(bola, 18, halus(0.3, 0.7, m))
        geser(kerucut, 18, halus(0.35, 0.75, m))
        geser(besar, 20, halus(0.4, 0.8, m))
        condong += (mauCondong - condong) * Math.min(1, dt * 6)
        besar.rotation.y = condong * 2
        if (!tenang.matches && m > 1) {
          besar.rotation.z = Math.sin(t * 1.7) * 0.09
          besar.position.x = 9.6 - Math.sin(t * 1.7) * 0.25
          const z = (t % 2.4) / 0.8
          bola.position.y += z < 1 ? Math.sin(z * Math.PI) * 4.5 : z < 1.4 ? Math.sin(((z - 1) / 0.4) * Math.PI) * 1 : 0
          kerucut.rotation.z = Math.sin(t * 1.2) * 0.06
        }
        langkah(utama, dt, t, { x: 0, kx: 0, jauh: 99, hadap: h1 - condong * 2.2, miring: 0.05 + condong })
        taruh(utama, 0, 4.5 + 14 * (1 - halus(0.15, 0.6, m)) + Math.abs(condong) * 0.5, -1)
      },
    }
  }
}
