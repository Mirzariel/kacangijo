/* Hitungan harga dan pesan WhatsApp. Tidak menyentuh halaman, jadi bisa dites sendiri. */
export const VARIAN = ['teguk', 'seruput', 'kunyah']
/** Air tebu merek Asya, produk terpisah dari kacang ijo. Hilang dari nota kalau harganya dikosongkan. */
export const TEBU = ['tebuMurni', 'tebuLemon']
export const SEMUA = [...VARIAN, ...TEBU]
export const NAMA = {
  teguk: 'Teguk',
  seruput: 'Seruput',
  kunyah: 'Kunyah',
  ketan: 'Ketan hitam',
  tebuMurni: 'Air tebu Asya murni',
  tebuLemon: 'Air tebu Asya lemon',
}
export const MAKS = 99
const sapa = apa => `Halo, aku mau pesan ${apa} dong`
export const SAPAAN = sapa('minuman kacang ijo')
export const TANYA_TEBU = 'Halo, aku mau tanya air tebunya dong. Harganya berapa ya?'

/** '12.000', 'Rp12.000', dan 12000 dibaca sama. Yang kosong jadi 0. */
export const angka = v => Number(String(v ?? '').replace(/\D/g, '')) || 0

export const rupiah = n => (n ? 'Rp' + Math.round(n).toLocaleString('id-ID') : 'Harga menyusul')

/** Harga satu botol. Boleh satu angka untuk semua jalur, atau dibedakan langsung dan shopeefood. */
export function hargaSatuan(harga, varian, jalur) {
  const h = harga?.[varian]
  return angka(h && typeof h === 'object' ? h[jalur] : h)
}

/** 0812..., 62812..., +62 812..., dan 812... jadi 62812.... Nomor yang kependekan dianggap kosong. */
export function nomorWa(teks) {
  const n = String(teks ?? '')
    .replace(/\D/g, '')
    .replace(/^(?:62)?0?/, '62')
  return n.length < 10 ? '' : n
}

export const tulisNomor = wa => ('0' + wa.slice(2)).replace(/(\d{4})(\d{4})(\d+)/, '$1-$2-$3')

/** Total harga. null kalau ada varian yang dipilih tapi harganya belum diisi. */
export function totalHarga(harga, jumlah, jalur) {
  let total = 0
  for (const v of SEMUA)
    if (jumlah[v]) {
      const satu = hargaSatuan(harga, v, jalur)
      if (!satu) return null
      total += satu * jumlah[v]
    }
  return total
}

export function pesanWa(jumlah, total) {
  const pilih = SEMUA.filter(v => jumlah[v])
  const isi = pilih.map(v => `${NAMA[v]}: ${jumlah[v]} botol`)
  const apa = [pilih.some(v => VARIAN.includes(v)) && 'minuman kacang ijo', pilih.some(v => TEBU.includes(v)) && 'air tebu']
  return [sapa(apa.filter(Boolean).join(' dan ')), '', ...isi, ...(total ? [`Total ${rupiah(total)}`] : []), '', 'Nama:', 'Alamat:'].join(
    '\n',
  )
}

export const tautanWa = (wa, pesan) => `https://wa.me/${wa}${pesan ? '?text=' + encodeURIComponent(pesan) : ''}`

/** Hanya alamat https yang dipakai, supaya salah tempel tidak jadi tautan rusak. */
export const alamatAman = url => (/^https:\/\/\S+$/.test(String(url ?? '').trim()) ? url.trim() : '')
