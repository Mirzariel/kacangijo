/* Bagian paling atas: tiga botol turun ke panggung, bola mata melompat di sebelahnya. */
import { jepit, halus, campur, pental } from '../../bantu.js'

export function adeganPembuka(alat) {
  const { acak, langkah, W, kotak, tabung, lengkung, kacang, pelompat, botol, mata, taruh, geser, tenang } = alat

  return g => {
    const utama = botol()
    g.add(utama.g)
    const a = lengkung(24, 25.4, 2.5, 2.4, W.pink, 0, 0, -9, g),
      b = lengkung(18.4, 21.6, 1.9, 2.4, W.langit, 0, 0, -6.4, g),
      c = tabung(9.4, 3, W.krem, 0, 0, 0, g),
      lain = [botol('seruput'), botol('kunyah')]
    lain.forEach(o => g.add(o.g))
    const d = kotak(6, 1.6, 6, W.kuning, 12.6, 0, 1.5, g),
      e = kotak(4.4, 3.4, 4.4, W.biru, 14.2, 0, -3.6, g),
      bola = mata(2, null, 12.6, 3.6, 1.5, g)
    const f1 = tabung(2.6, 5.4, W.kuning, -13.2, 0, -1, g),
      h = mata(2.7, W.biru, -13.2, 7.9, -1, g)
    const kc = pelompat(
      kacang(
        46,
        q => {
          let x, z
          do {
            x = (acak() - 0.5) * 31
            z = 2 + acak() * 10
          } while (Math.hypot(x, z) < 10.2 || (x > 8 && z < 5.4))
          q.position.set(x, 0.32, z)
        },
        g,
      ),
    )
    let turun = 0,
      lompatan = 0
    return {
      utama,
      kotak: [32, 28, 11.6],
      lampu: [-42, 42, '#ffe9c8'],
      gerak(m, dt, t, h1) {
        ;[a, b].forEach((x, i) => geser(x, -26, pental((m - i * 0.1) / 0.75)))
        ;[c, d, e, f1, h].forEach((x, i) => geser(x, -7, pental((m - 0.15 - i * 0.06) / 0.6)))
        geser(bola, 16, halus(0.2, 0.75, m))
        if (m < 0.1) {
          turun = 0
          lompatan = 0
        }
        if (!turun && m > 0.6) {
          turun = 1
          kc.loncat(17)
          utama.lsx += 5
        }
        /* bola melompat bolak-balik antara dua tangga */
        const u = Math.max(0, m - 1.6) / 2.6,
          ke2 = Math.floor(u) % 2,
          f = u % 1,
          w = jepit(f / 0.32),
          k1 = ke2 ? 1 - w : w
        if (m > 1.6 && !tenang.matches) {
          if (Math.floor(u) !== lompatan && w > 0.98) {
            lompatan = Math.floor(u)
            kc.loncat(7)
          }
          bola.position.set(
            campur(12.6, 14.2, k1),
            campur(3.6, 5.4, k1) + Math.sin(w * Math.PI) * 5 + Math.abs(Math.sin(jepit((f - 0.32) / 0.18) * Math.PI)) * 0.7,
            campur(1.5, -3.6, k1),
          )
          const g1 = w < 1 ? 0 : (1 - jepit((f - 0.32) / 0.08)) * 0.22
          bola.scale.set(1 + g1, 1 - g1, 1 + g1)
        } else bola.position.set(12.6, bola.position.y, 1.5)
        if (utama.ll < 0 && utama.lompat < 0.4 && utama.ll < -14) kc.loncat(13)
        kc.jalan(dt)
        d.rotation.y = halus(0, 1, m) * 6.283
        f1.rotation.y = 0
        langkah(utama, dt, t, { x: -5.7, kx: 0, jauh: 99, hadap: h1 + 0.14 })
        taruh(utama, 0, 3 + 14 * (1 - halus(0.15, 0.62, m)), 0)
        lain.forEach((o, i) => {
          langkah(o, dt, t, { x: i * 5.7, kx: 0, jauh: 99, hadap: h1 - i * 0.14 })
          taruh(o, 0, 3 + 14 * (1 - halus(0.27 + i * 0.12, 0.74 + i * 0.12, m)), i ? 0 : 1.6)
        })
      },
    }
  }
}
