import assert from 'node:assert/strict'
import { test } from 'node:test'
import { alamatAman, angka, hargaSatuan, nomorWa, pesanWa, rupiah, tautanWa, totalHarga, tulisNomor } from '../skrip/pesanan.js'

const HARGA = { teguk: { langsung: 12000, shopeefood: 16000 }, seruput: '12.500', kunyah: { langsung: null } }

test('harga dibaca dari berbagai cara tulis', () => {
  for (const v of [12000, '12000', '12.000', 'Rp12.000']) assert.equal(angka(v), 12000)
  for (const v of [null, undefined, '', 'belum']) assert.equal(angka(v), 0)
  assert.equal(rupiah(12000), 'Rp12.000')
  assert.equal(rupiah(0), 'Harga menyusul')
})

test('harga satuan mengikuti varian dan jalur', () => {
  assert.equal(hargaSatuan(HARGA, 'teguk', 'shopeefood'), 16000)
  assert.equal(hargaSatuan(HARGA, 'seruput', 'langsung'), 12500)
  assert.equal(hargaSatuan(HARGA, 'kunyah', 'langsung'), 0)
  assert.equal(hargaSatuan(undefined, 'teguk', 'langsung'), 0)
})

test('nomor WhatsApp dirapikan ke format internasional', () => {
  for (const v of ['081220743606', '0812-2074-3606', '+62 812 2074 3606', '6281220743606', '81220743606']) assert.equal(nomorWa(v), '6281220743606')
  for (const v of ['', null, '0812']) assert.equal(nomorWa(v), '')
  assert.equal(tulisNomor('6281220743606'), '0812-2074-3606')
})

test('total menjumlahkan semua varian', () => {
  assert.equal(totalHarga(HARGA, { teguk: 2, seruput: 1, kunyah: 0 }, 'langsung'), 36500)
  assert.equal(totalHarga(HARGA, { teguk: 0, seruput: 0, kunyah: 0 }, 'langsung'), 0)
  assert.equal(totalHarga(HARGA, { teguk: 1, kunyah: 1 }, 'langsung'), null, 'harga kosong tidak boleh dihitung nol')
})

test('pesan WhatsApp hanya menyebut varian yang dipilih', () => {
  const pesan = pesanWa({ teguk: 2, seruput: 0, kunyah: 1 }, 36000)
  assert.equal(pesan, 'Halo, aku mau pesan minuman kacang ijo dong\n\nTeguk: 2 botol\nKunyah: 1 botol\nTotal Rp36.000\n\nNama:\nAlamat:')
  assert.equal(new URL(tautanWa('62812', pesan)).searchParams.get('text'), pesan)
})

test('air tebu ikut total dan disebut di sapaan', () => {
  const jumlah = { teguk: 1, tebuLemon: 2 }
  assert.equal(totalHarga({ ...HARGA, tebuLemon: { langsung: 10000 } }, jumlah, 'langsung'), 32000)
  assert.match(pesanWa(jumlah, 32000), /^Halo, aku mau pesan minuman kacang ijo dan air tebu dong\n\nTeguk: 1 botol\nAir tebu Asya lemon: 2 botol/)
  assert.match(pesanWa({ tebuMurni: 1 }, null), /^Halo, aku mau pesan air tebu dong/)
})

test('tautan toko harus https', () => {
  assert.equal(alamatAman(' https://shopee.co.id/norman '), 'https://shopee.co.id/norman')
  for (const v of ['', null, 'shopee.co.id', 'javascript:alert(1)']) assert.equal(alamatAman(v), '')
})
