/* Satu varian: muka stikernya jadi papan besar di belakang botol. */

export function adeganVarian(alat, { varian: v, urutan, gambar, tepi, alas, tiang }) {
  const { acak, langkah, kotak, tabung, kacang, pelompat, botol, papan, taruh, tenang } = alat

  return g => {
    const utama = botol(v)
    g.add(utama.g)
    const p = papan(gambar, tepi, g)
    tabung(4.6, 2.4, alas, 7.2, 0, 3.6, g)
    kotak(17, 2.2, 5, tiang, -2.6, 0, -4, g, 0.5)
    const kc = pelompat(
      kacang(
        26,
        q => {
          let x, z
          do {
            x = (acak() - 0.5) * 27
            z = 1.5 + acak() * 8
          } while (Math.hypot(x - 7.2, z - 3.6) < 5.4)
          q.position.set(x, 0.32, z)
        },
        g,
      ),
    )
    let giliran = 0
    return {
      utama,
      kotak: [25.4, 24.5, 9.8],
      lampu: [-24, 44, '#fff1dc'],
      gerak(m, dt, t, h1) {
        const diam = tenang.matches,
          n = Math.floor((t + urutan * 1.5) / 4.5)
        if (!diam && n !== giliran) {
          giliran = n
          utama.ll = 22
          utama.laju += 6.5
          kc.loncat(9)
        }
        p.position.set(-2.6, 10.3 + (diam ? 0 : Math.sin(t * 1.3 + urutan * 2) * 0.22), -4)
        p.rotation.set(0, 0.1 + (diam ? 0 : Math.sin(t * 0.8) * 0.05), diam ? 0 : Math.sin(t * 1.1 + urutan * 2) * 0.035)
        kc.jalan(dt)
        langkah(utama, dt, t, { x: 7.2, kx: 0, jauh: 99, hadap: h1 - 0.12 })
        taruh(utama, 0, 2.4, 3.6)
      },
    }
  }
}
