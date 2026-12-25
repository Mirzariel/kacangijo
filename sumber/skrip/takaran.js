/* Membaca dan menulis takaran seperti '110 g' dan '½ sdt'. */
const PECAHAN = { '¼': 0.25, '½': 0.5, '¾': 0.75 }

export function bacaTakaran(teks) {
  const [, jumlah, satuan] = teks.trim().match(/^([\d.]+|[¼½¾]) (.+)$/)
  return { jumlah: PECAHAN[jumlah] ?? Number(jumlah.replace(/\./g, '')), satuan }
}

export function tulisTakaran(jumlah, satuan) {
  const bulat = Math.floor(jumlah),
    pecahan = Object.keys(PECAHAN).find(k => PECAHAN[k] === jumlah - bulat) || ''
  return [(bulat || !pecahan) && bulat.toLocaleString('id-ID'), pecahan, satuan].filter(Boolean).join(' ')
}
