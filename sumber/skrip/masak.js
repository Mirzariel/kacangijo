/* Alat di halaman resep setelah kuncinya dibuka: pengatur jumlah botol, tanda langkah selesai, dan timer masak. */
import { $, $$ } from './dom.js'
import { bacaTakaran, tulisTakaran } from './takaran.js'

export function pasangAlatMasak() {
  /* Ubah jumlah botol, semua takaran ikut dihitung */
  const takar = $$('[data-x]').map(e => ({ e, ...bacaTakaran(e.textContent) }))
  let botol = 5
  const tb = $$('[data-porsi]')
  function porsi() {
    $('.porsi output').textContent = botol + ' botol'
    $$('[data-botol]').forEach(e => {
      e.textContent = botol
    })
    for (const t of takar) {
      t.e.textContent = tulisTakaran((t.jumlah * botol) / 5, t.satuan)
      t.e.classList.remove('ubah')
      void t.e.offsetWidth
      t.e.classList.add('ubah')
    }
    $('.banyak').hidden = botol <= 10
    tb[0].disabled = botol <= 5
    tb[1].disabled = botol >= 20
  }
  tb.forEach(b =>
    b.addEventListener('click', () => {
      botol = Math.max(5, Math.min(20, botol + Number(b.dataset.porsi)))
      porsi()
    }),
  )
  tb[0].disabled = true
  $('.porsi').hidden = false

  /* Tandai langkah yang sudah dikerjakan */
  for (const ol of $$('.masak ol')) {
    const cek = [...ol.children].map((li, i) => {
      const b = document.createElement('button')
      b.type = 'button'
      b.className = 'cek'
      b.textContent = i + 1
      b.setAttribute('aria-pressed', false)
      b.setAttribute('aria-label', `Langkah ${i + 1} selesai`)
      b.addEventListener('click', () => {
        b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true')
        ol.parentElement.classList.toggle(
          'selesai',
          cek.every(c => c.getAttribute('aria-pressed') === 'true'),
        )
      })
      li.prepend(b)
      return b
    })
  }

  /* Timer masak. Memakai jam, jadi tetap tepat walau tab sempat ditinggal. */
  const judul = document.title,
    jalan = new Map()
  let suara,
    detak = 0
  const jam = d => `${String(Math.floor(d / 60)).padStart(2, '0')}:${String(d % 60).padStart(2, '0')}`
  function bunyi() {
    if (!suara) return
    for (let i = 0; i < 3; i++) {
      const o = suara.createOscillator(),
        g = suara.createGain(),
        t = suara.currentTime + i * 0.35
      o.frequency.value = 880
      g.gain.setValueAtTime(0.2, t)
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.25)
      o.connect(g).connect(suara.destination)
      o.start(t)
      o.stop(t + 0.26)
    }
  }
  function cekTimer() {
    let dekat = Infinity
    for (const [b, akhir] of jalan) {
      const d = Math.ceil((akhir - Date.now()) / 1000)
      if (d <= 0) {
        jalan.delete(b)
        b.className = 'timer beres'
        b.textContent = 'Waktunya habis'
        bunyi()
      } else {
        b.textContent = jam(d) + ', ketuk untuk berhenti'
        dekat = Math.min(dekat, d)
      }
    }
    document.title = jalan.size ? jam(dekat) + ' ' + judul : judul
    if (!jalan.size) {
      clearInterval(detak)
      detak = 0
    }
  }
  for (const b of $$('.timer')) {
    const m = Number(b.dataset.menit)
    b.hidden = false
    b.addEventListener('click', () => {
      if (b.className !== 'timer') {
        jalan.delete(b)
        b.className = 'timer'
        b.textContent = `Timer ${m} menit`
        cekTimer()
        return
      }
      try {
        suara ||= new AudioContext()
        suara.resume()
      } catch {
        /* Browser tanpa AudioContext: timer tetap jalan, hanya tidak berbunyi */
      }
      jalan.set(b, Date.now() + m * 60000)
      b.className = 'timer jalan'
      detak ||= setInterval(cekTimer, 500)
      cekTimer()
    })
  }
}
