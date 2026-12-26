import assert from 'node:assert/strict'
import { test } from 'node:test'
import { bacaTakaran, tulisTakaran } from '../skrip/takaran.js'

test('takaran dibaca lalu ditulis ulang tanpa berubah', () => {
  for (const t of ['7 g', '1.500 ml', '½ sdt']) {
    const { jumlah, satuan } = bacaTakaran(t)
    assert.equal(tulisTakaran(jumlah, satuan), t)
  }
})

test('takaran dikalikan jumlah botol', () => {
  assert.equal(tulisTakaran(0.25 * 3, 'sdt'), '¾ sdt')
  assert.equal(tulisTakaran(0.25 * 4, 'sdt'), '1 sdt')
  assert.equal(tulisTakaran(1.5, 'sdt'), '1 ½ sdt')
  assert.equal(tulisTakaran(500 * 3, 'ml'), '1.500 ml')
})
