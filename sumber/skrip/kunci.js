/* Mengunci dan membuka teks dengan password: PBKDF2 lalu AES-GCM. Dipakai browser dan sumber/kunci.mjs. */
const PUTARAN = 1_000_000 // sengaja berat, supaya menebak password satu per satu jadi lambat

const keTeks = b => btoa(Array.from(new Uint8Array(b), n => String.fromCharCode(n)).join(''))
const keByte = t => Uint8Array.from(atob(t), h => h.charCodeAt(0))

async function buatKunci(sandi, garam, putaran) {
  const bahan = await crypto.subtle.importKey('raw', new TextEncoder().encode(sandi), 'PBKDF2', false, ['deriveKey'])
  return crypto.subtle.deriveKey(
    { name: 'PBKDF2', hash: 'SHA-256', salt: garam, iterations: putaran },
    bahan,
    { name: 'AES-GCM', length: 256 },
    false,
    ['encrypt', 'decrypt'],
  )
}

export async function pasangKunci(teks, sandi, putaran = PUTARAN) {
  const garam = crypto.getRandomValues(new Uint8Array(16)),
    iv = crypto.getRandomValues(new Uint8Array(12))
  const isi = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, await buatKunci(sandi, garam, putaran), new TextEncoder().encode(teks))
  return { putaran, garam: keTeks(garam), iv: keTeks(iv), isi: keTeks(isi) }
}

/** Isi aslinya, atau null kalau passwordnya salah. */
export async function bukaKunci({ putaran, garam, iv, isi }, sandi) {
  const kunci = await buatKunci(sandi, keByte(garam), putaran)
  try {
    return new TextDecoder().decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: keByte(iv) }, kunci, keByte(isi)))
  } catch (e) {
    if (e.name === 'OperationError') return null
    throw e
  }
}
