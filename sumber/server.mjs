/* Server kecil untuk melihat website di komputer sendiri: npm run dev */
import { createServer } from 'node:http'
import { readFile, stat } from 'node:fs/promises'
import { dirname, extname, join, normalize, sep } from 'node:path'
import { fileURLToPath } from 'node:url'

const AKAR = dirname(dirname(fileURLToPath(import.meta.url)))
const JENIS = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.woff2': 'font/woff2',
  '.xml': 'application/xml',
  '.txt': 'text/plain',
}

export function jalankan(port = 5173) {
  return new Promise(siap => {
    const server = createServer(async (minta, jawab) => {
      const alamat = decodeURIComponent(new URL(minta.url, 'http://x').pathname)
      let f = join(AKAR, normalize(alamat)),
        kode = 200
      if (f !== AKAR && !f.startsWith(AKAR + sep)) f = join(AKAR, '404.html')
      if ((await stat(f).catch(() => null))?.isDirectory()) {
        if (!alamat.endsWith('/')) {
          jawab.writeHead(308, { Location: alamat + '/' }).end()
          return
        }
        f = join(f, 'index.html')
      }
      const isi = await readFile(f).catch(() => {
        kode = 404
        return readFile(join(AKAR, '404.html'))
      })
      jawab.writeHead(kode, { 'Content-Type': kode === 404 ? JENIS['.html'] : JENIS[extname(f)] || 'application/octet-stream' }).end(isi)
    }).listen(port, '127.0.0.1', () => siap(server))
  })
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const port = Number(process.env.PORT) || 5173
  await jalankan(port)
  console.log(`http://localhost:${port}`)
}
