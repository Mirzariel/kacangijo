/* Bentuk, bahan, dan gerak botol Norman. Dipakai botol3d.js dan ruang.js. Ukuran dalam cm. */
import {
  WebGLRenderer, Scene, PerspectiveCamera, Color, Group, Mesh, InstancedMesh, LatheGeometry, SphereGeometry, PlaneGeometry,
  BufferGeometry, Float32BufferAttribute, MeshStandardMaterial, MeshBasicMaterial, ShaderMaterial, DoubleSide, AdditiveBlending,
  PMREMGenerator, TextureLoader, CanvasTexture, SRGBColorSpace, NeutralToneMapping, DirectionalLight, Vector2, Vector3, Object3D,
  Raycaster, BoxGeometry, BackSide,
} from 'three'
import teguk from './stiker/s-teguk.webp'
import seruput from './stiker/s-seruput.webp'
import kunyah from './stiker/s-kunyah.webp'



export const jepit = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x))
export const halus = (a, b, x) => { const t = jepit((x - a) / (b - a)); return t * t * (3 - 2 * t) }
export const campur = (a, b, t) => a + (b - a) * t

export function alatBotol(r, adegan, minta) {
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
  const mStiker = { teguk: stiker(teguk), seruput: stiker(seruput), kunyah: stiker(kunyah) }
  const WARNA = { teguk: ['#aab27e', '#bcc394'], seruput: ['#7f8a48', '#98a25e'], kunyah: ['#a9a65c', '#c2bd80'] }

  function minuman(v) {
    const u = { titik: { value: new Vector3() }, arah: { value: new Vector3(0, 1, 0) }, santan: { value: 2.12 }, aduk: { value: 0 }, putar: { value: 0 }, gelap: { value: new Color(WARNA[v][0]) }, terang: { value: new Color(WARNA[v][1]) }, serat: { value: v === 'seruput' ? 1 : 0 }, bulir: { value: v === 'kunyah' ? 1 : 0 } }
    const m = new MeshStandardMaterial({ roughness: .42, side: DoubleSide, envMapIntensity: .5 })
    m.onBeforeCompile = s => {
      Object.assign(s.uniforms, u)
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vO,vW;')
        .replace('#include <begin_vertex>', '#include <begin_vertex>\nvO=position;vW=(modelMatrix*vec4(position,1.)).xyz;')
      s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
        varying vec3 vO,vW;uniform vec3 titik,arah,gelap,terang;uniform float santan,aduk,putar,serat,bulir;
        float h3(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
        float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);
          return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
        float fb(vec3 p){return n3(p)*.55+n3(p*2.1+4.)*.3+n3(p*4.3+9.)*.15;}`)
        .replace('#include <color_fragment>', `
        float dalam=dot(titik-vW,arah);if(dalam<0.)discard;
        vec3 krem=vec3(.95,.90,.79);vec3 isi=mix(gelap,terang,smoothstep(0.,10.,vO.y));
        /* Seruput: bubur halus. Gumpalan lembut dan serbuk kulit yang rata, tanpa bulir */
        float gumpal=fb(vO*vec3(1.1,1.5,1.1)+7.),serbuk=n3(vO*15.)*.5+n3(vO*27.)*.5;
        isi*=1.+serat*((smoothstep(.3,.7,gumpal)-.5)*.3+(serbuk-.5)*.34);
        isi=mix(isi,isi*.62,serat*smoothstep(.68,.8,n3(vO*21.+30.))*.6);
        /* Kunyah: kacang rebus utuh, mengendap di dasar, menyebar kalau dikocok */
        vec2 kb=vec2(atan(vO.z,vO.x)*2.5/.78,vO.y/.56);float brs=floor(kb.y);kb.x+=.5*mod(brs,2.);vec2 kl=vec2(floor(kb.x),brs);
        float ac=h3(vec3(kl,3.)),ac2=h3(vec3(kl,11.));vec2 qb=fract(kb)-.5-vec2(ac-.5,ac2-.5)*.22;float pt=(ac2-.5)*2.4;qb=mat2(cos(pt),-sin(pt),sin(pt),cos(pt))*(qb*vec2(1.3,1.));
        float ada=step(ac,bulir*mix(1.2*smoothstep(8.2,2.,vO.y),.9*smoothstep(12.,1.,vO.y),aduk)),jb=length(qb*vec2(1.,1.35));
        vec3 wb=mix(vec3(.17,.27,.04),vec3(.36,.48,.12),smoothstep(-.35,.35,qb.y));wb=mix(wb,vec3(.80,.80,.58),smoothstep(.10,.06,length(qb*vec2(.8,2.2))));
        isi=mix(isi,isi*.72,ada*smoothstep(.56,.40,jb));isi=mix(isi,wb,ada*smoothstep(.44,.38,jb));
        float leleh=(fb(vec3(vO.x,vO.y*.3,vO.z)*1.1)-.5)*3.4+(n3(vec3(vO.x*3.4,vO.y*.9,vO.z*3.4))-.5)*1.1;leleh*=1.-serat*.55;
        float d=santan-dalam+leleh*min(1.,santan);
        float lapis=(smoothstep(-1.,.1,d)*.4+smoothstep(-.25,.35,d)*.6)*step(.02,santan);
        vec3 q=vO*vec3(.8,.5,.8);q.x+=sin(vO.y*.9+putar)*1.3;q.z+=cos(vO.y*.7+putar*.8)*1.3;q.y-=putar*.35;
        float pusar=smoothstep(.42,.62,fb(q+fb(q*1.4)*1.6));
        float acak=sin(3.14159*clamp(aduk,0.,1.));
        float f=mix(lapis,mix(.24,.14,serat),smoothstep(.0,1.,aduk));f=mix(f,pusar*.85,acak*.75);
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
    const d = new Mesh(gStiker, mStiker[v])   // satu stiker, di depan
    air.renderOrder = 1; d.renderOrder = 2; tepi.renderOrder = 3; kilap.renderOrder = 4
    badan.add(air, tepi, kilap, tutup, d)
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
    o.tutup.position.set(buka * 4.2 * (q.tegak ? 0 : 1), -8 + buka * 4.6, 0); o.tutup.rotation.set(0, buka * 9, -buka * (q.tegak ? .25 : .7))
    nor.set(-o.sx, 1, -o.sz).normalize(); o.badan.updateWorldMatrix(true, true)
    o.u.titik.value.copy(V.set(0, .12 + isi * (ISI - .12) - 8, 0)).applyMatrix4(o.badan.matrixWorld); if (isi < .02) o.u.titik.value.y -= 30
    o.u.arah.value.copy(nor); o.u.santan.value = 2.12 * (q.santan ?? 1); o.u.aduk.value = o.aduk; o.u.putar.value = o.aduk * 9
    o.bayang.position.set(q.x + .4, -.05, .2); const lb = 11 * (1 + o.lompat * .06); o.bayang.scale.set(lb, 1, lb * .8); o.bayang.material.opacity = jepit(.85 - o.lompat * .06)
  }

  return { botol, kacang, acak, langkah, gk, mk, sinar }
}
