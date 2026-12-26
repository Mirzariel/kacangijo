/* Isi botol: santan putih di atas minuman hijau, bercampur saat dikocok.
   Teguk mulus, Seruput bertekstur bubur halus, Kunyah punya bulir yang mengendap. */
import { Color, DoubleSide, MeshStandardMaterial, Vector3 } from 'three'

/* Warna bagian bawah dan atas minuman */
const WARNA = {
  teguk: ['#5fae1c', '#93d63a'],
  seruput: ['#357a10', '#5da524'],
  kunyah: ['#79b929', '#b3e05a'],
  tebuMurni: ['#a9b52c', '#cdd552'],
  tebuLemon: ['#e3bd10', '#f7dc45'],
}
/** Air tebu tidak memakai lapisan santan. */
export const bersantan = v => !v.startsWith('tebu')

export function buatCairan(varian) {
  const u = {
    titik: { value: new Vector3() },
    arah: { value: new Vector3(0, 1, 0) },
    santan: { value: 2.12 },
    aduk: { value: 0 },
    putar: { value: 0 },
    gelap: { value: new Color() },
    terang: { value: new Color() },
    serat: { value: 0 },
    bulir: { value: 0 },
  }
  const ganti = v => {
    u.gelap.value.set(WARNA[v][0])
    u.terang.value.set(WARNA[v][1])
    u.serat.value = v === 'seruput' ? 1 : 0
    u.bulir.value = v === 'kunyah' ? 1 : 0
  }
  ganti(varian)
  const m = new MeshStandardMaterial({ roughness: 0.42, side: DoubleSide, envMapIntensity: 0.5 })
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, u)
    s.vertexShader = s.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vO,vW;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvO=position;vW=(modelMatrix*vec4(position,1.)).xyz;')
    s.fragmentShader = s.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
        varying vec3 vO,vW;uniform vec3 titik,arah,gelap,terang;uniform float santan,aduk,putar,serat,bulir;
        float h3(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
        float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);
          return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
        float fb(vec3 p){return n3(p)*.55+n3(p*2.1+4.)*.3+n3(p*4.3+9.)*.15;}`,
      )
      .replace(
        '#include <color_fragment>',
        `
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
        vec3 wb=mix(vec3(.03,.16,.01),vec3(.13,.42,.03),smoothstep(-.35,.35,qb.y));wb=mix(wb,vec3(.80,.80,.58),smoothstep(.10,.06,length(qb*vec2(.8,2.2))));
        isi=mix(isi,isi*.72,ada*smoothstep(.56,.40,jb));isi=mix(isi,wb,ada*smoothstep(.44,.38,jb));
        float leleh=(fb(vec3(vO.x,vO.y*.3,vO.z)*1.1)-.5)*3.4+(n3(vec3(vO.x*3.4,vO.y*.9,vO.z*3.4))-.5)*1.1;leleh*=1.-serat*.55;
        float d=santan-dalam+leleh*min(1.,santan);
        float lapis=(smoothstep(-1.,.1,d)*.4+smoothstep(-.25,.35,d)*.6)*step(.02,santan);
        vec3 q=vO*vec3(.8,.5,.8);q.x+=sin(vO.y*.9+putar)*1.3;q.z+=cos(vO.y*.7+putar*.8)*1.3;q.y-=putar*.35;
        float pusar=smoothstep(.42,.62,fb(q+fb(q*1.4)*1.6));
        float acak=sin(3.14159*clamp(aduk,0.,1.));
        float f=mix(lapis,mix(.15,.09,serat),smoothstep(.0,1.,aduk));f=mix(f,pusar*.85,acak*.75);
        vec3 atas=mix(krem,mix(terang,krem,.16),aduk);atas=mix(terang,atas,smoothstep(.0,.6,santan));
        diffuseColor.rgb=gl_FrontFacing?mix(isi,krem,f):atas;`,
      )
      .replace(
        '#include <normal_fragment_begin>',
        `#include <normal_fragment_begin>
        if(!gl_FrontFacing)normal=normalize((viewMatrix*vec4(arah,0.)).xyz);`,
      )
  }
  return { m, u, ganti }
}
