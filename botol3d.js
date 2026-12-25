(()=>{var ql=0,_o=1,Yl=2;var vs=1,Zl=2,Oi=3,qn=0,Me=1,Ze=2,ai=0,Bi=1,ys=2,xo=3,vo=4,Jl=5;var oi=100,$l=101,Kl=102,Ql=103,jl=104,tc=200,ec=201,nc=202,ic=203,yo=204,Mo=205,sc=206,rc=207,ac=208,oc=209,lc=210,cc=211,hc=212,uc=213,dc=214,dr=0,fr=1,pr=2,Ri=3,mr=4,gr=5,_r=6,xr=7,So=0,fc=1,pc=2,xn=0,bo=1,Ao=2,To=3,wo=4,Eo=5,Ro=6,Ms=7;var Co=300,Ln=301,Yn=302,Ss=303,bs=304,vr=1e3,un=1001,yr=1002,oe=1003,Hr=1004;var Po=1005;var Ie=1006,mc=1007;var li=1008;var De=1009,Io=1010,Lo=1011,zi=1012,Wr=1013,rn=1014,ze=1015,an=1016,Xr=1017,qr=1018,ci=1020,Do=35902,No=35899,Uo=1021,Fo=1022,on=1023,pn=1026,vn=1027,Yr=1028,Zr=1029,Zn=1030,Jr=1031;var $r=1033,As=33776,Ts=33777,ws=33778,Es=33779,Kr=35840,Qr=35841,jr=35842,ta=35843,ea=36196,na=37492,ia=37496,sa=37488,ra=37489,Rs=37490,aa=37491,oa=37808,la=37809,ca=37810,ha=37811,ua=37812,da=37813,fa=37814,pa=37815,ma=37816,ga=37817,_a=37818,xa=37819,va=37820,ya=37821,Ma=36492,Sa=36494,ba=36495,Aa=36283,Ta=36284,Cs=36285,wa=36286;var Ki=2300,Mr=2301,cr=2302,lo=2303,co=2400,ho=2401,uo=2402;var gc=3200;var Ea=0,_c=1,Dn="",Ce="srgb",Qi="srgb-linear",ji="linear",Jt="srgb";var hr=7680;var xc=519,vc=512,yc=513,Mc=514,Oo=515,Sc=516,bc=517,Bo=518,zo=519,Ac=35044;var ko="300 es",Xe=2e3,Ci=2001;function Mh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Sh={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Sh.Float16Array=Float16Array);function bh(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Pi(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Tc(){let i=Pi("canvas");return i.style.display="block",i}var ml={},Ii=null;function Vo(...i){let t="THREE."+i.shift();Ii?Ii("log",t,...i):console.log(t,...i)}function wc(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Dt(...i){i=wc(i);let t="THREE."+i.shift();if(Ii)Ii("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Ct(...i){i=wc(i);let t="THREE."+i.shift();if(Ii)Ii("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function dn(...i){let t=i.join(" ");t in ml||(ml[t]=!0,Dt(...i))}function Ec(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Rc={[dr]:dr,[pr]:_r,[mr]:mr,[Ri]:gr,[fr]:fr,[_r]:pr,[xr]:xr,[gr]:Ri},mn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Ae=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ba=Math.PI/180,Sr=180/Math.PI;function Ps(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ae[i&255]+Ae[i>>8&255]+Ae[i>>16&255]+Ae[i>>24&255]+"-"+Ae[t&255]+Ae[t>>8&255]+"-"+Ae[t>>16&15|64]+Ae[t>>24&255]+"-"+Ae[e&63|128]+Ae[e>>8&255]+"-"+Ae[e>>16&255]+Ae[e>>24&255]+Ae[n&255]+Ae[n>>8&255]+Ae[n>>16&255]+Ae[n>>24&255]).toLowerCase()}function Gt(i,t,e){return Math.max(t,Math.min(e,i))}function Ah(i,t){return(i%t+t)%t}function za(i,t,e){return(1-e)*i+e*t}function Ra(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Go(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Th(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Go(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function wh(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Go(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Nt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Gt(this.x,t.x,e.x),this.y=Gt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Gt(this.x,t,e),this.y=Gt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Gt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Gt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},gn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],p=n[s+3],u=r[a+0],g=r[a+1],_=r[a+2],b=r[a+3];if(p!==b||l!==u||c!==g||h!==_){let m=l*u+c*g+h*_+p*b;m<0&&(u=-u,g=-g,_=-_,b=-b,m=-m);let f=1-o;if(m<.9995){let S=Math.acos(m),R=Math.sin(S);f=Math.sin(f*S)/R,o=Math.sin(o*S)/R,l=l*f+u*o,c=c*f+g*o,h=h*f+_*o,p=p*f+b*o}else{l=l*f+u*o,c=c*f+g*o,h=h*f+_*o,p=p*f+b*o;let S=1/Math.sqrt(l*l+c*c+h*h+p*p);l*=S,c*=S,h*=S,p*=S}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=p}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],p=r[a],u=r[a+1],g=r[a+2],_=r[a+3];return t[e]=o*_+h*p+l*g-c*u,t[e+1]=l*_+h*u+c*p-o*g,t[e+2]=c*_+h*g+o*u-l*p,t[e+3]=h*_-o*p-l*u-c*g,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),p=o(r/2),u=l(n/2),g=l(s/2),_=l(r/2);switch(a){case"XYZ":this._x=u*h*p+c*g*_,this._y=c*g*p-u*h*_,this._z=c*h*_+u*g*p,this._w=c*h*p-u*g*_;break;case"YXZ":this._x=u*h*p+c*g*_,this._y=c*g*p-u*h*_,this._z=c*h*_-u*g*p,this._w=c*h*p+u*g*_;break;case"ZXY":this._x=u*h*p-c*g*_,this._y=c*g*p+u*h*_,this._z=c*h*_+u*g*p,this._w=c*h*p-u*g*_;break;case"ZYX":this._x=u*h*p-c*g*_,this._y=c*g*p+u*h*_,this._z=c*h*_-u*g*p,this._w=c*h*p+u*g*_;break;case"YZX":this._x=u*h*p+c*g*_,this._y=c*g*p+u*h*_,this._z=c*h*_-u*g*p,this._w=c*h*p-u*g*_;break;case"XZY":this._x=u*h*p-c*g*_,this._y=c*g*p-u*h*_,this._z=c*h*_+u*g*p,this._w=c*h*p+u*g*_;break;default:Dt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],p=e[10],u=n+o+p;if(u>0){let g=.5/Math.sqrt(u+1);this._w=.25/g,this._x=(h-l)*g,this._y=(r-c)*g,this._z=(a-s)*g}else if(n>o&&n>p){let g=2*Math.sqrt(1+n-o-p);this._w=(h-l)/g,this._x=.25*g,this._y=(s+a)/g,this._z=(r+c)/g}else if(o>p){let g=2*Math.sqrt(1+o-n-p);this._w=(r-c)/g,this._x=(s+a)/g,this._y=.25*g,this._z=(l+h)/g}else{let g=2*Math.sqrt(1+p-n-o);this._w=(a-s)/g,this._x=(r+c)/g,this._y=(l+h)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Gt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(gl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(gl.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),p=2*(r*n-a*e);return this.x=e+l*c+a*p-o*h,this.y=n+l*h+o*c-r*p,this.z=s+l*p+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Gt(this.x,t.x,e.x),this.y=Gt(this.y,t.y,e.y),this.z=Gt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Gt(this.x,t,e),this.y=Gt(this.y,t,e),this.z=Gt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Gt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ka.copy(this).projectOnVector(t),this.sub(ka)}reflect(t){return this.sub(ka.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Gt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ka=new z,gl=new gn,Ut=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],p=n[7],u=n[2],g=n[5],_=n[8],b=s[0],m=s[3],f=s[6],S=s[1],R=s[4],T=s[7],w=s[2],y=s[5],d=s[8];return r[0]=a*b+o*S+l*w,r[3]=a*m+o*R+l*y,r[6]=a*f+o*T+l*d,r[1]=c*b+h*S+p*w,r[4]=c*m+h*R+p*y,r[7]=c*f+h*T+p*d,r[2]=u*b+g*S+_*w,r[5]=u*m+g*R+_*y,r[8]=u*f+g*T+_*d,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],p=h*a-o*c,u=o*l-h*r,g=c*r-a*l,_=e*p+n*u+s*g;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/_;return t[0]=p*b,t[1]=(s*c-h*n)*b,t[2]=(o*n-s*a)*b,t[3]=u*b,t[4]=(h*e-s*l)*b,t[5]=(s*r-o*e)*b,t[6]=g*b,t[7]=(n*l-c*e)*b,t[8]=(a*e-n*r)*b,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return dn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Va.makeScale(t,e)),this}rotate(t){return dn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Va.makeRotation(-t)),this}translate(t,e){return dn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Va.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Va=new Ut,_l=new Ut().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xl=new Ut().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Eh(){let i={enabled:!0,workingColorSpace:Qi,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Jt&&(s.r=En(s.r),s.g=En(s.g),s.b=En(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Jt&&(s.r=Ei(s.r),s.g=Ei(s.g),s.b=Ei(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Dn?ji:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Qi]:{primaries:t,whitePoint:n,transfer:ji,toXYZ:_l,fromXYZ:xl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ce},outputColorSpaceConfig:{drawingBufferColorSpace:Ce}},[Ce]:{primaries:t,whitePoint:n,transfer:Jt,toXYZ:_l,fromXYZ:xl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ce}}}),i}var Xt=Eh();function En(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ei(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var di,br=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{di===void 0&&(di=Pi("canvas")),di.width=t.width,di.height=t.height;let s=di.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=di}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Pi("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=En(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(En(e[n]/255)*255):e[n]=En(e[n]);return{data:e,width:t.width,height:t.height}}else return Dt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Rh=0,Li=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Rh++}),this.uuid=Ps(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ga(s[a].image)):r.push(Ga(s[a]))}else r=Ga(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Ga(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?br.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Dt("Texture: Unable to serialize Texture."),{})}var Ch=0,Ha=new z,we=class i extends mn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=un,s=un,r=Ie,a=li,o=on,l=De,c=i.DEFAULT_ANISOTROPY,h=Dn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ch++}),this.uuid=Ps(),this.name="",this.source=new Li(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Nt(0,0),this.repeat=new Nt(1,1),this.center=new Nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ut,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ha).x}get height(){return this.source.getSize(Ha).y}get depth(){return this.source.getSize(Ha).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Dt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Dt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Co)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case vr:t.x=t.x-Math.floor(t.x);break;case un:t.x=t.x<0?0:1;break;case yr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case vr:t.y=t.y-Math.floor(t.y);break;case un:t.y=t.y<0?0:1;break;case yr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};we.DEFAULT_IMAGE=null;we.DEFAULT_MAPPING=Co;we.DEFAULT_ANISOTROPY=1;var te=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Gt(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],p=l[8],u=l[1],g=l[5],_=l[9],b=l[2],m=l[6],f=l[10];if(Math.abs(h-u)<.01&&Math.abs(p-b)<.01&&Math.abs(_-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(p+b)<.1&&Math.abs(_+m)<.1&&Math.abs(c+g+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let R=(c+1)/2,T=(g+1)/2,w=(f+1)/2,y=(h+u)/4,d=(p+b)/4,M=(_+m)/4;return R>T&&R>w?R<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(R),s=y/n,r=d/n):T>w?T<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(T),n=y/s,r=M/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=d/r,s=M/r),this.set(n,s,r,e),this}let S=Math.sqrt((m-_)*(m-_)+(p-b)*(p-b)+(u-h)*(u-h));return Math.abs(S)<.001&&(S=1),this.x=(m-_)/S,this.y=(p-b)/S,this.z=(u-h)/S,this.w=Math.acos((c+g+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Gt(this.x,t.x,e.x),this.y=Gt(this.y,t.y,e.y),this.z=Gt(this.z,t.z,e.z),this.w=Gt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Gt(this.x,t,e),this.y=Gt(this.y,t,e),this.z=Gt(this.z,t,e),this.w=Gt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Gt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ar=class extends mn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ie,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new te(0,0,t,e),this.scissorTest=!1,this.viewport=new te(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new we({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ie,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Li(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Oe=class extends Ar{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ts=class extends we{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=oe,this.minFilter=oe,this.wrapR=un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Tr=class extends we{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=oe,this.minFilter=oe,this.wrapR=un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var $t=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,c,h,p,u,g,_,b,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,p,u,g,_,b,m)}set(t,e,n,s,r,a,o,l,c,h,p,u,g,_,b,m){let f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=h,f[10]=p,f[14]=u,f[3]=g,f[7]=_,f[11]=b,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/fi.setFromMatrixColumn(t,0).length(),r=1/fi.setFromMatrixColumn(t,1).length(),a=1/fi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),p=Math.sin(r);if(t.order==="XYZ"){let u=a*h,g=a*p,_=o*h,b=o*p;e[0]=l*h,e[4]=-l*p,e[8]=c,e[1]=g+_*c,e[5]=u-b*c,e[9]=-o*l,e[2]=b-u*c,e[6]=_+g*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,g=l*p,_=c*h,b=c*p;e[0]=u+b*o,e[4]=_*o-g,e[8]=a*c,e[1]=a*p,e[5]=a*h,e[9]=-o,e[2]=g*o-_,e[6]=b+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,g=l*p,_=c*h,b=c*p;e[0]=u-b*o,e[4]=-a*p,e[8]=_+g*o,e[1]=g+_*o,e[5]=a*h,e[9]=b-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,g=a*p,_=o*h,b=o*p;e[0]=l*h,e[4]=_*c-g,e[8]=u*c+b,e[1]=l*p,e[5]=b*c+u,e[9]=g*c-_,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,g=a*c,_=o*l,b=o*c;e[0]=l*h,e[4]=b-u*p,e[8]=_*p+g,e[1]=p,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=g*p+_,e[10]=u-b*p}else if(t.order==="XZY"){let u=a*l,g=a*c,_=o*l,b=o*c;e[0]=l*h,e[4]=-p,e[8]=c*h,e[1]=u*p+b,e[5]=a*h,e[9]=g*p-_,e[2]=_*p-g,e[6]=o*h,e[10]=b*p+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ph,t,Ih)}lookAt(t,e,n){let s=this.elements;return Ue.subVectors(t,e),Ue.lengthSq()===0&&(Ue.z=1),Ue.normalize(),Un.crossVectors(n,Ue),Un.lengthSq()===0&&(Math.abs(n.z)===1?Ue.x+=1e-4:Ue.z+=1e-4,Ue.normalize(),Un.crossVectors(n,Ue)),Un.normalize(),Os.crossVectors(Ue,Un),s[0]=Un.x,s[4]=Os.x,s[8]=Ue.x,s[1]=Un.y,s[5]=Os.y,s[9]=Ue.y,s[2]=Un.z,s[6]=Os.z,s[10]=Ue.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],p=n[5],u=n[9],g=n[13],_=n[2],b=n[6],m=n[10],f=n[14],S=n[3],R=n[7],T=n[11],w=n[15],y=s[0],d=s[4],M=s[8],N=s[12],P=s[1],U=s[5],W=s[9],D=s[13],k=s[2],X=s[6],Q=s[10],G=s[14],j=s[3],q=s[7],C=s[11],Z=s[15];return r[0]=a*y+o*P+l*k+c*j,r[4]=a*d+o*U+l*X+c*q,r[8]=a*M+o*W+l*Q+c*C,r[12]=a*N+o*D+l*G+c*Z,r[1]=h*y+p*P+u*k+g*j,r[5]=h*d+p*U+u*X+g*q,r[9]=h*M+p*W+u*Q+g*C,r[13]=h*N+p*D+u*G+g*Z,r[2]=_*y+b*P+m*k+f*j,r[6]=_*d+b*U+m*X+f*q,r[10]=_*M+b*W+m*Q+f*C,r[14]=_*N+b*D+m*G+f*Z,r[3]=S*y+R*P+T*k+w*j,r[7]=S*d+R*U+T*X+w*q,r[11]=S*M+R*W+T*Q+w*C,r[15]=S*N+R*D+T*G+w*Z,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],p=t[6],u=t[10],g=t[14],_=t[3],b=t[7],m=t[11],f=t[15],S=l*g-c*u,R=o*g-c*p,T=o*u-l*p,w=a*g-c*h,y=a*u-l*h,d=a*p-o*h;return e*(b*S-m*R+f*T)-n*(_*S-m*w+f*y)+s*(_*R-b*w+f*d)-r*(_*T-b*y+m*d)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],p=t[9],u=t[10],g=t[11],_=t[12],b=t[13],m=t[14],f=t[15],S=e*o-n*a,R=e*l-s*a,T=e*c-r*a,w=n*l-s*o,y=n*c-r*o,d=s*c-r*l,M=h*b-p*_,N=h*m-u*_,P=h*f-g*_,U=p*m-u*b,W=p*f-g*b,D=u*f-g*m,k=S*D-R*W+T*U+w*P-y*N+d*M;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let X=1/k;return t[0]=(o*D-l*W+c*U)*X,t[1]=(s*W-n*D-r*U)*X,t[2]=(b*d-m*y+f*w)*X,t[3]=(u*y-p*d-g*w)*X,t[4]=(l*P-a*D-c*N)*X,t[5]=(e*D-s*P+r*N)*X,t[6]=(m*T-_*d-f*R)*X,t[7]=(h*d-u*T+g*R)*X,t[8]=(a*W-o*P+c*M)*X,t[9]=(n*P-e*W-r*M)*X,t[10]=(_*y-b*T+f*S)*X,t[11]=(p*T-h*y-g*S)*X,t[12]=(o*N-a*U-l*M)*X,t[13]=(e*U-n*N+s*M)*X,t[14]=(b*R-_*w-m*S)*X,t[15]=(h*w-p*R+u*S)*X,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,p=o+o,u=r*c,g=r*h,_=r*p,b=a*h,m=a*p,f=o*p,S=l*c,R=l*h,T=l*p,w=n.x,y=n.y,d=n.z;return s[0]=(1-(b+f))*w,s[1]=(g+T)*w,s[2]=(_-R)*w,s[3]=0,s[4]=(g-T)*y,s[5]=(1-(u+f))*y,s[6]=(m+S)*y,s[7]=0,s[8]=(_+R)*d,s[9]=(m-S)*d,s[10]=(1-(u+b))*d,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=fi.set(s[0],s[1],s[2]).length(),o=fi.set(s[4],s[5],s[6]).length(),l=fi.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Qe.copy(this);let c=1/a,h=1/o,p=1/l;return Qe.elements[0]*=c,Qe.elements[1]*=c,Qe.elements[2]*=c,Qe.elements[4]*=h,Qe.elements[5]*=h,Qe.elements[6]*=h,Qe.elements[8]*=p,Qe.elements[9]*=p,Qe.elements[10]*=p,e.setFromRotationMatrix(Qe),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Xe,l=!1){let c=this.elements,h=2*r/(e-t),p=2*r/(n-s),u=(e+t)/(e-t),g=(n+s)/(n-s),_,b;if(l)_=r/(a-r),b=a*r/(a-r);else if(o===Xe)_=-(a+r)/(a-r),b=-2*a*r/(a-r);else if(o===Ci)_=-a/(a-r),b=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=p,c[9]=g,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=b,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Xe,l=!1){let c=this.elements,h=2/(e-t),p=2/(n-s),u=-(e+t)/(e-t),g=-(n+s)/(n-s),_,b;if(l)_=1/(a-r),b=a/(a-r);else if(o===Xe)_=-2/(a-r),b=-(a+r)/(a-r);else if(o===Ci)_=-1/(a-r),b=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=p,c[9]=0,c[13]=g,c[2]=0,c[6]=0,c[10]=_,c[14]=b,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},fi=new z,Qe=new $t,Ph=new z(0,0,0),Ih=new z(1,1,1),Un=new z,Os=new z,Ue=new z,vl=new $t,yl=new gn,Rn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],p=s[2],u=s[6],g=s[10];switch(e){case"XYZ":this._y=Math.asin(Gt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,g),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Gt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,g),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(Gt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-p,g),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Gt(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(u,g),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Gt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(o,g));break;case"XZY":this._z=Math.asin(-Gt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,g),this._y=0);break;default:Dt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return vl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(vl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return yl.setFromEuler(this),this.setFromQuaternion(yl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Rn.DEFAULT_ORDER="XYZ";var Di=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Lh=0,Ml=new z,pi=new gn,Sn=new $t,Bs=new z,Xi=new z,Dh=new z,Nh=new gn,Sl=new z(1,0,0),bl=new z(0,1,0),Al=new z(0,0,1),Tl={type:"added"},Uh={type:"removed"},mi={type:"childadded",child:null},Wa={type:"childremoved",child:null},Xa=!0,qa=!0,Le=class i extends mn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Lh++}),this.uuid=Ps(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new z,e=new Rn,n=new gn,s=new z(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new $t},normalMatrix:{value:new Ut}}),this.matrix=new $t,this.matrixWorld=new $t,this.matrixAutoUpdate=Xa,this.matrixWorldAutoUpdate=qa,this.matrixWorldNeedsUpdate=!1,this.layers=new Di,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return pi.setFromAxisAngle(t,e),this.quaternion.multiply(pi),this}rotateOnWorldAxis(t,e){return pi.setFromAxisAngle(t,e),this.quaternion.premultiply(pi),this}rotateX(t){return this.rotateOnAxis(Sl,t)}rotateY(t){return this.rotateOnAxis(bl,t)}rotateZ(t){return this.rotateOnAxis(Al,t)}translateOnAxis(t,e){return Ml.copy(t).applyQuaternion(this.quaternion),this.position.add(Ml.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Sl,t)}translateY(t){return this.translateOnAxis(bl,t)}translateZ(t){return this.translateOnAxis(Al,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Sn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Bs.copy(t):Bs.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Xi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Sn.lookAt(Xi,Bs,this.up):Sn.lookAt(Bs,Xi,this.up),this.quaternion.setFromRotationMatrix(Sn),s&&(Sn.extractRotation(s.matrixWorld),pi.setFromRotationMatrix(Sn),this.quaternion.premultiply(pi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ct("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Tl),mi.child=t,this.dispatchEvent(mi),mi.child=null):Ct("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Uh),Wa.child=t,this.dispatchEvent(Wa),Wa.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Sn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Sn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Sn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Tl),mi.child=t,this.dispatchEvent(mi),mi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xi,t,Dh),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xi,Nh,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let p=l[c];r(t.shapes,p)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),p=a(t.shapes),u=a(t.skeletons),g=a(t.animations),_=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),p.length>0&&(n.shapes=p),u.length>0&&(n.skeletons=u),g.length>0&&(n.animations=g),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return dn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Xa}static set DEFAULT_MATRIX_AUTO_UPDATE(t){dn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Xa=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return dn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),qa}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){dn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),qa=t}};Le.DEFAULT_UP=new z(0,1,0);var fn=class extends Le{constructor(){super(),this.isGroup=!0,this.type="Group"}},Fh={type:"move"},Ni=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new fn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new fn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new fn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let b of t.hand.values()){let m=e.getJointPose(b,n),f=this._getHandJoint(c,b);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let h=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],u=h.position.distanceTo(p.position),g=.02,_=.005;c.inputState.pinching&&u>g+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=g-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Fh)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new fn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Cc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},je={h:0,s:0,l:0},Qn={h:0,s:0,l:0};function Ya(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Ot=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ce){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Xt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Xt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Xt.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Xt.workingColorSpace){if(t=Ah(t,1),e=Gt(e,0,1),n=Gt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Ya(a,r,t+1/3),this.g=Ya(a,r,t),this.b=Ya(a,r,t-1/3)}return Xt.colorSpaceToWorking(this,s),this}setStyle(t,e=Ce){function n(r){r!==void 0&&parseFloat(r)<1&&Dt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Dt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Dt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ce){let n=Cc[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Dt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=En(t.r),this.g=En(t.g),this.b=En(t.b),this}copyLinearToSRGB(t){return this.r=Ei(t.r),this.g=Ei(t.g),this.b=Ei(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ce){return Xt.workingToColorSpace(Te.copy(this),t),Math.round(Gt(Te.r*255,0,255))*65536+Math.round(Gt(Te.g*255,0,255))*256+Math.round(Gt(Te.b*255,0,255))}getHexString(t=Ce){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Xt.workingColorSpace){Xt.workingToColorSpace(Te.copy(this),e);let n=Te.r,s=Te.g,r=Te.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let p=a-o;switch(c=h<=.5?p/(a+o):p/(2-a-o),a){case n:l=(s-r)/p+(s<r?6:0);break;case s:l=(r-n)/p+2;break;case r:l=(n-s)/p+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Xt.workingColorSpace){return Xt.workingToColorSpace(Te.copy(this),e),t.r=Te.r,t.g=Te.g,t.b=Te.b,t}getStyle(t=Ce){Xt.workingToColorSpace(Te.copy(this),t);let e=Te.r,n=Te.g,s=Te.b;return t!==Ce?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(je),this.setHSL(je.h+t,je.s+e,je.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(je),t.getHSL(Qn),je.s===0&&(je.h=Qn.h),Qn.s===0&&(Qn.h=je.h);let n=za(je.h,Qn.h,e),s=za(je.s,Qn.s,e),r=za(je.l,Qn.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Te=new Ot;Ot.NAMES=Cc;var ii=class extends Le{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Rn,this.environmentIntensity=1,this.environmentRotation=new Rn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},tn=new z,bn=new z,Za=new z,An=new z,gi=new z,_i=new z,wl=new z,Ja=new z,$a=new z,Ka=new z,Qa=new te,ja=new te,to=new te,es=class i{constructor(t=new z,e=new z,n=new z){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),tn.subVectors(t,e),s.cross(tn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){tn.subVectors(s,e),bn.subVectors(n,e),Za.subVectors(t,e);let a=tn.dot(tn),o=tn.dot(bn),l=tn.dot(Za),c=bn.dot(bn),h=bn.dot(Za),p=a*c-o*o;if(p===0)return r.set(0,0,0),null;let u=1/p,g=(c*l-o*h)*u,_=(a*h-o*l)*u;return r.set(1-g-_,_,g)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,An)===null?!1:An.x>=0&&An.y>=0&&An.x+An.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,An)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,An.x),l.addScaledVector(a,An.y),l.addScaledVector(o,An.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Qa.setScalar(0),ja.setScalar(0),to.setScalar(0),Qa.fromBufferAttribute(t,e),ja.fromBufferAttribute(t,n),to.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Qa,r.x),a.addScaledVector(ja,r.y),a.addScaledVector(to,r.z),a}static isFrontFacing(t,e,n,s){return tn.subVectors(n,e),bn.subVectors(t,e),tn.cross(bn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return tn.subVectors(this.c,this.b),bn.subVectors(this.a,this.b),tn.cross(bn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;gi.subVectors(s,n),_i.subVectors(r,n),Ja.subVectors(t,n);let l=gi.dot(Ja),c=_i.dot(Ja);if(l<=0&&c<=0)return e.copy(n);$a.subVectors(t,s);let h=gi.dot($a),p=_i.dot($a);if(h>=0&&p<=h)return e.copy(s);let u=l*p-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(gi,a);Ka.subVectors(t,r);let g=gi.dot(Ka),_=_i.dot(Ka);if(_>=0&&g<=_)return e.copy(r);let b=g*c-l*_;if(b<=0&&c>=0&&_<=0)return o=c/(c-_),e.copy(n).addScaledVector(_i,o);let m=h*_-g*p;if(m<=0&&p-h>=0&&g-_>=0)return wl.subVectors(r,s),o=(p-h)/(p-h+(g-_)),e.copy(s).addScaledVector(wl,o);let f=1/(m+b+u);return a=b*f,o=u*f,e.copy(n).addScaledVector(gi,a).addScaledVector(_i,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},_n=class{constructor(t=new z(1/0,1/0,1/0),e=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(en.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(en.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=en.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,en):en.fromBufferAttribute(r,a),en.applyMatrix4(t.matrixWorld),this.expandByPoint(en);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),zs.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),zs.copy(n.boundingBox)),zs.applyMatrix4(t.matrixWorld),this.union(zs)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,en),en.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(qi),ks.subVectors(this.max,qi),xi.subVectors(t.a,qi),vi.subVectors(t.b,qi),yi.subVectors(t.c,qi),!eo(Oh,xi,vi,yi,ks)))return!1;Fn.subVectors(vi,xi),On.subVectors(yi,vi),jn.subVectors(xi,yi);let e=[0,-Fn.z,Fn.y,0,-On.z,On.y,0,-jn.z,jn.y,Fn.z,0,-Fn.x,On.z,0,-On.x,jn.z,0,-jn.x,-Fn.y,Fn.x,0,-On.y,On.x,0,-jn.y,jn.x,0];return eo(e,xi,vi,yi,ks)?(Vs.crossVectors(Fn,On),e=[Vs.x,Vs.y,Vs.z],eo(e,xi,vi,yi,ks)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,en).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(en).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Tn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Tn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Tn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Tn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Tn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Tn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Tn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Tn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Tn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Tn=[new z,new z,new z,new z,new z,new z,new z,new z],en=new z,zs=new _n,xi=new z,vi=new z,yi=new z,Fn=new z,On=new z,jn=new z,qi=new z,ks=new z,Vs=new z,ti=new z,Oh=[1,0,0,0,1,0,0,0,1];function eo(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ti.fromArray(i,r);let o=s.x*Math.abs(ti.x)+s.y*Math.abs(ti.y)+s.z*Math.abs(ti.z),l=t.dot(ti),c=e.dot(ti),h=n.dot(ti);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var fe=new z,Gs=new Nt,Bh=0,sn=class extends mn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Bh++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ac,this.updateRanges=[],this.gpuType=ze,this.version=0,this._normalizationScale=t!==void 0?Go(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Gs.fromBufferAttribute(this,e),Gs.applyMatrix3(t),this.setXY(e,Gs.x,Gs.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)fe.fromBufferAttribute(this,e),fe.applyMatrix3(t),this.setXYZ(e,fe.x,fe.y,fe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)fe.fromBufferAttribute(this,e),fe.applyMatrix4(t),this.setXYZ(e,fe.x,fe.y,fe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)fe.fromBufferAttribute(this,e),fe.applyNormalMatrix(t),this.setXYZ(e,fe.x,fe.y,fe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)fe.fromBufferAttribute(this,e),fe.transformDirection(t),this.setXYZ(e,fe.x,fe.y,fe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Th(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):wh(t,this.array)}};var ns=class extends sn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var is=class extends sn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var he=class extends sn{constructor(t,e,n){super(new Float32Array(t),e,n)}},zh=new _n,Yi=new z,no=new z,zn=class{constructor(t=new z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):zh.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Yi.subVectors(t,this.center);let e=Yi.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Yi,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(no.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Yi.copy(t.center).add(no)),this.expandByPoint(Yi.copy(t.center).sub(no))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},kh=0,We=new $t,io=new Le,Mi=new z,Fe=new _n,Zi=new _n,cn=new z,Hs=new z,Ws=new z,qe=class i extends mn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:kh++}),this.uuid=Ps(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Mh(t)?is:ns)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ut().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return We.makeRotationFromQuaternion(t),this.applyMatrix4(We),this}rotateX(t){return We.makeRotationX(t),this.applyMatrix4(We),this}rotateY(t){return We.makeRotationY(t),this.applyMatrix4(We),this}rotateZ(t){return We.makeRotationZ(t),this.applyMatrix4(We),this}translate(t,e,n){return We.makeTranslation(t,e,n),this.applyMatrix4(We),this}scale(t,e,n){return We.makeScale(t,e,n),this.applyMatrix4(We),this}lookAt(t){return io.lookAt(t),io.updateMatrix(),this.applyMatrix4(io.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Mi).negate(),this.translate(Mi.x,Mi.y,Mi.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new he(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Dt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _n);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ct("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Fe.setFromBufferAttribute(r),this.morphTargetsRelative?(Hs.addVectors(this.boundingBox.min,Fe.min),Ws.addVectors(this.boundingBox.max,Fe.max),this.boundingBox.expandByPoint(Hs),this.boundingBox.expandByPoint(Ws)):(this.boundingBox.expandByPoint(Fe.min),this.boundingBox.expandByPoint(Fe.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ct('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ct("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(t){let n=this.boundingSphere.center;if(Fe.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Zi.setFromBufferAttribute(o),this.morphTargetsRelative?(Hs.addVectors(Fe.min,Zi.min),Ws.addVectors(Fe.max,Zi.max),Fe.expandByPoint(Hs),Fe.expandByPoint(Ws)):(Fe.expandByPoint(Zi.min),Fe.expandByPoint(Zi.max))}Fe.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)cn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(cn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)cn.fromBufferAttribute(o,c),l&&(Mi.fromBufferAttribute(t,c),cn.add(Mi)),s=Math.max(s,n.distanceToSquared(cn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ct('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ct("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new sn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let N=0;N<n.count;N++)o[N]=new z,l[N]=new z;let h=new z,p=new z,u=new z,g=new Nt,_=new Nt,b=new Nt,m=new z,f=new z;function S(N,P,U){c[N]=c[P]=c[U]=1,h.fromBufferAttribute(n,N),p.fromBufferAttribute(n,P),u.fromBufferAttribute(n,U),g.fromBufferAttribute(r,N),_.fromBufferAttribute(r,P),b.fromBufferAttribute(r,U),p.sub(h),u.sub(h),_.sub(g),b.sub(g);let W=1/(_.x*b.y-b.x*_.y);isFinite(W)&&(m.copy(p).multiplyScalar(b.y).addScaledVector(u,-_.y).multiplyScalar(W),f.copy(u).multiplyScalar(_.x).addScaledVector(p,-b.x).multiplyScalar(W),o[N].add(m),o[P].add(m),o[U].add(m),l[N].add(f),l[P].add(f),l[U].add(f))}let R=this.groups;R.length===0&&(R=[{start:0,count:t.count}]);for(let N=0,P=R.length;N<P;++N){let U=R[N],W=U.start,D=U.count;for(let k=W,X=Math.min(t.count,W+D);k<X;k+=3)S(t.getX(k+0),t.getX(k+1),t.getX(k+2))}let T=new z,w=new z,y=new z,d=new z;function M(N){y.fromBufferAttribute(s,N),d.copy(y);let P=o[N];T.copy(P),T.sub(y.multiplyScalar(y.dot(P))).normalize(),T.lengthSq()===0&&(Math.abs(d.x)<.9?T.set(1,0,0):T.set(0,1,0),T.crossVectors(d,T).normalize()),w.crossVectors(d,P);let W=w.dot(l[N])<0?-1:1;a.setXYZW(N,T.x,T.y,T.z,W)}for(let N=0,P=n.count;N<P;++N)c[N]&&M(N);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new sn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,g=n.count;u<g;u++)n.setXYZ(u,0,0,0);let s=new z,r=new z,a=new z,o=new z,l=new z,c=new z,h=new z,p=new z;if(t)for(let u=0,g=t.count;u<g;u+=3){let _=t.getX(u+0),b=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,b),a.fromBufferAttribute(e,m),h.subVectors(a,r),p.subVectors(s,r),h.cross(p),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,b),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(b,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,g=e.count;u<g;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),p.subVectors(s,r),h.cross(p),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)cn.fromBufferAttribute(t,e),cn.normalize(),t.setXYZ(e,cn.x,cn.y,cn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,p=o.normalized,u=new c.constructor(l.length*h),g=0,_=0;for(let b=0,m=l.length;b<m;b++){o.isInterleavedBufferAttribute?g=l[b]*o.data.stride+o.offset:g=l[b]*h;for(let f=0;f<h;f++)u[_++]=c[g++]}return new sn(u,h,p)}if(this.index===null)return Dt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,p=c.length;h<p;h++){let u=c[h],g=t(u,n);l.push(g)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let p=0,u=c.length;p<u;p++){let g=c[p];h.push(g.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],p=r[c];for(let u=0,g=p.length;u<g;u++)h.push(p[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let p=a[c];this.addGroup(p.start,p.count,p.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var so=new z,Vh=new z,Gh=new Ut,nn=class{constructor(t=new z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=so.subVectors(n,e).cross(Vh.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(so),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Gh.getNormalMatrix(t),s=this.coplanarPoint(so).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Hh=0,kn=class extends mn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Hh++}),this.uuid=Ps(),this.name="",this.type="Material",this.blending=Bi,this.side=qn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=yo,this.blendDst=Mo,this.blendEquation=oi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ot(0,0,0),this.blendAlpha=0,this.depthFunc=Ri,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=hr,this.stencilZFail=hr,this.stencilZPass=hr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Dt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Dt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ot().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new nn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Nt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Nt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var wn=new z,ro=new z,Xs=new z,qs=new z,ss=class{constructor(t=new z,e=new z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,wn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=wn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(wn.copy(this.origin).addScaledVector(this.direction,e),wn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){ro.copy(t).add(e).multiplyScalar(.5),Xs.copy(e).sub(t).normalize(),qs.copy(this.origin).sub(ro);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Xs),o=qs.dot(this.direction),l=-qs.dot(Xs),c=qs.lengthSq(),h=Math.abs(1-a*a),p,u,g,_;if(h>0)if(p=a*l-o,u=a*o-l,_=r*h,p>=0)if(u>=-_)if(u<=_){let b=1/h;p*=b,u*=b,g=p*(p+a*u+2*o)+u*(a*p+u+2*l)+c}else u=r,p=Math.max(0,-(a*u+o)),g=-p*p+u*(u+2*l)+c;else u=-r,p=Math.max(0,-(a*u+o)),g=-p*p+u*(u+2*l)+c;else u<=-_?(p=Math.max(0,-(-a*r+o)),u=p>0?-r:Math.min(Math.max(-r,-l),r),g=-p*p+u*(u+2*l)+c):u<=_?(p=0,u=Math.min(Math.max(-r,-l),r),g=u*(u+2*l)+c):(p=Math.max(0,-(a*r+o)),u=p>0?r:Math.min(Math.max(-r,-l),r),g=-p*p+u*(u+2*l)+c);else u=a>0?-r:r,p=Math.max(0,-(a*u+o)),g=-p*p+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(ro).addScaledVector(Xs,u),g}intersectSphere(t,e){if(t.radius<0)return null;wn.subVectors(t.center,this.origin);let n=wn.dot(this.direction),s=wn.dot(wn)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,p=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),p>=0?(o=(t.min.z-u.z)*p,l=(t.max.z-u.z)*p):(o=(t.max.z-u.z)*p,l=(t.min.z-u.z)*p),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,wn)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,p=t.x-a.x,u=t.y-a.y,g=t.z-a.z,_=e.x-a.x,b=e.y-a.y,m=e.z-a.z,f=n.x-a.x,S=n.y-a.y,R=n.z-a.z,T=Math.abs(l),w=Math.abs(c),y=Math.abs(h),d,M,N,P,U,W,D,k,X,Q,G,j;if(T>=w&&T>=y?(N=l,W=p,X=_,j=f,l>=0?(d=c,M=h,P=u,U=g,D=b,k=m,Q=S,G=R):(d=h,M=c,P=g,U=u,D=m,k=b,Q=R,G=S)):w>=y?(N=c,W=u,X=b,j=S,c>=0?(d=h,M=l,P=g,U=p,D=m,k=_,Q=R,G=f):(d=l,M=h,P=p,U=g,D=_,k=m,Q=f,G=R)):(N=h,W=g,X=m,j=R,h>=0?(d=l,M=c,P=p,U=u,D=_,k=b,Q=f,G=S):(d=c,M=l,P=u,U=p,D=b,k=_,Q=S,G=f)),N===0)return null;let q=d/N,C=M/N,Z=1/N,tt=P-q*W,pt=U-C*W,V=D-q*X,st=k-C*X,ft=Q-q*j,gt=G-C*j,at=ft*st-gt*V,wt=tt*gt-pt*ft,ae=V*pt-st*tt;if(s){if(at<0||wt<0||ae<0)return null}else if((at<0||wt<0||ae<0)&&(at>0||wt>0||ae>0))return null;let Rt=at+wt+ae;if(Rt===0)return null;let Yt=Z*(at*W+wt*X+ae*j);return(Rt>0?Yt<0:Yt>0)?null:this.at(Yt/Rt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Vn=class extends kn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.combine=So,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},El=new $t,ei=new ss,Ys=new zn,Rl=new z,Zs=new z,Js=new z,$s=new z,Cl=new z,Pl=new z,Il=new z,Ks=new Nt,Qs=new Nt,js=new Nt,ao=new te,tr=new te,Ll=new z,er=new z,ue=class extends Le{constructor(t=new qe,e=new Vn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){tr.setScalar(0);for(let c=0,h=a.length;c<h;c++){let p=l[c];p!==0&&(ao.fromBufferAttribute(a[c],e),o?tr.addScaledVector(ao,p):tr.addScaledVector(ao.sub(n),p))}n.add(tr)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ys.copy(n.boundingSphere),Ys.applyMatrix4(r),ei.copy(t.ray).recast(t.near),!(Ys.containsPoint(ei.origin)===!1&&(ei.intersectSphere(Ys,Rl)===null||ei.origin.distanceToSquared(Rl)>(t.far-t.near)**2))&&(El.copy(r).invert(),ei.copy(t.ray).applyMatrix4(El),!(n.boundingBox!==null&&ei.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ei)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,p=r.attributes.normal,u=r.groups,g=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,b=u.length;_<b;_++){let m=u[_],f=a[m.materialIndex],S=Math.max(m.start,g.start),R=Math.min(o.count,Math.min(m.start+m.count,g.start+g.count));for(let T=S,w=R;T<w;T+=3){let y=o.getX(T),d=o.getX(T+1),M=o.getX(T+2);s=nr(this,f,t,n,c,h,p,y,d,M),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let _=Math.max(0,g.start),b=Math.min(o.count,g.start+g.count);for(let m=_,f=b;m<f;m+=3){let S=o.getX(m),R=o.getX(m+1),T=o.getX(m+2);s=nr(this,a,t,n,c,h,p,S,R,T),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,b=u.length;_<b;_++){let m=u[_],f=a[m.materialIndex],S=Math.max(m.start,g.start),R=Math.min(l.count,Math.min(m.start+m.count,g.start+g.count));for(let T=S,w=R;T<w;T+=3){let y=T,d=T+1,M=T+2;s=nr(this,f,t,n,c,h,p,y,d,M),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let _=Math.max(0,g.start),b=Math.min(l.count,g.start+g.count);for(let m=_,f=b;m<f;m+=3){let S=m,R=m+1,T=m+2;s=nr(this,a,t,n,c,h,p,S,R,T),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Wh(i,t,e,n,s,r,a,o){let l;if(t.side===Me?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===qn,o),l===null)return null;er.copy(o),er.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(er);return c<e.near||c>e.far?null:{distance:c,point:er.clone(),object:i}}function nr(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Zs),i.getVertexAttribute("position",l,Js),i.getVertexAttribute("position",c,$s);let h=Wh(i,t,e,n,Zs,Js,$s,Ll);if(h){let p=new z;es.getBarycoord(Ll,Zs,Js,$s,p),s&&(i.getVertexAttribute("uv",o,Ks),i.getVertexAttribute("uv",l,Qs),i.getVertexAttribute("uv",c,js),h.uv=new Nt().addScaledVector(Ks,p.x).addScaledVector(Qs,p.y).addScaledVector(js,p.z)),r&&(i.getVertexAttribute("uv1",o,Ks),i.getVertexAttribute("uv1",l,Qs),i.getVertexAttribute("uv1",c,js),h.uv1=new Nt().addScaledVector(Ks,p.x).addScaledVector(Qs,p.y).addScaledVector(js,p.z)),a&&(i.getVertexAttribute("normal",o,Cl),i.getVertexAttribute("normal",l,Pl),i.getVertexAttribute("normal",c,Il),h.normal=new z().addScaledVector(Cl,p.x).addScaledVector(Pl,p.y).addScaledVector(Il,p.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new z,materialIndex:0};es.getNormal(Zs,Js,$s,u.normal),h.face=u,h.barycoord=p}return h}var rs=class extends we{constructor(t=null,e=1,n=1,s,r,a,o,l,c=oe,h=oe,p,u){super(null,a,o,l,c,h,s,r,p,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var as=class extends sn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Si=new $t,Dl=new $t,ir=[],Nl=new _n,Xh=new $t,Ji=new ue,$i=new zn,os=class extends ue{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new as(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Xh)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new _n),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Si),Nl.copy(t.boundingBox).applyMatrix4(Si),this.boundingBox.union(Nl)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new zn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Si),$i.copy(t.boundingSphere).applyMatrix4(Si),this.boundingSphere.union($i)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Ji.geometry=this.geometry,Ji.material=this.material,Ji.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),$i.copy(this.boundingSphere),$i.applyMatrix4(n),t.ray.intersectsSphere($i)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Si),Dl.multiplyMatrices(n,Si),Ji.matrixWorld=Dl,Ji.raycast(t,ir);for(let a=0,o=ir.length;a<o;a++){let l=ir[a];l.instanceId=r,l.object=this,e.push(l)}ir.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new as(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new rs(new Float32Array(s*this.count),s,this.count,Yr,ze));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ni=new zn,qh=new Nt(.5,.5),sr=new z,Gn=class{constructor(t=new nn,e=new nn,n=new nn,s=new nn,r=new nn,a=new nn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Xe,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],p=r[5],u=r[6],g=r[7],_=r[8],b=r[9],m=r[10],f=r[11],S=r[12],R=r[13],T=r[14],w=r[15];if(s[0].setComponents(c-a,g-h,f-_,w-S).normalize(),s[1].setComponents(c+a,g+h,f+_,w+S).normalize(),s[2].setComponents(c+o,g+p,f+b,w+R).normalize(),s[3].setComponents(c-o,g-p,f-b,w-R).normalize(),n)s[4].setComponents(l,u,m,T).normalize(),s[5].setComponents(c-l,g-u,f-m,w-T).normalize();else if(s[4].setComponents(c-l,g-u,f-m,w-T).normalize(),e===Xe)s[5].setComponents(c+l,g+u,f+m,w+T).normalize();else if(e===Ci)s[5].setComponents(l,u,m,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ni.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ni.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ni)}intersectsSprite(t){ni.center.set(0,0,0);let e=qh.distanceTo(t.center);return ni.radius=.7071067811865476+e,ni.applyMatrix4(t.matrixWorld),this.intersectsSphere(ni)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(sr.x=s.normal.x>0?t.max.x:t.min.x,sr.y=s.normal.y>0?t.max.y:t.min.y,sr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(sr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ul=new $t,wr=class i{constructor(){this.coordinateSystem=Xe,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Ul.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Gn),n[s].setFromProjectionMatrix(Ul,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Gn),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var ls=class extends we{constructor(t=[],e=Ln,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},cs=class extends we{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Cn=class extends we{constructor(t,e,n=rn,s,r,a,o=oe,l=oe,c,h=pn,p=1){if(h!==pn&&h!==vn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:p};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Li(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},hs=class extends Cn{constructor(t,e=rn,n=Ln,s,r,a=oe,o=oe,l,c=pn){let h={width:t,height:t,depth:1},p=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},us=class extends we{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Pn=class i extends qe{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],p=[],u=0,g=0;_("z","y","x",-1,-1,n,e,t,a,r,0),_("z","y","x",1,-1,n,e,-t,a,r,1),_("x","z","y",1,1,t,n,e,s,a,2),_("x","z","y",1,-1,t,n,-e,s,a,3),_("x","y","z",1,-1,t,e,n,s,r,4),_("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new he(c,3)),this.setAttribute("normal",new he(h,3)),this.setAttribute("uv",new he(p,2));function _(b,m,f,S,R,T,w,y,d,M,N){let P=T/d,U=w/M,W=T/2,D=w/2,k=y/2,X=d+1,Q=M+1,G=0,j=0,q=new z;for(let C=0;C<Q;C++){let Z=C*U-D;for(let tt=0;tt<X;tt++){let pt=tt*P-W;q[b]=pt*S,q[m]=Z*R,q[f]=k,c.push(q.x,q.y,q.z),q[b]=0,q[m]=0,q[f]=y>0?1:-1,h.push(q.x,q.y,q.z),p.push(tt/d),p.push(1-C/M),G+=1}}for(let C=0;C<M;C++)for(let Z=0;Z<d;Z++){let tt=u+Z+X*C,pt=u+Z+X*(C+1),V=u+(Z+1)+X*(C+1),st=u+(Z+1)+X*C;l.push(tt,pt,st),l.push(pt,V,st),j+=6}o.addGroup(g,j,N),g+=j,u+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var si=class i extends qe{constructor(t=[new Nt(0,-.5),new Nt(.5,0),new Nt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Gt(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,p=new z,u=new Nt,g=new z,_=new z,b=new z,m=0,f=0;for(let S=0;S<=t.length-1;S++)switch(S){case 0:m=t[S+1].x-t[S].x,f=t[S+1].y-t[S].y,g.x=f*1,g.y=-m,g.z=f*0,b.copy(g),g.normalize(),l.push(g.x,g.y,g.z);break;case t.length-1:b.normalize(),l.push(b.x,b.y,b.z);break;default:m=t[S+1].x-t[S].x,f=t[S+1].y-t[S].y,g.x=f*1,g.y=-m,g.z=f*0,_.copy(g),g.x+=b.x,g.y+=b.y,g.z+=b.z,g.normalize(),l.push(g.x,g.y,g.z),b.copy(_)}for(let S=0;S<=e;S++){let R=n+S*h*s,T=Math.sin(R),w=Math.cos(R);for(let y=0;y<=t.length-1;y++){p.x=t[y].x*T,p.y=t[y].y,p.z=t[y].x*w,a.push(p.x,p.y,p.z),u.x=S/e,u.y=y/(t.length-1),o.push(u.x,u.y);let d=l[3*y+0]*T,M=l[3*y+1],N=l[3*y+0]*w;c.push(d,M,N)}}for(let S=0;S<e;S++)for(let R=0;R<t.length-1;R++){let T=R+S*t.length,w=T,y=T+t.length,d=T+t.length+1,M=T+1;r.push(w,y,M),r.push(d,M,y)}this.setIndex(r),this.setAttribute("position",new he(a,3)),this.setAttribute("uv",new he(o,2)),this.setAttribute("normal",new he(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var ri=class i extends qe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,p=t/o,u=e/l,g=[],_=[],b=[],m=[];for(let f=0;f<h;f++){let S=f*u-a;for(let R=0;R<c;R++){let T=R*p-r;_.push(T,-S,0),b.push(0,0,1),m.push(R/o),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let S=0;S<o;S++){let R=S+c*f,T=S+c*(f+1),w=S+1+c*(f+1),y=S+1+c*f;g.push(R,T,y),g.push(T,w,y)}this.setIndex(g),this.setAttribute("position",new he(_,3)),this.setAttribute("normal",new he(b,3)),this.setAttribute("uv",new he(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var ds=class i extends qe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],p=new z,u=new z,g=[],_=[],b=[],m=[];for(let f=0;f<=n;f++){let S=[],R=f/n,T=a+R*o,w=t*Math.cos(T),y=Math.sqrt(t*t-w*w),d=0;f===0&&a===0?d=.5/e:f===n&&l===Math.PI&&(d=-.5/e);for(let M=0;M<=e;M++){let N=M/e,P=s+N*r;p.x=-y*Math.cos(P),p.y=w,p.z=y*Math.sin(P),_.push(p.x,p.y,p.z),u.copy(p).normalize(),b.push(u.x,u.y,u.z),m.push(N+d,1-R),S.push(c++)}h.push(S)}for(let f=0;f<n;f++)for(let S=0;S<e;S++){let R=h[f][S+1],T=h[f][S],w=h[f+1][S],y=h[f+1][S+1];(f!==0||a>0)&&g.push(R,T,y),(f!==n-1||l<Math.PI)&&g.push(T,w,y)}this.setIndex(g),this.setAttribute("position",new he(_,3)),this.setAttribute("normal",new he(b,3)),this.setAttribute("uv",new he(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function hi(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Fl(s))s.isRenderTargetTexture?(Dt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Fl(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Ee(i){let t={};for(let e=0;e<i.length;e++){let n=hi(i[e]);for(let s in n)t[s]=n[s]}return t}function Fl(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Yh(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Ho(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Xt.workingColorSpace}var Pc={clone:hi,merge:Ee},Zh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Jh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ye=class extends kn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Zh,this.fragmentShader=Jh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=hi(t.uniforms),this.uniformsGroups=Yh(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Ot().setHex(s.value);break;case"v2":this.uniforms[n].value=new Nt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new z().fromArray(s.value);break;case"v4":this.uniforms[n].value=new te().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ut().fromArray(s.value);break;case"m4":this.uniforms[n].value=new $t().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Er=class extends Ye{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},In=class extends kn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ot(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ea,this.normalScale=new Nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Rr=class extends kn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=gc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Cr=class extends kn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function bi(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function rr(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Hn=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Pr=class extends Hn{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:co,endingEnd:co}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case ho:r=t,o=2*e-n;break;case uo:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ho:a=t,l=2*n-e;break;case uo:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,p=this._offsetNext,u=this._weightPrev,g=this._weightNext,_=(n-e)/(s-e),b=_*_,m=b*_,f=-u*m+2*u*b-u*_,S=(1+u)*m+(-1.5-2*u)*b+(-.5+u)*_+1,R=(-1-g)*m+(1.5+g)*b+.5*_,T=g*m-g*b;for(let w=0;w!==o;++w)r[w]=f*a[h+w]+S*a[c+w]+R*a[l+w]+T*a[p+w];return r}},Ir=class extends Hn{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),p=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*p+a[l+u]*h;return r}},Lr=class extends Hn{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Dr=class extends Hn{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,p=this.outTangents;if(!h||!p){let _=(n-e)/(s-e),b=1-_;for(let m=0;m!==o;++m)r[m]=a[c+m]*b+a[l+m]*_;return r}let u=o*2,g=t-1;for(let _=0;_!==o;++_){let b=a[c+_],m=a[l+_],f=g*u+_*2,S=p[f],R=p[f+1],T=t*u+_*2,w=h[T],y=h[T+1],d=Kh(n,e,S,w,s);r[_]=Ic(d,b,R,y,m)}return r}};function Ic(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function $h(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Kh(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Ic(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=$h(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Be=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=bi(e,this.TimeBufferType),this.values=bi(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:bi(t.times,Array),values:bi(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),rr(t.settings)&&(n.settings={inTangents:bi(t.settings.inTangents,Array),outTangents:bi(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Lr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ir(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Pr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Dr(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ki:e=this.InterpolantFactoryMethodDiscrete;break;case Mr:e=this.InterpolantFactoryMethodLinear;break;case cr:e=this.InterpolantFactoryMethodSmooth;break;case lo:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Dt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ki;case this.InterpolantFactoryMethodLinear:return Mr;case this.InterpolantFactoryMethodSmooth:return cr;case this.InterpolantFactoryMethodBezier:return lo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;rr(this.settings)&&(Ol(this.settings.inTangents,t),Ol(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;rr(this.settings)&&(Bl(this.settings.inTangents,t),Bl(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ct("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ct("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ct("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Ct("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&bh(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ct("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===cr,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let p=o*n,u=p-n,g=p+n;for(let _=0;_!==n;++_){let b=e[p+_];if(b!==e[u+_]||b!==e[g+_]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let p=o*n,u=a*n;for(let g=0;g!==n;++g)e[u+g]=e[p+g]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,rr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Ol(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Bl(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Be.prototype.ValueTypeName="";Be.prototype.TimeBufferType=Float32Array;Be.prototype.ValueBufferType=Float32Array;Be.prototype.DefaultInterpolation=Mr;var Wn=class extends Be{constructor(t,e,n){super(t,e,n)}};Wn.prototype.ValueTypeName="bool";Wn.prototype.ValueBufferType=Array;Wn.prototype.DefaultInterpolation=Ki;Wn.prototype.InterpolantFactoryMethodLinear=void 0;Wn.prototype.InterpolantFactoryMethodSmooth=void 0;var Nr=class extends Be{constructor(t,e,n,s){super(t,e,n,s)}};Nr.prototype.ValueTypeName="color";var Ur=class extends Be{constructor(t,e,n,s){super(t,e,n,s)}};Ur.prototype.ValueTypeName="number";var Fr=class extends Hn{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)gn.slerpFlat(r,0,a,c-o,a,c,l);return r}},fs=class extends Be{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Fr(this.times,this.values,this.getValueSize(),t)}};fs.prototype.ValueTypeName="quaternion";fs.prototype.InterpolantFactoryMethodSmooth=void 0;var Xn=class extends Be{constructor(t,e,n){super(t,e,n)}};Xn.prototype.ValueTypeName="string";Xn.prototype.ValueBufferType=Array;Xn.prototype.DefaultInterpolation=Ki;Xn.prototype.InterpolantFactoryMethodLinear=void 0;Xn.prototype.InterpolantFactoryMethodSmooth=void 0;var Or=class extends Be{constructor(t,e,n,s){super(t,e,n,s)}};Or.prototype.ValueTypeName="vector";var ur={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(zl(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!zl(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function zl(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Br=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,p){return c.push(h,p),this},this.removeHandler=function(h){let p=c.indexOf(h);return p!==-1&&c.splice(p,2),this},this.getHandler=function(h){for(let p=0,u=c.length;p<u;p+=2){let g=c[p],_=c[p+1];if(g.global&&(g.lastIndex=0),g.test(h))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Lc=new Br,Ui=class{constructor(t){this.manager=t!==void 0?t:Lc,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ui.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ai=new WeakMap,zr=class extends Ui{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=ur.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let p=Ai.get(a);p===void 0&&(p=[],Ai.set(a,p)),p.push({onLoad:e,onError:s})}return a}let o=Pi("img");function l(){h(),e&&e(this);let p=Ai.get(this)||[];for(let u=0;u<p.length;u++){let g=p[u];g.onLoad&&g.onLoad(this)}Ai.delete(this),r.manager.itemEnd(t)}function c(p){h(),s&&s(p),ur.remove(`image:${t}`);let u=Ai.get(this)||[];for(let g=0;g<u.length;g++){let _=u[g];_.onError&&_.onError(p)}Ai.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),ur.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var ps=class extends Ui{constructor(t){super(t)}load(t,e,n,s){let r=new we,a=new zr(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},kr=class extends Le{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ot(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var oo=new $t,kl=new z,Vl=new z,Vr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Nt(512,512),this.mapType=De,this.map=null,this.mapPass=null,this.matrix=new $t,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Gn,this._frameExtents=new Nt(1,1),this._viewportCount=1,this._viewports=[new te(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;kl.setFromMatrixPosition(t.matrixWorld),e.position.copy(kl),Vl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Vl),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){oo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(oo,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Ci||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(oo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ar=new z,or=new gn,hn=new z,ms=class extends Le{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $t,this.projectionMatrix=new $t,this.projectionMatrixInverse=new $t,this.coordinateSystem=Xe,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ar,or,hn),hn.x===1&&hn.y===1&&hn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ar,or,hn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(ar,or,hn),hn.x===1&&hn.y===1&&hn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ar,or,hn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Bn=new z,Gl=new Nt,Hl=new Nt,Pe=class extends ms{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Sr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ba*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Sr*2*Math.atan(Math.tan(Ba*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Bn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Bn.x,Bn.y).multiplyScalar(-t/Bn.z),Bn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Bn.x,Bn.y).multiplyScalar(-t/Bn.z)}getViewSize(t,e){return this.getViewBounds(t,Gl,Hl),e.subVectors(Hl,Gl)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ba*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var gs=class extends ms{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},fo=class extends Vr{constructor(){super(new gs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},_s=class extends kr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Le.DEFAULT_UP),this.updateMatrix(),this.target=new Le,this.shadow=new fo}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Ti=-90,wi=1,Fi=class extends Le{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Pe(Ti,wi,t,e);s.layers=this.layers,this.add(s);let r=new Pe(Ti,wi,t,e);r.layers=this.layers,this.add(r);let a=new Pe(Ti,wi,t,e);a.layers=this.layers,this.add(a);let o=new Pe(Ti,wi,t,e);o.layers=this.layers,this.add(o);let l=new Pe(Ti,wi,t,e);l.layers=this.layers,this.add(l);let c=new Pe(Ti,wi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Xe)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ci)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,p=t.getRenderTarget(),u=t.getActiveCubeFace(),g=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let b=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=b,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(p,u,g),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},Gr=class extends Pe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Wo="\\[\\]\\.:\\/",Qh=new RegExp("["+Wo+"]","g"),Xo="[^"+Wo+"]",jh="[^"+Wo.replace("\\.","")+"]",tu=/((?:WC+[\/:])*)/.source.replace("WC",Xo),eu=/(WCOD+)?/.source.replace("WCOD",jh),nu=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Xo),iu=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Xo),su=new RegExp("^"+tu+eu+nu+iu+"$"),ru=["material","materials","bones","map"],lr=["__proto__","constructor","prototype"],po=class{constructor(t,e,n){let s=n||ne.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ne=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Qh,"")}static parseTrackName(t){let e=su.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);ru.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Dt("PropertyBinding: No target node found for track: "+this.path+".");return}if(lr.includes(n)||lr.includes(e.objectIndex)||lr.includes(s)||lr.includes(r)){Ct("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Ct("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ct("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ct("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ct("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ct("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Ct("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Ct("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Ct("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ct("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ct("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Ct("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ne.Composite=po;ne.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ne.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ne.prototype.GetterByBindingType=[ne.prototype._getValue_direct,ne.prototype._getValue_array,ne.prototype._getValue_arrayElement,ne.prototype._getValue_toArray];ne.prototype.SetterByBindingTypeAndVersioning=[[ne.prototype._setValue_direct,ne.prototype._setValue_direct_setNeedsUpdate,ne.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ne.prototype._setValue_array,ne.prototype._setValue_array_setNeedsUpdate,ne.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ne.prototype._setValue_arrayElement,ne.prototype._setValue_arrayElement_setNeedsUpdate,ne.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ne.prototype._setValue_fromArray,ne.prototype._setValue_fromArray_setNeedsUpdate,ne.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ng=new Float32Array(1);var Wl=new $t,xs=class{constructor(t,e,n=0,s=1/0){this.ray=new ss(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Di,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Ct("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Wl.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Wl),this}intersectObject(t,e=!0,n=[]){return mo(t,this,n,e),n.sort(Xl),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)mo(t[s],this,n,e);return n.sort(Xl),n}};function Xl(i,t){return i.distance-t.distance}function mo(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)mo(r[a],t,e,!0)}}var go=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function qo(i,t,e,n){let s=au(n);switch(e){case Uo:return i*t;case Yr:return i*t/s.components*s.byteLength;case Zr:return i*t/s.components*s.byteLength;case Zn:return i*t*2/s.components*s.byteLength;case Jr:return i*t*2/s.components*s.byteLength;case Fo:return i*t*3/s.components*s.byteLength;case on:return i*t*4/s.components*s.byteLength;case $r:return i*t*4/s.components*s.byteLength;case As:case Ts:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ws:case Es:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Qr:case ta:return Math.max(i,16)*Math.max(t,8)/4;case Kr:case jr:return Math.max(i,8)*Math.max(t,8)/2;case ea:case na:case sa:case ra:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ia:case Rs:case aa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case oa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case la:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ca:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ha:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ua:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case da:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case fa:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case pa:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ma:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ga:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case _a:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case xa:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case va:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ya:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ma:case Sa:case ba:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Aa:case Ta:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Cs:case wa:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function au(i){switch(i){case De:case Io:return{byteLength:1,components:1};case zi:case Lo:case an:return{byteLength:2,components:1};case Xr:case qr:return{byteLength:2,components:4};case rn:case Wr:case ze:return{byteLength:4,components:1};case Do:case No:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Dt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function th(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function lu(i){let t=new WeakMap;function e(l,c){let h=l.array,p=l.usage,u=h.byteLength,g=i.createBuffer();i.bindBuffer(c,g),i.bufferData(c,h,p),l.onUploadCallback();let _;if(h instanceof Float32Array)_=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)_=i.HALF_FLOAT;else if(h instanceof Uint16Array)_=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)_=i.SHORT;else if(h instanceof Uint32Array)_=i.UNSIGNED_INT;else if(h instanceof Int32Array)_=i.INT;else if(h instanceof Int8Array)_=i.BYTE;else if(h instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:g,type:_,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let p=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,p);else{u.sort(s);let g=0;for(let _=1;_<u.length;_++){let b=u[g],m=u[_];m.start<=b.start+b.count+1?b.count=Math.max(b.count,m.start+m.count-b.start):(++g,u[g]=m)}u.length=g+1;for(let _=0,b=u.length;_<b;_++){let m=u[_];i.bufferSubData(h,m.start*p.BYTES_PER_ELEMENT,p,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let p=t.get(l);(!p||p.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var cu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,hu=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,uu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,du=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,fu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,pu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,mu=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,gu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,_u=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,xu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,vu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,yu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Mu=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Su=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bu=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Au=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Tu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,wu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Eu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ru=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Cu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Pu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Iu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Lu=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Du=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Nu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Uu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Fu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ou=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Bu="gl_FragColor = linearToOutputTexel( gl_FragColor );",zu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ku=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Vu=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Gu=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Hu=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Wu=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Xu=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,qu=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Yu=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Zu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ju=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,$u=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ku=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Qu=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ju=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,td=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,ed=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,nd=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,id=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,sd=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,rd=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,ad=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,od=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,ld=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,cd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,hd=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,ud=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,dd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,md=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,gd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,_d=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,xd=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,vd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,yd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Md=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Sd=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,bd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ad=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Td=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Ed=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Rd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Id=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Ld=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Dd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Nd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ud=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Fd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Od=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Bd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,zd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,kd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Vd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Gd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Hd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Wd=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Xd=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,qd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Yd=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Zd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Jd=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,$d=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Kd=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Qd=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,jd=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ef=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,nf=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,sf=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,rf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,af=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,of=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,lf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,cf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,hf=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,uf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,df=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ff=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mf=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,gf=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,_f=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,xf=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,vf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,yf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mf=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Sf=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,bf=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Af=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Tf=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,wf=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ef=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Rf=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Cf=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Pf=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,If=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Lf=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Df=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Nf=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Uf=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ff=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Of=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Bf=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,zf=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,kf=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Vf=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Gf=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,kt={alphahash_fragment:cu,alphahash_pars_fragment:hu,alphamap_fragment:uu,alphamap_pars_fragment:du,alphatest_fragment:fu,alphatest_pars_fragment:pu,aomap_fragment:mu,aomap_pars_fragment:gu,batching_pars_vertex:_u,batching_vertex:xu,begin_vertex:vu,beginnormal_vertex:yu,bsdfs:Mu,iridescence_fragment:Su,bumpmap_pars_fragment:bu,clipping_planes_fragment:Au,clipping_planes_pars_fragment:Tu,clipping_planes_pars_vertex:wu,clipping_planes_vertex:Eu,color_fragment:Ru,color_pars_fragment:Cu,color_pars_vertex:Pu,color_vertex:Iu,common:Lu,defaultnormal_vertex:Du,displacementmap_pars_vertex:Nu,displacementmap_vertex:Uu,emissivemap_fragment:Fu,emissivemap_pars_fragment:Ou,colorspace_fragment:Bu,colorspace_pars_fragment:zu,envmap_fragment:ku,envmap_common_pars_fragment:Vu,envmap_pars_fragment:Gu,envmap_pars_vertex:Hu,envmap_physical_pars_fragment:td,envmap_vertex:Wu,fog_vertex:Xu,fog_pars_vertex:qu,fog_fragment:Yu,fog_pars_fragment:Zu,gradientmap_pars_fragment:Ju,lightmap_pars_fragment:$u,lights_lambert_fragment:Ku,lights_lambert_pars_fragment:Qu,lights_pars_begin:ju,lights_toon_fragment:ed,lights_toon_pars_fragment:nd,lights_phong_fragment:id,lights_phong_pars_fragment:sd,lights_physical_fragment:rd,lights_physical_pars_fragment:ad,lights_fragment_begin:od,lights_fragment_maps:ld,lights_fragment_end:cd,lightprobes_pars_fragment:hd,logdepthbuf_fragment:ud,logdepthbuf_pars_fragment:dd,logdepthbuf_pars_vertex:fd,logdepthbuf_vertex:pd,map_fragment:md,map_pars_fragment:gd,map_particle_fragment:_d,map_particle_pars_fragment:xd,metalnessmap_fragment:vd,metalnessmap_pars_fragment:yd,morphinstance_vertex:Md,morphcolor_vertex:Sd,morphnormal_vertex:bd,morphtarget_pars_vertex:Ad,morphtarget_vertex:Td,normal_fragment_begin:wd,normal_fragment_maps:Ed,normal_pars_fragment:Rd,normal_pars_vertex:Cd,normal_vertex:Pd,normalmap_pars_fragment:Id,clearcoat_normal_fragment_begin:Ld,clearcoat_normal_fragment_maps:Dd,clearcoat_pars_fragment:Nd,iridescence_pars_fragment:Ud,opaque_fragment:Fd,packing:Od,premultiplied_alpha_fragment:Bd,project_vertex:zd,dithering_fragment:kd,dithering_pars_fragment:Vd,roughnessmap_fragment:Gd,roughnessmap_pars_fragment:Hd,shadowmap_pars_fragment:Wd,shadowmap_pars_vertex:Xd,shadowmap_vertex:qd,shadowmask_pars_fragment:Yd,skinbase_vertex:Zd,skinning_pars_vertex:Jd,skinning_vertex:$d,skinnormal_vertex:Kd,specularmap_fragment:Qd,specularmap_pars_fragment:jd,tonemapping_fragment:tf,tonemapping_pars_fragment:ef,transmission_fragment:nf,transmission_pars_fragment:sf,uv_pars_fragment:rf,uv_pars_vertex:af,uv_vertex:of,worldpos_vertex:lf,background_vert:cf,background_frag:hf,backgroundCube_vert:uf,backgroundCube_frag:df,cube_vert:ff,cube_frag:pf,depth_vert:mf,depth_frag:gf,distance_vert:_f,distance_frag:xf,equirect_vert:vf,equirect_frag:yf,linedashed_vert:Mf,linedashed_frag:Sf,meshbasic_vert:bf,meshbasic_frag:Af,meshlambert_vert:Tf,meshlambert_frag:wf,meshmatcap_vert:Ef,meshmatcap_frag:Rf,meshnormal_vert:Cf,meshnormal_frag:Pf,meshphong_vert:If,meshphong_frag:Lf,meshphysical_vert:Df,meshphysical_frag:Nf,meshtoon_vert:Uf,meshtoon_frag:Ff,points_vert:Of,points_frag:Bf,shadow_vert:zf,shadow_frag:kf,sprite_vert:Vf,sprite_frag:Gf},Ds=class extends Oe{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ls(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Pn(5,5,5),r=new Ye({name:"CubemapFromEquirect",uniforms:hi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Me,blending:ai});r.uniforms.tEquirect.value=e;let a=new ue(s,r),o=e.minFilter;return e.minFilter===li&&(e.minFilter=Ie),new Fi(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Ia=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Fi(1,10,null),this._boxMesh=new ue(new Pn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Ln||t.mapping===Yn?(this._cubemapMaterial===null&&(this._cubemapMaterial=Nc(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Dc(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Nc(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Dc(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function La(i,t,e){return new Ds(i,{minFilter:li,generateMipmaps:t,type:an,colorSpace:Qi,depthBuffer:e})}function Gi(i,t,e){return new Ye({name:i,uniforms:t,vertexShader:kt.cube_vert,fragmentShader:e,side:Me,blending:ai,depthTest:!1,depthWrite:!1})}function Dc(i){return Gi(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Nc(i){return Gi(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Hf=256,Uc=256,Wf=512,Jo=class{constructor(t){this._cubeMapGenerator=new Ia(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Ra(6/r),16),Hf),o=Math.min(2*a,Uc),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=La(a,!1,!1),n.texture.minFilter=Ie);let p=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Xf());let u=this._blurMaterial.uniforms;return u.envMap.value=p.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(p.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Ln||t.mapping===Yn?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Ra(s),Uc),Wf);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=La(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Xf(){return Gi("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var vt={common:{diffuse:{value:new Ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ut},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ut}},envmap:{envMap:{value:null},envMapRotation:{value:new Ut},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ut}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ut}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ut},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ut},normalScale:{value:new Nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ut},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ut}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ut}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ut}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ot(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0},uvTransform:{value:new Ut}},sprite:{diffuse:{value:new Ot(16777215)},opacity:{value:1},center:{value:new Nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ut},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0}}},Mn={basic:{uniforms:Ee([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.fog]),vertexShader:kt.meshbasic_vert,fragmentShader:kt.meshbasic_frag},lambert:{uniforms:Ee([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new Ot(0)},envMapIntensity:{value:1}}]),vertexShader:kt.meshlambert_vert,fragmentShader:kt.meshlambert_frag},phong:{uniforms:Ee([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new Ot(0)},specular:{value:new Ot(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:kt.meshphong_vert,fragmentShader:kt.meshphong_frag},standard:{uniforms:Ee([vt.common,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.roughnessmap,vt.metalnessmap,vt.fog,vt.lights,{emissive:{value:new Ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:kt.meshphysical_vert,fragmentShader:kt.meshphysical_frag},toon:{uniforms:Ee([vt.common,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.gradientmap,vt.fog,vt.lights,{emissive:{value:new Ot(0)}}]),vertexShader:kt.meshtoon_vert,fragmentShader:kt.meshtoon_frag},matcap:{uniforms:Ee([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,{matcap:{value:null}}]),vertexShader:kt.meshmatcap_vert,fragmentShader:kt.meshmatcap_frag},points:{uniforms:Ee([vt.points,vt.fog]),vertexShader:kt.points_vert,fragmentShader:kt.points_frag},dashed:{uniforms:Ee([vt.common,vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:kt.linedashed_vert,fragmentShader:kt.linedashed_frag},depth:{uniforms:Ee([vt.common,vt.displacementmap]),vertexShader:kt.depth_vert,fragmentShader:kt.depth_frag},normal:{uniforms:Ee([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,{opacity:{value:1}}]),vertexShader:kt.meshnormal_vert,fragmentShader:kt.meshnormal_frag},sprite:{uniforms:Ee([vt.sprite,vt.fog]),vertexShader:kt.sprite_vert,fragmentShader:kt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ut},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:kt.background_vert,fragmentShader:kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ut}},vertexShader:kt.backgroundCube_vert,fragmentShader:kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:kt.cube_vert,fragmentShader:kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:kt.equirect_vert,fragmentShader:kt.equirect_frag},distance:{uniforms:Ee([vt.common,vt.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:kt.distance_vert,fragmentShader:kt.distance_frag},shadow:{uniforms:Ee([vt.lights,vt.fog,{color:{value:new Ot(0)},opacity:{value:1}}]),vertexShader:kt.shadow_vert,fragmentShader:kt.shadow_frag}};Mn.physical={uniforms:Ee([Mn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ut},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ut},clearcoatNormalScale:{value:new Nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ut},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ut},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ut},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ut},sheen:{value:0},sheenColor:{value:new Ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ut},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ut},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ut},transmissionSamplerSize:{value:new Nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ut},attenuationDistance:{value:0},attenuationColor:{value:new Ot(0)},specularColor:{value:new Ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ut},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ut},anisotropyVector:{value:new Nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ut}}]),vertexShader:kt.meshphysical_vert,fragmentShader:kt.meshphysical_frag};var Ca={r:0,b:0,g:0},qf=new $t,eh=new Ut;eh.set(-1,0,0,0,1,0,0,0,1);function Yf(i,t,e,n,s,r){let a=new Ot(0),o=s===!0?0:1,l,c,h=null,p=0,u=null,g=new WeakMap,_=null;function b(w){let y=w.isScene===!0?w.background:null;if(y&&y.isTexture){let d=y.mapping;(d===Ln||d===Yn||d===Ss||d===bs)&&w.backgroundBlurriness>0&&y.isPMREMTexture===!1?y=m(w):y=t.get(y)}return y}function m(w){let y=w.background,d=g.get(w);d===void 0&&(d={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){d.texture.removeEventListener("dispose",d.onTextureDispose),d.texture=null,d.renderTarget.dispose(),d.renderTarget=null}},g.set(w,d));let M=w.backgroundBlurriness;if(d.texture!==y||d.version!==y.pmremVersion||d.blurriness!==M){let N=y.image;if(!(N&&(y.isCubeTexture===!0?N.length===6&&N.includes(void 0)===!1:N.height>0)))return null;_===null&&(_=new Jo(i)),d.renderTarget=_.fromTexture(y,M,d.renderTarget),d.texture!==y&&(d.texture!==null&&d.texture.removeEventListener("dispose",d.onTextureDispose),y.addEventListener("dispose",d.onTextureDispose),d.texture=y),d.version=y.pmremVersion,d.blurriness=M}return d.renderTarget.texture}function f(w){let y=!1,d=b(w);d===null?R(a,o):d&&d.isColor&&(R(d,1),y=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?e.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function S(w,y){let d=b(y);d&&d.isCubeTexture?(c===void 0&&(c=new ue(new Pn(1,1,1),new Ye({name:"BackgroundCubeMaterial",uniforms:hi(Mn.backgroundCube.uniforms),vertexShader:Mn.backgroundCube.vertexShader,fragmentShader:Mn.backgroundCube.fragmentShader,side:Me,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,N,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=d,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(qf.makeRotationFromEuler(y.backgroundRotation)).transpose(),d.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(eh),c.material.toneMapped=Xt.getTransfer(d.colorSpace)!==Jt,(h!==d||p!==d.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=d,p=d.version,u=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):d&&d.isTexture&&(l===void 0&&(l=new ue(new ri(2,2),new Ye({name:"BackgroundMaterial",uniforms:hi(Mn.background.uniforms),vertexShader:Mn.background.vertexShader,fragmentShader:Mn.background.fragmentShader,side:qn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=d,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=Xt.getTransfer(d.colorSpace)!==Jt,d.matrixAutoUpdate===!0&&d.updateMatrix(),l.material.uniforms.uvTransform.value.copy(d.matrix),(h!==d||p!==d.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=d,p=d.version,u=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function R(w,y){w.getRGB(Ca,Ho(i)),e.buffers.color.setClear(Ca.r,Ca.g,Ca.b,y,r)}function T(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),g=new WeakMap,_!==null&&(_.dispose(),_=null)}return{getClearColor:function(){return a},setClearColor:function(w,y=1){a.set(w),o=y,R(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,R(a,o)},render:f,addToRenderList:S,dispose:T}}function Zf(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(U,W,D,k,X){let Q=!1,G=p(U,k,D,W);r!==G&&(r=G,c(r.object)),Q=g(U,k,D,X),Q&&_(U,k,D,X),X!==null&&t.update(X,i.ELEMENT_ARRAY_BUFFER),(Q||a)&&(a=!1,T(U,W,D,k),X!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(X).buffer))}function l(){return i.createVertexArray()}function c(U){return i.bindVertexArray(U)}function h(U){return i.deleteVertexArray(U)}function p(U,W,D,k){let X=k.wireframe===!0,Q=n[W.id];Q===void 0&&(Q={},n[W.id]=Q);let G=U.isInstancedMesh===!0?U.id:0,j=Q[G];j===void 0&&(j={},Q[G]=j);let q=j[D.id];q===void 0&&(q={},j[D.id]=q);let C=q[X];return C===void 0&&(C=u(l()),q[X]=C),C}function u(U){let W=[],D=[],k=[];for(let X=0;X<e;X++)W[X]=0,D[X]=0,k[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:W,enabledAttributes:D,attributeDivisors:k,object:U,attributes:{},index:null}}function g(U,W,D,k){let X=r.attributes,Q=W.attributes,G=0,j=D.getAttributes();for(let q in j)if(j[q].location>=0){let Z=X[q],tt=Q[q];if(tt===void 0&&(q==="instanceMatrix"&&U.instanceMatrix&&(tt=U.instanceMatrix),q==="instanceColor"&&U.instanceColor&&(tt=U.instanceColor)),Z===void 0||Z.attribute!==tt||tt&&Z.data!==tt.data)return!0;G++}return r.attributesNum!==G||r.index!==k}function _(U,W,D,k){let X={},Q=W.attributes,G=0,j=D.getAttributes();for(let q in j)if(j[q].location>=0){let Z=Q[q];Z===void 0&&(q==="instanceMatrix"&&U.instanceMatrix&&(Z=U.instanceMatrix),q==="instanceColor"&&U.instanceColor&&(Z=U.instanceColor));let tt={};tt.attribute=Z,Z&&Z.data&&(tt.data=Z.data),X[q]=tt,G++}r.attributes=X,r.attributesNum=G,r.index=k}function b(){let U=r.newAttributes;for(let W=0,D=U.length;W<D;W++)U[W]=0}function m(U){f(U,0)}function f(U,W){let D=r.newAttributes,k=r.enabledAttributes,X=r.attributeDivisors;D[U]=1,k[U]===0&&(i.enableVertexAttribArray(U),k[U]=1),X[U]!==W&&(i.vertexAttribDivisor(U,W),X[U]=W)}function S(){let U=r.newAttributes,W=r.enabledAttributes;for(let D=0,k=W.length;D<k;D++)W[D]!==U[D]&&(i.disableVertexAttribArray(D),W[D]=0)}function R(U,W,D,k,X,Q,G){G===!0?i.vertexAttribIPointer(U,W,D,X,Q):i.vertexAttribPointer(U,W,D,k,X,Q)}function T(U,W,D,k){b();let X=k.attributes,Q=D.getAttributes(),G=W.defaultAttributeValues;for(let j in Q){let q=Q[j];if(q.location>=0){let C=X[j];if(C===void 0&&(j==="instanceMatrix"&&U.instanceMatrix&&(C=U.instanceMatrix),j==="instanceColor"&&U.instanceColor&&(C=U.instanceColor)),C!==void 0){let Z=C.normalized,tt=C.itemSize,pt=t.get(C);if(pt===void 0)continue;let V=pt.buffer,st=pt.type,ft=pt.bytesPerElement,gt=st===i.INT||st===i.UNSIGNED_INT||C.gpuType===Wr;if(C.isInterleavedBufferAttribute){let at=C.data,wt=at.isInterleavedBuffer===!0?at.stride:at.itemSize,ae=C.offset;if(at.isInstancedInterleavedBuffer||at.isInstancedBufferAttribute){for(let Rt=0;Rt<q.locationSize;Rt++)f(q.location+Rt,at.meshPerAttribute);U.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let Rt=0;Rt<q.locationSize;Rt++)m(q.location+Rt);i.bindBuffer(i.ARRAY_BUFFER,V);for(let Rt=0;Rt<q.locationSize;Rt++)R(q.location+Rt,tt/q.locationSize,st,Z,wt*ft,(ae+tt/q.locationSize*Rt)*ft,gt)}else{if(C.isInstancedBufferAttribute){for(let at=0;at<q.locationSize;at++)f(q.location+at,C.meshPerAttribute);U.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=C.meshPerAttribute*C.count)}else for(let at=0;at<q.locationSize;at++)m(q.location+at);i.bindBuffer(i.ARRAY_BUFFER,V);for(let at=0;at<q.locationSize;at++)R(q.location+at,tt/q.locationSize,st,Z,tt*ft,tt/q.locationSize*at*ft,gt)}}else if(G!==void 0){let Z=G[j];if(Z!==void 0)switch(Z.length){case 2:i.vertexAttrib2fv(q.location,Z);break;case 3:i.vertexAttrib3fv(q.location,Z);break;case 4:i.vertexAttrib4fv(q.location,Z);break;default:i.vertexAttrib1fv(q.location,Z)}}}}S()}function w(){N();for(let U in n){let W=n[U];for(let D in W){let k=W[D];for(let X in k){let Q=k[X];for(let G in Q)h(Q[G].object),delete Q[G];delete k[X]}}delete n[U]}}function y(U){if(n[U.id]===void 0)return;let W=n[U.id];for(let D in W){let k=W[D];for(let X in k){let Q=k[X];for(let G in Q)h(Q[G].object),delete Q[G];delete k[X]}}delete n[U.id]}function d(U){for(let W in n){let D=n[W];for(let k in D){let X=D[k];if(X[U.id]===void 0)continue;let Q=X[U.id];for(let G in Q)h(Q[G].object),delete Q[G];delete X[U.id]}}}function M(U){for(let W in n){let D=n[W],k=U.isInstancedMesh===!0?U.id:0,X=D[k];if(X!==void 0){for(let Q in X){let G=X[Q];for(let j in G)h(G[j].object),delete G[j];delete X[Q]}delete D[k],Object.keys(D).length===0&&delete n[W]}}}function N(){P(),a=!0,r!==s&&(r=s,c(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:N,resetDefaultState:P,dispose:w,releaseStatesOfGeometry:y,releaseStatesOfObject:M,releaseStatesOfProgram:d,initAttributes:b,enableAttribute:m,disableUnusedAttributes:S}}function Jf(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let g=0;g<h;g++)u+=c[g];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function $f(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let d=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(d){return!(d!==on&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(d){let M=d===an&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(d!==De&&d!==ze&&!M&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(d){if(d==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Dt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&p===!1;e.reversedDepthBuffer===!0&&p===!1&&Dt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&p===!0&&Dt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),R=i.getParameter(i.MAX_VARYING_VECTORS),T=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),y=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:p,maxTextures:g,maxVertexTextures:_,maxTextureSize:b,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:S,maxVaryings:R,maxFragmentUniforms:T,maxSamples:w,samples:y}}function Kf(i){let t=this,e=null,n=0,s=!1,r=!1,a=new nn,o=new Ut,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,u){let g=p.length!==0||u||n!==0||s;return s=u,n=p.length,g},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,u){e=h(p,u,0)},this.setState=function(p,u,g){let _=p.clippingPlanes,b=p.clipIntersection,m=p.clipShadows,f=i.get(p);if(!s||_===null||_.length===0||r&&!m)r?h(null):c();else{let S=r?0:n,R=S*4,T=f.clippingState||null;l.value=T,T=h(_,u,R,g);for(let w=0;w!==R;++w)T[w]=e[w];f.clippingState=T,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(p,u,g,_){let b=p!==null?p.length:0,m=null;if(b!==0){if(m=l.value,_!==!0||m===null){let f=g+b*4,S=u.matrixWorldInverse;o.getNormalMatrix(S),(m===null||m.length<f)&&(m=new Float32Array(f));for(let R=0,T=g;R!==b;++R,T+=4)a.copy(p[R]).applyMatrix4(S,o),a.normal.toArray(m,T),m[T+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=b,t.numIntersection=0,m}}var Fc=256,Qf=3,jf=20,nh=256,ih=16,tp=3,ep=new z,np=new Ot,Vi=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Ia(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=ep}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let p=l.autoClear,u=l.autoClearColor,g=l.autoClearDepth,_=l.autoClearStencil,b=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,b===null&&(t.background=l.getClearColor(np));let m=new Fi(n,s,h);return m.position.copy(o),m.update(l,t),l.autoClear=p,l.autoClearColor=u,l.autoClearDepth=g,l.autoClearStencil=_,t.background=b,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Fc,Ra(t))}_fromTexture(t,e){t.mapping===Ln||t.mapping===Yn?this._setSize(t.image.length===0?Fc:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=La(t,!1,!1),n=Math.log2(t)-Qf;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=La(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=ip(),this._integrationMaterial=sp());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/ih);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-tp)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(nh*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=rp());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function ip(){return Gi("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${nh}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function sp(){return Gi("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ih}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function rp(){return Gi("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${jf}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function ap(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,g=!1){return u==null?null:g?a(u):r(u)}function r(u){if(u&&u.isTexture){let g=u.mapping;if(g===Ss||g===bs)if(t.has(u)){let _=t.get(u).texture;return o(_,u.mapping)}else{let _=u.image;if(_&&_.height>0){let b=new Ds(_.height);return b.fromEquirectangularTexture(i,u),t.set(u,b),u.addEventListener("dispose",c),o(b.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let g=u.mapping,_=g===Ss||g===bs,b=g===Ln||g===Yn;if(_||b){let m=e.get(u),f=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==f)return n===null&&(n=new Vi(i)),m=_?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let S=u.image;return _&&S&&S.height>0||b&&S&&l(S)?(n===null&&(n=new Vi(i)),m=_?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,g){return g===Ss?u.mapping=Ln:g===bs&&(u.mapping=Yn),u}function l(u){let g=0,_=6;for(let b=0;b<_;b++)u[b]!==void 0&&g++;return g===_}function c(u){let g=u.target;g.removeEventListener("dispose",c);let _=t.get(g);_!==void 0&&(t.delete(g),_.dispose())}function h(u){let g=u.target;g.removeEventListener("dispose",h);let _=e.get(g);_!==void 0&&(e.delete(g),_.dispose())}function p(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:p}}function op(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&dn("WebGLRenderer: "+n+" extension not supported."),s}}}function lp(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(_=>delete s[_]);function o(_){l(_.target)}function l(_){_.index!==null&&t.remove(_.index);for(let m in _.attributes)t.remove(_.attributes[m]);_.removeEventListener("dispose",o),delete s[_.id],a.unregister(_);let b=r.get(_);b&&(t.remove(b),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,e.memory.geometries--}function c(_,b){return s[b.id]!==void 0||(b.addEventListener("dispose",o),s[b.id]=new WeakRef(b),a.register(b,b.id,b),e.memory.geometries++),b}function h(_){let b=_.attributes;for(let m in b)t.update(b[m],i.ARRAY_BUFFER)}function p(_){let b=_.index,m=_.attributes.position,f=0;if(m===void 0)return;let S=b!==null?b.count:m.count-1,R=m.count>=65535?is:ns,T=new R(Math.ceil(S/3)*6,1),w=T.array;if(b!==null){let d=b.array;f=b.version;for(let M=0,N=0;M<S;M+=3){let P=d[M+0],U=d[M+1],W=d[M+2];w[N++]=P,w[N++]=U,w[N++]=U,w[N++]=W,w[N++]=W,w[N++]=P}}else{f=m.version;for(let d=0,M=0;d<S;d+=3){let N=d+0,P=d+1,U=d+2;w[M++]=N,w[M++]=P,w[M++]=P,w[M++]=U,w[M++]=U,w[M++]=N}}T.version=f;let y=r.get(_);y&&t.remove(y),r.set(_,T)}function u(_){let b=r.get(_);if(b){let m=_.index;m!==null&&b.version<m.version&&p(_)}else p(_);return r.get(_)}function g(){for(let _ in s){let b=s[_].deref();b!==void 0&&l(b)}}return{get:c,update:h,getWireframeAttribute:u,dispose:g}}function cp(i,t,e){let n;function s(p){n=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function l(p,u){i.drawElements(n,u,r,p*a),e.update(u,n,1)}function c(p,u,g){g!==0&&(i.drawElementsInstanced(n,u,r,p*a,g),e.update(u,n,g))}function h(p,u,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,p,0,g);let b=0;for(let m=0;m<g;m++)b+=u[m];e.update(b,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function hp(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Ct("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function up(i,t,e){let n=new WeakMap,s=new te;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==p){let N=function(){d.dispose(),n.delete(o),o.removeEventListener("dispose",N)};u!==void 0&&u.texture.dispose();let g=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],R=0;g===!0&&(R=1),_===!0&&(R=2),b===!0&&(R=3);let T=o.attributes.position.count*R,w=1;T>t.maxTextureSize&&(w=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);let y=new Float32Array(T*w*4*p),d=new ts(y,T,w,p);d.type=ze,d.needsUpdate=!0;let M=R*4;for(let P=0;P<p;P++){let U=m[P],W=f[P],D=S[P],k=T*w*4*P;for(let X=0;X<U.count;X++){let Q=X*M;g===!0&&(s.fromBufferAttribute(U,X),y[k+Q+0]=s.x,y[k+Q+1]=s.y,y[k+Q+2]=s.z,y[k+Q+3]=0),_===!0&&(s.fromBufferAttribute(W,X),y[k+Q+4]=s.x,y[k+Q+5]=s.y,y[k+Q+6]=s.z,y[k+Q+7]=0),b===!0&&(s.fromBufferAttribute(D,X),y[k+Q+8]=s.x,y[k+Q+9]=s.y,y[k+Q+10]=s.z,y[k+Q+11]=D.itemSize===4?s.w:1)}}u={count:p,texture:d,size:new Nt(T,w)},n.set(o,u),o.addEventListener("dispose",N)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let g=0;for(let b=0;b<c.length;b++)g+=c[b];let _=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function dp(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,p=c.geometry,u=t.get(c,p);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let g=c.skeleton;r.get(g)!==h&&(g.update(),r.set(g,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var fp={[bo]:"LINEAR_TONE_MAPPING",[Ao]:"REINHARD_TONE_MAPPING",[To]:"CINEON_TONE_MAPPING",[wo]:"ACES_FILMIC_TONE_MAPPING",[Ro]:"AGX_TONE_MAPPING",[Ms]:"NEUTRAL_TONE_MAPPING",[Eo]:"CUSTOM_TONE_MAPPING"};function pp(i,t,e,n,s,r){let a=new Oe(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new qe;h.setAttribute("position",new he([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new he([0,2,0,0,2,0],2));let p=new Er({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new ue(h,p),g=new gs(-1,1,1,-1,0,1),_=null,b=null,m=!1,f,S=null,R=[],T=!1,w=performance.now();this.setSize=function(y,d){a.setSize(y,d),o!==null&&o.setSize(y,d),l!==null&&l.setSize(y,d);for(let M=0;M<R.length;M++){let N=R[M];N.setSize&&N.setSize(y,d)}},this.setEffects=function(y){R=y,T=R.length>0&&R[0].isRenderPass===!0;let d=a.width,M=a.height;R.length>0&&o===null&&(o=new Oe(d,M,{type:an,depthBuffer:!1,stencilBuffer:!1}),l=new Oe(d,M,{type:an,depthBuffer:!1,stencilBuffer:!1}));let N=s===!0&&R.some(P=>P.needsDepthTexture===!0);N!==(a.depthTexture!==null)&&(N===!0&&c===null&&(c=new Cn(d,M),r===!0&&(c.format=vn,c.type=ci)),a.dispose(),a.depthTexture=N?c:null,a.resolveDepthBuffer=N,a.storeMultisampledDepthBuffer=N);for(let P=0;P<R.length;P++){let U=R[P];U.setSize&&U.setSize(d,M),N&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(c)}},this.begin=function(y,d){if(m||y.toneMapping===xn&&R.length===0)return!1;if(S=d,d!==null){let M=d.width,N=d.height;(a.width!==M||a.height!==N)&&this.setSize(M,N)}return T===!1&&y.setRenderTarget(a),f=y.toneMapping,y.toneMapping=xn,!0},this.hasRenderPass=function(){return T},this.end=function(y){y.toneMapping=f,m=!0;let d=performance.now(),M=(d-w)/1e3;w=d;let N=a,P=o;for(let U=0;U<R.length;U++){let W=R[U];W.enabled!==!1&&(W.render(y,P,N,M),W.needsSwap!==!1&&(N=P,P=P===o?l:o))}if(_!==y.outputColorSpace||b!==y.toneMapping){_=y.outputColorSpace,b=y.toneMapping,p.defines={},Xt.getTransfer(_)===Jt&&(p.defines.SRGB_TRANSFER="");let U=fp[b];U&&(p.defines[U]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=N.texture,y.setRenderTarget(S),y.render(u,g),S=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),p.dispose()}}var sh=new we,rh=new Cn(1,1),ah=new hs(1),oh=new ts,lh=new Tr,ch=new ls,Oc=[],Bc=[],zc=new Float32Array(16),kc=new Float32Array(9),Vc=new Float32Array(4);function Hi(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Oc[s];if(r===void 0&&(r=new Float32Array(s),Oc[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function ge(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function _e(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Na(i,t){let e=Bc[t];e===void 0&&(e=new Int32Array(t),Bc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function mp(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function gp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ge(e,t))return;i.uniform2fv(this.addr,t),_e(e,t)}}function _p(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ge(e,t))return;i.uniform3fv(this.addr,t),_e(e,t)}}function xp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ge(e,t))return;i.uniform4fv(this.addr,t),_e(e,t)}}function vp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ge(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),_e(e,t)}else{if(ge(e,n))return;Vc.set(n),i.uniformMatrix2fv(this.addr,!1,Vc),_e(e,n)}}function yp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ge(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),_e(e,t)}else{if(ge(e,n))return;kc.set(n),i.uniformMatrix3fv(this.addr,!1,kc),_e(e,n)}}function Mp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ge(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),_e(e,t)}else{if(ge(e,n))return;zc.set(n),i.uniformMatrix4fv(this.addr,!1,zc),_e(e,n)}}function Sp(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function bp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ge(e,t))return;i.uniform2iv(this.addr,t),_e(e,t)}}function Ap(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ge(e,t))return;i.uniform3iv(this.addr,t),_e(e,t)}}function Tp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ge(e,t))return;i.uniform4iv(this.addr,t),_e(e,t)}}function wp(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Ep(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ge(e,t))return;i.uniform2uiv(this.addr,t),_e(e,t)}}function Rp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ge(e,t))return;i.uniform3uiv(this.addr,t),_e(e,t)}}function Cp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ge(e,t))return;i.uniform4uiv(this.addr,t),_e(e,t)}}function Ua(i){return i.version===0&&(i.compareFunction=zo,i.needsUpdate=!0),i}function Pp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Ua(rh):r=sh,e.setTexture2D(t||r,s)}function Ip(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||lh,s)}function Lp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Ua(ah):r=ch,e.setTextureCube(t||r,s)}function Dp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||oh,s)}function Np(i){switch(i){case 5126:return mp;case 35664:return gp;case 35665:return _p;case 35666:return xp;case 35674:return vp;case 35675:return yp;case 35676:return Mp;case 5124:case 35670:return Sp;case 35667:case 35671:return bp;case 35668:case 35672:return Ap;case 35669:case 35673:return Tp;case 5125:return wp;case 36294:return Ep;case 36295:return Rp;case 36296:return Cp;case 35678:case 36198:case 36298:case 36306:case 35682:return Pp;case 35679:case 36299:case 36307:return Ip;case 35680:case 36300:case 36308:case 36293:return Lp;case 36289:case 36303:case 36311:case 36292:return Dp}}function Up(i,t){i.uniform1fv(this.addr,t)}function Fp(i,t){let e=Hi(t,this.size,2);i.uniform2fv(this.addr,e)}function Op(i,t){let e=Hi(t,this.size,3);i.uniform3fv(this.addr,e)}function Bp(i,t){let e=Hi(t,this.size,4);i.uniform4fv(this.addr,e)}function zp(i,t){let e=Hi(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function kp(i,t){let e=Hi(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Vp(i,t){let e=Hi(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Gp(i,t){i.uniform1iv(this.addr,t)}function Hp(i,t){i.uniform2iv(this.addr,t)}function Wp(i,t){i.uniform3iv(this.addr,t)}function Xp(i,t){i.uniform4iv(this.addr,t)}function qp(i,t){i.uniform1uiv(this.addr,t)}function Yp(i,t){i.uniform2uiv(this.addr,t)}function Zp(i,t){i.uniform3uiv(this.addr,t)}function Jp(i,t){i.uniform4uiv(this.addr,t)}function $p(i,t,e){let n=this.cache,s=t.length,r=Na(e,s);ge(n,r)||(i.uniform1iv(this.addr,r),_e(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Ua(rh):a=sh;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Kp(i,t,e){let n=this.cache,s=t.length,r=Na(e,s);ge(n,r)||(i.uniform1iv(this.addr,r),_e(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||lh,r[a])}function Qp(i,t,e){let n=this.cache,s=t.length,r=Na(e,s);ge(n,r)||(i.uniform1iv(this.addr,r),_e(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Ua(ah):a=ch;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function jp(i,t,e){let n=this.cache,s=t.length,r=Na(e,s);ge(n,r)||(i.uniform1iv(this.addr,r),_e(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||oh,r[a])}function tm(i){switch(i){case 5126:return Up;case 35664:return Fp;case 35665:return Op;case 35666:return Bp;case 35674:return zp;case 35675:return kp;case 35676:return Vp;case 5124:case 35670:return Gp;case 35667:case 35671:return Hp;case 35668:case 35672:return Wp;case 35669:case 35673:return Xp;case 5125:return qp;case 36294:return Yp;case 36295:return Zp;case 36296:return Jp;case 35678:case 36198:case 36298:case 36306:case 35682:return $p;case 35679:case 36299:case 36307:return Kp;case 35680:case 36300:case 36308:case 36293:return Qp;case 36289:case 36303:case 36311:case 36292:return jp}}var $o=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Np(e.type)}},Ko=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=tm(e.type)}},Qo=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Yo=/(\w+)(\])?(\[|\.)?/g;function Gc(i,t){i.seq.push(t),i.map[t.id]=t}function em(i,t,e){let n=i.name,s=n.length;for(Yo.lastIndex=0;;){let r=Yo.exec(n),a=Yo.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Gc(e,c===void 0?new $o(o,i,t):new Ko(o,i,t));break}else{let p=e.map[o];p===void 0&&(p=new Qo(o),Gc(e,p)),e=p}}}var ki=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);em(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Hc(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var nm=37297,im=0;function sm(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Wc=new Ut;function rm(i){Xt._getMatrix(Wc,Xt.workingColorSpace,i);let t=`mat3( ${Wc.elements.map(e=>e.toFixed(4))} )`;switch(Xt.getTransfer(i)){case ji:return[t,"LinearTransferOETF"];case Jt:return[t,"sRGBTransferOETF"];default:return Dt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Xc(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+sm(i.getShaderSource(t),o)}else return r}function am(i,t){let e=rm(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var om={[bo]:"Linear",[Ao]:"Reinhard",[To]:"Cineon",[wo]:"ACESFilmic",[Ro]:"AgX",[Ms]:"Neutral",[Eo]:"Custom"};function lm(i,t){let e=om[t];return e===void 0?(Dt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Pa=new z;function cm(){Xt.getLuminanceCoefficients(Pa);let i=Pa.x.toFixed(4),t=Pa.y.toFixed(4),e=Pa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function hm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ls).join(`
`)}function um(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function dm(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Ls(i){return i!==""}function qc(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Yc(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var fm=/^[ \t]*#include +<([\w\d./]+)>/gm;function jo(i){return i.replace(fm,pm)}function pm(i,t){let e=kt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return jo(e)}var mm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Zc(i){return i.replace(mm,gm)}function gm(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Jc(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var _m={[vs]:"SHADOWMAP_TYPE_PCF",[Oi]:"SHADOWMAP_TYPE_VSM"};function xm(i){return _m[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var vm={[Yn]:"ENVMAP_MODE_REFRACTION"};function ym(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":vm[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Mm={[So]:"ENVMAP_BLENDING_MULTIPLY",[fc]:"ENVMAP_BLENDING_MIX",[pc]:"ENVMAP_BLENDING_ADD"};function Sm(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Mm[i.combine]||"ENVMAP_BLENDING_NONE"}function bm(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=xm(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=ym(e),p=Sm(e),u=hm(e),g=um(r),_=s.createProgram(),b,m,f=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(b=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ls).join(`
`),b.length>0&&(b+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ls).join(`
`),m.length>0&&(m+=`
`)):(b=[Jc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ls).join(`
`),m=[Jc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+p:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==xn?"#define TONE_MAPPING":"",e.toneMapping!==xn?kt.tonemapping_pars_fragment:"",e.toneMapping!==xn?lm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",kt.colorspace_pars_fragment,am("linearToOutputTexel",e.outputColorSpace),cm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ls).join(`
`)),a=jo(a),a=qc(a,e),a=Yc(a,e),o=jo(o),o=qc(o,e),o=Yc(o,e),a=Zc(a),o=Zc(o),e.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,b=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,m=["#define varying in",e.glslVersion===ko?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ko?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let S=f+b+a,R=f+m+o,T=Hc(s,s.VERTEX_SHADER,S),w=Hc(s,s.FRAGMENT_SHADER,R);s.attachShader(_,T),s.attachShader(_,w),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function y(P){if(i.debug.checkShaderErrors){let U=s.getProgramInfoLog(_)||"",W=s.getShaderInfoLog(T)||"",D=s.getShaderInfoLog(w)||"",k=U.trim(),X=W.trim(),Q=D.trim(),G=!0,j=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,T,w);else{let q=Xc(s,T,"vertex"),C=Xc(s,w,"fragment");Ct("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+k+`
`+q+`
`+C)}else k!==""?Dt("WebGLProgram: Program Info Log:",k):(X===""||Q==="")&&(j=!1);j&&(P.diagnostics={runnable:G,programLog:k,vertexShader:{log:X,prefix:b},fragmentShader:{log:Q,prefix:m}})}s.deleteShader(T),s.deleteShader(w),d=new ki(s,_),M=dm(s,_)}let d;this.getUniforms=function(){return d===void 0&&y(this),d};let M;this.getAttributes=function(){return M===void 0&&y(this),M};let N=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=s.getProgramParameter(_,nm)),N},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=im++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=T,this.fragmentShader=w,this}var Am=0,tl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new el(t),e.set(t,n)),n}},el=class{constructor(t){this.id=Am++,this.code=t,this.usedTimes=0}};function Tm(i){return i===Zn||i===Rs||i===Cs}function wm(i,t,e,n,s,r){let a=new Di,o=new tl,l=new Set,c=[],h=new Map,p=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(d){return l.add(d),d===0?"uv":`uv${d}`}function _(d,M,N,P,U,W){let D=P.fog,k=U.geometry,X=d.isMeshStandardMaterial||d.isMeshLambertMaterial||d.isMeshPhongMaterial?P.environment:null,Q=d.isMeshStandardMaterial||d.isMeshLambertMaterial&&!d.envMap||d.isMeshPhongMaterial&&!d.envMap,G=t.get(d.envMap||X,Q),j=u[d.type],q=n.precision;d.precision!==null&&(q=n.getMaxPrecision(d.precision),q!==d.precision&&Dt("WebGLProgram.getParameters:",d.precision,"not supported, using",q,"instead."));let C=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,Z=C!==void 0?C.length:0,tt=0;k.morphAttributes.position!==void 0&&(tt=1),k.morphAttributes.normal!==void 0&&(tt=2),k.morphAttributes.color!==void 0&&(tt=3);let pt,V,st,ft;if(j){let xt=Mn[j];pt=xt.vertexShader,V=xt.fragmentShader}else{pt=d.vertexShader,V=d.fragmentShader;let xt=o.getVertexShaderStage(d),zt=o.getFragmentShaderStage(d);o.update(d,xt,zt),st=xt.id,ft=zt.id}let gt=i.getRenderTarget(),at=i.state.buffers.depth.getReversed(),wt=U.isInstancedMesh===!0,ae=U.isBatchedMesh===!0,Rt=!!d.map,Yt=!!d.matcap,Qt=!!G,Ht=Qt&&G.isPMREMTexture===!0,ve=!!d.aoMap,le=!!d.lightMap,ke=!!d.bumpMap&&d.wireframe===!1,ie=!!d.normalMap,Je=!!d.displacementMap,ye=!!d.emissiveMap,Ne=!!d.metalnessMap,Ve=!!d.roughnessMap,Ge=d.anisotropy>0,L=d.clearcoat>0,He=d.diffuseRoughness>0,se=d.dispersion>0,re=d.retroreflectivity>0,ct=d.iridescence>0,pe=d.sheen>0,Pt=d.transmission>0,Ft=Ge&&!!d.anisotropyMap,A=L&&!!d.clearcoatMap,x=L&&!!d.clearcoatNormalMap,F=L&&!!d.clearcoatRoughnessMap,et=He&&!!d.diffuseRoughnessMap,K=ct&&!!d.iridescenceMap,ot=ct&&!!d.iridescenceThicknessMap,ht=pe&&!!d.sheenColorMap,J=pe&&!!d.sheenRoughnessMap,$=!!d.specularMap,lt=!!d.specularColorMap,Mt=!!d.specularIntensityMap,E=Pt&&!!d.transmissionMap,Y=Pt&&!!d.thicknessMap,nt=!!d.gradientMap,rt=!!d.alphaMap,mt=d.alphaTest>0,_t=!!d.alphaHash,It=!!d.extensions,it=xn;d.toneMapped&&(gt===null||gt.isXRRenderTarget===!0)&&(it=i.toneMapping);let Bt=Ht?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,Tt={shaderID:j,shaderType:d.type,shaderName:d.name,vertexShader:pt,fragmentShader:V,defines:d.defines,customVertexShaderID:st,customFragmentShaderID:ft,isRawShaderMaterial:d.isRawShaderMaterial===!0,glslVersion:d.glslVersion,precision:q,batching:ae,batchingColor:ae&&U._colorsTexture!==null,instancing:wt,instancingColor:wt&&U.instanceColor!==null,instancingMorph:wt&&U.morphTexture!==null,outputColorSpace:gt===null?i.outputColorSpace:gt.isXRRenderTarget===!0?gt.texture.colorSpace:Xt.workingColorSpace,alphaToCoverage:!!d.alphaToCoverage,map:Rt,matcap:Yt,envMap:Qt,envMapMode:Qt&&G.mapping,envMapPMREM:Ht,envMapMaxLod:Ht?Bt.length-1:null,envMapSize:Ht?Bt[0].width:null,aoMap:ve,lightMap:le,bumpMap:ke,normalMap:ie,displacementMap:Je,emissiveMap:ye,normalMapObjectSpace:ie&&d.normalMapType===_c,normalMapTangentSpace:ie&&d.normalMapType===Ea,packedNormalMap:ie&&d.normalMapType===Ea&&Tm(d.normalMap.format),metalnessMap:Ne,roughnessMap:Ve,anisotropy:Ge,anisotropyMap:Ft,clearcoat:L,clearcoatMap:A,clearcoatNormalMap:x,clearcoatRoughnessMap:F,diffuseRoughness:He,diffuseRoughnessMap:et,dispersion:se,retroreflection:re,iridescence:ct,iridescenceMap:K,iridescenceThicknessMap:ot,sheen:pe,sheenColorMap:ht,sheenRoughnessMap:J,specularMap:$,specularColorMap:lt,specularIntensityMap:Mt,transmission:Pt,transmissionMap:E,thicknessMap:Y,gradientMap:nt,opaque:d.transparent===!1&&d.blending===Bi&&d.alphaToCoverage===!1,alphaMap:rt,alphaTest:mt,alphaHash:_t,combine:d.combine,mapUv:Rt&&g(d.map.channel),aoMapUv:ve&&g(d.aoMap.channel),lightMapUv:le&&g(d.lightMap.channel),bumpMapUv:ke&&g(d.bumpMap.channel),normalMapUv:ie&&g(d.normalMap.channel),displacementMapUv:Je&&g(d.displacementMap.channel),emissiveMapUv:ye&&g(d.emissiveMap.channel),metalnessMapUv:Ne&&g(d.metalnessMap.channel),roughnessMapUv:Ve&&g(d.roughnessMap.channel),anisotropyMapUv:Ft&&g(d.anisotropyMap.channel),clearcoatMapUv:A&&g(d.clearcoatMap.channel),clearcoatNormalMapUv:x&&g(d.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:F&&g(d.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:et&&g(d.diffuseRoughnessMap.channel),iridescenceMapUv:K&&g(d.iridescenceMap.channel),iridescenceThicknessMapUv:ot&&g(d.iridescenceThicknessMap.channel),sheenColorMapUv:ht&&g(d.sheenColorMap.channel),sheenRoughnessMapUv:J&&g(d.sheenRoughnessMap.channel),specularMapUv:$&&g(d.specularMap.channel),specularColorMapUv:lt&&g(d.specularColorMap.channel),specularIntensityMapUv:Mt&&g(d.specularIntensityMap.channel),transmissionMapUv:E&&g(d.transmissionMap.channel),thicknessMapUv:Y&&g(d.thicknessMap.channel),alphaMapUv:rt&&g(d.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(ie||Ge),vertexNormals:!!k.attributes.normal,vertexColors:d.vertexColors,vertexAlphas:d.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!k.attributes.uv&&(Rt||rt),fog:!!D,useFog:d.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:d.wireframe===!1&&(d.flatShading===!0||k.attributes.normal===void 0&&ie===!1&&(d.isMeshLambertMaterial||d.isMeshPhongMaterial||d.isMeshStandardMaterial||d.isMeshPhysicalMaterial)),sizeAttenuation:d.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:at,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:tt,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:W.filter(xt=>xt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:d.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:it,decodeVideoTexture:Rt&&d.map.isVideoTexture===!0&&Xt.getTransfer(d.map.colorSpace)===Jt,decodeVideoTextureEmissive:ye&&d.emissiveMap.isVideoTexture===!0&&Xt.getTransfer(d.emissiveMap.colorSpace)===Jt,premultipliedAlpha:d.premultipliedAlpha,doubleSided:d.side===Ze,flipSided:d.side===Me,useDepthPacking:d.depthPacking>=0,depthPacking:d.depthPacking||0,index0AttributeName:d.index0AttributeName,extensionClipCullDistance:It&&d.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(It&&d.extensions.multiDraw===!0||ae)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:d.customProgramCacheKey()};return Tt.vertexUv1s=l.has(1),Tt.vertexUv2s=l.has(2),Tt.vertexUv3s=l.has(3),l.clear(),Tt}function b(d){let M=[];if(d.shaderID?M.push(d.shaderID):(M.push(d.customVertexShaderID),M.push(d.customFragmentShaderID)),d.defines!==void 0)for(let N in d.defines)M.push(N),M.push(d.defines[N]);return d.isRawShaderMaterial===!1&&(m(M,d),f(M,d)),M.push(d.customProgramCacheKey),M.join()}function m(d,M){d.push(M.precision),d.push(M.outputColorSpace),d.push(M.envMapMode),d.push(M.envMapPMREM),d.push(M.envMapMaxLod),d.push(M.envMapSize),d.push(M.mapUv),d.push(M.alphaMapUv),d.push(M.lightMapUv),d.push(M.aoMapUv),d.push(M.bumpMapUv),d.push(M.normalMapUv),d.push(M.displacementMapUv),d.push(M.emissiveMapUv),d.push(M.metalnessMapUv),d.push(M.roughnessMapUv),d.push(M.anisotropyMapUv),d.push(M.clearcoatMapUv),d.push(M.clearcoatNormalMapUv),d.push(M.clearcoatRoughnessMapUv),d.push(M.diffuseRoughnessMapUv),d.push(M.iridescenceMapUv),d.push(M.iridescenceThicknessMapUv),d.push(M.sheenColorMapUv),d.push(M.sheenRoughnessMapUv),d.push(M.specularMapUv),d.push(M.specularColorMapUv),d.push(M.specularIntensityMapUv),d.push(M.transmissionMapUv),d.push(M.thicknessMapUv),d.push(M.combine),d.push(M.fogExp2),d.push(M.sizeAttenuation),d.push(M.morphTargetsCount),d.push(M.numSunLights),d.push(M.numDirLights),d.push(M.numPointLights),d.push(M.numSpotLights),d.push(M.numSpotLightMaps),d.push(M.numHemiLights),d.push(M.numRectAreaLights),d.push(M.numSunLightShadows),d.push(M.numDirLightShadows),d.push(M.numPointLightShadows),d.push(M.numSpotLightShadows),d.push(M.numSpotLightShadowsWithMaps),d.push(M.numLightProbeGrids),d.push(M.shadowMapType),d.push(M.toneMapping),d.push(M.numClippingPlanes),d.push(M.numClipIntersection),d.push(M.depthPacking)}function f(d,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),d.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),d.push(a.mask)}function S(d){let M=u[d.type],N;if(M){let P=Mn[M];N=Pc.clone(P.uniforms)}else N=d.uniforms;return N}function R(d,M){let N=h.get(M);return N!==void 0?++N.usedTimes:(N=new bm(i,M,d,s),c.push(N),h.set(M,N)),N}function T(d){if(--d.usedTimes===0){let M=c.indexOf(d);c[M]=c[c.length-1],c.pop(),h.delete(d.cacheKey),d.destroy()}}function w(d){o.remove(d)}function y(){o.dispose()}return{getParameters:_,getProgramCacheKey:b,getUniforms:S,acquireProgram:R,releaseProgram:T,releaseShaderCache:w,programs:c,dispose:y}}function Em(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Rm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function $c(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Kc(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let g=0;return u.isInstancedMesh&&(g+=2),u.isSkinnedMesh&&(g+=1),g}function o(u,g,_,b,m,f){let S=i[t];return S===void 0?(S={id:u.id,object:u,geometry:g,material:_,materialVariant:a(u),groupOrder:b,renderOrder:u.renderOrder,z:m,group:f},i[t]=S):(S.id=u.id,S.object=u,S.geometry=g,S.material=_,S.materialVariant=a(u),S.groupOrder=b,S.renderOrder=u.renderOrder,S.z=m,S.group=f),t++,S}function l(u,g,_,b,m,f,S){S.reversedDepth===!0&&(m=-m);let R=o(u,g,_,b,m,f);_.transmission>0?n.push(R):_.transparent===!0?s.push(R):e.push(R)}function c(u,g,_,b,m,f){let S=o(u,g,_,b,m,f);_.transmission>0?n.unshift(S):_.transparent===!0?s.unshift(S):e.unshift(S)}function h(u,g){e.length>1&&e.sort(u||Rm),n.length>1&&n.sort(g||$c),s.length>1&&s.sort(g||$c)}function p(){for(let u=t,g=i.length;u<g;u++){let _=i[u];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:p,sort:h}}function Cm(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Kc,i.set(n,[a])):s>=r.length?(a=new Kc,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Pm(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new z,color:new Ot};break;case"SpotLight":e={position:new z,direction:new z,color:new Ot,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new z,color:new Ot,distance:0,decay:0};break;case"HemisphereLight":e={direction:new z,skyColor:new Ot,groundColor:new Ot};break;case"RectAreaLight":e={color:new Ot,position:new z,halfWidth:new z,halfHeight:new z};break}return i[t.id]=e,e}}}function Im(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Lm=0;function Dm(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Nm(i){let t=new Pm,e=Im(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new z,r=new $t,a=new $t;function o(c){let h=0,p=0,u=0,g=0,_=0,b=0,m=0,f=0,S=0,R=0,T=0,w=0,y=0,d=0,M=0,N=0;c.sort(Dm);for(let U=0,W=c.length;U<W;U++){let D=c[U],k=D.color,X=D.intensity,Q=D.distance,G=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Zn?G=D.shadow.map.texture:G=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=k.r*X,p+=k.g*X,u+=k.b*X;else if(D.isSunLight){let j=t.get(D);if(j.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let q=D.shadow,C=e.get(D);C.shadowIntensity=q.intensity,C.shadowBias=q.bias,C.shadowNormalBias=q.normalBias,C.shadowRadius=q.radius,C.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),n.sunShadow[_]=C,n.sunShadowMap[_]=G;let Z=q.getViewportCount();for(let tt=0;tt<Z;tt++)n.sunShadowMatrix[b+tt]=q.getMatrix(tt),n.sunShadowCascade[b+tt]=q._cascadeData[tt];b+=Z,_++}n.sun[g]=j,g++}else if(D.isDirectionalLight){let j=t.get(D);if(j.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let q=D.shadow,C=e.get(D);C.shadowIntensity=q.intensity,C.shadowBias=q.bias,C.shadowNormalBias=q.normalBias,C.shadowRadius=q.radius,C.shadowMapSize=q.mapSize,n.directionalShadow[m]=C,n.directionalShadowMap[m]=G,n.directionalShadowMatrix[m]=D.shadow.matrix,w++}n.directional[m]=j,m++}else if(D.isSpotLight){let j=t.get(D);j.position.setFromMatrixPosition(D.matrixWorld),j.color.copy(k).multiplyScalar(X),j.distance=Q,j.coneCos=Math.cos(D.angle),j.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),j.decay=D.decay,n.spot[S]=j;let q=D.shadow;if(D.map&&(n.spotLightMap[M]=D.map,M++,q.updateMatrices(D),D.castShadow&&N++),n.spotLightMatrix[S]=q.matrix,D.castShadow){let C=e.get(D);C.shadowIntensity=q.intensity,C.shadowBias=q.bias,C.shadowNormalBias=q.normalBias,C.shadowRadius=q.radius,C.shadowMapSize=q.mapSize,n.spotShadow[S]=C,n.spotShadowMap[S]=G,d++}S++}else if(D.isRectAreaLight){let j=t.get(D);j.color.copy(k).multiplyScalar(X),j.halfWidth.set(D.width*.5,0,0),j.halfHeight.set(0,D.height*.5,0),n.rectArea[R]=j,R++}else if(D.isPointLight){let j=t.get(D);if(j.color.copy(D.color).multiplyScalar(D.intensity),j.distance=D.distance,j.decay=D.decay,D.castShadow){let q=D.shadow,C=e.get(D);C.shadowIntensity=q.intensity,C.shadowBias=q.bias,C.shadowNormalBias=q.normalBias,C.shadowRadius=q.radius,C.shadowMapSize=q.mapSize,C.shadowCameraNear=q.camera.near,C.shadowCameraFar=q.camera.far,n.pointShadow[f]=C,n.pointShadowMap[f]=G,n.pointShadowMatrix[f]=D.shadow.matrix,y++}n.point[f]=j,f++}else if(D.isHemisphereLight){let j=t.get(D);j.skyColor.copy(D.color).multiplyScalar(X),j.groundColor.copy(D.groundColor).multiplyScalar(X),n.hemi[T]=j,T++}}R>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=vt.LTC_FLOAT_1,n.rectAreaLTC2=vt.LTC_FLOAT_2):(n.rectAreaLTC1=vt.LTC_HALF_1,n.rectAreaLTC2=vt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=p,n.ambient[2]=u;let P=n.hash;(P.sunLength!==g||P.directionalLength!==m||P.pointLength!==f||P.spotLength!==S||P.rectAreaLength!==R||P.hemiLength!==T||P.numSunShadows!==_||P.numDirectionalShadows!==w||P.numPointShadows!==y||P.numSpotShadows!==d||P.numSpotMaps!==M)&&(n.sun.length=g,n.directional.length=m,n.spot.length=S,n.rectArea.length=R,n.point.length=f,n.hemi.length=T,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=b,n.sunShadowCascade.length=b,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=y,n.pointShadowMap.length=y,n.pointShadowMatrix.length=y,n.spotShadow.length=d,n.spotShadowMap.length=d,n.spotLightMatrix.length=d+M-N,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=N,P.sunLength=g,P.directionalLength=m,P.pointLength=f,P.spotLength=S,P.rectAreaLength=R,P.hemiLength=T,P.numSunShadows=_,P.numDirectionalShadows=w,P.numPointShadows=y,P.numSpotShadows=d,P.numSpotMaps=M,n.version=Lm++)}function l(c,h){let p=0,u=0,g=0,_=0,b=0,m=0,f=h.matrixWorldInverse;for(let S=0,R=c.length;S<R;S++){let T=c[S];if(T.isSunLight){let w=n.sun[p];w.direction.setFromMatrixPosition(T.matrixWorld),w.direction.transformDirection(f),p++}else if(T.isDirectionalLight){let w=n.directional[u];w.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(f),u++}else if(T.isSpotLight){let w=n.spot[_];w.position.setFromMatrixPosition(T.matrixWorld),w.position.applyMatrix4(f),w.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(f),_++}else if(T.isRectAreaLight){let w=n.rectArea[b];w.position.setFromMatrixPosition(T.matrixWorld),w.position.applyMatrix4(f),a.identity(),r.copy(T.matrixWorld),r.premultiply(f),a.extractRotation(r),w.halfWidth.set(T.width*.5,0,0),w.halfHeight.set(0,T.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),b++}else if(T.isPointLight){let w=n.point[g];w.position.setFromMatrixPosition(T.matrixWorld),w.position.applyMatrix4(f),g++}else if(T.isHemisphereLight){let w=n.hemi[m];w.direction.setFromMatrixPosition(T.matrixWorld),w.direction.transformDirection(f),m++}}}return{setup:o,setupView:l,state:n}}function Qc(i){let t=new Nm(i),e=[],n=[],s=[];function r(p){h.camera=p,e.length=0,n.length=0,s.length=0}function a(p){p.isLightProbeGrid?s.push(p):e.push(p)}function o(p){n.push(p)}function l(){t.setup(e),s.sort((p,u)=>p.priority-u.priority||p.id-u.id)}function c(p){t.setupView(e,p)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Um(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Qc(i),t.set(s,[o])):r>=a.length?(o=new Qc(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Fm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Om=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Bm=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],zm=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],jc=new $t,Is=new z,Zo=new z;function km(i,t,e){let n=new Gn,s=new Nt,r=new Nt,a=new te,o=new Rr,l=new Cr,c={},h=e.maxTextureSize,p={[qn]:Me,[Me]:qn,[Ze]:Ze},u=new Ye({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Nt},radius:{value:4}},vertexShader:Fm,fragmentShader:Om}),g=u.clone();g.defines.HORIZONTAL_PASS=1;let _=new qe;_.setAttribute("position",new sn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new ue(_,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=vs;let f=this.type;this.render=function(y,d,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||y.length===0)return;this.type===Zl&&(Dt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=vs);let N=i.getRenderTarget(),P=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),W=i.state;W.setBlending(ai),W.buffers.depth.getReversed()===!0?W.buffers.color.setClear(0,0,0,0):W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);let D=f!==this.type;D&&d.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(X=>X.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,X=y.length;k<X;k++){let Q=y[k],G=Q.shadow;if(G===void 0){Dt("WebGLShadowMap:",Q,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let j=G.getFrameExtents();s.multiply(j),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/j.x),s.x=r.x*j.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/j.y),s.y=r.y*j.y,G.mapSize.y=r.y));let q=i.state.buffers.depth.getReversed();if(G.camera._reversedDepth=q,G.map===null||D===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===Oi){if(Q.isPointLight){Dt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new Oe(s.x,s.y,{format:Zn,type:an,minFilter:Ie,magFilter:Ie,generateMipmaps:!1}),G.map.texture.name=Q.name+".shadowMap",G.map.depthTexture=new Cn(s.x,s.y,ze),G.map.depthTexture.name=Q.name+".shadowMapDepth",G.map.depthTexture.format=pn,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=oe,G.map.depthTexture.magFilter=oe}else Q.isPointLight?(G.map=new Ds(s.x),G.map.depthTexture=new hs(s.x,rn)):(G.map=new Oe(s.x,s.y),G.map.depthTexture=new Cn(s.x,s.y,rn)),G.map.depthTexture.name=Q.name+".shadowMap",G.map.depthTexture.format=pn,this.type===vs?(G.map.depthTexture.compareFunction=q?Bo:Oo,G.map.depthTexture.minFilter=Ie,G.map.depthTexture.magFilter=Ie):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=oe,G.map.depthTexture.magFilter=oe);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==s.x||G.map.height!==s.y)&&G.map.setSize(s.x,s.y);let C=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();Q.isPointLight!==!0&&G.updateMatrices(Q,M);let Z=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:M.layers;for(let tt=0;tt<C;tt++){let pt=G.getCamera(tt);if(Q.isPointLight){let V=G.camera,st=G.matrix,ft=Q.distance||V.far;ft!==V.far&&(V.far=ft,V.updateProjectionMatrix()),Is.setFromMatrixPosition(Q.matrixWorld),V.position.copy(Is),Zo.copy(V.position),Zo.add(Bm[tt]),V.up.copy(zm[tt]),V.lookAt(Zo),V.updateMatrixWorld(),st.makeTranslation(-Is.x,-Is.y,-Is.z),jc.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),G._frustum.setFromProjectionMatrix(jc,V.coordinateSystem,V.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)i.setRenderTarget(G.map,tt),i.clear();else{tt===0&&(i.setRenderTarget(G.map),i.clear());let V=G.getViewport(tt);a.set(r.x*V.x,r.y*V.y,r.x*V.z,r.y*V.w),W.viewport(a)}n=G.getFrustum(tt),T(d,M,pt,Q,Z,this.type)}G.isPointLightShadow!==!0&&this.type===Oi&&S(G,M),G.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(N,P,U)};function S(y,d){let M=t.update(b);u.defines.VSM_SAMPLES!==y.blurSamples&&(u.defines.VSM_SAMPLES=y.blurSamples,g.defines.VSM_SAMPLES=y.blurSamples,u.needsUpdate=!0,g.needsUpdate=!0),y.mapPass===null?y.mapPass=new Oe(s.x,s.y,{format:Zn,type:an}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),u.uniforms.shadow_pass.value=y.map.depthTexture,u.uniforms.resolution.value.set(y.map.width,y.map.height),u.uniforms.radius.value=y.radius,i.setRenderTarget(y.mapPass),i.clear(),i.renderBufferDirect(d,null,M,u,b,null),g.uniforms.shadow_pass.value=y.mapPass.texture,g.uniforms.resolution.value.set(y.map.width,y.map.height),g.uniforms.radius.value=y.radius,i.setRenderTarget(y.map),i.clear(),i.renderBufferDirect(d,null,M,g,b,null)}function R(y,d,M,N){let P=null,U=M.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(U!==void 0)P=U;else if(P=M.isPointLight===!0?l:o,i.localClippingEnabled&&d.clipShadows===!0&&Array.isArray(d.clippingPlanes)&&d.clippingPlanes.length!==0||d.displacementMap&&d.displacementScale!==0||d.alphaMap&&d.alphaTest>0||d.map&&d.alphaTest>0||d.alphaToCoverage===!0){let W=P.uuid,D=d.uuid,k=c[W];k===void 0&&(k={},c[W]=k);let X=k[D];X===void 0&&(X=P.clone(),k[D]=X,d.addEventListener("dispose",w)),P=X}if(P.visible=d.visible,P.wireframe=d.wireframe,N===Oi?P.side=d.shadowSide!==null?d.shadowSide:d.side:P.side=d.shadowSide!==null?d.shadowSide:p[d.side],P.alphaMap=d.alphaMap,P.alphaTest=d.alphaToCoverage===!0?.5:d.alphaTest,P.map=d.map,P.clipShadows=d.clipShadows,P.clippingPlanes=d.clippingPlanes,P.clipIntersection=d.clipIntersection,P.displacementMap=d.displacementMap,P.displacementScale=d.displacementScale,P.displacementBias=d.displacementBias,P.wireframeLinewidth=d.wireframeLinewidth,P.linewidth=d.linewidth,M.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let W=i.properties.get(P);W.light=M}return P}function T(y,d,M,N,P,U){if(y.visible===!1)return;if(y.layers.test(P)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&U===Oi)&&(!y.frustumCulled||y.intersectsFrustum(n))){y.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,y.matrixWorld);let k=t.update(y),X=y.material;if(Array.isArray(X)){let Q=k.groups;for(let G=0,j=Q.length;G<j;G++){let q=Q[G],C=X[q.materialIndex];if(C&&C.visible){let Z=R(y,C,N,U);y.onBeforeShadow(i,y,d,M,k,Z,q),i.renderBufferDirect(M,null,k,Z,y,q),y.onAfterShadow(i,y,d,M,k,Z,q)}}}else if(X.visible){let Q=R(y,X,N,U);y.onBeforeShadow(i,y,d,M,k,Q,null),i.renderBufferDirect(M,null,k,Q,y,null),y.onAfterShadow(i,y,d,M,k,Q,null)}}let D=y.children;for(let k=0,X=D.length;k<X;k++)T(D[k],d,M,N,P,U)}function w(y){y.target.removeEventListener("dispose",w);for(let M in c){let N=c[M],P=y.target.uuid;P in N&&(N[P].dispose(),delete N[P])}}}function Vm(i,t){function e(){let E=!1,Y=new te,nt=null,rt=new te(0,0,0,0);return{setMask:function(mt){nt!==mt&&!E&&(i.colorMask(mt,mt,mt,mt),nt=mt)},setLocked:function(mt){E=mt},setClear:function(mt,_t,It,it,Bt){Bt===!0&&(mt*=it,_t*=it,It*=it),Y.set(mt,_t,It,it),rt.equals(Y)===!1&&(i.clearColor(mt,_t,It,it),rt.copy(Y))},reset:function(){E=!1,nt=null,rt.set(-1,0,0,0)}}}function n(){let E=!1,Y=!1,nt=null,rt=null,mt=null;return{setReversed:function(_t){if(Y!==_t){let It=t.get("EXT_clip_control");_t?It.clipControlEXT(It.LOWER_LEFT_EXT,It.ZERO_TO_ONE_EXT):It.clipControlEXT(It.LOWER_LEFT_EXT,It.NEGATIVE_ONE_TO_ONE_EXT),Y=_t;let it=mt;mt=null,this.setClear(it)}},getReversed:function(){return Y},setTest:function(_t){_t?at(i.DEPTH_TEST):wt(i.DEPTH_TEST)},setMask:function(_t){nt!==_t&&!E&&(i.depthMask(_t),nt=_t)},setFunc:function(_t){if(Y&&(_t=Rc[_t]),rt!==_t){switch(_t){case dr:i.depthFunc(i.NEVER);break;case fr:i.depthFunc(i.ALWAYS);break;case pr:i.depthFunc(i.LESS);break;case Ri:i.depthFunc(i.LEQUAL);break;case mr:i.depthFunc(i.EQUAL);break;case gr:i.depthFunc(i.GEQUAL);break;case _r:i.depthFunc(i.GREATER);break;case xr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}rt=_t}},setLocked:function(_t){E=_t},setClear:function(_t){mt!==_t&&(mt=_t,Y&&(_t=1-_t),i.clearDepth(_t))},reset:function(){E=!1,nt=null,rt=null,mt=null,Y=!1}}}function s(){let E=!1,Y=null,nt=null,rt=null,mt=null,_t=null,It=null,it=null,Bt=null;return{setTest:function(Tt){E||(Tt?at(i.STENCIL_TEST):wt(i.STENCIL_TEST))},setMask:function(Tt){Y!==Tt&&!E&&(i.stencilMask(Tt),Y=Tt)},setFunc:function(Tt,xt,zt){(nt!==Tt||rt!==xt||mt!==zt)&&(i.stencilFunc(Tt,xt,zt),nt=Tt,rt=xt,mt=zt)},setOp:function(Tt,xt,zt){(_t!==Tt||It!==xt||it!==zt)&&(i.stencilOp(Tt,xt,zt),_t=Tt,It=xt,it=zt)},setLocked:function(Tt){E=Tt},setClear:function(Tt){Bt!==Tt&&(i.clearStencil(Tt),Bt=Tt)},reset:function(){E=!1,Y=null,nt=null,rt=null,mt=null,_t=null,It=null,it=null,Bt=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},p={},u={},g=new WeakMap,_=[],b=null,m=!1,f=null,S=null,R=null,T=null,w=null,y=null,d=null,M=new Ot(0,0,0),N=0,P=!1,U=null,W=null,D=null,k=null,X=null,Q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,j=0,q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(q)[1]),G=j>=1):q.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),G=j>=2);let C=null,Z={},tt=i.getParameter(i.SCISSOR_BOX),pt=i.getParameter(i.VIEWPORT),V=new te().fromArray(tt),st=new te().fromArray(pt);function ft(E,Y,nt,rt){let mt=new Uint8Array(4),_t=i.createTexture();i.bindTexture(E,_t),i.texParameteri(E,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(E,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let It=0;It<nt;It++)E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY?i.texImage3D(Y,0,i.RGBA,1,1,rt,0,i.RGBA,i.UNSIGNED_BYTE,mt):i.texImage2D(Y+It,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,mt);return _t}let gt={};gt[i.TEXTURE_2D]=ft(i.TEXTURE_2D,i.TEXTURE_2D,1),gt[i.TEXTURE_CUBE_MAP]=ft(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),gt[i.TEXTURE_2D_ARRAY]=ft(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),gt[i.TEXTURE_3D]=ft(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),at(i.DEPTH_TEST),a.setFunc(Ri),ie(!1),Je(_o),at(i.CULL_FACE),le(ai);function at(E){h[E]!==!0&&(i.enable(E),h[E]=!0)}function wt(E){h[E]!==!1&&(i.disable(E),h[E]=!1)}function ae(E,Y){return E===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===Y&&u[i.READ_FRAMEBUFFER]===Y?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Y),u[i.DRAW_FRAMEBUFFER]=Y,u[i.READ_FRAMEBUFFER]=Y,!0):u[E]===Y?!1:(i.bindFramebuffer(E,Y),u[E]=Y,!0)}function Rt(E){return E===i.FRAMEBUFFER&&(E=i.DRAW_FRAMEBUFFER),u[E]||null}function Yt(E,Y){let nt=_,rt=!1;if(E){nt=g.get(Y),nt===void 0&&(nt=[],g.set(Y,nt));let mt=E.textures;if(nt.length!==mt.length||nt[0]!==i.COLOR_ATTACHMENT0){for(let _t=0,It=mt.length;_t<It;_t++)nt[_t]=i.COLOR_ATTACHMENT0+_t;nt.length=mt.length,rt=!0}}else nt[0]!==i.BACK&&(nt[0]=i.BACK,rt=!0);rt&&i.drawBuffers(nt)}function Qt(E){return b!==E?(i.useProgram(E),b=E,!0):!1}let Ht={[oi]:i.FUNC_ADD,[$l]:i.FUNC_SUBTRACT,[Kl]:i.FUNC_REVERSE_SUBTRACT};Ht[Ql]=i.MIN,Ht[jl]=i.MAX;let ve={[tc]:i.ZERO,[ec]:i.ONE,[nc]:i.SRC_COLOR,[yo]:i.SRC_ALPHA,[lc]:i.SRC_ALPHA_SATURATE,[ac]:i.DST_COLOR,[sc]:i.DST_ALPHA,[ic]:i.ONE_MINUS_SRC_COLOR,[Mo]:i.ONE_MINUS_SRC_ALPHA,[oc]:i.ONE_MINUS_DST_COLOR,[rc]:i.ONE_MINUS_DST_ALPHA,[cc]:i.CONSTANT_COLOR,[hc]:i.ONE_MINUS_CONSTANT_COLOR,[uc]:i.CONSTANT_ALPHA,[dc]:i.ONE_MINUS_CONSTANT_ALPHA};function le(E,Y,nt,rt,mt,_t,It,it,Bt,Tt){if(E===ai){m===!0&&(wt(i.BLEND),m=!1);return}if(m===!1&&(at(i.BLEND),m=!0),E!==Jl){if(E!==f||Tt!==P){if((S!==oi||w!==oi)&&(i.blendEquation(i.FUNC_ADD),S=oi,w=oi),Tt)switch(E){case Bi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ys:i.blendFunc(i.ONE,i.ONE);break;case xo:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case vo:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ct("WebGLState: Invalid blending: ",E);break}else switch(E){case Bi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ys:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case xo:Ct("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case vo:Ct("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ct("WebGLState: Invalid blending: ",E);break}R=null,T=null,y=null,d=null,M.set(0,0,0),N=0,f=E,P=Tt}return}mt=mt||Y,_t=_t||nt,It=It||rt,(Y!==S||mt!==w)&&(i.blendEquationSeparate(Ht[Y],Ht[mt]),S=Y,w=mt),(nt!==R||rt!==T||_t!==y||It!==d)&&(i.blendFuncSeparate(ve[nt],ve[rt],ve[_t],ve[It]),R=nt,T=rt,y=_t,d=It),(it.equals(M)===!1||Bt!==N)&&(i.blendColor(it.r,it.g,it.b,Bt),M.copy(it),N=Bt),f=E,P=!1}function ke(E,Y){E.side===Ze?wt(i.CULL_FACE):at(i.CULL_FACE);let nt=E.side===Me;Y&&(nt=!nt),ie(nt),E.blending===Bi&&E.transparent===!1?le(ai):le(E.blending,E.blendEquation,E.blendSrc,E.blendDst,E.blendEquationAlpha,E.blendSrcAlpha,E.blendDstAlpha,E.blendColor,E.blendAlpha,E.premultipliedAlpha),a.setFunc(E.depthFunc),a.setTest(E.depthTest),a.setMask(E.depthWrite),r.setMask(E.colorWrite);let rt=E.stencilWrite;o.setTest(rt),rt&&(o.setMask(E.stencilWriteMask),o.setFunc(E.stencilFunc,E.stencilRef,E.stencilFuncMask),o.setOp(E.stencilFail,E.stencilZFail,E.stencilZPass)),Ne(E.polygonOffset,E.polygonOffsetFactor,E.polygonOffsetUnits),E.alphaToCoverage===!0?at(i.SAMPLE_ALPHA_TO_COVERAGE):wt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ie(E){U!==E&&(E?i.frontFace(i.CW):i.frontFace(i.CCW),U=E)}function Je(E){E!==ql?(at(i.CULL_FACE),E!==W&&(E===_o?i.cullFace(i.BACK):E===Yl?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):wt(i.CULL_FACE),W=E}function ye(E){E!==D&&(G&&i.lineWidth(E),D=E)}function Ne(E,Y,nt){E?(at(i.POLYGON_OFFSET_FILL),(k!==Y||X!==nt)&&(k=Y,X=nt,a.getReversed()&&(Y=-Y,nt=-nt),i.polygonOffset(Y,nt))):wt(i.POLYGON_OFFSET_FILL)}function Ve(E){E?at(i.SCISSOR_TEST):wt(i.SCISSOR_TEST)}function Ge(E){E===void 0&&(E=i.TEXTURE0+Q-1),C!==E&&(i.activeTexture(E),C=E)}function L(E,Y,nt){nt===void 0&&(C===null?nt=i.TEXTURE0+Q-1:nt=C);let rt=Z[nt];rt===void 0&&(rt={type:void 0,texture:void 0},Z[nt]=rt),(rt.type!==E||rt.texture!==Y)&&(C!==nt&&(i.activeTexture(nt),C=nt),i.bindTexture(E,Y||gt[E]),rt.type=E,rt.texture=Y)}function He(){let E=Z[C];E!==void 0&&E.type!==void 0&&(i.bindTexture(E.type,null),E.type=void 0,E.texture=void 0)}function se(){try{i.compressedTexImage2D(...arguments)}catch(E){Ct("WebGLState:",E)}}function re(){try{i.compressedTexImage3D(...arguments)}catch(E){Ct("WebGLState:",E)}}function ct(){try{i.texSubImage2D(...arguments)}catch(E){Ct("WebGLState:",E)}}function pe(){try{i.texSubImage3D(...arguments)}catch(E){Ct("WebGLState:",E)}}function Pt(){try{i.compressedTexSubImage2D(...arguments)}catch(E){Ct("WebGLState:",E)}}function Ft(){try{i.compressedTexSubImage3D(...arguments)}catch(E){Ct("WebGLState:",E)}}function A(){try{i.texStorage2D(...arguments)}catch(E){Ct("WebGLState:",E)}}function x(){try{i.texStorage3D(...arguments)}catch(E){Ct("WebGLState:",E)}}function F(){try{i.texImage2D(...arguments)}catch(E){Ct("WebGLState:",E)}}function et(){try{i.texImage3D(...arguments)}catch(E){Ct("WebGLState:",E)}}function K(E){return p[E]!==void 0?p[E]:i.getParameter(E)}function ot(E,Y){p[E]!==Y&&(i.pixelStorei(E,Y),p[E]=Y)}function ht(E){V.equals(E)===!1&&(i.scissor(E.x,E.y,E.z,E.w),V.copy(E))}function J(E){st.equals(E)===!1&&(i.viewport(E.x,E.y,E.z,E.w),st.copy(E))}function $(E,Y){let nt=c.get(Y);nt===void 0&&(nt=new WeakMap,c.set(Y,nt));let rt=nt.get(E);rt===void 0&&(rt=i.getUniformBlockIndex(Y,E.name),i.uniformBlockBinding(Y,rt,rt),nt.set(E,rt))}function lt(E,Y,nt){let mt=c.get(Y).get(E);l[mt]!==nt&&(i.bindBufferBase(i.UNIFORM_BUFFER,mt,nt),l[mt]=nt)}function Mt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},p={},C=null,Z={},u={},l={},g=new WeakMap,_=[],b=null,m=!1,f=null,S=null,R=null,T=null,w=null,y=null,d=null,M=new Ot(0,0,0),N=0,P=!1,U=null,W=null,D=null,k=null,X=null,V.set(0,0,i.canvas.width,i.canvas.height),st.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:at,disable:wt,bindFramebuffer:ae,getBoundFramebuffer:Rt,drawBuffers:Yt,useProgram:Qt,setBlending:le,setMaterial:ke,setFlipSided:ie,setCullFace:Je,setLineWidth:ye,setPolygonOffset:Ne,setScissorTest:Ve,activeTexture:Ge,bindTexture:L,unbindTexture:He,compressedTexImage2D:se,compressedTexImage3D:re,texImage2D:F,texImage3D:et,pixelStorei:ot,getParameter:K,updateUBOMapping:$,uniformBlockBinding:lt,texStorage2D:A,texStorage3D:x,texSubImage2D:ct,texSubImage3D:pe,compressedTexSubImage2D:Pt,compressedTexSubImage3D:Ft,scissor:ht,viewport:J,reset:Mt}}function Gm(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Nt,h=new WeakMap,p=new Set,u,g=new WeakMap,_=new Set,b=new FinalizationRegistry(A=>_.delete(A)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(A,x){return m?new OffscreenCanvas(A,x):Pi("canvas")}function S(A,x,F){let et=1,K=Ft(A);if((K.width>F||K.height>F)&&(et=F/Math.max(K.width,K.height)),et<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let ot=Math.floor(et*K.width),ht=Math.floor(et*K.height);u===void 0&&(u=f(ot,ht));let J=x?f(ot,ht):u;return J.width=ot,J.height=ht,J.getContext("2d").drawImage(A,0,0,ot,ht),Dt("WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+ot+"x"+ht+")."),J}else return"data"in A&&Dt("WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),A;return A}function R(A){return A.type===ze&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:A.generateMipmaps}function T(A){i.generateMipmap(A)}function w(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(A,x,F,et,K,ot=!1){if(A!==null){if(i[A]!==void 0)return i[A];Dt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let ht;et&&(ht=t.get("EXT_texture_norm16"),ht||Dt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=x;if(x===i.RED&&(F===i.FLOAT&&(J=i.R32F),F===i.HALF_FLOAT&&(J=i.R16F),F===i.UNSIGNED_BYTE&&(J=i.R8),F===i.UNSIGNED_SHORT&&ht&&(J=ht.R16_EXT),F===i.SHORT&&ht&&(J=ht.R16_SNORM_EXT)),x===i.RED_INTEGER&&(F===i.UNSIGNED_BYTE&&(J=i.R8UI),F===i.UNSIGNED_SHORT&&(J=i.R16UI),F===i.UNSIGNED_INT&&(J=i.R32UI),F===i.BYTE&&(J=i.R8I),F===i.SHORT&&(J=i.R16I),F===i.INT&&(J=i.R32I)),x===i.RG&&(F===i.FLOAT&&(J=i.RG32F),F===i.HALF_FLOAT&&(J=i.RG16F),F===i.UNSIGNED_BYTE&&(J=i.RG8),F===i.UNSIGNED_SHORT&&ht&&(J=ht.RG16_EXT),F===i.SHORT&&ht&&(J=ht.RG16_SNORM_EXT)),x===i.RG_INTEGER&&(F===i.UNSIGNED_BYTE&&(J=i.RG8UI),F===i.UNSIGNED_SHORT&&(J=i.RG16UI),F===i.UNSIGNED_INT&&(J=i.RG32UI),F===i.BYTE&&(J=i.RG8I),F===i.SHORT&&(J=i.RG16I),F===i.INT&&(J=i.RG32I)),x===i.RGB_INTEGER&&(F===i.UNSIGNED_BYTE&&(J=i.RGB8UI),F===i.UNSIGNED_SHORT&&(J=i.RGB16UI),F===i.UNSIGNED_INT&&(J=i.RGB32UI),F===i.BYTE&&(J=i.RGB8I),F===i.SHORT&&(J=i.RGB16I),F===i.INT&&(J=i.RGB32I)),x===i.RGBA_INTEGER&&(F===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),F===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),F===i.UNSIGNED_INT&&(J=i.RGBA32UI),F===i.BYTE&&(J=i.RGBA8I),F===i.SHORT&&(J=i.RGBA16I),F===i.INT&&(J=i.RGBA32I)),x===i.RGB&&(F===i.UNSIGNED_SHORT&&ht&&(J=ht.RGB16_EXT),F===i.SHORT&&ht&&(J=ht.RGB16_SNORM_EXT),F===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),F===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),x===i.RGBA){let $=ot?ji:Xt.getTransfer(K);F===i.FLOAT&&(J=i.RGBA32F),F===i.HALF_FLOAT&&(J=i.RGBA16F),F===i.UNSIGNED_BYTE&&(J=$===Jt?i.SRGB8_ALPHA8:i.RGBA8),F===i.UNSIGNED_SHORT&&ht&&(J=ht.RGBA16_EXT),F===i.SHORT&&ht&&(J=ht.RGBA16_SNORM_EXT),F===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),F===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function d(A,x){let F;return A?x===null||x===rn||x===ci?F=i.DEPTH24_STENCIL8:x===ze?F=i.DEPTH32F_STENCIL8:x===zi&&(F=i.DEPTH24_STENCIL8,Dt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===rn||x===ci?F=i.DEPTH_COMPONENT24:x===ze?F=i.DEPTH_COMPONENT32F:x===zi&&(F=i.DEPTH_COMPONENT16),F}function M(A,x){return R(A)===!0||A.isFramebufferTexture&&A.minFilter!==oe&&A.minFilter!==Ie?Math.log2(Math.max(x.width,x.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?x.mipmaps.length:1}function N(A){let x=new WeakRef(A);n.get(A).__ref=x,_.add(x),b.register(A,x,x)}function P(A){let x=n.get(A).__ref;x!==void 0&&(_.delete(x),b.unregister(x))}function U(A){D(A.target)}function W(A){k(A.target)}function D(A){A.removeEventListener("dispose",U),P(A),Q(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&p.delete(A)}function k(A){A.removeEventListener("dispose",W),P(A),j(A)}function X(){for(let A of _){let x=A.deref();x!==void 0&&(x.isRenderTarget===!0?k(x):D(x))}_.clear(),p.clear()}function Q(A){let x=n.get(A);if(x.__webglInit===void 0)return;let F=A.source,et=g.get(F);if(et){let K=et[x.__cacheKey];K.usedTimes--,K.usedTimes===0&&G(A),Object.keys(et).length===0&&g.delete(F)}n.remove(A)}function G(A){let x=n.get(A);i.deleteTexture(x.__webglTexture);let F=A.source,et=g.get(F);delete et[x.__cacheKey],a.memory.textures--}function j(A){let x=n.get(A);x.__depthDisposeCallback&&x.__depthDisposeCallback();let F=A.depthTexture;if(F&&F.renderTarget===A&&D(F),A.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(x.__webglFramebuffer[K]))for(let ot=0;ot<x.__webglFramebuffer[K].length;ot++)i.deleteFramebuffer(x.__webglFramebuffer[K][ot]);else i.deleteFramebuffer(x.__webglFramebuffer[K]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[K])}else{if(Array.isArray(x.__webglFramebuffer))for(let K=0;K<x.__webglFramebuffer.length;K++)i.deleteFramebuffer(x.__webglFramebuffer[K]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let K=0;K<x.__webglColorRenderbuffer.length;K++)x.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[K]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let et=A.textures;for(let K=0,ot=et.length;K<ot;K++){let ht=n.get(et[K]);ht.__webglTexture&&(i.deleteTexture(ht.__webglTexture),a.memory.textures--),n.remove(et[K])}n.remove(A)}let q=0;function C(){q=0}function Z(){return q}function tt(A){q=A}function pt(){let A=q;return A>=s.maxTextures&&Dt("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),q+=1,A}function V(A){let x=[];return x.push(A.wrapS),x.push(A.wrapT),x.push(A.wrapR||0),x.push(A.magFilter),x.push(A.minFilter),x.push(A.anisotropy),x.push(A.internalFormat),x.push(A.format),x.push(A.type),x.push(A.generateMipmaps),x.push(A.mipmapsAutoUpdate),x.push(A.premultiplyAlpha),x.push(A.flipY),x.push(A.unpackAlignment),x.push(A.colorSpace),x.join()}function st(A,x){let F=n.get(A);if(A.isVideoTexture&&pe(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&F.__version!==A.version){let et=A.image;if(et===null)Dt("WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)Dt("WebGLRenderer: Texture marked for update but image is incomplete");else{le(F,A,x);return}}else A.isExternalTexture&&(F.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,F.__webglTexture,i.TEXTURE0+x)}function ft(A,x){let F=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&F.__version!==A.version){le(F,A,x);return}else A.isExternalTexture&&(F.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,F.__webglTexture,i.TEXTURE0+x)}function gt(A,x){let F=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&F.__version!==A.version){le(F,A,x);return}e.bindTexture(i.TEXTURE_3D,F.__webglTexture,i.TEXTURE0+x)}function at(A,x){let F=n.get(A);if(A.version>0&&F.__version!==A.version){ke(F,A,x);return}e.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+x)}let wt={[vr]:i.REPEAT,[un]:i.CLAMP_TO_EDGE,[yr]:i.MIRRORED_REPEAT},ae={[oe]:i.NEAREST,[Hr]:i.NEAREST_MIPMAP_NEAREST,[Po]:i.NEAREST_MIPMAP_LINEAR,[Ie]:i.LINEAR,[mc]:i.LINEAR_MIPMAP_NEAREST,[li]:i.LINEAR_MIPMAP_LINEAR},Rt={[vc]:i.NEVER,[zo]:i.ALWAYS,[yc]:i.LESS,[Oo]:i.LEQUAL,[Mc]:i.EQUAL,[Bo]:i.GEQUAL,[Sc]:i.GREATER,[bc]:i.NOTEQUAL};function Yt(A,x){let F=x.magFilter,et=x.minFilter;if(x.type===ze&&x.format!==pn&&x.format!==vn&&t.has("OES_texture_float_linear")===!1&&((F!==oe||et!==oe&&et!==Hr)&&dn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),F=oe,et=et!==oe&&et!==Ie&&x.mipmaps.length>0?Hr:oe),i.texParameteri(A,i.TEXTURE_WRAP_S,wt[x.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,wt[x.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,wt[x.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,ae[F]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,ae[et]),x.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,Rt[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===oe||x.minFilter!==Po&&x.minFilter!==li||x.type===ze&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let K=t.get("EXT_texture_filter_anisotropic");i.texParameterf(A,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function Qt(A,x){let F=!1;A.__webglInit===void 0&&(A.__webglInit=!0,x.addEventListener("dispose",U),N(x));let et=x.source,K=g.get(et);K===void 0&&(K={},g.set(et,K));let ot=V(x);if(ot!==A.__cacheKey){K[ot]===void 0&&(K[ot]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,F=!0),K[ot].usedTimes++;let ht=K[A.__cacheKey];ht!==void 0&&(K[A.__cacheKey].usedTimes--,ht.usedTimes===0&&G(x)),A.__cacheKey=ot,A.__webglTexture=K[ot].texture}return F}function Ht(A,x,F){return Math.floor(Math.floor(A/F)/x)}function ve(A,x,F,et){let ot=A.updateRanges;if(ot.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,F,et,x.data);else{ot.sort((Mt,E)=>Mt.start-E.start);let ht=0;for(let Mt=1;Mt<ot.length;Mt++){let E=ot[ht],Y=ot[Mt],nt=E.start+E.count,rt=Ht(Y.start,x.width,4),mt=Ht(E.start,x.width,4);Y.start<=nt+1&&rt===mt&&Ht(Y.start+Y.count-1,x.width,4)===rt?E.count=Math.max(E.count,Y.start+Y.count-E.start):(++ht,ot[ht]=Y)}ot.length=ht+1;let J=e.getParameter(i.UNPACK_ROW_LENGTH),$=e.getParameter(i.UNPACK_SKIP_PIXELS),lt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let Mt=0,E=ot.length;Mt<E;Mt++){let Y=ot[Mt],nt=Math.floor(Y.start/4),rt=Math.ceil(Y.count/4),mt=nt%x.width,_t=Math.floor(nt/x.width),It=rt,it=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,mt),e.pixelStorei(i.UNPACK_SKIP_ROWS,_t),e.texSubImage2D(i.TEXTURE_2D,0,mt,_t,It,it,F,et,x.data)}A.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,J),e.pixelStorei(i.UNPACK_SKIP_PIXELS,$),e.pixelStorei(i.UNPACK_SKIP_ROWS,lt)}}function le(A,x,F){let et=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(et=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(et=i.TEXTURE_3D);let K=Qt(A,x),ot=x.source;e.bindTexture(et,A.__webglTexture,i.TEXTURE0+F);let ht=n.get(ot);if(ot.version!==ht.__version||K===!0){if(e.activeTexture(i.TEXTURE0+F),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let it=Xt.getPrimaries(Xt.workingColorSpace),Bt=x.colorSpace===Dn?null:Xt.getPrimaries(x.colorSpace),Tt=x.colorSpace===Dn||it===Bt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt)}e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment);let $=S(x.image,!1,s.maxTextureSize);$=Pt(x,$);let lt=r.convert(x.format,x.colorSpace),Mt=r.convert(x.type),E=y(x.internalFormat,lt,Mt,x.normalized,x.colorSpace,x.isVideoTexture);Yt(et,x);let Y,nt=x.mipmaps,rt=x.isVideoTexture!==!0,mt=ht.__version===void 0||K===!0,_t=ot.dataReady,It=M(x,$);if(x.isDepthTexture)E=d(x.format===vn,x.type),mt&&(rt?e.texStorage2D(i.TEXTURE_2D,1,E,$.width,$.height):e.texImage2D(i.TEXTURE_2D,0,E,$.width,$.height,0,lt,Mt,null));else if(x.isDataTexture)if(nt.length>0){rt&&mt&&e.texStorage2D(i.TEXTURE_2D,It,E,nt[0].width,nt[0].height);for(let it=0,Bt=nt.length;it<Bt;it++)Y=nt[it],rt?_t&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,Y.width,Y.height,lt,Mt,Y.data):e.texImage2D(i.TEXTURE_2D,it,E,Y.width,Y.height,0,lt,Mt,Y.data);x.generateMipmaps=!1}else rt?(mt&&e.texStorage2D(i.TEXTURE_2D,It,E,$.width,$.height),_t&&ve(x,$,lt,Mt)):e.texImage2D(i.TEXTURE_2D,0,E,$.width,$.height,0,lt,Mt,$.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){rt&&mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,It,E,nt[0].width,nt[0].height,$.depth);for(let it=0,Bt=nt.length;it<Bt;it++)if(Y=nt[it],x.format!==on)if(lt!==null)if(rt){if(_t)if(x.layerUpdates.size>0){let Tt=qo(Y.width,Y.height,x.format,x.type);for(let xt of x.layerUpdates){let zt=Y.data.subarray(xt*Tt/Y.data.BYTES_PER_ELEMENT,(xt+1)*Tt/Y.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,xt,Y.width,Y.height,1,lt,zt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,Y.width,Y.height,$.depth,lt,Y.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,it,E,Y.width,Y.height,$.depth,0,Y.data,0,0);else Dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else rt?_t&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,Y.width,Y.height,$.depth,lt,Mt,Y.data):e.texImage3D(i.TEXTURE_2D_ARRAY,it,E,Y.width,Y.height,$.depth,0,lt,Mt,Y.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{rt&&mt&&e.texStorage2D(i.TEXTURE_2D,It,E,nt[0].width,nt[0].height);for(let it=0,Bt=nt.length;it<Bt;it++)Y=nt[it],x.format!==on?lt!==null?rt?_t&&e.compressedTexSubImage2D(i.TEXTURE_2D,it,0,0,Y.width,Y.height,lt,Y.data):e.compressedTexImage2D(i.TEXTURE_2D,it,E,Y.width,Y.height,0,Y.data):Dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):rt?_t&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,Y.width,Y.height,lt,Mt,Y.data):e.texImage2D(i.TEXTURE_2D,it,E,Y.width,Y.height,0,lt,Mt,Y.data)}else if(x.isDataArrayTexture)if(rt){if(mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,It,E,$.width,$.height,$.depth),_t)if(x.layerUpdates.size>0){let it=qo($.width,$.height,x.format,x.type);for(let Bt of x.layerUpdates){let Tt=$.data.subarray(Bt*it/$.data.BYTES_PER_ELEMENT,(Bt+1)*it/$.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Bt,$.width,$.height,1,lt,Mt,Tt)}x.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,lt,Mt,$.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,E,$.width,$.height,$.depth,0,lt,Mt,$.data);else if(x.isData3DTexture)rt?(mt&&e.texStorage3D(i.TEXTURE_3D,It,E,$.width,$.height,$.depth),_t&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,lt,Mt,$.data)):e.texImage3D(i.TEXTURE_3D,0,E,$.width,$.height,$.depth,0,lt,Mt,$.data);else if(x.isFramebufferTexture){if(mt)if(rt)e.texStorage2D(i.TEXTURE_2D,It,E,$.width,$.height);else{let it=$.width,Bt=$.height;for(let Tt=0;Tt<It;Tt++)e.texImage2D(i.TEXTURE_2D,Tt,E,it,Bt,0,lt,Mt,null),it>>=1,Bt>>=1}}else if(x.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let it=i.canvas;if(it.getAttribute("content")!=="drawable"&&it.setAttribute("content","drawable"),$.hasAttribute("drawable")||$.setAttribute("drawable",""),$.parentNode!==it){it.appendChild($),p.add(x),it.onpaint=zt=>{let de=zt.changedElements;for(let $e of p)de.includes($e.image)&&($e.needsUpdate=!0)},it.requestPaint();return}let Bt;try{Bt=it.getElementImageDefaultSize($)}catch(zt){if(zt.name!=="InvalidStateError")throw zt;it.requestPaint();return}let Tt=Math.ceil(Bt.width),xt=Math.ceil(Bt.height);if(Tt===0||xt===0)return;(mt||A.__width!==Tt||A.__height!==xt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Tt,xt,0,i.RGBA,i.UNSIGNED_BYTE,null),A.__width=Tt,A.__height=xt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,$,{width:Tt,height:xt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(nt.length>0){if(rt&&mt){let it=Ft(nt[0]);e.texStorage2D(i.TEXTURE_2D,It,E,it.width,it.height)}for(let it=0,Bt=nt.length;it<Bt;it++)Y=nt[it],rt?_t&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,lt,Mt,Y):e.texImage2D(i.TEXTURE_2D,it,E,lt,Mt,Y);x.generateMipmaps=!1}else if(rt){if(mt){let it=Ft($);e.texStorage2D(i.TEXTURE_2D,It,E,it.width,it.height)}_t&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,lt,Mt,$)}else e.texImage2D(i.TEXTURE_2D,0,E,lt,Mt,$);R(x)&&x.mipmapsAutoUpdate===!0&&T(et),ht.__version=ot.version,x.onUpdate&&x.onUpdate(x)}A.__version=x.version}function ke(A,x,F){if(x.image.length!==6)return;let et=Qt(A,x),K=x.source;e.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+F);let ot=n.get(K);if(K.version!==ot.__version||et===!0){e.activeTexture(i.TEXTURE0+F);let ht=Xt.getPrimaries(Xt.workingColorSpace),J=x.colorSpace===Dn?null:Xt.getPrimaries(x.colorSpace),$=x.colorSpace===Dn||ht===J?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);let lt=x.isCompressedTexture||x.image[0].isCompressedTexture,Mt=x.image[0]&&x.image[0].isDataTexture,E=[];for(let xt=0;xt<6;xt++)!lt&&!Mt?E[xt]=S(x.image[xt],!0,s.maxCubemapSize):E[xt]=Mt?x.image[xt].image:x.image[xt],E[xt]=Pt(x,E[xt]);let Y=E[0],nt=r.convert(x.format,x.colorSpace),rt=r.convert(x.type),mt=y(x.internalFormat,nt,rt,x.normalized,x.colorSpace),_t=x.isVideoTexture!==!0,It=ot.__version===void 0||et===!0,it=K.dataReady,Bt=M(x,Y);Yt(i.TEXTURE_CUBE_MAP,x);let Tt;if(x.isDepthTexture){if(mt=d(x.format===vn,x.type),It)if(_t)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,mt,Y.width,Y.height);else for(let xt=0;xt<6;xt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,mt,Y.width,Y.height,0,nt,rt,null)}else if(lt){_t&&It&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Bt,mt,Y.width,Y.height);for(let xt=0;xt<6;xt++){Tt=E[xt].mipmaps;for(let zt=0;zt<Tt.length;zt++){let de=Tt[zt];x.format!==on?nt!==null?_t?it&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,zt,0,0,de.width,de.height,nt,de.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,zt,mt,de.width,de.height,0,de.data):Dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):_t?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,zt,0,0,de.width,de.height,nt,rt,de.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,zt,mt,de.width,de.height,0,nt,rt,de.data)}}}else{if(Tt=x.mipmaps,_t&&It){Tt.length>0&&Bt++;let xt=Ft(E[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Bt,mt,xt.width,xt.height)}for(let xt=0;xt<6;xt++)if(Mt){_t?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,E[xt].width,E[xt].height,nt,rt,E[xt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,mt,E[xt].width,E[xt].height,0,nt,rt,E[xt].data);for(let zt=0;zt<Tt.length;zt++){let $e=Tt[zt].image[xt].image;_t?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,zt+1,0,0,$e.width,$e.height,nt,rt,$e.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,zt+1,mt,$e.width,$e.height,0,nt,rt,$e.data)}}else{_t?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,nt,rt,E[xt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,mt,nt,rt,E[xt]);for(let zt=0;zt<Tt.length;zt++){let de=Tt[zt];_t?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,zt+1,0,0,nt,rt,de.image[xt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,zt+1,mt,nt,rt,de.image[xt])}}}R(x)&&x.mipmapsAutoUpdate===!0&&T(i.TEXTURE_CUBE_MAP),ot.__version=K.version,x.onUpdate&&x.onUpdate(x)}A.__version=x.version}function ie(A,x,F,et,K,ot){let ht=r.convert(F.format,F.colorSpace),J=r.convert(F.type),$=y(F.internalFormat,ht,J,F.normalized,F.colorSpace),lt=n.get(x),Mt=n.get(F);if(Mt.__renderTarget=x,!lt.__hasExternalTextures){let E=Math.max(1,x.width>>ot),Y=Math.max(1,x.height>>ot);K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?e.texImage3D(K,ot,$,E,Y,x.depth,0,ht,J,null):e.texImage2D(K,ot,$,E,Y,0,ht,J,null)}e.bindFramebuffer(i.FRAMEBUFFER,A),ct(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,et,K,Mt.__webglTexture,0,re(x)):(K===i.TEXTURE_2D||K>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,et,K,Mt.__webglTexture,ot),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Je(A,x,F){if(i.bindRenderbuffer(i.RENDERBUFFER,A),x.depthBuffer){let et=x.depthTexture,K=et&&et.isDepthTexture?et.type:null,ot=d(x.stencilBuffer,K),ht=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ct(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,re(x),ot,x.width,x.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,re(x),ot,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,ot,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ht,i.RENDERBUFFER,A)}else{let et=x.textures;for(let K=0;K<et.length;K++){let ot=et[K],ht=r.convert(ot.format,ot.colorSpace),J=r.convert(ot.type),$=y(ot.internalFormat,ht,J,ot.normalized,ot.colorSpace);ct(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,re(x),$,x.width,x.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,re(x),$,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,$,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ye(A,x,F){let et=x.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,A),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let K=n.get(x.depthTexture);K.__renderTarget=x;let ot=et?x.depthTexture.image[0]:x.depthTexture.image;(!K.__webglTexture||ot.width!==x.width||ot.height!==x.height)&&(ot.width=x.width,ot.height=x.height,x.depthTexture.needsUpdate=!0),et?at(x.depthTexture,0):st(x.depthTexture,0);let ht=K.__webglTexture,J=re(x),$=et?i.TEXTURE_CUBE_MAP_POSITIVE_X+F:i.TEXTURE_2D,lt=x.depthTexture.format===vn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(x.depthTexture.format===pn)ct(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,lt,$,ht,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,lt,$,ht,0);else if(x.depthTexture.format===vn)ct(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,lt,$,ht,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,lt,$,ht,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ne(A){let x=n.get(A),F=A.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==A.depthTexture){let et=A.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),et){let K=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,et.removeEventListener("dispose",K)};et.addEventListener("dispose",K),x.__depthDisposeCallback=K}x.__boundDepthTexture=et}if(A.depthTexture&&!x.__autoAllocateDepthBuffer)if(F)for(let et=0;et<6;et++)ye(x.__webglFramebuffer[et],A,et);else A.texture.mipmaps.length>0?ye(x.__webglFramebuffer[0],A,0):ye(x.__webglFramebuffer,A,0);else if(F){x.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[et]),x.__webglDepthbuffer[et]===void 0)x.__webglDepthbuffer[et]=i.createRenderbuffer(),Je(x.__webglDepthbuffer[et],A,!1);else{let K=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=x.__webglDepthbuffer[et];i.bindRenderbuffer(i.RENDERBUFFER,ot),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,ot)}}else if(A.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),Je(x.__webglDepthbuffer,A,!1);else{let K=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ot),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,ot)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ve(A,x,F){let et=n.get(A);x!==void 0&&ie(et.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),F!==void 0&&Ne(A)}function Ge(A){let x=A.texture,F=n.get(A),et=n.get(x);A.addEventListener("dispose",W),N(A);let K=A.textures,ot=A.isWebGLCubeRenderTarget===!0,ht=K.length>1;if(ht||(et.__webglTexture===void 0&&(et.__webglTexture=i.createTexture()),et.__version=x.version,a.memory.textures++),ot){F.__webglFramebuffer=[];for(let J=0;J<6;J++)if(x.mipmaps.length>0){F.__webglFramebuffer[J]=[];for(let $=0;$<x.mipmaps.length;$++)F.__webglFramebuffer[J][$]=i.createFramebuffer()}else F.__webglFramebuffer[J]=i.createFramebuffer()}else{if(x.mipmaps.length>0){F.__webglFramebuffer=[];for(let J=0;J<x.mipmaps.length;J++)F.__webglFramebuffer[J]=i.createFramebuffer()}else F.__webglFramebuffer=i.createFramebuffer();if(ht)for(let J=0,$=K.length;J<$;J++){let lt=n.get(K[J]);lt.__webglTexture===void 0&&(lt.__webglTexture=i.createTexture(),a.memory.textures++)}if(A.samples>0&&ct(A)===!1){F.__webglMultisampledFramebuffer=i.createFramebuffer(),F.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let J=0;J<K.length;J++){let $=K[J];F.__webglColorRenderbuffer[J]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,F.__webglColorRenderbuffer[J]);let lt=r.convert($.format,$.colorSpace),Mt=r.convert($.type),E=y($.internalFormat,lt,Mt,$.normalized,$.colorSpace,A.isXRRenderTarget===!0),Y=re(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,Y,E,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.RENDERBUFFER,F.__webglColorRenderbuffer[J])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(F.__webglDepthRenderbuffer=i.createRenderbuffer(),Je(F.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ot){e.bindTexture(i.TEXTURE_CUBE_MAP,et.__webglTexture),Yt(i.TEXTURE_CUBE_MAP,x);for(let J=0;J<6;J++)if(x.mipmaps.length>0)for(let $=0;$<x.mipmaps.length;$++)ie(F.__webglFramebuffer[J][$],A,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,$);else ie(F.__webglFramebuffer[J],A,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);R(x)?T(i.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}else if(ht){for(let J=0,$=K.length;J<$;J++){let lt=K[J],Mt=n.get(lt),E=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(E=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(E,Mt.__webglTexture),Yt(E,lt),ie(F.__webglFramebuffer,A,lt,i.COLOR_ATTACHMENT0+J,E,0),R(lt)&&T(E)}e.unbindTexture()}else{let J=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(J=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(J,et.__webglTexture),Yt(J,x),x.mipmaps.length>0)for(let $=0;$<x.mipmaps.length;$++)ie(F.__webglFramebuffer[$],A,x,i.COLOR_ATTACHMENT0,J,$);else ie(F.__webglFramebuffer,A,x,i.COLOR_ATTACHMENT0,J,0);R(x)?T(J):x.mipmaps.length>0&&i.texParameteri(J,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}A.depthBuffer&&Ne(A)}function L(A){let x=A.textures;for(let F=0,et=x.length;F<et;F++){let K=x[F];if(R(K)&&K.mipmapsAutoUpdate===!0){let ot=w(A),ht=n.get(K).__webglTexture;e.bindTexture(ot,ht),T(ot),e.unbindTexture()}}}let He=[];function se(A){if(A.samples>0){if(ct(A)===!1){let x=A.textures,F=A.width,et=A.height,K=i.COLOR_BUFFER_BIT,ot=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ht=n.get(A),J=x.length>1;if(J)for(let lt=0;lt<x.length;lt++)e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ht.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ht.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ht.__webglFramebuffer);for(let lt=0;lt<x.length;lt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(K|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(K|=i.STENCIL_BUFFER_BIT)),J){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ht.__webglColorRenderbuffer[lt]);let Mt=n.get(x[lt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Mt,0)}i.blitFramebuffer(0,0,F,et,0,0,F,et,K,i.NEAREST),l===!0&&(He.length=0,He.push(i.COLOR_ATTACHMENT0+lt),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&He.push(ot),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,He))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),J)for(let lt=0;lt<x.length;lt++){e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.RENDERBUFFER,ht.__webglColorRenderbuffer[lt]);let Mt=n.get(x[lt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.TEXTURE_2D,Mt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ht.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let x=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function re(A){return Math.min(s.maxSamples,A.samples)}function ct(A){let x=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function pe(A){let x=a.render.frame;h.get(A)!==x&&(h.set(A,x),A.update())}function Pt(A,x){let F=A.colorSpace,et=A.format,K=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||F!==Qi&&F!==Dn&&(Xt.getTransfer(F)===Jt?(et!==on||K!==De)&&Dt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ct("WebGLTextures: Unsupported texture color space:",F)),x}function Ft(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=pt,this.resetTextureUnits=C,this.getTextureUnits=Z,this.setTextureUnits=tt,this.setTexture2D=st,this.setTexture2DArray=ft,this.setTexture3D=gt,this.setTextureCube=at,this.rebindTextures=Ve,this.setupRenderTarget=Ge,this.updateRenderTargetMipmap=L,this.updateMultisampleRenderTarget=se,this.setupDepthRenderbuffer=Ne,this.setupFrameBufferTexture=ie,this.useMultisampledRTT=ct,this.dispose=X}function Hm(i,t){function e(n,s=Dn){let r,a=Xt.getTransfer(s);if(n===De)return i.UNSIGNED_BYTE;if(n===Xr)return i.UNSIGNED_SHORT_4_4_4_4;if(n===qr)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Do)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===No)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Io)return i.BYTE;if(n===Lo)return i.SHORT;if(n===zi)return i.UNSIGNED_SHORT;if(n===Wr)return i.INT;if(n===rn)return i.UNSIGNED_INT;if(n===ze)return i.FLOAT;if(n===an)return i.HALF_FLOAT;if(n===Uo)return i.ALPHA;if(n===Fo)return i.RGB;if(n===on)return i.RGBA;if(n===pn)return i.DEPTH_COMPONENT;if(n===vn)return i.DEPTH_STENCIL;if(n===Yr)return i.RED;if(n===Zr)return i.RED_INTEGER;if(n===Zn)return i.RG;if(n===Jr)return i.RG_INTEGER;if(n===$r)return i.RGBA_INTEGER;if(n===As||n===Ts||n===ws||n===Es)if(a===Jt)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===As)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ts)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ws)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Es)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===As)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ts)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ws)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Es)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Kr||n===Qr||n===jr||n===ta)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Kr)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Qr)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===jr)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ta)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ea||n===na||n===ia||n===sa||n===ra||n===Rs||n===aa)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ea||n===na)return a===Jt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ia)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===sa)return r.COMPRESSED_R11_EAC;if(n===ra)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Rs)return r.COMPRESSED_RG11_EAC;if(n===aa)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===oa||n===la||n===ca||n===ha||n===ua||n===da||n===fa||n===pa||n===ma||n===ga||n===_a||n===xa||n===va||n===ya)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===oa)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===la)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ca)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ha)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ua)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===da)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===fa)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===pa)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ma)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ga)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===_a)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===xa)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===va)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ya)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ma||n===Sa||n===ba)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ma)return a===Jt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Sa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ba)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Aa||n===Ta||n===Cs||n===wa)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Aa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ta)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Cs)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===wa)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ci?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Wm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Xm=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,nl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new us(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ye({vertexShader:Wm,fragmentShader:Xm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ue(new ri(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},il=class extends mn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,p=null,u=null,g=null,_=null,b=typeof XRWebGLBinding<"u",m=new nl,f={},S=e.getContextAttributes(),R=null,T=null,w=[],y=[],d=new Nt,M=null,N=null,P=new Pe;P.viewport=new te;let U=new Pe;U.viewport=new te;let W=[P,U],D=new Gr,k=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let st=w[V];return st===void 0&&(st=new Ni,w[V]=st),st.getTargetRaySpace()},this.getControllerGrip=function(V){let st=w[V];return st===void 0&&(st=new Ni,w[V]=st),st.getGripSpace()},this.getHand=function(V){let st=w[V];return st===void 0&&(st=new Ni,w[V]=st),st.getHandSpace()};function Q(V){let st=y.indexOf(V.inputSource);if(st===-1)return;let ft=w[st];ft!==void 0&&(ft.update(V.inputSource,V.frame,c||a),ft.dispatchEvent({type:V.type,data:V.inputSource}))}function G(){s.removeEventListener("select",Q),s.removeEventListener("selectstart",Q),s.removeEventListener("selectend",Q),s.removeEventListener("squeeze",Q),s.removeEventListener("squeezestart",Q),s.removeEventListener("squeezeend",Q),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",j);for(let V=0;V<w.length;V++){let st=y[V];st!==null&&(y[V]=null,w[V].disconnect(st))}k=null,X=null,m.reset();for(let V in f)delete f[V];if(t.setRenderTarget(R),g=null,u=null,p=null,s=null,T=null,pt.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(d.width,d.height,!1),N!==null){let V=N.camera;V.fov=N.fov,V.zoom=N.zoom,V.updateProjectionMatrix(),N=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){r=V,n.isPresenting===!0&&Dt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){o=V,n.isPresenting===!0&&Dt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(V){c=V},this.getBaseLayer=function(){return u!==null?u:g},this.getBinding=function(){return p===null&&b&&(p=new XRWebGLBinding(s,e)),p},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(V){if(s=V,s!==null){if(R=t.getRenderTarget(),s.addEventListener("select",Q),s.addEventListener("selectstart",Q),s.addEventListener("selectend",Q),s.addEventListener("squeeze",Q),s.addEventListener("squeezestart",Q),s.addEventListener("squeezeend",Q),s.addEventListener("end",G),s.addEventListener("inputsourceschange",j),S.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(d),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let ft=null,gt=null,at=null;S.depth&&(at=S.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ft=S.stencil?vn:pn,gt=S.stencil?ci:rn);let wt={colorFormat:e.RGBA8,depthFormat:at,scaleFactor:r};p=this.getBinding(),u=p.createProjectionLayer(wt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),T=new Oe(u.textureWidth,u.textureHeight,{format:on,type:De,depthTexture:new Cn(u.textureWidth,u.textureHeight,gt,void 0,void 0,void 0,void 0,void 0,void 0,ft),stencilBuffer:S.stencil,colorSpace:t.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let ft={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,e,ft),s.updateRenderState({baseLayer:g}),t.setPixelRatio(1),t.setSize(g.framebufferWidth,g.framebufferHeight,!1),T=new Oe(g.framebufferWidth,g.framebufferHeight,{format:on,type:De,colorSpace:t.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),pt.setContext(s),pt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function j(V){for(let st=0;st<V.removed.length;st++){let ft=V.removed[st],gt=y.indexOf(ft);gt>=0&&(y[gt]=null,w[gt].disconnect(ft))}for(let st=0;st<V.added.length;st++){let ft=V.added[st],gt=y.indexOf(ft);if(gt===-1){for(let wt=0;wt<w.length;wt++)if(wt>=y.length){y.push(ft),gt=wt;break}else if(y[wt]===null){y[wt]=ft,gt=wt;break}if(gt===-1)break}let at=w[gt];at&&at.connect(ft)}}function q(V,st){st===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(st.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(s===null)return;let st=V.near,ft=V.far;m.texture!==null&&(m.depthNear>0&&(st=m.depthNear),m.depthFar>0&&(ft=m.depthFar)),D.near=U.near=P.near=st,D.far=U.far=P.far=ft,(k!==D.near||X!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),k=D.near,X=D.far),D.layers.mask=V.layers.mask|6,P.layers.mask=D.layers.mask&-5,U.layers.mask=D.layers.mask&-3;let gt=V.parent,at=D.cameras;q(D,gt);for(let wt=0;wt<at.length;wt++)q(at[wt],gt);D.projectionMatrix.copy(P.projectionMatrix),D.projectionMatrixInverse.copy(P.projectionMatrixInverse),N===null&&V.isPerspectiveCamera&&(N={camera:V,fov:V.fov,zoom:V.zoom}),C(V,D,gt)};function C(V,st,ft){ft===null?V.matrix.copy(st.matrixWorld):(V.matrix.copy(ft.matrixWorld),V.matrix.invert(),V.matrix.multiply(st.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(st.projectionMatrix),V.projectionMatrixInverse.copy(st.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=Sr*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(u===null&&g===null))return l},this.setFoveation=function(V){l=V,u!==null&&(u.fixedFoveation=V),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=V)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(V){return f[V]};let Z=null;function tt(V,st){if(h=st.getViewerPose(c||a),_=st,h!==null){let ft=h.views;g!==null&&(t.setRenderTargetFramebuffer(T,g.framebuffer),t.setRenderTarget(T));let gt=!1;ft.length!==D.cameras.length&&(D.cameras.length=0,gt=!0);for(let Rt=0;Rt<ft.length;Rt++){let Yt=ft[Rt],Qt=null;if(g!==null)Qt=g.getViewport(Yt);else{let ve=p.getViewSubImage(u,Yt);Qt=ve.viewport,Rt===0&&(t.setRenderTargetTextures(T,ve.colorTexture,ve.depthStencilTexture),t.setRenderTarget(T))}let Ht=W[Rt];Ht===void 0&&(Ht=new Pe,Ht.layers.enable(Rt),Ht.viewport=new te,W[Rt]=Ht),Ht.matrix.fromArray(Yt.transform.matrix),Ht.matrix.decompose(Ht.position,Ht.quaternion,Ht.scale),Ht.projectionMatrix.fromArray(Yt.projectionMatrix),Ht.projectionMatrixInverse.copy(Ht.projectionMatrix).invert(),Ht.viewport.set(Qt.x,Qt.y,Qt.width,Qt.height),Rt===0&&(D.matrix.copy(Ht.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),gt===!0&&D.cameras.push(Ht)}let at=s.enabledFeatures;if(at&&at.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){p=n.getBinding();let Rt=p.getDepthInformation(ft[0]);Rt&&Rt.isValid&&Rt.texture&&m.init(Rt,s.renderState)}if(at&&at.includes("camera-access")&&b){t.state.unbindTexture(),p=n.getBinding();for(let Rt=0;Rt<ft.length;Rt++){let Yt=ft[Rt].camera;if(Yt){let Qt=f[Yt];Qt||(Qt=new us,f[Yt]=Qt);let Ht=p.getCameraImage(Yt);Qt.sourceTexture=Ht}}}}for(let ft=0;ft<w.length;ft++){let gt=y[ft],at=w[ft];gt!==null&&at!==void 0&&at.update(gt,st,c||a)}Z&&Z(V,st),st.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:st}),_=null}let pt=new th;pt.setAnimationLoop(tt),this.setAnimationLoop=function(V){Z=V},this.dispose=function(){}}},qm=new $t,hh=new Ut;hh.set(-1,0,0,0,1,0,0,0,1);function Ym(i,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,Ho(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,S,R,T){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?r(m,f):f.isMeshLambertMaterial?(r(m,f),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(r(m,f),p(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(r(m,f),u(m,f),f.isMeshPhysicalMaterial&&g(m,f,T)):f.isMeshMatcapMaterial?(r(m,f),_(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),b(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?l(m,f,S,R):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Me&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Me&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let S=t.get(f),R=S.envMap,T=S.envMapRotation;R&&(m.envMap.value=R,m.envMapRotation.value.setFromMatrix4(qm.makeRotationFromEuler(T)).transpose(),R.isCubeTexture&&R.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(hh),m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,S,R){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*S,m.scale.value=R*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function p(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function u(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function g(m,f,S){m.ior.value=f.ior,f.diffuseRoughness>0&&(m.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=f.diffuseRoughnessMap,e(f.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Me&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.retroreflectivity>0&&(m.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,f){f.matcap&&(m.matcap.value=f.matcap)}function b(m,f){let S=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Zm(i,t,e,n){let s={},r={};function a(S,R){let T=R.program;n.uniformBlockBinding(S,T,s[S.id])}function o(S,R){let T=s[S.id];T===void 0&&(_(S),T=l(S),s[S.id]=T,S.addEventListener("dispose",m));let w=R.program;n.updateUBOMapping(S,w);let y=t.render.frame;r[S.id]!==y&&(c(S),r[S.id]=y)}function l(S){let R=i.createBuffer(),T=S.__size,w=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,R),i.bufferData(i.UNIFORM_BUFFER,T,w),i.bindBuffer(i.UNIFORM_BUFFER,null),R}function c(S){let R=s[S.id],T=S.uniforms,w=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,R);for(let y=0,d=T.length;y<d;y++){let M=T[y];if(Array.isArray(M))for(let N=0,P=M.length;N<P;N++)h(M[N],y,N,w);else h(M,y,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(S,R,T,w){if(u(S,R,T,w)===!0){let y=S.__offset,d=S.value;if(Array.isArray(d)){let M=0;for(let N=0;N<d.length;N++){let P=d[N],U=b(P,!0);p(P,S.__data,M),M+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else p(d,S.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,y,S.__data)}}function p(S,R,T){typeof S=="number"||typeof S=="boolean"?R[T]=S:S.isMatrix3?(R[T]=S.elements[0],R[T+1]=S.elements[1],R[T+2]=S.elements[2],R[T+3]=0,R[T+4]=S.elements[3],R[T+5]=S.elements[4],R[T+6]=S.elements[5],R[T+7]=0,R[T+8]=S.elements[6],R[T+9]=S.elements[7],R[T+10]=S.elements[8],R[T+11]=0):ArrayBuffer.isView(S)?R.set(S.subarray(0,R.length-T),T):S.toArray(R,T)}function u(S,R,T,w){let y=S.value,d=R+"_"+T;if(Array.isArray(y)){w[d]===void 0&&(w[d]=[]);let M=w[d],N=!1;for(let P=0;P<y.length;P++)g(y[P],M,P)===!0&&(N=!0);return N}return g(y,w,d)}function g(S,R,T){if(R[T]===void 0)return typeof S=="number"||typeof S=="boolean"?R[T]=S:ArrayBuffer.isView(S)?R[T]=S.slice():R[T]=S.clone(),!0;{let w=R[T];if(typeof S=="number"||typeof S=="boolean"){if(w!==S)return R[T]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(w.equals(S)===!1)return w.copy(S),!0}}return!1}function _(S){let R=S.uniforms,T=0,w=16;for(let d=0,M=R.length;d<M;d++){let N=Array.isArray(R[d])?R[d]:[R[d]];for(let P=0,U=N.length;P<U;P++){let W=N[P],D=Array.isArray(W.value)?W.value:[W.value],k=Array.isArray(R[d])||Array.isArray(W.value),X=T;for(let G=0,j=D.length;G<j;G++){let q=D[G],C=b(q,k),Z=T%w,tt=Z%C.boundary,pt=Z+tt;T+=tt,pt!==0&&w-pt<C.storage&&(T+=w-pt),G===0&&(X=T),T+=C.storage}let Q=W.type==="int"?Int32Array:W.type==="uint"?Uint32Array:Float32Array;W.__data=new Q((T-X)/Float32Array.BYTES_PER_ELEMENT),W.__offset=X}}let y=T%w;return y>0&&(T+=w-y),S.__size=T,S.__cache={},this}function b(S,R){let T={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(T.boundary=4,T.storage=4):S.isVector2?(T.boundary=8,T.storage=8):S.isVector3||S.isColor?(T.boundary=16,T.storage=12):S.isVector4?(T.boundary=16,T.storage=16):S.isMatrix3?(T.boundary=16,T.storage=48):S.isMatrix4?(T.boundary=16,T.storage=64):S.isTexture?Dt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(T.boundary=16,T.storage=S.byteLength):Dt("WebGLRenderer: Unsupported uniform value type.",S),R===!0&&(T.boundary=16,T.storage=Math.ceil(T.storage/16)*16),T}function m(S){let R=S.target;R.removeEventListener("dispose",m),i.deleteBuffer(s[R.id]),delete s[R.id],delete r[R.id]}function f(){for(let S in s)i.deleteBuffer(s[S]);s={},r={}}return{bind:a,update:o,dispose:f}}var Jm=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),yn=null;function $m(){return yn===null&&(yn=new rs(Jm,16,16,Zn,an),yn.name="DFG_LUT",yn.minFilter=Ie,yn.magFilter=Ie,yn.wrapS=un,yn.wrapT=un,yn.generateMipmaps=!1,yn.needsUpdate=!0),yn}var Da=class{constructor(t={}){let{canvas:e=Tc(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:u=!1,outputBufferType:g=De}=t;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=a;let b=g,m=new Set([$r,Jr,Zr]),f=new Set([De,rn,zi,ci,Xr,qr]),S=new Uint32Array(4),R=new Int32Array(4),T={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,y=null,d=[],M=[],N=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=xn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,U=!1,W=null,D=null,k=null,X=null;this._outputColorSpace=Ce;let Q=0,G=0,j=null,q=-1,C=null,Z=new te,tt=new te,pt=null,V=new Ot(0),st=0,ft=e.width,gt=e.height,at=1,wt=null,ae=null,Rt=new te(0,0,ft,gt),Yt=new te(0,0,ft,gt),Qt=!1,Ht=new Gn,ve=new wr,le=!1,ke=!1,ie=new $t,Je=new z,ye=new te,Ne={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ve=!1;function Ge(){return j===null?at:1}let L=n;function He(v,I){return e.getContext(v,I)}let se,re,ct,pe,Pt,Ft,A,x,F,et,K,ot,ht,J,$,lt,Mt,E,Y,nt,rt,mt,_t;try{let v={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:p};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Bt,!1),e.addEventListener("webglcontextrestored",Tt,!1),e.addEventListener("webglcontextcreationerror",xt,!1),L===null){let I="webgl2";if(L=He(I,v),L===null)throw He(I)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}It()}catch(v){throw e.removeEventListener("webglcontextlost",Bt,!1),e.removeEventListener("webglcontextrestored",Tt,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),Ct("WebGLRenderer: "+v.message),v}function It(){se=new op(L),se.init(),rt=new Hm(L,se),re=new $f(L,se,t,rt),ct=new Vm(L,se),re.reversedDepthBuffer&&u&&ct.buffers.depth.setReversed(!0),D=L.createFramebuffer(),k=L.createFramebuffer(),X=L.createFramebuffer(),pe=new hp(L),Pt=new Em,Ft=new Gm(L,se,ct,Pt,re,rt,pe),A=new ap(P),x=new lu(L),mt=new Zf(L,x),F=new lp(L,x,pe,mt),et=new dp(L,F,x,mt,pe),E=new up(L,re,Ft),$=new Kf(Pt),K=new wm(P,A,se,re,mt,$),ot=new Ym(P,Pt),ht=new Cm,J=new Um(se),Mt=new Yf(P,A,ct,et,_,l),lt=new km(P,et,re),_t=new Zm(L,pe,re,ct),Y=new Jf(L,se,pe),nt=new cp(L,se,pe),pe.programs=K.programs,P.capabilities=re,P.extensions=se,P.properties=Pt,P.renderLists=ht,P.shadowMap=lt,P.state=ct,P.info=pe}b!==De&&(N=new pp(b,e.width,e.height,o,s,r));let it=new il(P,L);this.xr=it,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let v=se.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=se.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return at},this.setPixelRatio=function(v){v===void 0||v===at||(at=v,this.setSize(ft,gt,!1))},this.getSize=function(v){return v.set(ft,gt)},this.setSize=function(v,I,H=!0){if(it.isPresenting){Dt("WebGLRenderer: Can't change size while VR device is presenting.");return}ft=v,gt=I,e.width=Math.floor(v*at),e.height=Math.floor(I*at),H===!0&&(e.style.width=v+"px",e.style.height=I+"px"),N!==null&&N.setSize(e.width,e.height),this.setViewport(0,0,v,I)},this.getDrawingBufferSize=function(v){return v.set(ft*at,gt*at).floor()},this.setDrawingBufferSize=function(v,I,H){ft=v,gt=I,at=H,e.width=Math.floor(v*H),e.height=Math.floor(I*H),N!==null&&N.setSize(e.width,e.height),this.setViewport(0,0,v,I)},this.setEffects=function(v){if(b===De){Ct("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(v){for(let I=0;I<v.length;I++)if(v[I].isOutputPass===!0){Dt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(v||[])},this.getCurrentViewport=function(v){return v.copy(Z)},this.getViewport=function(v){return v.copy(Rt)},this.setViewport=function(v,I,H,O){v.isVector4?Rt.set(v.x,v.y,v.z,v.w):Rt.set(v,I,H,O),ct.viewport(Z.copy(Rt).multiplyScalar(Ge()).round())},this.getScissor=function(v){return v.copy(Yt)},this.setScissor=function(v,I,H,O){v.isVector4?Yt.set(v.x,v.y,v.z,v.w):Yt.set(v,I,H,O),ct.scissor(tt.copy(Yt).multiplyScalar(Ge()).round())},this.getScissorTest=function(){return Qt},this.setScissorTest=function(v){ct.setScissorTest(Qt=v)},this.setOpaqueSort=function(v){wt=v},this.setTransparentSort=function(v){ae=v},this.getClearColor=function(v){return v.copy(Mt.getClearColor())},this.setClearColor=function(){Mt.setClearColor(...arguments)},this.getClearAlpha=function(){return Mt.getClearAlpha()},this.setClearAlpha=function(){Mt.setClearAlpha(...arguments)},this.clear=function(v=!0,I=!0,H=!0){let O=0;if(v){let B=!1;if(j!==null){let ut=j.texture.format;B=m.has(ut)}if(B){let ut=j.texture.type,St=f.has(ut),dt=Mt.getClearColor(),yt=Mt.getClearAlpha(),Et=dt.r,Lt=dt.g,Wt=dt.b;St?(S[0]=Et,S[1]=Lt,S[2]=Wt,S[3]=yt,L.clearBufferuiv(L.COLOR,0,S)):(R[0]=Et,R[1]=Lt,R[2]=Wt,R[3]=yt,L.clearBufferiv(L.COLOR,0,R))}else O|=L.COLOR_BUFFER_BIT}I&&(O|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),H&&(O|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O!==0&&L.clear(O)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(v){v.setRenderer(this),W=v},this.dispose=function(){e.removeEventListener("webglcontextlost",Bt,!1),e.removeEventListener("webglcontextrestored",Tt,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),N!==null&&N.dispose(),Mt.dispose(),ht.dispose(),J.dispose(),Ft.dispose(),Pt.dispose(),A.dispose(),et.dispose(),F.dispose(),mt.dispose(),_t.dispose(),K.dispose(),it.dispose(),it.removeEventListener("sessionstart",rl),it.removeEventListener("sessionend",al),Jn.stop()};function Bt(v){v.preventDefault(),Vo("WebGLRenderer: Context Lost."),U=!0}function Tt(){Vo("WebGLRenderer: Context Restored."),U=!1;let v=pe.autoReset,I=lt.enabled,H=lt.autoUpdate,O=lt.needsUpdate,B=lt.type;It(),pe.autoReset=v,lt.enabled=I,lt.autoUpdate=H,lt.needsUpdate=O,lt.type=B}function xt(v){Ct("WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function zt(v){let I=v.target;I.removeEventListener("dispose",zt),de(I)}function de(v){$e(v),Pt.remove(v)}function $e(v){let I=Pt.get(v).programs;I!==void 0&&(I.forEach(function(H){K.releaseProgram(H)}),(v.isShaderMaterial||v.isNodeMaterial)&&K.releaseShaderCache(v))}this.renderBufferDirect=function(v,I,H,O,B,ut){I===null&&(I=Ne);let St=B.isMesh&&B.matrixWorld.determinantAffine()<0,dt=xh(v,I,H,O,B);ct.setMaterial(O,St);let yt=H.index,Et=1;if(O.wireframe===!0){if(yt=F.getWireframeAttribute(H),yt===void 0)return;Et=2}let Lt=H.drawRange,Wt=H.attributes.position,At=Lt.start*Et,Vt=(Lt.start+Lt.count)*Et;ut!==null&&(At=Math.max(At,ut.start*Et),Vt=Math.min(Vt,(ut.start+ut.count)*Et)),yt!==null?(At=Math.max(At,0),Vt=Math.min(Vt,yt.count)):Wt!=null&&(At=Math.max(At,0),Vt=Math.min(Vt,Wt.count));let ce=Vt-At;if(ce<0||ce===1/0)return;mt.setup(B,O,dt,H,yt);let jt,Kt=Y;if(yt!==null&&(jt=x.get(yt),Kt=nt,Kt.setIndex(jt)),B.isMesh)O.wireframe===!0?(ct.setLineWidth(O.wireframeLinewidth*Ge()),Kt.setMode(L.LINES)):Kt.setMode(L.TRIANGLES);else if(B.isLine){let Se=O.linewidth;Se===void 0&&(Se=1),ct.setLineWidth(Se*Ge()),B.isLineSegments?Kt.setMode(L.LINES):B.isLineLoop?Kt.setMode(L.LINE_LOOP):Kt.setMode(L.LINE_STRIP)}else B.isPoints?Kt.setMode(L.POINTS):B.isSprite&&Kt.setMode(L.TRIANGLES);if(B.isBatchedMesh)if(se.get("WEBGL_multi_draw"))Kt.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let Se=B._multiDrawStarts,bt=B._multiDrawCounts,Re=B._multiDrawCount,Zt=yt?x.get(yt).bytesPerElement:1,$n=Pt.get(O).currentProgram.getUniforms();for(let be=0;be<Re;be++)$n.setValue(L,"_gl_DrawID",be),Kt.render(Se[be]/Zt,bt[be])}else if(B.isInstancedMesh)Kt.renderInstances(At,ce,B.count);else if(H.isInstancedBufferGeometry){let Se=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,bt=Math.min(H.instanceCount,Se);Kt.renderInstances(At,ce,bt)}else Kt.render(At,ce)};function sl(v,I,H,O){W!==null&&v.isNodeMaterial&&W.setObject(O,v),le===!0&&$.setState(v,H,!1),v.transparent===!0&&v.side===Ze&&v.forceSinglePass===!1?(v.side=Me,v.needsUpdate=!0,Wi(v,I,O),v.side=qn,v.needsUpdate=!0,Wi(v,I,O),v.side=Ze):Wi(v,I,O)}this.compile=function(v,I,H=null){H===null&&(H=v),W!==null&&W.renderStart(v,I,H),y=J.get(H),y.init(I),M.push(y),H.traverseVisible(function(B){B.isLight&&B.layers.test(I.layers)&&(y.pushLight(B),B.castShadow&&y.pushShadow(B))}),v!==H&&v.traverseVisible(function(B){B.isLight&&B.layers.test(I.layers)&&(y.pushLight(B),B.castShadow&&y.pushShadow(B))}),y.setupLights(),W!==null&&W.updateLights(y.state.lightsArray),ke=this.localClippingEnabled,le=$.init(this.clippingPlanes,ke),le===!0&&$.setGlobalState(this.clippingPlanes,I),W!==null&&lt.render(y.state.shadowsArray,H,I);let O=new Set;return v.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let ut=B.material;if(ut)if(Array.isArray(ut))for(let St=0;St<ut.length;St++){let dt=ut[St];sl(dt,H,I,B),O.add(dt)}else sl(ut,H,I,B),O.add(ut)}),y=M.pop(),W!==null&&W.renderEnd(),O},this.compileAsync=function(v,I,H=null){let O=this.compile(v,I,H);return new Promise(B=>{function ut(){if(O.forEach(function(St){let yt=Pt.get(St).currentProgram;(yt===void 0||yt.isReady())&&O.delete(St)}),O.size===0){B(v);return}setTimeout(ut,10)}se.get("KHR_parallel_shader_compile")!==null?ut():setTimeout(ut,10)})};let Fa=null;function gh(v){Fa&&Fa(v)}function rl(){Jn.stop()}function al(){Jn.start()}let Jn=new th;Jn.setAnimationLoop(gh),typeof self<"u"&&Jn.setContext(self),this.setAnimationLoop=function(v){Fa=v,it.setAnimationLoop(v),v===null?Jn.stop():Jn.start()},it.addEventListener("sessionstart",rl),it.addEventListener("sessionend",al),this.render=function(v,I){if(I!==void 0&&I.isCamera!==!0){Ct("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;W!==null&&W.renderStart(v,I);let H=it.enabled===!0&&it.isPresenting===!0,O=N!==null&&(j===null||H)&&N.begin(P,j);if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(it.cameraAutoUpdate===!0&&it.updateCamera(I),I=it.getCamera()),v.isScene===!0&&v.onBeforeRender(P,v,I,j),y=J.get(v,M.length),y.init(I),y.state.textureUnits=Ft.getTextureUnits(),M.push(y),ie.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),I.isArrayCamera?ve.setFromArrayCamera(I):Ht.setFromProjectionMatrix(ie,Xe,I.reversedDepth),ke=this.localClippingEnabled,le=$.init(this.clippingPlanes,ke),w=ht.get(v,d.length),w.init(),d.push(w),this.info.render.frame++,it.enabled===!0&&it.isPresenting===!0){let St=P.xr.getDepthSensingMesh();St!==null&&Oa(St,I,-1/0,P.sortObjects)}Oa(v,I,0,P.sortObjects),w.finish(),W!==null&&W.updateLights(y.state.lightsArray),P.sortObjects===!0&&w.sort(wt,ae),Ve=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,Ve&&Mt.addToRenderList(w,v),this.info.autoReset===!0&&this.info.reset(),le===!0&&$.beginShadows();let B=y.state.shadowsArray;if(lt.render(B,v,I),le===!0&&$.endShadows(),(O&&N.hasRenderPass())===!1){let St=w.opaque,dt=w.transmissive;if(y.setupLights(),I.isArrayCamera){let yt=I.cameras;if(dt.length>0)for(let Et=0,Lt=yt.length;Et<Lt;Et++){let Wt=yt[Et];ll(St,dt,v,Wt)}Ve&&Mt.render(v);for(let Et=0,Lt=yt.length;Et<Lt;Et++){let Wt=yt[Et];ol(w,v,Wt,Wt.viewport)}}else dt.length>0&&ll(St,dt,v,I),Ve&&Mt.render(v),ol(w,v,I)}j!==null&&G===0&&(Ft.updateMultisampleRenderTarget(j),Ft.updateRenderTargetMipmap(j)),O&&N.end(P),v.isScene===!0&&v.onAfterRender(P,v,I),mt.resetDefaultState(),q=-1,C=null,M.pop(),M.length>0?(y=M[M.length-1],Ft.setTextureUnits(y.state.textureUnits),le===!0&&$.setGlobalState(P.clippingPlanes,y.state.camera)):y=null,d.pop(),d.length>0?w=d[d.length-1]:w=null,W!==null&&W.renderEnd()};function Oa(v,I,H,O){if(v.visible===!1)return;if(v.layers.test(I.layers)){if(v.isGroup)H=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(I);else if(v.isLight)y.pushLight(v),v.castShadow&&y.pushShadow(v);else if(v.isSprite){let St=I.isArrayCamera?ve:Ht;if(!v.frustumCulled||v.intersectsFrustum(St)){O&&ye.setFromMatrixPosition(v.matrixWorld).applyMatrix4(ie);let dt=et.update(v),yt=v.material;yt.visible&&w.push(v,dt,yt,H,ye.z,null,I)}}else if(v.isMesh||v.isLine||v.isPoints){let St=I.isArrayCamera?ve:Ht;if(!v.frustumCulled||v.intersectsFrustum(St)){let dt=et.update(v),yt=v.material;if(O&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),ye.copy(v.boundingSphere.center)):(dt.boundingSphere===null&&dt.computeBoundingSphere(),ye.copy(dt.boundingSphere.center)),ye.applyMatrix4(v.matrixWorld).applyMatrix4(ie)),Array.isArray(yt)){let Et=dt.groups;for(let Lt=0,Wt=Et.length;Lt<Wt;Lt++){let At=Et[Lt],Vt=yt[At.materialIndex];Vt&&Vt.visible&&w.push(v,dt,Vt,H,ye.z,At,I)}}else yt.visible&&w.push(v,dt,yt,H,ye.z,null,I)}}}let ut=v.children;for(let St=0,dt=ut.length;St<dt;St++)Oa(ut[St],I,H,O)}function ol(v,I,H,O){let{opaque:B,transmissive:ut,transparent:St}=v;y.setupLightsView(H),le===!0&&$.setGlobalState(P.clippingPlanes,H),O&&ct.viewport(Z.copy(O)),B.length>0&&Us(B,I,H),ut.length>0&&Us(ut,I,H),St.length>0&&Us(St,I,H),ct.buffers.depth.setTest(!0),ct.buffers.depth.setMask(!0),ct.buffers.color.setMask(!0),ct.setPolygonOffset(!1)}function ll(v,I,H,O){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[O.id]===void 0){let At=se.has("EXT_color_buffer_half_float")||se.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[O.id]=new Oe(1,1,{generateMipmaps:!0,type:At?an:De,minFilter:li,samples:Math.max(4,re.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Xt.workingColorSpace})}let ut=y.state.transmissionRenderTarget[O.id],St=O.viewport||Z;ut.setSize(St.z*P.transmissionResolutionScale,St.w*P.transmissionResolutionScale);let dt=P.getRenderTarget(),yt=P.getActiveCubeFace(),Et=P.getActiveMipmapLevel();P.setRenderTarget(ut),P.getClearColor(V),st=P.getClearAlpha(),st<1&&P.setClearColor(16777215,.5),P.clear(),Ve&&Mt.render(H);let Lt=P.toneMapping;P.toneMapping=xn;let Wt=O.viewport;if(O.viewport!==void 0&&(O.viewport=void 0),y.setupLightsView(O),le===!0&&$.setGlobalState(P.clippingPlanes,O),Us(v,H,O),Ft.updateMultisampleRenderTarget(ut),Ft.updateRenderTargetMipmap(ut),se.has("WEBGL_multisampled_render_to_texture")===!1){let At=!1;for(let Vt=0,ce=I.length;Vt<ce;Vt++){let jt=I[Vt],{object:Kt,geometry:Se,material:bt,group:Re}=jt;if(bt.side===Ze&&Kt.layers.test(O.layers)){let Zt=bt.side;bt.side=Me,bt.needsUpdate=!0,cl(Kt,H,O,Se,bt,Re),bt.side=Zt,bt.needsUpdate=!0,At=!0}}At===!0&&(Ft.updateMultisampleRenderTarget(ut),Ft.updateRenderTargetMipmap(ut))}P.setRenderTarget(dt,yt,Et),P.setClearColor(V,st),Wt!==void 0&&(O.viewport=Wt),P.toneMapping=Lt}function Us(v,I,H){let O=I.isScene===!0?I.overrideMaterial:null;for(let B=0,ut=v.length;B<ut;B++){let St=v[B],{object:dt,geometry:yt,group:Et}=St,Lt=St.material;Lt.allowOverride===!0&&O!==null&&(Lt=O),dt.layers.test(H.layers)&&cl(dt,I,H,yt,Lt,Et)}}function cl(v,I,H,O,B,ut){W!==null&&B.isNodeMaterial&&W.setObject(v,B),v.onBeforeRender(P,I,H,O,B,ut),v.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),B.onBeforeRender(P,I,H,O,v,ut),B.transparent===!0&&B.side===Ze&&B.forceSinglePass===!1?(B.side=Me,B.needsUpdate=!0,P.renderBufferDirect(H,I,O,B,v,ut),B.side=qn,B.needsUpdate=!0,P.renderBufferDirect(H,I,O,B,v,ut),B.side=Ze):P.renderBufferDirect(H,I,O,B,v,ut),v.onAfterRender(P,I,H,O,B,ut)}function hl(v){let I=0;for(let H of v)H.texture!==null&&I++;return I}function Wi(v,I,H){I.isScene!==!0&&(I=Ne);let O=Pt.get(v),B=y.state.lights,ut=y.state.shadowsArray,St=B.state.version,dt=K.getParameters(v,B.state,ut,I,H,y.state.lightProbeGridArray),yt=K.getProgramCacheKey(dt),Et=O.programs;O.environment=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?I.environment:null,O.fog=I.fog;let Lt=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap;O.envMap=A.get(v.envMap||O.environment,Lt),O.envMapRotation=O.environment!==null&&v.envMap===null?I.environmentRotation:v.envMapRotation,Et===void 0&&(v.addEventListener("dispose",zt),Et=new Map,O.programs=Et,O.programVariants=new Map);let Wt=Et.get(yt);if(Wt!==void 0){if(O.currentProgram===Wt&&O.lightsStateVersion===St)return dl(v,dt),Wt}else dt.uniforms=K.getUniforms(v),W!==null&&v.isNodeMaterial&&W.build(v,H,dt),v.onBeforeCompile(dt,P),Wt=K.acquireProgram(dt,yt),Et.set(yt,Wt),O.uniforms=dt.uniforms;let At=O.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(At.clippingPlanes=$.uniform),dl(v,dt),O.needsLights=yh(v),O.lightsStateVersion=St,O.needsLights&&(At.ambientLightColor.value=B.state.ambient,At.sunLights.value=B.state.sun,At.sunLightShadows.value=B.state.sunShadow,At.directionalLights.value=B.state.directional,At.directionalLightShadows.value=B.state.directionalShadow,At.spotLights.value=B.state.spot,At.spotLightShadows.value=B.state.spotShadow,At.rectAreaLights.value=B.state.rectArea,At.ltc_1.value=B.state.rectAreaLTC1,At.ltc_2.value=B.state.rectAreaLTC2,At.pointLights.value=B.state.point,At.pointLightShadows.value=B.state.pointShadow,At.hemisphereLights.value=B.state.hemi,At.sunShadowMatrix.value=B.state.sunShadowMatrix,At.sunShadowCascade.value=B.state.sunShadowCascade,At.directionalShadowMatrix.value=B.state.directionalShadowMatrix,At.spotLightMatrix.value=B.state.spotLightMatrix,At.spotLightMap.value=B.state.spotLightMap,At.pointShadowMatrix.value=B.state.pointShadowMatrix),O.numLightProbeGrids=hl(y.state.lightProbeGridArray),O.currentProgram=Wt,O.uniformsList=null,Wt}function _h(v,I,H,O,B){let ut=Pt.get(v),St=ut.currentProgram.id+","+O+","+B,dt=ut.programVariants.get(St);return dt===void 0?(dt=Wi(v,I,H),ut.programVariants.set(St,dt)):(ut.currentProgram=dt,ut.uniformsList=null,ut.outputColorSpace=O,ut.toneMapping=B),dt}function ul(v){if(v.uniformsList===null){let I=v.currentProgram.getUniforms();v.uniformsList=ki.seqWithValue(I.seq,v.uniforms)}return v.uniformsList}function dl(v,I){let H=Pt.get(v);H.outputColorSpace=I.outputColorSpace,H.batching=I.batching,H.batchingColor=I.batchingColor,H.instancing=I.instancing,H.instancingColor=I.instancingColor,H.instancingMorph=I.instancingMorph,H.skinning=I.skinning,H.morphTargets=I.morphTargets,H.morphNormals=I.morphNormals,H.morphColors=I.morphColors,H.morphTargetsCount=I.morphTargetsCount,H.numClippingPlanes=I.numClippingPlanes,H.numIntersection=I.numClipIntersection,H.vertexAlphas=I.vertexAlphas,H.vertexTangents=I.vertexTangents,H.toneMapping=I.toneMapping}function xh(v,I,H,O,B){I.isScene!==!0&&(I=Ne),Ft.resetTextureUnits();let ut=I.fog,St=O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial?I.environment:null,dt=j===null?P.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Xt.workingColorSpace,yt=O.isMeshStandardMaterial||O.isMeshLambertMaterial&&!O.envMap||O.isMeshPhongMaterial&&!O.envMap,Et=A.get(O.envMap||St,yt),Lt=O.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Wt=!!H.attributes.tangent&&(!!O.normalMap||O.anisotropy>0),At=!!H.morphAttributes.position,Vt=!!H.morphAttributes.normal,ce=!!H.morphAttributes.color,jt=xn;O.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(jt=P.toneMapping);let Kt=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,Se=Kt!==void 0?Kt.length:0,bt=Pt.get(O),Re=y.state.lights;if(le===!0&&(ke===!0||v!==C)){let ee=v===C&&O.id===q;$.setState(O,v,ee)}let Zt=!1,$n=!1;O.version===bt.__version?bt.needsLights&&bt.lightsStateVersion!==Re.state.version||B.isBatchedMesh&&bt.batching===!1||!B.isBatchedMesh&&bt.batching===!0||B.isBatchedMesh&&bt.batchingColor===!0&&B._colorsTexture===null||B.isBatchedMesh&&bt.batchingColor===!1&&B._colorsTexture!==null||B.isInstancedMesh&&bt.instancing===!1||!B.isInstancedMesh&&bt.instancing===!0||B.isSkinnedMesh&&bt.skinning===!1||!B.isSkinnedMesh&&bt.skinning===!0||B.isInstancedMesh&&bt.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&bt.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&bt.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&bt.instancingMorph===!1&&B.morphTexture!==null||bt.envMap!==Et||O.fog===!0&&bt.fog!==ut||bt.numClippingPlanes!==void 0&&(bt.numClippingPlanes!==$.numPlanes||bt.numIntersection!==$.numIntersection)||bt.vertexAlphas!==Lt||bt.vertexTangents!==Wt||bt.morphTargets!==At||bt.morphNormals!==Vt||bt.morphColors!==ce||bt.morphTargetsCount!==Se||bt.numLightProbeGrids!==hl(y.state.lightProbeGridArray)?Zt=!0:(bt.outputColorSpace!==dt||bt.toneMapping!==jt)&&($n=!0):(Zt=!0,bt.__version=O.version);let be=bt.currentProgram;(Zt===!0||$n===!0)&&(be=$n===!0?_h(O,I,B,dt,jt):Wi(O,I,B),W&&O.isNodeMaterial&&W.onUpdateProgram(O,be,bt));let Fs=!1,Nn=!1,Kn=!1,qt=be.getUniforms(),xe=bt.uniforms;if(ct.useProgram(be.program)&&(Fs=!0,Nn=!0,Kn=!0),O.id!==q&&(q=O.id,Nn=!0),Fs||C!==v){ct.buffers.depth.getReversed()&&v.reversedDepth!==!0&&(v._reversedDepth=!0,v.updateProjectionMatrix()),qt.setValue(L,"projectionMatrix",v.projectionMatrix),qt.setValue(L,"viewMatrix",v.matrixWorldInverse);let me=qt.map.cameraPosition;me!==void 0&&me.setValue(L,Je.setFromMatrixPosition(v.matrixWorld)),re.logarithmicDepthBuffer&&qt.setValue(L,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(O.isMeshPhongMaterial||O.isMeshToonMaterial||O.isMeshLambertMaterial||O.isMeshBasicMaterial||O.isMeshStandardMaterial||O.isShaderMaterial)&&qt.setValue(L,"isOrthographic",v.isOrthographicCamera===!0),C!==v&&(C=v,Nn=!0,Kn=!0)}if(bt.needsLights&&(Re.state.sunShadowMap.length>0&&qt.setValue(L,"sunShadowMap",Re.state.sunShadowMap,Ft),Re.state.directionalShadowMap.length>0&&qt.setValue(L,"directionalShadowMap",Re.state.directionalShadowMap,Ft),Re.state.spotShadowMap.length>0&&qt.setValue(L,"spotShadowMap",Re.state.spotShadowMap,Ft),Re.state.pointShadowMap.length>0&&qt.setValue(L,"pointShadowMap",Re.state.pointShadowMap,Ft)),B.isSkinnedMesh){qt.setOptional(L,B,"bindMatrix"),qt.setOptional(L,B,"bindMatrixInverse");let ee=B.skeleton;ee&&(ee.boneTexture===null&&ee.computeBoneTexture(),qt.setValue(L,"boneTexture",ee.boneTexture,Ft))}B.isBatchedMesh&&(qt.setOptional(L,B,"batchingTexture"),qt.setValue(L,"batchingTexture",B._matricesTexture,Ft),qt.setOptional(L,B,"batchingIdTexture"),qt.setValue(L,"batchingIdTexture",B._indirectTexture,Ft),qt.setOptional(L,B,"batchingColorTexture"),B._colorsTexture!==null&&qt.setValue(L,"batchingColorTexture",B._colorsTexture,Ft));let Ke=H.morphAttributes;if((Ke.position!==void 0||Ke.normal!==void 0||Ke.color!==void 0)&&E.update(B,H,be),(Nn||bt.receiveShadow!==B.receiveShadow)&&(bt.receiveShadow=B.receiveShadow,qt.setValue(L,"receiveShadow",B.receiveShadow)),(O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial)&&O.envMap===null&&I.environment!==null&&(xe.envMapIntensity.value=I.environmentIntensity),xe.dfgLUT!==void 0&&(xe.dfgLUT.value=$m()),Nn){if(qt.setValue(L,"toneMappingExposure",P.toneMappingExposure),bt.needsLights&&vh(xe,Kn),ut&&O.fog===!0&&ot.refreshFogUniforms(xe,ut),ot.refreshMaterialUniforms(xe,O,at,gt,y.state.transmissionRenderTarget[v.id]),bt.needsLights&&bt.numLightProbeGrids>0){let ee=T,me=0;for(let ln of y.state.lightProbeGridArray)ln.texture!==null&&(ee.textures[me]=ln.texture,ee.min[me]=ln.boundingBox.min,ee.max[me]=ln.boundingBox.max,ee.resolution[me]=ln.resolution,ee.intensity[me]=ln.intensity,me++);for(let ln in ee)ee[ln].length=me;xe.probesSH.value=ee.textures,xe.probesMin.value=ee.min,xe.probesMax.value=ee.max,xe.probesResolution.value=ee.resolution,xe.probesIntensity.value=ee.intensity}ki.upload(L,ul(bt),xe,Ft)}if(O.isShaderMaterial&&O.uniformsNeedUpdate===!0&&(ki.upload(L,ul(bt),xe,Ft),O.uniformsNeedUpdate=!1),O.isSpriteMaterial&&qt.setValue(L,"center",B.center),qt.setValue(L,"modelViewMatrix",B.modelViewMatrix),qt.setValue(L,"normalMatrix",B.normalMatrix),qt.setValue(L,"modelMatrix",B.matrixWorld),O.uniformsGroups!==void 0){let ee=O.uniformsGroups;for(let me=0,ln=ee.length;me<ln;me++){let pl=ee[me];_t.update(pl,be),_t.bind(pl,be)}}return be}function vh(v,I){v.ambientLightColor.needsUpdate=I,v.sunLights.needsUpdate=I,v.sunLightShadows.needsUpdate=I,v.directionalLights.needsUpdate=I,v.directionalLightShadows.needsUpdate=I,v.pointLights.needsUpdate=I,v.pointLightShadows.needsUpdate=I,v.spotLights.needsUpdate=I,v.spotLightShadows.needsUpdate=I,v.rectAreaLights.needsUpdate=I,v.hemisphereLights.needsUpdate=I}function yh(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return Q},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(v,I,H){let O=Pt.get(v);O.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,O.__autoAllocateDepthBuffer===!1&&(O.__useRenderToTexture=!1),Pt.get(v.texture).__webglTexture=I,Pt.get(v.depthTexture).__webglTexture=O.__autoAllocateDepthBuffer?void 0:H,O.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,I){let H=Pt.get(v);H.__webglFramebuffer=I,H.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(v,I=0,H=0){j=v,Q=I,G=H;let O=null,B=!1,ut=!1;if(v){let dt=Pt.get(v);if(dt.__useDefaultFramebuffer!==void 0){ct.bindFramebuffer(L.FRAMEBUFFER,dt.__webglFramebuffer),Z.copy(v.viewport),tt.copy(v.scissor),pt=v.scissorTest,ct.viewport(Z),ct.scissor(tt),ct.setScissorTest(pt),q=-1;return}else if(dt.__webglFramebuffer===void 0)Ft.setupRenderTarget(v);else if(dt.__hasExternalTextures)Ft.rebindTextures(v,Pt.get(v.texture).__webglTexture,Pt.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let Lt=v.depthTexture;if(dt.__boundDepthTexture!==Lt){if(Lt!==null&&Pt.has(Lt)&&(v.width!==Lt.image.width||v.height!==Lt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ft.setupDepthRenderbuffer(v)}}let yt=v.texture;(yt.isData3DTexture||yt.isDataArrayTexture||yt.isCompressedArrayTexture)&&(ut=!0);let Et=Pt.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(Et[I])?O=Et[I][H]:O=Et[I],B=!0):v.samples>0&&Ft.useMultisampledRTT(v)===!1?O=Pt.get(v).__webglMultisampledFramebuffer:Array.isArray(Et)?O=Et[H]:O=Et,Z.copy(v.viewport),tt.copy(v.scissor),pt=v.scissorTest}else Z.copy(Rt).multiplyScalar(at).round(),tt.copy(Yt).multiplyScalar(at).round(),pt=Qt;if(H!==0&&(O=D),ct.bindFramebuffer(L.FRAMEBUFFER,O)&&ct.drawBuffers(v,O),ct.viewport(Z),ct.scissor(tt),ct.setScissorTest(pt),B){let dt=Pt.get(v.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+I,dt.__webglTexture,H)}else if(ut){let dt=I;for(let yt=0;yt<v.textures.length;yt++){let Et=Pt.get(v.textures[yt]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+yt,Et.__webglTexture,H,dt)}}else if(v!==null&&H!==0){let dt=Pt.get(v.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,dt.__webglTexture,H)}q=-1};function fl(v){let I=Pt.get(v);return(I.__readFormat!==v.format||I.__readType!==v.type)&&(I.__readFormat=v.format,I.__readType=v.type,I.__formatReadable=re.textureFormatReadable(v.format),I.__typeReadable=re.textureTypeReadable(v.type)),I}this.readRenderTargetPixels=function(v,I,H,O,B,ut,St,dt=0){if(!(v&&v.isWebGLRenderTarget)){Ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let yt=Pt.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&St!==void 0&&(yt=yt[St]),Array.isArray(yt)&&(yt=yt[0]),yt){let Et=ct.getBoundFramebuffer(L.READ_FRAMEBUFFER);ct.bindFramebuffer(L.READ_FRAMEBUFFER,yt);try{let Lt=v.textures[dt],Wt=Lt.format,At=Lt.type;v.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+dt);let Vt=fl(Lt);if(Vt.__formatReadable===!1){Ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Vt.__typeReadable===!1){Ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=v.width-O&&H>=0&&H<=v.height-B&&L.readPixels(I,H,O,B,rt.convert(Wt),rt.convert(At),ut)}finally{ct.bindFramebuffer(L.READ_FRAMEBUFFER,Et)}}},this.readRenderTargetPixelsAsync=async function(v,I,H,O,B,ut,St,dt=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let yt=Pt.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&St!==void 0&&(yt=yt[St]),Array.isArray(yt)&&(yt=yt[0]),yt)if(I>=0&&I<=v.width-O&&H>=0&&H<=v.height-B){let Et=ct.getBoundFramebuffer(L.READ_FRAMEBUFFER);ct.bindFramebuffer(L.READ_FRAMEBUFFER,yt);let Lt=v.textures[dt],Wt=Lt.format,At=Lt.type;v.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+dt);let Vt=fl(Lt);if(Vt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Vt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ce=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,ce),L.bufferData(L.PIXEL_PACK_BUFFER,ut.byteLength,L.STREAM_READ),L.readPixels(I,H,O,B,rt.convert(Wt),rt.convert(At),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),ct.bindFramebuffer(L.READ_FRAMEBUFFER,Et);let jt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Ec(L,jt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,ce),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,ut),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(ce),L.deleteSync(jt),ut}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,I=null,H=0){let O=Math.pow(2,-H),B=Math.floor(v.image.width*O),ut=Math.floor(v.image.height*O),St=I!==null?I.x:0,dt=I!==null?I.y:0;Ft.setTexture2D(v,0),ct.activeTexture(L.TEXTURE0),L.copyTexSubImage2D(L.TEXTURE_2D,H,0,0,St,dt,B,ut),ct.unbindTexture()},this.copyTextureToTexture=function(v,I,H=null,O=null,B=0,ut=0){let St,dt,yt,Et,Lt,Wt,At,Vt,ce,jt=v.isCompressedTexture?v.mipmaps[ut]:v.image;if(H!==null)St=H.max.x-H.min.x,dt=H.max.y-H.min.y,yt=H.isBox3?H.max.z-H.min.z:1,Et=H.min.x,Lt=H.min.y,Wt=H.isBox3?H.min.z:0;else{let qt=Math.pow(2,-B);St=Math.floor(v.width*qt),dt=Math.floor(v.height*qt),v.isDataArrayTexture?yt=jt.depth:v.isData3DTexture?yt=Math.floor(jt.depth*qt):yt=1,Et=0,Lt=0,Wt=0}O!==null?(At=O.x,Vt=O.y,ce=O.z):(At=0,Vt=0,ce=0);let Kt=rt.convert(I.format),Se=rt.convert(I.type),bt;I.isData3DTexture?(Ft.setTexture3D(I,0),bt=L.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(Ft.setTexture2DArray(I,0),bt=L.TEXTURE_2D_ARRAY):(Ft.setTexture2D(I,0),bt=L.TEXTURE_2D),ct.activeTexture(L.TEXTURE0),ct.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,I.flipY),ct.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),ct.pixelStorei(L.UNPACK_ALIGNMENT,I.unpackAlignment);let Re=ct.getParameter(L.UNPACK_ROW_LENGTH),Zt=ct.getParameter(L.UNPACK_IMAGE_HEIGHT),$n=ct.getParameter(L.UNPACK_SKIP_PIXELS),be=ct.getParameter(L.UNPACK_SKIP_ROWS),Fs=ct.getParameter(L.UNPACK_SKIP_IMAGES);ct.pixelStorei(L.UNPACK_ROW_LENGTH,jt.width),ct.pixelStorei(L.UNPACK_IMAGE_HEIGHT,jt.height),ct.pixelStorei(L.UNPACK_SKIP_PIXELS,Et),ct.pixelStorei(L.UNPACK_SKIP_ROWS,Lt),ct.pixelStorei(L.UNPACK_SKIP_IMAGES,Wt);let Nn=v.isDataArrayTexture||v.isData3DTexture,Kn=I.isDataArrayTexture||I.isData3DTexture;if(v.isDepthTexture){let qt=Pt.get(v),xe=Pt.get(I),Ke=Pt.get(qt.__renderTarget),ee=Pt.get(xe.__renderTarget);ct.bindFramebuffer(L.READ_FRAMEBUFFER,Ke.__webglFramebuffer),ct.bindFramebuffer(L.DRAW_FRAMEBUFFER,ee.__webglFramebuffer);for(let me=0;me<yt;me++)Nn&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Pt.get(v).__webglTexture,B,Wt+me),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Pt.get(I).__webglTexture,ut,ce+me)),L.blitFramebuffer(Et,Lt,Et+St,Lt+dt,At,Vt,At+St,Vt+dt,L.DEPTH_BUFFER_BIT,L.NEAREST);ct.bindFramebuffer(L.READ_FRAMEBUFFER,null),ct.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(B!==0||v.isRenderTargetTexture||Pt.has(v)){let qt=Pt.get(v),xe=Pt.get(I);ct.bindFramebuffer(L.READ_FRAMEBUFFER,k),ct.bindFramebuffer(L.DRAW_FRAMEBUFFER,X);for(let Ke=0;Ke<yt;Ke++)Nn?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,qt.__webglTexture,B,Wt+Ke):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,qt.__webglTexture,B),Kn?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,xe.__webglTexture,ut,ce+Ke):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,xe.__webglTexture,ut),B!==0?L.blitFramebuffer(Et,Lt,Et+St,Lt+dt,At,Vt,At+St,Vt+dt,L.COLOR_BUFFER_BIT,L.NEAREST):Kn?L.copyTexSubImage3D(bt,ut,At,Vt,ce+Ke,Et,Lt,St,dt):L.copyTexSubImage2D(bt,ut,At,Vt,Et,Lt,St,dt);ct.bindFramebuffer(L.READ_FRAMEBUFFER,null),ct.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Kn?v.isDataTexture||v.isData3DTexture?L.texSubImage3D(bt,ut,At,Vt,ce,St,dt,yt,Kt,Se,jt.data):I.isCompressedArrayTexture?L.compressedTexSubImage3D(bt,ut,At,Vt,ce,jt.width,jt.height,yt,Kt,jt.data):L.texSubImage3D(bt,ut,At,Vt,ce,St,dt,yt,Kt,Se,jt):v.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,ut,At,Vt,St,dt,Kt,Se,jt.data):v.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,ut,At,Vt,jt.width,jt.height,Kt,jt.data):L.texSubImage2D(L.TEXTURE_2D,ut,At,Vt,St,dt,Kt,Se,jt);ct.pixelStorei(L.UNPACK_ROW_LENGTH,Re),ct.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Zt),ct.pixelStorei(L.UNPACK_SKIP_PIXELS,$n),ct.pixelStorei(L.UNPACK_SKIP_ROWS,be),ct.pixelStorei(L.UNPACK_SKIP_IMAGES,Fs),ut===0&&I.generateMipmaps===!0&&I.mipmapsAutoUpdate===!0&&L.generateMipmap(bt),ct.unbindTexture()},this.initRenderTarget=function(v){Pt.get(v).__webglFramebuffer===void 0&&Ft.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?Ft.setTextureCube(v,0):v.isData3DTexture?Ft.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?Ft.setTexture2DArray(v,0):Ft.setTexture2D(v,0),ct.unbindTexture()},this.resetState=function(){Q=0,G=0,j=null,ct.reset(),mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xe}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Xt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Xt._getUnpackColorSpace()}};var uh="data:image/webp;base64,UklGRtJoAQBXRUJQVlA4WAoAAAAQAAAA5wMArwQAQUxQSMACAAABkFvbtmo3Z4wPDYjVgF4hghcqVGi2Q4ZOmEpQZGZ8oZnZLuBHfzj6TPkJZkRMQExcnLz15l+7m8Lb/97cOlnEjA9966bzbwdnsf65m9I/ltM0z3XT+rnaRHPPu4n97twExc9uav9ZjGk86yb3G41R57vp/fyIspvgy4iovc9wbyJiTzfF70RUOa6KlU6O66we6Sb5I9ez3PlbWW73VZZ71cpyrS7/8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//83/q/5/lWr+y3Kcqyz3azXLXz2a5o2udHNdZjirHVRF7ctxORO1NhnsbEbGd4cqhuJTfzsfIxrPs9qIxKhY+57Yv8zF+7m5muz8Xk9bO5bVLtZiy/JjT3q7HDA9+y2ffDsWMi5O33vxr57D2vze3ThYxMVZQOCDsZQEAsFMEnQEq6AOwBD4xFopDoiEhEki1PCADBLK3fyk+f7b/717ZTb8QL4K/uOp3gA/i38w/yn8i7QDzA9wR9z/Hef1/oeh/86/3fmWf0v/XcIB6DcT/1r1XiI9kAA/w/AT9AD+HbAjtEHHl/I/QN/CP4V/wv7z2jXkAem9aPbH8x/kP2o/efzB438D/dv7f/iv8r/ef/T/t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";var dh="data:image/webp;base64,UklGRuBXAQBXRUJQVlA4WAoAAAAQAAAA5wMArwQAQUxQSMoCAAABkNtq27I3j/TDAmYv4G8Q2/nKlC7DScmwCdMIrsKMXxlmTgb4q1+pfqb+kXwiYgJi4uLkrTf/2t0U3v735tbJImZ86Fs3nX87OIv1z92U/rGcpnmum9bP1Saae95N7HfnJih+dlP7z2JM41k3ud9ojDrfTe/nR5TdBF9GRO19hnsTEXu6KX4rospxVax0clxn9Ug3yR+5nuXO38py26+y3KtWlmt1+Z//+Z//+Z//+Z//+Z//+Z//+Z//+Z//+Z//+Z//+Z//+Z//+Z//+Z//+Z//+Z//+Z//+Z//+Z//+Z//+Z//+Z//+Z//+Z//+Z//+Z//+Z//+Z//+Z//+Z//+Z//+Z//+Z//Pfoo//Ef//Ef/+1sJ7LcUf7jP/7jP/7jP/7jP/7jP/7jPxLrHuU//uM/geJ//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//t9R8P8s1/qV5T5VWe7Rdpa7fjbLHV3r5LjOclQ5rorYk+O2ImpvMtzbiIjdGa4cikv57XyMbDzLbi8ao2Lhc277Mh/j5+5mtvtzMWntXF67VIspy4857e16zPDgt3z27VDMuDh5682/dg5r/3tz62QREwNWUDgg8FQBAHBnBJ0BKugDsAQ+MRaKQ6IhIRJ4pUggAwSyt38in9A813Af6j8o+7y/jPxm9cfk/9p/IDnZ5S9AL8Y/iv9U/GvYvwAfx7+H/3b+q99T+5fwD00ZIn3Af0DbAflX/L+eD/Wf6P/VewT82/wX+4/y3uS/kn9T/zH+B/z//I+Gb2jvQA9BuFv7p/UvT+uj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";var ui=(i,t=0,e=1)=>Math.min(e,Math.max(t,i));var jm=(i,t,e)=>i+(t-i)*e;function fh(i,t,e){{let C=new ii,Z=(pt,V,st,ft,gt,at)=>{let wt=new ue(new Pn(pt,V,.1),new Vn({color:new Ot(at,at,at)}));wt.position.set(st,ft,gt),wt.lookAt(0,0,0),C.add(wt)};C.add(new ue(new Pn(40,40,40),new Vn({color:"#b9aeb0",side:Me}))),Z(5,18,-11,4,8,9),Z(3,16,13,3,6,7),Z(14,10,0,16,2,5),Z(4,14,10,4,-12,6);let tt=new Vi(i);t.environment=tt.fromScene(C,.015).texture,tt.dispose()}let n=new _s("#fff6e8",.75);n.position.set(-8,16,14),t.add(n);let s=2.5,r=12.9,a=1.1,o=1.76,l=r+a,c=11.7,h=(C,Z)=>new Nt(C,Z),p=(C,Z,tt,pt,V,st=8)=>Array.from({length:st+1},(ft,gt)=>{let at=(pt+(V-pt)*gt/st)*Math.PI/180;return h(C+tt*Math.cos(at),Z+tt*Math.sin(at))}),u=(C,Z,tt=14)=>Array.from({length:tt},(pt,V)=>{let st=(V+1)/tt;return h(jm(C,Z,st*st*(3-2*st)),r+a*st)}),g=new si([h(.001,.18),h(1.3,.14),h(1.8,0),...p(s-.5,.5,.5,-90,0),h(s,r),...u(s,o),h(o+.18,l+.05),h(o+.18,l+.15),h(o,l+.2),h(o,l+1.7)],96),_=new si([h(.001,.2),h(1.7,.16),...p(s-.56,.58,.46,-90,0),...Array.from({length:13},(C,Z)=>h(s-.1,1+Z*(r-1)/12)),...u(s-.1,o-.1),h(o-.1,l+1.2),h(.001,l+1.2)],72),b=(()=>{let C=o+.24,Z=l+1.7,tt=new si([h(C,l+.28),h(C,l+.52),h(C-.05,l+.55),h(C-.05,l+.6),h(C,l+.64),h(C,l+.68),h(C,Z-.1),...p(C-.14,Z+.05,.14,0,90,5),h(C-.5,Z+.19),h(C-.55,Z+.16),h(.001,Z+.16)],288),pt=tt.attributes.position;for(let V=0;V<pt.count;V++)if(pt.getY(V)>l+.66&&pt.getY(V)<Z+.08){let st=1-.045*(.5+.5*Math.cos(Math.atan2(pt.getZ(V),pt.getX(V))*72));pt.setX(V,pt.getX(V)*st),pt.setZ(V,pt.getZ(V)*st)}return tt.computeVertexNormals(),tt})(),m=(()=>{let C=s+.015,Z=48,tt=[],pt=[],V=[],st=[];for(let gt=0;gt<=Z;gt++)for(let at of[0,1]){let wt=(gt/Z-.5)*5/C;tt.push(C*Math.sin(wt),2.2+at*6,C*Math.cos(wt)),pt.push(Math.sin(wt),0,Math.cos(wt)),V.push(gt/Z,at)}for(let gt=0;gt<Z;gt++)st.push(2*gt,2*gt+2,2*gt+3,2*gt,2*gt+3,2*gt+1);let ft=new qe;return ft.setIndex(st),ft.setAttribute("position",new he(tt,3)),ft.setAttribute("normal",new he(pt,3)),ft.setAttribute("uv",new he(V,2)),ft})(),f=new Ye({transparent:!0,depthWrite:!1,toneMapped:!1,vertexShader:"varying vec3 n,v;void main(){vec4 q=modelViewMatrix*vec4(position,1.);v=-q.xyz;n=normalMatrix*normal;gl_Position=projectionMatrix*q;}",fragmentShader:"varying vec3 n,v;void main(){float f=1.-abs(dot(normalize(n),normalize(v)));gl_FragColor=vec4(vec3(.30,.22,.22),pow(f,3.)*.42);}"}),S=new In({color:"#000",roughness:.06,metalness:0,transparent:!0,blending:ys,depthWrite:!1,envMapIntensity:1.15}),R=new In({color:"#1b1716",roughness:.42,envMapIntensity:.8}),T=new ps,w=C=>{let Z=T.load(C,e);return Z.colorSpace=Ce,Z.anisotropy=i.capabilities.getMaxAnisotropy(),new In({map:Z,transparent:!0,roughness:.5,envMapIntensity:.55})},y={alus:w(uh),utuh:w(dh)},d={utuh:["#98a562","#b0bc7e"],alus:["#aab27e","#bcc394"]};function M(C){let Z={titik:{value:new z},arah:{value:new z(0,1,0)},santan:{value:2.12},aduk:{value:0},putar:{value:0},gelap:{value:new Ot(d[C][0])},terang:{value:new Ot(d[C][1])},serat:{value:C==="utuh"?1:0}},tt=new In({roughness:.42,side:Ze,envMapIntensity:.5});return tt.onBeforeCompile=pt=>{Object.assign(pt.uniforms,Z),pt.vertexShader=pt.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vO,vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vO=position;vW=(modelMatrix*vec4(position,1.)).xyz;`),pt.fragmentShader=pt.fragmentShader.replace("#include <common>",`#include <common>
        varying vec3 vO,vW;uniform vec3 titik,arah,gelap,terang;uniform float santan,aduk,putar,serat;
        float h3(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
        float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);
          return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
        float fb(vec3 p){return n3(p)*.55+n3(p*2.1+4.)*.3+n3(p*4.3+9.)*.15;}`).replace("#include <color_fragment>",`
        float dalam=dot(titik-vW,arah);if(dalam<0.)discard;
        vec3 krem=vec3(.95,.90,.79);vec3 isi=mix(gelap,terang,smoothstep(0.,10.,vO.y));
        /* Bulir kacang Utuh: mengendap di dasar, menyebar kalau dikocok */
        vec2 kb=vec2(atan(vO.z,vO.x)*2.5/.78,vO.y/.56);float brs=floor(kb.y);kb.x+=.5*mod(brs,2.);vec2 kl=vec2(floor(kb.x),brs);
        float ac=h3(vec3(kl,3.)),ac2=h3(vec3(kl,11.));vec2 qb=fract(kb)-.5-vec2(ac-.5,ac2-.5)*.22;float pt=(ac2-.5)*2.4;qb=mat2(cos(pt),-sin(pt),sin(pt),cos(pt))*(qb*vec2(1.3,1.));
        float ada=step(ac,serat*mix(1.15*smoothstep(5.2,.6,vO.y),.42,aduk)),jb=length(qb*vec2(1.,1.35));
        vec3 wb=mix(vec3(.17,.27,.04),vec3(.36,.48,.12),smoothstep(-.35,.35,qb.y));wb=mix(wb,vec3(.80,.80,.58),smoothstep(.10,.06,length(qb*vec2(.8,2.2))));
        isi=mix(isi,isi*.72,ada*smoothstep(.56,.40,jb));isi=mix(isi,wb,ada*smoothstep(.44,.38,jb));
        float leleh=(fb(vec3(vO.x,vO.y*.3,vO.z)*1.1)-.5)*3.4+(n3(vec3(vO.x*3.4,vO.y*.9,vO.z*3.4))-.5)*1.1;
        float d=santan-dalam+leleh*min(1.,santan);
        float lapis=(smoothstep(-1.,.1,d)*.4+smoothstep(-.25,.35,d)*.6)*step(.02,santan);
        vec3 q=vO*vec3(.8,.5,.8);q.x+=sin(vO.y*.9+putar)*1.3;q.z+=cos(vO.y*.7+putar*.8)*1.3;q.y-=putar*.35;
        float pusar=smoothstep(.42,.62,fb(q+fb(q*1.4)*1.6));
        float acak=sin(3.14159*clamp(aduk,0.,1.));
        float f=mix(lapis,.24,smoothstep(.0,1.,aduk));f=mix(f,pusar*.85,acak*.75);
        vec3 atas=mix(krem,mix(terang,krem,.24),aduk);atas=mix(terang,atas,smoothstep(.0,.6,santan));
        diffuseColor.rgb=gl_FrontFacing?mix(isi,krem,f):atas;`).replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
        if(!gl_FrontFacing)normal=normalize((viewMatrix*vec4(arah,0.)).xyz);`)},{m:tt,u:Z}}let N=(()=>{let C=document.createElement("canvas");C.width=C.height=128;let Z=C.getContext("2d"),tt=Z.createRadialGradient(64,64,4,64,64,64);return tt.addColorStop(0,"rgba(40,10,14,.62)"),tt.addColorStop(.35,"rgba(40,10,14,.34)"),tt.addColorStop(1,"rgba(40,10,14,0)"),Z.fillStyle=tt,Z.fillRect(0,0,128,128),new cs(C)})(),P=new ri(1,1).rotateX(-Math.PI/2);function U(C,Z){let tt=new fn,pt=new fn,{m:V,u:st}=M(C),ft=new ue(_,V),gt=new ue(g,f),at=new ue(g,S),wt=new ue(b,R),ae=new ue(m,y[C]);ft.renderOrder=1,ae.renderOrder=2,gt.renderOrder=3,at.renderOrder=4,pt.add(ft,gt,at,wt,ae);for(let Qt of pt.children)Qt.position.y=-8;let Rt=new ue(P,new Vn({map:N,transparent:!0,depthWrite:!1,toneMapped:!1}));Rt.renderOrder=-1,tt.add(pt),t.add(tt,Rt);let Yt={v:C,g:tt,badan:pt,tutup:wt,bayang:Rt,u:st,pemeran:Z,isi:1,aduk:0,buka:0,putar:0,laju:0,miring:0,lm:0,lompat:0,ll:0,sx:0,sz:0,lsx:0,lsz:0,px:0,py:0,jatuh:Z?0:40,lj:0,ada:Z};return gt.userData.o=Yt,Yt}let W=new ds(.34,18,12);W.scale(1.28,1,1);let D=new In({roughness:.3,envMapIntensity:.6});D.onBeforeCompile=C=>{C.vertexShader=C.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vO;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vO=position;`),C.fragmentShader=C.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vO;`).replace("#include <color_fragment>",`#include <color_fragment>
      float mt=length(vec2(vO.x*.55,vO.z));if(vO.y>0.)diffuseColor.rgb=mix(vec3(.93,.92,.78),diffuseColor.rgb,smoothstep(.055,.085,mt));`)};let k=7,X=()=>(k=k*16807%2147483647)/2147483647;function Q(C){let Z=new os(W,D,C);Z.frustumCulled=!1,t.add(Z);for(let tt=0;tt<C;tt++)Z.setColorAt(tt,new Ot().setHSL(.255+X()*.035,.66+X()*.14,.19+X()*.09));return Z}let G=new z,j=new z;function q(C,Z,tt,pt){C.tahan||(C.putar+=C.laju*Z,C.laju*=Math.exp(-2.2*Z),Math.abs(C.laju)<1.2&&(C.putar+=(Math.round(C.putar/6.2832)*6.2832-C.putar)*Math.min(1,Z*2.2))),C.lm+=(-C.miring*90-C.lm*7)*Z,C.miring=ui(C.miring+C.lm*Z,-.4,.4),(C.ll||C.lompat>0)&&(C.ll-=90*Z,C.lompat+=C.ll*Z,C.lompat<=0&&(C.lompat=0,C.lsx+=3,C.ll=C.ll<-10?-C.ll*.3:0));let V=pt.kocok||0;C.g.position.set(pt.x+Math.sin(tt*31)*.8*V,8+C.lompat+Math.abs(Math.sin(tt*24))*1.6*V,0),C.badan.rotation.set(0,pt.hadap-Math.atan((pt.x-pt.kx)/pt.jauh)+C.putar,C.miring+(pt.miring||0)+Math.sin(tt*27)*.2*V),C.lsx+=(-C.sx*130-C.lsx*3.2-C.lm*9+Math.sin(tt*29)*90*V)*Z,C.sx=ui(C.sx+C.lsx*Z,-.5,.5),C.lsz+=(-C.sz*110-C.lsz*3+Math.cos(tt*23)*80*V+C.laju*1.5)*Z,C.sz=ui(C.sz+C.lsz*Z,-.35,.35);let st=pt.isi??1,ft=pt.buka||0;C.tutup.position.set(ft*4.2,-8+ft*4.6,0),C.tutup.rotation.set(0,ft*9,-ft*.7),G.set(-C.sx,1,-C.sz).normalize(),C.badan.updateWorldMatrix(!0,!0),C.u.titik.value.copy(j.set(0,.12+st*(c-.12)-8,0)).applyMatrix4(C.badan.matrixWorld),st<.02&&(C.u.titik.value.y-=30),C.u.arah.value.copy(G),C.u.santan.value=2.12*(pt.santan??1),C.u.aduk.value=C.aduk,C.u.putar.value=C.aduk*9,C.bayang.position.set(pt.x+.4,-.05,.2);let gt=11*(1+C.lompat*.06);C.bayang.scale.set(gt,1,gt*.8),C.bayang.material.opacity=ui(.85-C.lompat*.06)}return{botol:U,kacang:Q,acak:X,langkah:q,gk:W,mk:D,sinar:n}}var mh=(i,t=document)=>[...t.querySelectorAll(i)],Ns=matchMedia("(prefers-reduced-motion: reduce)"),ph=new URLSearchParams(location.search).has("uji");function tg(i){let t=document.createElement("canvas"),e=new Da({canvas:t,antialias:!0});e.toneMapping=Ms,e.toneMappingExposure=1.05;let n=new ii,s=new Pe(28,1,1,300);n.background=new Ot(i.dataset.latar);let r=!0,a=()=>{r=!0},{botol:o,kacang:l,acak:c,langkah:h}=fh(e,n,a);function p(){let g=i.clientWidth,_=i.clientHeight;return!g||!_?1:(e.setPixelRatio(Math.min(devicePixelRatio,2)),e.setSize(g,_,!1),s.aspect=g/_,a(),g/_)}function u(g){let _=!1,b=0,m=0,f=0,S=T=>{m=_&&!document.hidden?requestAnimationFrame(S):0;let w=ui((T-b)/1e3,.001,.033);b=T,Ns.matches||(f+=w),(g(w,f)||r||!Ns.matches)&&(r=!1,e.render(n,s))},R=()=>{!m&&_&&!document.hidden&&!ph&&(m=requestAnimationFrame(S))};new IntersectionObserver(([T])=>{_=T.isIntersecting,R()},{rootMargin:"80px"}).observe(i),document.addEventListener("visibilitychange",R),g(.016,0),e.render(n,s),i.append(t),i.classList.add("hidup"),ph&&(window.__g||=[]).push(T=>{for(let w=0;w<T;w++)g(.016,f+=.016);e.render(n,s)})}return{el:i,kanvas:t,r:e,adegan:n,kamera:s,botol:o,kacang:l,acak:c,langkah:h,ukuran:p,jalankan:u,minta:a}}function eg(i){let t=tg(i),e=i.dataset.botol.split(" ").map(y=>t.botol(y,!0)),n=e.length,s=6.8,r=t.kacang(n*26),a=new Le,o=n*s+7;for(let y=0;y<n*26;y++){let d,M;do d=(t.acak()-.5)*o*1.15,M=-7+t.acak()*15;while(e.some((N,P)=>Math.hypot(d-(P-(n-1)/2)*s,M)<3.4));a.position.set(d,.3,M),a.rotation.set((t.acak()-.5)*1.4,t.acak()*6.3,0),a.scale.setScalar(.85+t.acak()*.3),a.updateMatrix(),r.setMatrixAt(y,a.matrix)}let l=60,c=()=>{let y=t.ukuran();l=Math.max(21.5,(o-1)/y)/2/Math.tan(14*Math.PI/180),t.kamera.position.set(0,7.6+l*.13,l),t.kamera.lookAt(0,7.7,0),t.kamera.updateProjectionMatrix()};c(),new ResizeObserver(c).observe(i);let h=new xs,p=new Nt,u=null,g=0,_=0,b=0,m=0,f=0,S=y=>{let d=t.kanvas.getBoundingClientRect();return p.set((y.clientX-d.left)/d.width*2-1,1-(y.clientY-d.top)/d.height*2),h.setFromCamera(p,t.kamera),h.intersectObjects(e.map(M=>M.badan.children[1]))[0]?.object.userData.o};t.kanvas.addEventListener("pointerdown",y=>{u=S(y),g=0,_=y.clientX,b=y.clientY,u&&(u.tahan=!0,t.kanvas.setPointerCapture(y.pointerId),t.kanvas.classList.add("pegang"))}),addEventListener("pointermove",y=>{let d=i.getBoundingClientRect();if(y.pointerType==="mouse"&&(m=ui((y.clientX-d.left-d.width/2)/innerWidth,-1,1)),!u)return;let M=y.clientX-_;g+=Math.abs(M)+Math.abs(y.clientY-b),_=y.clientX,b=y.clientY,u.putar+=M*.011,u.laju=M*.5,u.lm-=M*.02,t.minta()},{passive:!0});let R=y=>{u&&(u.tahan=!1,g<7&&y.type==="pointerup"&&!Ns.matches&&(u.ll=20,u.laju+=8),u=null,t.kanvas.classList.remove("pegang"))};addEventListener("pointerup",R),addEventListener("pointercancel",R);let T=0,w=mh("[data-kocok]");n===1&&w.length&&(w[0].parentElement.hidden=!1,w.forEach(y=>y.addEventListener("click",()=>{T=+y.dataset.kocok,w.forEach(d=>d.setAttribute("aria-pressed",d===y)),Ns.matches&&(e[0].aduk=T),t.minta()}))),t.jalankan((y,d)=>(f+=((Ns.matches?0:m)-f)*Math.min(1,y*4),e.forEach((M,N)=>{let P=0;M.aduk<T?(M.aduk=Math.min(T,M.aduk+y/1.5),P=Math.sin(M.aduk*3.1416)):M.aduk>T&&(M.aduk=Math.max(T,M.aduk-y*1.6)),t.langkah(M,y,d,{x:(N-(n-1)/2)*s,kx:0,jauh:l,kocok:P,hadap:(n>1?N?-.12:.12:-.1)+f*.7+Math.sin(d*.6+N*1.7)*.06})}),u||e.some(M=>Math.abs(M.laju)>.01||Math.abs(M.putar%6.2832)>.002||Math.abs(M.sx)+Math.abs(M.sz)>.002)))}try{if(!document.createElement("canvas").getContext("webgl2"))throw new Error("WebGL tidak ada");mh("[data-botol]").forEach(eg)}catch(i){console.warn(i)}})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
