/* Halaman khusus owner: resepnya tersimpan terkunci, dan baru terbaca setelah password benar. */
import { $ } from './dom.js'
import { bukaKunci } from './kunci.js'
import { pasangAlatMasak } from './masak.js'

const pintu = $('[data-pintu]'),
  kabar = $('[role=status]', pintu),
  tombol = $('button', pintu),
  sandi = $('input', pintu)
pintu.hidden = false
pintu.addEventListener('submit', async e => {
  e.preventDefault()
  tombol.disabled = true
  kabar.textContent = 'Membuka...'
  try {
    const jawab = await fetch('/assets/resep-terkunci.json')
    if (!jawab.ok) throw new Error(jawab.status)
    const isi = await bukaKunci(await jawab.json(), sandi.value)
    if (isi === null) {
      kabar.textContent = 'Passwordnya salah. Coba lagi.'
      sandi.select()
      return
    }
    $('#konten').innerHTML = isi
    pasangAlatMasak()
    scrollTo(0, 0)
  } catch (galat) {
    console.warn(galat)
    kabar.textContent = 'Resepnya gagal dimuat. Cek internet, lalu coba lagi.'
  } finally {
    tombol.disabled = false
  }
})
