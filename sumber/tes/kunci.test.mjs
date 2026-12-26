import assert from 'node:assert/strict'
import { test } from 'node:test'
import { bukaKunci, pasangKunci } from '../skrip/kunci.js'

test('isi yang dikunci hanya terbuka dengan password yang benar', async () => {
  const terkunci = await pasangKunci('Takaran ½ sdt', 'contoh', 1000)
  assert.doesNotMatch(JSON.stringify(terkunci), /Takaran/)
  assert.equal(await bukaKunci(terkunci, 'contoh'), 'Takaran ½ sdt')
  assert.equal(await bukaKunci(terkunci, 'salah'), null)
})
