/* Botol 3D Norman. Hasil bundel: ../botol3d.js, dibuat dengan
   npx esbuild botol3d.js --bundle --minify --format=iife --loader:.webp=dataurl --outfile=../botol3d.js */
import {
  WebGLRenderer, Scene, PerspectiveCamera, Color, Group, Mesh, InstancedMesh, LatheGeometry, SphereGeometry, PlaneGeometry,
  BufferGeometry, Float32BufferAttribute, MeshStandardMaterial, MeshBasicMaterial, ShaderMaterial, DoubleSide, AdditiveBlending,
  PMREMGenerator, TextureLoader, CanvasTexture, SRGBColorSpace, NeutralToneMapping, DirectionalLight, Vector2, Vector3, Object3D,
  Raycaster, BoxGeometry, BackSide,
} from 'three'
import ud from './stiker/s-utuh-depan.webp'
import ub from './stiker/s-utuh-belakang.webp'
import ad from './stiker/s-alus-depan.webp'
import ab from './stiker/s-alus-belakang.webp'


const $$ = (s, e = document) => [...e.querySelectorAll(s)]
const jepit = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x))
const halus = (a, b, x) => { const t = jepit((x - a) / (b - a)); return t * t * (3 - 2 * t) }
const campur = (a, b, t) => a + (b - a) * t
const tenang = matchMedia('(prefers-reduced-motion: reduce)')
const uji = new URLSearchParams(location.search).has('uji')

function panggung(el) {
  const kanvas = document.createElement('canvas')
  const r = new WebGLRenderer({ canvas: kanvas, antialias: true })
  r.toneMapping = NeutralToneMapping; r.toneMappingExposure = 1.05
  const adegan = new Scene(), kamera = new PerspectiveCamera(28, 1, 1, 300)
  adegan.background = new Color(el.dataset.latar)
  let kotor = true; const minta = () => { kotor = true }

  /* Studio kecil untuk pantulan: ruangan terang dengan tiga lampu kotak */
  {
    const st = new Scene(), kotak = (w, h, x, y, z, k) => {
      const m = new Mesh(new BoxGeometry(w, h, .1), new MeshBasicMaterial({ color: new Color(k, k, k) })); m.position.set(x, y, z); m.lookAt(0, 0, 0); st.add(m)
    }
    st.add(new Mesh(new BoxGeometry(40, 40, 40), new MeshBasicMaterial({ color: '#b9aeb0', side: BackSide })))
    kotak(5, 18, -11, 4, 8, 9); kotak(3, 16, 13, 3, 6, 7); kotak(14, 10, 0, 16, 2, 5); kotak(4, 14, 10, 4, -12, 6)
    const pm = new PMREMGenerator(r); adegan.environment = pm.fromScene(st, .015).texture; pm.dispose()
  }
  const sinar = new DirectionalLight('#fff6e8', .75); sinar.position.set(-8, 16, 14); adegan.add(sinar)

  /* Ukuran botol dalam cm, sama dengan botol di Blender */
  const R = 2.5, BADAN = 12.9, BAHU = 1.1, LEHER = 1.76, T = BADAN + BAHU, ISI = 11.7
  const v2 = (x, y) => new Vector2(x, y)
  const lengkung = (cx, cy, q, a, b, n = 8) => Array.from({ length: n + 1 }, (_, i) => { const s = (a + (b - a) * i / n) * Math.PI / 180; return v2(cx + q * Math.cos(s), cy + q * Math.sin(s)) })
  const bahu = (x0, x1, n = 14) => Array.from({ length: n }, (_, i) => { const t = (i + 1) / n; return v2(campur(x0, x1, t * t * (3 - 2 * t)), BADAN + BAHU * t) })
  const gKaca = new LatheGeometry([v2(.001, .18), v2(1.3, .14), v2(1.8, 0), ...lengkung(R - .5, .5, .5, -90, 0), v2(R, BADAN), ...bahu(R, LEHER), v2(LEHER + .18, T + .05), v2(LEHER + .18, T + .15), v2(LEHER, T + .2), v2(LEHER, T + 1.7)], 96)
  const gAir = new LatheGeometry([v2(.001, .2), v2(1.7, .16), ...lengkung(R - .56, .58, .46, -90, 0), ...Array.from({ length: 13 }, (_, i) => v2(R - .1, 1 + i * (BADAN - 1) / 12)), ...bahu(R - .1, LEHER - .1), v2(LEHER - .1, T + 1.2), v2(.001, T + 1.2)], 72)
  const gTutup = (() => {
    const c = LEHER + .24, a = T + 1.7
    const g = new LatheGeometry([v2(c, T + .28), v2(c, T + .52), v2(c - .05, T + .55), v2(c - .05, T + .6), v2(c, T + .64), v2(c, T + .68), v2(c, a - .1), ...lengkung(c - .14, a + .05, .14, 0, 90, 5), v2(c - .5, a + .19), v2(c - .55, a + .16), v2(.001, a + .16)], 288)
    const p = g.attributes.position
    for (let i = 0; i < p.count; i++) if (p.getY(i) > T + .66 && p.getY(i) < a + .08) {
      const k = 1 - .045 * (.5 + .5 * Math.cos(Math.atan2(p.getZ(i), p.getX(i)) * 72)); p.setX(i, p.getX(i) * k); p.setZ(i, p.getZ(i) * k)
    }
    g.computeVertexNormals(); return g
  })()
  const gStiker = (() => {
    const q = R + .015, n = 48, pos = [], nor = [], uv = [], ix = []
    for (let i = 0; i <= n; i++) for (const j of [0, 1]) {
      const a = (i / n - .5) * 5 / q; pos.push(q * Math.sin(a), 2.2 + j * 6, q * Math.cos(a)); nor.push(Math.sin(a), 0, Math.cos(a)); uv.push(i / n, j)
    }
    for (let i = 0; i < n; i++) ix.push(2 * i, 2 * i + 2, 2 * i + 3, 2 * i, 2 * i + 3, 2 * i + 1)
    const g = new BufferGeometry(); g.setIndex(ix)
    g.setAttribute('position', new Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new Float32BufferAttribute(nor, 3)); g.setAttribute('uv', new Float32BufferAttribute(uv, 2)); return g
  })()

  const mTepi = new ShaderMaterial({
    transparent: true, depthWrite: false, toneMapped: false,
    vertexShader: 'varying vec3 n,v;void main(){vec4 q=modelViewMatrix*vec4(position,1.);v=-q.xyz;n=normalMatrix*normal;gl_Position=projectionMatrix*q;}',
    fragmentShader: 'varying vec3 n,v;void main(){float f=1.-abs(dot(normalize(n),normalize(v)));gl_FragColor=vec4(vec3(.30,.22,.22),pow(f,3.)*.42);}',
  })
  const mKilap = new MeshStandardMaterial({ color: '#000', roughness: .06, metalness: 0, transparent: true, blending: AdditiveBlending, depthWrite: false, envMapIntensity: 1.15 })
  const mTutup = new MeshStandardMaterial({ color: '#1b1716', roughness: .42, envMapIntensity: .8 })
  const muat = new TextureLoader(), stiker = f => {
    const t = muat.load(f, minta); t.colorSpace = SRGBColorSpace; t.anisotropy = r.capabilities.getMaxAnisotropy()
    return new MeshStandardMaterial({ map: t, transparent: true, roughness: .5, envMapIntensity: .55 })
  }
  const mStiker = { utuh: [stiker(ud), stiker(ub)], alus: [stiker(ad), stiker(ab)] }
  const WARNA = { utuh: ['#6f8236', '#8fa348'], alus: ['#aab27e', '#bcc394'] }

  function minuman(v) {
    const u = { titik: { value: new Vector3() }, arah: { value: new Vector3(0, 1, 0) }, santan: { value: 2.12 }, aduk: { value: 0 }, putar: { value: 0 }, gelap: { value: new Color(WARNA[v][0]) }, terang: { value: new Color(WARNA[v][1]) }, serat: { value: v === 'utuh' ? 1 : 0 } }
    const m = new MeshStandardMaterial({ roughness: .42, side: DoubleSide, envMapIntensity: .5 })
    m.onBeforeCompile = s => {
      Object.assign(s.uniforms, u)
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vO,vW;')
        .replace('#include <begin_vertex>', '#include <begin_vertex>\nvO=position;vW=(modelMatrix*vec4(position,1.)).xyz;')
      s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
        varying vec3 vO,vW;uniform vec3 titik,arah,gelap,terang;uniform float santan,aduk,putar,serat;
        float h3(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
        float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);
          return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
        float fb(vec3 p){return n3(p)*.55+n3(p*2.1+4.)*.3+n3(p*4.3+9.)*.15;}`)
        .replace('#include <color_fragment>', `
        float dalam=dot(titik-vW,arah);if(dalam<0.)discard;
        vec3 krem=vec3(.95,.90,.79);vec3 isi=mix(gelap,terang,smoothstep(0.,10.,vO.y));
        float bintik=n3(vO*9.)*.6+n3(vO*17.)*.4;
        isi=mix(isi,isi*.6,serat*smoothstep(.58,.74,bintik)*.6);
        isi=mix(isi,vec3(.50,.54,.20),serat*smoothstep(.62,.76,n3(vO*vec3(11.,9.,11.)+30.))*.45);
        float leleh=(fb(vec3(vO.x,vO.y*.3,vO.z)*1.1)-.5)*3.4+(n3(vec3(vO.x*3.4,vO.y*.9,vO.z*3.4))-.5)*1.1;
        float d=santan-dalam+leleh*min(1.,santan);
        float lapis=(smoothstep(-1.,.1,d)*.4+smoothstep(-.25,.35,d)*.6)*step(.02,santan);
        vec3 q=vO*vec3(.8,.5,.8);q.x+=sin(vO.y*.9+putar)*1.3;q.z+=cos(vO.y*.7+putar*.8)*1.3;q.y-=putar*.35;
        float pusar=smoothstep(.42,.62,fb(q+fb(q*1.4)*1.6));
        float acak=sin(3.14159*clamp(aduk,0.,1.));
        float f=mix(lapis,.24,smoothstep(.0,1.,aduk));f=mix(f,pusar*.85,acak*.75);
        vec3 atas=mix(krem,mix(terang,krem,.24),aduk);atas=mix(terang,atas,smoothstep(.0,.6,santan));
        diffuseColor.rgb=gl_FrontFacing?mix(isi,krem,f):atas;`)
        .replace('#include <normal_fragment_begin>', `#include <normal_fragment_begin>
        if(!gl_FrontFacing)normal=normalize((viewMatrix*vec4(arah,0.)).xyz);`)
    }
    return { m, u }
  }

  /* Bayangan lembut di lantai */
  const mBayang = (() => {
    const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'), q = g.createRadialGradient(64, 64, 4, 64, 64, 64)
    q.addColorStop(0, 'rgba(40,10,14,.62)'); q.addColorStop(.35, 'rgba(40,10,14,.34)'); q.addColorStop(1, 'rgba(40,10,14,0)'); g.fillStyle = q; g.fillRect(0, 0, 128, 128)
    return new CanvasTexture(c)
  })()
  const gBayang = new PlaneGeometry(1, 1).rotateX(-Math.PI / 2)


  function botol(v, pemeran) {
    const g = new Group(), badan = new Group(), { m, u } = minuman(v)
    const air = new Mesh(gAir, m), tepi = new Mesh(gKaca, mTepi), kilap = new Mesh(gKaca, mKilap), tutup = new Mesh(gTutup, mTutup)
    const d = new Mesh(gStiker, mStiker[v][0]), b = new Mesh(gStiker, mStiker[v][1]); b.rotation.y = Math.PI
    air.renderOrder = 1; d.renderOrder = b.renderOrder = 2; tepi.renderOrder = 3; kilap.renderOrder = 4
    badan.add(air, tepi, kilap, tutup, d, b)
    for (const x of badan.children) x.position.y = -8   // berputar di tengah badan
    const bayang = new Mesh(gBayang, new MeshBasicMaterial({ map: mBayang, transparent: true, depthWrite: false, toneMapped: false })); bayang.renderOrder = -1
    g.add(badan); adegan.add(g, bayang)
    const o = { v, g, badan, tutup, bayang, u, pemeran, isi: 1, aduk: 0, buka: 0, putar: 0, laju: 0, miring: 0, lm: 0, lompat: 0, ll: 0, sx: 0, sz: 0, lsx: 0, lsz: 0, px: 0, py: 0, jatuh: pemeran ? 0 : 40, lj: 0, ada: pemeran }
    tepi.userData.o = o; return o
  }

  const gk = new SphereGeometry(.34, 18, 12); gk.scale(1.28, 1, 1)
  const mk = new MeshStandardMaterial({ roughness: .3, envMapIntensity: .6 })
  mk.onBeforeCompile = s => {
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vO;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvO=position;')
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vO;').replace('#include <color_fragment>', `#include <color_fragment>
      float mt=length(vec2(vO.x*.55,vO.z));if(vO.y>0.)diffuseColor.rgb=mix(vec3(.93,.92,.78),diffuseColor.rgb,smoothstep(.055,.085,mt));`)
  }

  let bibit = 7; const acak = () => (bibit = (bibit * 16807) % 2147483647) / 2147483647
  function kacang(n) {
    const m = new InstancedMesh(gk, mk, n); m.frustumCulled = false; adegan.add(m)
    for (let i = 0; i < n; i++) m.setColorAt(i, new Color().setHSL(.255 + acak() * .035, .66 + acak() * .14, .19 + acak() * .09))
    return m
  }

  /* Satu langkah gerak botol: pegas miring, lompat, dan goyangan isi */
  const nor = new Vector3(), V = new Vector3()
  function langkah(o, dt, t, q) {
    if (!o.tahan) { o.putar += o.laju * dt; o.laju *= Math.exp(-2.2 * dt); if (Math.abs(o.laju) < 1.2) o.putar += (Math.round(o.putar / 6.2832) * 6.2832 - o.putar) * Math.min(1, dt * 2.2) }
    o.lm += (-o.miring * 90 - o.lm * 7) * dt; o.miring = jepit(o.miring + o.lm * dt, -.4, .4)
    if (o.ll || o.lompat > 0) { o.ll -= 90 * dt; o.lompat += o.ll * dt; if (o.lompat <= 0) { o.lompat = 0; o.lsx += 3; o.ll = o.ll < -10 ? -o.ll * .3 : 0 } }
    const g = q.kocok || 0
    o.g.position.set(q.x + Math.sin(t * 31) * .8 * g, 8 + o.lompat + Math.abs(Math.sin(t * 24)) * 1.6 * g, 0)
    o.badan.rotation.set(0, q.hadap - Math.atan((q.x - q.kx) / q.jauh) + o.putar, o.miring + (q.miring || 0) + Math.sin(t * 27) * .2 * g)
    o.lsx += (-o.sx * 130 - o.lsx * 3.2 - o.lm * 9 + Math.sin(t * 29) * 90 * g) * dt; o.sx = jepit(o.sx + o.lsx * dt, -.5, .5)
    o.lsz += (-o.sz * 110 - o.lsz * 3 + Math.cos(t * 23) * 80 * g + o.laju * 1.5) * dt; o.sz = jepit(o.sz + o.lsz * dt, -.35, .35)
    const isi = q.isi ?? 1, buka = q.buka || 0
    o.tutup.position.set(buka * 4.2, -8 + buka * 4.6, 0); o.tutup.rotation.set(0, buka * 9, -buka * .7)
    nor.set(-o.sx, 1, -o.sz).normalize(); o.badan.updateWorldMatrix(true, true)
    o.u.titik.value.copy(V.set(0, .12 + isi * (ISI - .12) - 8, 0)).applyMatrix4(o.badan.matrixWorld); if (isi < .02) o.u.titik.value.y -= 30
    o.u.arah.value.copy(nor); o.u.santan.value = 2.12 * (q.santan ?? 1); o.u.aduk.value = o.aduk; o.u.putar.value = o.aduk * 9
    o.bayang.position.set(q.x + .4, -.05, .2); const lb = 11 * (1 + o.lompat * .06); o.bayang.scale.set(lb, 1, lb * .8); o.bayang.material.opacity = jepit(.85 - o.lompat * .06)
  }

  function ukuran() {
    const w = el.clientWidth, h = el.clientHeight; if (!w || !h) return 1
    r.setPixelRatio(Math.min(devicePixelRatio, 2)); r.setSize(w, h, false); kamera.aspect = w / h; minta(); return w / h
  }
  /* Menggambar hanya saat terlihat di layar */
  function jalankan(gambar) {
    let tampak = false, lama = 0, id = 0, t = 0
    const putar = w => {
      id = tampak && !document.hidden ? requestAnimationFrame(putar) : 0
      const dt = jepit((w - lama) / 1000, .001, .033); lama = w; if (!tenang.matches) t += dt
      if (gambar(dt, t) || kotor || !tenang.matches) { kotor = false; r.render(adegan, kamera) }
    }
    const bangun = () => { if (!id && tampak && !document.hidden && !uji) id = requestAnimationFrame(putar) }
    new IntersectionObserver(([e]) => { tampak = e.isIntersecting; bangun() }, { rootMargin: '80px' }).observe(el)
    document.addEventListener('visibilitychange', bangun)
    gambar(.016, 0); r.render(adegan, kamera); el.append(kanvas); el.classList.add('hidup')
    if (uji) (window.__g ||= []).push(n => { for (let i = 0; i < n; i++) gambar(.016, t += .016); r.render(adegan, kamera) })
  }
  return { el, kanvas, r, adegan, kamera, botol, kacang, acak, langkah, ukuran, jalankan, minta }
}

/* Botol yang dipajang: bisa ditarik, dicolek, dan dikocok lewat tombol */
function pajang(el) {
  const p = panggung(el), daftar = el.dataset.botol.split(' ').map(v => p.botol(v, true)), n = daftar.length, sela = 6.8
  const m = p.kacang(n * 26), b = new Object3D(), lebar = n * sela + 7
  for (let i = 0; i < n * 26; i++) {
    let x, z; do { x = (p.acak() - .5) * lebar * 1.15; z = -7 + p.acak() * 15 } while (daftar.some((_, j) => Math.hypot(x - (j - (n - 1) / 2) * sela, z) < 3.4))
    b.position.set(x, .3, z); b.rotation.set((p.acak() - .5) * 1.4, p.acak() * 6.3, 0); b.scale.setScalar(.85 + p.acak() * .3); b.updateMatrix(); m.setMatrixAt(i, b.matrix)
  }
  let jauh = 60
  const ukur = () => {
    const a = p.ukuran(), tinggi = Math.max(21.5, (lebar - 1) / a); jauh = tinggi / 2 / Math.tan(14 * Math.PI / 180)
    p.kamera.position.set(0, 7.6 + jauh * .13, jauh); p.kamera.lookAt(0, 7.7, 0); p.kamera.updateProjectionMatrix()
  }
  ukur(); new ResizeObserver(ukur).observe(el)

  const sorot = new Raycaster(), arah = new Vector2(); let pegang = null, geser = 0, px = 0, py = 0, lihat = 0, kini = 0
  const kena = e => {
    const k = p.kanvas.getBoundingClientRect(); arah.set((e.clientX - k.left) / k.width * 2 - 1, 1 - (e.clientY - k.top) / k.height * 2)
    sorot.setFromCamera(arah, p.kamera); return sorot.intersectObjects(daftar.map(o => o.badan.children[1]))[0]?.object.userData.o
  }
  p.kanvas.addEventListener('pointerdown', e => { pegang = kena(e); geser = 0; px = e.clientX; py = e.clientY; if (pegang) { pegang.tahan = true; p.kanvas.setPointerCapture(e.pointerId); p.kanvas.classList.add('pegang') } })
  addEventListener('pointermove', e => {
    const k = el.getBoundingClientRect(); if (e.pointerType === 'mouse') lihat = jepit((e.clientX - k.left - k.width / 2) / innerWidth, -1, 1)
    if (!pegang) return
    const dx = e.clientX - px; geser += Math.abs(dx) + Math.abs(e.clientY - py); px = e.clientX; py = e.clientY
    pegang.putar += dx * .011; pegang.laju = dx * .5; pegang.lm -= dx * .02; p.minta()
  }, { passive: true })
  const lepas = e => { if (!pegang) return; pegang.tahan = false; if (geser < 7 && e.type === 'pointerup' && !tenang.matches) { pegang.ll = 20; pegang.laju += 8 } pegang = null; p.kanvas.classList.remove('pegang') }
  addEventListener('pointerup', lepas); addEventListener('pointercancel', lepas)

  /* Tombol sebelum dan sesudah dikocok, di halaman produk */
  let mau = 0; const tb = $$('[data-kocok]')
  if (n === 1 && tb.length) {
    tb[0].parentElement.hidden = false
    tb.forEach(x => x.addEventListener('click', () => { mau = +x.dataset.kocok; tb.forEach(y => y.setAttribute('aria-pressed', y === x)); if (tenang.matches) daftar[0].aduk = mau; p.minta() }))
  }
  p.jalankan((dt, t) => {
    kini += ((tenang.matches ? 0 : lihat) - kini) * Math.min(1, dt * 4)
    daftar.forEach((o, i) => {
      let g = 0
      if (o.aduk < mau) { o.aduk = Math.min(mau, o.aduk + dt / 1.5); g = Math.sin(o.aduk * 3.1416) } else if (o.aduk > mau) o.aduk = Math.max(mau, o.aduk - dt * 1.6)
      p.langkah(o, dt, t, { x: (i - (n - 1) / 2) * sela, kx: 0, jauh, kocok: g, hadap: (n > 1 ? (i ? -.12 : .12) : -.1) + kini * .7 + Math.sin(t * .6 + i * 1.7) * .06 })
    })
    return pegang || daftar.some(o => Math.abs(o.laju) > .01 || Math.abs(o.putar % 6.2832) > .002 || Math.abs(o.sx) + Math.abs(o.sz) > .002)
  })
}

/* Proses: kacang berputar, masuk botol, lalu ditutup santan. Mengikuti gulir halaman. */
function proses(el) {
  const p = panggung(el), bagian = el.closest('section'), langkah = $$('li', bagian), o = p.botol('alus', true), N = innerWidth < 760 ? 190 : 300
  const m = p.kacang(N), b = new Object3D(), K = Array.from({ length: N }, () => ({ a: p.acak() * 6.283, h: p.acak(), z: p.acak(), w: .6 + p.acak() * .8, u: p.acak(), s: .8 + p.acak() * .4 }))
  let jauh = 60, kini = 0, lalu = -1
  const ukur = () => {
    const a = p.ukuran(), tinggi = Math.max(27, 17 / a); jauh = tinggi / 2 / Math.tan(14 * Math.PI / 180)
    p.kamera.position.set(0, 9.5 + jauh * .08, jauh); p.kamera.lookAt(0, 9.6, 0); p.kamera.updateProjectionMatrix()
  }
  ukur(); new ResizeObserver(ukur).observe(el)
  const gulir = () => { const k = bagian.getBoundingClientRect(); return jepit(-k.top / Math.max(1, k.height - innerHeight)) }
  p.jalankan((dt, t) => {
    const mau = gulir(); kini += (mau - kini) * (tenang.matches ? 1 : Math.min(1, dt * 7))
    const i = Math.min(3, Math.floor(kini * 4)); langkah.forEach((l, n) => l.classList.toggle('aktif', n === i))
    const masuk = halus(.14, .72, kini), isi = halus(.2, .74, kini) * .82 + halus(.76, .92, kini) * .18
    p.langkah(o, dt, t, { x: 0, kx: 0, jauh, hadap: (1 - halus(.72, .98, kini)) * -.5 + Math.sin(t * .6) * .05, isi, santan: halus(.76, .92, kini), buka: 1 - halus(.9, .985, kini) })
    for (let n = 0; n < N; n++) {
      const q = K[n], maju = jepit(masuk * 1.75 - q.u * .74), s = q.a + t * (.4 + q.w * .3) + kini * 9 + maju * 10
      const jari = campur(3.8 + q.h * 3 + q.z * 1.6, .35, halus(.1, .62, maju))
      let y = campur(.8 + q.h * 18, 17.8, halus(0, .6, maju)); y = campur(y, .4 + isi * 11.7, halus(.66, 1, maju))
      b.position.set(Math.cos(s) * jari, y, Math.sin(s) * jari); b.rotation.set(s * q.w, q.a + s, q.h * 6); b.scale.setScalar(q.s * (1 - halus(.93, 1, maju))); b.updateMatrix(); m.setMatrixAt(n, b.matrix)
    }
    m.instanceMatrix.needsUpdate = true
    const ubah = Math.abs(kini - lalu) > .0002; lalu = kini; return ubah
  })
}

try {
  const uk = document.createElement('canvas'); if (!uk.getContext('webgl2')) throw new Error('WebGL tidak ada')
  $$('[data-botol]').forEach(pajang)
  const el = document.querySelector('[data-proses]')
  if (el && !tenang.matches) {
    document.documentElement.classList.add('tiga')
    const mulai = () => { lihat.disconnect(); proses(el) }
    const lihat = new IntersectionObserver(([e]) => e.isIntersecting && mulai(), { rootMargin: '900px' }); uji ? proses(el) : lihat.observe(el)
  }
} catch (e) { console.warn(e) }   // tanpa WebGL, gambar botol biasa tetap tampil
