(()=>{var xh=0,Fl=1,vh=2;var mr=1,yh=2,gs=3,pi=0,Ve=1,Re=2,Ui=0,_s=1,gr=2,Ol=3,Bl=4,Mh=5;var Fi=100,Sh=101,bh=102,wh=103,Ah=104,Th=200,Eh=201,Rh=202,Ch=203,zl=204,kl=205,Ih=206,Ph=207,Lh=208,Dh=209,Nh=210,Uh=211,Fh=212,Oh=213,Bh=214,ga=0,_a=1,xa=2,is=3,va=4,ya=5,Ma=6,Sa=7,ja=0,zh=1,kh=2,Vn=0,Vl=1,Gl=2,Hl=3,Wl=4,Xl=5,ql=6,_r=7;var Yl=300,ti=301,mi=302,xr=303,vr=304,ba=1e3,Nn=1001,wa=1002,Ae=1003,Qa=1004;var Zl=1005;var Ke=1006,Vh=1007;var Oi=1008;var en=1009,Jl=1010,Kl=1011,xs=1012,to=1013,Rn=1014,dn=1015,Cn=1016,eo=1017,no=1018,Bi=1020,$l=35902,jl=35899,Ql=1021,tc=1022,In=1023,Un=1026,Gn=1027,io=1028,so=1029,gi=1030,ro=1031;var ao=1033,yr=33776,Mr=33777,Sr=33778,br=33779,oo=35840,lo=35841,co=35842,ho=35843,uo=36196,fo=37492,po=37496,mo=37488,go=37489,wr=37490,_o=37491,xo=37808,vo=37809,yo=37810,Mo=37811,So=37812,bo=37813,wo=37814,Ao=37815,To=37816,Eo=37817,Ro=37818,Co=37819,Io=37820,Po=37821,Lo=36492,Do=36494,No=36495,Uo=36283,Fo=36284,Ar=36285,Oo=36286;var zs=2300,Aa=2301,fa=2302,wl=2303,Al=2400,Tl=2401,El=2402;var Gh=3200;var Tr=0,Hh=1,ei="",ze="srgb",ks="srgb-linear",Vs="linear",ce="srgb";var pa=7680;var Wh=519,Xh=512,qh=513,Yh=514,ec=515,Zh=516,Jh=517,nc=518,ic=519,Kh=35044;var sc="300 es",pn=2e3,ss=2001;function ju(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Qu={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Qu.Float16Array=Float16Array);function td(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function rs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function $h(){let i=rs("canvas");return i.style.display="block",i}var Uc={},as=null;function rc(...i){let t="THREE."+i.shift();as?as("log",t,...i):console.log(t,...i)}function jh(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Wt(...i){i=jh(i);let t="THREE."+i.shift();if(as)as("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Vt(...i){i=jh(i);let t="THREE."+i.shift();if(as)as("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function mn(...i){let t=i.join(" ");t in Uc||(Uc[t]=!0,Wt(...i))}function Qh(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var tu={[ga]:ga,[xa]:Ma,[va]:va,[is]:ya,[_a]:_a,[Ma]:xa,[Sa]:Sa,[ya]:is},Fn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},We=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var $o=Math.PI/180,Ta=180/Math.PI;function vs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(We[i&255]+We[i>>8&255]+We[i>>16&255]+We[i>>24&255]+"-"+We[t&255]+We[t>>8&255]+"-"+We[t>>16&15|64]+We[t>>24&255]+"-"+We[e&63|128]+We[e>>8&255]+"-"+We[e>>16&255]+We[e>>24&255]+We[n&255]+We[n>>8&255]+We[n>>16&255]+We[n>>24&255]).toLowerCase()}function jt(i,t,e){return Math.max(t,Math.min(e,i))}function ed(i,t){return(i%t+t)%t}function jo(i,t,e){return(1-e)*i+e*t}function Bo(i){return Math.pow(2,Math.floor(Math.log2(i)))}function ac(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function nd(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=ac(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function id(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=ac(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var pt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},On=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[a+0],f=r[a+1],_=r[a+2],S=r[a+3];if(d!==S||l!==u||c!==f||h!==_){let g=l*u+c*f+h*_+d*S;g<0&&(u=-u,f=-f,_=-_,S=-S,g=-g);let p=1-o;if(g<.9995){let y=Math.acos(g),E=Math.sin(y);p=Math.sin(p*y)/E,o=Math.sin(o*y)/E,l=l*p+u*o,c=c*p+f*o,h=h*p+_*o,d=d*p+S*o}else{l=l*p+u*o,c=c*p+f*o,h=h*p+_*o,d=d*p+S*o;let y=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=y,c*=y,h*=y,d*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[a],u=r[a+1],f=r[a+2],_=r[a+3];return t[e]=o*_+h*d+l*f-c*u,t[e+1]=l*_+h*u+c*d-o*f,t[e+2]=c*_+h*f+o*u-l*d,t[e+3]=h*_-o*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),d=o(r/2),u=l(n/2),f=l(s/2),_=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*_,this._y=c*f*d-u*h*_,this._z=c*h*_+u*f*d,this._w=c*h*d-u*f*_;break;case"YXZ":this._x=u*h*d+c*f*_,this._y=c*f*d-u*h*_,this._z=c*h*_-u*f*d,this._w=c*h*d+u*f*_;break;case"ZXY":this._x=u*h*d-c*f*_,this._y=c*f*d+u*h*_,this._z=c*h*_+u*f*d,this._w=c*h*d-u*f*_;break;case"ZYX":this._x=u*h*d-c*f*_,this._y=c*f*d+u*h*_,this._z=c*h*_-u*f*d,this._w=c*h*d+u*f*_;break;case"YZX":this._x=u*h*d+c*f*_,this._y=c*f*d+u*h*_,this._z=c*h*_-u*f*d,this._w=c*h*d-u*f*_;break;case"XZY":this._x=u*h*d-c*f*_,this._y=c*f*d-u*h*_,this._z=c*h*_+u*f*d,this._w=c*h*d+u*f*_;break;default:Wt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(jt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Fc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Fc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this.z=jt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this.z=jt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Qo.copy(this).projectOnVector(t),this.sub(Qo)}reflect(t){return this.sub(Qo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Qo=new B,Fc=new On,Yt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],_=n[8],S=s[0],g=s[3],p=s[6],y=s[1],E=s[4],A=s[7],R=s[2],w=s[5],m=s[8];return r[0]=a*S+o*y+l*R,r[3]=a*g+o*E+l*w,r[6]=a*p+o*A+l*m,r[1]=c*S+h*y+d*R,r[4]=c*g+h*E+d*w,r[7]=c*p+h*A+d*m,r[2]=u*S+f*y+_*R,r[5]=u*g+f*E+_*w,r[8]=u*p+f*A+_*m,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,_=e*d+n*u+s*f;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/_;return t[0]=d*S,t[1]=(s*c-h*n)*S,t[2]=(o*n-s*a)*S,t[3]=u*S,t[4]=(h*e-s*l)*S,t[5]=(s*r-o*e)*S,t[6]=f*S,t[7]=(n*l-c*e)*S,t[8]=(a*e-n*r)*S,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return mn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(tl.makeScale(t,e)),this}rotate(t){return mn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(tl.makeRotation(-t)),this}translate(t,e){return mn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(tl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},tl=new Yt,Oc=new Yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Bc=new Yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function sd(){let i={enabled:!0,workingColorSpace:ks,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ce&&(s.r=$n(s.r),s.g=$n(s.g),s.b=$n(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ce&&(s.r=ns(s.r),s.g=ns(s.g),s.b=ns(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ei?Vs:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ks]:{primaries:t,whitePoint:n,transfer:Vs,toXYZ:Oc,fromXYZ:Bc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ze},outputColorSpaceConfig:{drawingBufferColorSpace:ze}},[ze]:{primaries:t,whitePoint:n,transfer:ce,toXYZ:Oc,fromXYZ:Bc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ze}}}),i}var ie=sd();function $n(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ns(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Vi,Ea=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Vi===void 0&&(Vi=rs("canvas")),Vi.width=t.width,Vi.height=t.height;let s=Vi.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Vi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=rs("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=$n(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor($n(e[n]/255)*255):e[n]=$n(e[n]);return{data:e,width:t.width,height:t.height}}else return Wt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},rd=0,os=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:rd++}),this.uuid=vs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(el(s[a].image)):r.push(el(s[a]))}else r=el(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function el(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ea.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Wt("Texture: Unable to serialize Texture."),{})}var ad=0,nl=new B,qe=class i extends Fn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Nn,s=Nn,r=Ke,a=Oi,o=In,l=en,c=i.DEFAULT_ANISOTROPY,h=ei){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ad++}),this.uuid=vs(),this.name="",this.source=new os(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new pt(0,0),this.repeat=new pt(1,1),this.center=new pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Yt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(nl).x}get height(){return this.source.getSize(nl).y}get depth(){return this.source.getSize(nl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Wt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Wt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Yl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ba:t.x=t.x-Math.floor(t.x);break;case Nn:t.x=t.x<0?0:1;break;case wa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ba:t.y=t.y-Math.floor(t.y);break;case Nn:t.y=t.y<0?0:1;break;case wa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};qe.DEFAULT_IMAGE=null;qe.DEFAULT_MAPPING=Yl;qe.DEFAULT_ANISOTROPY=1;var ge=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=jt(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],_=l[9],S=l[2],g=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-S)<.01&&Math.abs(_-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+S)<.1&&Math.abs(_+g)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(c+1)/2,A=(f+1)/2,R=(p+1)/2,w=(h+u)/4,m=(d+S)/4,b=(_+g)/4;return E>A&&E>R?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=w/n,r=m/n):A>R?A<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(A),n=w/s,r=b/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=m/r,s=b/r),this.set(n,s,r,e),this}let y=Math.sqrt((g-_)*(g-_)+(d-S)*(d-S)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(g-_)/y,this.y=(d-S)/y,this.z=(u-h)/y,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this.z=jt(this.z,t.z,e.z),this.w=jt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this.z=jt(this.z,t,e),this.w=jt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ra=class extends Fn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ke,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ge(0,0,t,e),this.scissorTest=!1,this.viewport=new ge(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new qe({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ke,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new os(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ln=class extends Ra{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Gs=class extends qe{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ae,this.minFilter=Ae,this.wrapR=Nn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ca=class extends qe{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ae,this.minFilter=Ae,this.wrapR=Nn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ue=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,c,h,d,u,f,_,S,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,d,u,f,_,S,g)}set(t,e,n,s,r,a,o,l,c,h,d,u,f,_,S,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=_,p[11]=S,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Gi.setFromMatrixColumn(t,0).length(),r=1/Gi.setFromMatrixColumn(t,1).length(),a=1/Gi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=a*h,f=a*d,_=o*h,S=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+_*c,e[5]=u-S*c,e[9]=-o*l,e[2]=S-u*c,e[6]=_+f*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,f=l*d,_=c*h,S=c*d;e[0]=u+S*o,e[4]=_*o-f,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=f*o-_,e[6]=S+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,f=l*d,_=c*h,S=c*d;e[0]=u-S*o,e[4]=-a*d,e[8]=_+f*o,e[1]=f+_*o,e[5]=a*h,e[9]=S-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,f=a*d,_=o*h,S=o*d;e[0]=l*h,e[4]=_*c-f,e[8]=u*c+S,e[1]=l*d,e[5]=S*c+u,e[9]=f*c-_,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,f=a*c,_=o*l,S=o*c;e[0]=l*h,e[4]=S-u*d,e[8]=_*d+f,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*d+_,e[10]=u-S*d}else if(t.order==="XZY"){let u=a*l,f=a*c,_=o*l,S=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+S,e[5]=a*h,e[9]=f*d-_,e[2]=_*d-f,e[6]=o*h,e[10]=S*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(od,t,ld)}lookAt(t,e,n){let s=this.elements;return an.subVectors(t,e),an.lengthSq()===0&&(an.z=1),an.normalize(),si.crossVectors(n,an),si.lengthSq()===0&&(Math.abs(n.z)===1?an.x+=1e-4:an.z+=1e-4,an.normalize(),si.crossVectors(n,an)),si.normalize(),zr.crossVectors(an,si),s[0]=si.x,s[4]=zr.x,s[8]=an.x,s[1]=si.y,s[5]=zr.y,s[9]=an.y,s[2]=si.z,s[6]=zr.z,s[10]=an.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],_=n[2],S=n[6],g=n[10],p=n[14],y=n[3],E=n[7],A=n[11],R=n[15],w=s[0],m=s[4],b=s[8],O=s[12],C=s[1],N=s[5],G=s[9],D=s[13],V=s[2],H=s[6],nt=s[10],Y=s[14],st=s[3],j=s[7],I=s[11],tt=s[15];return r[0]=a*w+o*C+l*V+c*st,r[4]=a*m+o*N+l*H+c*j,r[8]=a*b+o*G+l*nt+c*I,r[12]=a*O+o*D+l*Y+c*tt,r[1]=h*w+d*C+u*V+f*st,r[5]=h*m+d*N+u*H+f*j,r[9]=h*b+d*G+u*nt+f*I,r[13]=h*O+d*D+u*Y+f*tt,r[2]=_*w+S*C+g*V+p*st,r[6]=_*m+S*N+g*H+p*j,r[10]=_*b+S*G+g*nt+p*I,r[14]=_*O+S*D+g*Y+p*tt,r[3]=y*w+E*C+A*V+R*st,r[7]=y*m+E*N+A*H+R*j,r[11]=y*b+E*G+A*nt+R*I,r[15]=y*O+E*D+A*Y+R*tt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],_=t[3],S=t[7],g=t[11],p=t[15],y=l*f-c*u,E=o*f-c*d,A=o*u-l*d,R=a*f-c*h,w=a*u-l*h,m=a*d-o*h;return e*(S*y-g*E+p*A)-n*(_*y-g*R+p*w)+s*(_*E-S*R+p*m)-r*(_*A-S*w+g*m)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],_=t[12],S=t[13],g=t[14],p=t[15],y=e*o-n*a,E=e*l-s*a,A=e*c-r*a,R=n*l-s*o,w=n*c-r*o,m=s*c-r*l,b=h*S-d*_,O=h*g-u*_,C=h*p-f*_,N=d*g-u*S,G=d*p-f*S,D=u*p-f*g,V=y*D-E*G+A*N+R*C-w*O+m*b;if(V===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/V;return t[0]=(o*D-l*G+c*N)*H,t[1]=(s*G-n*D-r*N)*H,t[2]=(S*m-g*w+p*R)*H,t[3]=(u*w-d*m-f*R)*H,t[4]=(l*C-a*D-c*O)*H,t[5]=(e*D-s*C+r*O)*H,t[6]=(g*A-_*m-p*E)*H,t[7]=(h*m-u*A+f*E)*H,t[8]=(a*G-o*C+c*b)*H,t[9]=(n*C-e*G-r*b)*H,t[10]=(_*w-S*A+p*y)*H,t[11]=(d*A-h*w-f*y)*H,t[12]=(o*O-a*N-l*b)*H,t[13]=(e*N-n*O+s*b)*H,t[14]=(S*E-_*R-g*y)*H,t[15]=(h*R-d*E+u*y)*H,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,_=r*d,S=a*h,g=a*d,p=o*d,y=l*c,E=l*h,A=l*d,R=n.x,w=n.y,m=n.z;return s[0]=(1-(S+p))*R,s[1]=(f+A)*R,s[2]=(_-E)*R,s[3]=0,s[4]=(f-A)*w,s[5]=(1-(u+p))*w,s[6]=(g+y)*w,s[7]=0,s[8]=(_+E)*m,s[9]=(g-y)*m,s[10]=(1-(u+S))*m,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Gi.set(s[0],s[1],s[2]).length(),o=Gi.set(s[4],s[5],s[6]).length(),l=Gi.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Mn.copy(this);let c=1/a,h=1/o,d=1/l;return Mn.elements[0]*=c,Mn.elements[1]*=c,Mn.elements[2]*=c,Mn.elements[4]*=h,Mn.elements[5]*=h,Mn.elements[6]*=h,Mn.elements[8]*=d,Mn.elements[9]*=d,Mn.elements[10]*=d,e.setFromRotationMatrix(Mn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=pn,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),_,S;if(l)_=r/(a-r),S=a*r/(a-r);else if(o===pn)_=-(a+r)/(a-r),S=-2*a*r/(a-r);else if(o===ss)_=-a/(a-r),S=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=S,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=pn,l=!1){let c=this.elements,h=2/(e-t),d=2/(n-s),u=-(e+t)/(e-t),f=-(n+s)/(n-s),_,S;if(l)_=1/(a-r),S=a/(a-r);else if(o===pn)_=-2/(a-r),S=-(a+r)/(a-r);else if(o===ss)_=-1/(a-r),S=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=_,c[14]=S,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Gi=new B,Mn=new ue,od=new B(0,0,0),ld=new B(1,1,1),si=new B,zr=new B,an=new B,zc=new ue,kc=new On,Bn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-jt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(jt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-jt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(jt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Wt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return zc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(zc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return kc.setFromEuler(this),this.setFromQuaternion(kc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Bn.DEFAULT_ORDER="XYZ";var ls=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},cd=0,Vc=new B,Hi=new On,qn=new ue,kr=new B,Is=new B,hd=new B,ud=new On,Gc=new B(1,0,0),Hc=new B(0,1,0),Wc=new B(0,0,1),Xc={type:"added"},dd={type:"removed"},Wi={type:"childadded",child:null},il={type:"childremoved",child:null},sl=!0,rl=!0,ke=class i extends Fn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:cd++}),this.uuid=vs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new B,e=new Bn,n=new On,s=new B(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ue},normalMatrix:{value:new Yt}}),this.matrix=new ue,this.matrixWorld=new ue,this.matrixAutoUpdate=sl,this.matrixWorldAutoUpdate=rl,this.matrixWorldNeedsUpdate=!1,this.layers=new ls,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Hi.setFromAxisAngle(t,e),this.quaternion.multiply(Hi),this}rotateOnWorldAxis(t,e){return Hi.setFromAxisAngle(t,e),this.quaternion.premultiply(Hi),this}rotateX(t){return this.rotateOnAxis(Gc,t)}rotateY(t){return this.rotateOnAxis(Hc,t)}rotateZ(t){return this.rotateOnAxis(Wc,t)}translateOnAxis(t,e){return Vc.copy(t).applyQuaternion(this.quaternion),this.position.add(Vc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Gc,t)}translateY(t){return this.translateOnAxis(Hc,t)}translateZ(t){return this.translateOnAxis(Wc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(qn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?kr.copy(t):kr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Is.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qn.lookAt(Is,kr,this.up):qn.lookAt(kr,Is,this.up),this.quaternion.setFromRotationMatrix(qn),s&&(qn.extractRotation(s.matrixWorld),Hi.setFromRotationMatrix(qn),this.quaternion.premultiply(Hi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Vt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Xc),Wi.child=t,this.dispatchEvent(Wi),Wi.child=null):Vt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(dd),il.child=t,this.dispatchEvent(il),il.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),qn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),qn.multiply(t.parent.matrixWorld)),t.applyMatrix4(qn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Xc),Wi.child=t,this.dispatchEvent(Wi),Wi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Is,t,hd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Is,ud,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),f=a(t.animations),_=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return mn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),sl}static set DEFAULT_MATRIX_AUTO_UPDATE(t){mn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),sl=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return mn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),rl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){mn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),rl=t}};ke.DEFAULT_UP=new B(0,1,0);var me=class extends ke{constructor(){super(),this.isGroup=!0,this.type="Group"}},fd={type:"move"},cs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new me,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new me,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new me,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let S of t.hand.values()){let g=e.getJointPose(S,n),p=this._getHandJoint(c,S);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,_=.005;c.inputState.pinching&&u>f+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(fd)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new me;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},eu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Sn={h:0,s:0,l:0},Si={h:0,s:0,l:0};function al(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Gt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ze){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ie.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ie.workingColorSpace){return this.r=t,this.g=e,this.b=n,ie.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ie.workingColorSpace){if(t=ed(t,1),e=jt(e,0,1),n=jt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=al(a,r,t+1/3),this.g=al(a,r,t),this.b=al(a,r,t-1/3)}return ie.colorSpaceToWorking(this,s),this}setStyle(t,e=ze){function n(r){r!==void 0&&parseFloat(r)<1&&Wt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Wt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Wt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ze){let n=eu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Wt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=$n(t.r),this.g=$n(t.g),this.b=$n(t.b),this}copyLinearToSRGB(t){return this.r=ns(t.r),this.g=ns(t.g),this.b=ns(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ze){return ie.workingToColorSpace(Xe.copy(this),t),Math.round(jt(Xe.r*255,0,255))*65536+Math.round(jt(Xe.g*255,0,255))*256+Math.round(jt(Xe.b*255,0,255))}getHexString(t=ze){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ie.workingColorSpace){ie.workingToColorSpace(Xe.copy(this),e);let n=Xe.r,s=Xe.g,r=Xe.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ie.workingColorSpace){return ie.workingToColorSpace(Xe.copy(this),e),t.r=Xe.r,t.g=Xe.g,t.b=Xe.b,t}getStyle(t=ze){ie.workingToColorSpace(Xe.copy(this),t);let e=Xe.r,n=Xe.g,s=Xe.b;return t!==ze?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Sn),this.setHSL(Sn.h+t,Sn.s+e,Sn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Sn),t.getHSL(Si),Sn.s===0&&(Sn.h=Si.h),Si.s===0&&(Si.h=Sn.h);let n=jo(Sn.h,Si.h,e),s=jo(Sn.s,Si.s,e),r=jo(Sn.l,Si.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Xe=new Gt;Gt.NAMES=eu;var Ri=class extends ke{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Bn,this.environmentIntensity=1,this.environmentRotation=new Bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},bn=new B,Yn=new B,ol=new B,Zn=new B,Xi=new B,qi=new B,qc=new B,ll=new B,cl=new B,hl=new B,ul=new ge,dl=new ge,fl=new ge,Hs=class i{constructor(t=new B,e=new B,n=new B){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),bn.subVectors(t,e),s.cross(bn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){bn.subVectors(s,e),Yn.subVectors(n,e),ol.subVectors(t,e);let a=bn.dot(bn),o=bn.dot(Yn),l=bn.dot(ol),c=Yn.dot(Yn),h=Yn.dot(ol),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-o*h)*u,_=(a*h-o*l)*u;return r.set(1-f-_,_,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Zn)===null?!1:Zn.x>=0&&Zn.y>=0&&Zn.x+Zn.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Zn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Zn.x),l.addScaledVector(a,Zn.y),l.addScaledVector(o,Zn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return ul.setScalar(0),dl.setScalar(0),fl.setScalar(0),ul.fromBufferAttribute(t,e),dl.fromBufferAttribute(t,n),fl.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(ul,r.x),a.addScaledVector(dl,r.y),a.addScaledVector(fl,r.z),a}static isFrontFacing(t,e,n,s){return bn.subVectors(n,e),Yn.subVectors(t,e),bn.cross(Yn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return bn.subVectors(this.c,this.b),Yn.subVectors(this.a,this.b),bn.cross(Yn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Xi.subVectors(s,n),qi.subVectors(r,n),ll.subVectors(t,n);let l=Xi.dot(ll),c=qi.dot(ll);if(l<=0&&c<=0)return e.copy(n);cl.subVectors(t,s);let h=Xi.dot(cl),d=qi.dot(cl);if(h>=0&&d<=h)return e.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Xi,a);hl.subVectors(t,r);let f=Xi.dot(hl),_=qi.dot(hl);if(_>=0&&f<=_)return e.copy(r);let S=f*c-l*_;if(S<=0&&c>=0&&_<=0)return o=c/(c-_),e.copy(n).addScaledVector(qi,o);let g=h*_-f*d;if(g<=0&&d-h>=0&&f-_>=0)return qc.subVectors(r,s),o=(d-h)/(d-h+(f-_)),e.copy(s).addScaledVector(qc,o);let p=1/(g+S+u);return a=S*p,o=u*p,e.copy(n).addScaledVector(Xi,a).addScaledVector(qi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},zn=class{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(wn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(wn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=wn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,wn):wn.fromBufferAttribute(r,a),wn.applyMatrix4(t.matrixWorld),this.expandByPoint(wn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Vr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Vr.copy(n.boundingBox)),Vr.applyMatrix4(t.matrixWorld),this.union(Vr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,wn),wn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Ps),Gr.subVectors(this.max,Ps),Yi.subVectors(t.a,Ps),Zi.subVectors(t.b,Ps),Ji.subVectors(t.c,Ps),!pl(pd,Yi,Zi,Ji,Gr)))return!1;ri.subVectors(Zi,Yi),ai.subVectors(Ji,Zi),bi.subVectors(Yi,Ji);let e=[0,-ri.z,ri.y,0,-ai.z,ai.y,0,-bi.z,bi.y,ri.z,0,-ri.x,ai.z,0,-ai.x,bi.z,0,-bi.x,-ri.y,ri.x,0,-ai.y,ai.x,0,-bi.y,bi.x,0];return pl(e,Yi,Zi,Ji,Gr)?(Hr.crossVectors(ri,ai),e=[Hr.x,Hr.y,Hr.z],pl(e,Yi,Zi,Ji,Gr)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,wn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(wn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Jn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Jn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Jn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Jn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Jn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Jn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Jn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Jn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Jn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Jn=[new B,new B,new B,new B,new B,new B,new B,new B],wn=new B,Vr=new zn,Yi=new B,Zi=new B,Ji=new B,ri=new B,ai=new B,bi=new B,Ps=new B,Gr=new B,Hr=new B,wi=new B,pd=[1,0,0,0,1,0,0,0,1];function pl(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){wi.fromArray(i,r);let o=s.x*Math.abs(wi.x)+s.y*Math.abs(wi.y)+s.z*Math.abs(wi.z),l=t.dot(wi),c=e.dot(wi),h=n.dot(wi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Ce=new B,Wr=new pt,md=0,Tn=class extends Fn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:md++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Kh,this.updateRanges=[],this.gpuType=dn,this.version=0,this._normalizationScale=t!==void 0?ac(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Wr.fromBufferAttribute(this,e),Wr.applyMatrix3(t),this.setXY(e,Wr.x,Wr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix3(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix4(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyNormalMatrix(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.transformDirection(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):nd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):id(t,this.array)}};var Ws=class extends Tn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Xs=class extends Tn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var he=class extends Tn{constructor(t,e,n){super(new Float32Array(t),e,n)}},gd=new zn,Ls=new B,ml=new B,li=class{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):gd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ls.subVectors(t,this.center);let e=Ls.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ls,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ml.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ls.copy(t.center).add(ml)),this.expandByPoint(Ls.copy(t.center).sub(ml))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},_d=0,fn=new ue,gl=new ke,Ki=new B,on=new zn,Ds=new zn,Ln=new B,Xr=new B,qr=new B,$e=class i extends Fn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_d++}),this.uuid=vs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ju(t)?Xs:Ws)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Yt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return fn.makeRotationFromQuaternion(t),this.applyMatrix4(fn),this}rotateX(t){return fn.makeRotationX(t),this.applyMatrix4(fn),this}rotateY(t){return fn.makeRotationY(t),this.applyMatrix4(fn),this}rotateZ(t){return fn.makeRotationZ(t),this.applyMatrix4(fn),this}translate(t,e,n){return fn.makeTranslation(t,e,n),this.applyMatrix4(fn),this}scale(t,e,n){return fn.makeScale(t,e,n),this.applyMatrix4(fn),this}lookAt(t){return gl.lookAt(t),gl.updateMatrix(),this.applyMatrix4(gl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ki).negate(),this.translate(Ki.x,Ki.y,Ki.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new he(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Wt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new zn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Vt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];on.setFromBufferAttribute(r),this.morphTargetsRelative?(Xr.addVectors(this.boundingBox.min,on.min),qr.addVectors(this.boundingBox.max,on.max),this.boundingBox.expandByPoint(Xr),this.boundingBox.expandByPoint(qr)):(this.boundingBox.expandByPoint(on.min),this.boundingBox.expandByPoint(on.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Vt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new li);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Vt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){let n=this.boundingSphere.center;if(on.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Ds.setFromBufferAttribute(o),this.morphTargetsRelative?(Xr.addVectors(on.min,Ds.min),qr.addVectors(on.max,Ds.max),on.expandByPoint(Xr),on.expandByPoint(qr)):(on.expandByPoint(Ds.min),on.expandByPoint(Ds.max))}on.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Ln.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ln));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ln.fromBufferAttribute(o,c),l&&(Ki.fromBufferAttribute(t,c),Ln.add(Ki)),s=Math.max(s,n.distanceToSquared(Ln))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Vt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Vt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Tn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let O=0;O<n.count;O++)o[O]=new B,l[O]=new B;let h=new B,d=new B,u=new B,f=new pt,_=new pt,S=new pt,g=new B,p=new B;function y(O,C,N){c[O]=c[C]=c[N]=1,h.fromBufferAttribute(n,O),d.fromBufferAttribute(n,C),u.fromBufferAttribute(n,N),f.fromBufferAttribute(r,O),_.fromBufferAttribute(r,C),S.fromBufferAttribute(r,N),d.sub(h),u.sub(h),_.sub(f),S.sub(f);let G=1/(_.x*S.y-S.x*_.y);isFinite(G)&&(g.copy(d).multiplyScalar(S.y).addScaledVector(u,-_.y).multiplyScalar(G),p.copy(u).multiplyScalar(_.x).addScaledVector(d,-S.x).multiplyScalar(G),o[O].add(g),o[C].add(g),o[N].add(g),l[O].add(p),l[C].add(p),l[N].add(p))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let O=0,C=E.length;O<C;++O){let N=E[O],G=N.start,D=N.count;for(let V=G,H=Math.min(t.count,G+D);V<H;V+=3)y(t.getX(V+0),t.getX(V+1),t.getX(V+2))}let A=new B,R=new B,w=new B,m=new B;function b(O){w.fromBufferAttribute(s,O),m.copy(w);let C=o[O];A.copy(C),A.sub(w.multiplyScalar(w.dot(C))).normalize(),A.lengthSq()===0&&(Math.abs(m.x)<.9?A.set(1,0,0):A.set(0,1,0),A.crossVectors(m,A).normalize()),R.crossVectors(m,C);let G=R.dot(l[O])<0?-1:1;a.setXYZW(O,A.x,A.y,A.z,G)}for(let O=0,C=n.count;O<C;++O)c[O]&&b(O);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Tn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new B,r=new B,a=new B,o=new B,l=new B,c=new B,h=new B,d=new B;if(t)for(let u=0,f=t.count;u<f;u+=3){let _=t.getX(u+0),S=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,S),a.fromBufferAttribute(e,g),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,S),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(S,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ln.fromBufferAttribute(t,e),Ln.normalize(),t.setXYZ(e,Ln.x,Ln.y,Ln.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),f=0,_=0;for(let S=0,g=l.length;S<g;S++){o.isInterleavedBufferAttribute?f=l[S]*o.data.stride+o.offset:f=l[S]*h;for(let p=0;p<h;p++)u[_++]=c[f++]}return new Tn(u,h,d)}if(this.index===null)return Wt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=t(u,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var _l=new B,xd=new B,vd=new Yt,An=class{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=_l.subVectors(n,e).cross(xd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(_l),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||vd.getNormalMatrix(t),s=this.coplanarPoint(_l).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},yd=0,jn=class extends Fn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:yd++}),this.uuid=vs(),this.name="",this.type="Material",this.blending=_s,this.side=pi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=zl,this.blendDst=kl,this.blendEquation=Fi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Gt(0,0,0),this.blendAlpha=0,this.depthFunc=is,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Wh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=pa,this.stencilZFail=pa,this.stencilZPass=pa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Wt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Wt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Gt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new An().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new pt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new pt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Kn=new B,xl=new B,Yr=new B,Zr=new B,qs=class{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Kn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Kn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Kn.copy(this.origin).addScaledVector(this.direction,e),Kn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){xl.copy(t).add(e).multiplyScalar(.5),Yr.copy(e).sub(t).normalize(),Zr.copy(this.origin).sub(xl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Yr),o=Zr.dot(this.direction),l=-Zr.dot(Yr),c=Zr.lengthSq(),h=Math.abs(1-a*a),d,u,f,_;if(h>0)if(d=a*l-o,u=a*o-l,_=r*h,d>=0)if(u>=-_)if(u<=_){let S=1/h;d*=S,u*=S,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-_?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=_?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(xl).addScaledVector(Yr,u),f}intersectSphere(t,e){if(t.radius<0)return null;Kn.subVectors(t.center,this.origin);let n=Kn.dot(this.direction),s=Kn.dot(Kn)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Kn)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-a.x,u=t.y-a.y,f=t.z-a.z,_=e.x-a.x,S=e.y-a.y,g=e.z-a.z,p=n.x-a.x,y=n.y-a.y,E=n.z-a.z,A=Math.abs(l),R=Math.abs(c),w=Math.abs(h),m,b,O,C,N,G,D,V,H,nt,Y,st;if(A>=R&&A>=w?(O=l,G=d,H=_,st=p,l>=0?(m=c,b=h,C=u,N=f,D=S,V=g,nt=y,Y=E):(m=h,b=c,C=f,N=u,D=g,V=S,nt=E,Y=y)):R>=w?(O=c,G=u,H=S,st=y,c>=0?(m=h,b=l,C=f,N=d,D=g,V=_,nt=E,Y=p):(m=l,b=h,C=d,N=f,D=_,V=g,nt=p,Y=E)):(O=h,G=f,H=g,st=E,h>=0?(m=l,b=c,C=d,N=u,D=_,V=S,nt=p,Y=y):(m=c,b=l,C=u,N=d,D=S,V=_,nt=y,Y=p)),O===0)return null;let j=m/O,I=b/O,tt=1/O,ct=C-j*G,xt=N-I*G,K=D-j*H,ht=V-I*H,St=nt-j*st,yt=Y-I*st,gt=St*ht-yt*K,Lt=ct*yt-xt*St,re=K*xt-ht*ct;if(s){if(gt<0||Lt<0||re<0)return null}else if((gt<0||Lt<0||re<0)&&(gt>0||Lt>0||re>0))return null;let Ut=gt+Lt+re;if(Ut===0)return null;let Ht=tt*(gt*G+Lt*H+re*st);return(Ut>0?Ht<0:Ht>0)?null:this.at(Ht/Ut,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ci=class extends jn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bn,this.combine=ja,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Yc=new ue,Ai=new qs,Jr=new li,Zc=new B,Kr=new B,$r=new B,jr=new B,Jc=new B,Kc=new B,$c=new B,Qr=new pt,ta=new pt,ea=new pt,vl=new ge,na=new ge,jc=new B,ia=new B,Me=class extends ke{constructor(t=new $e,e=new ci){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){na.setScalar(0);for(let c=0,h=a.length;c<h;c++){let d=l[c];d!==0&&(vl.fromBufferAttribute(a[c],e),o?na.addScaledVector(vl,d):na.addScaledVector(vl.sub(n),d))}n.add(na)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Jr.copy(n.boundingSphere),Jr.applyMatrix4(r),Ai.copy(t.ray).recast(t.near),!(Jr.containsPoint(Ai.origin)===!1&&(Ai.intersectSphere(Jr,Zc)===null||Ai.origin.distanceToSquared(Zc)>(t.far-t.near)**2))&&(Yc.copy(r).invert(),Ai.copy(t.ray).applyMatrix4(Yc),!(n.boundingBox!==null&&Ai.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ai)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,S=u.length;_<S;_++){let g=u[_],p=a[g.materialIndex],y=Math.max(g.start,f.start),E=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let A=y,R=E;A<R;A+=3){let w=o.getX(A),m=o.getX(A+1),b=o.getX(A+2);s=sa(this,p,t,n,c,h,d,w,m,b),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let _=Math.max(0,f.start),S=Math.min(o.count,f.start+f.count);for(let g=_,p=S;g<p;g+=3){let y=o.getX(g),E=o.getX(g+1),A=o.getX(g+2);s=sa(this,a,t,n,c,h,d,y,E,A),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,S=u.length;_<S;_++){let g=u[_],p=a[g.materialIndex],y=Math.max(g.start,f.start),E=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let A=y,R=E;A<R;A+=3){let w=A,m=A+1,b=A+2;s=sa(this,p,t,n,c,h,d,w,m,b),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let _=Math.max(0,f.start),S=Math.min(l.count,f.start+f.count);for(let g=_,p=S;g<p;g+=3){let y=g,E=g+1,A=g+2;s=sa(this,a,t,n,c,h,d,y,E,A),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Md(i,t,e,n,s,r,a,o){let l;if(t.side===Ve?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===pi,o),l===null)return null;ia.copy(o),ia.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(ia);return c<e.near||c>e.far?null:{distance:c,point:ia.clone(),object:i}}function sa(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Kr),i.getVertexAttribute("position",l,$r),i.getVertexAttribute("position",c,jr);let h=Md(i,t,e,n,Kr,$r,jr,jc);if(h){let d=new B;Hs.getBarycoord(jc,Kr,$r,jr,d),s&&(i.getVertexAttribute("uv",o,Qr),i.getVertexAttribute("uv",l,ta),i.getVertexAttribute("uv",c,ea),h.uv=new pt().addScaledVector(Qr,d.x).addScaledVector(ta,d.y).addScaledVector(ea,d.z)),r&&(i.getVertexAttribute("uv1",o,Qr),i.getVertexAttribute("uv1",l,ta),i.getVertexAttribute("uv1",c,ea),h.uv1=new pt().addScaledVector(Qr,d.x).addScaledVector(ta,d.y).addScaledVector(ea,d.z)),a&&(i.getVertexAttribute("normal",o,Jc),i.getVertexAttribute("normal",l,Kc),i.getVertexAttribute("normal",c,$c),h.normal=new B().addScaledVector(Jc,d.x).addScaledVector(Kc,d.y).addScaledVector($c,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new B,materialIndex:0};Hs.getNormal(Kr,$r,jr,u.normal),h.face=u,h.barycoord=d}return h}var Ys=class extends qe{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Ae,h=Ae,d,u){super(null,a,o,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Zs=class extends Tn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},$i=new ue,Qc=new ue,ra=[],th=new zn,Sd=new ue,Ns=new Me,Us=new li,Ci=class extends Me{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Zs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Sd)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new zn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,$i),th.copy(t.boundingBox).applyMatrix4($i),this.boundingBox.union(th)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new li),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,$i),Us.copy(t.boundingSphere).applyMatrix4($i),this.boundingSphere.union(Us)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Ns.geometry=this.geometry,Ns.material=this.material,Ns.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Us.copy(this.boundingSphere),Us.applyMatrix4(n),t.ray.intersectsSphere(Us)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,$i),Qc.multiplyMatrices(n,$i),Ns.matrixWorld=Qc,Ns.raycast(t,ra);for(let a=0,o=ra.length;a<o;a++){let l=ra[a];l.instanceId=r,l.object=this,e.push(l)}ra.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Zs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ys(new Float32Array(s*this.count),s,this.count,io,dn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ti=new li,bd=new pt(.5,.5),aa=new B,hi=class{constructor(t=new An,e=new An,n=new An,s=new An,r=new An,a=new An){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=pn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],_=r[8],S=r[9],g=r[10],p=r[11],y=r[12],E=r[13],A=r[14],R=r[15];if(s[0].setComponents(c-a,f-h,p-_,R-y).normalize(),s[1].setComponents(c+a,f+h,p+_,R+y).normalize(),s[2].setComponents(c+o,f+d,p+S,R+E).normalize(),s[3].setComponents(c-o,f-d,p-S,R-E).normalize(),n)s[4].setComponents(l,u,g,A).normalize(),s[5].setComponents(c-l,f-u,p-g,R-A).normalize();else if(s[4].setComponents(c-l,f-u,p-g,R-A).normalize(),e===pn)s[5].setComponents(c+l,f+u,p+g,R+A).normalize();else if(e===ss)s[5].setComponents(l,u,g,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ti.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ti.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ti)}intersectsSprite(t){Ti.center.set(0,0,0);let e=bd.distanceTo(t.center);return Ti.radius=.7071067811865476+e,Ti.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ti)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(aa.x=s.normal.x>0?t.max.x:t.min.x,aa.y=s.normal.y>0?t.max.y:t.min.y,aa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(aa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},eh=new ue,Ia=class i{constructor(){this.coordinateSystem=pn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];eh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new hi),n[s].setFromProjectionMatrix(eh,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new hi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Js=class extends qe{constructor(t=[],e=ti,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ii=class extends qe{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Qn=class extends qe{constructor(t,e,n=Rn,s,r,a,o=Ae,l=Ae,c,h=Un,d=1){if(h!==Un&&h!==Gn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new os(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ks=class extends Qn{constructor(t,e=Rn,n=ti,s,r,a=Ae,o=Ae,l,c=Un){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},$s=class extends qe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},En=class i extends $e{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,f=0;_("z","y","x",-1,-1,n,e,t,a,r,0),_("z","y","x",1,-1,n,e,-t,a,r,1),_("x","z","y",1,1,t,n,e,s,a,2),_("x","z","y",1,-1,t,n,-e,s,a,3),_("x","y","z",1,-1,t,e,n,s,r,4),_("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new he(c,3)),this.setAttribute("normal",new he(h,3)),this.setAttribute("uv",new he(d,2));function _(S,g,p,y,E,A,R,w,m,b,O){let C=A/m,N=R/b,G=A/2,D=R/2,V=w/2,H=m+1,nt=b+1,Y=0,st=0,j=new B;for(let I=0;I<nt;I++){let tt=I*N-D;for(let ct=0;ct<H;ct++){let xt=ct*C-G;j[S]=xt*y,j[g]=tt*E,j[p]=V,c.push(j.x,j.y,j.z),j[S]=0,j[g]=0,j[p]=w>0?1:-1,h.push(j.x,j.y,j.z),d.push(ct/m),d.push(1-I/b),Y+=1}}for(let I=0;I<b;I++)for(let tt=0;tt<m;tt++){let ct=u+tt+H*I,xt=u+tt+H*(I+1),K=u+(tt+1)+H*(I+1),ht=u+(tt+1)+H*I;l.push(ct,xt,ht),l.push(xt,K,ht),st+=6}o.addGroup(f,st,O),f+=st,u+=Y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Fe=class i extends $e{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],_=0,S=[],g=n/2,p=0;y(),a===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new he(d,3)),this.setAttribute("normal",new he(u,3)),this.setAttribute("uv",new he(f,2));function y(){let A=new B,R=new B,w=0,m=(e-t)/n;for(let b=0;b<=r;b++){let O=[],C=b/r,N=C*(e-t)+t;for(let G=0;G<=s;G++){let D=G/s,V=D*l+o,H=Math.sin(V),nt=Math.cos(V);R.x=N*H,R.y=-C*n+g,R.z=N*nt,d.push(R.x,R.y,R.z),A.set(H,m,nt).normalize(),u.push(A.x,A.y,A.z),f.push(D,1-C),O.push(_++)}S.push(O)}for(let b=0;b<s;b++)for(let O=0;O<r;O++){let C=S[O][b],N=S[O+1][b],G=S[O+1][b+1],D=S[O][b+1];(t>0||O!==0)&&(h.push(C,N,D),w+=3),(e>0||O!==r-1)&&(h.push(N,G,D),w+=3)}c.addGroup(p,w,0),p+=w}function E(A){let R=_,w=new pt,m=new B,b=0,O=A===!0?t:e,C=A===!0?1:-1;for(let G=1;G<=s;G++)d.push(0,g*C,0),u.push(0,C,0),f.push(.5,.5),_++;let N=_;for(let G=0;G<=s;G++){let V=G/s*l+o,H=Math.cos(V),nt=Math.sin(V);m.x=O*nt,m.y=g*C,m.z=O*H,d.push(m.x,m.y,m.z),u.push(0,C,0),w.x=H*.5+.5,w.y=nt*.5*C+.5,f.push(w.x,w.y),_++}for(let G=0;G<s;G++){let D=R+G,V=N+G;A===!0?h.push(V,V+1,D):h.push(V+1,V,D),b+=3}c.addGroup(p,b,A===!0?1:2),p+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Pi=class i extends Fe{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var cn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Wt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,f=(a-h)/u;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new pt:new B);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new B,s=[],r=[],a=[],o=new B,l=new ue;for(let f=0;f<=t;f++){let _=f/t;s[f]=this.getTangentAt(_,new B)}r[0]=new B,a[0]=new B;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let _=Math.acos(jt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,_))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(jt(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let _=1;_<=t;_++)r[_].applyMatrix4(l.makeRotationAxis(s[_],f*_)),a[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},hs=class extends cn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new pt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Pa=class extends hs{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function oc(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,f*=h,s(a,o,u,f)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var nh=new B,ih=new B,yl=new oc,Ml=new oc,Sl=new oc,La=class extends cn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new B){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(ih.subVectors(s[0],s[1]).add(s[0]),c=ih);let d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(nh.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=nh),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,_=Math.pow(c.distanceToSquared(d),f),S=Math.pow(d.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(h),f);S<1e-4&&(S=1),_<1e-4&&(_=S),g<1e-4&&(g=S),yl.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,_,S,g),Ml.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,_,S,g),Sl.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,_,S,g)}else this.curveType==="catmullrom"&&(yl.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),Ml.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),Sl.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(yl.calc(l),Ml.calc(l),Sl.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new B().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function sh(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function wd(i,t){let e=1-i;return e*e*t}function Ad(i,t){return 2*(1-i)*i*t}function Td(i,t){return i*i*t}function Os(i,t,e,n){return wd(i,t)+Ad(i,e)+Td(i,n)}function Ed(i,t){let e=1-i;return e*e*e*t}function Rd(i,t){let e=1-i;return 3*e*e*i*t}function Cd(i,t){return 3*(1-i)*i*i*t}function Id(i,t){return i*i*i*t}function Bs(i,t,e,n,s){return Ed(i,t)+Rd(i,e)+Cd(i,n)+Id(i,s)}var js=class extends cn{constructor(t=new pt,e=new pt,n=new pt,s=new pt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new pt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Bs(t,s.x,r.x,a.x,o.x),Bs(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Da=class extends cn{constructor(t=new B,e=new B,n=new B,s=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new B){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Bs(t,s.x,r.x,a.x,o.x),Bs(t,s.y,r.y,a.y,o.y),Bs(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Qs=class extends cn{constructor(t=new pt,e=new pt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new pt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new pt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Na=class extends cn{constructor(t=new B,e=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new B){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new B){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},tr=class extends cn{constructor(t=new pt,e=new pt,n=new pt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new pt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Os(t,s.x,r.x,a.x),Os(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ua=class extends cn{constructor(t=new B,e=new B,n=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new B){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Os(t,s.x,r.x,a.x),Os(t,s.y,r.y,a.y),Os(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},er=class extends cn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new pt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(sh(o,l.x,c.x,h.x,d.x),sh(o,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new pt().fromArray(s))}return this}},Rl=Object.freeze({__proto__:null,ArcCurve:Pa,CatmullRomCurve3:La,CubicBezierCurve:js,CubicBezierCurve3:Da,EllipseCurve:hs,LineCurve:Qs,LineCurve3:Na,QuadraticBezierCurve:tr,QuadraticBezierCurve3:Ua,SplineCurve:er}),Fa=class extends cn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Rl[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Rl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},nr=class extends Fa{constructor(t){super(),this.type="Path",this.currentPoint=new pt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Qs(this.currentPoint.clone(),new pt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new tr(this.currentPoint.clone(),new pt(t,e),new pt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new js(this.currentPoint.clone(),new pt(t,e),new pt(n,s),new pt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new er(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new hs(t,e,n,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},us=class extends nr{constructor(t){super(t),this.uuid=vs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new nr().fromJSON(s))}return this}};function Pd(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=nu(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Fd(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,d=l;for(let u=e;u<s;u+=e){let f=i[u],_=i[u+1];f<o&&(o=f),_<l&&(l=_),f>h&&(h=f),_>d&&(d=_)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return ir(r,a,e,o,l,c,0),a}function nu(i,t,e,n,s){let r;if(s===Yd(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=rh(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=rh(a/n|0,i[a],i[a+1],r);return r&&ds(r,r.next)&&(rr(r),r=r.next),r}function Li(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(ds(e,e.next)||we(e.prev,e,e.next)===0)){if(rr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ir(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Vd(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Dd(i,n,s,r):Ld(i)){t.push(l.i,i.i,c.i),rr(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Nd(Li(i),t),ir(i,t,e,n,s,r,2)):a===2&&Ud(i,t,e,n,s,r):ir(Li(i),t,e,n,s,r,1);break}}}function Ld(i){let t=i.prev,e=i,n=i.next;if(we(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),d=Math.min(o,l,c),u=Math.max(s,r,a),f=Math.max(o,l,c),_=n.next;for(;_!==t;){if(_.x>=h&&_.x<=u&&_.y>=d&&_.y<=f&&Fs(s,o,r,l,a,c,_.x,_.y)&&we(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function Dd(i,t,e,n){let s=i.prev,r=i,a=i.next;if(we(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,d=r.y,u=a.y,f=Math.min(o,l,c),_=Math.min(h,d,u),S=Math.max(o,l,c),g=Math.max(h,d,u),p=Cl(f,_,t,e,n),y=Cl(S,g,t,e,n),E=i.prevZ,A=i.nextZ;for(;E&&E.z>=p&&A&&A.z<=y;){if(E.x>=f&&E.x<=S&&E.y>=_&&E.y<=g&&E!==s&&E!==a&&Fs(o,h,l,d,c,u,E.x,E.y)&&we(E.prev,E,E.next)>=0||(E=E.prevZ,A.x>=f&&A.x<=S&&A.y>=_&&A.y<=g&&A!==s&&A!==a&&Fs(o,h,l,d,c,u,A.x,A.y)&&we(A.prev,A,A.next)>=0))return!1;A=A.nextZ}for(;E&&E.z>=p;){if(E.x>=f&&E.x<=S&&E.y>=_&&E.y<=g&&E!==s&&E!==a&&Fs(o,h,l,d,c,u,E.x,E.y)&&we(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;A&&A.z<=y;){if(A.x>=f&&A.x<=S&&A.y>=_&&A.y<=g&&A!==s&&A!==a&&Fs(o,h,l,d,c,u,A.x,A.y)&&we(A.prev,A,A.next)>=0)return!1;A=A.nextZ}return!0}function Nd(i,t){let e=i;do{let n=e.prev,s=e.next.next;!ds(n,s)&&su(n,e,e.next,s)&&sr(n,s)&&sr(s,n)&&(t.push(n.i,e.i,s.i),rr(e),rr(e.next),e=i=s),e=e.next}while(e!==i);return Li(e)}function Ud(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Wd(a,o)){let l=ru(a,o);a=Li(a,a.next),l=Li(l,l.next),ir(a,t,e,n,s,r,0),ir(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Fd(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=nu(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Hd(c))}s.sort(Od);for(let r=0;r<s.length;r++)e=Bd(s[r],e);return e}function Od(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Bd(i,t){let e=zd(i,t);if(!e)return t;let n=ru(e,i);return Li(n,n.next),Li(e,e.next)}function zd(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(ds(i,e))return e;do{if(ds(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,a=e.x<e.next.x?e:e.next,d===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&iu(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let d=Math.abs(s-e.y)/(n-e.x);sr(e,i)&&(d<h||d===h&&(e.x>a.x||e.x===a.x&&kd(a,e)))&&(a=e,h=d)}e=e.next}while(e!==o);return a}function kd(i,t){return we(i.prev,i,t.prev)<0&&we(t.next,i,i.next)<0}function Vd(i,t,e,n){let s=i;do s.z===0&&(s.z=Cl(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Gd(s)}function Gd(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Cl(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Hd(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function iu(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Fs(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&iu(i,t,e,n,s,r,a,o)}function Wd(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Xd(i,t)&&(sr(i,t)&&sr(t,i)&&qd(i,t)&&(we(i.prev,i,t.prev)||we(i,t.prev,t))||ds(i,t)&&we(i.prev,i,i.next)>0&&we(t.prev,t,t.next)>0)}function we(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function ds(i,t){return i.x===t.x&&i.y===t.y}function su(i,t,e,n){let s=la(we(i,t,e)),r=la(we(i,t,n)),a=la(we(e,n,i)),o=la(we(e,n,t));return!!(s!==r&&a!==o||s===0&&oa(i,e,t)||r===0&&oa(i,n,t)||a===0&&oa(e,i,n)||o===0&&oa(e,t,n))}function oa(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function la(i){return i>0?1:i<0?-1:0}function Xd(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&su(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function sr(i,t){return we(i.prev,i,i.next)<0?we(i,t,i.next)>=0&&we(i,i.prev,t)>=0:we(i,t,i.prev)<0||we(i,i.next,t)<0}function qd(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function ru(i,t){let e=Il(i.i,i.x,i.y),n=Il(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function rh(i,t,e,n){let s=Il(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function rr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Il(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Yd(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Pl=class{static triangulate(t,e,n=2){return Pd(t,e,n)}},Ei=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];ah(t),oh(n,t);let a=t.length;e.forEach(ah);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,oh(n,e[l]);let o=Pl.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function ah(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function oh(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var ar=class i extends $e{constructor(t=new us([new pt(.5,.5),new pt(-.5,.5),new pt(-.5,-.5),new pt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new he(s,3)),this.setAttribute("uv",new he(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,_=e.bevelSize!==void 0?e.bevelSize:f-.1,S=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:Zd,E,A=!1,R,w,m,b;if(p){E=p.getSpacedPoints(h),A=!0,u=!1;let ot=p.isCatmullRomCurve3?p.closed:!1;R=p.computeFrenetFrames(h,ot),w=new B,m=new B,b=new B}u||(g=0,f=0,_=0,S=0);let O=o.extractPoints(c),C=O.shape,N=O.holes;!Ei.isClockWise(C)&&(C=C.reverse());for(let ot=0,Mt=N.length;ot<Mt;ot++){let _t=N[ot];Ei.isClockWise(_t)&&(N[ot]=_t.reverse())}function D(ot){let _t=10000000000000001e-36,Pt=ot[0];for(let bt=1;bt<=ot.length;bt++){let Xt=bt%ot.length,Ft=ot[Xt],Jt=Ft.x-Pt.x,Kt=Ft.y-Pt.y,ee=Jt*Jt+Kt*Kt,U=Math.max(Math.abs(Ft.x),Math.abs(Ft.y),Math.abs(Pt.x),Math.abs(Pt.y)),Se=_t*U*U;if(ee<=Se){ot.splice(Xt,1),bt--;continue}Pt=Ft}}D(C),N.forEach(D);let V=N.length,H=C;for(let ot=0;ot<V;ot++){let Mt=N[ot];C=C.concat(Mt)}function nt(ot,Mt,_t){return Mt||Vt("ExtrudeGeometry: vec does not exist"),ot.clone().addScaledVector(Mt,_t)}let Y=C.length;function st(ot,Mt,_t){let Pt,bt,Xt,Ft=ot.x-Mt.x,Jt=ot.y-Mt.y,Kt=_t.x-ot.x,ee=_t.y-ot.y,U=Ft*Ft+Jt*Jt,Se=Ft*ee-Jt*Kt;if(Math.abs(Se)>Number.EPSILON){let $t=Math.sqrt(U),le=Math.sqrt(Kt*Kt+ee*ee),vt=Mt.x-Jt/$t,xe=Mt.y+Ft/$t,Bt=_t.x-ee/le,z=_t.y+Kt/le,v=((Bt-vt)*ee-(z-xe)*Kt)/(Ft*ee-Jt*Kt);Pt=vt+Ft*v-ot.x,bt=xe+Jt*v-ot.y;let x=Pt*Pt+bt*bt;if(x<=2)return new pt(Pt,bt);Xt=Math.sqrt(x/2)}else{let $t=!1;Ft>Number.EPSILON?Kt>Number.EPSILON&&($t=!0):Ft<-Number.EPSILON?Kt<-Number.EPSILON&&($t=!0):Math.sign(Jt)===Math.sign(ee)&&($t=!0),$t?(Pt=-Jt,bt=Ft,Xt=Math.sqrt(U)):(Pt=Ft,bt=Jt,Xt=Math.sqrt(U/2))}return new pt(Pt/Xt,bt/Xt)}let j=[];for(let ot=0,Mt=H.length,_t=Mt-1,Pt=ot+1;ot<Mt;ot++,_t++,Pt++)_t===Mt&&(_t=0),Pt===Mt&&(Pt=0),j[ot]=st(H[ot],H[_t],H[Pt]);let I=[],tt,ct=j.concat();for(let ot=0,Mt=V;ot<Mt;ot++){let _t=N[ot];tt=[];for(let Pt=0,bt=_t.length,Xt=bt-1,Ft=Pt+1;Pt<bt;Pt++,Xt++,Ft++)Xt===bt&&(Xt=0),Ft===bt&&(Ft=0),tt[Pt]=st(_t[Pt],_t[Xt],_t[Ft]);I.push(tt),ct=ct.concat(tt)}let xt;if(g===0)xt=Ei.triangulateShape(H,N);else{let ot=[],Mt=[];for(let _t=0;_t<g;_t++){let Pt=_t/g,bt=f*Math.cos(Pt*Math.PI/2),Xt=_*Math.sin(Pt*Math.PI/2)+S;for(let Ft=0,Jt=H.length;Ft<Jt;Ft++){let Kt=nt(H[Ft],j[Ft],Xt);Lt(Kt.x,Kt.y,-bt),Pt===0&&ot.push(Kt)}for(let Ft=0,Jt=V;Ft<Jt;Ft++){let Kt=N[Ft];tt=I[Ft];let ee=[];for(let U=0,Se=Kt.length;U<Se;U++){let $t=nt(Kt[U],tt[U],Xt);Lt($t.x,$t.y,-bt),Pt===0&&ee.push($t)}Pt===0&&Mt.push(ee)}}xt=Ei.triangulateShape(ot,Mt)}let K=xt.length,ht=_+S;for(let ot=0;ot<Y;ot++){let Mt=u?nt(C[ot],ct[ot],ht):C[ot];A?(m.copy(R.normals[0]).multiplyScalar(Mt.x),w.copy(R.binormals[0]).multiplyScalar(Mt.y),b.copy(E[0]).add(m).add(w),Lt(b.x,b.y,b.z)):Lt(Mt.x,Mt.y,0)}for(let ot=1;ot<=h;ot++)for(let Mt=0;Mt<Y;Mt++){let _t=u?nt(C[Mt],ct[Mt],ht):C[Mt];A?(m.copy(R.normals[ot]).multiplyScalar(_t.x),w.copy(R.binormals[ot]).multiplyScalar(_t.y),b.copy(E[ot]).add(m).add(w),Lt(b.x,b.y,b.z)):Lt(_t.x,_t.y,d/h*ot)}for(let ot=g-1;ot>=0;ot--){let Mt=ot/g,_t=f*Math.cos(Mt*Math.PI/2),Pt=_*Math.sin(Mt*Math.PI/2)+S;for(let bt=0,Xt=H.length;bt<Xt;bt++){let Ft=nt(H[bt],j[bt],Pt);Lt(Ft.x,Ft.y,d+_t)}for(let bt=0,Xt=N.length;bt<Xt;bt++){let Ft=N[bt];tt=I[bt];for(let Jt=0,Kt=Ft.length;Jt<Kt;Jt++){let ee=nt(Ft[Jt],tt[Jt],Pt);A?Lt(ee.x,ee.y+E[h-1].y,E[h-1].x+_t):Lt(ee.x,ee.y,d+_t)}}}St(),yt();function St(){let ot=s.length/3;if(u){let Mt=0,_t=Y*Mt;for(let Pt=0;Pt<K;Pt++){let bt=xt[Pt];re(bt[2]+_t,bt[1]+_t,bt[0]+_t)}Mt=h+g*2,_t=Y*Mt;for(let Pt=0;Pt<K;Pt++){let bt=xt[Pt];re(bt[0]+_t,bt[1]+_t,bt[2]+_t)}}else{for(let Mt=0;Mt<K;Mt++){let _t=xt[Mt];re(_t[2],_t[1],_t[0])}for(let Mt=0;Mt<K;Mt++){let _t=xt[Mt];re(_t[0]+Y*h,_t[1]+Y*h,_t[2]+Y*h)}}n.addGroup(ot,s.length/3-ot,0)}function yt(){let ot=s.length/3,Mt=0;gt(H,Mt),Mt+=H.length;for(let _t=0,Pt=N.length;_t<Pt;_t++){let bt=N[_t];gt(bt,Mt),Mt+=bt.length}n.addGroup(ot,s.length/3-ot,1)}function gt(ot,Mt){let _t=ot.length;for(;--_t>=0;){let Pt=_t,bt=_t-1;bt<0&&(bt=ot.length-1);for(let Xt=0,Ft=h+g*2;Xt<Ft;Xt++){let Jt=Y*Xt,Kt=Y*(Xt+1),ee=Mt+Pt+Jt,U=Mt+bt+Jt,Se=Mt+bt+Kt,$t=Mt+Pt+Kt;Ut(ee,U,Se,$t)}}}function Lt(ot,Mt,_t){l.push(ot),l.push(Mt),l.push(_t)}function re(ot,Mt,_t){Ht(ot),Ht(Mt),Ht(_t);let Pt=s.length/3,bt=y.generateTopUV(n,s,Pt-3,Pt-2,Pt-1);Zt(bt[0]),Zt(bt[1]),Zt(bt[2])}function Ut(ot,Mt,_t,Pt){Ht(ot),Ht(Mt),Ht(Pt),Ht(Mt),Ht(_t),Ht(Pt);let bt=s.length/3,Xt=y.generateSideWallUV(n,s,bt-6,bt-3,bt-2,bt-1);Zt(Xt[0]),Zt(Xt[1]),Zt(Xt[3]),Zt(Xt[1]),Zt(Xt[2]),Zt(Xt[3])}function Ht(ot){s.push(l[ot*3+0]),s.push(l[ot*3+1]),s.push(l[ot*3+2])}function Zt(ot){r.push(ot.x),r.push(ot.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Jd(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Rl[s.type]().fromJSON(s)),new i(n,t.options)}},Zd={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new pt(r,a),new pt(o,l),new pt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],d=t[n*3+2],u=t[s*3],f=t[s*3+1],_=t[s*3+2],S=t[r*3],g=t[r*3+1],p=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new pt(a,1-l),new pt(c,1-d),new pt(u,1-_),new pt(S,1-p)]:[new pt(o,1-l),new pt(h,1-d),new pt(f,1-_),new pt(g,1-p)]}};function Jd(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var je=class i extends $e{constructor(t=[new pt(0,-.5),new pt(.5,0),new pt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=jt(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,d=new B,u=new pt,f=new B,_=new B,S=new B,g=0,p=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:g=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,f.x=p*1,f.y=-g,f.z=p*0,S.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:S.normalize(),l.push(S.x,S.y,S.z);break;default:g=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,f.x=p*1,f.y=-g,f.z=p*0,_.copy(f),f.x+=S.x,f.y+=S.y,f.z+=S.z,f.normalize(),l.push(f.x,f.y,f.z),S.copy(_)}for(let y=0;y<=e;y++){let E=n+y*h*s,A=Math.sin(E),R=Math.cos(E);for(let w=0;w<=t.length-1;w++){d.x=t[w].x*A,d.y=t[w].y,d.z=t[w].x*R,a.push(d.x,d.y,d.z),u.x=y/e,u.y=w/(t.length-1),o.push(u.x,u.y);let m=l[3*w+0]*A,b=l[3*w+1],O=l[3*w+0]*R;c.push(m,b,O)}}for(let y=0;y<e;y++)for(let E=0;E<t.length-1;E++){let A=E+y*t.length,R=A,w=A+t.length,m=A+t.length+1,b=A+1;r.push(R,w,b),r.push(m,b,w)}this.setIndex(r),this.setAttribute("position",new he(a,3)),this.setAttribute("uv",new he(o,2)),this.setAttribute("normal",new he(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var kn=class i extends $e{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,d=t/o,u=e/l,f=[],_=[],S=[],g=[];for(let p=0;p<h;p++){let y=p*u-a;for(let E=0;E<c;E++){let A=E*d-r;_.push(A,-y,0),S.push(0,0,1),g.push(E/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<o;y++){let E=y+c*p,A=y+c*(p+1),R=y+1+c*(p+1),w=y+1+c*p;f.push(E,A,w),f.push(A,R,w)}this.setIndex(f),this.setAttribute("position",new he(_,3)),this.setAttribute("normal",new he(S,3)),this.setAttribute("uv",new he(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Qe=class i extends $e{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new B,u=new B,f=[],_=[],S=[],g=[];for(let p=0;p<=n;p++){let y=[],E=p/n,A=a+E*o,R=t*Math.cos(A),w=Math.sqrt(t*t-R*R),m=0;p===0&&a===0?m=.5/e:p===n&&l===Math.PI&&(m=-.5/e);for(let b=0;b<=e;b++){let O=b/e,C=s+O*r;d.x=-w*Math.cos(C),d.y=R,d.z=w*Math.sin(C),_.push(d.x,d.y,d.z),u.copy(d).normalize(),S.push(u.x,u.y,u.z),g.push(O+m,1-E),y.push(c++)}h.push(y)}for(let p=0;p<n;p++)for(let y=0;y<e;y++){let E=h[p][y+1],A=h[p][y],R=h[p+1][y],w=h[p+1][y+1];(p!==0||a>0)&&f.push(E,A,w),(p!==n-1||l<Math.PI)&&f.push(A,R,w)}this.setIndex(f),this.setAttribute("position",new he(_,3)),this.setAttribute("normal",new he(S,3)),this.setAttribute("uv",new he(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Di=class i extends $e{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],d=[],u=new B,f=new B,_=new B;for(let S=0;S<=n;S++){let g=a+S/n*o;for(let p=0;p<=s;p++){let y=p/s*r;f.x=(t+e*Math.cos(g))*Math.cos(y),f.y=(t+e*Math.cos(g))*Math.sin(y),f.z=e*Math.sin(g),c.push(f.x,f.y,f.z),u.x=t*Math.cos(y),u.y=t*Math.sin(y),_.subVectors(f,u).normalize(),h.push(_.x,_.y,_.z),d.push(p/s),d.push(S/n)}}for(let S=1;S<=n;S++)for(let g=1;g<=s;g++){let p=(s+1)*S+g-1,y=(s+1)*(S-1)+g-1,E=(s+1)*(S-1)+g,A=(s+1)*S+g;l.push(p,y,A),l.push(y,E,A)}this.setIndex(l),this.setAttribute("position",new he(c,3)),this.setAttribute("normal",new he(h,3)),this.setAttribute("uv",new he(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function zi(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(lh(s))s.isRenderTargetTexture?(Wt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(lh(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Ye(i){let t={};for(let e=0;e<i.length;e++){let n=zi(i[e]);for(let s in n)t[s]=n[s]}return t}function lh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Kd(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function lc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ie.workingColorSpace}var au={clone:zi,merge:Ye},$d=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,jd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,gn=class extends jn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$d,this.fragmentShader=jd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=zi(t.uniforms),this.uniformsGroups=Kd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Gt().setHex(s.value);break;case"v2":this.uniforms[n].value=new pt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new B().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ge().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Yt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ue().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Oa=class extends gn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},hn=class extends jn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Gt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Tr,this.normalScale=new pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ni=class extends hn{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new pt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Gt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Gt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Gt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return jt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return mn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){mn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var fs=class extends jn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Tr,this.normalScale=new pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bn,this.combine=ja,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ba=class extends jn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Gh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},za=class extends jn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ji(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function ca(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ui=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ka=class extends ui{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Al,endingEnd:Al}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Tl:r=t,o=2*e-n;break;case El:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Tl:a=t,l=2*n-e;break;case El:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,_=(n-e)/(s-e),S=_*_,g=S*_,p=-u*g+2*u*S-u*_,y=(1+u)*g+(-1.5-2*u)*S+(-.5+u)*_+1,E=(-1-f)*g+(1.5+f)*S+.5*_,A=f*g-f*S;for(let R=0;R!==o;++R)r[R]=p*a[h+R]+y*a[c+R]+E*a[l+R]+A*a[d+R];return r}},Va=class extends ui{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},Ga=class extends ui{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ha=class extends ui{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let _=(n-e)/(s-e),S=1-_;for(let g=0;g!==o;++g)r[g]=a[c+g]*S+a[l+g]*_;return r}let u=o*2,f=t-1;for(let _=0;_!==o;++_){let S=a[c+_],g=a[l+_],p=f*u+_*2,y=d[p],E=d[p+1],A=t*u+_*2,R=h[A],w=h[A+1],m=tf(n,e,y,R,s);r[_]=ou(m,S,E,w,g)}return r}};function ou(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Qd(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function tf(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=ou(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Qd(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var un=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ji(e,this.TimeBufferType),this.values=ji(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ji(t.times,Array),values:ji(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),ca(t.settings)&&(n.settings={inTangents:ji(t.settings.inTangents,Array),outTangents:ji(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ga(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Va(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ka(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ha(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case zs:e=this.InterpolantFactoryMethodDiscrete;break;case Aa:e=this.InterpolantFactoryMethodLinear;break;case fa:e=this.InterpolantFactoryMethodSmooth;break;case wl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Wt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return zs;case this.InterpolantFactoryMethodLinear:return Aa;case this.InterpolantFactoryMethodSmooth:return fa;case this.InterpolantFactoryMethodBezier:return wl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;ca(this.settings)&&(ch(this.settings.inTangents,t),ch(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;ca(this.settings)&&(hh(this.settings.inTangents,t),hh(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Vt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Vt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Vt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Vt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&td(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Vt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===fa,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let d=o*n,u=d-n,f=d+n;for(let _=0;_!==n;++_){let S=e[d+_];if(S!==e[u+_]||S!==e[f+_]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*n,u=a*n;for(let f=0;f!==n;++f)e[u+f]=e[d+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,ca(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function ch(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function hh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}un.prototype.ValueTypeName="";un.prototype.TimeBufferType=Float32Array;un.prototype.ValueBufferType=Float32Array;un.prototype.DefaultInterpolation=Aa;var di=class extends un{constructor(t,e,n){super(t,e,n)}};di.prototype.ValueTypeName="bool";di.prototype.ValueBufferType=Array;di.prototype.DefaultInterpolation=zs;di.prototype.InterpolantFactoryMethodLinear=void 0;di.prototype.InterpolantFactoryMethodSmooth=void 0;var Wa=class extends un{constructor(t,e,n,s){super(t,e,n,s)}};Wa.prototype.ValueTypeName="color";var Xa=class extends un{constructor(t,e,n,s){super(t,e,n,s)}};Xa.prototype.ValueTypeName="number";var qa=class extends ui{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)On.slerpFlat(r,0,a,c-o,a,c,l);return r}},or=class extends un{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new qa(this.times,this.values,this.getValueSize(),t)}};or.prototype.ValueTypeName="quaternion";or.prototype.InterpolantFactoryMethodSmooth=void 0;var fi=class extends un{constructor(t,e,n){super(t,e,n)}};fi.prototype.ValueTypeName="string";fi.prototype.ValueBufferType=Array;fi.prototype.DefaultInterpolation=zs;fi.prototype.InterpolantFactoryMethodLinear=void 0;fi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ya=class extends un{constructor(t,e,n,s){super(t,e,n,s)}};Ya.prototype.ValueTypeName="vector";var ma={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(uh(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!uh(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function uh(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Za=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],_=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},lu=new Za,ps=class{constructor(t){this.manager=t!==void 0?t:lu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};ps.DEFAULT_MATERIAL_NAME="__DEFAULT";var Qi=new WeakMap,Ja=class extends ps{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=ma.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let d=Qi.get(a);d===void 0&&(d=[],Qi.set(a,d)),d.push({onLoad:e,onError:s})}return a}let o=rs("img");function l(){h(),e&&e(this);let d=Qi.get(this)||[];for(let u=0;u<d.length;u++){let f=d[u];f.onLoad&&f.onLoad(this)}Qi.delete(this),r.manager.itemEnd(t)}function c(d){h(),s&&s(d),ma.remove(`image:${t}`);let u=Qi.get(this)||[];for(let f=0;f<u.length;f++){let _=u[f];_.onError&&_.onError(d)}Qi.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),ma.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var lr=class extends ps{constructor(t){super(t)}load(t,e,n,s){let r=new qe,a=new Ja(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},cr=class extends ke{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Gt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},hr=class extends cr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ke.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Gt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},bl=new ue,dh=new B,fh=new B,Ka=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pt(512,512),this.mapType=en,this.map=null,this.mapPass=null,this.matrix=new ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new hi,this._frameExtents=new pt(1,1),this._viewportCount=1,this._viewports=[new ge(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;dh.setFromMatrixPosition(t.matrixWorld),e.position.copy(dh),fh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(fh),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){bl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(bl,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===ss||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(bl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ha=new B,ua=new On,Dn=new B,ur=class extends ke{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ue,this.projectionMatrix=new ue,this.projectionMatrixInverse=new ue,this.coordinateSystem=pn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ha,ua,Dn),Dn.x===1&&Dn.y===1&&Dn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ha,ua,Dn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(ha,ua,Dn),Dn.x===1&&Dn.y===1&&Dn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ha,ua,Dn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},oi=new B,ph=new pt,mh=new pt,Je=class extends ur{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ta*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan($o*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ta*2*Math.atan(Math.tan($o*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){oi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(oi.x,oi.y).multiplyScalar(-t/oi.z),oi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(oi.x,oi.y).multiplyScalar(-t/oi.z)}getViewSize(t,e){return this.getViewBounds(t,ph,mh),e.subVectors(mh,ph)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan($o*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var dr=class extends ur{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ll=class extends Ka{constructor(){super(new dr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},fr=class extends cr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ke.DEFAULT_UP),this.updateMatrix(),this.target=new ke,this.shadow=new Ll}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var ts=-90,es=1,ms=class extends ke{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Je(ts,es,t,e);s.layers=this.layers,this.add(s);let r=new Je(ts,es,t,e);r.layers=this.layers,this.add(r);let a=new Je(ts,es,t,e);a.layers=this.layers,this.add(a);let o=new Je(ts,es,t,e);o.layers=this.layers,this.add(o);let l=new Je(ts,es,t,e);l.layers=this.layers,this.add(l);let c=new Je(ts,es,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===pn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ss)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let S=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=S,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},$a=class extends Je{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var cc="\\[\\]\\.:\\/",ef=new RegExp("["+cc+"]","g"),hc="[^"+cc+"]",nf="[^"+cc.replace("\\.","")+"]",sf=/((?:WC+[\/:])*)/.source.replace("WC",hc),rf=/(WCOD+)?/.source.replace("WCOD",nf),af=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",hc),of=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",hc),lf=new RegExp("^"+sf+rf+af+of+"$"),cf=["material","materials","bones","map"],da=["__proto__","constructor","prototype"],Dl=class{constructor(t,e,n){let s=n||ye.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ye=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(ef,"")}static parseTrackName(t){let e=lf.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);cf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Wt("PropertyBinding: No target node found for track: "+this.path+".");return}if(da.includes(n)||da.includes(e.objectIndex)||da.includes(s)||da.includes(r)){Vt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Vt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Vt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Vt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Vt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Vt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Vt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Vt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Vt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Vt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Vt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Vt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ye.Composite=Dl;ye.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ye.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ye.prototype.GetterByBindingType=[ye.prototype._getValue_direct,ye.prototype._getValue_array,ye.prototype._getValue_arrayElement,ye.prototype._getValue_toArray];ye.prototype.SetterByBindingTypeAndVersioning=[[ye.prototype._setValue_direct,ye.prototype._setValue_direct_setNeedsUpdate,ye.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_array,ye.prototype._setValue_array_setNeedsUpdate,ye.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_arrayElement,ye.prototype._setValue_arrayElement_setNeedsUpdate,ye.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_fromArray,ye.prototype._setValue_fromArray_setNeedsUpdate,ye.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var r_=new Float32Array(1);var gh=new ue,pr=class{constructor(t,e,n=0,s=1/0){this.ray=new qs(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new ls,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Vt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return gh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(gh),this}intersectObject(t,e=!0,n=[]){return Nl(t,this,n,e),n.sort(_h),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Nl(t[s],this,n,e);return n.sort(_h),n}};function _h(i,t){return i.distance-t.distance}function Nl(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Nl(r[a],t,e,!0)}}var Ul=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function uc(i,t,e,n){let s=hf(n);switch(e){case Ql:return i*t;case io:return i*t/s.components*s.byteLength;case so:return i*t/s.components*s.byteLength;case gi:return i*t*2/s.components*s.byteLength;case ro:return i*t*2/s.components*s.byteLength;case tc:return i*t*3/s.components*s.byteLength;case In:return i*t*4/s.components*s.byteLength;case ao:return i*t*4/s.components*s.byteLength;case yr:case Mr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Sr:case br:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case lo:case ho:return Math.max(i,16)*Math.max(t,8)/4;case oo:case co:return Math.max(i,8)*Math.max(t,8)/2;case uo:case fo:case mo:case go:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case po:case wr:case _o:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case xo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case vo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case yo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Mo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case So:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case bo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case wo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ao:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case To:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Eo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ro:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Co:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Io:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Po:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Lo:case Do:case No:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Uo:case Fo:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ar:case Oo:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function hf(i){switch(i){case en:case Jl:return{byteLength:1,components:1};case xs:case Kl:case Cn:return{byteLength:2,components:1};case eo:case no:return{byteLength:2,components:4};case Rn:case to:case dn:return{byteLength:4,components:1};case $l:case jl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Wt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Iu(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function df(i){let t=new WeakMap;function e(l,c){let h=l.array,d=l.usage,u=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,d),l.onUploadCallback();let _;if(h instanceof Float32Array)_=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)_=i.HALF_FLOAT;else if(h instanceof Uint16Array)_=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)_=i.SHORT;else if(h instanceof Uint32Array)_=i.UNSIGNED_INT;else if(h instanceof Int32Array)_=i.INT;else if(h instanceof Int8Array)_=i.BYTE;else if(h instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:_,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let d=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,d);else{u.sort(s);let f=0;for(let _=1;_<u.length;_++){let S=u[f],g=u[_];g.start<=S.start+S.count+1?S.count=Math.max(S.count,g.start+g.count-S.start):(++f,u[f]=g)}u.length=f+1;for(let _=0,S=u.length;_<S;_++){let g=u[_];i.bufferSubData(h,g.start*d.BYTES_PER_ELEMENT,d,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var ff=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,pf=`#ifdef USE_ALPHAHASH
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
#endif`,mf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,gf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_f=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,xf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,vf=`#ifdef USE_AOMAP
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
#endif`,yf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Mf=`#ifdef USE_BATCHING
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
#endif`,Sf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,bf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,wf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Af=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Tf=`#ifdef USE_IRIDESCENCE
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
#endif`,Ef=`#ifdef USE_BUMPMAP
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
#endif`,Rf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Cf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,If=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Pf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Lf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Df=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Nf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Uf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Ff=`#define PI 3.141592653589793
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
} // validated`,Of=`vec3 transformedNormal = objectNormal;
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
#endif`,Bf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,zf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,kf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Vf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Gf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Hf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Wf=`#ifdef USE_ENVMAP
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
#endif`,Xf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,qf=`#ifdef USE_ENVMAP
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
#endif`,Yf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Zf=`#ifdef USE_ENVMAP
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
#endif`,Jf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Kf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$f=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,jf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Qf=`#ifdef USE_GRADIENTMAP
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
}`,tp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ep=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,np=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ip=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,sp=`#ifdef USE_ANISOTROPY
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
#endif`,rp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ap=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,op=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,cp=`PhysicalMaterial material;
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
#endif`,hp=`uniform sampler2D dfgLUT;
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
}`,up=`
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
#endif`,dp=`#if defined( RE_IndirectDiffuse )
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
#endif`,fp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,pp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,mp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,gp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_p=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,vp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,yp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Mp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Sp=`#if defined( USE_POINTS_UV )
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
#endif`,bp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,wp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ap=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Tp=`#if defined( USE_MORPHCOLORS )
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
#endif`,Ep=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rp=`#ifdef USE_MORPHTARGETS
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
#endif`,Cp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ip=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Pp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Lp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Np=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Up=`#ifdef USE_NORMALMAP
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
#endif`,Fp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Op=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Bp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,zp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,kp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Vp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Gp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Hp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Wp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Xp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,qp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Yp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Zp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Jp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Kp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,$p=`float getShadowMask() {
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
}`,jp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Qp=`#ifdef USE_SKINNING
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
#endif`,tm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,em=`#ifdef USE_SKINNING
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
#endif`,nm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,im=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,sm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,rm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,am=`#ifdef USE_TRANSMISSION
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
#endif`,om=`#ifdef USE_TRANSMISSION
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
#endif`,lm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,um=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,dm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,fm=`uniform sampler2D t2D;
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
}`,pm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mm=`uniform float backgroundBlurriness;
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
}`,gm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_m=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xm=`#include <common>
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
}`,vm=`#if DEPTH_PACKING == 3200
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
}`,ym=`#define DISTANCE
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
}`,Mm=`#define DISTANCE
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
}`,Sm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,bm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wm=`uniform float scale;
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
}`,Am=`uniform vec3 diffuse;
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
}`,Tm=`#include <common>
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
}`,Em=`uniform vec3 diffuse;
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
}`,Rm=`#define LAMBERT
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
}`,Cm=`#define LAMBERT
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
}`,Im=`#define MATCAP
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
}`,Pm=`#define MATCAP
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
}`,Lm=`#define NORMAL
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
}`,Dm=`#define NORMAL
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
}`,Nm=`#define PHONG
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
}`,Um=`#define PHONG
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
}`,Fm=`#define STANDARD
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
}`,Om=`#define STANDARD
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
}`,Bm=`#define TOON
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
}`,zm=`#define TOON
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
}`,km=`uniform float size;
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
}`,Vm=`uniform vec3 diffuse;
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
}`,Gm=`#include <common>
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
}`,Hm=`uniform vec3 color;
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
}`,Wm=`uniform float rotation;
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
}`,Xm=`uniform vec3 diffuse;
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
}`,Qt={alphahash_fragment:ff,alphahash_pars_fragment:pf,alphamap_fragment:mf,alphamap_pars_fragment:gf,alphatest_fragment:_f,alphatest_pars_fragment:xf,aomap_fragment:vf,aomap_pars_fragment:yf,batching_pars_vertex:Mf,batching_vertex:Sf,begin_vertex:bf,beginnormal_vertex:wf,bsdfs:Af,iridescence_fragment:Tf,bumpmap_pars_fragment:Ef,clipping_planes_fragment:Rf,clipping_planes_pars_fragment:Cf,clipping_planes_pars_vertex:If,clipping_planes_vertex:Pf,color_fragment:Lf,color_pars_fragment:Df,color_pars_vertex:Nf,color_vertex:Uf,common:Ff,defaultnormal_vertex:Of,displacementmap_pars_vertex:Bf,displacementmap_vertex:zf,emissivemap_fragment:kf,emissivemap_pars_fragment:Vf,colorspace_fragment:Gf,colorspace_pars_fragment:Hf,envmap_fragment:Wf,envmap_common_pars_fragment:Xf,envmap_pars_fragment:qf,envmap_pars_vertex:Yf,envmap_physical_pars_fragment:sp,envmap_vertex:Zf,fog_vertex:Jf,fog_pars_vertex:Kf,fog_fragment:$f,fog_pars_fragment:jf,gradientmap_pars_fragment:Qf,lightmap_pars_fragment:tp,lights_lambert_fragment:ep,lights_lambert_pars_fragment:np,lights_pars_begin:ip,lights_toon_fragment:rp,lights_toon_pars_fragment:ap,lights_phong_fragment:op,lights_phong_pars_fragment:lp,lights_physical_fragment:cp,lights_physical_pars_fragment:hp,lights_fragment_begin:up,lights_fragment_maps:dp,lights_fragment_end:fp,lightprobes_pars_fragment:pp,logdepthbuf_fragment:mp,logdepthbuf_pars_fragment:gp,logdepthbuf_pars_vertex:_p,logdepthbuf_vertex:xp,map_fragment:vp,map_pars_fragment:yp,map_particle_fragment:Mp,map_particle_pars_fragment:Sp,metalnessmap_fragment:bp,metalnessmap_pars_fragment:wp,morphinstance_vertex:Ap,morphcolor_vertex:Tp,morphnormal_vertex:Ep,morphtarget_pars_vertex:Rp,morphtarget_vertex:Cp,normal_fragment_begin:Ip,normal_fragment_maps:Pp,normal_pars_fragment:Lp,normal_pars_vertex:Dp,normal_vertex:Np,normalmap_pars_fragment:Up,clearcoat_normal_fragment_begin:Fp,clearcoat_normal_fragment_maps:Op,clearcoat_pars_fragment:Bp,iridescence_pars_fragment:zp,opaque_fragment:kp,packing:Vp,premultiplied_alpha_fragment:Gp,project_vertex:Hp,dithering_fragment:Wp,dithering_pars_fragment:Xp,roughnessmap_fragment:qp,roughnessmap_pars_fragment:Yp,shadowmap_pars_fragment:Zp,shadowmap_pars_vertex:Jp,shadowmap_vertex:Kp,shadowmask_pars_fragment:$p,skinbase_vertex:jp,skinning_pars_vertex:Qp,skinning_vertex:tm,skinnormal_vertex:em,specularmap_fragment:nm,specularmap_pars_fragment:im,tonemapping_fragment:sm,tonemapping_pars_fragment:rm,transmission_fragment:am,transmission_pars_fragment:om,uv_pars_fragment:lm,uv_pars_vertex:cm,uv_vertex:hm,worldpos_vertex:um,background_vert:dm,background_frag:fm,backgroundCube_vert:pm,backgroundCube_frag:mm,cube_vert:gm,cube_frag:_m,depth_vert:xm,depth_frag:vm,distance_vert:ym,distance_frag:Mm,equirect_vert:Sm,equirect_frag:bm,linedashed_vert:wm,linedashed_frag:Am,meshbasic_vert:Tm,meshbasic_frag:Em,meshlambert_vert:Rm,meshlambert_frag:Cm,meshmatcap_vert:Im,meshmatcap_frag:Pm,meshnormal_vert:Lm,meshnormal_frag:Dm,meshphong_vert:Nm,meshphong_frag:Um,meshphysical_vert:Fm,meshphysical_frag:Om,meshtoon_vert:Bm,meshtoon_frag:zm,points_vert:km,points_frag:Vm,shadow_vert:Gm,shadow_frag:Hm,sprite_vert:Wm,sprite_frag:Xm},Cr=class extends ln{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Js(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new En(5,5,5),r=new gn({name:"CubemapFromEquirect",uniforms:zi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ve,blending:Ui});r.uniforms.tEquirect.value=e;let a=new Me(s,r),o=e.minFilter;return e.minFilter===Oi&&(e.minFilter=Ke),new ms(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Vo=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new ms(1,10,null),this._boxMesh=new Me(new En(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===ti||t.mapping===mi?(this._cubemapMaterial===null&&(this._cubemapMaterial=hu(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=cu(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hu(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=cu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Go(i,t,e){return new Cr(i,{minFilter:Oi,generateMipmaps:t,type:Cn,colorSpace:ks,depthBuffer:e})}function Ss(i,t,e){return new gn({name:i,uniforms:t,vertexShader:Qt.cube_vert,fragmentShader:e,side:Ve,blending:Ui,depthTest:!1,depthWrite:!1})}function cu(i){return Ss(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function hu(i){return Ss(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var qm=256,uu=256,Ym=512,pc=class{constructor(t){this._cubeMapGenerator=new Vo(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Bo(6/r),16),qm),o=Math.min(2*a,uu),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Go(a,!1,!1),n.texture.minFilter=Ke);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Zm());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===ti||t.mapping===mi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Bo(s),uu),Ym);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Go(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Zm(){return Ss("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Rt={common:{diffuse:{value:new Gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Yt}},envmap:{envMap:{value:null},envMapRotation:{value:new Yt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Yt},normalScale:{value:new pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Gt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0},uvTransform:{value:new Yt}},sprite:{diffuse:{value:new Gt(16777215)},opacity:{value:1},center:{value:new pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}}},Wn={basic:{uniforms:Ye([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.fog]),vertexShader:Qt.meshbasic_vert,fragmentShader:Qt.meshbasic_frag},lambert:{uniforms:Ye([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new Gt(0)},envMapIntensity:{value:1}}]),vertexShader:Qt.meshlambert_vert,fragmentShader:Qt.meshlambert_frag},phong:{uniforms:Ye([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new Gt(0)},specular:{value:new Gt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphong_vert,fragmentShader:Qt.meshphong_frag},standard:{uniforms:Ye([Rt.common,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.roughnessmap,Rt.metalnessmap,Rt.fog,Rt.lights,{emissive:{value:new Gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag},toon:{uniforms:Ye([Rt.common,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.gradientmap,Rt.fog,Rt.lights,{emissive:{value:new Gt(0)}}]),vertexShader:Qt.meshtoon_vert,fragmentShader:Qt.meshtoon_frag},matcap:{uniforms:Ye([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,{matcap:{value:null}}]),vertexShader:Qt.meshmatcap_vert,fragmentShader:Qt.meshmatcap_frag},points:{uniforms:Ye([Rt.points,Rt.fog]),vertexShader:Qt.points_vert,fragmentShader:Qt.points_frag},dashed:{uniforms:Ye([Rt.common,Rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qt.linedashed_vert,fragmentShader:Qt.linedashed_frag},depth:{uniforms:Ye([Rt.common,Rt.displacementmap]),vertexShader:Qt.depth_vert,fragmentShader:Qt.depth_frag},normal:{uniforms:Ye([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,{opacity:{value:1}}]),vertexShader:Qt.meshnormal_vert,fragmentShader:Qt.meshnormal_frag},sprite:{uniforms:Ye([Rt.sprite,Rt.fog]),vertexShader:Qt.sprite_vert,fragmentShader:Qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qt.background_vert,fragmentShader:Qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Yt}},vertexShader:Qt.backgroundCube_vert,fragmentShader:Qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qt.cube_vert,fragmentShader:Qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qt.equirect_vert,fragmentShader:Qt.equirect_frag},distance:{uniforms:Ye([Rt.common,Rt.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qt.distance_vert,fragmentShader:Qt.distance_frag},shadow:{uniforms:Ye([Rt.lights,Rt.fog,{color:{value:new Gt(0)},opacity:{value:1}}]),vertexShader:Qt.shadow_vert,fragmentShader:Qt.shadow_frag}};Wn.physical={uniforms:Ye([Wn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Yt},clearcoatNormalScale:{value:new pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Yt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Yt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Yt},sheen:{value:0},sheenColor:{value:new Gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Yt},transmissionSamplerSize:{value:new pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Yt},attenuationDistance:{value:0},attenuationColor:{value:new Gt(0)},specularColor:{value:new Gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Yt},anisotropyVector:{value:new pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Yt}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag};var zo={r:0,b:0,g:0},Jm=new ue,Pu=new Yt;Pu.set(-1,0,0,0,1,0,0,0,1);function Km(i,t,e,n,s,r){let a=new Gt(0),o=s===!0?0:1,l,c,h=null,d=0,u=null,f=new WeakMap,_=null;function S(R){let w=R.isScene===!0?R.background:null;if(w&&w.isTexture){let m=w.mapping;(m===ti||m===mi||m===xr||m===vr)&&R.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=g(R):w=t.get(w)}return w}function g(R){let w=R.background,m=f.get(R);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},f.set(R,m));let b=R.backgroundBlurriness;if(m.texture!==w||m.version!==w.pmremVersion||m.blurriness!==b){let O=w.image;if(!(O&&(w.isCubeTexture===!0?O.length===6&&O.includes(void 0)===!1:O.height>0)))return null;_===null&&(_=new pc(i)),m.renderTarget=_.fromTexture(w,b,m.renderTarget),m.texture!==w&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),w.addEventListener("dispose",m.onTextureDispose),m.texture=w),m.version=w.pmremVersion,m.blurriness=b}return m.renderTarget.texture}function p(R){let w=!1,m=S(R);m===null?E(a,o):m&&m.isColor&&(E(m,1),w=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(R,w){let m=S(w);m&&m.isCubeTexture?(c===void 0&&(c=new Me(new En(1,1,1),new gn({name:"BackgroundCubeMaterial",uniforms:zi(Wn.backgroundCube.uniforms),vertexShader:Wn.backgroundCube.vertexShader,fragmentShader:Wn.backgroundCube.fragmentShader,side:Ve,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,O,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=m,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Jm.makeRotationFromEuler(w.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Pu),c.material.toneMapped=ie.getTransfer(m.colorSpace)!==ce,(h!==m||d!==m.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=m,d=m.version,u=i.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null)):m&&m.isTexture&&(l===void 0&&(l=new Me(new kn(2,2),new gn({name:"BackgroundMaterial",uniforms:zi(Wn.background.uniforms),vertexShader:Wn.background.vertexShader,fragmentShader:Wn.background.fragmentShader,side:pi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=m,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=ie.getTransfer(m.colorSpace)!==ce,m.matrixAutoUpdate===!0&&m.updateMatrix(),l.material.uniforms.uvTransform.value.copy(m.matrix),(h!==m||d!==m.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=m,d=m.version,u=i.toneMapping),l.layers.enableAll(),R.unshift(l,l.geometry,l.material,0,0,null))}function E(R,w){R.getRGB(zo,lc(i)),e.buffers.color.setClear(zo.r,zo.g,zo.b,w,r)}function A(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,_!==null&&(_.dispose(),_=null)}return{getClearColor:function(){return a},setClearColor:function(R,w=1){a.set(R),o=w,E(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(R){o=R,E(a,o)},render:p,addToRenderList:y,dispose:A}}function $m(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(N,G,D,V,H){let nt=!1,Y=d(N,V,D,G);r!==Y&&(r=Y,c(r.object)),nt=f(N,V,D,H),nt&&_(N,V,D,H),H!==null&&t.update(H,i.ELEMENT_ARRAY_BUFFER),(nt||a)&&(a=!1,A(N,G,D,V),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return i.createVertexArray()}function c(N){return i.bindVertexArray(N)}function h(N){return i.deleteVertexArray(N)}function d(N,G,D,V){let H=V.wireframe===!0,nt=n[G.id];nt===void 0&&(nt={},n[G.id]=nt);let Y=N.isInstancedMesh===!0?N.id:0,st=nt[Y];st===void 0&&(st={},nt[Y]=st);let j=st[D.id];j===void 0&&(j={},st[D.id]=j);let I=j[H];return I===void 0&&(I=u(l()),j[H]=I),I}function u(N){let G=[],D=[],V=[];for(let H=0;H<e;H++)G[H]=0,D[H]=0,V[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:D,attributeDivisors:V,object:N,attributes:{},index:null}}function f(N,G,D,V){let H=r.attributes,nt=G.attributes,Y=0,st=D.getAttributes();for(let j in st)if(st[j].location>=0){let tt=H[j],ct=nt[j];if(ct===void 0&&(j==="instanceMatrix"&&N.instanceMatrix&&(ct=N.instanceMatrix),j==="instanceColor"&&N.instanceColor&&(ct=N.instanceColor)),tt===void 0||tt.attribute!==ct||ct&&tt.data!==ct.data)return!0;Y++}return r.attributesNum!==Y||r.index!==V}function _(N,G,D,V){let H={},nt=G.attributes,Y=0,st=D.getAttributes();for(let j in st)if(st[j].location>=0){let tt=nt[j];tt===void 0&&(j==="instanceMatrix"&&N.instanceMatrix&&(tt=N.instanceMatrix),j==="instanceColor"&&N.instanceColor&&(tt=N.instanceColor));let ct={};ct.attribute=tt,tt&&tt.data&&(ct.data=tt.data),H[j]=ct,Y++}r.attributes=H,r.attributesNum=Y,r.index=V}function S(){let N=r.newAttributes;for(let G=0,D=N.length;G<D;G++)N[G]=0}function g(N){p(N,0)}function p(N,G){let D=r.newAttributes,V=r.enabledAttributes,H=r.attributeDivisors;D[N]=1,V[N]===0&&(i.enableVertexAttribArray(N),V[N]=1),H[N]!==G&&(i.vertexAttribDivisor(N,G),H[N]=G)}function y(){let N=r.newAttributes,G=r.enabledAttributes;for(let D=0,V=G.length;D<V;D++)G[D]!==N[D]&&(i.disableVertexAttribArray(D),G[D]=0)}function E(N,G,D,V,H,nt,Y){Y===!0?i.vertexAttribIPointer(N,G,D,H,nt):i.vertexAttribPointer(N,G,D,V,H,nt)}function A(N,G,D,V){S();let H=V.attributes,nt=D.getAttributes(),Y=G.defaultAttributeValues;for(let st in nt){let j=nt[st];if(j.location>=0){let I=H[st];if(I===void 0&&(st==="instanceMatrix"&&N.instanceMatrix&&(I=N.instanceMatrix),st==="instanceColor"&&N.instanceColor&&(I=N.instanceColor)),I!==void 0){let tt=I.normalized,ct=I.itemSize,xt=t.get(I);if(xt===void 0)continue;let K=xt.buffer,ht=xt.type,St=xt.bytesPerElement,yt=ht===i.INT||ht===i.UNSIGNED_INT||I.gpuType===to;if(I.isInterleavedBufferAttribute){let gt=I.data,Lt=gt.isInterleavedBuffer===!0?gt.stride:gt.itemSize,re=I.offset;if(gt.isInstancedInterleavedBuffer||gt.isInstancedBufferAttribute){for(let Ut=0;Ut<j.locationSize;Ut++)p(j.location+Ut,gt.meshPerAttribute);N.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=gt.meshPerAttribute*gt.count)}else for(let Ut=0;Ut<j.locationSize;Ut++)g(j.location+Ut);i.bindBuffer(i.ARRAY_BUFFER,K);for(let Ut=0;Ut<j.locationSize;Ut++)E(j.location+Ut,ct/j.locationSize,ht,tt,Lt*St,(re+ct/j.locationSize*Ut)*St,yt)}else{if(I.isInstancedBufferAttribute){for(let gt=0;gt<j.locationSize;gt++)p(j.location+gt,I.meshPerAttribute);N.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=I.meshPerAttribute*I.count)}else for(let gt=0;gt<j.locationSize;gt++)g(j.location+gt);i.bindBuffer(i.ARRAY_BUFFER,K);for(let gt=0;gt<j.locationSize;gt++)E(j.location+gt,ct/j.locationSize,ht,tt,ct*St,ct/j.locationSize*gt*St,yt)}}else if(Y!==void 0){let tt=Y[st];if(tt!==void 0)switch(tt.length){case 2:i.vertexAttrib2fv(j.location,tt);break;case 3:i.vertexAttrib3fv(j.location,tt);break;case 4:i.vertexAttrib4fv(j.location,tt);break;default:i.vertexAttrib1fv(j.location,tt)}}}}y()}function R(){O();for(let N in n){let G=n[N];for(let D in G){let V=G[D];for(let H in V){let nt=V[H];for(let Y in nt)h(nt[Y].object),delete nt[Y];delete V[H]}}delete n[N]}}function w(N){if(n[N.id]===void 0)return;let G=n[N.id];for(let D in G){let V=G[D];for(let H in V){let nt=V[H];for(let Y in nt)h(nt[Y].object),delete nt[Y];delete V[H]}}delete n[N.id]}function m(N){for(let G in n){let D=n[G];for(let V in D){let H=D[V];if(H[N.id]===void 0)continue;let nt=H[N.id];for(let Y in nt)h(nt[Y].object),delete nt[Y];delete H[N.id]}}}function b(N){for(let G in n){let D=n[G],V=N.isInstancedMesh===!0?N.id:0,H=D[V];if(H!==void 0){for(let nt in H){let Y=H[nt];for(let st in Y)h(Y[st].object),delete Y[st];delete H[nt]}delete D[V],Object.keys(D).length===0&&delete n[G]}}}function O(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:O,resetDefaultState:C,dispose:R,releaseStatesOfGeometry:w,releaseStatesOfObject:b,releaseStatesOfProgram:m,initAttributes:S,enableAttribute:g,disableUnusedAttributes:y}}function jm(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Qm(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let m=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(m){return!(m!==In&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(m){let b=m===Cn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(m!==en&&m!==dn&&!b&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(m){if(m==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Wt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Wt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Wt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),A=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:_,maxTextureSize:S,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:y,maxVaryings:E,maxFragmentUniforms:A,maxSamples:R,samples:w}}function tg(i){let t=this,e=null,n=0,s=!1,r=!1,a=new An,o=new Yt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let _=d.clippingPlanes,S=d.clipIntersection,g=d.clipShadows,p=i.get(d);if(!s||_===null||_.length===0||r&&!g)r?h(null):c();else{let y=r?0:n,E=y*4,A=p.clippingState||null;l.value=A,A=h(_,u,E,f);for(let R=0;R!==E;++R)A[R]=e[R];p.clippingState=A,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,_){let S=d!==null?d.length:0,g=null;if(S!==0){if(g=l.value,_!==!0||g===null){let p=f+S*4,y=u.matrixWorldInverse;o.getNormalMatrix(y),(g===null||g.length<p)&&(g=new Float32Array(p));for(let E=0,A=f;E!==S;++E,A+=4)a.copy(d[E]).applyMatrix4(y,o),a.normal.toArray(g,A),g[A+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=S,t.numIntersection=0,g}}var du=256,eg=3,ng=20,Lu=256,Du=16,ig=3,sg=new B,rg=new Gt,Ms=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Vo(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=sg}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,_=l.autoClearStencil,S=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,S===null&&(t.background=l.getClearColor(rg));let g=new ms(n,s,h);return g.position.copy(o),g.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=_,t.background=S,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(du,Bo(t))}_fromTexture(t,e){t.mapping===ti||t.mapping===mi?this._setSize(t.image.length===0?du:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Go(t,!1,!1),n=Math.log2(t)-eg;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Go(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=ag(),this._integrationMaterial=og());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Du);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-ig)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Lu*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=lg());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function ag(){return Ss("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Lu}u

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
	`)}function og(){return Ss("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Du}},`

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
	`)}function lg(){return Ss("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ng}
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
	`)}function cg(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===xr||f===vr)if(t.has(u)){let _=t.get(u).texture;return o(_,u.mapping)}else{let _=u.image;if(_&&_.height>0){let S=new Cr(_.height);return S.fromEquirectangularTexture(i,u),t.set(u,S),u.addEventListener("dispose",c),o(S.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,_=f===xr||f===vr,S=f===ti||f===mi;if(_||S){let g=e.get(u),p=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return n===null&&(n=new Ms(i)),g=_?n.fromEquirectangular(u,g):n.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),g.texture;if(g!==void 0)return g.texture;{let y=u.image;return _&&y&&y.height>0||S&&y&&l(y)?(n===null&&(n=new Ms(i)),g=_?n.fromEquirectangular(u):n.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function o(u,f){return f===xr?u.mapping=ti:f===vr&&(u.mapping=mi),u}function l(u){let f=0,_=6;for(let S=0;S<_;S++)u[S]!==void 0&&f++;return f===_}function c(u){let f=u.target;f.removeEventListener("dispose",c);let _=t.get(f);_!==void 0&&(t.delete(f),_.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let _=e.get(f);_!==void 0&&(e.delete(f),_.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function hg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&mn("WebGLRenderer: "+n+" extension not supported."),s}}}function ug(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(_=>delete s[_]);function o(_){l(_.target)}function l(_){_.index!==null&&t.remove(_.index);for(let g in _.attributes)t.remove(_.attributes[g]);_.removeEventListener("dispose",o),delete s[_.id],a.unregister(_);let S=r.get(_);S&&(t.remove(S),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,e.memory.geometries--}function c(_,S){return s[S.id]!==void 0||(S.addEventListener("dispose",o),s[S.id]=new WeakRef(S),a.register(S,S.id,S),e.memory.geometries++),S}function h(_){let S=_.attributes;for(let g in S)t.update(S[g],i.ARRAY_BUFFER)}function d(_){let S=_.index,g=_.attributes.position,p=0;if(g===void 0)return;let y=S!==null?S.count:g.count-1,E=g.count>=65535?Xs:Ws,A=new E(Math.ceil(y/3)*6,1),R=A.array;if(S!==null){let m=S.array;p=S.version;for(let b=0,O=0;b<y;b+=3){let C=m[b+0],N=m[b+1],G=m[b+2];R[O++]=C,R[O++]=N,R[O++]=N,R[O++]=G,R[O++]=G,R[O++]=C}}else{p=g.version;for(let m=0,b=0;m<y;m+=3){let O=m+0,C=m+1,N=m+2;R[b++]=O,R[b++]=C,R[b++]=C,R[b++]=N,R[b++]=N,R[b++]=O}}A.version=p;let w=r.get(_);w&&t.remove(w),r.set(_,A)}function u(_){let S=r.get(_);if(S){let g=_.index;g!==null&&S.version<g.version&&d(_)}else d(_);return r.get(_)}function f(){for(let _ in s){let S=s[_].deref();S!==void 0&&l(S)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function dg(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){i.drawElements(n,u,r,d*a),e.update(u,n,1)}function c(d,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,d*a,f),e.update(u,n,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let S=0;for(let g=0;g<f;g++)S+=u[g];e.update(S,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function fg(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Vt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function pg(i,t,e){let n=new WeakMap,s=new ge;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==d){let O=function(){m.dispose(),n.delete(o),o.removeEventListener("dispose",O)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,S=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],E=0;f===!0&&(E=1),_===!0&&(E=2),S===!0&&(E=3);let A=o.attributes.position.count*E,R=1;A>t.maxTextureSize&&(R=Math.ceil(A/t.maxTextureSize),A=t.maxTextureSize);let w=new Float32Array(A*R*4*d),m=new Gs(w,A,R,d);m.type=dn,m.needsUpdate=!0;let b=E*4;for(let C=0;C<d;C++){let N=g[C],G=p[C],D=y[C],V=A*R*4*C;for(let H=0;H<N.count;H++){let nt=H*b;f===!0&&(s.fromBufferAttribute(N,H),w[V+nt+0]=s.x,w[V+nt+1]=s.y,w[V+nt+2]=s.z,w[V+nt+3]=0),_===!0&&(s.fromBufferAttribute(G,H),w[V+nt+4]=s.x,w[V+nt+5]=s.y,w[V+nt+6]=s.z,w[V+nt+7]=0),S===!0&&(s.fromBufferAttribute(D,H),w[V+nt+8]=s.x,w[V+nt+9]=s.y,w[V+nt+10]=s.z,w[V+nt+11]=D.itemSize===4?s.w:1)}}u={count:d,texture:m,size:new pt(A,R)},n.set(o,u),o.addEventListener("dispose",O)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let S=0;S<c.length;S++)f+=c[S];let _=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function mg(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var gg={[Vl]:"LINEAR_TONE_MAPPING",[Gl]:"REINHARD_TONE_MAPPING",[Hl]:"CINEON_TONE_MAPPING",[Wl]:"ACES_FILMIC_TONE_MAPPING",[ql]:"AGX_TONE_MAPPING",[_r]:"NEUTRAL_TONE_MAPPING",[Xl]:"CUSTOM_TONE_MAPPING"};function _g(i,t,e,n,s,r){let a=new ln(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new $e;h.setAttribute("position",new he([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new he([0,2,0,0,2,0],2));let d=new Oa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Me(h,d),f=new dr(-1,1,1,-1,0,1),_=null,S=null,g=!1,p,y=null,E=[],A=!1,R=performance.now();this.setSize=function(w,m){a.setSize(w,m),o!==null&&o.setSize(w,m),l!==null&&l.setSize(w,m);for(let b=0;b<E.length;b++){let O=E[b];O.setSize&&O.setSize(w,m)}},this.setEffects=function(w){E=w,A=E.length>0&&E[0].isRenderPass===!0;let m=a.width,b=a.height;E.length>0&&o===null&&(o=new ln(m,b,{type:Cn,depthBuffer:!1,stencilBuffer:!1}),l=new ln(m,b,{type:Cn,depthBuffer:!1,stencilBuffer:!1}));let O=s===!0&&E.some(C=>C.needsDepthTexture===!0);O!==(a.depthTexture!==null)&&(O===!0&&c===null&&(c=new Qn(m,b),r===!0&&(c.format=Gn,c.type=Bi)),a.dispose(),a.depthTexture=O?c:null,a.resolveDepthBuffer=O,a.storeMultisampledDepthBuffer=O);for(let C=0;C<E.length;C++){let N=E[C];N.setSize&&N.setSize(m,b),O&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(c)}},this.begin=function(w,m){if(g||w.toneMapping===Vn&&E.length===0)return!1;if(y=m,m!==null){let b=m.width,O=m.height;(a.width!==b||a.height!==O)&&this.setSize(b,O)}return A===!1&&w.setRenderTarget(a),p=w.toneMapping,w.toneMapping=Vn,!0},this.hasRenderPass=function(){return A},this.end=function(w){w.toneMapping=p,g=!0;let m=performance.now(),b=(m-R)/1e3;R=m;let O=a,C=o;for(let N=0;N<E.length;N++){let G=E[N];G.enabled!==!1&&(G.render(w,C,O,b),G.needsSwap!==!1&&(O=C,C=C===o?l:o))}if(_!==w.outputColorSpace||S!==w.toneMapping){_=w.outputColorSpace,S=w.toneMapping,d.defines={},ie.getTransfer(_)===ce&&(d.defines.SRGB_TRANSFER="");let N=gg[S];N&&(d.defines[N]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=O.texture,w.setRenderTarget(y),w.render(u,f),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var Nu=new qe,Uu=new Qn(1,1),Fu=new Ks(1),Ou=new Gs,Bu=new Ca,zu=new Js,fu=[],pu=[],mu=new Float32Array(16),gu=new Float32Array(9),_u=new Float32Array(4);function bs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=fu[s];if(r===void 0&&(r=new Float32Array(s),fu[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Le(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function De(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Wo(i,t){let e=pu[t];e===void 0&&(e=new Int32Array(t),pu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function xg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function vg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;i.uniform2fv(this.addr,t),De(e,t)}}function yg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Le(e,t))return;i.uniform3fv(this.addr,t),De(e,t)}}function Mg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;i.uniform4fv(this.addr,t),De(e,t)}}function Sg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),De(e,t)}else{if(Le(e,n))return;_u.set(n),i.uniformMatrix2fv(this.addr,!1,_u),De(e,n)}}function bg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),De(e,t)}else{if(Le(e,n))return;gu.set(n),i.uniformMatrix3fv(this.addr,!1,gu),De(e,n)}}function wg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),De(e,t)}else{if(Le(e,n))return;mu.set(n),i.uniformMatrix4fv(this.addr,!1,mu),De(e,n)}}function Ag(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Tg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;i.uniform2iv(this.addr,t),De(e,t)}}function Eg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;i.uniform3iv(this.addr,t),De(e,t)}}function Rg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;i.uniform4iv(this.addr,t),De(e,t)}}function Cg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Ig(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;i.uniform2uiv(this.addr,t),De(e,t)}}function Pg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;i.uniform3uiv(this.addr,t),De(e,t)}}function Lg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;i.uniform4uiv(this.addr,t),De(e,t)}}function Xo(i){return i.version===0&&(i.compareFunction=ic,i.needsUpdate=!0),i}function Dg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Xo(Uu):r=Nu,e.setTexture2D(t||r,s)}function Ng(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Bu,s)}function Ug(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Xo(Fu):r=zu,e.setTextureCube(t||r,s)}function Fg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Ou,s)}function Og(i){switch(i){case 5126:return xg;case 35664:return vg;case 35665:return yg;case 35666:return Mg;case 35674:return Sg;case 35675:return bg;case 35676:return wg;case 5124:case 35670:return Ag;case 35667:case 35671:return Tg;case 35668:case 35672:return Eg;case 35669:case 35673:return Rg;case 5125:return Cg;case 36294:return Ig;case 36295:return Pg;case 36296:return Lg;case 35678:case 36198:case 36298:case 36306:case 35682:return Dg;case 35679:case 36299:case 36307:return Ng;case 35680:case 36300:case 36308:case 36293:return Ug;case 36289:case 36303:case 36311:case 36292:return Fg}}function Bg(i,t){i.uniform1fv(this.addr,t)}function zg(i,t){let e=bs(t,this.size,2);i.uniform2fv(this.addr,e)}function kg(i,t){let e=bs(t,this.size,3);i.uniform3fv(this.addr,e)}function Vg(i,t){let e=bs(t,this.size,4);i.uniform4fv(this.addr,e)}function Gg(i,t){let e=bs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Hg(i,t){let e=bs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Wg(i,t){let e=bs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Xg(i,t){i.uniform1iv(this.addr,t)}function qg(i,t){i.uniform2iv(this.addr,t)}function Yg(i,t){i.uniform3iv(this.addr,t)}function Zg(i,t){i.uniform4iv(this.addr,t)}function Jg(i,t){i.uniform1uiv(this.addr,t)}function Kg(i,t){i.uniform2uiv(this.addr,t)}function $g(i,t){i.uniform3uiv(this.addr,t)}function jg(i,t){i.uniform4uiv(this.addr,t)}function Qg(i,t,e){let n=this.cache,s=t.length,r=Wo(e,s);Le(n,r)||(i.uniform1iv(this.addr,r),De(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Xo(Uu):a=Nu;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function t0(i,t,e){let n=this.cache,s=t.length,r=Wo(e,s);Le(n,r)||(i.uniform1iv(this.addr,r),De(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Bu,r[a])}function e0(i,t,e){let n=this.cache,s=t.length,r=Wo(e,s);Le(n,r)||(i.uniform1iv(this.addr,r),De(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Xo(Fu):a=zu;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function n0(i,t,e){let n=this.cache,s=t.length,r=Wo(e,s);Le(n,r)||(i.uniform1iv(this.addr,r),De(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Ou,r[a])}function i0(i){switch(i){case 5126:return Bg;case 35664:return zg;case 35665:return kg;case 35666:return Vg;case 35674:return Gg;case 35675:return Hg;case 35676:return Wg;case 5124:case 35670:return Xg;case 35667:case 35671:return qg;case 35668:case 35672:return Yg;case 35669:case 35673:return Zg;case 5125:return Jg;case 36294:return Kg;case 36295:return $g;case 36296:return jg;case 35678:case 36198:case 36298:case 36306:case 35682:return Qg;case 35679:case 36299:case 36307:return t0;case 35680:case 36300:case 36308:case 36293:return e0;case 36289:case 36303:case 36311:case 36292:return n0}}var mc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Og(e.type)}},gc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=i0(e.type)}},_c=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},dc=/(\w+)(\])?(\[|\.)?/g;function xu(i,t){i.seq.push(t),i.map[t.id]=t}function s0(i,t,e){let n=i.name,s=n.length;for(dc.lastIndex=0;;){let r=dc.exec(n),a=dc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){xu(e,c===void 0?new mc(o,i,t):new gc(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new _c(o),xu(e,d)),e=d}}}var ys=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);s0(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function vu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var r0=37297,a0=0;function o0(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var yu=new Yt;function l0(i){ie._getMatrix(yu,ie.workingColorSpace,i);let t=`mat3( ${yu.elements.map(e=>e.toFixed(4))} )`;switch(ie.getTransfer(i)){case Vs:return[t,"LinearTransferOETF"];case ce:return[t,"sRGBTransferOETF"];default:return Wt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Mu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+o0(i.getShaderSource(t),o)}else return r}function c0(i,t){let e=l0(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var h0={[Vl]:"Linear",[Gl]:"Reinhard",[Hl]:"Cineon",[Wl]:"ACESFilmic",[ql]:"AgX",[_r]:"Neutral",[Xl]:"Custom"};function u0(i,t){let e=h0[t];return e===void 0?(Wt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ko=new B;function d0(){ie.getLuminanceCoefficients(ko);let i=ko.x.toFixed(4),t=ko.y.toFixed(4),e=ko.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function f0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Rr).join(`
`)}function p0(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function m0(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Rr(i){return i!==""}function Su(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function bu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var g0=/^[ \t]*#include +<([\w\d./]+)>/gm;function xc(i){return i.replace(g0,_0)}function _0(i,t){let e=Qt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return xc(e)}var x0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wu(i){return i.replace(x0,v0)}function v0(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Au(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var y0={[mr]:"SHADOWMAP_TYPE_PCF",[gs]:"SHADOWMAP_TYPE_VSM"};function M0(i){return y0[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var S0={[mi]:"ENVMAP_MODE_REFRACTION"};function b0(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":S0[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var w0={[ja]:"ENVMAP_BLENDING_MULTIPLY",[zh]:"ENVMAP_BLENDING_MIX",[kh]:"ENVMAP_BLENDING_ADD"};function A0(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":w0[i.combine]||"ENVMAP_BLENDING_NONE"}function T0(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=M0(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=b0(e),d=A0(e),u=f0(e),f=p0(r),_=s.createProgram(),S,g,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(S=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Rr).join(`
`),S.length>0&&(S+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Rr).join(`
`),g.length>0&&(g+=`
`)):(S=[Au(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Rr).join(`
`),g=[Au(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Vn?"#define TONE_MAPPING":"",e.toneMapping!==Vn?Qt.tonemapping_pars_fragment:"",e.toneMapping!==Vn?u0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Qt.colorspace_pars_fragment,c0("linearToOutputTexel",e.outputColorSpace),d0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Rr).join(`
`)),a=xc(a),a=Su(a,e),a=bu(a,e),o=xc(o),o=Su(o,e),o=bu(o,e),a=wu(a),o=wu(o),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,S=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,g=["#define varying in",e.glslVersion===sc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===sc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let y=p+S+a,E=p+g+o,A=vu(s,s.VERTEX_SHADER,y),R=vu(s,s.FRAGMENT_SHADER,E);s.attachShader(_,A),s.attachShader(_,R),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function w(C){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(_)||"",G=s.getShaderInfoLog(A)||"",D=s.getShaderInfoLog(R)||"",V=N.trim(),H=G.trim(),nt=D.trim(),Y=!0,st=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(Y=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,A,R);else{let j=Mu(s,A,"vertex"),I=Mu(s,R,"fragment");Vt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+V+`
`+j+`
`+I)}else V!==""?Wt("WebGLProgram: Program Info Log:",V):(H===""||nt==="")&&(st=!1);st&&(C.diagnostics={runnable:Y,programLog:V,vertexShader:{log:H,prefix:S},fragmentShader:{log:nt,prefix:g}})}s.deleteShader(A),s.deleteShader(R),m=new ys(s,_),b=m0(s,_)}let m;this.getUniforms=function(){return m===void 0&&w(this),m};let b;this.getAttributes=function(){return b===void 0&&w(this),b};let O=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return O===!1&&(O=s.getProgramParameter(_,r0)),O},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=a0++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=A,this.fragmentShader=R,this}var E0=0,vc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new yc(t),e.set(t,n)),n}},yc=class{constructor(t){this.id=E0++,this.code=t,this.usedTimes=0}};function R0(i){return i===gi||i===wr||i===Ar}function C0(i,t,e,n,s,r){let a=new ls,o=new vc,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(m){return l.add(m),m===0?"uv":`uv${m}`}function _(m,b,O,C,N,G){let D=C.fog,V=N.geometry,H=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?C.environment:null,nt=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,Y=t.get(m.envMap||H,nt),st=u[m.type],j=n.precision;m.precision!==null&&(j=n.getMaxPrecision(m.precision),j!==m.precision&&Wt("WebGLProgram.getParameters:",m.precision,"not supported, using",j,"instead."));let I=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,tt=I!==void 0?I.length:0,ct=0;V.morphAttributes.position!==void 0&&(ct=1),V.morphAttributes.normal!==void 0&&(ct=2),V.morphAttributes.color!==void 0&&(ct=3);let xt,K,ht,St;if(st){let ft=Wn[st];xt=ft.vertexShader,K=ft.fragmentShader}else{xt=m.vertexShader,K=m.fragmentShader;let ft=o.getVertexShaderStage(m),kt=o.getFragmentShaderStage(m);o.update(m,ft,kt),ht=ft.id,St=kt.id}let yt=i.getRenderTarget(),gt=i.state.buffers.depth.getReversed(),Lt=N.isInstancedMesh===!0,re=N.isBatchedMesh===!0,Ut=!!m.map,Ht=!!m.matcap,Zt=!!Y,ot=Zt&&Y.isPMREMTexture===!0,Mt=!!m.aoMap,_t=!!m.lightMap,Pt=!!m.bumpMap&&m.wireframe===!1,bt=!!m.normalMap,Xt=!!m.displacementMap,Ft=!!m.emissiveMap,Jt=!!m.metalnessMap,Kt=!!m.roughnessMap,ee=m.anisotropy>0,U=m.clearcoat>0,Se=m.diffuseRoughness>0,$t=m.dispersion>0,le=m.retroreflectivity>0,vt=m.iridescence>0,xe=m.sheen>0,Bt=m.transmission>0,z=ee&&!!m.anisotropyMap,v=U&&!!m.clearcoatMap,x=U&&!!m.clearcoatNormalMap,P=U&&!!m.clearcoatRoughnessMap,Z=Se&&!!m.diffuseRoughnessMap,X=vt&&!!m.iridescenceMap,et=vt&&!!m.iridescenceThicknessMap,it=xe&&!!m.sheenColorMap,k=xe&&!!m.sheenRoughnessMap,W=!!m.specularMap,lt=!!m.specularColorMap,ut=!!m.specularIntensityMap,T=Bt&&!!m.transmissionMap,L=Bt&&!!m.thicknessMap,$=!!m.gradientMap,rt=!!m.alphaMap,mt=m.alphaTest>0,dt=!!m.alphaHash,Ct=!!m.extensions,at=Vn;m.toneMapped&&(yt===null||yt.isXRRenderTarget===!0)&&(at=i.toneMapping);let Et=ot?Y.isCompressedCubeTexture?Y.image[0].mipmaps:Y.mipmaps:null,wt={shaderID:st,shaderType:m.type,shaderName:m.name,vertexShader:xt,fragmentShader:K,defines:m.defines,customVertexShaderID:ht,customFragmentShaderID:St,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:j,batching:re,batchingColor:re&&N._colorsTexture!==null,instancing:Lt,instancingColor:Lt&&N.instanceColor!==null,instancingMorph:Lt&&N.morphTexture!==null,outputColorSpace:yt===null?i.outputColorSpace:yt.isXRRenderTarget===!0?yt.texture.colorSpace:ie.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:Ut,matcap:Ht,envMap:Zt,envMapMode:Zt&&Y.mapping,envMapPMREM:ot,envMapMaxLod:ot?Et.length-1:null,envMapSize:ot?Et[0].width:null,aoMap:Mt,lightMap:_t,bumpMap:Pt,normalMap:bt,displacementMap:Xt,emissiveMap:Ft,normalMapObjectSpace:bt&&m.normalMapType===Hh,normalMapTangentSpace:bt&&m.normalMapType===Tr,packedNormalMap:bt&&m.normalMapType===Tr&&R0(m.normalMap.format),metalnessMap:Jt,roughnessMap:Kt,anisotropy:ee,anisotropyMap:z,clearcoat:U,clearcoatMap:v,clearcoatNormalMap:x,clearcoatRoughnessMap:P,diffuseRoughness:Se,diffuseRoughnessMap:Z,dispersion:$t,retroreflection:le,iridescence:vt,iridescenceMap:X,iridescenceThicknessMap:et,sheen:xe,sheenColorMap:it,sheenRoughnessMap:k,specularMap:W,specularColorMap:lt,specularIntensityMap:ut,transmission:Bt,transmissionMap:T,thicknessMap:L,gradientMap:$,opaque:m.transparent===!1&&m.blending===_s&&m.alphaToCoverage===!1,alphaMap:rt,alphaTest:mt,alphaHash:dt,combine:m.combine,mapUv:Ut&&f(m.map.channel),aoMapUv:Mt&&f(m.aoMap.channel),lightMapUv:_t&&f(m.lightMap.channel),bumpMapUv:Pt&&f(m.bumpMap.channel),normalMapUv:bt&&f(m.normalMap.channel),displacementMapUv:Xt&&f(m.displacementMap.channel),emissiveMapUv:Ft&&f(m.emissiveMap.channel),metalnessMapUv:Jt&&f(m.metalnessMap.channel),roughnessMapUv:Kt&&f(m.roughnessMap.channel),anisotropyMapUv:z&&f(m.anisotropyMap.channel),clearcoatMapUv:v&&f(m.clearcoatMap.channel),clearcoatNormalMapUv:x&&f(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:P&&f(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Z&&f(m.diffuseRoughnessMap.channel),iridescenceMapUv:X&&f(m.iridescenceMap.channel),iridescenceThicknessMapUv:et&&f(m.iridescenceThicknessMap.channel),sheenColorMapUv:it&&f(m.sheenColorMap.channel),sheenRoughnessMapUv:k&&f(m.sheenRoughnessMap.channel),specularMapUv:W&&f(m.specularMap.channel),specularColorMapUv:lt&&f(m.specularColorMap.channel),specularIntensityMapUv:ut&&f(m.specularIntensityMap.channel),transmissionMapUv:T&&f(m.transmissionMap.channel),thicknessMapUv:L&&f(m.thicknessMap.channel),alphaMapUv:rt&&f(m.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(bt||ee),vertexNormals:!!V.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!V.attributes.uv&&(Ut||rt),fog:!!D,useFog:m.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||V.attributes.normal===void 0&&bt===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:gt,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:V.attributes.position!==void 0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:tt,morphTextureStride:ct,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:G.filter(ft=>ft.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:i.shadowMap.enabled&&O.length>0,shadowMapType:i.shadowMap.type,toneMapping:at,decodeVideoTexture:Ut&&m.map.isVideoTexture===!0&&ie.getTransfer(m.map.colorSpace)===ce,decodeVideoTextureEmissive:Ft&&m.emissiveMap.isVideoTexture===!0&&ie.getTransfer(m.emissiveMap.colorSpace)===ce,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===Re,flipSided:m.side===Ve,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:Ct&&m.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ct&&m.extensions.multiDraw===!0||re)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return wt.vertexUv1s=l.has(1),wt.vertexUv2s=l.has(2),wt.vertexUv3s=l.has(3),l.clear(),wt}function S(m){let b=[];if(m.shaderID?b.push(m.shaderID):(b.push(m.customVertexShaderID),b.push(m.customFragmentShaderID)),m.defines!==void 0)for(let O in m.defines)b.push(O),b.push(m.defines[O]);return m.isRawShaderMaterial===!1&&(g(b,m),p(b,m)),b.push(m.customProgramCacheKey),b.join()}function g(m,b){m.push(b.precision),m.push(b.outputColorSpace),m.push(b.envMapMode),m.push(b.envMapPMREM),m.push(b.envMapMaxLod),m.push(b.envMapSize),m.push(b.mapUv),m.push(b.alphaMapUv),m.push(b.lightMapUv),m.push(b.aoMapUv),m.push(b.bumpMapUv),m.push(b.normalMapUv),m.push(b.displacementMapUv),m.push(b.emissiveMapUv),m.push(b.metalnessMapUv),m.push(b.roughnessMapUv),m.push(b.anisotropyMapUv),m.push(b.clearcoatMapUv),m.push(b.clearcoatNormalMapUv),m.push(b.clearcoatRoughnessMapUv),m.push(b.diffuseRoughnessMapUv),m.push(b.iridescenceMapUv),m.push(b.iridescenceThicknessMapUv),m.push(b.sheenColorMapUv),m.push(b.sheenRoughnessMapUv),m.push(b.specularMapUv),m.push(b.specularColorMapUv),m.push(b.specularIntensityMapUv),m.push(b.transmissionMapUv),m.push(b.thicknessMapUv),m.push(b.combine),m.push(b.fogExp2),m.push(b.sizeAttenuation),m.push(b.morphTargetsCount),m.push(b.numSunLights),m.push(b.numDirLights),m.push(b.numPointLights),m.push(b.numSpotLights),m.push(b.numSpotLightMaps),m.push(b.numHemiLights),m.push(b.numRectAreaLights),m.push(b.numSunLightShadows),m.push(b.numDirLightShadows),m.push(b.numPointLightShadows),m.push(b.numSpotLightShadows),m.push(b.numSpotLightShadowsWithMaps),m.push(b.numLightProbeGrids),m.push(b.shadowMapType),m.push(b.toneMapping),m.push(b.numClippingPlanes),m.push(b.numClipIntersection),m.push(b.depthPacking)}function p(m,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),m.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),m.push(a.mask)}function y(m){let b=u[m.type],O;if(b){let C=Wn[b];O=au.clone(C.uniforms)}else O=m.uniforms;return O}function E(m,b){let O=h.get(b);return O!==void 0?++O.usedTimes:(O=new T0(i,b,m,s),c.push(O),h.set(b,O)),O}function A(m){if(--m.usedTimes===0){let b=c.indexOf(m);c[b]=c[c.length-1],c.pop(),h.delete(m.cacheKey),m.destroy()}}function R(m){o.remove(m)}function w(){o.dispose()}return{getParameters:_,getProgramCacheKey:S,getUniforms:y,acquireProgram:E,releaseProgram:A,releaseShaderCache:R,programs:c,dispose:w}}function I0(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function P0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Tu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Eu(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,_,S,g,p){let y=i[t];return y===void 0?(y={id:u.id,object:u,geometry:f,material:_,materialVariant:a(u),groupOrder:S,renderOrder:u.renderOrder,z:g,group:p},i[t]=y):(y.id=u.id,y.object=u,y.geometry=f,y.material=_,y.materialVariant=a(u),y.groupOrder=S,y.renderOrder=u.renderOrder,y.z=g,y.group=p),t++,y}function l(u,f,_,S,g,p,y){y.reversedDepth===!0&&(g=-g);let E=o(u,f,_,S,g,p);_.transmission>0?n.push(E):_.transparent===!0?s.push(E):e.push(E)}function c(u,f,_,S,g,p){let y=o(u,f,_,S,g,p);_.transmission>0?n.unshift(y):_.transparent===!0?s.unshift(y):e.unshift(y)}function h(u,f){e.length>1&&e.sort(u||P0),n.length>1&&n.sort(f||Tu),s.length>1&&s.sort(f||Tu)}function d(){for(let u=t,f=i.length;u<f;u++){let _=i[u];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function L0(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Eu,i.set(n,[a])):s>=r.length?(a=new Eu,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function D0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new B,color:new Gt};break;case"SpotLight":e={position:new B,direction:new B,color:new Gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new Gt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new Gt,groundColor:new Gt};break;case"RectAreaLight":e={color:new Gt,position:new B,halfWidth:new B,halfHeight:new B};break}return i[t.id]=e,e}}}function N0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var U0=0;function F0(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function O0(i){let t=new D0,e=N0(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new B,r=new ue,a=new ue;function o(c){let h=0,d=0,u=0,f=0,_=0,S=0,g=0,p=0,y=0,E=0,A=0,R=0,w=0,m=0,b=0,O=0;c.sort(F0);for(let N=0,G=c.length;N<G;N++){let D=c[N],V=D.color,H=D.intensity,nt=D.distance,Y=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===gi?Y=D.shadow.map.texture:Y=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=V.r*H,d+=V.g*H,u+=V.b*H;else if(D.isSunLight){let st=t.get(D);if(st.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let j=D.shadow,I=e.get(D);I.shadowIntensity=j.intensity,I.shadowBias=j.bias,I.shadowNormalBias=j.normalBias,I.shadowRadius=j.radius,I.shadowMapSize.copy(j.mapSize).multiply(j.getFrameExtents()),n.sunShadow[_]=I,n.sunShadowMap[_]=Y;let tt=j.getViewportCount();for(let ct=0;ct<tt;ct++)n.sunShadowMatrix[S+ct]=j.getMatrix(ct),n.sunShadowCascade[S+ct]=j._cascadeData[ct];S+=tt,_++}n.sun[f]=st,f++}else if(D.isDirectionalLight){let st=t.get(D);if(st.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let j=D.shadow,I=e.get(D);I.shadowIntensity=j.intensity,I.shadowBias=j.bias,I.shadowNormalBias=j.normalBias,I.shadowRadius=j.radius,I.shadowMapSize=j.mapSize,n.directionalShadow[g]=I,n.directionalShadowMap[g]=Y,n.directionalShadowMatrix[g]=D.shadow.matrix,R++}n.directional[g]=st,g++}else if(D.isSpotLight){let st=t.get(D);st.position.setFromMatrixPosition(D.matrixWorld),st.color.copy(V).multiplyScalar(H),st.distance=nt,st.coneCos=Math.cos(D.angle),st.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),st.decay=D.decay,n.spot[y]=st;let j=D.shadow;if(D.map&&(n.spotLightMap[b]=D.map,b++,j.updateMatrices(D),D.castShadow&&O++),n.spotLightMatrix[y]=j.matrix,D.castShadow){let I=e.get(D);I.shadowIntensity=j.intensity,I.shadowBias=j.bias,I.shadowNormalBias=j.normalBias,I.shadowRadius=j.radius,I.shadowMapSize=j.mapSize,n.spotShadow[y]=I,n.spotShadowMap[y]=Y,m++}y++}else if(D.isRectAreaLight){let st=t.get(D);st.color.copy(V).multiplyScalar(H),st.halfWidth.set(D.width*.5,0,0),st.halfHeight.set(0,D.height*.5,0),n.rectArea[E]=st,E++}else if(D.isPointLight){let st=t.get(D);if(st.color.copy(D.color).multiplyScalar(D.intensity),st.distance=D.distance,st.decay=D.decay,D.castShadow){let j=D.shadow,I=e.get(D);I.shadowIntensity=j.intensity,I.shadowBias=j.bias,I.shadowNormalBias=j.normalBias,I.shadowRadius=j.radius,I.shadowMapSize=j.mapSize,I.shadowCameraNear=j.camera.near,I.shadowCameraFar=j.camera.far,n.pointShadow[p]=I,n.pointShadowMap[p]=Y,n.pointShadowMatrix[p]=D.shadow.matrix,w++}n.point[p]=st,p++}else if(D.isHemisphereLight){let st=t.get(D);st.skyColor.copy(D.color).multiplyScalar(H),st.groundColor.copy(D.groundColor).multiplyScalar(H),n.hemi[A]=st,A++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Rt.LTC_FLOAT_1,n.rectAreaLTC2=Rt.LTC_FLOAT_2):(n.rectAreaLTC1=Rt.LTC_HALF_1,n.rectAreaLTC2=Rt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let C=n.hash;(C.sunLength!==f||C.directionalLength!==g||C.pointLength!==p||C.spotLength!==y||C.rectAreaLength!==E||C.hemiLength!==A||C.numSunShadows!==_||C.numDirectionalShadows!==R||C.numPointShadows!==w||C.numSpotShadows!==m||C.numSpotMaps!==b)&&(n.sun.length=f,n.directional.length=g,n.spot.length=y,n.rectArea.length=E,n.point.length=p,n.hemi.length=A,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=S,n.sunShadowCascade.length=S,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.directionalShadowMatrix.length=R,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=m,n.spotShadowMap.length=m,n.spotLightMatrix.length=m+b-O,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=O,C.sunLength=f,C.directionalLength=g,C.pointLength=p,C.spotLength=y,C.rectAreaLength=E,C.hemiLength=A,C.numSunShadows=_,C.numDirectionalShadows=R,C.numPointShadows=w,C.numSpotShadows=m,C.numSpotMaps=b,n.version=U0++)}function l(c,h){let d=0,u=0,f=0,_=0,S=0,g=0,p=h.matrixWorldInverse;for(let y=0,E=c.length;y<E;y++){let A=c[y];if(A.isSunLight){let R=n.sun[d];R.direction.setFromMatrixPosition(A.matrixWorld),R.direction.transformDirection(p),d++}else if(A.isDirectionalLight){let R=n.directional[u];R.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(p),u++}else if(A.isSpotLight){let R=n.spot[_];R.position.setFromMatrixPosition(A.matrixWorld),R.position.applyMatrix4(p),R.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(p),_++}else if(A.isRectAreaLight){let R=n.rectArea[S];R.position.setFromMatrixPosition(A.matrixWorld),R.position.applyMatrix4(p),a.identity(),r.copy(A.matrixWorld),r.premultiply(p),a.extractRotation(r),R.halfWidth.set(A.width*.5,0,0),R.halfHeight.set(0,A.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),S++}else if(A.isPointLight){let R=n.point[f];R.position.setFromMatrixPosition(A.matrixWorld),R.position.applyMatrix4(p),f++}else if(A.isHemisphereLight){let R=n.hemi[g];R.direction.setFromMatrixPosition(A.matrixWorld),R.direction.transformDirection(p),g++}}}return{setup:o,setupView:l,state:n}}function Ru(i){let t=new O0(i),e=[],n=[],s=[];function r(d){h.camera=d,e.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){n.push(d)}function l(){t.setup(e),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function B0(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Ru(i),t.set(s,[o])):r>=a.length?(o=new Ru(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var z0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,k0=`uniform sampler2D shadow_pass;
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
}`,V0=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],G0=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],Cu=new ue,Er=new B,fc=new B;function H0(i,t,e){let n=new hi,s=new pt,r=new pt,a=new ge,o=new Ba,l=new za,c={},h=e.maxTextureSize,d={[pi]:Ve,[Ve]:pi,[Re]:Re},u=new gn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pt},radius:{value:4}},vertexShader:z0,fragmentShader:k0}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let _=new $e;_.setAttribute("position",new Tn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new Me(_,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=mr;let p=this.type;this.render=function(w,m,b){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;this.type===yh&&(Wt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=mr);let O=i.getRenderTarget(),C=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),G=i.state;G.setBlending(Ui),G.buffers.depth.getReversed()===!0?G.buffers.color.setClear(0,0,0,0):G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let D=p!==this.type;D&&m.traverse(function(V){V.material&&(Array.isArray(V.material)?V.material.forEach(H=>H.needsUpdate=!0):V.material.needsUpdate=!0)});for(let V=0,H=w.length;V<H;V++){let nt=w[V],Y=nt.shadow;if(Y===void 0){Wt("WebGLShadowMap:",nt,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;s.copy(Y.mapSize);let st=Y.getFrameExtents();s.multiply(st),r.copy(Y.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/st.x),s.x=r.x*st.x,Y.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/st.y),s.y=r.y*st.y,Y.mapSize.y=r.y));let j=i.state.buffers.depth.getReversed();if(Y.camera._reversedDepth=j,Y.map===null||D===!0){if(Y.map!==null&&(Y.map.depthTexture!==null&&(Y.map.depthTexture.dispose(),Y.map.depthTexture=null),Y.map.dispose()),this.type===gs){if(nt.isPointLight){Wt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Y.map=new ln(s.x,s.y,{format:gi,type:Cn,minFilter:Ke,magFilter:Ke,generateMipmaps:!1}),Y.map.texture.name=nt.name+".shadowMap",Y.map.depthTexture=new Qn(s.x,s.y,dn),Y.map.depthTexture.name=nt.name+".shadowMapDepth",Y.map.depthTexture.format=Un,Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=Ae,Y.map.depthTexture.magFilter=Ae}else nt.isPointLight?(Y.map=new Cr(s.x),Y.map.depthTexture=new Ks(s.x,Rn)):(Y.map=new ln(s.x,s.y),Y.map.depthTexture=new Qn(s.x,s.y,Rn)),Y.map.depthTexture.name=nt.name+".shadowMap",Y.map.depthTexture.format=Un,this.type===mr?(Y.map.depthTexture.compareFunction=j?nc:ec,Y.map.depthTexture.minFilter=Ke,Y.map.depthTexture.magFilter=Ke):(Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=Ae,Y.map.depthTexture.magFilter=Ae);Y.camera.updateProjectionMatrix()}Y.map.isWebGLCubeRenderTarget!==!0&&(Y.map.width!==s.x||Y.map.height!==s.y)&&Y.map.setSize(s.x,s.y);let I=Y.map.isWebGLCubeRenderTarget?6:Y.getViewportCount();nt.isPointLight!==!0&&Y.updateMatrices(nt,b);let tt=(Y.camera.layers.mask&4294967294)!==0?Y.camera.layers:b.layers;for(let ct=0;ct<I;ct++){let xt=Y.getCamera(ct);if(nt.isPointLight){let K=Y.camera,ht=Y.matrix,St=nt.distance||K.far;St!==K.far&&(K.far=St,K.updateProjectionMatrix()),Er.setFromMatrixPosition(nt.matrixWorld),K.position.copy(Er),fc.copy(K.position),fc.add(V0[ct]),K.up.copy(G0[ct]),K.lookAt(fc),K.updateMatrixWorld(),ht.makeTranslation(-Er.x,-Er.y,-Er.z),Cu.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),Y._frustum.setFromProjectionMatrix(Cu,K.coordinateSystem,K.reversedDepth)}if(Y.map.isWebGLCubeRenderTarget)i.setRenderTarget(Y.map,ct),i.clear();else{ct===0&&(i.setRenderTarget(Y.map),i.clear());let K=Y.getViewport(ct);a.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),G.viewport(a)}n=Y.getFrustum(ct),A(m,b,xt,nt,tt,this.type)}Y.isPointLightShadow!==!0&&this.type===gs&&y(Y,b),Y.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(O,C,N)};function y(w,m){let b=t.update(S);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null?w.mapPass=new ln(s.x,s.y,{format:gi,type:Cn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),u.uniforms.shadow_pass.value=w.map.depthTexture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(m,null,b,u,S,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(m,null,b,f,S,null)}function E(w,m,b,O){let C=null,N=b.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(N!==void 0)C=N;else if(C=b.isPointLight===!0?l:o,i.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let G=C.uuid,D=m.uuid,V=c[G];V===void 0&&(V={},c[G]=V);let H=V[D];H===void 0&&(H=C.clone(),V[D]=H,m.addEventListener("dispose",R)),C=H}if(C.visible=m.visible,C.wireframe=m.wireframe,O===gs?C.side=m.shadowSide!==null?m.shadowSide:m.side:C.side=m.shadowSide!==null?m.shadowSide:d[m.side],C.alphaMap=m.alphaMap,C.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,C.map=m.map,C.clipShadows=m.clipShadows,C.clippingPlanes=m.clippingPlanes,C.clipIntersection=m.clipIntersection,C.displacementMap=m.displacementMap,C.displacementScale=m.displacementScale,C.displacementBias=m.displacementBias,C.wireframeLinewidth=m.wireframeLinewidth,C.linewidth=m.linewidth,b.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let G=i.properties.get(C);G.light=b}return C}function A(w,m,b,O,C,N){if(w.visible===!1)return;if(w.layers.test(C)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&N===gs)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,w.matrixWorld);let V=t.update(w),H=w.material;if(Array.isArray(H)){let nt=V.groups;for(let Y=0,st=nt.length;Y<st;Y++){let j=nt[Y],I=H[j.materialIndex];if(I&&I.visible){let tt=E(w,I,O,N);w.onBeforeShadow(i,w,m,b,V,tt,j),i.renderBufferDirect(b,null,V,tt,w,j),w.onAfterShadow(i,w,m,b,V,tt,j)}}}else if(H.visible){let nt=E(w,H,O,N);w.onBeforeShadow(i,w,m,b,V,nt,null),i.renderBufferDirect(b,null,V,nt,w,null),w.onAfterShadow(i,w,m,b,V,nt,null)}}let D=w.children;for(let V=0,H=D.length;V<H;V++)A(D[V],m,b,O,C,N)}function R(w){w.target.removeEventListener("dispose",R);for(let b in c){let O=c[b],C=w.target.uuid;C in O&&(O[C].dispose(),delete O[C])}}}function W0(i,t){function e(){let T=!1,L=new ge,$=null,rt=new ge(0,0,0,0);return{setMask:function(mt){$!==mt&&!T&&(i.colorMask(mt,mt,mt,mt),$=mt)},setLocked:function(mt){T=mt},setClear:function(mt,dt,Ct,at,Et){Et===!0&&(mt*=at,dt*=at,Ct*=at),L.set(mt,dt,Ct,at),rt.equals(L)===!1&&(i.clearColor(mt,dt,Ct,at),rt.copy(L))},reset:function(){T=!1,$=null,rt.set(-1,0,0,0)}}}function n(){let T=!1,L=!1,$=null,rt=null,mt=null;return{setReversed:function(dt){if(L!==dt){let Ct=t.get("EXT_clip_control");dt?Ct.clipControlEXT(Ct.LOWER_LEFT_EXT,Ct.ZERO_TO_ONE_EXT):Ct.clipControlEXT(Ct.LOWER_LEFT_EXT,Ct.NEGATIVE_ONE_TO_ONE_EXT),L=dt;let at=mt;mt=null,this.setClear(at)}},getReversed:function(){return L},setTest:function(dt){dt?gt(i.DEPTH_TEST):Lt(i.DEPTH_TEST)},setMask:function(dt){$!==dt&&!T&&(i.depthMask(dt),$=dt)},setFunc:function(dt){if(L&&(dt=tu[dt]),rt!==dt){switch(dt){case ga:i.depthFunc(i.NEVER);break;case _a:i.depthFunc(i.ALWAYS);break;case xa:i.depthFunc(i.LESS);break;case is:i.depthFunc(i.LEQUAL);break;case va:i.depthFunc(i.EQUAL);break;case ya:i.depthFunc(i.GEQUAL);break;case Ma:i.depthFunc(i.GREATER);break;case Sa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}rt=dt}},setLocked:function(dt){T=dt},setClear:function(dt){mt!==dt&&(mt=dt,L&&(dt=1-dt),i.clearDepth(dt))},reset:function(){T=!1,$=null,rt=null,mt=null,L=!1}}}function s(){let T=!1,L=null,$=null,rt=null,mt=null,dt=null,Ct=null,at=null,Et=null;return{setTest:function(wt){T||(wt?gt(i.STENCIL_TEST):Lt(i.STENCIL_TEST))},setMask:function(wt){L!==wt&&!T&&(i.stencilMask(wt),L=wt)},setFunc:function(wt,ft,kt){($!==wt||rt!==ft||mt!==kt)&&(i.stencilFunc(wt,ft,kt),$=wt,rt=ft,mt=kt)},setOp:function(wt,ft,kt){(dt!==wt||Ct!==ft||at!==kt)&&(i.stencilOp(wt,ft,kt),dt=wt,Ct=ft,at=kt)},setLocked:function(wt){T=wt},setClear:function(wt){Et!==wt&&(i.clearStencil(wt),Et=wt)},reset:function(){T=!1,L=null,$=null,rt=null,mt=null,dt=null,Ct=null,at=null,Et=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,_=[],S=null,g=!1,p=null,y=null,E=null,A=null,R=null,w=null,m=null,b=new Gt(0,0,0),O=0,C=!1,N=null,G=null,D=null,V=null,H=null,nt=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Y=!1,st=0,j=i.getParameter(i.VERSION);j.indexOf("WebGL")!==-1?(st=parseFloat(/^WebGL (\d)/.exec(j)[1]),Y=st>=1):j.indexOf("OpenGL ES")!==-1&&(st=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),Y=st>=2);let I=null,tt={},ct=i.getParameter(i.SCISSOR_BOX),xt=i.getParameter(i.VIEWPORT),K=new ge().fromArray(ct),ht=new ge().fromArray(xt);function St(T,L,$,rt){let mt=new Uint8Array(4),dt=i.createTexture();i.bindTexture(T,dt),i.texParameteri(T,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(T,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ct=0;Ct<$;Ct++)T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY?i.texImage3D(L,0,i.RGBA,1,1,rt,0,i.RGBA,i.UNSIGNED_BYTE,mt):i.texImage2D(L+Ct,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,mt);return dt}let yt={};yt[i.TEXTURE_2D]=St(i.TEXTURE_2D,i.TEXTURE_2D,1),yt[i.TEXTURE_CUBE_MAP]=St(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),yt[i.TEXTURE_2D_ARRAY]=St(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),yt[i.TEXTURE_3D]=St(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),gt(i.DEPTH_TEST),a.setFunc(is),bt(!1),Xt(Fl),gt(i.CULL_FACE),_t(Ui);function gt(T){h[T]!==!0&&(i.enable(T),h[T]=!0)}function Lt(T){h[T]!==!1&&(i.disable(T),h[T]=!1)}function re(T,L){return T===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===L&&u[i.READ_FRAMEBUFFER]===L?!1:(i.bindFramebuffer(i.FRAMEBUFFER,L),u[i.DRAW_FRAMEBUFFER]=L,u[i.READ_FRAMEBUFFER]=L,!0):u[T]===L?!1:(i.bindFramebuffer(T,L),u[T]=L,!0)}function Ut(T){return T===i.FRAMEBUFFER&&(T=i.DRAW_FRAMEBUFFER),u[T]||null}function Ht(T,L){let $=_,rt=!1;if(T){$=f.get(L),$===void 0&&($=[],f.set(L,$));let mt=T.textures;if($.length!==mt.length||$[0]!==i.COLOR_ATTACHMENT0){for(let dt=0,Ct=mt.length;dt<Ct;dt++)$[dt]=i.COLOR_ATTACHMENT0+dt;$.length=mt.length,rt=!0}}else $[0]!==i.BACK&&($[0]=i.BACK,rt=!0);rt&&i.drawBuffers($)}function Zt(T){return S!==T?(i.useProgram(T),S=T,!0):!1}let ot={[Fi]:i.FUNC_ADD,[Sh]:i.FUNC_SUBTRACT,[bh]:i.FUNC_REVERSE_SUBTRACT};ot[wh]=i.MIN,ot[Ah]=i.MAX;let Mt={[Th]:i.ZERO,[Eh]:i.ONE,[Rh]:i.SRC_COLOR,[zl]:i.SRC_ALPHA,[Nh]:i.SRC_ALPHA_SATURATE,[Lh]:i.DST_COLOR,[Ih]:i.DST_ALPHA,[Ch]:i.ONE_MINUS_SRC_COLOR,[kl]:i.ONE_MINUS_SRC_ALPHA,[Dh]:i.ONE_MINUS_DST_COLOR,[Ph]:i.ONE_MINUS_DST_ALPHA,[Uh]:i.CONSTANT_COLOR,[Fh]:i.ONE_MINUS_CONSTANT_COLOR,[Oh]:i.CONSTANT_ALPHA,[Bh]:i.ONE_MINUS_CONSTANT_ALPHA};function _t(T,L,$,rt,mt,dt,Ct,at,Et,wt){if(T===Ui){g===!0&&(Lt(i.BLEND),g=!1);return}if(g===!1&&(gt(i.BLEND),g=!0),T!==Mh){if(T!==p||wt!==C){if((y!==Fi||R!==Fi)&&(i.blendEquation(i.FUNC_ADD),y=Fi,R=Fi),wt)switch(T){case _s:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case gr:i.blendFunc(i.ONE,i.ONE);break;case Ol:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Bl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Vt("WebGLState: Invalid blending: ",T);break}else switch(T){case _s:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case gr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ol:Vt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Bl:Vt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Vt("WebGLState: Invalid blending: ",T);break}E=null,A=null,w=null,m=null,b.set(0,0,0),O=0,p=T,C=wt}return}mt=mt||L,dt=dt||$,Ct=Ct||rt,(L!==y||mt!==R)&&(i.blendEquationSeparate(ot[L],ot[mt]),y=L,R=mt),($!==E||rt!==A||dt!==w||Ct!==m)&&(i.blendFuncSeparate(Mt[$],Mt[rt],Mt[dt],Mt[Ct]),E=$,A=rt,w=dt,m=Ct),(at.equals(b)===!1||Et!==O)&&(i.blendColor(at.r,at.g,at.b,Et),b.copy(at),O=Et),p=T,C=!1}function Pt(T,L){T.side===Re?Lt(i.CULL_FACE):gt(i.CULL_FACE);let $=T.side===Ve;L&&($=!$),bt($),T.blending===_s&&T.transparent===!1?_t(Ui):_t(T.blending,T.blendEquation,T.blendSrc,T.blendDst,T.blendEquationAlpha,T.blendSrcAlpha,T.blendDstAlpha,T.blendColor,T.blendAlpha,T.premultipliedAlpha),a.setFunc(T.depthFunc),a.setTest(T.depthTest),a.setMask(T.depthWrite),r.setMask(T.colorWrite);let rt=T.stencilWrite;o.setTest(rt),rt&&(o.setMask(T.stencilWriteMask),o.setFunc(T.stencilFunc,T.stencilRef,T.stencilFuncMask),o.setOp(T.stencilFail,T.stencilZFail,T.stencilZPass)),Jt(T.polygonOffset,T.polygonOffsetFactor,T.polygonOffsetUnits),T.alphaToCoverage===!0?gt(i.SAMPLE_ALPHA_TO_COVERAGE):Lt(i.SAMPLE_ALPHA_TO_COVERAGE)}function bt(T){N!==T&&(T?i.frontFace(i.CW):i.frontFace(i.CCW),N=T)}function Xt(T){T!==xh?(gt(i.CULL_FACE),T!==G&&(T===Fl?i.cullFace(i.BACK):T===vh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Lt(i.CULL_FACE),G=T}function Ft(T){T!==D&&(Y&&i.lineWidth(T),D=T)}function Jt(T,L,$){T?(gt(i.POLYGON_OFFSET_FILL),(V!==L||H!==$)&&(V=L,H=$,a.getReversed()&&(L=-L,$=-$),i.polygonOffset(L,$))):Lt(i.POLYGON_OFFSET_FILL)}function Kt(T){T?gt(i.SCISSOR_TEST):Lt(i.SCISSOR_TEST)}function ee(T){T===void 0&&(T=i.TEXTURE0+nt-1),I!==T&&(i.activeTexture(T),I=T)}function U(T,L,$){$===void 0&&(I===null?$=i.TEXTURE0+nt-1:$=I);let rt=tt[$];rt===void 0&&(rt={type:void 0,texture:void 0},tt[$]=rt),(rt.type!==T||rt.texture!==L)&&(I!==$&&(i.activeTexture($),I=$),i.bindTexture(T,L||yt[T]),rt.type=T,rt.texture=L)}function Se(){let T=tt[I];T!==void 0&&T.type!==void 0&&(i.bindTexture(T.type,null),T.type=void 0,T.texture=void 0)}function $t(){try{i.compressedTexImage2D(...arguments)}catch(T){Vt("WebGLState:",T)}}function le(){try{i.compressedTexImage3D(...arguments)}catch(T){Vt("WebGLState:",T)}}function vt(){try{i.texSubImage2D(...arguments)}catch(T){Vt("WebGLState:",T)}}function xe(){try{i.texSubImage3D(...arguments)}catch(T){Vt("WebGLState:",T)}}function Bt(){try{i.compressedTexSubImage2D(...arguments)}catch(T){Vt("WebGLState:",T)}}function z(){try{i.compressedTexSubImage3D(...arguments)}catch(T){Vt("WebGLState:",T)}}function v(){try{i.texStorage2D(...arguments)}catch(T){Vt("WebGLState:",T)}}function x(){try{i.texStorage3D(...arguments)}catch(T){Vt("WebGLState:",T)}}function P(){try{i.texImage2D(...arguments)}catch(T){Vt("WebGLState:",T)}}function Z(){try{i.texImage3D(...arguments)}catch(T){Vt("WebGLState:",T)}}function X(T){return d[T]!==void 0?d[T]:i.getParameter(T)}function et(T,L){d[T]!==L&&(i.pixelStorei(T,L),d[T]=L)}function it(T){K.equals(T)===!1&&(i.scissor(T.x,T.y,T.z,T.w),K.copy(T))}function k(T){ht.equals(T)===!1&&(i.viewport(T.x,T.y,T.z,T.w),ht.copy(T))}function W(T,L){let $=c.get(L);$===void 0&&($=new WeakMap,c.set(L,$));let rt=$.get(T);rt===void 0&&(rt=i.getUniformBlockIndex(L,T.name),i.uniformBlockBinding(L,rt,rt),$.set(T,rt))}function lt(T,L,$){let mt=c.get(L).get(T);l[mt]!==$&&(i.bindBufferBase(i.UNIFORM_BUFFER,mt,$),l[mt]=$)}function ut(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},I=null,tt={},u={},l={},f=new WeakMap,_=[],S=null,g=!1,p=null,y=null,E=null,A=null,R=null,w=null,m=null,b=new Gt(0,0,0),O=0,C=!1,N=null,G=null,D=null,V=null,H=null,K.set(0,0,i.canvas.width,i.canvas.height),ht.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:gt,disable:Lt,bindFramebuffer:re,getBoundFramebuffer:Ut,drawBuffers:Ht,useProgram:Zt,setBlending:_t,setMaterial:Pt,setFlipSided:bt,setCullFace:Xt,setLineWidth:Ft,setPolygonOffset:Jt,setScissorTest:Kt,activeTexture:ee,bindTexture:U,unbindTexture:Se,compressedTexImage2D:$t,compressedTexImage3D:le,texImage2D:P,texImage3D:Z,pixelStorei:et,getParameter:X,updateUBOMapping:W,uniformBlockBinding:lt,texStorage2D:v,texStorage3D:x,texSubImage2D:vt,texSubImage3D:xe,compressedTexSubImage2D:Bt,compressedTexSubImage3D:z,scissor:it,viewport:k,reset:ut}}function X0(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new pt,h=new WeakMap,d=new Set,u,f=new WeakMap,_=new Set,S=new FinalizationRegistry(v=>_.delete(v)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(v,x){return g?new OffscreenCanvas(v,x):rs("canvas")}function y(v,x,P){let Z=1,X=z(v);if((X.width>P||X.height>P)&&(Z=P/Math.max(X.width,X.height)),Z<1)if(typeof HTMLImageElement<"u"&&v instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&v instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&v instanceof ImageBitmap||typeof VideoFrame<"u"&&v instanceof VideoFrame){let et=Math.floor(Z*X.width),it=Math.floor(Z*X.height);u===void 0&&(u=p(et,it));let k=x?p(et,it):u;return k.width=et,k.height=it,k.getContext("2d").drawImage(v,0,0,et,it),Wt("WebGLRenderer: Texture has been resized from ("+X.width+"x"+X.height+") to ("+et+"x"+it+")."),k}else return"data"in v&&Wt("WebGLRenderer: Image in DataTexture is too big ("+X.width+"x"+X.height+")."),v;return v}function E(v){return v.type===dn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:v.generateMipmaps}function A(v){i.generateMipmap(v)}function R(v){return v.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:v.isWebGL3DRenderTarget?i.TEXTURE_3D:v.isWebGLArrayRenderTarget||v.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(v,x,P,Z,X,et=!1){if(v!==null){if(i[v]!==void 0)return i[v];Wt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+v+"'")}let it;Z&&(it=t.get("EXT_texture_norm16"),it||Wt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let k=x;if(x===i.RED&&(P===i.FLOAT&&(k=i.R32F),P===i.HALF_FLOAT&&(k=i.R16F),P===i.UNSIGNED_BYTE&&(k=i.R8),P===i.UNSIGNED_SHORT&&it&&(k=it.R16_EXT),P===i.SHORT&&it&&(k=it.R16_SNORM_EXT)),x===i.RED_INTEGER&&(P===i.UNSIGNED_BYTE&&(k=i.R8UI),P===i.UNSIGNED_SHORT&&(k=i.R16UI),P===i.UNSIGNED_INT&&(k=i.R32UI),P===i.BYTE&&(k=i.R8I),P===i.SHORT&&(k=i.R16I),P===i.INT&&(k=i.R32I)),x===i.RG&&(P===i.FLOAT&&(k=i.RG32F),P===i.HALF_FLOAT&&(k=i.RG16F),P===i.UNSIGNED_BYTE&&(k=i.RG8),P===i.UNSIGNED_SHORT&&it&&(k=it.RG16_EXT),P===i.SHORT&&it&&(k=it.RG16_SNORM_EXT)),x===i.RG_INTEGER&&(P===i.UNSIGNED_BYTE&&(k=i.RG8UI),P===i.UNSIGNED_SHORT&&(k=i.RG16UI),P===i.UNSIGNED_INT&&(k=i.RG32UI),P===i.BYTE&&(k=i.RG8I),P===i.SHORT&&(k=i.RG16I),P===i.INT&&(k=i.RG32I)),x===i.RGB_INTEGER&&(P===i.UNSIGNED_BYTE&&(k=i.RGB8UI),P===i.UNSIGNED_SHORT&&(k=i.RGB16UI),P===i.UNSIGNED_INT&&(k=i.RGB32UI),P===i.BYTE&&(k=i.RGB8I),P===i.SHORT&&(k=i.RGB16I),P===i.INT&&(k=i.RGB32I)),x===i.RGBA_INTEGER&&(P===i.UNSIGNED_BYTE&&(k=i.RGBA8UI),P===i.UNSIGNED_SHORT&&(k=i.RGBA16UI),P===i.UNSIGNED_INT&&(k=i.RGBA32UI),P===i.BYTE&&(k=i.RGBA8I),P===i.SHORT&&(k=i.RGBA16I),P===i.INT&&(k=i.RGBA32I)),x===i.RGB&&(P===i.UNSIGNED_SHORT&&it&&(k=it.RGB16_EXT),P===i.SHORT&&it&&(k=it.RGB16_SNORM_EXT),P===i.UNSIGNED_INT_5_9_9_9_REV&&(k=i.RGB9_E5),P===i.UNSIGNED_INT_10F_11F_11F_REV&&(k=i.R11F_G11F_B10F)),x===i.RGBA){let W=et?Vs:ie.getTransfer(X);P===i.FLOAT&&(k=i.RGBA32F),P===i.HALF_FLOAT&&(k=i.RGBA16F),P===i.UNSIGNED_BYTE&&(k=W===ce?i.SRGB8_ALPHA8:i.RGBA8),P===i.UNSIGNED_SHORT&&it&&(k=it.RGBA16_EXT),P===i.SHORT&&it&&(k=it.RGBA16_SNORM_EXT),P===i.UNSIGNED_SHORT_4_4_4_4&&(k=i.RGBA4),P===i.UNSIGNED_SHORT_5_5_5_1&&(k=i.RGB5_A1)}return(k===i.R16F||k===i.R32F||k===i.RG16F||k===i.RG32F||k===i.RGBA16F||k===i.RGBA32F)&&t.get("EXT_color_buffer_float"),k}function m(v,x){let P;return v?x===null||x===Rn||x===Bi?P=i.DEPTH24_STENCIL8:x===dn?P=i.DEPTH32F_STENCIL8:x===xs&&(P=i.DEPTH24_STENCIL8,Wt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Rn||x===Bi?P=i.DEPTH_COMPONENT24:x===dn?P=i.DEPTH_COMPONENT32F:x===xs&&(P=i.DEPTH_COMPONENT16),P}function b(v,x){return E(v)===!0||v.isFramebufferTexture&&v.minFilter!==Ae&&v.minFilter!==Ke?Math.log2(Math.max(x.width,x.height))+1:v.mipmaps.length>0?v.mipmaps.length:v.isCompressedTexture&&Array.isArray(v.image)?x.mipmaps.length:1}function O(v){let x=new WeakRef(v);n.get(v).__ref=x,_.add(x),S.register(v,x,x)}function C(v){let x=n.get(v).__ref;x!==void 0&&(_.delete(x),S.unregister(x))}function N(v){D(v.target)}function G(v){V(v.target)}function D(v){v.removeEventListener("dispose",N),C(v),nt(v),v.isVideoTexture&&h.delete(v),v.isHTMLTexture&&d.delete(v)}function V(v){v.removeEventListener("dispose",G),C(v),st(v)}function H(){for(let v of _){let x=v.deref();x!==void 0&&(x.isRenderTarget===!0?V(x):D(x))}_.clear(),d.clear()}function nt(v){let x=n.get(v);if(x.__webglInit===void 0)return;let P=v.source,Z=f.get(P);if(Z){let X=Z[x.__cacheKey];X.usedTimes--,X.usedTimes===0&&Y(v),Object.keys(Z).length===0&&f.delete(P)}n.remove(v)}function Y(v){let x=n.get(v);i.deleteTexture(x.__webglTexture);let P=v.source,Z=f.get(P);delete Z[x.__cacheKey],a.memory.textures--}function st(v){let x=n.get(v);x.__depthDisposeCallback&&x.__depthDisposeCallback();let P=v.depthTexture;if(P&&P.renderTarget===v&&D(P),v.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(x.__webglFramebuffer[X]))for(let et=0;et<x.__webglFramebuffer[X].length;et++)i.deleteFramebuffer(x.__webglFramebuffer[X][et]);else i.deleteFramebuffer(x.__webglFramebuffer[X]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[X])}else{if(Array.isArray(x.__webglFramebuffer))for(let X=0;X<x.__webglFramebuffer.length;X++)i.deleteFramebuffer(x.__webglFramebuffer[X]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let X=0;X<x.__webglColorRenderbuffer.length;X++)x.__webglColorRenderbuffer[X]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[X]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let Z=v.textures;for(let X=0,et=Z.length;X<et;X++){let it=n.get(Z[X]);it.__webglTexture&&(i.deleteTexture(it.__webglTexture),a.memory.textures--),n.remove(Z[X])}n.remove(v)}let j=0;function I(){j=0}function tt(){return j}function ct(v){j=v}function xt(){let v=j;return v>=s.maxTextures&&Wt("WebGLTextures: Trying to use "+(v+1)+" texture units while this GPU supports only "+s.maxTextures),j+=1,v}function K(v){let x=[];return x.push(v.wrapS),x.push(v.wrapT),x.push(v.wrapR||0),x.push(v.magFilter),x.push(v.minFilter),x.push(v.anisotropy),x.push(v.internalFormat),x.push(v.format),x.push(v.type),x.push(v.generateMipmaps),x.push(v.mipmapsAutoUpdate),x.push(v.premultiplyAlpha),x.push(v.flipY),x.push(v.unpackAlignment),x.push(v.colorSpace),x.join()}function ht(v,x){let P=n.get(v);if(v.isVideoTexture&&xe(v),v.isRenderTargetTexture===!1&&v.isExternalTexture!==!0&&v.version>0&&P.__version!==v.version){let Z=v.image;if(Z===null)Wt("WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)Wt("WebGLRenderer: Texture marked for update but image is incomplete");else{_t(P,v,x);return}}else v.isExternalTexture&&(P.__webglTexture=v.sourceTexture?v.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,P.__webglTexture,i.TEXTURE0+x)}function St(v,x){let P=n.get(v);if(v.isRenderTargetTexture===!1&&v.version>0&&P.__version!==v.version){_t(P,v,x);return}else v.isExternalTexture&&(P.__webglTexture=v.sourceTexture?v.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,P.__webglTexture,i.TEXTURE0+x)}function yt(v,x){let P=n.get(v);if(v.isRenderTargetTexture===!1&&v.version>0&&P.__version!==v.version){_t(P,v,x);return}e.bindTexture(i.TEXTURE_3D,P.__webglTexture,i.TEXTURE0+x)}function gt(v,x){let P=n.get(v);if(v.version>0&&P.__version!==v.version){Pt(P,v,x);return}e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+x)}let Lt={[ba]:i.REPEAT,[Nn]:i.CLAMP_TO_EDGE,[wa]:i.MIRRORED_REPEAT},re={[Ae]:i.NEAREST,[Qa]:i.NEAREST_MIPMAP_NEAREST,[Zl]:i.NEAREST_MIPMAP_LINEAR,[Ke]:i.LINEAR,[Vh]:i.LINEAR_MIPMAP_NEAREST,[Oi]:i.LINEAR_MIPMAP_LINEAR},Ut={[Xh]:i.NEVER,[ic]:i.ALWAYS,[qh]:i.LESS,[ec]:i.LEQUAL,[Yh]:i.EQUAL,[nc]:i.GEQUAL,[Zh]:i.GREATER,[Jh]:i.NOTEQUAL};function Ht(v,x){let P=x.magFilter,Z=x.minFilter;if(x.type===dn&&x.format!==Un&&x.format!==Gn&&t.has("OES_texture_float_linear")===!1&&((P!==Ae||Z!==Ae&&Z!==Qa)&&mn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),P=Ae,Z=Z!==Ae&&Z!==Ke&&x.mipmaps.length>0?Qa:Ae),i.texParameteri(v,i.TEXTURE_WRAP_S,Lt[x.wrapS]),i.texParameteri(v,i.TEXTURE_WRAP_T,Lt[x.wrapT]),(v===i.TEXTURE_3D||v===i.TEXTURE_2D_ARRAY)&&i.texParameteri(v,i.TEXTURE_WRAP_R,Lt[x.wrapR]),i.texParameteri(v,i.TEXTURE_MAG_FILTER,re[P]),i.texParameteri(v,i.TEXTURE_MIN_FILTER,re[Z]),x.compareFunction&&(i.texParameteri(v,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(v,i.TEXTURE_COMPARE_FUNC,Ut[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Ae||x.minFilter!==Zl&&x.minFilter!==Oi||x.type===dn&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let X=t.get("EXT_texture_filter_anisotropic");i.texParameterf(v,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function Zt(v,x){let P=!1;v.__webglInit===void 0&&(v.__webglInit=!0,x.addEventListener("dispose",N),O(x));let Z=x.source,X=f.get(Z);X===void 0&&(X={},f.set(Z,X));let et=K(x);if(et!==v.__cacheKey){X[et]===void 0&&(X[et]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,P=!0),X[et].usedTimes++;let it=X[v.__cacheKey];it!==void 0&&(X[v.__cacheKey].usedTimes--,it.usedTimes===0&&Y(x)),v.__cacheKey=et,v.__webglTexture=X[et].texture}return P}function ot(v,x,P){return Math.floor(Math.floor(v/P)/x)}function Mt(v,x,P,Z){let et=v.updateRanges;if(et.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,P,Z,x.data);else{et.sort((ut,T)=>ut.start-T.start);let it=0;for(let ut=1;ut<et.length;ut++){let T=et[it],L=et[ut],$=T.start+T.count,rt=ot(L.start,x.width,4),mt=ot(T.start,x.width,4);L.start<=$+1&&rt===mt&&ot(L.start+L.count-1,x.width,4)===rt?T.count=Math.max(T.count,L.start+L.count-T.start):(++it,et[it]=L)}et.length=it+1;let k=e.getParameter(i.UNPACK_ROW_LENGTH),W=e.getParameter(i.UNPACK_SKIP_PIXELS),lt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let ut=0,T=et.length;ut<T;ut++){let L=et[ut],$=Math.floor(L.start/4),rt=Math.ceil(L.count/4),mt=$%x.width,dt=Math.floor($/x.width),Ct=rt,at=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,mt),e.pixelStorei(i.UNPACK_SKIP_ROWS,dt),e.texSubImage2D(i.TEXTURE_2D,0,mt,dt,Ct,at,P,Z,x.data)}v.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,k),e.pixelStorei(i.UNPACK_SKIP_PIXELS,W),e.pixelStorei(i.UNPACK_SKIP_ROWS,lt)}}function _t(v,x,P){let Z=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(Z=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(Z=i.TEXTURE_3D);let X=Zt(v,x),et=x.source;e.bindTexture(Z,v.__webglTexture,i.TEXTURE0+P);let it=n.get(et);if(et.version!==it.__version||X===!0){if(e.activeTexture(i.TEXTURE0+P),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let at=ie.getPrimaries(ie.workingColorSpace),Et=x.colorSpace===ei?null:ie.getPrimaries(x.colorSpace),wt=x.colorSpace===ei||at===Et?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,wt)}e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment);let W=y(x.image,!1,s.maxTextureSize);W=Bt(x,W);let lt=r.convert(x.format,x.colorSpace),ut=r.convert(x.type),T=w(x.internalFormat,lt,ut,x.normalized,x.colorSpace,x.isVideoTexture);Ht(Z,x);let L,$=x.mipmaps,rt=x.isVideoTexture!==!0,mt=it.__version===void 0||X===!0,dt=et.dataReady,Ct=b(x,W);if(x.isDepthTexture)T=m(x.format===Gn,x.type),mt&&(rt?e.texStorage2D(i.TEXTURE_2D,1,T,W.width,W.height):e.texImage2D(i.TEXTURE_2D,0,T,W.width,W.height,0,lt,ut,null));else if(x.isDataTexture)if($.length>0){rt&&mt&&e.texStorage2D(i.TEXTURE_2D,Ct,T,$[0].width,$[0].height);for(let at=0,Et=$.length;at<Et;at++)L=$[at],rt?dt&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,L.width,L.height,lt,ut,L.data):e.texImage2D(i.TEXTURE_2D,at,T,L.width,L.height,0,lt,ut,L.data);x.generateMipmaps=!1}else rt?(mt&&e.texStorage2D(i.TEXTURE_2D,Ct,T,W.width,W.height),dt&&Mt(x,W,lt,ut)):e.texImage2D(i.TEXTURE_2D,0,T,W.width,W.height,0,lt,ut,W.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){rt&&mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ct,T,$[0].width,$[0].height,W.depth);for(let at=0,Et=$.length;at<Et;at++)if(L=$[at],x.format!==In)if(lt!==null)if(rt){if(dt)if(x.layerUpdates.size>0){let wt=uc(L.width,L.height,x.format,x.type);for(let ft of x.layerUpdates){let kt=L.data.subarray(ft*wt/L.data.BYTES_PER_ELEMENT,(ft+1)*wt/L.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,ft,L.width,L.height,1,lt,kt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,0,L.width,L.height,W.depth,lt,L.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,at,T,L.width,L.height,W.depth,0,L.data,0,0);else Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else rt?dt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,0,L.width,L.height,W.depth,lt,ut,L.data):e.texImage3D(i.TEXTURE_2D_ARRAY,at,T,L.width,L.height,W.depth,0,lt,ut,L.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{rt&&mt&&e.texStorage2D(i.TEXTURE_2D,Ct,T,$[0].width,$[0].height);for(let at=0,Et=$.length;at<Et;at++)L=$[at],x.format!==In?lt!==null?rt?dt&&e.compressedTexSubImage2D(i.TEXTURE_2D,at,0,0,L.width,L.height,lt,L.data):e.compressedTexImage2D(i.TEXTURE_2D,at,T,L.width,L.height,0,L.data):Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):rt?dt&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,L.width,L.height,lt,ut,L.data):e.texImage2D(i.TEXTURE_2D,at,T,L.width,L.height,0,lt,ut,L.data)}else if(x.isDataArrayTexture)if(rt){if(mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ct,T,W.width,W.height,W.depth),dt)if(x.layerUpdates.size>0){let at=uc(W.width,W.height,x.format,x.type);for(let Et of x.layerUpdates){let wt=W.data.subarray(Et*at/W.data.BYTES_PER_ELEMENT,(Et+1)*at/W.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Et,W.width,W.height,1,lt,ut,wt)}x.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,W.width,W.height,W.depth,lt,ut,W.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,T,W.width,W.height,W.depth,0,lt,ut,W.data);else if(x.isData3DTexture)rt?(mt&&e.texStorage3D(i.TEXTURE_3D,Ct,T,W.width,W.height,W.depth),dt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,W.width,W.height,W.depth,lt,ut,W.data)):e.texImage3D(i.TEXTURE_3D,0,T,W.width,W.height,W.depth,0,lt,ut,W.data);else if(x.isFramebufferTexture){if(mt)if(rt)e.texStorage2D(i.TEXTURE_2D,Ct,T,W.width,W.height);else{let at=W.width,Et=W.height;for(let wt=0;wt<Ct;wt++)e.texImage2D(i.TEXTURE_2D,wt,T,at,Et,0,lt,ut,null),at>>=1,Et>>=1}}else if(x.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let at=i.canvas;if(at.getAttribute("content")!=="drawable"&&at.setAttribute("content","drawable"),W.hasAttribute("drawable")||W.setAttribute("drawable",""),W.parentNode!==at){at.appendChild(W),d.add(x),at.onpaint=kt=>{let Te=kt.changedElements;for(let sn of d)Te.includes(sn.image)&&(sn.needsUpdate=!0)},at.requestPaint();return}let Et;try{Et=at.getElementImageDefaultSize(W)}catch(kt){if(kt.name!=="InvalidStateError")throw kt;at.requestPaint();return}let wt=Math.ceil(Et.width),ft=Math.ceil(Et.height);if(wt===0||ft===0)return;(mt||v.__width!==wt||v.__height!==ft)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,wt,ft,0,i.RGBA,i.UNSIGNED_BYTE,null),v.__width=wt,v.__height=ft),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,W,{width:wt,height:ft}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if($.length>0){if(rt&&mt){let at=z($[0]);e.texStorage2D(i.TEXTURE_2D,Ct,T,at.width,at.height)}for(let at=0,Et=$.length;at<Et;at++)L=$[at],rt?dt&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,lt,ut,L):e.texImage2D(i.TEXTURE_2D,at,T,lt,ut,L);x.generateMipmaps=!1}else if(rt){if(mt){let at=z(W);e.texStorage2D(i.TEXTURE_2D,Ct,T,at.width,at.height)}dt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,lt,ut,W)}else e.texImage2D(i.TEXTURE_2D,0,T,lt,ut,W);E(x)&&x.mipmapsAutoUpdate===!0&&A(Z),it.__version=et.version,x.onUpdate&&x.onUpdate(x)}v.__version=x.version}function Pt(v,x,P){if(x.image.length!==6)return;let Z=Zt(v,x),X=x.source;e.bindTexture(i.TEXTURE_CUBE_MAP,v.__webglTexture,i.TEXTURE0+P);let et=n.get(X);if(X.version!==et.__version||Z===!0){e.activeTexture(i.TEXTURE0+P);let it=ie.getPrimaries(ie.workingColorSpace),k=x.colorSpace===ei?null:ie.getPrimaries(x.colorSpace),W=x.colorSpace===ei||it===k?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,W);let lt=x.isCompressedTexture||x.image[0].isCompressedTexture,ut=x.image[0]&&x.image[0].isDataTexture,T=[];for(let ft=0;ft<6;ft++)!lt&&!ut?T[ft]=y(x.image[ft],!0,s.maxCubemapSize):T[ft]=ut?x.image[ft].image:x.image[ft],T[ft]=Bt(x,T[ft]);let L=T[0],$=r.convert(x.format,x.colorSpace),rt=r.convert(x.type),mt=w(x.internalFormat,$,rt,x.normalized,x.colorSpace),dt=x.isVideoTexture!==!0,Ct=et.__version===void 0||Z===!0,at=X.dataReady,Et=b(x,L);Ht(i.TEXTURE_CUBE_MAP,x);let wt;if(x.isDepthTexture){if(mt=m(x.format===Gn,x.type),Ct)if(dt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,mt,L.width,L.height);else for(let ft=0;ft<6;ft++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,mt,L.width,L.height,0,$,rt,null)}else if(lt){dt&&Ct&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Et,mt,L.width,L.height);for(let ft=0;ft<6;ft++){wt=T[ft].mipmaps;for(let kt=0;kt<wt.length;kt++){let Te=wt[kt];x.format!==In?$!==null?dt?at&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,kt,0,0,Te.width,Te.height,$,Te.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,kt,mt,Te.width,Te.height,0,Te.data):Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):dt?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,kt,0,0,Te.width,Te.height,$,rt,Te.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,kt,mt,Te.width,Te.height,0,$,rt,Te.data)}}}else{if(wt=x.mipmaps,dt&&Ct){wt.length>0&&Et++;let ft=z(T[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Et,mt,ft.width,ft.height)}for(let ft=0;ft<6;ft++)if(ut){dt?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,0,0,T[ft].width,T[ft].height,$,rt,T[ft].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,mt,T[ft].width,T[ft].height,0,$,rt,T[ft].data);for(let kt=0;kt<wt.length;kt++){let sn=wt[kt].image[ft].image;dt?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,kt+1,0,0,sn.width,sn.height,$,rt,sn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,kt+1,mt,sn.width,sn.height,0,$,rt,sn.data)}}else{dt?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,0,0,$,rt,T[ft]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,mt,$,rt,T[ft]);for(let kt=0;kt<wt.length;kt++){let Te=wt[kt];dt?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,kt+1,0,0,$,rt,Te.image[ft]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,kt+1,mt,$,rt,Te.image[ft])}}}E(x)&&x.mipmapsAutoUpdate===!0&&A(i.TEXTURE_CUBE_MAP),et.__version=X.version,x.onUpdate&&x.onUpdate(x)}v.__version=x.version}function bt(v,x,P,Z,X,et){let it=r.convert(P.format,P.colorSpace),k=r.convert(P.type),W=w(P.internalFormat,it,k,P.normalized,P.colorSpace),lt=n.get(x),ut=n.get(P);if(ut.__renderTarget=x,!lt.__hasExternalTextures){let T=Math.max(1,x.width>>et),L=Math.max(1,x.height>>et);X===i.TEXTURE_3D||X===i.TEXTURE_2D_ARRAY?e.texImage3D(X,et,W,T,L,x.depth,0,it,k,null):e.texImage2D(X,et,W,T,L,0,it,k,null)}e.bindFramebuffer(i.FRAMEBUFFER,v),vt(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Z,X,ut.__webglTexture,0,le(x)):(X===i.TEXTURE_2D||X>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&X<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Z,X,ut.__webglTexture,et),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Xt(v,x,P){if(i.bindRenderbuffer(i.RENDERBUFFER,v),x.depthBuffer){let Z=x.depthTexture,X=Z&&Z.isDepthTexture?Z.type:null,et=m(x.stencilBuffer,X),it=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;vt(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,le(x),et,x.width,x.height):P?i.renderbufferStorageMultisample(i.RENDERBUFFER,le(x),et,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,et,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,v)}else{let Z=x.textures;for(let X=0;X<Z.length;X++){let et=Z[X],it=r.convert(et.format,et.colorSpace),k=r.convert(et.type),W=w(et.internalFormat,it,k,et.normalized,et.colorSpace);vt(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,le(x),W,x.width,x.height):P?i.renderbufferStorageMultisample(i.RENDERBUFFER,le(x),W,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,W,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ft(v,x,P){let Z=x.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,v),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let X=n.get(x.depthTexture);X.__renderTarget=x;let et=Z?x.depthTexture.image[0]:x.depthTexture.image;(!X.__webglTexture||et.width!==x.width||et.height!==x.height)&&(et.width=x.width,et.height=x.height,x.depthTexture.needsUpdate=!0),Z?gt(x.depthTexture,0):ht(x.depthTexture,0);let it=X.__webglTexture,k=le(x),W=Z?i.TEXTURE_CUBE_MAP_POSITIVE_X+P:i.TEXTURE_2D,lt=x.depthTexture.format===Gn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(x.depthTexture.format===Un)vt(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,lt,W,it,0,k):i.framebufferTexture2D(i.FRAMEBUFFER,lt,W,it,0);else if(x.depthTexture.format===Gn)vt(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,lt,W,it,0,k):i.framebufferTexture2D(i.FRAMEBUFFER,lt,W,it,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Jt(v){let x=n.get(v),P=v.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==v.depthTexture){let Z=v.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),Z){let X=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,Z.removeEventListener("dispose",X)};Z.addEventListener("dispose",X),x.__depthDisposeCallback=X}x.__boundDepthTexture=Z}if(v.depthTexture&&!x.__autoAllocateDepthBuffer)if(P)for(let Z=0;Z<6;Z++)Ft(x.__webglFramebuffer[Z],v,Z);else v.texture.mipmaps.length>0?Ft(x.__webglFramebuffer[0],v,0):Ft(x.__webglFramebuffer,v,0);else if(P){x.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[Z]),x.__webglDepthbuffer[Z]===void 0)x.__webglDepthbuffer[Z]=i.createRenderbuffer(),Xt(x.__webglDepthbuffer[Z],v,!1);else{let X=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,et=x.__webglDepthbuffer[Z];i.bindRenderbuffer(i.RENDERBUFFER,et),i.framebufferRenderbuffer(i.FRAMEBUFFER,X,i.RENDERBUFFER,et)}}else if(v.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),Xt(x.__webglDepthbuffer,v,!1);else{let X=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,et=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,et),i.framebufferRenderbuffer(i.FRAMEBUFFER,X,i.RENDERBUFFER,et)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Kt(v,x,P){let Z=n.get(v);x!==void 0&&bt(Z.__webglFramebuffer,v,v.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),P!==void 0&&Jt(v)}function ee(v){let x=v.texture,P=n.get(v),Z=n.get(x);v.addEventListener("dispose",G),O(v);let X=v.textures,et=v.isWebGLCubeRenderTarget===!0,it=X.length>1;if(it||(Z.__webglTexture===void 0&&(Z.__webglTexture=i.createTexture()),Z.__version=x.version,a.memory.textures++),et){P.__webglFramebuffer=[];for(let k=0;k<6;k++)if(x.mipmaps.length>0){P.__webglFramebuffer[k]=[];for(let W=0;W<x.mipmaps.length;W++)P.__webglFramebuffer[k][W]=i.createFramebuffer()}else P.__webglFramebuffer[k]=i.createFramebuffer()}else{if(x.mipmaps.length>0){P.__webglFramebuffer=[];for(let k=0;k<x.mipmaps.length;k++)P.__webglFramebuffer[k]=i.createFramebuffer()}else P.__webglFramebuffer=i.createFramebuffer();if(it)for(let k=0,W=X.length;k<W;k++){let lt=n.get(X[k]);lt.__webglTexture===void 0&&(lt.__webglTexture=i.createTexture(),a.memory.textures++)}if(v.samples>0&&vt(v)===!1){P.__webglMultisampledFramebuffer=i.createFramebuffer(),P.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,P.__webglMultisampledFramebuffer);for(let k=0;k<X.length;k++){let W=X[k];P.__webglColorRenderbuffer[k]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,P.__webglColorRenderbuffer[k]);let lt=r.convert(W.format,W.colorSpace),ut=r.convert(W.type),T=w(W.internalFormat,lt,ut,W.normalized,W.colorSpace,v.isXRRenderTarget===!0),L=le(v);i.renderbufferStorageMultisample(i.RENDERBUFFER,L,T,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+k,i.RENDERBUFFER,P.__webglColorRenderbuffer[k])}i.bindRenderbuffer(i.RENDERBUFFER,null),v.depthBuffer&&(P.__webglDepthRenderbuffer=i.createRenderbuffer(),Xt(P.__webglDepthRenderbuffer,v,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(et){e.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture),Ht(i.TEXTURE_CUBE_MAP,x);for(let k=0;k<6;k++)if(x.mipmaps.length>0)for(let W=0;W<x.mipmaps.length;W++)bt(P.__webglFramebuffer[k][W],v,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+k,W);else bt(P.__webglFramebuffer[k],v,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+k,0);E(x)?A(i.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}else if(it){for(let k=0,W=X.length;k<W;k++){let lt=X[k],ut=n.get(lt),T=i.TEXTURE_2D;(v.isWebGL3DRenderTarget||v.isWebGLArrayRenderTarget)&&(T=v.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(T,ut.__webglTexture),Ht(T,lt),bt(P.__webglFramebuffer,v,lt,i.COLOR_ATTACHMENT0+k,T,0),E(lt)&&A(T)}e.unbindTexture()}else{let k=i.TEXTURE_2D;if((v.isWebGL3DRenderTarget||v.isWebGLArrayRenderTarget)&&(k=v.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(k,Z.__webglTexture),Ht(k,x),x.mipmaps.length>0)for(let W=0;W<x.mipmaps.length;W++)bt(P.__webglFramebuffer[W],v,x,i.COLOR_ATTACHMENT0,k,W);else bt(P.__webglFramebuffer,v,x,i.COLOR_ATTACHMENT0,k,0);E(x)?A(k):x.mipmaps.length>0&&i.texParameteri(k,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}v.depthBuffer&&Jt(v)}function U(v){let x=v.textures;for(let P=0,Z=x.length;P<Z;P++){let X=x[P];if(E(X)&&X.mipmapsAutoUpdate===!0){let et=R(v),it=n.get(X).__webglTexture;e.bindTexture(et,it),A(et),e.unbindTexture()}}}let Se=[];function $t(v){if(v.samples>0){if(vt(v)===!1){let x=v.textures,P=v.width,Z=v.height,X=i.COLOR_BUFFER_BIT,et=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=n.get(v),k=x.length>1;if(k)for(let lt=0;lt<x.length;lt++)e.bindFramebuffer(i.FRAMEBUFFER,it.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,it.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,it.__webglMultisampledFramebuffer),v.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,it.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,it.__webglFramebuffer);for(let lt=0;lt<x.length;lt++){if(v.resolveDepthBuffer&&(v.depthBuffer&&(X|=i.DEPTH_BUFFER_BIT),v.stencilBuffer&&v.resolveStencilBuffer&&(X|=i.STENCIL_BUFFER_BIT)),k){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,it.__webglColorRenderbuffer[lt]);let ut=n.get(x[lt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ut,0)}i.blitFramebuffer(0,0,P,Z,0,0,P,Z,X,i.NEAREST),l===!0&&(Se.length=0,Se.push(i.COLOR_ATTACHMENT0+lt),v.depthBuffer&&v.storeMultisampledDepthBuffer===!1&&Se.push(et),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Se))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),k)for(let lt=0;lt<x.length;lt++){e.bindFramebuffer(i.FRAMEBUFFER,it.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.RENDERBUFFER,it.__webglColorRenderbuffer[lt]);let ut=n.get(x[lt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,it.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.TEXTURE_2D,ut,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,it.__webglMultisampledFramebuffer)}else if(v.depthBuffer&&v.storeMultisampledDepthBuffer===!1&&l){let x=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function le(v){return Math.min(s.maxSamples,v.samples)}function vt(v){let x=n.get(v);return v.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function xe(v){let x=a.render.frame;h.get(v)!==x&&(h.set(v,x),v.update())}function Bt(v,x){let P=v.colorSpace,Z=v.format,X=v.type;return v.isCompressedTexture===!0||v.isVideoTexture===!0||P!==ks&&P!==ei&&(ie.getTransfer(P)===ce?(Z!==In||X!==en)&&Wt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Vt("WebGLTextures: Unsupported texture color space:",P)),x}function z(v){return typeof HTMLImageElement<"u"&&v instanceof HTMLImageElement?(c.width=v.naturalWidth||v.width,c.height=v.naturalHeight||v.height):typeof VideoFrame<"u"&&v instanceof VideoFrame?(c.width=v.displayWidth,c.height=v.displayHeight):(c.width=v.width,c.height=v.height),c}this.allocateTextureUnit=xt,this.resetTextureUnits=I,this.getTextureUnits=tt,this.setTextureUnits=ct,this.setTexture2D=ht,this.setTexture2DArray=St,this.setTexture3D=yt,this.setTextureCube=gt,this.rebindTextures=Kt,this.setupRenderTarget=ee,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=$t,this.setupDepthRenderbuffer=Jt,this.setupFrameBufferTexture=bt,this.useMultisampledRTT=vt,this.dispose=H}function q0(i,t){function e(n,s=ei){let r,a=ie.getTransfer(s);if(n===en)return i.UNSIGNED_BYTE;if(n===eo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===no)return i.UNSIGNED_SHORT_5_5_5_1;if(n===$l)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===jl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Jl)return i.BYTE;if(n===Kl)return i.SHORT;if(n===xs)return i.UNSIGNED_SHORT;if(n===to)return i.INT;if(n===Rn)return i.UNSIGNED_INT;if(n===dn)return i.FLOAT;if(n===Cn)return i.HALF_FLOAT;if(n===Ql)return i.ALPHA;if(n===tc)return i.RGB;if(n===In)return i.RGBA;if(n===Un)return i.DEPTH_COMPONENT;if(n===Gn)return i.DEPTH_STENCIL;if(n===io)return i.RED;if(n===so)return i.RED_INTEGER;if(n===gi)return i.RG;if(n===ro)return i.RG_INTEGER;if(n===ao)return i.RGBA_INTEGER;if(n===yr||n===Mr||n===Sr||n===br)if(a===ce)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===yr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Mr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Sr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===yr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Mr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Sr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===br)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===oo||n===lo||n===co||n===ho)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===oo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===lo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===co)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ho)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===uo||n===fo||n===po||n===mo||n===go||n===wr||n===_o)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===uo||n===fo)return a===ce?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===po)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===mo)return r.COMPRESSED_R11_EAC;if(n===go)return r.COMPRESSED_SIGNED_R11_EAC;if(n===wr)return r.COMPRESSED_RG11_EAC;if(n===_o)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===xo||n===vo||n===yo||n===Mo||n===So||n===bo||n===wo||n===Ao||n===To||n===Eo||n===Ro||n===Co||n===Io||n===Po)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===xo)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===vo)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===yo)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Mo)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===So)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===bo)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===wo)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ao)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===To)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Eo)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ro)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Co)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Io)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Po)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Lo||n===Do||n===No)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Lo)return a===ce?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Do)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===No)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Uo||n===Fo||n===Ar||n===Oo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Uo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Fo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ar)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Oo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Bi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Y0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Z0=`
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

}`,Mc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new $s(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new gn({vertexShader:Y0,fragmentShader:Z0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Me(new kn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Sc=class extends Fn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,_=null,S=typeof XRWebGLBinding<"u",g=new Mc,p={},y=e.getContextAttributes(),E=null,A=null,R=[],w=[],m=new pt,b=null,O=null,C=new Je;C.viewport=new ge;let N=new Je;N.viewport=new ge;let G=[C,N],D=new $a,V=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let ht=R[K];return ht===void 0&&(ht=new cs,R[K]=ht),ht.getTargetRaySpace()},this.getControllerGrip=function(K){let ht=R[K];return ht===void 0&&(ht=new cs,R[K]=ht),ht.getGripSpace()},this.getHand=function(K){let ht=R[K];return ht===void 0&&(ht=new cs,R[K]=ht),ht.getHandSpace()};function nt(K){let ht=w.indexOf(K.inputSource);if(ht===-1)return;let St=R[ht];St!==void 0&&(St.update(K.inputSource,K.frame,c||a),St.dispatchEvent({type:K.type,data:K.inputSource}))}function Y(){s.removeEventListener("select",nt),s.removeEventListener("selectstart",nt),s.removeEventListener("selectend",nt),s.removeEventListener("squeeze",nt),s.removeEventListener("squeezestart",nt),s.removeEventListener("squeezeend",nt),s.removeEventListener("end",Y),s.removeEventListener("inputsourceschange",st);for(let K=0;K<R.length;K++){let ht=w[K];ht!==null&&(w[K]=null,R[K].disconnect(ht))}V=null,H=null,g.reset();for(let K in p)delete p[K];if(t.setRenderTarget(E),f=null,u=null,d=null,s=null,A=null,xt.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(m.width,m.height,!1),O!==null){let K=O.camera;K.fov=O.fov,K.zoom=O.zoom,K.updateProjectionMatrix(),O=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&Wt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&Wt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&S&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(E=t.getRenderTarget(),s.addEventListener("select",nt),s.addEventListener("selectstart",nt),s.addEventListener("selectend",nt),s.addEventListener("squeeze",nt),s.addEventListener("squeezestart",nt),s.addEventListener("squeezeend",nt),s.addEventListener("end",Y),s.addEventListener("inputsourceschange",st),y.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(m),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let St=null,yt=null,gt=null;y.depth&&(gt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,St=y.stencil?Gn:Un,yt=y.stencil?Bi:Rn);let Lt={colorFormat:e.RGBA8,depthFormat:gt,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Lt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),A=new ln(u.textureWidth,u.textureHeight,{format:In,type:en,depthTexture:new Qn(u.textureWidth,u.textureHeight,yt,void 0,void 0,void 0,void 0,void 0,void 0,St),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let St={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,St),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),A=new ln(f.framebufferWidth,f.framebufferHeight,{format:In,type:en,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),xt.setContext(s),xt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function st(K){for(let ht=0;ht<K.removed.length;ht++){let St=K.removed[ht],yt=w.indexOf(St);yt>=0&&(w[yt]=null,R[yt].disconnect(St))}for(let ht=0;ht<K.added.length;ht++){let St=K.added[ht],yt=w.indexOf(St);if(yt===-1){for(let Lt=0;Lt<R.length;Lt++)if(Lt>=w.length){w.push(St),yt=Lt;break}else if(w[Lt]===null){w[Lt]=St,yt=Lt;break}if(yt===-1)break}let gt=R[yt];gt&&gt.connect(St)}}function j(K,ht){ht===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(ht.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let ht=K.near,St=K.far;g.texture!==null&&(g.depthNear>0&&(ht=g.depthNear),g.depthFar>0&&(St=g.depthFar)),D.near=N.near=C.near=ht,D.far=N.far=C.far=St,(V!==D.near||H!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),V=D.near,H=D.far),D.layers.mask=K.layers.mask|6,C.layers.mask=D.layers.mask&-5,N.layers.mask=D.layers.mask&-3;let yt=K.parent,gt=D.cameras;j(D,yt);for(let Lt=0;Lt<gt.length;Lt++)j(gt[Lt],yt);D.projectionMatrix.copy(C.projectionMatrix),D.projectionMatrixInverse.copy(C.projectionMatrixInverse),O===null&&K.isPerspectiveCamera&&(O={camera:K,fov:K.fov,zoom:K.zoom}),I(K,D,yt)};function I(K,ht,St){St===null?K.matrix.copy(ht.matrixWorld):(K.matrix.copy(St.matrixWorld),K.matrix.invert(),K.matrix.multiply(ht.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(ht.projectionMatrix),K.projectionMatrixInverse.copy(ht.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Ta*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(K){l=K,u!==null&&(u.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(D)},this.getCameraTexture=function(K){return p[K]};let tt=null;function ct(K,ht){if(h=ht.getViewerPose(c||a),_=ht,h!==null){let St=h.views;f!==null&&(t.setRenderTargetFramebuffer(A,f.framebuffer),t.setRenderTarget(A));let yt=!1;St.length!==D.cameras.length&&(D.cameras.length=0,yt=!0);for(let Ut=0;Ut<St.length;Ut++){let Ht=St[Ut],Zt=null;if(f!==null)Zt=f.getViewport(Ht);else{let Mt=d.getViewSubImage(u,Ht);Zt=Mt.viewport,Ut===0&&(t.setRenderTargetTextures(A,Mt.colorTexture,Mt.depthStencilTexture),t.setRenderTarget(A))}let ot=G[Ut];ot===void 0&&(ot=new Je,ot.layers.enable(Ut),ot.viewport=new ge,G[Ut]=ot),ot.matrix.fromArray(Ht.transform.matrix),ot.matrix.decompose(ot.position,ot.quaternion,ot.scale),ot.projectionMatrix.fromArray(Ht.projectionMatrix),ot.projectionMatrixInverse.copy(ot.projectionMatrix).invert(),ot.viewport.set(Zt.x,Zt.y,Zt.width,Zt.height),Ut===0&&(D.matrix.copy(ot.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),yt===!0&&D.cameras.push(ot)}let gt=s.enabledFeatures;if(gt&&gt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&S){d=n.getBinding();let Ut=d.getDepthInformation(St[0]);Ut&&Ut.isValid&&Ut.texture&&g.init(Ut,s.renderState)}if(gt&&gt.includes("camera-access")&&S){t.state.unbindTexture(),d=n.getBinding();for(let Ut=0;Ut<St.length;Ut++){let Ht=St[Ut].camera;if(Ht){let Zt=p[Ht];Zt||(Zt=new $s,p[Ht]=Zt);let ot=d.getCameraImage(Ht);Zt.sourceTexture=ot}}}}for(let St=0;St<R.length;St++){let yt=w[St],gt=R[St];yt!==null&&gt!==void 0&&gt.update(yt,ht,c||a)}tt&&tt(K,ht),ht.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ht}),_=null}let xt=new Iu;xt.setAnimationLoop(ct),this.setAnimationLoop=function(K){tt=K},this.dispose=function(){}}},J0=new ue,ku=new Yt;ku.set(-1,0,0,0,1,0,0,0,1);function K0(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,lc(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,y,E,A){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(g,p):p.isMeshLambertMaterial?(r(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(g,p),d(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(g,p),u(g,p),p.isMeshPhysicalMaterial&&f(g,p,A)):p.isMeshMatcapMaterial?(r(g,p),_(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),S(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,y,E):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Ve&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Ve&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let y=t.get(p),E=y.envMap,A=y.envMapRotation;E&&(g.envMap.value=E,g.envMapRotation.value.setFromMatrix4(J0.makeRotationFromEuler(A)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(ku),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,y,E){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*y,g.scale.value=E*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function d(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,y){g.ior.value=p.ior,p.diffuseRoughness>0&&(g.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ve&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function _(g,p){p.matcap&&(g.matcap.value=p.matcap)}function S(g,p){let y=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function $0(i,t,e,n){let s={},r={};function a(y,E){let A=E.program;n.uniformBlockBinding(y,A,s[y.id])}function o(y,E){let A=s[y.id];A===void 0&&(_(y),A=l(y),s[y.id]=A,y.addEventListener("dispose",g));let R=E.program;n.updateUBOMapping(y,R);let w=t.render.frame;r[y.id]!==w&&(c(y),r[y.id]=w)}function l(y){let E=i.createBuffer(),A=y.__size,R=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,A,R),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function c(y){let E=s[y.id],A=y.uniforms,R=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let w=0,m=A.length;w<m;w++){let b=A[w];if(Array.isArray(b))for(let O=0,C=b.length;O<C;O++)h(b[O],w,O,R);else h(b,w,0,R)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,E,A,R){if(u(y,E,A,R)===!0){let w=y.__offset,m=y.value;if(Array.isArray(m)){let b=0;for(let O=0;O<m.length;O++){let C=m[O],N=S(C,!0);d(C,y.__data,b),b+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else d(m,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,y.__data)}}function d(y,E,A){typeof y=="number"||typeof y=="boolean"?E[A]=y:y.isMatrix3?(E[A]=y.elements[0],E[A+1]=y.elements[1],E[A+2]=y.elements[2],E[A+3]=0,E[A+4]=y.elements[3],E[A+5]=y.elements[4],E[A+6]=y.elements[5],E[A+7]=0,E[A+8]=y.elements[6],E[A+9]=y.elements[7],E[A+10]=y.elements[8],E[A+11]=0):ArrayBuffer.isView(y)?E.set(y.subarray(0,E.length-A),A):y.toArray(E,A)}function u(y,E,A,R){let w=y.value,m=E+"_"+A;if(Array.isArray(w)){R[m]===void 0&&(R[m]=[]);let b=R[m],O=!1;for(let C=0;C<w.length;C++)f(w[C],b,C)===!0&&(O=!0);return O}return f(w,R,m)}function f(y,E,A){if(E[A]===void 0)return typeof y=="number"||typeof y=="boolean"?E[A]=y:ArrayBuffer.isView(y)?E[A]=y.slice():E[A]=y.clone(),!0;{let R=E[A];if(typeof y=="number"||typeof y=="boolean"){if(R!==y)return E[A]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(R.equals(y)===!1)return R.copy(y),!0}}return!1}function _(y){let E=y.uniforms,A=0,R=16;for(let m=0,b=E.length;m<b;m++){let O=Array.isArray(E[m])?E[m]:[E[m]];for(let C=0,N=O.length;C<N;C++){let G=O[C],D=Array.isArray(G.value)?G.value:[G.value],V=Array.isArray(E[m])||Array.isArray(G.value),H=A;for(let Y=0,st=D.length;Y<st;Y++){let j=D[Y],I=S(j,V),tt=A%R,ct=tt%I.boundary,xt=tt+ct;A+=ct,xt!==0&&R-xt<I.storage&&(A+=R-xt),Y===0&&(H=A),A+=I.storage}let nt=G.type==="int"?Int32Array:G.type==="uint"?Uint32Array:Float32Array;G.__data=new nt((A-H)/Float32Array.BYTES_PER_ELEMENT),G.__offset=H}}let w=A%R;return w>0&&(A+=R-w),y.__size=A,y.__cache={},this}function S(y,E){let A={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(A.boundary=4,A.storage=4):y.isVector2?(A.boundary=8,A.storage=8):y.isVector3||y.isColor?(A.boundary=16,A.storage=12):y.isVector4?(A.boundary=16,A.storage=16):y.isMatrix3?(A.boundary=16,A.storage=48):y.isMatrix4?(A.boundary=16,A.storage=64):y.isTexture?Wt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(A.boundary=16,A.storage=y.byteLength):Wt("WebGLRenderer: Unsupported uniform value type.",y),E===!0&&(A.boundary=16,A.storage=Math.ceil(A.storage/16)*16),A}function g(y){let E=y.target;E.removeEventListener("dispose",g),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function p(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:p}}var j0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Hn=null;function Q0(){return Hn===null&&(Hn=new Ys(j0,16,16,gi,Cn),Hn.name="DFG_LUT",Hn.minFilter=Ke,Hn.magFilter=Ke,Hn.wrapS=Nn,Hn.wrapT=Nn,Hn.generateMipmaps=!1,Hn.needsUpdate=!0),Hn}var Ho=class{constructor(t={}){let{canvas:e=$h(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=en}=t;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=a;let S=f,g=new Set([ao,ro,so]),p=new Set([en,Rn,xs,Bi,eo,no]),y=new Uint32Array(4),E=new Int32Array(4),A={textures:[],min:[],max:[],resolution:[],intensity:[]},R=null,w=null,m=[],b=[],O=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Vn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,N=!1,G=null,D=null,V=null,H=null;this._outputColorSpace=ze;let nt=0,Y=0,st=null,j=-1,I=null,tt=new ge,ct=new ge,xt=null,K=new Gt(0),ht=0,St=e.width,yt=e.height,gt=1,Lt=null,re=null,Ut=new ge(0,0,St,yt),Ht=new ge(0,0,St,yt),Zt=!1,ot=new hi,Mt=new Ia,_t=!1,Pt=!1,bt=new ue,Xt=new B,Ft=new ge,Jt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Kt=!1;function ee(){return st===null?gt:1}let U=n;function Se(M,F){return e.getContext(M,F)}let $t,le,vt,xe,Bt,z,v,x,P,Z,X,et,it,k,W,lt,ut,T,L,$,rt,mt,dt;try{let M={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Et,!1),e.addEventListener("webglcontextrestored",wt,!1),e.addEventListener("webglcontextcreationerror",ft,!1),U===null){let F="webgl2";if(U=Se(F,M),U===null)throw Se(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ct()}catch(M){throw e.removeEventListener("webglcontextlost",Et,!1),e.removeEventListener("webglcontextrestored",wt,!1),e.removeEventListener("webglcontextcreationerror",ft,!1),Vt("WebGLRenderer: "+M.message),M}function Ct(){$t=new hg(U),$t.init(),rt=new q0(U,$t),le=new Qm(U,$t,t,rt),vt=new W0(U,$t),le.reversedDepthBuffer&&u&&vt.buffers.depth.setReversed(!0),D=U.createFramebuffer(),V=U.createFramebuffer(),H=U.createFramebuffer(),xe=new fg(U),Bt=new I0,z=new X0(U,$t,vt,Bt,le,rt,xe),v=new cg(C),x=new df(U),mt=new $m(U,x),P=new ug(U,x,xe,mt),Z=new mg(U,P,x,mt,xe),T=new pg(U,le,z),W=new tg(Bt),X=new C0(C,v,$t,le,mt,W),et=new K0(C,Bt),it=new L0,k=new B0($t),ut=new Km(C,v,vt,Z,_,l),lt=new H0(C,Z,le),dt=new $0(U,xe,le,vt),L=new jm(U,$t,xe),$=new dg(U,$t,xe),xe.programs=X.programs,C.capabilities=le,C.extensions=$t,C.properties=Bt,C.renderLists=it,C.shadowMap=lt,C.state=vt,C.info=xe}S!==en&&(O=new _g(S,e.width,e.height,o,s,r));let at=new Sc(C,U);this.xr=at,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let M=$t.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=$t.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return gt},this.setPixelRatio=function(M){M===void 0||M===gt||(gt=M,this.setSize(St,yt,!1))},this.getSize=function(M){return M.set(St,yt)},this.setSize=function(M,F,Q=!0){if(at.isPresenting){Wt("WebGLRenderer: Can't change size while VR device is presenting.");return}St=M,yt=F,e.width=Math.floor(M*gt),e.height=Math.floor(F*gt),Q===!0&&(e.style.width=M+"px",e.style.height=F+"px"),O!==null&&O.setSize(e.width,e.height),this.setViewport(0,0,M,F)},this.getDrawingBufferSize=function(M){return M.set(St*gt,yt*gt).floor()},this.setDrawingBufferSize=function(M,F,Q){St=M,yt=F,gt=Q,e.width=Math.floor(M*Q),e.height=Math.floor(F*Q),O!==null&&O.setSize(e.width,e.height),this.setViewport(0,0,M,F)},this.setEffects=function(M){if(S===en){Vt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let F=0;F<M.length;F++)if(M[F].isOutputPass===!0){Wt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}O.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(tt)},this.getViewport=function(M){return M.copy(Ut)},this.setViewport=function(M,F,Q,q){M.isVector4?Ut.set(M.x,M.y,M.z,M.w):Ut.set(M,F,Q,q),vt.viewport(tt.copy(Ut).multiplyScalar(ee()).round())},this.getScissor=function(M){return M.copy(Ht)},this.setScissor=function(M,F,Q,q){M.isVector4?Ht.set(M.x,M.y,M.z,M.w):Ht.set(M,F,Q,q),vt.scissor(ct.copy(Ht).multiplyScalar(ee()).round())},this.getScissorTest=function(){return Zt},this.setScissorTest=function(M){vt.setScissorTest(Zt=M)},this.setOpaqueSort=function(M){Lt=M},this.setTransparentSort=function(M){re=M},this.getClearColor=function(M){return M.copy(ut.getClearColor())},this.setClearColor=function(){ut.setClearColor(...arguments)},this.getClearAlpha=function(){return ut.getClearAlpha()},this.setClearAlpha=function(){ut.setClearAlpha(...arguments)},this.clear=function(M=!0,F=!0,Q=!0){let q=0;if(M){let J=!1;if(st!==null){let At=st.texture.format;J=g.has(At)}if(J){let At=st.texture.type,Dt=p.has(At),Tt=ut.getClearColor(),It=ut.getClearAlpha(),zt=Tt.r,qt=Tt.g,ne=Tt.b;Dt?(y[0]=zt,y[1]=qt,y[2]=ne,y[3]=It,U.clearBufferuiv(U.COLOR,0,y)):(E[0]=zt,E[1]=qt,E[2]=ne,E[3]=It,U.clearBufferiv(U.COLOR,0,E))}else q|=U.COLOR_BUFFER_BIT}F&&(q|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Q&&(q|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&U.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),G=M},this.dispose=function(){e.removeEventListener("webglcontextlost",Et,!1),e.removeEventListener("webglcontextrestored",wt,!1),e.removeEventListener("webglcontextcreationerror",ft,!1),O!==null&&O.dispose(),ut.dispose(),it.dispose(),k.dispose(),z.dispose(),Bt.dispose(),v.dispose(),Z.dispose(),P.dispose(),mt.dispose(),dt.dispose(),X.dispose(),at.dispose(),at.removeEventListener("sessionstart",Es),at.removeEventListener("sessionend",be),ae.stop()};function Et(M){M.preventDefault(),rc("WebGLRenderer: Context Lost."),N=!0}function wt(){rc("WebGLRenderer: Context Restored."),N=!1;let M=xe.autoReset,F=lt.enabled,Q=lt.autoUpdate,q=lt.needsUpdate,J=lt.type;Ct(),xe.autoReset=M,lt.enabled=F,lt.autoUpdate=Q,lt.needsUpdate=q,lt.type=J}function ft(M){Vt("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function kt(M){let F=M.target;F.removeEventListener("dispose",kt),Te(F)}function Te(M){sn(M),Bt.remove(M)}function sn(M){let F=Bt.get(M).programs;F!==void 0&&(F.forEach(function(Q){X.releaseProgram(Q)}),(M.isShaderMaterial||M.isNodeMaterial)&&X.releaseShaderCache(M))}this.renderBufferDirect=function(M,F,Q,q,J,At){F===null&&(F=Jt);let Dt=J.isMesh&&J.matrixWorld.determinantAffine()<0,Tt=Ju(M,F,Q,q,J);vt.setMaterial(q,Dt);let It=Q.index,zt=1;if(q.wireframe===!0){if(It=P.getWireframeAttribute(Q),It===void 0)return;zt=2}let qt=Q.drawRange,ne=Q.attributes.position,Ot=qt.start*zt,te=(qt.start+qt.count)*zt;At!==null&&(Ot=Math.max(Ot,At.start*zt),te=Math.min(te,(At.start+At.count)*zt)),It!==null?(Ot=Math.max(Ot,0),te=Math.min(te,It.count)):ne!=null&&(Ot=Math.max(Ot,0),te=Math.min(te,ne.count));let Ee=te-Ot;if(Ee<0||Ee===1/0)return;mt.setup(J,q,Tt,Q,It);let pe,de=L;if(It!==null&&(pe=x.get(It),de=$,de.setIndex(pe)),J.isMesh)q.wireframe===!0?(vt.setLineWidth(q.wireframeLinewidth*ee()),de.setMode(U.LINES)):de.setMode(U.TRIANGLES);else if(J.isLine){let Ge=q.linewidth;Ge===void 0&&(Ge=1),vt.setLineWidth(Ge*ee()),J.isLineSegments?de.setMode(U.LINES):J.isLineLoop?de.setMode(U.LINE_LOOP):de.setMode(U.LINE_STRIP)}else J.isPoints?de.setMode(U.POINTS):J.isSprite&&de.setMode(U.TRIANGLES);if(J.isBatchedMesh)if($t.get("WEBGL_multi_draw"))de.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let Ge=J._multiDrawStarts,Nt=J._multiDrawCounts,Ze=J._multiDrawCount,oe=It?x.get(It).bytesPerElement:1,yi=Bt.get(q).currentProgram.getUniforms();for(let He=0;He<Ze;He++)yi.setValue(U,"_gl_DrawID",He),de.render(Ge[He]/oe,Nt[He])}else if(J.isInstancedMesh)de.renderInstances(Ot,Ee,J.count);else if(Q.isInstancedBufferGeometry){let Ge=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Nt=Math.min(Q.instanceCount,Ge);de.renderInstances(Ot,Ee,Nt)}else de.render(Ot,Ee)};function ki(M,F,Q,q){G!==null&&M.isNodeMaterial&&G.setObject(q,M),_t===!0&&W.setState(M,Q,!1),M.transparent===!0&&M.side===Re&&M.forceSinglePass===!1?(M.side=Ve,M.needsUpdate=!0,Cs(M,F,q),M.side=pi,M.needsUpdate=!0,Cs(M,F,q),M.side=Re):Cs(M,F,q)}this.compile=function(M,F,Q=null){Q===null&&(Q=M),G!==null&&G.renderStart(M,F,Q),w=k.get(Q),w.init(F),b.push(w),Q.traverseVisible(function(J){J.isLight&&J.layers.test(F.layers)&&(w.pushLight(J),J.castShadow&&w.pushShadow(J))}),M!==Q&&M.traverseVisible(function(J){J.isLight&&J.layers.test(F.layers)&&(w.pushLight(J),J.castShadow&&w.pushShadow(J))}),w.setupLights(),G!==null&&G.updateLights(w.state.lightsArray),Pt=this.localClippingEnabled,_t=W.init(this.clippingPlanes,Pt),_t===!0&&W.setGlobalState(this.clippingPlanes,F),G!==null&&lt.render(w.state.shadowsArray,Q,F);let q=new Set;return M.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let At=J.material;if(At)if(Array.isArray(At))for(let Dt=0;Dt<At.length;Dt++){let Tt=At[Dt];ki(Tt,Q,F,J),q.add(Tt)}else ki(At,Q,F,J),q.add(At)}),w=b.pop(),G!==null&&G.renderEnd(),q},this.compileAsync=function(M,F,Q=null){let q=this.compile(M,F,Q);return new Promise(J=>{function At(){if(q.forEach(function(Dt){let It=Bt.get(Dt).currentProgram;(It===void 0||It.isReady())&&q.delete(Dt)}),q.size===0){J(M);return}setTimeout(At,10)}$t.get("KHR_parallel_shader_compile")!==null?At():setTimeout(At,10)})};let xi=null;function Or(M){xi&&xi(M)}function Es(){ae.stop()}function be(){ae.start()}let ae=new Iu;ae.setAnimationLoop(Or),typeof self<"u"&&ae.setContext(self),this.setAnimationLoop=function(M){xi=M,at.setAnimationLoop(M),M===null?ae.stop():ae.start()},at.addEventListener("sessionstart",Es),at.addEventListener("sessionend",be),this.render=function(M,F){if(F!==void 0&&F.isCamera!==!0){Vt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;G!==null&&G.renderStart(M,F);let Q=at.enabled===!0&&at.isPresenting===!0,q=O!==null&&(st===null||Q)&&O.begin(C,st);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(O===null||O.isCompositing()===!1)&&(at.cameraAutoUpdate===!0&&at.updateCamera(F),F=at.getCamera()),M.isScene===!0&&M.onBeforeRender(C,M,F,st),w=k.get(M,b.length),w.init(F),w.state.textureUnits=z.getTextureUnits(),b.push(w),bt.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?Mt.setFromArrayCamera(F):ot.setFromProjectionMatrix(bt,pn,F.reversedDepth),Pt=this.localClippingEnabled,_t=W.init(this.clippingPlanes,Pt),R=it.get(M,m.length),R.init(),m.push(R),this.info.render.frame++,at.enabled===!0&&at.isPresenting===!0){let Dt=C.xr.getDepthSensingMesh();Dt!==null&&fe(Dt,F,-1/0,C.sortObjects)}fe(M,F,0,C.sortObjects),R.finish(),G!==null&&G.updateLights(w.state.lightsArray),C.sortObjects===!0&&R.sort(Lt,re),Kt=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,Kt&&ut.addToRenderList(R,M),this.info.autoReset===!0&&this.info.reset(),_t===!0&&W.beginShadows();let J=w.state.shadowsArray;if(lt.render(J,M,F),_t===!0&&W.endShadows(),(q&&O.hasRenderPass())===!1){let Dt=R.opaque,Tt=R.transmissive;if(w.setupLights(),F.isArrayCamera){let It=F.cameras;if(Tt.length>0)for(let zt=0,qt=It.length;zt<qt;zt++){let ne=It[zt];Rs(Dt,Tt,M,ne)}Kt&&ut.render(M);for(let zt=0,qt=It.length;zt<qt;zt++){let ne=It[zt];rn(R,M,ne,ne.viewport)}}else Tt.length>0&&Rs(Dt,Tt,M,F),Kt&&ut.render(M),rn(R,M,F)}st!==null&&Y===0&&(z.updateMultisampleRenderTarget(st),z.updateRenderTargetMipmap(st)),q&&O.end(C),M.isScene===!0&&M.onAfterRender(C,M,F),mt.resetDefaultState(),j=-1,I=null,b.pop(),b.length>0?(w=b[b.length-1],z.setTextureUnits(w.state.textureUnits),_t===!0&&W.setGlobalState(C.clippingPlanes,w.state.camera)):w=null,m.pop(),m.length>0?R=m[m.length-1]:R=null,G!==null&&G.renderEnd()};function fe(M,F,Q,q){if(M.visible===!1)return;if(M.layers.test(F.layers)){if(M.isGroup)Q=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(F);else if(M.isLight)w.pushLight(M),M.castShadow&&w.pushShadow(M);else if(M.isSprite){let Dt=F.isArrayCamera?Mt:ot;if(!M.frustumCulled||M.intersectsFrustum(Dt)){q&&Ft.setFromMatrixPosition(M.matrixWorld).applyMatrix4(bt);let Tt=Z.update(M),It=M.material;It.visible&&R.push(M,Tt,It,Q,Ft.z,null,F)}}else if(M.isMesh||M.isLine||M.isPoints){let Dt=F.isArrayCamera?Mt:ot;if(!M.frustumCulled||M.intersectsFrustum(Dt)){let Tt=Z.update(M),It=M.material;if(q&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Ft.copy(M.boundingSphere.center)):(Tt.boundingSphere===null&&Tt.computeBoundingSphere(),Ft.copy(Tt.boundingSphere.center)),Ft.applyMatrix4(M.matrixWorld).applyMatrix4(bt)),Array.isArray(It)){let zt=Tt.groups;for(let qt=0,ne=zt.length;qt<ne;qt++){let Ot=zt[qt],te=It[Ot.materialIndex];te&&te.visible&&R.push(M,Tt,te,Q,Ft.z,Ot,F)}}else It.visible&&R.push(M,Tt,It,Q,Ft.z,null,F)}}}let At=M.children;for(let Dt=0,Tt=At.length;Dt<Tt;Dt++)fe(At[Dt],F,Q,q)}function rn(M,F,Q,q){let{opaque:J,transmissive:At,transparent:Dt}=M;w.setupLightsView(Q),_t===!0&&W.setGlobalState(C.clippingPlanes,Q),q&&vt.viewport(tt.copy(q)),J.length>0&&vi(J,F,Q),At.length>0&&vi(At,F,Q),Dt.length>0&&vi(Dt,F,Q),vt.buffers.depth.setTest(!0),vt.buffers.depth.setMask(!0),vt.buffers.color.setMask(!0),vt.setPolygonOffset(!1)}function Rs(M,F,Q,q){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[q.id]===void 0){let Ot=$t.has("EXT_color_buffer_half_float")||$t.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[q.id]=new ln(1,1,{generateMipmaps:!0,type:Ot?Cn:en,minFilter:Oi,samples:Math.max(4,le.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ie.workingColorSpace})}let At=w.state.transmissionRenderTarget[q.id],Dt=q.viewport||tt;At.setSize(Dt.z*C.transmissionResolutionScale,Dt.w*C.transmissionResolutionScale);let Tt=C.getRenderTarget(),It=C.getActiveCubeFace(),zt=C.getActiveMipmapLevel();C.setRenderTarget(At),C.getClearColor(K),ht=C.getClearAlpha(),ht<1&&C.setClearColor(16777215,.5),C.clear(),Kt&&ut.render(Q);let qt=C.toneMapping;C.toneMapping=Vn;let ne=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),w.setupLightsView(q),_t===!0&&W.setGlobalState(C.clippingPlanes,q),vi(M,Q,q),z.updateMultisampleRenderTarget(At),z.updateRenderTargetMipmap(At),$t.has("WEBGL_multisampled_render_to_texture")===!1){let Ot=!1;for(let te=0,Ee=F.length;te<Ee;te++){let pe=F[te],{object:de,geometry:Ge,material:Nt,group:Ze}=pe;if(Nt.side===Re&&de.layers.test(q.layers)){let oe=Nt.side;Nt.side=Ve,Nt.needsUpdate=!0,Cc(de,Q,q,Ge,Nt,Ze),Nt.side=oe,Nt.needsUpdate=!0,Ot=!0}}Ot===!0&&(z.updateMultisampleRenderTarget(At),z.updateRenderTargetMipmap(At))}C.setRenderTarget(Tt,It,zt),C.setClearColor(K,ht),ne!==void 0&&(q.viewport=ne),C.toneMapping=qt}function vi(M,F,Q){let q=F.isScene===!0?F.overrideMaterial:null;for(let J=0,At=M.length;J<At;J++){let Dt=M[J],{object:Tt,geometry:It,group:zt}=Dt,qt=Dt.material;qt.allowOverride===!0&&q!==null&&(qt=q),Tt.layers.test(Q.layers)&&Cc(Tt,F,Q,It,qt,zt)}}function Cc(M,F,Q,q,J,At){G!==null&&J.isNodeMaterial&&G.setObject(M,J),M.onBeforeRender(C,F,Q,q,J,At),M.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),J.onBeforeRender(C,F,Q,q,M,At),J.transparent===!0&&J.side===Re&&J.forceSinglePass===!1?(J.side=Ve,J.needsUpdate=!0,C.renderBufferDirect(Q,F,q,J,M,At),J.side=pi,J.needsUpdate=!0,C.renderBufferDirect(Q,F,q,J,M,At),J.side=Re):C.renderBufferDirect(Q,F,q,J,M,At),M.onAfterRender(C,F,Q,q,J,At)}function Ic(M){let F=0;for(let Q of M)Q.texture!==null&&F++;return F}function Cs(M,F,Q){F.isScene!==!0&&(F=Jt);let q=Bt.get(M),J=w.state.lights,At=w.state.shadowsArray,Dt=J.state.version,Tt=X.getParameters(M,J.state,At,F,Q,w.state.lightProbeGridArray),It=X.getProgramCacheKey(Tt),zt=q.programs;q.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?F.environment:null,q.fog=F.fog;let qt=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;q.envMap=v.get(M.envMap||q.environment,qt),q.envMapRotation=q.environment!==null&&M.envMap===null?F.environmentRotation:M.envMapRotation,zt===void 0&&(M.addEventListener("dispose",kt),zt=new Map,q.programs=zt,q.programVariants=new Map);let ne=zt.get(It);if(ne!==void 0){if(q.currentProgram===ne&&q.lightsStateVersion===Dt)return Lc(M,Tt),ne}else Tt.uniforms=X.getUniforms(M),G!==null&&M.isNodeMaterial&&G.build(M,Q,Tt),M.onBeforeCompile(Tt,C),ne=X.acquireProgram(Tt,It),zt.set(It,ne),q.uniforms=Tt.uniforms;let Ot=q.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Ot.clippingPlanes=W.uniform),Lc(M,Tt),q.needsLights=$u(M),q.lightsStateVersion=Dt,q.needsLights&&(Ot.ambientLightColor.value=J.state.ambient,Ot.sunLights.value=J.state.sun,Ot.sunLightShadows.value=J.state.sunShadow,Ot.directionalLights.value=J.state.directional,Ot.directionalLightShadows.value=J.state.directionalShadow,Ot.spotLights.value=J.state.spot,Ot.spotLightShadows.value=J.state.spotShadow,Ot.rectAreaLights.value=J.state.rectArea,Ot.ltc_1.value=J.state.rectAreaLTC1,Ot.ltc_2.value=J.state.rectAreaLTC2,Ot.pointLights.value=J.state.point,Ot.pointLightShadows.value=J.state.pointShadow,Ot.hemisphereLights.value=J.state.hemi,Ot.sunShadowMatrix.value=J.state.sunShadowMatrix,Ot.sunShadowCascade.value=J.state.sunShadowCascade,Ot.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Ot.spotLightMatrix.value=J.state.spotLightMatrix,Ot.spotLightMap.value=J.state.spotLightMap,Ot.pointShadowMatrix.value=J.state.pointShadowMatrix),q.numLightProbeGrids=Ic(w.state.lightProbeGridArray),q.currentProgram=ne,q.uniformsList=null,ne}function Zu(M,F,Q,q,J){let At=Bt.get(M),Dt=At.currentProgram.id+","+q+","+J,Tt=At.programVariants.get(Dt);return Tt===void 0?(Tt=Cs(M,F,Q),At.programVariants.set(Dt,Tt)):(At.currentProgram=Tt,At.uniformsList=null,At.outputColorSpace=q,At.toneMapping=J),Tt}function Pc(M){if(M.uniformsList===null){let F=M.currentProgram.getUniforms();M.uniformsList=ys.seqWithValue(F.seq,M.uniforms)}return M.uniformsList}function Lc(M,F){let Q=Bt.get(M);Q.outputColorSpace=F.outputColorSpace,Q.batching=F.batching,Q.batchingColor=F.batchingColor,Q.instancing=F.instancing,Q.instancingColor=F.instancingColor,Q.instancingMorph=F.instancingMorph,Q.skinning=F.skinning,Q.morphTargets=F.morphTargets,Q.morphNormals=F.morphNormals,Q.morphColors=F.morphColors,Q.morphTargetsCount=F.morphTargetsCount,Q.numClippingPlanes=F.numClippingPlanes,Q.numIntersection=F.numClipIntersection,Q.vertexAlphas=F.vertexAlphas,Q.vertexTangents=F.vertexTangents,Q.toneMapping=F.toneMapping}function Ju(M,F,Q,q,J){F.isScene!==!0&&(F=Jt),z.resetTextureUnits();let At=F.fog,Dt=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?F.environment:null,Tt=st===null?C.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:ie.workingColorSpace,It=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,zt=v.get(q.envMap||Dt,It),qt=q.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,ne=!!Q.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Ot=!!Q.morphAttributes.position,te=!!Q.morphAttributes.normal,Ee=!!Q.morphAttributes.color,pe=Vn;q.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(pe=C.toneMapping);let de=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,Ge=de!==void 0?de.length:0,Nt=Bt.get(q),Ze=w.state.lights;if(_t===!0&&(Pt===!0||M!==I)){let ve=M===I&&q.id===j;W.setState(q,M,ve)}let oe=!1,yi=!1;q.version===Nt.__version?Nt.needsLights&&Nt.lightsStateVersion!==Ze.state.version||J.isBatchedMesh&&Nt.batching===!1||!J.isBatchedMesh&&Nt.batching===!0||J.isBatchedMesh&&Nt.batchingColor===!0&&J._colorsTexture===null||J.isBatchedMesh&&Nt.batchingColor===!1&&J._colorsTexture!==null||J.isInstancedMesh&&Nt.instancing===!1||!J.isInstancedMesh&&Nt.instancing===!0||J.isSkinnedMesh&&Nt.skinning===!1||!J.isSkinnedMesh&&Nt.skinning===!0||J.isInstancedMesh&&Nt.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&Nt.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&Nt.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&Nt.instancingMorph===!1&&J.morphTexture!==null||Nt.envMap!==zt||q.fog===!0&&Nt.fog!==At||Nt.numClippingPlanes!==void 0&&(Nt.numClippingPlanes!==W.numPlanes||Nt.numIntersection!==W.numIntersection)||Nt.vertexAlphas!==qt||Nt.vertexTangents!==ne||Nt.morphTargets!==Ot||Nt.morphNormals!==te||Nt.morphColors!==Ee||Nt.morphTargetsCount!==Ge||Nt.numLightProbeGrids!==Ic(w.state.lightProbeGridArray)?oe=!0:(Nt.outputColorSpace!==Tt||Nt.toneMapping!==pe)&&(yi=!0):(oe=!0,Nt.__version=q.version);let He=Nt.currentProgram;(oe===!0||yi===!0)&&(He=yi===!0?Zu(q,F,J,Tt,pe):Cs(q,F,J),G&&q.isNodeMaterial&&G.onUpdateProgram(q,He,Nt));let Br=!1,ii=!1,Mi=!1,se=He.getUniforms(),Ue=Nt.uniforms;if(vt.useProgram(He.program)&&(Br=!0,ii=!0,Mi=!0),q.id!==j&&(j=q.id,ii=!0),Br||I!==M){vt.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),se.setValue(U,"projectionMatrix",M.projectionMatrix),se.setValue(U,"viewMatrix",M.matrixWorldInverse);let Pe=se.map.cameraPosition;Pe!==void 0&&Pe.setValue(U,Xt.setFromMatrixPosition(M.matrixWorld)),le.logarithmicDepthBuffer&&se.setValue(U,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&se.setValue(U,"isOrthographic",M.isOrthographicCamera===!0),I!==M&&(I=M,ii=!0,Mi=!0)}if(Nt.needsLights&&(Ze.state.sunShadowMap.length>0&&se.setValue(U,"sunShadowMap",Ze.state.sunShadowMap,z),Ze.state.directionalShadowMap.length>0&&se.setValue(U,"directionalShadowMap",Ze.state.directionalShadowMap,z),Ze.state.spotShadowMap.length>0&&se.setValue(U,"spotShadowMap",Ze.state.spotShadowMap,z),Ze.state.pointShadowMap.length>0&&se.setValue(U,"pointShadowMap",Ze.state.pointShadowMap,z)),J.isSkinnedMesh){se.setOptional(U,J,"bindMatrix"),se.setOptional(U,J,"bindMatrixInverse");let ve=J.skeleton;ve&&(ve.boneTexture===null&&ve.computeBoneTexture(),se.setValue(U,"boneTexture",ve.boneTexture,z))}J.isBatchedMesh&&(se.setOptional(U,J,"batchingTexture"),se.setValue(U,"batchingTexture",J._matricesTexture,z),se.setOptional(U,J,"batchingIdTexture"),se.setValue(U,"batchingIdTexture",J._indirectTexture,z),se.setOptional(U,J,"batchingColorTexture"),J._colorsTexture!==null&&se.setValue(U,"batchingColorTexture",J._colorsTexture,z));let yn=Q.morphAttributes;if((yn.position!==void 0||yn.normal!==void 0||yn.color!==void 0)&&T.update(J,Q,He),(ii||Nt.receiveShadow!==J.receiveShadow)&&(Nt.receiveShadow=J.receiveShadow,se.setValue(U,"receiveShadow",J.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&F.environment!==null&&(Ue.envMapIntensity.value=F.environmentIntensity),Ue.dfgLUT!==void 0&&(Ue.dfgLUT.value=Q0()),ii){if(se.setValue(U,"toneMappingExposure",C.toneMappingExposure),Nt.needsLights&&Ku(Ue,Mi),At&&q.fog===!0&&et.refreshFogUniforms(Ue,At),et.refreshMaterialUniforms(Ue,q,gt,yt,w.state.transmissionRenderTarget[M.id]),Nt.needsLights&&Nt.numLightProbeGrids>0){let ve=A,Pe=0;for(let Pn of w.state.lightProbeGridArray)Pn.texture!==null&&(ve.textures[Pe]=Pn.texture,ve.min[Pe]=Pn.boundingBox.min,ve.max[Pe]=Pn.boundingBox.max,ve.resolution[Pe]=Pn.resolution,ve.intensity[Pe]=Pn.intensity,Pe++);for(let Pn in ve)ve[Pn].length=Pe;Ue.probesSH.value=ve.textures,Ue.probesMin.value=ve.min,Ue.probesMax.value=ve.max,Ue.probesResolution.value=ve.resolution,Ue.probesIntensity.value=ve.intensity}ys.upload(U,Pc(Nt),Ue,z)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(ys.upload(U,Pc(Nt),Ue,z),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&se.setValue(U,"center",J.center),se.setValue(U,"modelViewMatrix",J.modelViewMatrix),se.setValue(U,"normalMatrix",J.normalMatrix),se.setValue(U,"modelMatrix",J.matrixWorld),q.uniformsGroups!==void 0){let ve=q.uniformsGroups;for(let Pe=0,Pn=ve.length;Pe<Pn;Pe++){let Nc=ve[Pe];dt.update(Nc,He),dt.bind(Nc,He)}}return He}function Ku(M,F){M.ambientLightColor.needsUpdate=F,M.sunLights.needsUpdate=F,M.sunLightShadows.needsUpdate=F,M.directionalLights.needsUpdate=F,M.directionalLightShadows.needsUpdate=F,M.pointLights.needsUpdate=F,M.pointLightShadows.needsUpdate=F,M.spotLights.needsUpdate=F,M.spotLightShadows.needsUpdate=F,M.rectAreaLights.needsUpdate=F,M.hemisphereLights.needsUpdate=F}function $u(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return nt},this.getActiveMipmapLevel=function(){return Y},this.getRenderTarget=function(){return st},this.setRenderTargetTextures=function(M,F,Q){let q=Bt.get(M);q.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),Bt.get(M.texture).__webglTexture=F,Bt.get(M.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:Q,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,F){let Q=Bt.get(M);Q.__webglFramebuffer=F,Q.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(M,F=0,Q=0){st=M,nt=F,Y=Q;let q=null,J=!1,At=!1;if(M){let Tt=Bt.get(M);if(Tt.__useDefaultFramebuffer!==void 0){vt.bindFramebuffer(U.FRAMEBUFFER,Tt.__webglFramebuffer),tt.copy(M.viewport),ct.copy(M.scissor),xt=M.scissorTest,vt.viewport(tt),vt.scissor(ct),vt.setScissorTest(xt),j=-1;return}else if(Tt.__webglFramebuffer===void 0)z.setupRenderTarget(M);else if(Tt.__hasExternalTextures)z.rebindTextures(M,Bt.get(M.texture).__webglTexture,Bt.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let qt=M.depthTexture;if(Tt.__boundDepthTexture!==qt){if(qt!==null&&Bt.has(qt)&&(M.width!==qt.image.width||M.height!==qt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");z.setupDepthRenderbuffer(M)}}let It=M.texture;(It.isData3DTexture||It.isDataArrayTexture||It.isCompressedArrayTexture)&&(At=!0);let zt=Bt.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(zt[F])?q=zt[F][Q]:q=zt[F],J=!0):M.samples>0&&z.useMultisampledRTT(M)===!1?q=Bt.get(M).__webglMultisampledFramebuffer:Array.isArray(zt)?q=zt[Q]:q=zt,tt.copy(M.viewport),ct.copy(M.scissor),xt=M.scissorTest}else tt.copy(Ut).multiplyScalar(gt).round(),ct.copy(Ht).multiplyScalar(gt).round(),xt=Zt;if(Q!==0&&(q=D),vt.bindFramebuffer(U.FRAMEBUFFER,q)&&vt.drawBuffers(M,q),vt.viewport(tt),vt.scissor(ct),vt.setScissorTest(xt),J){let Tt=Bt.get(M.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+F,Tt.__webglTexture,Q)}else if(At){let Tt=F;for(let It=0;It<M.textures.length;It++){let zt=Bt.get(M.textures[It]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+It,zt.__webglTexture,Q,Tt)}}else if(M!==null&&Q!==0){let Tt=Bt.get(M.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Tt.__webglTexture,Q)}j=-1};function Dc(M){let F=Bt.get(M);return(F.__readFormat!==M.format||F.__readType!==M.type)&&(F.__readFormat=M.format,F.__readType=M.type,F.__formatReadable=le.textureFormatReadable(M.format),F.__typeReadable=le.textureTypeReadable(M.type)),F}this.readRenderTargetPixels=function(M,F,Q,q,J,At,Dt,Tt=0){if(!(M&&M.isWebGLRenderTarget)){Vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let It=Bt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Dt!==void 0&&(It=It[Dt]),Array.isArray(It)&&(It=It[0]),It){let zt=vt.getBoundFramebuffer(U.READ_FRAMEBUFFER);vt.bindFramebuffer(U.READ_FRAMEBUFFER,It);try{let qt=M.textures[Tt],ne=qt.format,Ot=qt.type;M.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Tt);let te=Dc(qt);if(te.__formatReadable===!1){Vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(te.__typeReadable===!1){Vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=M.width-q&&Q>=0&&Q<=M.height-J&&U.readPixels(F,Q,q,J,rt.convert(ne),rt.convert(Ot),At)}finally{vt.bindFramebuffer(U.READ_FRAMEBUFFER,zt)}}},this.readRenderTargetPixelsAsync=async function(M,F,Q,q,J,At,Dt,Tt=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let It=Bt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Dt!==void 0&&(It=It[Dt]),Array.isArray(It)&&(It=It[0]),It)if(F>=0&&F<=M.width-q&&Q>=0&&Q<=M.height-J){let zt=vt.getBoundFramebuffer(U.READ_FRAMEBUFFER);vt.bindFramebuffer(U.READ_FRAMEBUFFER,It);let qt=M.textures[Tt],ne=qt.format,Ot=qt.type;M.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Tt);let te=Dc(qt);if(te.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(te.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ee=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Ee),U.bufferData(U.PIXEL_PACK_BUFFER,At.byteLength,U.STREAM_READ),U.readPixels(F,Q,q,J,rt.convert(ne),rt.convert(Ot),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),vt.bindFramebuffer(U.READ_FRAMEBUFFER,zt);let pe=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Qh(U,pe,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Ee),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,At),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(Ee),U.deleteSync(pe),At}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,F=null,Q=0){let q=Math.pow(2,-Q),J=Math.floor(M.image.width*q),At=Math.floor(M.image.height*q),Dt=F!==null?F.x:0,Tt=F!==null?F.y:0;z.setTexture2D(M,0),vt.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,Q,0,0,Dt,Tt,J,At),vt.unbindTexture()},this.copyTextureToTexture=function(M,F,Q=null,q=null,J=0,At=0){let Dt,Tt,It,zt,qt,ne,Ot,te,Ee,pe=M.isCompressedTexture?M.mipmaps[At]:M.image;if(Q!==null)Dt=Q.max.x-Q.min.x,Tt=Q.max.y-Q.min.y,It=Q.isBox3?Q.max.z-Q.min.z:1,zt=Q.min.x,qt=Q.min.y,ne=Q.isBox3?Q.min.z:0;else{let se=Math.pow(2,-J);Dt=Math.floor(M.width*se),Tt=Math.floor(M.height*se),M.isDataArrayTexture?It=pe.depth:M.isData3DTexture?It=Math.floor(pe.depth*se):It=1,zt=0,qt=0,ne=0}q!==null?(Ot=q.x,te=q.y,Ee=q.z):(Ot=0,te=0,Ee=0);let de=rt.convert(F.format),Ge=rt.convert(F.type),Nt;F.isData3DTexture?(z.setTexture3D(F,0),Nt=U.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(z.setTexture2DArray(F,0),Nt=U.TEXTURE_2D_ARRAY):(z.setTexture2D(F,0),Nt=U.TEXTURE_2D),vt.activeTexture(U.TEXTURE0),vt.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,F.flipY),vt.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),vt.pixelStorei(U.UNPACK_ALIGNMENT,F.unpackAlignment);let Ze=vt.getParameter(U.UNPACK_ROW_LENGTH),oe=vt.getParameter(U.UNPACK_IMAGE_HEIGHT),yi=vt.getParameter(U.UNPACK_SKIP_PIXELS),He=vt.getParameter(U.UNPACK_SKIP_ROWS),Br=vt.getParameter(U.UNPACK_SKIP_IMAGES);vt.pixelStorei(U.UNPACK_ROW_LENGTH,pe.width),vt.pixelStorei(U.UNPACK_IMAGE_HEIGHT,pe.height),vt.pixelStorei(U.UNPACK_SKIP_PIXELS,zt),vt.pixelStorei(U.UNPACK_SKIP_ROWS,qt),vt.pixelStorei(U.UNPACK_SKIP_IMAGES,ne);let ii=M.isDataArrayTexture||M.isData3DTexture,Mi=F.isDataArrayTexture||F.isData3DTexture;if(M.isDepthTexture){let se=Bt.get(M),Ue=Bt.get(F),yn=Bt.get(se.__renderTarget),ve=Bt.get(Ue.__renderTarget);vt.bindFramebuffer(U.READ_FRAMEBUFFER,yn.__webglFramebuffer),vt.bindFramebuffer(U.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let Pe=0;Pe<It;Pe++)ii&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Bt.get(M).__webglTexture,J,ne+Pe),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Bt.get(F).__webglTexture,At,Ee+Pe)),U.blitFramebuffer(zt,qt,zt+Dt,qt+Tt,Ot,te,Ot+Dt,te+Tt,U.DEPTH_BUFFER_BIT,U.NEAREST);vt.bindFramebuffer(U.READ_FRAMEBUFFER,null),vt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(J!==0||M.isRenderTargetTexture||Bt.has(M)){let se=Bt.get(M),Ue=Bt.get(F);vt.bindFramebuffer(U.READ_FRAMEBUFFER,V),vt.bindFramebuffer(U.DRAW_FRAMEBUFFER,H);for(let yn=0;yn<It;yn++)ii?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,se.__webglTexture,J,ne+yn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,se.__webglTexture,J),Mi?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ue.__webglTexture,At,Ee+yn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ue.__webglTexture,At),J!==0?U.blitFramebuffer(zt,qt,zt+Dt,qt+Tt,Ot,te,Ot+Dt,te+Tt,U.COLOR_BUFFER_BIT,U.NEAREST):Mi?U.copyTexSubImage3D(Nt,At,Ot,te,Ee+yn,zt,qt,Dt,Tt):U.copyTexSubImage2D(Nt,At,Ot,te,zt,qt,Dt,Tt);vt.bindFramebuffer(U.READ_FRAMEBUFFER,null),vt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Mi?M.isDataTexture||M.isData3DTexture?U.texSubImage3D(Nt,At,Ot,te,Ee,Dt,Tt,It,de,Ge,pe.data):F.isCompressedArrayTexture?U.compressedTexSubImage3D(Nt,At,Ot,te,Ee,pe.width,pe.height,It,de,pe.data):U.texSubImage3D(Nt,At,Ot,te,Ee,Dt,Tt,It,de,Ge,pe):M.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,At,Ot,te,Dt,Tt,de,Ge,pe.data):M.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,At,Ot,te,pe.width,pe.height,de,pe.data):U.texSubImage2D(U.TEXTURE_2D,At,Ot,te,Dt,Tt,de,Ge,pe);vt.pixelStorei(U.UNPACK_ROW_LENGTH,Ze),vt.pixelStorei(U.UNPACK_IMAGE_HEIGHT,oe),vt.pixelStorei(U.UNPACK_SKIP_PIXELS,yi),vt.pixelStorei(U.UNPACK_SKIP_ROWS,He),vt.pixelStorei(U.UNPACK_SKIP_IMAGES,Br),At===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&U.generateMipmap(Nt),vt.unbindTexture()},this.initRenderTarget=function(M){Bt.get(M).__webglFramebuffer===void 0&&z.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?z.setTextureCube(M,0):M.isData3DTexture?z.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?z.setTexture2DArray(M,0):z.setTexture2D(M,0),vt.unbindTexture()},this.resetState=function(){nt=0,Y=0,st=null,vt.reset(),mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return pn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ie._getDrawingBufferColorSpace(t),e.unpackColorSpace=ie._getUnpackColorSpace()}};var Ir=new B;function _n(i,t,e,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;Ir.copy(t),Ir[n]=0,Ir.normalize();let c=.5*a/(a+o),h=1-Ir.angleTo(i)/l;return Math.sign(Ir[e])===1?h*c:o/(a+o)+c+c*(1-h)}var Pr=class i extends En{constructor(t=1,e=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new B,c=new B,h=new B(t,e,n).divideScalar(2).subScalar(r),d=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,_=d.length/6,S=new B,g=.5/a;for(let p=0,y=0;p<d.length;p+=3,y+=2)switch(l.fromArray(d,p),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),d[p+0]=h.x*Math.sign(l.x)+c.x*r,d[p+1]=h.y*Math.sign(l.y)+c.y*r,d[p+2]=h.z*Math.sign(l.z)+c.z*r,u[p+0]=c.x,u[p+1]=c.y,u[p+2]=c.z,Math.floor(p/_)){case 0:S.set(1,0,0),f[y+0]=_n(S,c,"z","y",r,n),f[y+1]=1-_n(S,c,"y","z",r,e);break;case 1:S.set(-1,0,0),f[y+0]=1-_n(S,c,"z","y",r,n),f[y+1]=1-_n(S,c,"y","z",r,e);break;case 2:S.set(0,1,0),f[y+0]=1-_n(S,c,"x","z",r,t),f[y+1]=_n(S,c,"z","x",r,n);break;case 3:S.set(0,-1,0),f[y+0]=1-_n(S,c,"x","z",r,t),f[y+1]=1-_n(S,c,"z","x",r,n);break;case 4:S.set(0,0,1),f[y+0]=1-_n(S,c,"x","y",r,t),f[y+1]=1-_n(S,c,"y","x",r,e);break;case 5:S.set(0,0,-1),f[y+0]=_n(S,c,"x","y",r,t),f[y+1]=1-_n(S,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};var Vu="data:image/webp;base64,UklGRtJoAQBXRUJQVlA4WAoAAAAQAAAA5wMArwQAQUxQSMACAAABkFvbtmo3Z4wPDYjVgF4hghcqVGi2Q4ZOmEpQZGZ8oZnZLuBHfzj6TPkJZkRMQExcnLz15l+7m8Lb/97cOlnEjA9966bzbwdnsf65m9I/ltM0z3XT+rnaRHPPu4n97twExc9uav9ZjGk86yb3G41R57vp/fyIspvgy4iovc9wbyJiTzfF70RUOa6KlU6O66we6Sb5I9ez3PlbWW73VZZ71cpyrS7/8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//83/q/5/lWr+y3Kcqyz3azXLXz2a5o2udHNdZjirHVRF7ctxORO1NhnsbEbGd4cqhuJTfzsfIxrPs9qIxKhY+57Yv8zF+7m5muz8Xk9bO5bVLtZiy/JjT3q7HDA9+y2ffDsWMi5O33vxr57D2vze3ThYxMVZQOCDsZQEAsFMEnQEq6AOwBD4xFopDoiEhEki1PCADBLK3fyk+f7b/717ZTb8QL4K/uOp3gA/i38w/yn8i7QDzA9wR9z/Hef1/oeh/86/3fmWf0v/XcIB6DcT/1r1XiI9kAA/w/AT9AD+HbAjtEHHl/I/QN/CP4V/wv7z2jXkAem9aPbH8x/kP2o/efzB438D/dv7f/iv8r/ef/T/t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";var tn=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),Oe=(i,t,e)=>{let n=tn((e-i)/(t-i));return n*n*(3-2*n)},_i=(i,t,e)=>i+(t-i)*e;function Gu(i,t,e){{let I=new Ri,tt=(xt,K,ht,St,yt,gt)=>{let Lt=new Me(new En(xt,K,.1),new ci({color:new Gt(gt,gt,gt)}));Lt.position.set(ht,St,yt),Lt.lookAt(0,0,0),I.add(Lt)};I.add(new Me(new En(40,40,40),new ci({color:"#b9aeb0",side:Ve}))),tt(5,18,-11,4,8,9),tt(3,16,13,3,6,7),tt(14,10,0,16,2,5),tt(4,14,10,4,-12,6);let ct=new Ms(i);t.environment=ct.fromScene(I,.015).texture,ct.dispose()}let n=new fr("#fff6e8",.75);n.position.set(-8,16,14),t.add(n);let s=2.5,r=12.9,a=1.1,o=1.76,l=r+a,c=11.7,h=(I,tt)=>new pt(I,tt),d=(I,tt,ct,xt,K,ht=8)=>Array.from({length:ht+1},(St,yt)=>{let gt=(xt+(K-xt)*yt/ht)*Math.PI/180;return h(I+ct*Math.cos(gt),tt+ct*Math.sin(gt))}),u=(I,tt,ct=14)=>Array.from({length:ct},(xt,K)=>{let ht=(K+1)/ct;return h(_i(I,tt,ht*ht*(3-2*ht)),r+a*ht)}),f=new je([h(.001,.18),h(1.3,.14),h(1.8,0),...d(s-.5,.5,.5,-90,0),h(s,r),...u(s,o),h(o+.18,l+.05),h(o+.18,l+.15),h(o,l+.2),h(o,l+1.7)],96),_=new je([h(.001,.2),h(1.7,.16),...d(s-.56,.58,.46,-90,0),...Array.from({length:13},(I,tt)=>h(s-.1,1+tt*(r-1)/12)),...u(s-.1,o-.1),h(o-.1,l+1.2),h(.001,l+1.2)],72),S=(()=>{let I=o+.24,tt=l+1.7,ct=new je([h(I,l+.28),h(I,l+.52),h(I-.05,l+.55),h(I-.05,l+.6),h(I,l+.64),h(I,l+.68),h(I,tt-.1),...d(I-.14,tt+.05,.14,0,90,5),h(I-.5,tt+.19),h(I-.55,tt+.16),h(.001,tt+.16)],288),xt=ct.attributes.position;for(let K=0;K<xt.count;K++)if(xt.getY(K)>l+.66&&xt.getY(K)<tt+.08){let ht=1-.045*(.5+.5*Math.cos(Math.atan2(xt.getZ(K),xt.getX(K))*72));xt.setX(K,xt.getX(K)*ht),xt.setZ(K,xt.getZ(K)*ht)}return ct.computeVertexNormals(),ct})(),g=(()=>{let I=s+.015,tt=48,ct=[],xt=[],K=[],ht=[];for(let yt=0;yt<=tt;yt++)for(let gt of[0,1]){let Lt=(yt/tt-.5)*5/I;ct.push(I*Math.sin(Lt),2.2+gt*6,I*Math.cos(Lt)),xt.push(Math.sin(Lt),0,Math.cos(Lt)),K.push(yt/tt,gt)}for(let yt=0;yt<tt;yt++)ht.push(2*yt,2*yt+2,2*yt+3,2*yt,2*yt+3,2*yt+1);let St=new $e;return St.setIndex(ht),St.setAttribute("position",new he(ct,3)),St.setAttribute("normal",new he(xt,3)),St.setAttribute("uv",new he(K,2)),St})(),p=new gn({transparent:!0,depthWrite:!1,toneMapped:!1,vertexShader:"varying vec3 n,v;void main(){vec4 q=modelViewMatrix*vec4(position,1.);v=-q.xyz;n=normalMatrix*normal;gl_Position=projectionMatrix*q;}",fragmentShader:"varying vec3 n,v;void main(){float f=1.-abs(dot(normalize(n),normalize(v)));gl_FragColor=vec4(vec3(.30,.22,.22),pow(f,3.)*.42);}"}),y=new hn({color:"#000",roughness:.06,metalness:0,transparent:!0,blending:gr,depthWrite:!1,envMapIntensity:1.15}),E=new hn({color:"#1b1716",roughness:.42,envMapIntensity:.8}),A=new lr,w={alus:(I=>{let tt=A.load(I,e);return tt.colorSpace=ze,tt.anisotropy=i.capabilities.getMaxAnisotropy(),new hn({map:tt,transparent:!0,roughness:.5,envMapIntensity:.55})})(Vu)},m={utuh:["#6f8236","#8fa348"],alus:["#aab27e","#bcc394"]};function b(I){let tt={titik:{value:new B},arah:{value:new B(0,1,0)},santan:{value:2.12},aduk:{value:0},putar:{value:0},gelap:{value:new Gt(m[I][0])},terang:{value:new Gt(m[I][1])},serat:{value:I==="utuh"?1:0}},ct=new hn({roughness:.42,side:Re,envMapIntensity:.5});return ct.onBeforeCompile=xt=>{Object.assign(xt.uniforms,tt),xt.vertexShader=xt.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vO,vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vO=position;vW=(modelMatrix*vec4(position,1.)).xyz;`),xt.fragmentShader=xt.fragmentShader.replace("#include <common>",`#include <common>
        varying vec3 vO,vW;uniform vec3 titik,arah,gelap,terang;uniform float santan,aduk,putar,serat;
        float h3(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
        float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);
          return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
        float fb(vec3 p){return n3(p)*.55+n3(p*2.1+4.)*.3+n3(p*4.3+9.)*.15;}`).replace("#include <color_fragment>",`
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
        diffuseColor.rgb=gl_FrontFacing?mix(isi,krem,f):atas;`).replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
        if(!gl_FrontFacing)normal=normalize((viewMatrix*vec4(arah,0.)).xyz);`)},{m:ct,u:tt}}let O=(()=>{let I=document.createElement("canvas");I.width=I.height=128;let tt=I.getContext("2d"),ct=tt.createRadialGradient(64,64,4,64,64,64);return ct.addColorStop(0,"rgba(40,10,14,.62)"),ct.addColorStop(.35,"rgba(40,10,14,.34)"),ct.addColorStop(1,"rgba(40,10,14,0)"),tt.fillStyle=ct,tt.fillRect(0,0,128,128),new Ii(I)})(),C=new kn(1,1).rotateX(-Math.PI/2);function N(I,tt){let ct=new me,xt=new me,{m:K,u:ht}=b(I),St=new Me(_,K),yt=new Me(f,p),gt=new Me(f,y),Lt=new Me(S,E),re=new Me(g,w[I]);St.renderOrder=1,re.renderOrder=2,yt.renderOrder=3,gt.renderOrder=4,xt.add(St,yt,gt,Lt,re);for(let Zt of xt.children)Zt.position.y=-8;let Ut=new Me(C,new ci({map:O,transparent:!0,depthWrite:!1,toneMapped:!1}));Ut.renderOrder=-1,ct.add(xt),t.add(ct,Ut);let Ht={v:I,g:ct,badan:xt,tutup:Lt,bayang:Ut,u:ht,pemeran:tt,isi:1,aduk:0,buka:0,putar:0,laju:0,miring:0,lm:0,lompat:0,ll:0,sx:0,sz:0,lsx:0,lsz:0,px:0,py:0,jatuh:tt?0:40,lj:0,ada:tt};return yt.userData.o=Ht,Ht}let G=new Qe(.34,18,12);G.scale(1.28,1,1);let D=new hn({roughness:.3,envMapIntensity:.6});D.onBeforeCompile=I=>{I.vertexShader=I.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vO;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vO=position;`),I.fragmentShader=I.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vO;`).replace("#include <color_fragment>",`#include <color_fragment>
      float mt=length(vec2(vO.x*.55,vO.z));if(vO.y>0.)diffuseColor.rgb=mix(vec3(.93,.92,.78),diffuseColor.rgb,smoothstep(.055,.085,mt));`)};let V=7,H=()=>(V=V*16807%2147483647)/2147483647;function nt(I){let tt=new Ci(G,D,I);tt.frustumCulled=!1,t.add(tt);for(let ct=0;ct<I;ct++)tt.setColorAt(ct,new Gt().setHSL(.255+H()*.035,.66+H()*.14,.19+H()*.09));return tt}let Y=new B,st=new B;function j(I,tt,ct,xt){I.tahan||(I.putar+=I.laju*tt,I.laju*=Math.exp(-2.2*tt),Math.abs(I.laju)<1.2&&(I.putar+=(Math.round(I.putar/6.2832)*6.2832-I.putar)*Math.min(1,tt*2.2))),I.lm+=(-I.miring*90-I.lm*7)*tt,I.miring=tn(I.miring+I.lm*tt,-.4,.4),(I.ll||I.lompat>0)&&(I.ll-=90*tt,I.lompat+=I.ll*tt,I.lompat<=0&&(I.lompat=0,I.lsx+=3,I.ll=I.ll<-10?-I.ll*.3:0));let K=xt.kocok||0;I.g.position.set(xt.x+Math.sin(ct*31)*.8*K,8+I.lompat+Math.abs(Math.sin(ct*24))*1.6*K,0),I.badan.rotation.set(0,xt.hadap-Math.atan((xt.x-xt.kx)/xt.jauh)+I.putar,I.miring+(xt.miring||0)+Math.sin(ct*27)*.2*K),I.lsx+=(-I.sx*130-I.lsx*3.2-I.lm*9+Math.sin(ct*29)*90*K)*tt,I.sx=tn(I.sx+I.lsx*tt,-.5,.5),I.lsz+=(-I.sz*110-I.lsz*3+Math.cos(ct*23)*80*K+I.laju*1.5)*tt,I.sz=tn(I.sz+I.lsz*tt,-.35,.35);let ht=xt.isi??1,St=xt.buka||0;I.tutup.position.set(St*4.2,-8+St*4.6,0),I.tutup.rotation.set(0,St*9,-St*.7),Y.set(-I.sx,1,-I.sz).normalize(),I.badan.updateWorldMatrix(!0,!0),I.u.titik.value.copy(st.set(0,.12+ht*(c-.12)-8,0)).applyMatrix4(I.badan.matrixWorld),ht<.02&&(I.u.titik.value.y-=30),I.u.arah.value.copy(Y),I.u.santan.value=2.12*(xt.santan??1),I.u.aduk.value=I.aduk,I.u.putar.value=I.aduk*9,I.bayang.position.set(xt.x+.4,-.05,.2);let yt=11*(1+I.lompat*.06);I.bayang.scale.set(yt,1,yt*.8),I.bayang.material.opacity=tn(.85-I.lompat*.06)}return{botol:N,kacang:nt,acak:H,langkah:j,gk:G,mk:D,sinar:n}}var _e=(i,t=document)=>t.querySelector(i),ni=(i,t=document)=>[...t.querySelectorAll(i)],vn=document.documentElement,Be=matchMedia("(prefers-reduced-motion: reduce)"),Jo=new URLSearchParams(location.search).has("uji"),bc=matchMedia("(min-height: 540px)"),Xn=i=>(i=tn(i),i===0||i===1?i:1+2.2*(i-1)**3+1.2*(i-1)**2),Ne=ni(".ruang"),As=Ne.map(i=>i.id),e_=ni("[data-ke]"),Lr=_e(".tirai"),n_=_e("#kabar"),Ie=Math.max(0,As.indexOf(location.hash.slice(1))),Dr=!1,qo=null,wc=()=>{},Ac=Ne.map(i=>i.dataset.nama);function Tc(i){Ie=i;let t=Ne[i],e=Ne[i+1],n=vn.classList.contains("satu");Ne.forEach((a,o)=>{a.inert=n&&o!==i,a.classList.toggle("kini",o===i)});for(let a of["dinding","lantai","teks"])vn.style.setProperty("--"+a,t.dataset[a]);_e("meta[name=theme-color]").content=t.dataset.dinding,ni(".menu [data-ke], .tab [data-ke]").forEach(a=>a.dataset.ke===t.id?a.setAttribute("aria-current","true"):a.removeAttribute("aria-current")),_e(".hitung").textContent=`${i+1} / ${Ne.length}`;let s=_e(".lanjut"),r=_e(".balik");s.hidden=!e,r.disabled=!i,e&&(s.dataset.ke=e.id,s.textContent="Lanjut: "+Ac[i+1],s.style.setProperty("--w",e.dataset.dinding),s.style.setProperty("--t",e.dataset.teks)),i&&(r.dataset.ke=As[i-1]),document.title=i?`${Ac[i]}, Norman`:"Norman, minuman kacang ijo dalam botol",wc(i)}async function Ts(i,{sejarah:t=!0,fokus:e=!1}={}){if(i<0||i>=Ne.length)return;if(Dr){qo=[i,{sejarah:t,fokus:e}];return}if(i===Ie)return;if(t&&history.pushState(null,"",i?"#"+As[i]:location.pathname+location.search),!vn.classList.contains("satu")){Ie=i,Ne[i].scrollIntoView();return}Dr=!0;let n=i>Ie,s=document.activeElement;if(Be.matches||Jo)Tc(i);else{Lr.style.setProperty("--w",Ne[i].dataset.dinding),Lr.hidden=!1;let r="translateX(calc(-100% - 30vh))",a="translateX(calc(100% + 30vh))",o={duration:340,easing:"cubic-bezier(.6,0,.75,.4)",fill:"forwards"};await Lr.animate([{transform:n?a:r},{transform:"none"}],o).finished,Tc(i),await new Promise(c=>requestAnimationFrame(()=>requestAnimationFrame(c)));let l=Lr.animate([{transform:"none"},{transform:n?r:a}],{...o,duration:420,easing:"cubic-bezier(.2,.6,.3,1)"}).finished;setTimeout(()=>{if(Dr=!1,qo){let c=qo;qo=null,Ts(...c)}},200),l.then(()=>{Dr||(Lr.hidden=!0)})}(Be.matches||Jo)&&(Dr=!1),n_.textContent=`${Ac[i]}, bagian ${i+1} dari ${Ne.length}`,(e||!s||s===document.body||s.closest(".ruang")||s.hidden||s.disabled)&&_e("h1,h2",Ne[i]).focus({preventScroll:!0})}e_.forEach(i=>i.addEventListener("click",t=>{t.preventDefault();let e=Nr.open;e&&Nr.close(),Ts(As.indexOf(i.dataset.ke),{fokus:e})}));addEventListener("popstate",()=>{location.hash&&!As.includes(location.hash.slice(1))||(_e("#info").open&&_e("#info").close(),Ts(Math.max(0,As.indexOf(location.hash.slice(1))),{sejarah:!1}))});addEventListener("keydown",i=>{_e("dialog[open]")||i.ctrlKey||i.metaKey||i.altKey||!vn.classList.contains("satu")||(i.key==="ArrowRight"&&Ts(Ie+1),i.key==="ArrowLeft"&&Ts(Ie-1))});var xn=null,Nr=_e("#info");ni("[data-info]").forEach(i=>i.addEventListener("click",()=>Nr.showModal()));var Hu=_e("#stiker");_e("[data-stiker]").addEventListener("click",()=>Hu.showModal());for(let i of[Nr,Hu])_e(".tutup",i).addEventListener("click",()=>i.close()),i.addEventListener("click",t=>{t.target===i&&i.close()});var Ec=ni("[data-bahan]"),Yo=ni("[data-tahap]"),Rc=1,nn=0,Zo=0,Ur=!Be.matches,Wu=()=>{},Xu=()=>{};function Ko(i){Rc=i,Ec.forEach((t,e)=>t.setAttribute("aria-pressed",e===i)),_e("#ketBahan").textContent=Ec[i].dataset.ket,Wu(i)}Ec.forEach((i,t)=>i.addEventListener("click",()=>Ko(t)));function ws(i,t){nn=i,Zo=0,t||Fr(!1),Yo.forEach((e,n)=>e.setAttribute("aria-pressed",n===i)),_e("#judulTahap").textContent=Yo[i].dataset.judul,_e("#ketTahap").textContent=Yo[i].dataset.ket,Xu(i)}var qu=_e("#jeda");function Fr(i){Ur=i,qu.textContent=i?"Jeda":"Putar",_e(".tahap").classList.toggle("jalan",i)}Yo.forEach((i,t)=>i.addEventListener("click",()=>ws(t)));qu.addEventListener("click",()=>{let i=!Ur;i&&nn===3&&ws(0),Fr(i)});function Yu(){vn.classList.toggle("satu",bc.matches),Tc(Ie),!bc.matches&&Ie&&Ne[Ie].scrollIntoView()}var i_=new IntersectionObserver(i=>{if(!vn.classList.contains("satu"))for(let t of i)t.isIntersecting&&(Ie=Ne.indexOf(t.target))},{rootMargin:"-45% 0px -45%"});Ne.forEach(i=>i_.observe(i));bc.addEventListener("change",Yu);Ko(1);ws(0,!0);Fr(Ur);Yu();try{s_()}catch(i){console.warn(i),vn.classList.add("datar")}function s_(){let i=_e("#panggung");if(!document.createElement("canvas").getContext("webgl2"))throw new Error("WebGL tidak ada");let t=new Ho({canvas:i,antialias:!0,powerPreference:"high-performance"});t.toneMapping=_r,t.toneMappingExposure=1.04,t.shadowMap.enabled=!0,i.addEventListener("webglcontextlost",z=>{z.preventDefault(),vn.classList.add("datar")}),i.addEventListener("webglcontextrestored",()=>location.reload());let e=new Ri,n=new Je(28,1,1,400);e.background=new Gt;let s=Gu(t,e,()=>{}),{acak:r,langkah:a,gk:o,mk:l}=s;e.environmentIntensity=.42;let c=s.sinar;c.intensity=2.5,c.castShadow=!0,c.shadow.mapSize.set(2048,2048),c.shadow.bias=-4e-4,c.shadow.normalBias=.06,c.shadow.radius=5,Object.assign(c.shadow.camera,{left:-30,right:30,top:34,bottom:-20,near:10,far:140}),e.add(c.target);let h=new hr("#fff","#fff",1.15);e.add(h);let d=(z,v)=>new hn({color:z,roughness:.72,...v}),u={krem:d("#fff4de"),merah:d("#ff5429"),kuning:d("#ffc62e"),pink:d("#ff9dbb"),biru:d("#2f55d4"),langit:d("#9fd2f2"),tinta:d("#1f1816",{roughness:.45}),hijau:d("#5d8f2c"),tua:d("#2f7d52"),putih:d("#fffdf8"),cokelat:d("#6b3f26",{roughness:.95})},f=z=>new Ni({color:z,transparent:!0,opacity:.3,roughness:.06,envMapIntensity:2.4,side:Re,depthWrite:!1}),_=new fs({toneMapped:!1}),S=new fs({toneMapped:!1}),g=new Me(new kn(700,400),_),p=new Me(new kn(700,200).rotateX(-Math.PI/2),S);{let z=document.createElement("canvas");z.width=z.height=256;let v=z.getContext("2d"),x=v.createRadialGradient(128,128,10,128,128,128);x.addColorStop(0,"#fff"),x.addColorStop(1,"#ebe6e6"),v.fillStyle=x,v.fillRect(0,0,256,256);let P=new Ii(z);P.colorSpace=ze,P.repeat.set(7,5),P.offset.set(-3,-2.13),_.map=P}g.position.z=-15,g.receiveShadow=p.receiveShadow=!0,e.add(g,p);let y=(z,v,x=0,P=0,Z=0,X)=>{let et=new Me(z,v);return et.position.set(x,P,Z),et.castShadow=!v.transparent,et.receiveShadow=!0,X?.add(et),et},E=(z,v,x,P,Z,X,et,it,k=.25)=>y(new Pr(z,v,x,3,Math.min(k,v/2.1)),P,Z,X+v/2,et,it),A=(z,v,x,P,Z,X,et,it=z)=>{let k=[[0,0],[it-.15,0],[it,.15],[z,v-.15],[z-.15,v],[0,v]].map(W=>new pt(...W));return y(new je(k,72),x,P,Z,X,et)},R=(z,v,x,P,Z,X,et,it,k)=>{let W=new us,lt=z/2,ut=lt-x,T=v-lt;return W.moveTo(-lt,0),W.lineTo(-lt,T),W.absarc(0,T,lt,Math.PI,0,!0),W.lineTo(lt,0),W.lineTo(ut,0),W.lineTo(ut,T),W.absarc(0,T,ut,0,Math.PI,!1),W.lineTo(-ut,0),W.closePath(),y(new ar(W,{depth:P,bevelEnabled:!0,bevelSize:.14,bevelThickness:.14,bevelSegments:3,curveSegments:40}),Z,X,et,it,k)},w=(z,v,x)=>{let P=new Ci(o,l,z),Z=new ke;P.castShadow=P.receiveShadow=!0,P.frustumCulled=!1;for(let X=0;X<z;X++)P.setColorAt(X,new Gt().setHSL(.255+r()*.035,.66+r()*.14,.19+r()*.09)),Z.scale.setScalar(.9+r()*.25),Z.rotation.set((r()-.5)*1.5,r()*6.3,0),v(Z,X),Z.updateMatrix(),P.setMatrixAt(X,Z.matrix);return x.add(P),P},m=z=>{let v=z.instanceMatrix.array,x=z.count,P=Float32Array.from({length:x},(it,k)=>v[k*16+13]),Z=new Float32Array(x),X=new Float32Array(x),et=!1;return{loncat(it){if(!Be.matches){et=!0;for(let k=0;k<x;k++)X[k]=Math.max(X[k],it*(.45+r()*.8)/(1+Math.hypot(v[k*16+12],v[k*16+14])*.06))}},jalan(it){if(et){et=!1;for(let k=0;k<x;k++)(X[k]||Z[k])&&(X[k]-=75*it,Z[k]+=X[k]*it,Z[k]<=0&&(Z[k]=0,X[k]=X[k]<-8?-X[k]*.35:0),v[k*16+13]=P[k]+Z[k],et=!0);z.instanceMatrix.needsUpdate=!0}}}},b=()=>{let z=s.botol("alus",!0);return e.remove(z.bayang),z.badan.children[0].castShadow=z.badan.children[3].castShadow=!0,z.badan.children[0].receiveShadow=!1,z},O=(z,v,x,P)=>{z.g.position.x+=v,z.g.position.y+=x,z.g.position.z+=P;let Z=z.u.titik.value;Z.x+=v,Z.y+=x,Z.z+=P},C=(z,v,x)=>{z.updateWorldMatrix(!0,!1);let P=v.u.titik.value.clone();v.g.position.y+=x,v.g.updateWorldMatrix(!1,!1),P.y=P.y-z.position.y+x,P.y+=z.position.y,v.u.titik.value.copy(P)},N=b(),G=b(),D=[],V=z=>{let v=new me;e.add(v),D.push({g:v,...z(v)})},H=(z,v,x)=>{z.userData.y??=z.position.y,z.position.y=z.userData.y+v*(1-x)};V(z=>{let v=R(19,24,2.7,2.4,u.pink,0,0,-9,z),x=R(13,19.5,2,2.4,u.langit,0,0,-6.4,z),P=A(5.6,3,u.krem,0,0,0,z),Z=E(6,1.6,6,u.kuning,10,0,1.5,z),X=E(4.4,3.4,4.4,u.biru,11.6,0,-3.6,z),et=y(new Qe(1.9,48,32),u.merah,10,3.5,1.5,z),it=A(2.6,5.4,u.kuning,-10.4,0,-3,z),k=y(new Qe(2.6,48,24,0,6.3,0,1.571),u.biru,-10.4,5.4,-3,z),W=m(w(46,(T,L)=>{let $,rt;do $=(r()-.5)*27,rt=2+r()*9;while(Math.hypot($,rt)<6.4||$>6&&rt<5.4);T.position.set($,.32,rt)},z)),lt=0,ut=0;return{kotak:[25,27,11],lampu:[-42,42,"#ffe9c8"],gerak(T,L,$,rt){[v,x].forEach((wt,ft)=>H(wt,-26,Xn((T-ft*.1)/.75))),[P,Z,X,it,k].forEach((wt,ft)=>H(wt,-7,Xn((T-.15-ft*.06)/.6))),H(et,16,Oe(.2,.75,T)),T<.1&&(lt=0,ut=0),!lt&&T>.6&&(lt=1,W.loncat(17),N.lsx+=5);let mt=Math.max(0,T-1.6)/2.6,dt=Math.floor(mt)%2,Ct=mt%1,at=tn(Ct/.32),Et=dt?1-at:at;if(T>1.6&&!Be.matches){Math.floor(mt)!==ut&&at>.98&&(ut=Math.floor(mt),W.loncat(7)),et.position.set(_i(10,11.6,Et),_i(3.5,5.3,Et)+Math.sin(at*Math.PI)*5+Math.abs(Math.sin(tn((Ct-.32)/.18)*Math.PI))*.7,_i(1.5,-3.6,Et));let wt=at<1?0:(1-tn((Ct-.32)/.08))*.22;et.scale.set(1+wt,1-wt,1+wt)}else et.position.set(10,et.position.y,1.5);N.ll<0&&N.lompat<.4&&N.ll<-14&&W.loncat(13),W.jalan(L),Z.rotation.y=Oe(0,1,T)*6.283,it.rotation.y=0,a(N,L,$,{x:0,kx:0,jauh:99,hadap:rt}),O(N,0,3+14*(1-Oe(.15,.62,T)),0)}}});let nt=[0,0,0,0,0],Y=[];V(z=>{let v=y(new Fe(11,11,1.2,96).rotateX(Math.PI/2),u.kuning,0,11,-11,z),x=A(4.4,2.2,u.pink,0,0,-3.6,z),P=new me;P.position.z=-13,z.add(P);for(let T=0;T<18;T++){let L=T/18*6.283,$=E(1.5,3.4,.8,T%2?u.langit:u.pink,0,0,0,P,.35);$.position.set(Math.sin(L)*14,Math.cos(L)*14,0),$.rotation.z=-L}let Z=[[-9.6,-1.5,5.6,u.langit],[0,5.4,1.6,u.krem],[9.6,-1.5,6.4,u.merah],[-6.1,3.4,3.2,u.pink],[6.1,3.4,3.6,u.kuning]];Y=Z.map(([T,L,$,rt],mt)=>{let dt=new me;A(2.5,$,rt,0,0,0,dt);let Ct=new me;return Ct.position.y=$,dt.add(Ct),dt.position.set(T,0,L),z.add(dt),dt.userData={b:Ct,h:$,i:mt},dt});let[X,et,it,k,W]=Y.map(T=>T.userData.b),lt=T=>new je(T.map(L=>new pt(...L)),64);y(lt([[0,.1],[1.35,.1],[1.75,4.6]]),f("#dff3ff"),0,0,0,X),y(lt([[0,.25],[1.25,.25],[1.55,3.6],[0,3.6]]),new Ni({color:"#6fbdf0",transparent:!0,opacity:.62,roughness:.04,envMapIntensity:1.8}),0,0,0,X),y(lt([[0,0],[1.2,0],[2.1,1.1],[2.02,1.15],[0,.5]]),d("#fffaf0",{side:Re}),0,0,0,et),w(70,(T,L)=>{let $=L*2.4,rt=Math.sqrt(L/70);T.position.set(Math.cos($)*rt*1.6,.95+(1-rt*rt)*1.25,Math.sin($)*rt*1.6)},et);let ut=new me;ut.rotation.x=.5,ut.position.y=1.75,it.add(ut),y(new Qe(2.15,48,24,0,6.3,1.571,1.571),u.cokelat,0,0,0,ut),y(lt([[1.6,-.5],[1.62,0],[2.14,0]]),d("#fffaf0",{side:Re}),0,.02,0,ut),y(new Fe(1.62,1.5,.1,48),d("#fffdf6",{roughness:.25}),0,-.32,0,ut);for(let[T,L,$,rt]of[[-.85,0,.4,.2],[.75,0,.7,-.3],[.1,0,-.9,.6],[0,1.25,.1,.9]]){let mt=E(1.25,1.25,1.25,u.putih,T,L,$,k,.14);mt.rotation.y=rt}return y(lt([[0,0],[1,0],[1.9,1.3],[1.82,1.34],[0,.6]]),d("#2f55d4",{side:Re}),0,0,0,W),y(new Pi(1.6,1.5,48),u.putih,0,1.75,0,W),{kotak:[26,28,11.4],lampu:[38,50,"#fff1d6"],gerak(T,L,$,rt){let mt=yt?.74:1;H(v,-26,Xn(T/.7)),P.position.y=v.position.y,P.rotation.z=$*.12,P.scale.setScalar(Xn((T-.3)/.7)||.001),H(x,-4,Oe(.05,.4,T)),Y.forEach((dt,Ct)=>{dt.position.x=Z[Ct][0]*mt;let at=Xn((T-.15-Ct*.07)/.6);dt.scale.y=Math.max(.02,at),dt.position.y=Be.matches?0:-.55+Math.sin($*1.5+Ct*1.26)*.5,nt[Ct]=Math.max(0,nt[Ct]-L/.7);let Et=dt.userData.b;Et.position.y=dt.userData.h+Math.sin(nt[Ct]*Math.PI)*2.6,Et.rotation.y+=Rc===Ct?L*.7:0,Et.scale.setScalar(_i(Et.scale.x,Rc===Ct?1.16:1,Math.min(1,L*9)))}),a(N,L,$,{x:0,kx:0,jauh:99,hadap:rt}),O(N,0,2.2+12*(1-Oe(.1,.55,T)),-3.6)}}}),Wu=z=>{nt[z]=1};let st=0,j=[0,0,0,0],I;V(z=>{let v=new me;z.add(v);let P=[[u.biru,u.langit],[u.merah,u.krem],[u.langit,u.biru],[u.pink,u.merah]].map(([Et,wt],ft)=>{let kt=new me;return v.add(kt),R(17,21,2.2,2.4,Et,0,0,-9,kt),ft>1&&(E(13,14,.8,u.tua,0,0,-8.6,kt,.1),y(new Fe(6.4,6.4,.8,64).rotateX(Math.PI/2),u.tua,0,13.4,-8.6,kt)),E(14,1.6,11,wt,0,0,0,kt,.5),kt});I=P[3];let Z=new me;Z.position.y=1.6,P[0].add(Z),y(new je([[0,0],[4,0],[4.5,.5],[4.5,6],[4.75,6.1],[4.7,6.3],[4.3,6.2],[4.2,.6],[0,.5]].map(Et=>new pt(...Et)),72),d("#ff5429",{roughness:.32,side:Re}),0,0,0,Z);for(let Et of[-1,1]){let wt=y(new Di(1.1,.32,16,40),u.tinta,Et*4.9,4.7,0,Z);wt.rotation.x=Math.PI/2}y(new Fe(4.2,4.2,.1,64),d("#9aa94f",{roughness:.18}),0,5.1,0,Z);let X=w(60,Et=>Et.position.set(0,5,0),Z),et=Array.from({length:60},()=>[Math.sqrt(r())*3.7,r()*6.28,r()*6.28,1+r()]),it=Array.from({length:7},(Et,wt)=>y(new Qe(1,24,16),new hn({color:"#fff",transparent:!0,opacity:.5,roughness:1,depthWrite:!1}),0,0,0,Z)),k=new me;k.position.set(-3,1.6,-.4),P[1].add(k),A(2.5,3.2,u.tinta,0,0,0,k,3),y(new Fe(.55,.55,.4,32).rotateX(Math.PI/2),u.kuning,0,1.6,2.75,k),y(new je([[1.8,0],[2.7,8]].map(Et=>new pt(...Et)),64),f("#f2fbff"),0,3.2,0,k),A(2.8,.9,u.tinta,0,11.2,0,k);let W=y(new je([[0,.1],[1.7,.1],[2.3,5.4],[1.4,4.9],[0,3.9]].map(Et=>new pt(...Et)),64),d("#9fb052",{roughness:.3}),0,3.2,0,k),lt=w(26,Et=>Et.position.set(0,6,0),k),ut=new me;ut.position.set(4,1.6,1.6),P[1].add(ut),y(new je([[0,.1],[1.9,.1],[2.2,4]].map(Et=>new pt(...Et)),64),f("#f2fbff"),0,0,0,ut);let T=y(new Fe(1.95,1.85,1,48),d("#c3cb98",{roughness:.3}),0,.7,0,ut);y(new Pi(2.7,3.6,48,1,!0).rotateX(Math.PI),d("#fff4de",{side:Re,roughness:1}),0,4.9,0,ut);let L=y(new Di(2.7,.2,16,64),u.biru,0,6.7,0,ut);L.rotation.x=Math.PI/2,y(new Fe(2.45,1.8,.9,48),d("#8c9c45"),0,6,0,ut);let $=Array.from({length:3},()=>y(new Qe(.24,16,12),d("#c3cb98",{roughness:.2}),0,0,0,ut)),rt=new me;rt.position.y=1.6,P[2].add(rt),y(new je([[0,0],[5,0],[5.9,3],[5.6,3.05],[4.8,.4],[0,.4]].map(Et=>new pt(...Et)),72),d("#ff9dbb",{side:Re,roughness:.4}),0,0,0,rt);let mt=new Ni({color:"#d9f1ff",transparent:!0,opacity:.8,roughness:.08,envMapIntensity:1.7});for(let Et=0;Et<26;Et++){let wt=Et*2.4,ft=3.1+Et%3*.75,kt=y(new Pr(1.45,1.45,1.45,2,.2),mt,Math.cos(wt)*ft,1.5+Et%2*1.1,Math.sin(wt)*ft,rt);kt.rotation.set(Et,Et*2,Et*.7),kt.castShadow=!0}P[2].add(G.g);let dt=new me;P[3].add(dt),y(new Qe(2.6,48,24,0,6.3,1.571,1.571),d("#6b3f26",{roughness:.95,side:Re}),0,0,0,dt),y(new Fe(2.4,2.3,.15,48),d("#fffdf6",{roughness:.2}),0,-.35,0,dt),y(new Di(2.45,.2,16,64).rotateX(Math.PI/2),u.putih,0,0,0,dt);let Ct=y(new Fe(.26,.2,1,24),d("#fffdf6",{roughness:.2}),0,0,0,P[3]),at=new ke;return{kotak:[20,24,11.2],lampu:[-52,38,"#fff8ea"],gerak(Et,wt,ft,kt){if(st+=wt,P.forEach((be,ae)=>{let fe=ae===nn;j[ae]=Be.matches?+fe:tn(j[ae]+(fe?wt/.65:-wt/.35)),fe&&P.some((Rs,vi)=>vi!==ae&&j[vi]>.35)&&(j[ae]=0);let rn=fe?Xn(j[ae]):j[ae]**2;be.position.y=-30*(1-rn),be.rotation.y=(fe?1:-1)*(1-Math.min(1,rn))*1.5,be.visible=j[ae]>0}),nn===0&&(et.forEach(([be,ae,fe,rn],Rs)=>{at.position.set(Math.cos(ae+ft*.2*rn)*be,5.15+Math.sin(ft*4*rn+fe)*.28,Math.sin(ae+ft*.2*rn)*be),at.rotation.set(fe+ft*rn,ae,fe),at.scale.setScalar(1),at.updateMatrix(),X.setMatrixAt(Rs,at.matrix)}),X.instanceMatrix.needsUpdate=!0),it.forEach((be,ae)=>{let fe=(ft*.3+ae/7)%1;be.position.set(Math.sin(ae*2.1+fe*3)*(1.4+fe),6+fe*8,Math.cos(ae*3.3)*1.2),be.scale.setScalar(.4+fe*.8),be.material.opacity=.75*Math.sin(fe*Math.PI)}),nn===1)for(let be=0;be<26;be++){let ae=be*2.4+ft*13,fe=(be/26+ft*.35)%1,rn=1+fe*.95;at.position.set(Math.cos(ae)*rn,4+fe*4,Math.sin(ae)*rn),at.rotation.set(ae,be,ae),at.scale.setScalar(.75),at.updateMatrix(),lt.setMatrixAt(be,at.matrix)}lt.instanceMatrix.needsUpdate=!0,k.rotation.z=nn===1?Math.sin(ft*60)*.006:0,$.forEach((be,ae)=>{let fe=(ft*.9+ae/3)%1;be.position.y=3-fe*fe*2.2,be.scale.setScalar(.6+fe*.4)});let Te=nn===1?tn(st/5):1;T.scale.y=.4+Te*1.5,T.position.y=.2+T.scale.y/2;let sn=nn===2?Oe(.5,3.4,st):nn>2?1:0;a(G,wt,ft,{x:0,kx:0,jauh:99,hadap:kt,isi:sn*.82,santan:0,buka:1}),C(P[2],G,2),G.tutup.visible=!1;let ki=nn===3?Oe(.7,1.2,st)*(1-Oe(3.6,4.1,st)):0,xi=nn===3?Oe(1,3.7,st):0;a(N,wt,ft,{x:0,kx:0,jauh:99,hadap:kt,isi:.82+.18*xi,santan:xi,buka:nn===3?1-Oe(4.1,4.8,st):1}),C(P[3],N,1.6),dt.position.set(-3.3-(1-ki)*2,21.4,0),dt.rotation.z=-.95*ki-.1,Ct.visible=ki>.5;let Or=20.4,Es=1.7+.12+(.82+.18*xi)*11.6;Ct.scale.y=Or-Es,Ct.position.set(-1.1*.3,(Or+Es)/2,0),Ur&&Ie===2&&!Jo&&(Zo+=wt,Zo>6&&(nn<3?ws(nn+1,!0):Fr(!1))),_e(".tahap").style.setProperty("--maju",Ur?tn(Zo/6):0)}}}),Xu=()=>{st=0};let tt=[],ct={n:1},xt=-9,K=()=>Zt;V(z=>{let v=new me;z.add(v),E(23,5,10,u.biru,0,0,0,v,.5),E(24.4,1,11.4,u.krem,0,5,0,v,.4);for(let et=0;et<5;et++)y(new Fe(1,1,.3,48).rotateX(Math.PI/2),u.kuning,-8.4+et*4.2,2.6,5.05,v);let x=new me;z.add(x);for(let et=0;et<9;et++){let it=(et-4)*2.9,k=et%2?u.krem:u.merah,W=E(2.9,.6,9,k,it,25.6,-5.4,x,.1);W.rotation.x=.42,y(new Fe(1.45,1.45,.6,40,1,!1,-Math.PI/2,Math.PI).rotateX(Math.PI/2),k,it,24.1,-1.2,x).rotation.z=0}for(let et of[-11.6,11.6])y(new Fe(.35,.35,26,24),u.krem,et,13,-7.5,x);let P=[[-9.6,0],[-9.3,.5],[-9.7,1]].map(([et,it])=>y(new Fe(1.15,1.15,.42,48),d("#ffc62e",{roughness:.3,metalness:.3}),et,6.2+it,3.4,z));for(let et=0;et<5;et++){let it=b();it.jatuh=30,it.lj=0,it.ada=!1,z.add(it.g),tt.push(it)}let Z=m(w(18,et=>et.position.set(6+r()*5,6.32,2.4+r()*2.6),z)),X={1:[[0,0]],2:[[-3.4,0],[3.4,0]],3:[[-6.2,0],[0,0],[6.2,0]]};return{kotak:[25.5,30,13.4],lampu:[44,42,"#fff0e0"],gerak(et,it,k,W){H(v,-12,Xn(et/.6)),H(x,22,Xn((et-.2)/.6)),P.forEach((L,$)=>{H(L,14,Oe(.4+$*.08,.7+$*.08,et));let rt=tn((k-xt)/.7-$*.12);L.position.y+=Math.sin(rt*Math.PI)*(4+$*1.6),L.rotation.x=rt*12.566}),x.children.forEach((L,$)=>{$<18&&$%2&&(L.rotation.x=Be.matches?0:Math.sin(k*2.2+$*.45)*.13)}),Z.jalan(it);let lt=Math.min(6,ct.n),ut=Math.min(3,lt),T=lt-ut;[N,...tt].forEach((L,$)=>{let rt=$<lt;if($&&(rt&&!L.ada&&(L.ada=!0,L.jatuh=24,L.lj=0),!rt&&L.ada&&(L.ada=!1,L.lj=20),L.lj+=(rt?-130:110)*it,L.jatuh+=L.lj*it,rt&&L.jatuh<0&&(L.jatuh=0,L.lj<-14&&(L.lsx+=4,Z.loncat(14)),L.lj=L.lj<-14?-L.lj*.28:0),!rt&&L.jatuh>40&&(L.jatuh=40,L.lj=0),L.g.visible=L.jatuh<34,!L.g.visible))return;let mt=$<ut||!rt&&$<3,[dt,Ct]=mt?(X[Math.max(ut,$+1)]||X[3])[$]:[X[3][$-3][0]+3.1,-3.6];L.tx=L.tx===void 0?dt:_i(L.tx,dt,Math.min(1,it*9)),L.tz=L.tz===void 0?Ct:_i(L.tz,Ct,Math.min(1,it*9)),a(L,it,k,{x:L.tx,kx:0,jauh:99,hadap:W}),O(L,0,6+($?L.jatuh:12*(1-Oe(.3,.7,et))),lt>3?L.tz+(mt?2.2:0):L.tz)})}}}),addEventListener("pesanan",z=>{ct.n=z.detail,xt=K()}),ct.n=Number(_e(".nota output")?.textContent)||1;let ht=0,St=0;V(z=>{let v=[[13,1.5,u.tua],[10,3,u.langit],[6.8,4.5,u.pink]].map(([W,lt,ut],T)=>A(W,lt,ut,0,0,-1,z)),x=R(11,19,2,2.2,u.kuning,-8.6,0,-11,z),P=R(11,23,2,2.2,u.merah,8.2,0,-11.5,z),Z=new me;z.add(Z),Z.position.set(9.6,1.5,5.4),y(new Qe(2,48,32),d("#5f9a2a",{roughness:.3}),0,1.9,0,Z).scale.set(1.3,1,1);let et=y(new Qe(.5,24,16),u.krem,.3,3.55,1,Z);et.scale.set(1.6,.5,.7),et.rotation.x=.5;let it=y(new Qe(1.5,40,24),u.biru,-9.8,3,5,z),k=y(new Pi(1.8,4.4,48),u.krem,-8.2,5.2,.6,z);return{kotak:[27,26,11.2],lampu:[-30,48,"#ffe2ad"],gerak(W,lt,ut,T){if(v.forEach((L,$)=>H(L,-8,Xn((W-$*.1)/.6))),[x,P].forEach((L,$)=>H(L,-26,Xn((W-.1-$*.1)/.7))),H(it,18,Oe(.3,.7,W)),H(k,18,Oe(.35,.75,W)),H(Z,20,Oe(.4,.8,W)),ht+=(St-ht)*Math.min(1,lt*6),Z.rotation.y=ht*2,!Be.matches&&W>1){Z.rotation.z=Math.sin(ut*1.7)*.09,Z.position.x=9.6-Math.sin(ut*1.7)*.25;let L=ut%2.4/.8;it.position.y+=L<1?Math.sin(L*Math.PI)*4.5:L<1.4?Math.sin((L-1)/.4*Math.PI)*1:0,k.rotation.z=Math.sin(ut*1.2)*.06}a(N,lt,ut,{x:0,kx:0,jauh:99,hadap:T-ht*2.2,miring:.05+ht}),O(N,0,4.5+14*(1-Oe(.15,.6,W))+Math.abs(ht)*.5,-1)}}}),ni("#tanya details").forEach(z=>z.addEventListener("toggle",()=>{St=_e("#tanya details[open]")?.13:0,Ut(),z.open&&(N.lsx+=5)}));let yt=!1,gt=[1,1,0,0],Lt=60,re=null;function Ut(){if(!vn.classList.contains("satu"))return;let z=innerWidth,v=i.clientHeight;t.setPixelRatio(Math.min(devicePixelRatio,z<760?2:1.75)),t.setSize(z,v,!1);let x=_e(".kata",Ne[Ie]).getBoundingClientRect(),P=innerWidth<760?14:_e(".atas").getBoundingClientRect().bottom,Z=_e(".navigasi").getBoundingClientRect().top;yt=z<760;let X=yt?0:x.right+10,et=P,it=z-X-(yt?0:20),k=(yt?x.top:Math.min(v,Z-26))-P;ni(".kata").forEach(L=>L.classList.toggle("luber",L.scrollHeight>L.clientHeight+2));let[W,lt,ut]=D[Ie].kotak,T=Math.min(k/lt,it/(W*(yt&&Ie===1?.78:1)));Lt=v/T/2/Math.tan(14*Math.PI/180),re=ut,n.aspect=z/v,n.setViewOffset(z,v,z/2-(X+it/2),v/2-(et+k/2),z,v)}new ResizeObserver(Ut).observe(i),ni(".kata").forEach(z=>new ResizeObserver(()=>{yt&&Ut()}).observe(z)),document.fonts?.ready.then(Ut);let Ht=0,Zt=0;wc=z=>{if(!vn.classList.contains("satu"))return;Ht=0,st=0,D.forEach((et,it)=>{et.g.visible=it===z}),(z===2?I:D[z].g).add(N.g),N.g.visible=!0,N.aduk=0,_.color.set(Ne[z].dataset.dinding),S.color.set(Ne[z].dataset.lantai),e.background.set(Ne[z].dataset.dinding);let[v,x,P]=D[z].lampu,Z=v*Math.PI/180,X=x*Math.PI/180;c.position.set(Math.sin(Z)*Math.cos(X)*70,8+Math.sin(X)*70,Math.cos(Z)*Math.cos(X)*70),c.target.position.set(0,8,0),c.color.set(P),h.groundColor.set(Ne[z].dataset.lantai).lerp(new Gt("#fff"),.55),c.intensity=(Math.PI-.94-h.intensity*.86)/(Math.cos(X)*Math.cos(Z)),c.intensity>3.4&&(c.intensity=3.4),z===2&&(ws(0,!0),j.fill(0),Fr(!Be.matches)),Ut(),vt(0)};let ot=new pr,Mt=new pt,_t=0,Pt=0,bt=0,Xt=0,Ft=0,Jt=0,Kt=0,ee=null,U=matchMedia("(hover: none)").matches,Se=z=>{Mt.set(z.clientX/innerWidth*2-1,1-(z.clientY-i.getBoundingClientRect().top)/i.clientHeight*2),ot.setFromCamera(Mt,n)},$t=()=>{let z=[N,G,...tt].filter(v=>v.g.visible&&v.g.parent===D[Ie].g||v===N||v===G&&Ie===2);return ot.intersectObjects(z.map(v=>v.badan.children[1]))[0]?.object.userData.o};i.addEventListener("pointerdown",z=>{Se(z),xn=$t()||null,_t=0,Pt=z.clientX,bt=z.clientY,ee=z.pointerId,xn&&(xn.tahan=!0,i.setPointerCapture(z.pointerId),i.classList.add("pegang"))}),addEventListener("pointermove",z=>{z.pointerType==="mouse"&&(Xt=z.clientX/innerWidth*2-1,Ft=z.clientY/innerHeight*2-1);let v=z.clientX-Pt,x=z.clientY-bt;ee!==null&&(_t+=Math.abs(v)+Math.abs(x)),Pt=z.clientX,bt=z.clientY,xn&&(xn.putar+=v*.011,xn.laju=v*.5,xn.lm-=v*.02)},{passive:!0});let le=z=>{if(ee===null)return;ee=null;let v=_t<8&&z.type==="pointerup";if(xn)xn.tahan=!1,v&&!Be.matches&&(xn.ll=20,xn.laju+=8),i.classList.remove("pegang"),setTimeout(()=>{xn=null});else if(v&&Ie===1&&z.target===i){Se(z);let x=ot.intersectObjects(Y,!0)[0]?.object;for(;x&&x.userData.i===void 0;)x=x.parent;x&&Ko(x.userData.i)}};addEventListener("pointerup",le),addEventListener("pointercancel",le);function vt(z){Ht+=Be.matches?9:z,Be.matches||(Zt+=z),U&&!Be.matches&&(Xt=Math.sin(Zt*.5)*.45,Ft=Math.cos(Zt*.37)*.3);let v=Math.min(1,z*4);Jt+=((Be.matches?0:Xt)-Jt)*v,Kt+=((Be.matches?0:Ft)-Kt)*v;let x=Be.matches?0:1-Oe(0,1.1,Ht);n.position.set(Jt*6+x*16,re+Lt*.15-Kt*2.5+x*5,Lt*(1-x*.16)),n.lookAt(0,re,0),D[Ie].gerak(Ht,z,Zt,-.08+Jt*.3+(Be.matches?0:Math.sin(Zt*.6)*.06)),t.render(e,n)}if(D.forEach(z=>{z.g.visible=!0}),t.compile(e,n),wc(Ie),vn.classList.add("hidup"),Jo){window.__u={ke:z=>Ts(z,{sejarah:!1}),maju:(z,v=.03)=>{for(let x=0;x<z-1;x++)Ht+=v,Zt+=v,D[Ie].gerak(Ht,v,Zt,-.08);vt(v)},tahap:ws,bahan:Ko,ukur:Ut,info:t.info};return}let xe=performance.now(),Bt=z=>{requestAnimationFrame(Bt);let v=tn((z-xe)/1e3,0,.033);xe=z,!document.hidden&&!Nr.open&&vn.classList.contains("satu")&&v>0&&vt(v)};requestAnimationFrame(Bt)}})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
