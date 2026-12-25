/* Hitungan kecil untuk animasi. */
export const jepit = (x, bawah = 0, atas = 1) => Math.min(atas, Math.max(bawah, x))
export const campur = (a, b, t) => a + (b - a) * t
/** Naik mulus dari 0 ke 1 saat x bergerak dari a ke b. */
export const halus = (a, b, x) => {
  const t = jepit((x - a) / (b - a))
  return t * t * (3 - 2 * t)
}
/** Naik ke 1 dengan sedikit lebihan, seperti pegas. */
export const pental = t => {
  t = jepit(t)
  return t === 0 || t === 1 ? t : 1 + 2.2 * (t - 1) ** 3 + 1.2 * (t - 1) ** 2
}
