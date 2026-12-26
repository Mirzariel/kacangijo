/* Bentuk, bahan, dan gerak botol Norman. Dipakai beranda dan halaman produk. Ukuran dalam cm. */
import {
  AdditiveBlending,
  BackSide,
  BoxGeometry,
  BufferGeometry,
  CanvasTexture,
  Color,
  DirectionalLight,
  Float32BufferAttribute,
  Group,
  InstancedMesh,
  LatheGeometry,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  PMREMGenerator,
  PlaneGeometry,
  SRGBColorSpace,
  Scene,
  ShaderMaterial,
  SphereGeometry,
  TextureLoader,
  Vector2,
  Vector3,
} from 'three'
import teguk from './stiker/s-teguk.webp'
import seruput from './stiker/s-seruput.webp'
import kunyah from './stiker/s-kunyah.webp'
import tebuMurni from './stiker/s-tebu-murni.webp'
import tebuLemon from './stiker/s-tebu-lemon.webp'

import { campur, jepit } from '../bantu.js'
import { bersantan, buatCairan } from './cairan.js'

export function alatBotol(r, adegan, minta) {
  /* Studio kecil untuk pantulan: ruangan terang dengan tiga lampu kotak */
  {
    const st = new Scene(),
      kotak = (w, h, x, y, z, k) => {
        const m = new Mesh(new BoxGeometry(w, h, 0.1), new MeshBasicMaterial({ color: new Color(k, k, k) }))
        m.position.set(x, y, z)
        m.lookAt(0, 0, 0)
        st.add(m)
      }
    st.add(new Mesh(new BoxGeometry(40, 40, 40), new MeshBasicMaterial({ color: '#b9aeb0', side: BackSide })))
    kotak(5, 18, -11, 4, 8, 9)
    kotak(3, 16, 13, 3, 6, 7)
    kotak(14, 10, 0, 16, 2, 5)
    kotak(4, 14, 10, 4, -12, 6)
    const pm = new PMREMGenerator(r)
    adegan.environment = pm.fromScene(st, 0.015).texture
    pm.dispose()
  }
  const sinar = new DirectionalLight('#fff6e8', 0.75)
  sinar.position.set(-8, 16, 14)
  adegan.add(sinar)

  /* Ukuran botol dalam cm, sama dengan botol di Blender */
  const R = 2.5,
    BADAN = 12.9,
    BAHU = 1.1,
    LEHER = 1.76,
    T = BADAN + BAHU,
    ISI = 11.7
  const v2 = (x, y) => new Vector2(x, y)
  const lengkung = (cx, cy, q, a, b, n = 8) =>
    Array.from({ length: n + 1 }, (_, i) => {
      const s = ((a + ((b - a) * i) / n) * Math.PI) / 180
      return v2(cx + q * Math.cos(s), cy + q * Math.sin(s))
    })
  const bahu = (x0, x1, n = 14) =>
    Array.from({ length: n }, (_, i) => {
      const t = (i + 1) / n
      return v2(campur(x0, x1, t * t * (3 - 2 * t)), BADAN + BAHU * t)
    })
  const gKaca = new LatheGeometry(
    [
      v2(0.001, 0.18),
      v2(1.3, 0.14),
      v2(1.8, 0),
      ...lengkung(R - 0.5, 0.5, 0.5, -90, 0),
      v2(R, BADAN),
      ...bahu(R, LEHER),
      v2(LEHER + 0.18, T + 0.05),
      v2(LEHER + 0.18, T + 0.15),
      v2(LEHER, T + 0.2),
      v2(LEHER, T + 1.7),
    ],
    96,
  )
  const gAir = new LatheGeometry(
    [
      v2(0.001, 0.2),
      v2(1.7, 0.16),
      ...lengkung(R - 0.56, 0.58, 0.46, -90, 0),
      ...Array.from({ length: 13 }, (_, i) => v2(R - 0.1, 1 + (i * (BADAN - 1)) / 12)),
      ...bahu(R - 0.1, LEHER - 0.1),
      v2(LEHER - 0.1, T + 1.2),
      v2(0.001, T + 1.2),
    ],
    72,
  )
  const gTutup = (() => {
    const c = LEHER + 0.24,
      a = T + 1.7
    const g = new LatheGeometry(
      [
        v2(c, T + 0.28),
        v2(c, T + 0.52),
        v2(c - 0.05, T + 0.55),
        v2(c - 0.05, T + 0.6),
        v2(c, T + 0.64),
        v2(c, T + 0.68),
        v2(c, a - 0.1),
        ...lengkung(c - 0.14, a + 0.05, 0.14, 0, 90, 5),
        v2(c - 0.5, a + 0.19),
        v2(c - 0.55, a + 0.16),
        v2(0.001, a + 0.16),
      ],
      288,
    )
    const p = g.attributes.position
    for (let i = 0; i < p.count; i++)
      if (p.getY(i) > T + 0.66 && p.getY(i) < a + 0.08) {
        const k = 1 - 0.045 * (0.5 + 0.5 * Math.cos(Math.atan2(p.getZ(i), p.getX(i)) * 72))
        p.setX(i, p.getX(i) * k)
        p.setZ(i, p.getZ(i) * k)
      }
    g.computeVertexNormals()
    return g
  })()
  const gStiker = (() => {
    const q = R + 0.015,
      n = 48,
      pos = [],
      nor = [],
      uv = [],
      ix = []
    for (let i = 0; i <= n; i++)
      for (const j of [0, 1]) {
        const a = ((i / n - 0.5) * 5) / q
        pos.push(q * Math.sin(a), 2.2 + j * 6, q * Math.cos(a))
        nor.push(Math.sin(a), 0, Math.cos(a))
        uv.push(i / n, j)
      }
    for (let i = 0; i < n; i++) ix.push(2 * i, 2 * i + 2, 2 * i + 3, 2 * i, 2 * i + 3, 2 * i + 1)
    const g = new BufferGeometry()
    g.setIndex(ix)
    g.setAttribute('position', new Float32BufferAttribute(pos, 3))
    g.setAttribute('normal', new Float32BufferAttribute(nor, 3))
    g.setAttribute('uv', new Float32BufferAttribute(uv, 2))
    return g
  })()

  const mTepi = new ShaderMaterial({
    transparent: true,
    depthWrite: false,
    toneMapped: false,
    vertexShader:
      'varying vec3 n,v;void main(){vec4 q=modelViewMatrix*vec4(position,1.);v=-q.xyz;n=normalMatrix*normal;gl_Position=projectionMatrix*q;}',
    fragmentShader:
      'varying vec3 n,v;void main(){float f=1.-abs(dot(normalize(n),normalize(v)));gl_FragColor=vec4(vec3(.30,.22,.22),pow(f,3.)*.42);}',
  })
  const mKilap = new MeshStandardMaterial({
    color: '#000',
    roughness: 0.06,
    metalness: 0,
    transparent: true,
    blending: AdditiveBlending,
    depthWrite: false,
    envMapIntensity: 1.15,
  })
  const mTutup = new MeshStandardMaterial({ color: '#1b1716', roughness: 0.42, envMapIntensity: 0.8 })
  const muat = new TextureLoader(),
    stiker = f => {
      const t = muat.load(f, minta)
      t.colorSpace = SRGBColorSpace
      t.anisotropy = r.capabilities.getMaxAnisotropy()
      return new MeshStandardMaterial({ map: t, transparent: true, roughness: 0.5, envMapIntensity: 0.55 })
    }
  /* Gambar stiker baru dimuat saat variannya dipakai */
  const alamat = { teguk, seruput, kunyah, tebuMurni, tebuLemon },
    mStiker = {},
    stikerVarian = v => (mStiker[v] ??= stiker(alamat[v]))
  /* Bayangan lembut di lantai */
  const mBayang = (() => {
    const c = document.createElement('canvas')
    c.width = c.height = 128
    const g = c.getContext('2d'),
      q = g.createRadialGradient(64, 64, 4, 64, 64, 64)
    q.addColorStop(0, 'rgba(40,10,14,.62)')
    q.addColorStop(0.35, 'rgba(40,10,14,.34)')
    q.addColorStop(1, 'rgba(40,10,14,0)')
    g.fillStyle = q
    g.fillRect(0, 0, 128, 128)
    return new CanvasTexture(c)
  })()
  const gBayang = new PlaneGeometry(1, 1).rotateX(-Math.PI / 2)

  function botol(v, pemeran) {
    const g = new Group(),
      badan = new Group(),
      { m, u, ganti } = buatCairan(v)
    const air = new Mesh(gAir, m),
      tepi = new Mesh(gKaca, mTepi),
      kilap = new Mesh(gKaca, mKilap),
      tutup = new Mesh(gTutup, mTutup)
    const d = new Mesh(gStiker, stikerVarian(v)) // satu stiker, di depan
    air.renderOrder = 1
    d.renderOrder = 2
    tepi.renderOrder = 3
    kilap.renderOrder = 4
    badan.add(air, tepi, kilap, tutup, d)
    for (const x of badan.children) x.position.y = -8 // berputar di tengah badan
    const bayang = new Mesh(gBayang, new MeshBasicMaterial({ map: mBayang, transparent: true, depthWrite: false, toneMapped: false }))
    bayang.renderOrder = -1
    g.add(badan)
    adegan.add(g, bayang)
    const o = {
      v,
      g,
      badan,
      tutup,
      bayang,
      u,
      pemeran,
      isi: 1,
      aduk: 0,
      buka: 0,
      putar: 0,
      laju: 0,
      miring: 0,
      lm: 0,
      lompat: 0,
      ll: 0,
      sx: 0,
      sz: 0,
      lsx: 0,
      lsz: 0,
      px: 0,
      py: 0,
      jatuh: pemeran ? 0 : 40,
      lj: 0,
      ada: pemeran,
    }
    o.ganti = w => {
      if (w !== o.v) {
        o.v = w
        ganti(w)
        d.material = stikerVarian(w)
      }
    }
    tepi.userData.o = o
    return o
  }

  const gk = new SphereGeometry(0.34, 18, 12)
  gk.scale(1.28, 1, 1)
  const mk = new MeshStandardMaterial({ roughness: 0.3, envMapIntensity: 0.6 })
  mk.onBeforeCompile = s => {
    s.vertexShader = s.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vO;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvO=position;')
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vO;').replace(
      '#include <color_fragment>',
      `#include <color_fragment>
      float mt=length(vec2(vO.x*.55,vO.z));if(vO.y>0.)diffuseColor.rgb=mix(vec3(.93,.92,.78),diffuseColor.rgb,smoothstep(.055,.085,mt));`,
    )
  }

  let bibit = 7
  const acak = () => (bibit = (bibit * 16807) % 2147483647) / 2147483647
  function kacang(n) {
    const m = new InstancedMesh(gk, mk, n)
    m.frustumCulled = false
    adegan.add(m)
    for (let i = 0; i < n; i++) m.setColorAt(i, new Color().setHSL(0.255 + acak() * 0.035, 0.78 + acak() * 0.14, 0.2 + acak() * 0.1))
    return m
  }

  /* Satu langkah gerak botol: pegas miring, lompat, dan goyangan isi */
  const nor = new Vector3(),
    V = new Vector3()
  function langkah(o, dt, t, q) {
    if (!o.tahan) {
      o.putar += o.laju * dt
      o.laju *= Math.exp(-2.2 * dt)
      if (Math.abs(o.laju) < 1.2) o.putar += (Math.round(o.putar / 6.2832) * 6.2832 - o.putar) * Math.min(1, dt * 2.2)
    }
    o.lm += (-o.miring * 90 - o.lm * 7) * dt
    o.miring = jepit(o.miring + o.lm * dt, -0.4, 0.4)
    if (o.ll || o.lompat > 0) {
      o.ll -= 90 * dt
      o.lompat += o.ll * dt
      if (o.lompat <= 0) {
        o.lompat = 0
        o.lsx += 3
        o.ll = o.ll < -10 ? -o.ll * 0.3 : 0
      }
    }
    const g = q.kocok || 0
    o.g.position.set(q.x + Math.sin(t * 31) * 0.8 * g, 8 + o.lompat + Math.abs(Math.sin(t * 24)) * 1.6 * g, 0)
    o.badan.rotation.set(0, q.hadap - Math.atan((q.x - q.kx) / q.jauh) + o.putar, o.miring + (q.miring || 0) + Math.sin(t * 27) * 0.2 * g)
    o.lsx += (-o.sx * 130 - o.lsx * 3.2 - o.lm * 9 + Math.sin(t * 29) * 90 * g) * dt
    o.sx = jepit(o.sx + o.lsx * dt, -0.5, 0.5)
    o.lsz += (-o.sz * 110 - o.lsz * 3 + Math.cos(t * 23) * 80 * g + o.laju * 1.5) * dt
    o.sz = jepit(o.sz + o.lsz * dt, -0.35, 0.35)
    const isi = q.isi ?? 1,
      buka = q.buka || 0
    o.tutup.position.set(buka * 4.2 * (q.tegak ? 0 : 1), -8 + buka * 4.6, 0)
    o.tutup.rotation.set(0, buka * 9, -buka * (q.tegak ? 0.25 : 0.7))
    nor.set(-o.sx, 1, -o.sz).normalize()
    o.badan.updateWorldMatrix(true, true)
    o.u.titik.value.copy(V.set(0, 0.12 + isi * (ISI - 0.12) - 8, 0)).applyMatrix4(o.badan.matrixWorld)
    if (isi < 0.02) o.u.titik.value.y -= 30
    o.u.arah.value.copy(nor)
    o.u.santan.value = 2.12 * (q.santan ?? Number(bersantan(o.v)))
    o.u.aduk.value = o.aduk
    o.u.putar.value = o.aduk * 9
    o.bayang.position.set(q.x + 0.4, -0.05, 0.2)
    const lb = 11 * (1 + o.lompat * 0.06)
    o.bayang.scale.set(lb, 1, lb * 0.8)
    o.bayang.material.opacity = jepit(0.85 - o.lompat * 0.06)
  }

  return { botol, kacang, acak, langkah, gk, mk, sinar }
}
