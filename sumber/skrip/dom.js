/* Pintasan DOM yang dipakai semua skrip. */
export const $ = (pilih, induk = document) => induk.querySelector(pilih)
export const $$ = (pilih, induk = document) => [...induk.querySelectorAll(pilih)]
export const tenang = matchMedia('(prefers-reduced-motion: reduce)')
/** ?uji menghentikan putaran animasi supaya tes bisa memajukan waktu sendiri. */
export const uji = new URLSearchParams(location.search).has('uji')
export const adaWebGL = () => Boolean(document.createElement('canvas').getContext('webgl2'))
