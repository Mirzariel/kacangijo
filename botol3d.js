(()=>{var ql=0,_o=1,Yl=2;var vs=1,Zl=2,Oi=3,qn=0,Me=1,Ze=2,ai=0,Bi=1,ys=2,xo=3,vo=4,Kl=5;var oi=100,Jl=101,$l=102,Ql=103,jl=104,tc=200,ec=201,nc=202,ic=203,yo=204,Mo=205,sc=206,rc=207,ac=208,oc=209,lc=210,cc=211,hc=212,uc=213,dc=214,dr=0,fr=1,pr=2,Ri=3,mr=4,gr=5,_r=6,xr=7,So=0,fc=1,pc=2,xn=0,bo=1,Ao=2,To=3,Eo=4,wo=5,Ro=6,Ms=7;var Co=300,Ln=301,Yn=302,Ss=303,bs=304,vr=1e3,un=1001,yr=1002,oe=1003,Hr=1004;var Io=1005;var Pe=1006,mc=1007;var li=1008;var De=1009,Po=1010,Lo=1011,zi=1012,Wr=1013,rn=1014,ze=1015,an=1016,Xr=1017,qr=1018,ci=1020,Do=35902,No=35899,Uo=1021,Fo=1022,on=1023,pn=1026,vn=1027,Yr=1028,Zr=1029,Zn=1030,Kr=1031;var Jr=1033,As=33776,Ts=33777,Es=33778,ws=33779,$r=35840,Qr=35841,jr=35842,ta=35843,ea=36196,na=37492,ia=37496,sa=37488,ra=37489,Rs=37490,aa=37491,oa=37808,la=37809,ca=37810,ha=37811,ua=37812,da=37813,fa=37814,pa=37815,ma=37816,ga=37817,_a=37818,xa=37819,va=37820,ya=37821,Ma=36492,Sa=36494,ba=36495,Aa=36283,Ta=36284,Cs=36285,Ea=36286;var $i=2300,Mr=2301,cr=2302,lo=2303,co=2400,ho=2401,uo=2402;var gc=3200;var wa=0,_c=1,Dn="",Ce="srgb",Qi="srgb-linear",ji="linear",Kt="srgb";var hr=7680;var xc=519,vc=512,yc=513,Mc=514,Oo=515,Sc=516,bc=517,Bo=518,zo=519,Ac=35044;var ko="300 es",Xe=2e3,Ci=2001;function Mh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Sh={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Sh.Float16Array=Float16Array);function bh(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ii(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Tc(){let i=Ii("canvas");return i.style.display="block",i}var ml={},Pi=null;function Vo(...i){let t="THREE."+i.shift();Pi?Pi("log",t,...i):console.log(t,...i)}function Ec(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Dt(...i){i=Ec(i);let t="THREE."+i.shift();if(Pi)Pi("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Ct(...i){i=Ec(i);let t="THREE."+i.shift();if(Pi)Pi("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function dn(...i){let t=i.join(" ");t in ml||(ml[t]=!0,Dt(...i))}function wc(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Rc={[dr]:dr,[pr]:_r,[mr]:mr,[Ri]:gr,[fr]:fr,[_r]:pr,[xr]:xr,[gr]:Ri},mn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Ae=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ba=Math.PI/180,Sr=180/Math.PI;function Is(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ae[i&255]+Ae[i>>8&255]+Ae[i>>16&255]+Ae[i>>24&255]+"-"+Ae[t&255]+Ae[t>>8&255]+"-"+Ae[t>>16&15|64]+Ae[t>>24&255]+"-"+Ae[e&63|128]+Ae[e>>8&255]+"-"+Ae[e>>16&255]+Ae[e>>24&255]+Ae[n&255]+Ae[n>>8&255]+Ae[n>>16&255]+Ae[n>>24&255]).toLowerCase()}function Gt(i,t,e){return Math.max(t,Math.min(e,i))}function Ah(i,t){return(i%t+t)%t}function za(i,t,e){return(1-e)*i+e*t}function Ra(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Go(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Th(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Go(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Eh(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Go(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Nt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Gt(this.x,t.x,e.x),this.y=Gt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Gt(this.x,t,e),this.y=Gt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Gt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Gt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},gn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],p=n[s+3],u=r[a+0],g=r[a+1],_=r[a+2],b=r[a+3];if(p!==b||l!==u||c!==g||h!==_){let m=l*u+c*g+h*_+p*b;m<0&&(u=-u,g=-g,_=-_,b=-b,m=-m);let f=1-o;if(m<.9995){let S=Math.acos(m),R=Math.sin(S);f=Math.sin(f*S)/R,o=Math.sin(o*S)/R,l=l*f+u*o,c=c*f+g*o,h=h*f+_*o,p=p*f+b*o}else{l=l*f+u*o,c=c*f+g*o,h=h*f+_*o,p=p*f+b*o;let S=1/Math.sqrt(l*l+c*c+h*h+p*p);l*=S,c*=S,h*=S,p*=S}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=p}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],p=r[a],u=r[a+1],g=r[a+2],_=r[a+3];return t[e]=o*_+h*p+l*g-c*u,t[e+1]=l*_+h*u+c*p-o*g,t[e+2]=c*_+h*g+o*u-l*p,t[e+3]=h*_-o*p-l*u-c*g,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),p=o(r/2),u=l(n/2),g=l(s/2),_=l(r/2);switch(a){case"XYZ":this._x=u*h*p+c*g*_,this._y=c*g*p-u*h*_,this._z=c*h*_+u*g*p,this._w=c*h*p-u*g*_;break;case"YXZ":this._x=u*h*p+c*g*_,this._y=c*g*p-u*h*_,this._z=c*h*_-u*g*p,this._w=c*h*p+u*g*_;break;case"ZXY":this._x=u*h*p-c*g*_,this._y=c*g*p+u*h*_,this._z=c*h*_+u*g*p,this._w=c*h*p-u*g*_;break;case"ZYX":this._x=u*h*p-c*g*_,this._y=c*g*p+u*h*_,this._z=c*h*_-u*g*p,this._w=c*h*p+u*g*_;break;case"YZX":this._x=u*h*p+c*g*_,this._y=c*g*p+u*h*_,this._z=c*h*_-u*g*p,this._w=c*h*p-u*g*_;break;case"XZY":this._x=u*h*p-c*g*_,this._y=c*g*p-u*h*_,this._z=c*h*_+u*g*p,this._w=c*h*p+u*g*_;break;default:Dt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],p=e[10],u=n+o+p;if(u>0){let g=.5/Math.sqrt(u+1);this._w=.25/g,this._x=(h-l)*g,this._y=(r-c)*g,this._z=(a-s)*g}else if(n>o&&n>p){let g=2*Math.sqrt(1+n-o-p);this._w=(h-l)/g,this._x=.25*g,this._y=(s+a)/g,this._z=(r+c)/g}else if(o>p){let g=2*Math.sqrt(1+o-n-p);this._w=(r-c)/g,this._x=(s+a)/g,this._y=.25*g,this._z=(l+h)/g}else{let g=2*Math.sqrt(1+p-n-o);this._w=(a-s)/g,this._x=(r+c)/g,this._y=(l+h)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Gt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(gl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(gl.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),p=2*(r*n-a*e);return this.x=e+l*c+a*p-o*h,this.y=n+l*h+o*c-r*p,this.z=s+l*p+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Gt(this.x,t.x,e.x),this.y=Gt(this.y,t.y,e.y),this.z=Gt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Gt(this.x,t,e),this.y=Gt(this.y,t,e),this.z=Gt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Gt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ka.copy(this).projectOnVector(t),this.sub(ka)}reflect(t){return this.sub(ka.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Gt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ka=new z,gl=new gn,Ut=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],p=n[7],u=n[2],g=n[5],_=n[8],b=s[0],m=s[3],f=s[6],S=s[1],R=s[4],T=s[7],E=s[2],y=s[5],d=s[8];return r[0]=a*b+o*S+l*E,r[3]=a*m+o*R+l*y,r[6]=a*f+o*T+l*d,r[1]=c*b+h*S+p*E,r[4]=c*m+h*R+p*y,r[7]=c*f+h*T+p*d,r[2]=u*b+g*S+_*E,r[5]=u*m+g*R+_*y,r[8]=u*f+g*T+_*d,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],p=h*a-o*c,u=o*l-h*r,g=c*r-a*l,_=e*p+n*u+s*g;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/_;return t[0]=p*b,t[1]=(s*c-h*n)*b,t[2]=(o*n-s*a)*b,t[3]=u*b,t[4]=(h*e-s*l)*b,t[5]=(s*r-o*e)*b,t[6]=g*b,t[7]=(n*l-c*e)*b,t[8]=(a*e-n*r)*b,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return dn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Va.makeScale(t,e)),this}rotate(t){return dn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Va.makeRotation(-t)),this}translate(t,e){return dn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Va.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Va=new Ut,_l=new Ut().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xl=new Ut().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function wh(){let i={enabled:!0,workingColorSpace:Qi,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Kt&&(s.r=wn(s.r),s.g=wn(s.g),s.b=wn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Kt&&(s.r=wi(s.r),s.g=wi(s.g),s.b=wi(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Dn?ji:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Qi]:{primaries:t,whitePoint:n,transfer:ji,toXYZ:_l,fromXYZ:xl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ce},outputColorSpaceConfig:{drawingBufferColorSpace:Ce}},[Ce]:{primaries:t,whitePoint:n,transfer:Kt,toXYZ:_l,fromXYZ:xl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ce}}}),i}var Xt=wh();function wn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function wi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var di,br=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{di===void 0&&(di=Ii("canvas")),di.width=t.width,di.height=t.height;let s=di.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=di}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ii("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=wn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(wn(e[n]/255)*255):e[n]=wn(e[n]);return{data:e,width:t.width,height:t.height}}else return Dt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Rh=0,Li=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Rh++}),this.uuid=Is(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ga(s[a].image)):r.push(Ga(s[a]))}else r=Ga(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Ga(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?br.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Dt("Texture: Unable to serialize Texture."),{})}var Ch=0,Ha=new z,Ee=class i extends mn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=un,s=un,r=Pe,a=li,o=on,l=De,c=i.DEFAULT_ANISOTROPY,h=Dn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ch++}),this.uuid=Is(),this.name="",this.source=new Li(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Nt(0,0),this.repeat=new Nt(1,1),this.center=new Nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ut,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ha).x}get height(){return this.source.getSize(Ha).y}get depth(){return this.source.getSize(Ha).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Dt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Dt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Co)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case vr:t.x=t.x-Math.floor(t.x);break;case un:t.x=t.x<0?0:1;break;case yr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case vr:t.y=t.y-Math.floor(t.y);break;case un:t.y=t.y<0?0:1;break;case yr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ee.DEFAULT_IMAGE=null;Ee.DEFAULT_MAPPING=Co;Ee.DEFAULT_ANISOTROPY=1;var te=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Gt(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],p=l[8],u=l[1],g=l[5],_=l[9],b=l[2],m=l[6],f=l[10];if(Math.abs(h-u)<.01&&Math.abs(p-b)<.01&&Math.abs(_-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(p+b)<.1&&Math.abs(_+m)<.1&&Math.abs(c+g+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let R=(c+1)/2,T=(g+1)/2,E=(f+1)/2,y=(h+u)/4,d=(p+b)/4,M=(_+m)/4;return R>T&&R>E?R<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(R),s=y/n,r=d/n):T>E?T<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(T),n=y/s,r=M/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=d/r,s=M/r),this.set(n,s,r,e),this}let S=Math.sqrt((m-_)*(m-_)+(p-b)*(p-b)+(u-h)*(u-h));return Math.abs(S)<.001&&(S=1),this.x=(m-_)/S,this.y=(p-b)/S,this.z=(u-h)/S,this.w=Math.acos((c+g+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Gt(this.x,t.x,e.x),this.y=Gt(this.y,t.y,e.y),this.z=Gt(this.z,t.z,e.z),this.w=Gt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Gt(this.x,t,e),this.y=Gt(this.y,t,e),this.z=Gt(this.z,t,e),this.w=Gt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Gt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ar=class extends mn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Pe,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new te(0,0,t,e),this.scissorTest=!1,this.viewport=new te(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Ee({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Pe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Li(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Oe=class extends Ar{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ts=class extends Ee{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=oe,this.minFilter=oe,this.wrapR=un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Tr=class extends Ee{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=oe,this.minFilter=oe,this.wrapR=un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Jt=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,c,h,p,u,g,_,b,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,p,u,g,_,b,m)}set(t,e,n,s,r,a,o,l,c,h,p,u,g,_,b,m){let f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=h,f[10]=p,f[14]=u,f[3]=g,f[7]=_,f[11]=b,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/fi.setFromMatrixColumn(t,0).length(),r=1/fi.setFromMatrixColumn(t,1).length(),a=1/fi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),p=Math.sin(r);if(t.order==="XYZ"){let u=a*h,g=a*p,_=o*h,b=o*p;e[0]=l*h,e[4]=-l*p,e[8]=c,e[1]=g+_*c,e[5]=u-b*c,e[9]=-o*l,e[2]=b-u*c,e[6]=_+g*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,g=l*p,_=c*h,b=c*p;e[0]=u+b*o,e[4]=_*o-g,e[8]=a*c,e[1]=a*p,e[5]=a*h,e[9]=-o,e[2]=g*o-_,e[6]=b+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,g=l*p,_=c*h,b=c*p;e[0]=u-b*o,e[4]=-a*p,e[8]=_+g*o,e[1]=g+_*o,e[5]=a*h,e[9]=b-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,g=a*p,_=o*h,b=o*p;e[0]=l*h,e[4]=_*c-g,e[8]=u*c+b,e[1]=l*p,e[5]=b*c+u,e[9]=g*c-_,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,g=a*c,_=o*l,b=o*c;e[0]=l*h,e[4]=b-u*p,e[8]=_*p+g,e[1]=p,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=g*p+_,e[10]=u-b*p}else if(t.order==="XZY"){let u=a*l,g=a*c,_=o*l,b=o*c;e[0]=l*h,e[4]=-p,e[8]=c*h,e[1]=u*p+b,e[5]=a*h,e[9]=g*p-_,e[2]=_*p-g,e[6]=o*h,e[10]=b*p+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ih,t,Ph)}lookAt(t,e,n){let s=this.elements;return Ue.subVectors(t,e),Ue.lengthSq()===0&&(Ue.z=1),Ue.normalize(),Un.crossVectors(n,Ue),Un.lengthSq()===0&&(Math.abs(n.z)===1?Ue.x+=1e-4:Ue.z+=1e-4,Ue.normalize(),Un.crossVectors(n,Ue)),Un.normalize(),Os.crossVectors(Ue,Un),s[0]=Un.x,s[4]=Os.x,s[8]=Ue.x,s[1]=Un.y,s[5]=Os.y,s[9]=Ue.y,s[2]=Un.z,s[6]=Os.z,s[10]=Ue.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],p=n[5],u=n[9],g=n[13],_=n[2],b=n[6],m=n[10],f=n[14],S=n[3],R=n[7],T=n[11],E=n[15],y=s[0],d=s[4],M=s[8],N=s[12],I=s[1],U=s[5],W=s[9],D=s[13],k=s[2],X=s[6],Q=s[10],G=s[14],j=s[3],q=s[7],C=s[11],Z=s[15];return r[0]=a*y+o*I+l*k+c*j,r[4]=a*d+o*U+l*X+c*q,r[8]=a*M+o*W+l*Q+c*C,r[12]=a*N+o*D+l*G+c*Z,r[1]=h*y+p*I+u*k+g*j,r[5]=h*d+p*U+u*X+g*q,r[9]=h*M+p*W+u*Q+g*C,r[13]=h*N+p*D+u*G+g*Z,r[2]=_*y+b*I+m*k+f*j,r[6]=_*d+b*U+m*X+f*q,r[10]=_*M+b*W+m*Q+f*C,r[14]=_*N+b*D+m*G+f*Z,r[3]=S*y+R*I+T*k+E*j,r[7]=S*d+R*U+T*X+E*q,r[11]=S*M+R*W+T*Q+E*C,r[15]=S*N+R*D+T*G+E*Z,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],p=t[6],u=t[10],g=t[14],_=t[3],b=t[7],m=t[11],f=t[15],S=l*g-c*u,R=o*g-c*p,T=o*u-l*p,E=a*g-c*h,y=a*u-l*h,d=a*p-o*h;return e*(b*S-m*R+f*T)-n*(_*S-m*E+f*y)+s*(_*R-b*E+f*d)-r*(_*T-b*y+m*d)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],p=t[9],u=t[10],g=t[11],_=t[12],b=t[13],m=t[14],f=t[15],S=e*o-n*a,R=e*l-s*a,T=e*c-r*a,E=n*l-s*o,y=n*c-r*o,d=s*c-r*l,M=h*b-p*_,N=h*m-u*_,I=h*f-g*_,U=p*m-u*b,W=p*f-g*b,D=u*f-g*m,k=S*D-R*W+T*U+E*I-y*N+d*M;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let X=1/k;return t[0]=(o*D-l*W+c*U)*X,t[1]=(s*W-n*D-r*U)*X,t[2]=(b*d-m*y+f*E)*X,t[3]=(u*y-p*d-g*E)*X,t[4]=(l*I-a*D-c*N)*X,t[5]=(e*D-s*I+r*N)*X,t[6]=(m*T-_*d-f*R)*X,t[7]=(h*d-u*T+g*R)*X,t[8]=(a*W-o*I+c*M)*X,t[9]=(n*I-e*W-r*M)*X,t[10]=(_*y-b*T+f*S)*X,t[11]=(p*T-h*y-g*S)*X,t[12]=(o*N-a*U-l*M)*X,t[13]=(e*U-n*N+s*M)*X,t[14]=(b*R-_*E-m*S)*X,t[15]=(h*E-p*R+u*S)*X,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,p=o+o,u=r*c,g=r*h,_=r*p,b=a*h,m=a*p,f=o*p,S=l*c,R=l*h,T=l*p,E=n.x,y=n.y,d=n.z;return s[0]=(1-(b+f))*E,s[1]=(g+T)*E,s[2]=(_-R)*E,s[3]=0,s[4]=(g-T)*y,s[5]=(1-(u+f))*y,s[6]=(m+S)*y,s[7]=0,s[8]=(_+R)*d,s[9]=(m-S)*d,s[10]=(1-(u+b))*d,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=fi.set(s[0],s[1],s[2]).length(),o=fi.set(s[4],s[5],s[6]).length(),l=fi.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Qe.copy(this);let c=1/a,h=1/o,p=1/l;return Qe.elements[0]*=c,Qe.elements[1]*=c,Qe.elements[2]*=c,Qe.elements[4]*=h,Qe.elements[5]*=h,Qe.elements[6]*=h,Qe.elements[8]*=p,Qe.elements[9]*=p,Qe.elements[10]*=p,e.setFromRotationMatrix(Qe),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Xe,l=!1){let c=this.elements,h=2*r/(e-t),p=2*r/(n-s),u=(e+t)/(e-t),g=(n+s)/(n-s),_,b;if(l)_=r/(a-r),b=a*r/(a-r);else if(o===Xe)_=-(a+r)/(a-r),b=-2*a*r/(a-r);else if(o===Ci)_=-a/(a-r),b=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=p,c[9]=g,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=b,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Xe,l=!1){let c=this.elements,h=2/(e-t),p=2/(n-s),u=-(e+t)/(e-t),g=-(n+s)/(n-s),_,b;if(l)_=1/(a-r),b=a/(a-r);else if(o===Xe)_=-2/(a-r),b=-(a+r)/(a-r);else if(o===Ci)_=-1/(a-r),b=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=p,c[9]=0,c[13]=g,c[2]=0,c[6]=0,c[10]=_,c[14]=b,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},fi=new z,Qe=new Jt,Ih=new z(0,0,0),Ph=new z(1,1,1),Un=new z,Os=new z,Ue=new z,vl=new Jt,yl=new gn,Rn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],p=s[2],u=s[6],g=s[10];switch(e){case"XYZ":this._y=Math.asin(Gt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,g),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Gt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,g),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(Gt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-p,g),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Gt(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(u,g),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Gt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(o,g));break;case"XZY":this._z=Math.asin(-Gt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,g),this._y=0);break;default:Dt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return vl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(vl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return yl.setFromEuler(this),this.setFromQuaternion(yl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Rn.DEFAULT_ORDER="XYZ";var Di=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Lh=0,Ml=new z,pi=new gn,Sn=new Jt,Bs=new z,Xi=new z,Dh=new z,Nh=new gn,Sl=new z(1,0,0),bl=new z(0,1,0),Al=new z(0,0,1),Tl={type:"added"},Uh={type:"removed"},mi={type:"childadded",child:null},Wa={type:"childremoved",child:null},Xa=!0,qa=!0,Le=class i extends mn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Lh++}),this.uuid=Is(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new z,e=new Rn,n=new gn,s=new z(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Jt},normalMatrix:{value:new Ut}}),this.matrix=new Jt,this.matrixWorld=new Jt,this.matrixAutoUpdate=Xa,this.matrixWorldAutoUpdate=qa,this.matrixWorldNeedsUpdate=!1,this.layers=new Di,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return pi.setFromAxisAngle(t,e),this.quaternion.multiply(pi),this}rotateOnWorldAxis(t,e){return pi.setFromAxisAngle(t,e),this.quaternion.premultiply(pi),this}rotateX(t){return this.rotateOnAxis(Sl,t)}rotateY(t){return this.rotateOnAxis(bl,t)}rotateZ(t){return this.rotateOnAxis(Al,t)}translateOnAxis(t,e){return Ml.copy(t).applyQuaternion(this.quaternion),this.position.add(Ml.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Sl,t)}translateY(t){return this.translateOnAxis(bl,t)}translateZ(t){return this.translateOnAxis(Al,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Sn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Bs.copy(t):Bs.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Xi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Sn.lookAt(Xi,Bs,this.up):Sn.lookAt(Bs,Xi,this.up),this.quaternion.setFromRotationMatrix(Sn),s&&(Sn.extractRotation(s.matrixWorld),pi.setFromRotationMatrix(Sn),this.quaternion.premultiply(pi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ct("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Tl),mi.child=t,this.dispatchEvent(mi),mi.child=null):Ct("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Uh),Wa.child=t,this.dispatchEvent(Wa),Wa.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Sn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Sn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Sn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Tl),mi.child=t,this.dispatchEvent(mi),mi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xi,t,Dh),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xi,Nh,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let p=l[c];r(t.shapes,p)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),p=a(t.shapes),u=a(t.skeletons),g=a(t.animations),_=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),p.length>0&&(n.shapes=p),u.length>0&&(n.skeletons=u),g.length>0&&(n.animations=g),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return dn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Xa}static set DEFAULT_MATRIX_AUTO_UPDATE(t){dn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Xa=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return dn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),qa}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){dn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),qa=t}};Le.DEFAULT_UP=new z(0,1,0);var fn=class extends Le{constructor(){super(),this.isGroup=!0,this.type="Group"}},Fh={type:"move"},Ni=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new fn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new fn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new fn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let b of t.hand.values()){let m=e.getJointPose(b,n),f=this._getHandJoint(c,b);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let h=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],u=h.position.distanceTo(p.position),g=.02,_=.005;c.inputState.pinching&&u>g+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=g-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Fh)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new fn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Cc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},je={h:0,s:0,l:0},Qn={h:0,s:0,l:0};function Ya(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Ot=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ce){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Xt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Xt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Xt.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Xt.workingColorSpace){if(t=Ah(t,1),e=Gt(e,0,1),n=Gt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Ya(a,r,t+1/3),this.g=Ya(a,r,t),this.b=Ya(a,r,t-1/3)}return Xt.colorSpaceToWorking(this,s),this}setStyle(t,e=Ce){function n(r){r!==void 0&&parseFloat(r)<1&&Dt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Dt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Dt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ce){let n=Cc[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Dt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=wn(t.r),this.g=wn(t.g),this.b=wn(t.b),this}copyLinearToSRGB(t){return this.r=wi(t.r),this.g=wi(t.g),this.b=wi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ce){return Xt.workingToColorSpace(Te.copy(this),t),Math.round(Gt(Te.r*255,0,255))*65536+Math.round(Gt(Te.g*255,0,255))*256+Math.round(Gt(Te.b*255,0,255))}getHexString(t=Ce){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Xt.workingColorSpace){Xt.workingToColorSpace(Te.copy(this),e);let n=Te.r,s=Te.g,r=Te.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let p=a-o;switch(c=h<=.5?p/(a+o):p/(2-a-o),a){case n:l=(s-r)/p+(s<r?6:0);break;case s:l=(r-n)/p+2;break;case r:l=(n-s)/p+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Xt.workingColorSpace){return Xt.workingToColorSpace(Te.copy(this),e),t.r=Te.r,t.g=Te.g,t.b=Te.b,t}getStyle(t=Ce){Xt.workingToColorSpace(Te.copy(this),t);let e=Te.r,n=Te.g,s=Te.b;return t!==Ce?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(je),this.setHSL(je.h+t,je.s+e,je.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(je),t.getHSL(Qn),je.s===0&&(je.h=Qn.h),Qn.s===0&&(Qn.h=je.h);let n=za(je.h,Qn.h,e),s=za(je.s,Qn.s,e),r=za(je.l,Qn.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Te=new Ot;Ot.NAMES=Cc;var ii=class extends Le{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Rn,this.environmentIntensity=1,this.environmentRotation=new Rn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},tn=new z,bn=new z,Za=new z,An=new z,gi=new z,_i=new z,El=new z,Ka=new z,Ja=new z,$a=new z,Qa=new te,ja=new te,to=new te,es=class i{constructor(t=new z,e=new z,n=new z){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),tn.subVectors(t,e),s.cross(tn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){tn.subVectors(s,e),bn.subVectors(n,e),Za.subVectors(t,e);let a=tn.dot(tn),o=tn.dot(bn),l=tn.dot(Za),c=bn.dot(bn),h=bn.dot(Za),p=a*c-o*o;if(p===0)return r.set(0,0,0),null;let u=1/p,g=(c*l-o*h)*u,_=(a*h-o*l)*u;return r.set(1-g-_,_,g)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,An)===null?!1:An.x>=0&&An.y>=0&&An.x+An.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,An)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,An.x),l.addScaledVector(a,An.y),l.addScaledVector(o,An.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Qa.setScalar(0),ja.setScalar(0),to.setScalar(0),Qa.fromBufferAttribute(t,e),ja.fromBufferAttribute(t,n),to.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Qa,r.x),a.addScaledVector(ja,r.y),a.addScaledVector(to,r.z),a}static isFrontFacing(t,e,n,s){return tn.subVectors(n,e),bn.subVectors(t,e),tn.cross(bn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return tn.subVectors(this.c,this.b),bn.subVectors(this.a,this.b),tn.cross(bn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;gi.subVectors(s,n),_i.subVectors(r,n),Ka.subVectors(t,n);let l=gi.dot(Ka),c=_i.dot(Ka);if(l<=0&&c<=0)return e.copy(n);Ja.subVectors(t,s);let h=gi.dot(Ja),p=_i.dot(Ja);if(h>=0&&p<=h)return e.copy(s);let u=l*p-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(gi,a);$a.subVectors(t,r);let g=gi.dot($a),_=_i.dot($a);if(_>=0&&g<=_)return e.copy(r);let b=g*c-l*_;if(b<=0&&c>=0&&_<=0)return o=c/(c-_),e.copy(n).addScaledVector(_i,o);let m=h*_-g*p;if(m<=0&&p-h>=0&&g-_>=0)return El.subVectors(r,s),o=(p-h)/(p-h+(g-_)),e.copy(s).addScaledVector(El,o);let f=1/(m+b+u);return a=b*f,o=u*f,e.copy(n).addScaledVector(gi,a).addScaledVector(_i,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},_n=class{constructor(t=new z(1/0,1/0,1/0),e=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(en.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(en.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=en.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,en):en.fromBufferAttribute(r,a),en.applyMatrix4(t.matrixWorld),this.expandByPoint(en);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),zs.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),zs.copy(n.boundingBox)),zs.applyMatrix4(t.matrixWorld),this.union(zs)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,en),en.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(qi),ks.subVectors(this.max,qi),xi.subVectors(t.a,qi),vi.subVectors(t.b,qi),yi.subVectors(t.c,qi),!eo(Oh,xi,vi,yi,ks)))return!1;Fn.subVectors(vi,xi),On.subVectors(yi,vi),jn.subVectors(xi,yi);let e=[0,-Fn.z,Fn.y,0,-On.z,On.y,0,-jn.z,jn.y,Fn.z,0,-Fn.x,On.z,0,-On.x,jn.z,0,-jn.x,-Fn.y,Fn.x,0,-On.y,On.x,0,-jn.y,jn.x,0];return eo(e,xi,vi,yi,ks)?(Vs.crossVectors(Fn,On),e=[Vs.x,Vs.y,Vs.z],eo(e,xi,vi,yi,ks)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,en).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(en).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Tn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Tn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Tn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Tn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Tn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Tn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Tn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Tn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Tn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Tn=[new z,new z,new z,new z,new z,new z,new z,new z],en=new z,zs=new _n,xi=new z,vi=new z,yi=new z,Fn=new z,On=new z,jn=new z,qi=new z,ks=new z,Vs=new z,ti=new z,Oh=[1,0,0,0,1,0,0,0,1];function eo(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ti.fromArray(i,r);let o=s.x*Math.abs(ti.x)+s.y*Math.abs(ti.y)+s.z*Math.abs(ti.z),l=t.dot(ti),c=e.dot(ti),h=n.dot(ti);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var fe=new z,Gs=new Nt,Bh=0,sn=class extends mn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Bh++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ac,this.updateRanges=[],this.gpuType=ze,this.version=0,this._normalizationScale=t!==void 0?Go(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Gs.fromBufferAttribute(this,e),Gs.applyMatrix3(t),this.setXY(e,Gs.x,Gs.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)fe.fromBufferAttribute(this,e),fe.applyMatrix3(t),this.setXYZ(e,fe.x,fe.y,fe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)fe.fromBufferAttribute(this,e),fe.applyMatrix4(t),this.setXYZ(e,fe.x,fe.y,fe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)fe.fromBufferAttribute(this,e),fe.applyNormalMatrix(t),this.setXYZ(e,fe.x,fe.y,fe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)fe.fromBufferAttribute(this,e),fe.transformDirection(t),this.setXYZ(e,fe.x,fe.y,fe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Th(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Eh(t,this.array)}};var ns=class extends sn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var is=class extends sn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var he=class extends sn{constructor(t,e,n){super(new Float32Array(t),e,n)}},zh=new _n,Yi=new z,no=new z,zn=class{constructor(t=new z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):zh.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Yi.subVectors(t,this.center);let e=Yi.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Yi,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(no.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Yi.copy(t.center).add(no)),this.expandByPoint(Yi.copy(t.center).sub(no))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},kh=0,We=new Jt,io=new Le,Mi=new z,Fe=new _n,Zi=new _n,cn=new z,Hs=new z,Ws=new z,qe=class i extends mn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:kh++}),this.uuid=Is(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Mh(t)?is:ns)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ut().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return We.makeRotationFromQuaternion(t),this.applyMatrix4(We),this}rotateX(t){return We.makeRotationX(t),this.applyMatrix4(We),this}rotateY(t){return We.makeRotationY(t),this.applyMatrix4(We),this}rotateZ(t){return We.makeRotationZ(t),this.applyMatrix4(We),this}translate(t,e,n){return We.makeTranslation(t,e,n),this.applyMatrix4(We),this}scale(t,e,n){return We.makeScale(t,e,n),this.applyMatrix4(We),this}lookAt(t){return io.lookAt(t),io.updateMatrix(),this.applyMatrix4(io.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Mi).negate(),this.translate(Mi.x,Mi.y,Mi.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new he(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Dt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _n);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ct("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Fe.setFromBufferAttribute(r),this.morphTargetsRelative?(Hs.addVectors(this.boundingBox.min,Fe.min),Ws.addVectors(this.boundingBox.max,Fe.max),this.boundingBox.expandByPoint(Hs),this.boundingBox.expandByPoint(Ws)):(this.boundingBox.expandByPoint(Fe.min),this.boundingBox.expandByPoint(Fe.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ct('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ct("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(t){let n=this.boundingSphere.center;if(Fe.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Zi.setFromBufferAttribute(o),this.morphTargetsRelative?(Hs.addVectors(Fe.min,Zi.min),Ws.addVectors(Fe.max,Zi.max),Fe.expandByPoint(Hs),Fe.expandByPoint(Ws)):(Fe.expandByPoint(Zi.min),Fe.expandByPoint(Zi.max))}Fe.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)cn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(cn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)cn.fromBufferAttribute(o,c),l&&(Mi.fromBufferAttribute(t,c),cn.add(Mi)),s=Math.max(s,n.distanceToSquared(cn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ct('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ct("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new sn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let N=0;N<n.count;N++)o[N]=new z,l[N]=new z;let h=new z,p=new z,u=new z,g=new Nt,_=new Nt,b=new Nt,m=new z,f=new z;function S(N,I,U){c[N]=c[I]=c[U]=1,h.fromBufferAttribute(n,N),p.fromBufferAttribute(n,I),u.fromBufferAttribute(n,U),g.fromBufferAttribute(r,N),_.fromBufferAttribute(r,I),b.fromBufferAttribute(r,U),p.sub(h),u.sub(h),_.sub(g),b.sub(g);let W=1/(_.x*b.y-b.x*_.y);isFinite(W)&&(m.copy(p).multiplyScalar(b.y).addScaledVector(u,-_.y).multiplyScalar(W),f.copy(u).multiplyScalar(_.x).addScaledVector(p,-b.x).multiplyScalar(W),o[N].add(m),o[I].add(m),o[U].add(m),l[N].add(f),l[I].add(f),l[U].add(f))}let R=this.groups;R.length===0&&(R=[{start:0,count:t.count}]);for(let N=0,I=R.length;N<I;++N){let U=R[N],W=U.start,D=U.count;for(let k=W,X=Math.min(t.count,W+D);k<X;k+=3)S(t.getX(k+0),t.getX(k+1),t.getX(k+2))}let T=new z,E=new z,y=new z,d=new z;function M(N){y.fromBufferAttribute(s,N),d.copy(y);let I=o[N];T.copy(I),T.sub(y.multiplyScalar(y.dot(I))).normalize(),T.lengthSq()===0&&(Math.abs(d.x)<.9?T.set(1,0,0):T.set(0,1,0),T.crossVectors(d,T).normalize()),E.crossVectors(d,I);let W=E.dot(l[N])<0?-1:1;a.setXYZW(N,T.x,T.y,T.z,W)}for(let N=0,I=n.count;N<I;++N)c[N]&&M(N);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new sn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,g=n.count;u<g;u++)n.setXYZ(u,0,0,0);let s=new z,r=new z,a=new z,o=new z,l=new z,c=new z,h=new z,p=new z;if(t)for(let u=0,g=t.count;u<g;u+=3){let _=t.getX(u+0),b=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,b),a.fromBufferAttribute(e,m),h.subVectors(a,r),p.subVectors(s,r),h.cross(p),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,b),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(b,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,g=e.count;u<g;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),p.subVectors(s,r),h.cross(p),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)cn.fromBufferAttribute(t,e),cn.normalize(),t.setXYZ(e,cn.x,cn.y,cn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,p=o.normalized,u=new c.constructor(l.length*h),g=0,_=0;for(let b=0,m=l.length;b<m;b++){o.isInterleavedBufferAttribute?g=l[b]*o.data.stride+o.offset:g=l[b]*h;for(let f=0;f<h;f++)u[_++]=c[g++]}return new sn(u,h,p)}if(this.index===null)return Dt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,p=c.length;h<p;h++){let u=c[h],g=t(u,n);l.push(g)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let p=0,u=c.length;p<u;p++){let g=c[p];h.push(g.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],p=r[c];for(let u=0,g=p.length;u<g;u++)h.push(p[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let p=a[c];this.addGroup(p.start,p.count,p.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var so=new z,Vh=new z,Gh=new Ut,nn=class{constructor(t=new z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=so.subVectors(n,e).cross(Vh.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(so),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Gh.getNormalMatrix(t),s=this.coplanarPoint(so).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Hh=0,kn=class extends mn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Hh++}),this.uuid=Is(),this.name="",this.type="Material",this.blending=Bi,this.side=qn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=yo,this.blendDst=Mo,this.blendEquation=oi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ot(0,0,0),this.blendAlpha=0,this.depthFunc=Ri,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=hr,this.stencilZFail=hr,this.stencilZPass=hr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Dt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Dt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ot().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new nn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Nt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Nt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var En=new z,ro=new z,Xs=new z,qs=new z,ss=class{constructor(t=new z,e=new z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,En)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=En.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(En.copy(this.origin).addScaledVector(this.direction,e),En.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){ro.copy(t).add(e).multiplyScalar(.5),Xs.copy(e).sub(t).normalize(),qs.copy(this.origin).sub(ro);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Xs),o=qs.dot(this.direction),l=-qs.dot(Xs),c=qs.lengthSq(),h=Math.abs(1-a*a),p,u,g,_;if(h>0)if(p=a*l-o,u=a*o-l,_=r*h,p>=0)if(u>=-_)if(u<=_){let b=1/h;p*=b,u*=b,g=p*(p+a*u+2*o)+u*(a*p+u+2*l)+c}else u=r,p=Math.max(0,-(a*u+o)),g=-p*p+u*(u+2*l)+c;else u=-r,p=Math.max(0,-(a*u+o)),g=-p*p+u*(u+2*l)+c;else u<=-_?(p=Math.max(0,-(-a*r+o)),u=p>0?-r:Math.min(Math.max(-r,-l),r),g=-p*p+u*(u+2*l)+c):u<=_?(p=0,u=Math.min(Math.max(-r,-l),r),g=u*(u+2*l)+c):(p=Math.max(0,-(a*r+o)),u=p>0?r:Math.min(Math.max(-r,-l),r),g=-p*p+u*(u+2*l)+c);else u=a>0?-r:r,p=Math.max(0,-(a*u+o)),g=-p*p+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(ro).addScaledVector(Xs,u),g}intersectSphere(t,e){if(t.radius<0)return null;En.subVectors(t.center,this.origin);let n=En.dot(this.direction),s=En.dot(En)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,p=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),p>=0?(o=(t.min.z-u.z)*p,l=(t.max.z-u.z)*p):(o=(t.max.z-u.z)*p,l=(t.min.z-u.z)*p),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,En)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,p=t.x-a.x,u=t.y-a.y,g=t.z-a.z,_=e.x-a.x,b=e.y-a.y,m=e.z-a.z,f=n.x-a.x,S=n.y-a.y,R=n.z-a.z,T=Math.abs(l),E=Math.abs(c),y=Math.abs(h),d,M,N,I,U,W,D,k,X,Q,G,j;if(T>=E&&T>=y?(N=l,W=p,X=_,j=f,l>=0?(d=c,M=h,I=u,U=g,D=b,k=m,Q=S,G=R):(d=h,M=c,I=g,U=u,D=m,k=b,Q=R,G=S)):E>=y?(N=c,W=u,X=b,j=S,c>=0?(d=h,M=l,I=g,U=p,D=m,k=_,Q=R,G=f):(d=l,M=h,I=p,U=g,D=_,k=m,Q=f,G=R)):(N=h,W=g,X=m,j=R,h>=0?(d=l,M=c,I=p,U=u,D=_,k=b,Q=f,G=S):(d=c,M=l,I=u,U=p,D=b,k=_,Q=S,G=f)),N===0)return null;let q=d/N,C=M/N,Z=1/N,tt=I-q*W,pt=U-C*W,V=D-q*X,st=k-C*X,ft=Q-q*j,gt=G-C*j,at=ft*st-gt*V,Et=tt*gt-pt*ft,ae=V*pt-st*tt;if(s){if(at<0||Et<0||ae<0)return null}else if((at<0||Et<0||ae<0)&&(at>0||Et>0||ae>0))return null;let Rt=at+Et+ae;if(Rt===0)return null;let Yt=Z*(at*W+Et*X+ae*j);return(Rt>0?Yt<0:Yt>0)?null:this.at(Yt/Rt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Vn=class extends kn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.combine=So,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},wl=new Jt,ei=new ss,Ys=new zn,Rl=new z,Zs=new z,Ks=new z,Js=new z,Cl=new z,Il=new z,Pl=new z,$s=new Nt,Qs=new Nt,js=new Nt,ao=new te,tr=new te,Ll=new z,er=new z,ue=class extends Le{constructor(t=new qe,e=new Vn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){tr.setScalar(0);for(let c=0,h=a.length;c<h;c++){let p=l[c];p!==0&&(ao.fromBufferAttribute(a[c],e),o?tr.addScaledVector(ao,p):tr.addScaledVector(ao.sub(n),p))}n.add(tr)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ys.copy(n.boundingSphere),Ys.applyMatrix4(r),ei.copy(t.ray).recast(t.near),!(Ys.containsPoint(ei.origin)===!1&&(ei.intersectSphere(Ys,Rl)===null||ei.origin.distanceToSquared(Rl)>(t.far-t.near)**2))&&(wl.copy(r).invert(),ei.copy(t.ray).applyMatrix4(wl),!(n.boundingBox!==null&&ei.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ei)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,p=r.attributes.normal,u=r.groups,g=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,b=u.length;_<b;_++){let m=u[_],f=a[m.materialIndex],S=Math.max(m.start,g.start),R=Math.min(o.count,Math.min(m.start+m.count,g.start+g.count));for(let T=S,E=R;T<E;T+=3){let y=o.getX(T),d=o.getX(T+1),M=o.getX(T+2);s=nr(this,f,t,n,c,h,p,y,d,M),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let _=Math.max(0,g.start),b=Math.min(o.count,g.start+g.count);for(let m=_,f=b;m<f;m+=3){let S=o.getX(m),R=o.getX(m+1),T=o.getX(m+2);s=nr(this,a,t,n,c,h,p,S,R,T),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,b=u.length;_<b;_++){let m=u[_],f=a[m.materialIndex],S=Math.max(m.start,g.start),R=Math.min(l.count,Math.min(m.start+m.count,g.start+g.count));for(let T=S,E=R;T<E;T+=3){let y=T,d=T+1,M=T+2;s=nr(this,f,t,n,c,h,p,y,d,M),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let _=Math.max(0,g.start),b=Math.min(l.count,g.start+g.count);for(let m=_,f=b;m<f;m+=3){let S=m,R=m+1,T=m+2;s=nr(this,a,t,n,c,h,p,S,R,T),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Wh(i,t,e,n,s,r,a,o){let l;if(t.side===Me?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===qn,o),l===null)return null;er.copy(o),er.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(er);return c<e.near||c>e.far?null:{distance:c,point:er.clone(),object:i}}function nr(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Zs),i.getVertexAttribute("position",l,Ks),i.getVertexAttribute("position",c,Js);let h=Wh(i,t,e,n,Zs,Ks,Js,Ll);if(h){let p=new z;es.getBarycoord(Ll,Zs,Ks,Js,p),s&&(i.getVertexAttribute("uv",o,$s),i.getVertexAttribute("uv",l,Qs),i.getVertexAttribute("uv",c,js),h.uv=new Nt().addScaledVector($s,p.x).addScaledVector(Qs,p.y).addScaledVector(js,p.z)),r&&(i.getVertexAttribute("uv1",o,$s),i.getVertexAttribute("uv1",l,Qs),i.getVertexAttribute("uv1",c,js),h.uv1=new Nt().addScaledVector($s,p.x).addScaledVector(Qs,p.y).addScaledVector(js,p.z)),a&&(i.getVertexAttribute("normal",o,Cl),i.getVertexAttribute("normal",l,Il),i.getVertexAttribute("normal",c,Pl),h.normal=new z().addScaledVector(Cl,p.x).addScaledVector(Il,p.y).addScaledVector(Pl,p.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new z,materialIndex:0};es.getNormal(Zs,Ks,Js,u.normal),h.face=u,h.barycoord=p}return h}var rs=class extends Ee{constructor(t=null,e=1,n=1,s,r,a,o,l,c=oe,h=oe,p,u){super(null,a,o,l,c,h,s,r,p,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var as=class extends sn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Si=new Jt,Dl=new Jt,ir=[],Nl=new _n,Xh=new Jt,Ki=new ue,Ji=new zn,os=class extends ue{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new as(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Xh)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new _n),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Si),Nl.copy(t.boundingBox).applyMatrix4(Si),this.boundingBox.union(Nl)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new zn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Si),Ji.copy(t.boundingSphere).applyMatrix4(Si),this.boundingSphere.union(Ji)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Ki.geometry=this.geometry,Ki.material=this.material,Ki.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ji.copy(this.boundingSphere),Ji.applyMatrix4(n),t.ray.intersectsSphere(Ji)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Si),Dl.multiplyMatrices(n,Si),Ki.matrixWorld=Dl,Ki.raycast(t,ir);for(let a=0,o=ir.length;a<o;a++){let l=ir[a];l.instanceId=r,l.object=this,e.push(l)}ir.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new as(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new rs(new Float32Array(s*this.count),s,this.count,Yr,ze));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ni=new zn,qh=new Nt(.5,.5),sr=new z,Gn=class{constructor(t=new nn,e=new nn,n=new nn,s=new nn,r=new nn,a=new nn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Xe,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],p=r[5],u=r[6],g=r[7],_=r[8],b=r[9],m=r[10],f=r[11],S=r[12],R=r[13],T=r[14],E=r[15];if(s[0].setComponents(c-a,g-h,f-_,E-S).normalize(),s[1].setComponents(c+a,g+h,f+_,E+S).normalize(),s[2].setComponents(c+o,g+p,f+b,E+R).normalize(),s[3].setComponents(c-o,g-p,f-b,E-R).normalize(),n)s[4].setComponents(l,u,m,T).normalize(),s[5].setComponents(c-l,g-u,f-m,E-T).normalize();else if(s[4].setComponents(c-l,g-u,f-m,E-T).normalize(),e===Xe)s[5].setComponents(c+l,g+u,f+m,E+T).normalize();else if(e===Ci)s[5].setComponents(l,u,m,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ni.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ni.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ni)}intersectsSprite(t){ni.center.set(0,0,0);let e=qh.distanceTo(t.center);return ni.radius=.7071067811865476+e,ni.applyMatrix4(t.matrixWorld),this.intersectsSphere(ni)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(sr.x=s.normal.x>0?t.max.x:t.min.x,sr.y=s.normal.y>0?t.max.y:t.min.y,sr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(sr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ul=new Jt,Er=class i{constructor(){this.coordinateSystem=Xe,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Ul.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Gn),n[s].setFromProjectionMatrix(Ul,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Gn),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var ls=class extends Ee{constructor(t=[],e=Ln,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},cs=class extends Ee{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Cn=class extends Ee{constructor(t,e,n=rn,s,r,a,o=oe,l=oe,c,h=pn,p=1){if(h!==pn&&h!==vn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:p};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Li(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},hs=class extends Cn{constructor(t,e=rn,n=Ln,s,r,a=oe,o=oe,l,c=pn){let h={width:t,height:t,depth:1},p=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},us=class extends Ee{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},In=class i extends qe{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],p=[],u=0,g=0;_("z","y","x",-1,-1,n,e,t,a,r,0),_("z","y","x",1,-1,n,e,-t,a,r,1),_("x","z","y",1,1,t,n,e,s,a,2),_("x","z","y",1,-1,t,n,-e,s,a,3),_("x","y","z",1,-1,t,e,n,s,r,4),_("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new he(c,3)),this.setAttribute("normal",new he(h,3)),this.setAttribute("uv",new he(p,2));function _(b,m,f,S,R,T,E,y,d,M,N){let I=T/d,U=E/M,W=T/2,D=E/2,k=y/2,X=d+1,Q=M+1,G=0,j=0,q=new z;for(let C=0;C<Q;C++){let Z=C*U-D;for(let tt=0;tt<X;tt++){let pt=tt*I-W;q[b]=pt*S,q[m]=Z*R,q[f]=k,c.push(q.x,q.y,q.z),q[b]=0,q[m]=0,q[f]=y>0?1:-1,h.push(q.x,q.y,q.z),p.push(tt/d),p.push(1-C/M),G+=1}}for(let C=0;C<M;C++)for(let Z=0;Z<d;Z++){let tt=u+Z+X*C,pt=u+Z+X*(C+1),V=u+(Z+1)+X*(C+1),st=u+(Z+1)+X*C;l.push(tt,pt,st),l.push(pt,V,st),j+=6}o.addGroup(g,j,N),g+=j,u+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var si=class i extends qe{constructor(t=[new Nt(0,-.5),new Nt(.5,0),new Nt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Gt(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,p=new z,u=new Nt,g=new z,_=new z,b=new z,m=0,f=0;for(let S=0;S<=t.length-1;S++)switch(S){case 0:m=t[S+1].x-t[S].x,f=t[S+1].y-t[S].y,g.x=f*1,g.y=-m,g.z=f*0,b.copy(g),g.normalize(),l.push(g.x,g.y,g.z);break;case t.length-1:b.normalize(),l.push(b.x,b.y,b.z);break;default:m=t[S+1].x-t[S].x,f=t[S+1].y-t[S].y,g.x=f*1,g.y=-m,g.z=f*0,_.copy(g),g.x+=b.x,g.y+=b.y,g.z+=b.z,g.normalize(),l.push(g.x,g.y,g.z),b.copy(_)}for(let S=0;S<=e;S++){let R=n+S*h*s,T=Math.sin(R),E=Math.cos(R);for(let y=0;y<=t.length-1;y++){p.x=t[y].x*T,p.y=t[y].y,p.z=t[y].x*E,a.push(p.x,p.y,p.z),u.x=S/e,u.y=y/(t.length-1),o.push(u.x,u.y);let d=l[3*y+0]*T,M=l[3*y+1],N=l[3*y+0]*E;c.push(d,M,N)}}for(let S=0;S<e;S++)for(let R=0;R<t.length-1;R++){let T=R+S*t.length,E=T,y=T+t.length,d=T+t.length+1,M=T+1;r.push(E,y,M),r.push(d,M,y)}this.setIndex(r),this.setAttribute("position",new he(a,3)),this.setAttribute("uv",new he(o,2)),this.setAttribute("normal",new he(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var ri=class i extends qe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,p=t/o,u=e/l,g=[],_=[],b=[],m=[];for(let f=0;f<h;f++){let S=f*u-a;for(let R=0;R<c;R++){let T=R*p-r;_.push(T,-S,0),b.push(0,0,1),m.push(R/o),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let S=0;S<o;S++){let R=S+c*f,T=S+c*(f+1),E=S+1+c*(f+1),y=S+1+c*f;g.push(R,T,y),g.push(T,E,y)}this.setIndex(g),this.setAttribute("position",new he(_,3)),this.setAttribute("normal",new he(b,3)),this.setAttribute("uv",new he(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var ds=class i extends qe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],p=new z,u=new z,g=[],_=[],b=[],m=[];for(let f=0;f<=n;f++){let S=[],R=f/n,T=a+R*o,E=t*Math.cos(T),y=Math.sqrt(t*t-E*E),d=0;f===0&&a===0?d=.5/e:f===n&&l===Math.PI&&(d=-.5/e);for(let M=0;M<=e;M++){let N=M/e,I=s+N*r;p.x=-y*Math.cos(I),p.y=E,p.z=y*Math.sin(I),_.push(p.x,p.y,p.z),u.copy(p).normalize(),b.push(u.x,u.y,u.z),m.push(N+d,1-R),S.push(c++)}h.push(S)}for(let f=0;f<n;f++)for(let S=0;S<e;S++){let R=h[f][S+1],T=h[f][S],E=h[f+1][S],y=h[f+1][S+1];(f!==0||a>0)&&g.push(R,T,y),(f!==n-1||l<Math.PI)&&g.push(T,E,y)}this.setIndex(g),this.setAttribute("position",new he(_,3)),this.setAttribute("normal",new he(b,3)),this.setAttribute("uv",new he(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function hi(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Fl(s))s.isRenderTargetTexture?(Dt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Fl(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function we(i){let t={};for(let e=0;e<i.length;e++){let n=hi(i[e]);for(let s in n)t[s]=n[s]}return t}function Fl(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Yh(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Ho(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Xt.workingColorSpace}var Ic={clone:hi,merge:we},Zh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Kh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ye=class extends kn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Zh,this.fragmentShader=Kh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=hi(t.uniforms),this.uniformsGroups=Yh(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Ot().setHex(s.value);break;case"v2":this.uniforms[n].value=new Nt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new z().fromArray(s.value);break;case"v4":this.uniforms[n].value=new te().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ut().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Jt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},wr=class extends Ye{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Pn=class extends kn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ot(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wa,this.normalScale=new Nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Rr=class extends kn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=gc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Cr=class extends kn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function bi(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function rr(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Hn=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ir=class extends Hn{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:co,endingEnd:co}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case ho:r=t,o=2*e-n;break;case uo:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ho:a=t,l=2*n-e;break;case uo:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,p=this._offsetNext,u=this._weightPrev,g=this._weightNext,_=(n-e)/(s-e),b=_*_,m=b*_,f=-u*m+2*u*b-u*_,S=(1+u)*m+(-1.5-2*u)*b+(-.5+u)*_+1,R=(-1-g)*m+(1.5+g)*b+.5*_,T=g*m-g*b;for(let E=0;E!==o;++E)r[E]=f*a[h+E]+S*a[c+E]+R*a[l+E]+T*a[p+E];return r}},Pr=class extends Hn{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),p=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*p+a[l+u]*h;return r}},Lr=class extends Hn{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Dr=class extends Hn{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,p=this.outTangents;if(!h||!p){let _=(n-e)/(s-e),b=1-_;for(let m=0;m!==o;++m)r[m]=a[c+m]*b+a[l+m]*_;return r}let u=o*2,g=t-1;for(let _=0;_!==o;++_){let b=a[c+_],m=a[l+_],f=g*u+_*2,S=p[f],R=p[f+1],T=t*u+_*2,E=h[T],y=h[T+1],d=$h(n,e,S,E,s);r[_]=Pc(d,b,R,y,m)}return r}};function Pc(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Jh(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function $h(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Pc(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Jh(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Be=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=bi(e,this.TimeBufferType),this.values=bi(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:bi(t.times,Array),values:bi(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),rr(t.settings)&&(n.settings={inTangents:bi(t.settings.inTangents,Array),outTangents:bi(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Lr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Pr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ir(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Dr(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case $i:e=this.InterpolantFactoryMethodDiscrete;break;case Mr:e=this.InterpolantFactoryMethodLinear;break;case cr:e=this.InterpolantFactoryMethodSmooth;break;case lo:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Dt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return $i;case this.InterpolantFactoryMethodLinear:return Mr;case this.InterpolantFactoryMethodSmooth:return cr;case this.InterpolantFactoryMethodBezier:return lo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;rr(this.settings)&&(Ol(this.settings.inTangents,t),Ol(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;rr(this.settings)&&(Bl(this.settings.inTangents,t),Bl(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ct("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ct("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ct("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Ct("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&bh(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ct("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===cr,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let p=o*n,u=p-n,g=p+n;for(let _=0;_!==n;++_){let b=e[p+_];if(b!==e[u+_]||b!==e[g+_]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let p=o*n,u=a*n;for(let g=0;g!==n;++g)e[u+g]=e[p+g]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,rr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Ol(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Bl(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Be.prototype.ValueTypeName="";Be.prototype.TimeBufferType=Float32Array;Be.prototype.ValueBufferType=Float32Array;Be.prototype.DefaultInterpolation=Mr;var Wn=class extends Be{constructor(t,e,n){super(t,e,n)}};Wn.prototype.ValueTypeName="bool";Wn.prototype.ValueBufferType=Array;Wn.prototype.DefaultInterpolation=$i;Wn.prototype.InterpolantFactoryMethodLinear=void 0;Wn.prototype.InterpolantFactoryMethodSmooth=void 0;var Nr=class extends Be{constructor(t,e,n,s){super(t,e,n,s)}};Nr.prototype.ValueTypeName="color";var Ur=class extends Be{constructor(t,e,n,s){super(t,e,n,s)}};Ur.prototype.ValueTypeName="number";var Fr=class extends Hn{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)gn.slerpFlat(r,0,a,c-o,a,c,l);return r}},fs=class extends Be{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Fr(this.times,this.values,this.getValueSize(),t)}};fs.prototype.ValueTypeName="quaternion";fs.prototype.InterpolantFactoryMethodSmooth=void 0;var Xn=class extends Be{constructor(t,e,n){super(t,e,n)}};Xn.prototype.ValueTypeName="string";Xn.prototype.ValueBufferType=Array;Xn.prototype.DefaultInterpolation=$i;Xn.prototype.InterpolantFactoryMethodLinear=void 0;Xn.prototype.InterpolantFactoryMethodSmooth=void 0;var Or=class extends Be{constructor(t,e,n,s){super(t,e,n,s)}};Or.prototype.ValueTypeName="vector";var ur={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(zl(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!zl(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function zl(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Br=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,p){return c.push(h,p),this},this.removeHandler=function(h){let p=c.indexOf(h);return p!==-1&&c.splice(p,2),this},this.getHandler=function(h){for(let p=0,u=c.length;p<u;p+=2){let g=c[p],_=c[p+1];if(g.global&&(g.lastIndex=0),g.test(h))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Lc=new Br,Ui=class{constructor(t){this.manager=t!==void 0?t:Lc,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ui.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ai=new WeakMap,zr=class extends Ui{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=ur.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let p=Ai.get(a);p===void 0&&(p=[],Ai.set(a,p)),p.push({onLoad:e,onError:s})}return a}let o=Ii("img");function l(){h(),e&&e(this);let p=Ai.get(this)||[];for(let u=0;u<p.length;u++){let g=p[u];g.onLoad&&g.onLoad(this)}Ai.delete(this),r.manager.itemEnd(t)}function c(p){h(),s&&s(p),ur.remove(`image:${t}`);let u=Ai.get(this)||[];for(let g=0;g<u.length;g++){let _=u[g];_.onError&&_.onError(p)}Ai.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),ur.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var ps=class extends Ui{constructor(t){super(t)}load(t,e,n,s){let r=new Ee,a=new zr(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},kr=class extends Le{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ot(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var oo=new Jt,kl=new z,Vl=new z,Vr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Nt(512,512),this.mapType=De,this.map=null,this.mapPass=null,this.matrix=new Jt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Gn,this._frameExtents=new Nt(1,1),this._viewportCount=1,this._viewports=[new te(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;kl.setFromMatrixPosition(t.matrixWorld),e.position.copy(kl),Vl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Vl),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){oo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(oo,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Ci||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(oo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ar=new z,or=new gn,hn=new z,ms=class extends Le{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Jt,this.projectionMatrix=new Jt,this.projectionMatrixInverse=new Jt,this.coordinateSystem=Xe,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ar,or,hn),hn.x===1&&hn.y===1&&hn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ar,or,hn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(ar,or,hn),hn.x===1&&hn.y===1&&hn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ar,or,hn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Bn=new z,Gl=new Nt,Hl=new Nt,Ie=class extends ms{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Sr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ba*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Sr*2*Math.atan(Math.tan(Ba*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Bn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Bn.x,Bn.y).multiplyScalar(-t/Bn.z),Bn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Bn.x,Bn.y).multiplyScalar(-t/Bn.z)}getViewSize(t,e){return this.getViewBounds(t,Gl,Hl),e.subVectors(Hl,Gl)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ba*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var gs=class extends ms{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},fo=class extends Vr{constructor(){super(new gs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},_s=class extends kr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Le.DEFAULT_UP),this.updateMatrix(),this.target=new Le,this.shadow=new fo}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Ti=-90,Ei=1,Fi=class extends Le{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ie(Ti,Ei,t,e);s.layers=this.layers,this.add(s);let r=new Ie(Ti,Ei,t,e);r.layers=this.layers,this.add(r);let a=new Ie(Ti,Ei,t,e);a.layers=this.layers,this.add(a);let o=new Ie(Ti,Ei,t,e);o.layers=this.layers,this.add(o);let l=new Ie(Ti,Ei,t,e);l.layers=this.layers,this.add(l);let c=new Ie(Ti,Ei,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Xe)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ci)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,p=t.getRenderTarget(),u=t.getActiveCubeFace(),g=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let b=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=b,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(p,u,g),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},Gr=class extends Ie{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Wo="\\[\\]\\.:\\/",Qh=new RegExp("["+Wo+"]","g"),Xo="[^"+Wo+"]",jh="[^"+Wo.replace("\\.","")+"]",tu=/((?:WC+[\/:])*)/.source.replace("WC",Xo),eu=/(WCOD+)?/.source.replace("WCOD",jh),nu=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Xo),iu=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Xo),su=new RegExp("^"+tu+eu+nu+iu+"$"),ru=["material","materials","bones","map"],lr=["__proto__","constructor","prototype"],po=class{constructor(t,e,n){let s=n||ne.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ne=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Qh,"")}static parseTrackName(t){let e=su.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);ru.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Dt("PropertyBinding: No target node found for track: "+this.path+".");return}if(lr.includes(n)||lr.includes(e.objectIndex)||lr.includes(s)||lr.includes(r)){Ct("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Ct("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ct("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ct("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ct("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ct("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Ct("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Ct("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Ct("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ct("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ct("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Ct("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ne.Composite=po;ne.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ne.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ne.prototype.GetterByBindingType=[ne.prototype._getValue_direct,ne.prototype._getValue_array,ne.prototype._getValue_arrayElement,ne.prototype._getValue_toArray];ne.prototype.SetterByBindingTypeAndVersioning=[[ne.prototype._setValue_direct,ne.prototype._setValue_direct_setNeedsUpdate,ne.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ne.prototype._setValue_array,ne.prototype._setValue_array_setNeedsUpdate,ne.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ne.prototype._setValue_arrayElement,ne.prototype._setValue_arrayElement_setNeedsUpdate,ne.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ne.prototype._setValue_fromArray,ne.prototype._setValue_fromArray_setNeedsUpdate,ne.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ng=new Float32Array(1);var Wl=new Jt,xs=class{constructor(t,e,n=0,s=1/0){this.ray=new ss(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Di,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Ct("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Wl.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Wl),this}intersectObject(t,e=!0,n=[]){return mo(t,this,n,e),n.sort(Xl),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)mo(t[s],this,n,e);return n.sort(Xl),n}};function Xl(i,t){return i.distance-t.distance}function mo(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)mo(r[a],t,e,!0)}}var go=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function qo(i,t,e,n){let s=au(n);switch(e){case Uo:return i*t;case Yr:return i*t/s.components*s.byteLength;case Zr:return i*t/s.components*s.byteLength;case Zn:return i*t*2/s.components*s.byteLength;case Kr:return i*t*2/s.components*s.byteLength;case Fo:return i*t*3/s.components*s.byteLength;case on:return i*t*4/s.components*s.byteLength;case Jr:return i*t*4/s.components*s.byteLength;case As:case Ts:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Es:case ws:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Qr:case ta:return Math.max(i,16)*Math.max(t,8)/4;case $r:case jr:return Math.max(i,8)*Math.max(t,8)/2;case ea:case na:case sa:case ra:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ia:case Rs:case aa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case oa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case la:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ca:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ha:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ua:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case da:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case fa:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case pa:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ma:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ga:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case _a:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case xa:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case va:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ya:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ma:case Sa:case ba:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Aa:case Ta:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Cs:case Ea:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function au(i){switch(i){case De:case Po:return{byteLength:1,components:1};case zi:case Lo:case an:return{byteLength:2,components:1};case Xr:case qr:return{byteLength:2,components:4};case rn:case Wr:case ze:return{byteLength:4,components:1};case Do:case No:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Dt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function th(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function lu(i){let t=new WeakMap;function e(l,c){let h=l.array,p=l.usage,u=h.byteLength,g=i.createBuffer();i.bindBuffer(c,g),i.bufferData(c,h,p),l.onUploadCallback();let _;if(h instanceof Float32Array)_=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)_=i.HALF_FLOAT;else if(h instanceof Uint16Array)_=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)_=i.SHORT;else if(h instanceof Uint32Array)_=i.UNSIGNED_INT;else if(h instanceof Int32Array)_=i.INT;else if(h instanceof Int8Array)_=i.BYTE;else if(h instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:g,type:_,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let p=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,p);else{u.sort(s);let g=0;for(let _=1;_<u.length;_++){let b=u[g],m=u[_];m.start<=b.start+b.count+1?b.count=Math.max(b.count,m.start+m.count-b.start):(++g,u[g]=m)}u.length=g+1;for(let _=0,b=u.length;_<b;_++){let m=u[_];i.bufferSubData(h,m.start*p.BYTES_PER_ELEMENT,p,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let p=t.get(l);(!p||p.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var cu=`#ifdef USE_ALPHAHASH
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
#endif`,Eu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,wu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ru=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Cu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Iu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Pu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Ku=`#ifdef USE_GRADIENTMAP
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
}`,Ju=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$u=`LambertMaterial material;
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
#endif`,Ed=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,wd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Id=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Pd=`#ifdef USE_NORMALMAP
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
#endif`,Kd=`#ifdef USE_SKINNING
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
#endif`,Jd=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$d=`#ifdef USE_SKINNING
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
}`,Ef=`#define LAMBERT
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
}`,wf=`#define MATCAP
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
}`,If=`#define NORMAL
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
}`,Pf=`#define PHONG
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
}`,kt={alphahash_fragment:cu,alphahash_pars_fragment:hu,alphamap_fragment:uu,alphamap_pars_fragment:du,alphatest_fragment:fu,alphatest_pars_fragment:pu,aomap_fragment:mu,aomap_pars_fragment:gu,batching_pars_vertex:_u,batching_vertex:xu,begin_vertex:vu,beginnormal_vertex:yu,bsdfs:Mu,iridescence_fragment:Su,bumpmap_pars_fragment:bu,clipping_planes_fragment:Au,clipping_planes_pars_fragment:Tu,clipping_planes_pars_vertex:Eu,clipping_planes_vertex:wu,color_fragment:Ru,color_pars_fragment:Cu,color_pars_vertex:Iu,color_vertex:Pu,common:Lu,defaultnormal_vertex:Du,displacementmap_pars_vertex:Nu,displacementmap_vertex:Uu,emissivemap_fragment:Fu,emissivemap_pars_fragment:Ou,colorspace_fragment:Bu,colorspace_pars_fragment:zu,envmap_fragment:ku,envmap_common_pars_fragment:Vu,envmap_pars_fragment:Gu,envmap_pars_vertex:Hu,envmap_physical_pars_fragment:td,envmap_vertex:Wu,fog_vertex:Xu,fog_pars_vertex:qu,fog_fragment:Yu,fog_pars_fragment:Zu,gradientmap_pars_fragment:Ku,lightmap_pars_fragment:Ju,lights_lambert_fragment:$u,lights_lambert_pars_fragment:Qu,lights_pars_begin:ju,lights_toon_fragment:ed,lights_toon_pars_fragment:nd,lights_phong_fragment:id,lights_phong_pars_fragment:sd,lights_physical_fragment:rd,lights_physical_pars_fragment:ad,lights_fragment_begin:od,lights_fragment_maps:ld,lights_fragment_end:cd,lightprobes_pars_fragment:hd,logdepthbuf_fragment:ud,logdepthbuf_pars_fragment:dd,logdepthbuf_pars_vertex:fd,logdepthbuf_vertex:pd,map_fragment:md,map_pars_fragment:gd,map_particle_fragment:_d,map_particle_pars_fragment:xd,metalnessmap_fragment:vd,metalnessmap_pars_fragment:yd,morphinstance_vertex:Md,morphcolor_vertex:Sd,morphnormal_vertex:bd,morphtarget_pars_vertex:Ad,morphtarget_vertex:Td,normal_fragment_begin:Ed,normal_fragment_maps:wd,normal_pars_fragment:Rd,normal_pars_vertex:Cd,normal_vertex:Id,normalmap_pars_fragment:Pd,clearcoat_normal_fragment_begin:Ld,clearcoat_normal_fragment_maps:Dd,clearcoat_pars_fragment:Nd,iridescence_pars_fragment:Ud,opaque_fragment:Fd,packing:Od,premultiplied_alpha_fragment:Bd,project_vertex:zd,dithering_fragment:kd,dithering_pars_fragment:Vd,roughnessmap_fragment:Gd,roughnessmap_pars_fragment:Hd,shadowmap_pars_fragment:Wd,shadowmap_pars_vertex:Xd,shadowmap_vertex:qd,shadowmask_pars_fragment:Yd,skinbase_vertex:Zd,skinning_pars_vertex:Kd,skinning_vertex:Jd,skinnormal_vertex:$d,specularmap_fragment:Qd,specularmap_pars_fragment:jd,tonemapping_fragment:tf,tonemapping_pars_fragment:ef,transmission_fragment:nf,transmission_pars_fragment:sf,uv_pars_fragment:rf,uv_pars_vertex:af,uv_vertex:of,worldpos_vertex:lf,background_vert:cf,background_frag:hf,backgroundCube_vert:uf,backgroundCube_frag:df,cube_vert:ff,cube_frag:pf,depth_vert:mf,depth_frag:gf,distance_vert:_f,distance_frag:xf,equirect_vert:vf,equirect_frag:yf,linedashed_vert:Mf,linedashed_frag:Sf,meshbasic_vert:bf,meshbasic_frag:Af,meshlambert_vert:Tf,meshlambert_frag:Ef,meshmatcap_vert:wf,meshmatcap_frag:Rf,meshnormal_vert:Cf,meshnormal_frag:If,meshphong_vert:Pf,meshphong_frag:Lf,meshphysical_vert:Df,meshphysical_frag:Nf,meshtoon_vert:Uf,meshtoon_frag:Ff,points_vert:Of,points_frag:Bf,shadow_vert:zf,shadow_frag:kf,sprite_vert:Vf,sprite_frag:Gf},Ds=class extends Oe{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ls(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new In(5,5,5),r=new Ye({name:"CubemapFromEquirect",uniforms:hi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Me,blending:ai});r.uniforms.tEquirect.value=e;let a=new ue(s,r),o=e.minFilter;return e.minFilter===li&&(e.minFilter=Pe),new Fi(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Pa=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Fi(1,10,null),this._boxMesh=new ue(new In(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Ln||t.mapping===Yn?(this._cubemapMaterial===null&&(this._cubemapMaterial=Nc(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Dc(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Nc(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Dc(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function La(i,t,e){return new Ds(i,{minFilter:li,generateMipmaps:t,type:an,colorSpace:Qi,depthBuffer:e})}function Gi(i,t,e){return new Ye({name:i,uniforms:t,vertexShader:kt.cube_vert,fragmentShader:e,side:Me,blending:ai,depthTest:!1,depthWrite:!1})}function Dc(i){return Gi(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}var Hf=256,Uc=256,Wf=512,Ko=class{constructor(t){this._cubeMapGenerator=new Pa(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Ra(6/r),16),Hf),o=Math.min(2*a,Uc),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=La(a,!1,!1),n.texture.minFilter=Pe);let p=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Xf());let u=this._blurMaterial.uniforms;return u.envMap.value=p.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(p.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Ln||t.mapping===Yn?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Ra(s),Uc),Wf);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=La(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Xf(){return Gi("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var vt={common:{diffuse:{value:new Ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ut},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ut}},envmap:{envMap:{value:null},envMapRotation:{value:new Ut},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ut}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ut}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ut},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ut},normalScale:{value:new Nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ut},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ut}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ut}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ut}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ot(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0},uvTransform:{value:new Ut}},sprite:{diffuse:{value:new Ot(16777215)},opacity:{value:1},center:{value:new Nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ut},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0}}},Mn={basic:{uniforms:we([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.fog]),vertexShader:kt.meshbasic_vert,fragmentShader:kt.meshbasic_frag},lambert:{uniforms:we([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new Ot(0)},envMapIntensity:{value:1}}]),vertexShader:kt.meshlambert_vert,fragmentShader:kt.meshlambert_frag},phong:{uniforms:we([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new Ot(0)},specular:{value:new Ot(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:kt.meshphong_vert,fragmentShader:kt.meshphong_frag},standard:{uniforms:we([vt.common,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.roughnessmap,vt.metalnessmap,vt.fog,vt.lights,{emissive:{value:new Ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:kt.meshphysical_vert,fragmentShader:kt.meshphysical_frag},toon:{uniforms:we([vt.common,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.gradientmap,vt.fog,vt.lights,{emissive:{value:new Ot(0)}}]),vertexShader:kt.meshtoon_vert,fragmentShader:kt.meshtoon_frag},matcap:{uniforms:we([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,{matcap:{value:null}}]),vertexShader:kt.meshmatcap_vert,fragmentShader:kt.meshmatcap_frag},points:{uniforms:we([vt.points,vt.fog]),vertexShader:kt.points_vert,fragmentShader:kt.points_frag},dashed:{uniforms:we([vt.common,vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:kt.linedashed_vert,fragmentShader:kt.linedashed_frag},depth:{uniforms:we([vt.common,vt.displacementmap]),vertexShader:kt.depth_vert,fragmentShader:kt.depth_frag},normal:{uniforms:we([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,{opacity:{value:1}}]),vertexShader:kt.meshnormal_vert,fragmentShader:kt.meshnormal_frag},sprite:{uniforms:we([vt.sprite,vt.fog]),vertexShader:kt.sprite_vert,fragmentShader:kt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ut},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:kt.background_vert,fragmentShader:kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ut}},vertexShader:kt.backgroundCube_vert,fragmentShader:kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:kt.cube_vert,fragmentShader:kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:kt.equirect_vert,fragmentShader:kt.equirect_frag},distance:{uniforms:we([vt.common,vt.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:kt.distance_vert,fragmentShader:kt.distance_frag},shadow:{uniforms:we([vt.lights,vt.fog,{color:{value:new Ot(0)},opacity:{value:1}}]),vertexShader:kt.shadow_vert,fragmentShader:kt.shadow_frag}};Mn.physical={uniforms:we([Mn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ut},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ut},clearcoatNormalScale:{value:new Nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ut},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ut},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ut},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ut},sheen:{value:0},sheenColor:{value:new Ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ut},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ut},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ut},transmissionSamplerSize:{value:new Nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ut},attenuationDistance:{value:0},attenuationColor:{value:new Ot(0)},specularColor:{value:new Ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ut},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ut},anisotropyVector:{value:new Nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ut}}]),vertexShader:kt.meshphysical_vert,fragmentShader:kt.meshphysical_frag};var Ca={r:0,b:0,g:0},qf=new Jt,eh=new Ut;eh.set(-1,0,0,0,1,0,0,0,1);function Yf(i,t,e,n,s,r){let a=new Ot(0),o=s===!0?0:1,l,c,h=null,p=0,u=null,g=new WeakMap,_=null;function b(E){let y=E.isScene===!0?E.background:null;if(y&&y.isTexture){let d=y.mapping;(d===Ln||d===Yn||d===Ss||d===bs)&&E.backgroundBlurriness>0&&y.isPMREMTexture===!1?y=m(E):y=t.get(y)}return y}function m(E){let y=E.background,d=g.get(E);d===void 0&&(d={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){d.texture.removeEventListener("dispose",d.onTextureDispose),d.texture=null,d.renderTarget.dispose(),d.renderTarget=null}},g.set(E,d));let M=E.backgroundBlurriness;if(d.texture!==y||d.version!==y.pmremVersion||d.blurriness!==M){let N=y.image;if(!(N&&(y.isCubeTexture===!0?N.length===6&&N.includes(void 0)===!1:N.height>0)))return null;_===null&&(_=new Ko(i)),d.renderTarget=_.fromTexture(y,M,d.renderTarget),d.texture!==y&&(d.texture!==null&&d.texture.removeEventListener("dispose",d.onTextureDispose),y.addEventListener("dispose",d.onTextureDispose),d.texture=y),d.version=y.pmremVersion,d.blurriness=M}return d.renderTarget.texture}function f(E){let y=!1,d=b(E);d===null?R(a,o):d&&d.isColor&&(R(d,1),y=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?e.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function S(E,y){let d=b(y);d&&d.isCubeTexture?(c===void 0&&(c=new ue(new In(1,1,1),new Ye({name:"BackgroundCubeMaterial",uniforms:hi(Mn.backgroundCube.uniforms),vertexShader:Mn.backgroundCube.vertexShader,fragmentShader:Mn.backgroundCube.fragmentShader,side:Me,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,N,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=d,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(qf.makeRotationFromEuler(y.backgroundRotation)).transpose(),d.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(eh),c.material.toneMapped=Xt.getTransfer(d.colorSpace)!==Kt,(h!==d||p!==d.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=d,p=d.version,u=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):d&&d.isTexture&&(l===void 0&&(l=new ue(new ri(2,2),new Ye({name:"BackgroundMaterial",uniforms:hi(Mn.background.uniforms),vertexShader:Mn.background.vertexShader,fragmentShader:Mn.background.fragmentShader,side:qn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=d,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=Xt.getTransfer(d.colorSpace)!==Kt,d.matrixAutoUpdate===!0&&d.updateMatrix(),l.material.uniforms.uvTransform.value.copy(d.matrix),(h!==d||p!==d.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=d,p=d.version,u=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function R(E,y){E.getRGB(Ca,Ho(i)),e.buffers.color.setClear(Ca.r,Ca.g,Ca.b,y,r)}function T(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),g=new WeakMap,_!==null&&(_.dispose(),_=null)}return{getClearColor:function(){return a},setClearColor:function(E,y=1){a.set(E),o=y,R(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,R(a,o)},render:f,addToRenderList:S,dispose:T}}function Zf(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(U,W,D,k,X){let Q=!1,G=p(U,k,D,W);r!==G&&(r=G,c(r.object)),Q=g(U,k,D,X),Q&&_(U,k,D,X),X!==null&&t.update(X,i.ELEMENT_ARRAY_BUFFER),(Q||a)&&(a=!1,T(U,W,D,k),X!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(X).buffer))}function l(){return i.createVertexArray()}function c(U){return i.bindVertexArray(U)}function h(U){return i.deleteVertexArray(U)}function p(U,W,D,k){let X=k.wireframe===!0,Q=n[W.id];Q===void 0&&(Q={},n[W.id]=Q);let G=U.isInstancedMesh===!0?U.id:0,j=Q[G];j===void 0&&(j={},Q[G]=j);let q=j[D.id];q===void 0&&(q={},j[D.id]=q);let C=q[X];return C===void 0&&(C=u(l()),q[X]=C),C}function u(U){let W=[],D=[],k=[];for(let X=0;X<e;X++)W[X]=0,D[X]=0,k[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:W,enabledAttributes:D,attributeDivisors:k,object:U,attributes:{},index:null}}function g(U,W,D,k){let X=r.attributes,Q=W.attributes,G=0,j=D.getAttributes();for(let q in j)if(j[q].location>=0){let Z=X[q],tt=Q[q];if(tt===void 0&&(q==="instanceMatrix"&&U.instanceMatrix&&(tt=U.instanceMatrix),q==="instanceColor"&&U.instanceColor&&(tt=U.instanceColor)),Z===void 0||Z.attribute!==tt||tt&&Z.data!==tt.data)return!0;G++}return r.attributesNum!==G||r.index!==k}function _(U,W,D,k){let X={},Q=W.attributes,G=0,j=D.getAttributes();for(let q in j)if(j[q].location>=0){let Z=Q[q];Z===void 0&&(q==="instanceMatrix"&&U.instanceMatrix&&(Z=U.instanceMatrix),q==="instanceColor"&&U.instanceColor&&(Z=U.instanceColor));let tt={};tt.attribute=Z,Z&&Z.data&&(tt.data=Z.data),X[q]=tt,G++}r.attributes=X,r.attributesNum=G,r.index=k}function b(){let U=r.newAttributes;for(let W=0,D=U.length;W<D;W++)U[W]=0}function m(U){f(U,0)}function f(U,W){let D=r.newAttributes,k=r.enabledAttributes,X=r.attributeDivisors;D[U]=1,k[U]===0&&(i.enableVertexAttribArray(U),k[U]=1),X[U]!==W&&(i.vertexAttribDivisor(U,W),X[U]=W)}function S(){let U=r.newAttributes,W=r.enabledAttributes;for(let D=0,k=W.length;D<k;D++)W[D]!==U[D]&&(i.disableVertexAttribArray(D),W[D]=0)}function R(U,W,D,k,X,Q,G){G===!0?i.vertexAttribIPointer(U,W,D,X,Q):i.vertexAttribPointer(U,W,D,k,X,Q)}function T(U,W,D,k){b();let X=k.attributes,Q=D.getAttributes(),G=W.defaultAttributeValues;for(let j in Q){let q=Q[j];if(q.location>=0){let C=X[j];if(C===void 0&&(j==="instanceMatrix"&&U.instanceMatrix&&(C=U.instanceMatrix),j==="instanceColor"&&U.instanceColor&&(C=U.instanceColor)),C!==void 0){let Z=C.normalized,tt=C.itemSize,pt=t.get(C);if(pt===void 0)continue;let V=pt.buffer,st=pt.type,ft=pt.bytesPerElement,gt=st===i.INT||st===i.UNSIGNED_INT||C.gpuType===Wr;if(C.isInterleavedBufferAttribute){let at=C.data,Et=at.isInterleavedBuffer===!0?at.stride:at.itemSize,ae=C.offset;if(at.isInstancedInterleavedBuffer||at.isInstancedBufferAttribute){for(let Rt=0;Rt<q.locationSize;Rt++)f(q.location+Rt,at.meshPerAttribute);U.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let Rt=0;Rt<q.locationSize;Rt++)m(q.location+Rt);i.bindBuffer(i.ARRAY_BUFFER,V);for(let Rt=0;Rt<q.locationSize;Rt++)R(q.location+Rt,tt/q.locationSize,st,Z,Et*ft,(ae+tt/q.locationSize*Rt)*ft,gt)}else{if(C.isInstancedBufferAttribute){for(let at=0;at<q.locationSize;at++)f(q.location+at,C.meshPerAttribute);U.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=C.meshPerAttribute*C.count)}else for(let at=0;at<q.locationSize;at++)m(q.location+at);i.bindBuffer(i.ARRAY_BUFFER,V);for(let at=0;at<q.locationSize;at++)R(q.location+at,tt/q.locationSize,st,Z,tt*ft,tt/q.locationSize*at*ft,gt)}}else if(G!==void 0){let Z=G[j];if(Z!==void 0)switch(Z.length){case 2:i.vertexAttrib2fv(q.location,Z);break;case 3:i.vertexAttrib3fv(q.location,Z);break;case 4:i.vertexAttrib4fv(q.location,Z);break;default:i.vertexAttrib1fv(q.location,Z)}}}}S()}function E(){N();for(let U in n){let W=n[U];for(let D in W){let k=W[D];for(let X in k){let Q=k[X];for(let G in Q)h(Q[G].object),delete Q[G];delete k[X]}}delete n[U]}}function y(U){if(n[U.id]===void 0)return;let W=n[U.id];for(let D in W){let k=W[D];for(let X in k){let Q=k[X];for(let G in Q)h(Q[G].object),delete Q[G];delete k[X]}}delete n[U.id]}function d(U){for(let W in n){let D=n[W];for(let k in D){let X=D[k];if(X[U.id]===void 0)continue;let Q=X[U.id];for(let G in Q)h(Q[G].object),delete Q[G];delete X[U.id]}}}function M(U){for(let W in n){let D=n[W],k=U.isInstancedMesh===!0?U.id:0,X=D[k];if(X!==void 0){for(let Q in X){let G=X[Q];for(let j in G)h(G[j].object),delete G[j];delete X[Q]}delete D[k],Object.keys(D).length===0&&delete n[W]}}}function N(){I(),a=!0,r!==s&&(r=s,c(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:N,resetDefaultState:I,dispose:E,releaseStatesOfGeometry:y,releaseStatesOfObject:M,releaseStatesOfProgram:d,initAttributes:b,enableAttribute:m,disableUnusedAttributes:S}}function Kf(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let g=0;g<h;g++)u+=c[g];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Jf(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let d=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(d){return!(d!==on&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(d){let M=d===an&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(d!==De&&d!==ze&&!M&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(d){if(d==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Dt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&p===!1;e.reversedDepthBuffer===!0&&p===!1&&Dt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&p===!0&&Dt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),R=i.getParameter(i.MAX_VARYING_VECTORS),T=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),y=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:p,maxTextures:g,maxVertexTextures:_,maxTextureSize:b,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:S,maxVaryings:R,maxFragmentUniforms:T,maxSamples:E,samples:y}}function $f(i){let t=this,e=null,n=0,s=!1,r=!1,a=new nn,o=new Ut,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,u){let g=p.length!==0||u||n!==0||s;return s=u,n=p.length,g},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,u){e=h(p,u,0)},this.setState=function(p,u,g){let _=p.clippingPlanes,b=p.clipIntersection,m=p.clipShadows,f=i.get(p);if(!s||_===null||_.length===0||r&&!m)r?h(null):c();else{let S=r?0:n,R=S*4,T=f.clippingState||null;l.value=T,T=h(_,u,R,g);for(let E=0;E!==R;++E)T[E]=e[E];f.clippingState=T,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(p,u,g,_){let b=p!==null?p.length:0,m=null;if(b!==0){if(m=l.value,_!==!0||m===null){let f=g+b*4,S=u.matrixWorldInverse;o.getNormalMatrix(S),(m===null||m.length<f)&&(m=new Float32Array(f));for(let R=0,T=g;R!==b;++R,T+=4)a.copy(p[R]).applyMatrix4(S,o),a.normal.toArray(m,T),m[T+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=b,t.numIntersection=0,m}}var Fc=256,Qf=3,jf=20,nh=256,ih=16,tp=3,ep=new z,np=new Ot,Vi=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Pa(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=ep}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let p=l.autoClear,u=l.autoClearColor,g=l.autoClearDepth,_=l.autoClearStencil,b=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,b===null&&(t.background=l.getClearColor(np));let m=new Fi(n,s,h);return m.position.copy(o),m.update(l,t),l.autoClear=p,l.autoClearColor=u,l.autoClearDepth=g,l.autoClearStencil=_,t.background=b,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Fc,Ra(t))}_fromTexture(t,e){t.mapping===Ln||t.mapping===Yn?this._setSize(t.image.length===0?Fc:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=La(t,!1,!1),n=Math.log2(t)-Qf;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=La(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=ip(),this._integrationMaterial=sp());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/ih);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-tp)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(nh*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=rp());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function ip(){return Gi("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`)}function ap(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,g=!1){return u==null?null:g?a(u):r(u)}function r(u){if(u&&u.isTexture){let g=u.mapping;if(g===Ss||g===bs)if(t.has(u)){let _=t.get(u).texture;return o(_,u.mapping)}else{let _=u.image;if(_&&_.height>0){let b=new Ds(_.height);return b.fromEquirectangularTexture(i,u),t.set(u,b),u.addEventListener("dispose",c),o(b.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let g=u.mapping,_=g===Ss||g===bs,b=g===Ln||g===Yn;if(_||b){let m=e.get(u),f=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==f)return n===null&&(n=new Vi(i)),m=_?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let S=u.image;return _&&S&&S.height>0||b&&S&&l(S)?(n===null&&(n=new Vi(i)),m=_?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,g){return g===Ss?u.mapping=Ln:g===bs&&(u.mapping=Yn),u}function l(u){let g=0,_=6;for(let b=0;b<_;b++)u[b]!==void 0&&g++;return g===_}function c(u){let g=u.target;g.removeEventListener("dispose",c);let _=t.get(g);_!==void 0&&(t.delete(g),_.dispose())}function h(u){let g=u.target;g.removeEventListener("dispose",h);let _=e.get(g);_!==void 0&&(e.delete(g),_.dispose())}function p(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:p}}function op(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&dn("WebGLRenderer: "+n+" extension not supported."),s}}}function lp(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(_=>delete s[_]);function o(_){l(_.target)}function l(_){_.index!==null&&t.remove(_.index);for(let m in _.attributes)t.remove(_.attributes[m]);_.removeEventListener("dispose",o),delete s[_.id],a.unregister(_);let b=r.get(_);b&&(t.remove(b),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,e.memory.geometries--}function c(_,b){return s[b.id]!==void 0||(b.addEventListener("dispose",o),s[b.id]=new WeakRef(b),a.register(b,b.id,b),e.memory.geometries++),b}function h(_){let b=_.attributes;for(let m in b)t.update(b[m],i.ARRAY_BUFFER)}function p(_){let b=_.index,m=_.attributes.position,f=0;if(m===void 0)return;let S=b!==null?b.count:m.count-1,R=m.count>=65535?is:ns,T=new R(Math.ceil(S/3)*6,1),E=T.array;if(b!==null){let d=b.array;f=b.version;for(let M=0,N=0;M<S;M+=3){let I=d[M+0],U=d[M+1],W=d[M+2];E[N++]=I,E[N++]=U,E[N++]=U,E[N++]=W,E[N++]=W,E[N++]=I}}else{f=m.version;for(let d=0,M=0;d<S;d+=3){let N=d+0,I=d+1,U=d+2;E[M++]=N,E[M++]=I,E[M++]=I,E[M++]=U,E[M++]=U,E[M++]=N}}T.version=f;let y=r.get(_);y&&t.remove(y),r.set(_,T)}function u(_){let b=r.get(_);if(b){let m=_.index;m!==null&&b.version<m.version&&p(_)}else p(_);return r.get(_)}function g(){for(let _ in s){let b=s[_].deref();b!==void 0&&l(b)}}return{get:c,update:h,getWireframeAttribute:u,dispose:g}}function cp(i,t,e){let n;function s(p){n=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function l(p,u){i.drawElements(n,u,r,p*a),e.update(u,n,1)}function c(p,u,g){g!==0&&(i.drawElementsInstanced(n,u,r,p*a,g),e.update(u,n,g))}function h(p,u,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,p,0,g);let b=0;for(let m=0;m<g;m++)b+=u[m];e.update(b,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function hp(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Ct("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function up(i,t,e){let n=new WeakMap,s=new te;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==p){let N=function(){d.dispose(),n.delete(o),o.removeEventListener("dispose",N)};u!==void 0&&u.texture.dispose();let g=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],R=0;g===!0&&(R=1),_===!0&&(R=2),b===!0&&(R=3);let T=o.attributes.position.count*R,E=1;T>t.maxTextureSize&&(E=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);let y=new Float32Array(T*E*4*p),d=new ts(y,T,E,p);d.type=ze,d.needsUpdate=!0;let M=R*4;for(let I=0;I<p;I++){let U=m[I],W=f[I],D=S[I],k=T*E*4*I;for(let X=0;X<U.count;X++){let Q=X*M;g===!0&&(s.fromBufferAttribute(U,X),y[k+Q+0]=s.x,y[k+Q+1]=s.y,y[k+Q+2]=s.z,y[k+Q+3]=0),_===!0&&(s.fromBufferAttribute(W,X),y[k+Q+4]=s.x,y[k+Q+5]=s.y,y[k+Q+6]=s.z,y[k+Q+7]=0),b===!0&&(s.fromBufferAttribute(D,X),y[k+Q+8]=s.x,y[k+Q+9]=s.y,y[k+Q+10]=s.z,y[k+Q+11]=D.itemSize===4?s.w:1)}}u={count:p,texture:d,size:new Nt(T,E)},n.set(o,u),o.addEventListener("dispose",N)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let g=0;for(let b=0;b<c.length;b++)g+=c[b];let _=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function dp(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,p=c.geometry,u=t.get(c,p);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let g=c.skeleton;r.get(g)!==h&&(g.update(),r.set(g,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var fp={[bo]:"LINEAR_TONE_MAPPING",[Ao]:"REINHARD_TONE_MAPPING",[To]:"CINEON_TONE_MAPPING",[Eo]:"ACES_FILMIC_TONE_MAPPING",[Ro]:"AGX_TONE_MAPPING",[Ms]:"NEUTRAL_TONE_MAPPING",[wo]:"CUSTOM_TONE_MAPPING"};function pp(i,t,e,n,s,r){let a=new Oe(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new qe;h.setAttribute("position",new he([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new he([0,2,0,0,2,0],2));let p=new wr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new ue(h,p),g=new gs(-1,1,1,-1,0,1),_=null,b=null,m=!1,f,S=null,R=[],T=!1,E=performance.now();this.setSize=function(y,d){a.setSize(y,d),o!==null&&o.setSize(y,d),l!==null&&l.setSize(y,d);for(let M=0;M<R.length;M++){let N=R[M];N.setSize&&N.setSize(y,d)}},this.setEffects=function(y){R=y,T=R.length>0&&R[0].isRenderPass===!0;let d=a.width,M=a.height;R.length>0&&o===null&&(o=new Oe(d,M,{type:an,depthBuffer:!1,stencilBuffer:!1}),l=new Oe(d,M,{type:an,depthBuffer:!1,stencilBuffer:!1}));let N=s===!0&&R.some(I=>I.needsDepthTexture===!0);N!==(a.depthTexture!==null)&&(N===!0&&c===null&&(c=new Cn(d,M),r===!0&&(c.format=vn,c.type=ci)),a.dispose(),a.depthTexture=N?c:null,a.resolveDepthBuffer=N,a.storeMultisampledDepthBuffer=N);for(let I=0;I<R.length;I++){let U=R[I];U.setSize&&U.setSize(d,M),N&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(c)}},this.begin=function(y,d){if(m||y.toneMapping===xn&&R.length===0)return!1;if(S=d,d!==null){let M=d.width,N=d.height;(a.width!==M||a.height!==N)&&this.setSize(M,N)}return T===!1&&y.setRenderTarget(a),f=y.toneMapping,y.toneMapping=xn,!0},this.hasRenderPass=function(){return T},this.end=function(y){y.toneMapping=f,m=!0;let d=performance.now(),M=(d-E)/1e3;E=d;let N=a,I=o;for(let U=0;U<R.length;U++){let W=R[U];W.enabled!==!1&&(W.render(y,I,N,M),W.needsSwap!==!1&&(N=I,I=I===o?l:o))}if(_!==y.outputColorSpace||b!==y.toneMapping){_=y.outputColorSpace,b=y.toneMapping,p.defines={},Xt.getTransfer(_)===Kt&&(p.defines.SRGB_TRANSFER="");let U=fp[b];U&&(p.defines[U]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=N.texture,y.setRenderTarget(S),y.render(u,g),S=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),p.dispose()}}var sh=new Ee,rh=new Cn(1,1),ah=new hs(1),oh=new ts,lh=new Tr,ch=new ls,Oc=[],Bc=[],zc=new Float32Array(16),kc=new Float32Array(9),Vc=new Float32Array(4);function Hi(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Oc[s];if(r===void 0&&(r=new Float32Array(s),Oc[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function ge(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function _e(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Na(i,t){let e=Bc[t];e===void 0&&(e=new Int32Array(t),Bc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function mp(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function gp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ge(e,t))return;i.uniform2fv(this.addr,t),_e(e,t)}}function _p(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ge(e,t))return;i.uniform3fv(this.addr,t),_e(e,t)}}function xp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ge(e,t))return;i.uniform4fv(this.addr,t),_e(e,t)}}function vp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ge(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),_e(e,t)}else{if(ge(e,n))return;Vc.set(n),i.uniformMatrix2fv(this.addr,!1,Vc),_e(e,n)}}function yp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ge(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),_e(e,t)}else{if(ge(e,n))return;kc.set(n),i.uniformMatrix3fv(this.addr,!1,kc),_e(e,n)}}function Mp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ge(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),_e(e,t)}else{if(ge(e,n))return;zc.set(n),i.uniformMatrix4fv(this.addr,!1,zc),_e(e,n)}}function Sp(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function bp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ge(e,t))return;i.uniform2iv(this.addr,t),_e(e,t)}}function Ap(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ge(e,t))return;i.uniform3iv(this.addr,t),_e(e,t)}}function Tp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ge(e,t))return;i.uniform4iv(this.addr,t),_e(e,t)}}function Ep(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function wp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ge(e,t))return;i.uniform2uiv(this.addr,t),_e(e,t)}}function Rp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ge(e,t))return;i.uniform3uiv(this.addr,t),_e(e,t)}}function Cp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ge(e,t))return;i.uniform4uiv(this.addr,t),_e(e,t)}}function Ua(i){return i.version===0&&(i.compareFunction=zo,i.needsUpdate=!0),i}function Ip(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Ua(rh):r=sh,e.setTexture2D(t||r,s)}function Pp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||lh,s)}function Lp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Ua(ah):r=ch,e.setTextureCube(t||r,s)}function Dp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||oh,s)}function Np(i){switch(i){case 5126:return mp;case 35664:return gp;case 35665:return _p;case 35666:return xp;case 35674:return vp;case 35675:return yp;case 35676:return Mp;case 5124:case 35670:return Sp;case 35667:case 35671:return bp;case 35668:case 35672:return Ap;case 35669:case 35673:return Tp;case 5125:return Ep;case 36294:return wp;case 36295:return Rp;case 36296:return Cp;case 35678:case 36198:case 36298:case 36306:case 35682:return Ip;case 35679:case 36299:case 36307:return Pp;case 35680:case 36300:case 36308:case 36293:return Lp;case 36289:case 36303:case 36311:case 36292:return Dp}}function Up(i,t){i.uniform1fv(this.addr,t)}function Fp(i,t){let e=Hi(t,this.size,2);i.uniform2fv(this.addr,e)}function Op(i,t){let e=Hi(t,this.size,3);i.uniform3fv(this.addr,e)}function Bp(i,t){let e=Hi(t,this.size,4);i.uniform4fv(this.addr,e)}function zp(i,t){let e=Hi(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function kp(i,t){let e=Hi(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Vp(i,t){let e=Hi(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Gp(i,t){i.uniform1iv(this.addr,t)}function Hp(i,t){i.uniform2iv(this.addr,t)}function Wp(i,t){i.uniform3iv(this.addr,t)}function Xp(i,t){i.uniform4iv(this.addr,t)}function qp(i,t){i.uniform1uiv(this.addr,t)}function Yp(i,t){i.uniform2uiv(this.addr,t)}function Zp(i,t){i.uniform3uiv(this.addr,t)}function Kp(i,t){i.uniform4uiv(this.addr,t)}function Jp(i,t,e){let n=this.cache,s=t.length,r=Na(e,s);ge(n,r)||(i.uniform1iv(this.addr,r),_e(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Ua(rh):a=sh;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function $p(i,t,e){let n=this.cache,s=t.length,r=Na(e,s);ge(n,r)||(i.uniform1iv(this.addr,r),_e(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||lh,r[a])}function Qp(i,t,e){let n=this.cache,s=t.length,r=Na(e,s);ge(n,r)||(i.uniform1iv(this.addr,r),_e(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Ua(ah):a=ch;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function jp(i,t,e){let n=this.cache,s=t.length,r=Na(e,s);ge(n,r)||(i.uniform1iv(this.addr,r),_e(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||oh,r[a])}function tm(i){switch(i){case 5126:return Up;case 35664:return Fp;case 35665:return Op;case 35666:return Bp;case 35674:return zp;case 35675:return kp;case 35676:return Vp;case 5124:case 35670:return Gp;case 35667:case 35671:return Hp;case 35668:case 35672:return Wp;case 35669:case 35673:return Xp;case 5125:return qp;case 36294:return Yp;case 36295:return Zp;case 36296:return Kp;case 35678:case 36198:case 36298:case 36306:case 35682:return Jp;case 35679:case 36299:case 36307:return $p;case 35680:case 36300:case 36308:case 36293:return Qp;case 36289:case 36303:case 36311:case 36292:return jp}}var Jo=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Np(e.type)}},$o=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=tm(e.type)}},Qo=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Yo=/(\w+)(\])?(\[|\.)?/g;function Gc(i,t){i.seq.push(t),i.map[t.id]=t}function em(i,t,e){let n=i.name,s=n.length;for(Yo.lastIndex=0;;){let r=Yo.exec(n),a=Yo.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Gc(e,c===void 0?new Jo(o,i,t):new $o(o,i,t));break}else{let p=e.map[o];p===void 0&&(p=new Qo(o),Gc(e,p)),e=p}}}var ki=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);em(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Hc(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var nm=37297,im=0;function sm(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Wc=new Ut;function rm(i){Xt._getMatrix(Wc,Xt.workingColorSpace,i);let t=`mat3( ${Wc.elements.map(e=>e.toFixed(4))} )`;switch(Xt.getTransfer(i)){case ji:return[t,"LinearTransferOETF"];case Kt:return[t,"sRGBTransferOETF"];default:return Dt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Xc(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+sm(i.getShaderSource(t),o)}else return r}function am(i,t){let e=rm(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var om={[bo]:"Linear",[Ao]:"Reinhard",[To]:"Cineon",[Eo]:"ACESFilmic",[Ro]:"AgX",[Ms]:"Neutral",[wo]:"Custom"};function lm(i,t){let e=om[t];return e===void 0?(Dt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ia=new z;function cm(){Xt.getLuminanceCoefficients(Ia);let i=Ia.x.toFixed(4),t=Ia.y.toFixed(4),e=Ia.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function hm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ls).join(`
`)}function um(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function dm(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Ls(i){return i!==""}function qc(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Yc(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var fm=/^[ \t]*#include +<([\w\d./]+)>/gm;function jo(i){return i.replace(fm,pm)}function pm(i,t){let e=kt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return jo(e)}var mm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Zc(i){return i.replace(mm,gm)}function gm(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Kc(i){let t=`precision ${i.precision} float;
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
`)):(b=[Kc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ls).join(`
`),m=[Kc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+p:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==xn?"#define TONE_MAPPING":"",e.toneMapping!==xn?kt.tonemapping_pars_fragment:"",e.toneMapping!==xn?lm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",kt.colorspace_pars_fragment,am("linearToOutputTexel",e.outputColorSpace),cm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ls).join(`
`)),a=jo(a),a=qc(a,e),a=Yc(a,e),o=jo(o),o=qc(o,e),o=Yc(o,e),a=Zc(a),o=Zc(o),e.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,b=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,m=["#define varying in",e.glslVersion===ko?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ko?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let S=f+b+a,R=f+m+o,T=Hc(s,s.VERTEX_SHADER,S),E=Hc(s,s.FRAGMENT_SHADER,R);s.attachShader(_,T),s.attachShader(_,E),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function y(I){if(i.debug.checkShaderErrors){let U=s.getProgramInfoLog(_)||"",W=s.getShaderInfoLog(T)||"",D=s.getShaderInfoLog(E)||"",k=U.trim(),X=W.trim(),Q=D.trim(),G=!0,j=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,T,E);else{let q=Xc(s,T,"vertex"),C=Xc(s,E,"fragment");Ct("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+k+`
`+q+`
`+C)}else k!==""?Dt("WebGLProgram: Program Info Log:",k):(X===""||Q==="")&&(j=!1);j&&(I.diagnostics={runnable:G,programLog:k,vertexShader:{log:X,prefix:b},fragmentShader:{log:Q,prefix:m}})}s.deleteShader(T),s.deleteShader(E),d=new ki(s,_),M=dm(s,_)}let d;this.getUniforms=function(){return d===void 0&&y(this),d};let M;this.getAttributes=function(){return M===void 0&&y(this),M};let N=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=s.getProgramParameter(_,nm)),N},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=im++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=T,this.fragmentShader=E,this}var Am=0,tl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new el(t),e.set(t,n)),n}},el=class{constructor(t){this.id=Am++,this.code=t,this.usedTimes=0}};function Tm(i){return i===Zn||i===Rs||i===Cs}function Em(i,t,e,n,s,r){let a=new Di,o=new tl,l=new Set,c=[],h=new Map,p=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(d){return l.add(d),d===0?"uv":`uv${d}`}function _(d,M,N,I,U,W){let D=I.fog,k=U.geometry,X=d.isMeshStandardMaterial||d.isMeshLambertMaterial||d.isMeshPhongMaterial?I.environment:null,Q=d.isMeshStandardMaterial||d.isMeshLambertMaterial&&!d.envMap||d.isMeshPhongMaterial&&!d.envMap,G=t.get(d.envMap||X,Q),j=u[d.type],q=n.precision;d.precision!==null&&(q=n.getMaxPrecision(d.precision),q!==d.precision&&Dt("WebGLProgram.getParameters:",d.precision,"not supported, using",q,"instead."));let C=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,Z=C!==void 0?C.length:0,tt=0;k.morphAttributes.position!==void 0&&(tt=1),k.morphAttributes.normal!==void 0&&(tt=2),k.morphAttributes.color!==void 0&&(tt=3);let pt,V,st,ft;if(j){let xt=Mn[j];pt=xt.vertexShader,V=xt.fragmentShader}else{pt=d.vertexShader,V=d.fragmentShader;let xt=o.getVertexShaderStage(d),zt=o.getFragmentShaderStage(d);o.update(d,xt,zt),st=xt.id,ft=zt.id}let gt=i.getRenderTarget(),at=i.state.buffers.depth.getReversed(),Et=U.isInstancedMesh===!0,ae=U.isBatchedMesh===!0,Rt=!!d.map,Yt=!!d.matcap,Qt=!!G,Ht=Qt&&G.isPMREMTexture===!0,ve=!!d.aoMap,le=!!d.lightMap,ke=!!d.bumpMap&&d.wireframe===!1,ie=!!d.normalMap,Ke=!!d.displacementMap,ye=!!d.emissiveMap,Ne=!!d.metalnessMap,Ve=!!d.roughnessMap,Ge=d.anisotropy>0,L=d.clearcoat>0,He=d.diffuseRoughness>0,se=d.dispersion>0,re=d.retroreflectivity>0,ct=d.iridescence>0,pe=d.sheen>0,It=d.transmission>0,Ft=Ge&&!!d.anisotropyMap,A=L&&!!d.clearcoatMap,x=L&&!!d.clearcoatNormalMap,F=L&&!!d.clearcoatRoughnessMap,et=He&&!!d.diffuseRoughnessMap,$=ct&&!!d.iridescenceMap,ot=ct&&!!d.iridescenceThicknessMap,ht=pe&&!!d.sheenColorMap,K=pe&&!!d.sheenRoughnessMap,J=!!d.specularMap,lt=!!d.specularColorMap,Mt=!!d.specularIntensityMap,w=It&&!!d.transmissionMap,Y=It&&!!d.thicknessMap,nt=!!d.gradientMap,rt=!!d.alphaMap,mt=d.alphaTest>0,_t=!!d.alphaHash,Pt=!!d.extensions,it=xn;d.toneMapped&&(gt===null||gt.isXRRenderTarget===!0)&&(it=i.toneMapping);let Bt=Ht?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,Tt={shaderID:j,shaderType:d.type,shaderName:d.name,vertexShader:pt,fragmentShader:V,defines:d.defines,customVertexShaderID:st,customFragmentShaderID:ft,isRawShaderMaterial:d.isRawShaderMaterial===!0,glslVersion:d.glslVersion,precision:q,batching:ae,batchingColor:ae&&U._colorsTexture!==null,instancing:Et,instancingColor:Et&&U.instanceColor!==null,instancingMorph:Et&&U.morphTexture!==null,outputColorSpace:gt===null?i.outputColorSpace:gt.isXRRenderTarget===!0?gt.texture.colorSpace:Xt.workingColorSpace,alphaToCoverage:!!d.alphaToCoverage,map:Rt,matcap:Yt,envMap:Qt,envMapMode:Qt&&G.mapping,envMapPMREM:Ht,envMapMaxLod:Ht?Bt.length-1:null,envMapSize:Ht?Bt[0].width:null,aoMap:ve,lightMap:le,bumpMap:ke,normalMap:ie,displacementMap:Ke,emissiveMap:ye,normalMapObjectSpace:ie&&d.normalMapType===_c,normalMapTangentSpace:ie&&d.normalMapType===wa,packedNormalMap:ie&&d.normalMapType===wa&&Tm(d.normalMap.format),metalnessMap:Ne,roughnessMap:Ve,anisotropy:Ge,anisotropyMap:Ft,clearcoat:L,clearcoatMap:A,clearcoatNormalMap:x,clearcoatRoughnessMap:F,diffuseRoughness:He,diffuseRoughnessMap:et,dispersion:se,retroreflection:re,iridescence:ct,iridescenceMap:$,iridescenceThicknessMap:ot,sheen:pe,sheenColorMap:ht,sheenRoughnessMap:K,specularMap:J,specularColorMap:lt,specularIntensityMap:Mt,transmission:It,transmissionMap:w,thicknessMap:Y,gradientMap:nt,opaque:d.transparent===!1&&d.blending===Bi&&d.alphaToCoverage===!1,alphaMap:rt,alphaTest:mt,alphaHash:_t,combine:d.combine,mapUv:Rt&&g(d.map.channel),aoMapUv:ve&&g(d.aoMap.channel),lightMapUv:le&&g(d.lightMap.channel),bumpMapUv:ke&&g(d.bumpMap.channel),normalMapUv:ie&&g(d.normalMap.channel),displacementMapUv:Ke&&g(d.displacementMap.channel),emissiveMapUv:ye&&g(d.emissiveMap.channel),metalnessMapUv:Ne&&g(d.metalnessMap.channel),roughnessMapUv:Ve&&g(d.roughnessMap.channel),anisotropyMapUv:Ft&&g(d.anisotropyMap.channel),clearcoatMapUv:A&&g(d.clearcoatMap.channel),clearcoatNormalMapUv:x&&g(d.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:F&&g(d.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:et&&g(d.diffuseRoughnessMap.channel),iridescenceMapUv:$&&g(d.iridescenceMap.channel),iridescenceThicknessMapUv:ot&&g(d.iridescenceThicknessMap.channel),sheenColorMapUv:ht&&g(d.sheenColorMap.channel),sheenRoughnessMapUv:K&&g(d.sheenRoughnessMap.channel),specularMapUv:J&&g(d.specularMap.channel),specularColorMapUv:lt&&g(d.specularColorMap.channel),specularIntensityMapUv:Mt&&g(d.specularIntensityMap.channel),transmissionMapUv:w&&g(d.transmissionMap.channel),thicknessMapUv:Y&&g(d.thicknessMap.channel),alphaMapUv:rt&&g(d.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(ie||Ge),vertexNormals:!!k.attributes.normal,vertexColors:d.vertexColors,vertexAlphas:d.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!k.attributes.uv&&(Rt||rt),fog:!!D,useFog:d.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:d.wireframe===!1&&(d.flatShading===!0||k.attributes.normal===void 0&&ie===!1&&(d.isMeshLambertMaterial||d.isMeshPhongMaterial||d.isMeshStandardMaterial||d.isMeshPhysicalMaterial)),sizeAttenuation:d.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:at,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:tt,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:W.filter(xt=>xt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:d.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:it,decodeVideoTexture:Rt&&d.map.isVideoTexture===!0&&Xt.getTransfer(d.map.colorSpace)===Kt,decodeVideoTextureEmissive:ye&&d.emissiveMap.isVideoTexture===!0&&Xt.getTransfer(d.emissiveMap.colorSpace)===Kt,premultipliedAlpha:d.premultipliedAlpha,doubleSided:d.side===Ze,flipSided:d.side===Me,useDepthPacking:d.depthPacking>=0,depthPacking:d.depthPacking||0,index0AttributeName:d.index0AttributeName,extensionClipCullDistance:Pt&&d.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pt&&d.extensions.multiDraw===!0||ae)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:d.customProgramCacheKey()};return Tt.vertexUv1s=l.has(1),Tt.vertexUv2s=l.has(2),Tt.vertexUv3s=l.has(3),l.clear(),Tt}function b(d){let M=[];if(d.shaderID?M.push(d.shaderID):(M.push(d.customVertexShaderID),M.push(d.customFragmentShaderID)),d.defines!==void 0)for(let N in d.defines)M.push(N),M.push(d.defines[N]);return d.isRawShaderMaterial===!1&&(m(M,d),f(M,d)),M.push(d.customProgramCacheKey),M.join()}function m(d,M){d.push(M.precision),d.push(M.outputColorSpace),d.push(M.envMapMode),d.push(M.envMapPMREM),d.push(M.envMapMaxLod),d.push(M.envMapSize),d.push(M.mapUv),d.push(M.alphaMapUv),d.push(M.lightMapUv),d.push(M.aoMapUv),d.push(M.bumpMapUv),d.push(M.normalMapUv),d.push(M.displacementMapUv),d.push(M.emissiveMapUv),d.push(M.metalnessMapUv),d.push(M.roughnessMapUv),d.push(M.anisotropyMapUv),d.push(M.clearcoatMapUv),d.push(M.clearcoatNormalMapUv),d.push(M.clearcoatRoughnessMapUv),d.push(M.diffuseRoughnessMapUv),d.push(M.iridescenceMapUv),d.push(M.iridescenceThicknessMapUv),d.push(M.sheenColorMapUv),d.push(M.sheenRoughnessMapUv),d.push(M.specularMapUv),d.push(M.specularColorMapUv),d.push(M.specularIntensityMapUv),d.push(M.transmissionMapUv),d.push(M.thicknessMapUv),d.push(M.combine),d.push(M.fogExp2),d.push(M.sizeAttenuation),d.push(M.morphTargetsCount),d.push(M.numSunLights),d.push(M.numDirLights),d.push(M.numPointLights),d.push(M.numSpotLights),d.push(M.numSpotLightMaps),d.push(M.numHemiLights),d.push(M.numRectAreaLights),d.push(M.numSunLightShadows),d.push(M.numDirLightShadows),d.push(M.numPointLightShadows),d.push(M.numSpotLightShadows),d.push(M.numSpotLightShadowsWithMaps),d.push(M.numLightProbeGrids),d.push(M.shadowMapType),d.push(M.toneMapping),d.push(M.numClippingPlanes),d.push(M.numClipIntersection),d.push(M.depthPacking)}function f(d,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),d.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),d.push(a.mask)}function S(d){let M=u[d.type],N;if(M){let I=Mn[M];N=Ic.clone(I.uniforms)}else N=d.uniforms;return N}function R(d,M){let N=h.get(M);return N!==void 0?++N.usedTimes:(N=new bm(i,M,d,s),c.push(N),h.set(M,N)),N}function T(d){if(--d.usedTimes===0){let M=c.indexOf(d);c[M]=c[c.length-1],c.pop(),h.delete(d.cacheKey),d.destroy()}}function E(d){o.remove(d)}function y(){o.dispose()}return{getParameters:_,getProgramCacheKey:b,getUniforms:S,acquireProgram:R,releaseProgram:T,releaseShaderCache:E,programs:c,dispose:y}}function wm(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Rm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Jc(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function $c(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let g=0;return u.isInstancedMesh&&(g+=2),u.isSkinnedMesh&&(g+=1),g}function o(u,g,_,b,m,f){let S=i[t];return S===void 0?(S={id:u.id,object:u,geometry:g,material:_,materialVariant:a(u),groupOrder:b,renderOrder:u.renderOrder,z:m,group:f},i[t]=S):(S.id=u.id,S.object=u,S.geometry=g,S.material=_,S.materialVariant=a(u),S.groupOrder=b,S.renderOrder=u.renderOrder,S.z=m,S.group=f),t++,S}function l(u,g,_,b,m,f,S){S.reversedDepth===!0&&(m=-m);let R=o(u,g,_,b,m,f);_.transmission>0?n.push(R):_.transparent===!0?s.push(R):e.push(R)}function c(u,g,_,b,m,f){let S=o(u,g,_,b,m,f);_.transmission>0?n.unshift(S):_.transparent===!0?s.unshift(S):e.unshift(S)}function h(u,g){e.length>1&&e.sort(u||Rm),n.length>1&&n.sort(g||Jc),s.length>1&&s.sort(g||Jc)}function p(){for(let u=t,g=i.length;u<g;u++){let _=i[u];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:p,sort:h}}function Cm(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new $c,i.set(n,[a])):s>=r.length?(a=new $c,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Im(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new z,color:new Ot};break;case"SpotLight":e={position:new z,direction:new z,color:new Ot,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new z,color:new Ot,distance:0,decay:0};break;case"HemisphereLight":e={direction:new z,skyColor:new Ot,groundColor:new Ot};break;case"RectAreaLight":e={color:new Ot,position:new z,halfWidth:new z,halfHeight:new z};break}return i[t.id]=e,e}}}function Pm(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Lm=0;function Dm(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Nm(i){let t=new Im,e=Pm(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new z,r=new Jt,a=new Jt;function o(c){let h=0,p=0,u=0,g=0,_=0,b=0,m=0,f=0,S=0,R=0,T=0,E=0,y=0,d=0,M=0,N=0;c.sort(Dm);for(let U=0,W=c.length;U<W;U++){let D=c[U],k=D.color,X=D.intensity,Q=D.distance,G=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Zn?G=D.shadow.map.texture:G=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=k.r*X,p+=k.g*X,u+=k.b*X;else if(D.isSunLight){let j=t.get(D);if(j.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let q=D.shadow,C=e.get(D);C.shadowIntensity=q.intensity,C.shadowBias=q.bias,C.shadowNormalBias=q.normalBias,C.shadowRadius=q.radius,C.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),n.sunShadow[_]=C,n.sunShadowMap[_]=G;let Z=q.getViewportCount();for(let tt=0;tt<Z;tt++)n.sunShadowMatrix[b+tt]=q.getMatrix(tt),n.sunShadowCascade[b+tt]=q._cascadeData[tt];b+=Z,_++}n.sun[g]=j,g++}else if(D.isDirectionalLight){let j=t.get(D);if(j.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let q=D.shadow,C=e.get(D);C.shadowIntensity=q.intensity,C.shadowBias=q.bias,C.shadowNormalBias=q.normalBias,C.shadowRadius=q.radius,C.shadowMapSize=q.mapSize,n.directionalShadow[m]=C,n.directionalShadowMap[m]=G,n.directionalShadowMatrix[m]=D.shadow.matrix,E++}n.directional[m]=j,m++}else if(D.isSpotLight){let j=t.get(D);j.position.setFromMatrixPosition(D.matrixWorld),j.color.copy(k).multiplyScalar(X),j.distance=Q,j.coneCos=Math.cos(D.angle),j.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),j.decay=D.decay,n.spot[S]=j;let q=D.shadow;if(D.map&&(n.spotLightMap[M]=D.map,M++,q.updateMatrices(D),D.castShadow&&N++),n.spotLightMatrix[S]=q.matrix,D.castShadow){let C=e.get(D);C.shadowIntensity=q.intensity,C.shadowBias=q.bias,C.shadowNormalBias=q.normalBias,C.shadowRadius=q.radius,C.shadowMapSize=q.mapSize,n.spotShadow[S]=C,n.spotShadowMap[S]=G,d++}S++}else if(D.isRectAreaLight){let j=t.get(D);j.color.copy(k).multiplyScalar(X),j.halfWidth.set(D.width*.5,0,0),j.halfHeight.set(0,D.height*.5,0),n.rectArea[R]=j,R++}else if(D.isPointLight){let j=t.get(D);if(j.color.copy(D.color).multiplyScalar(D.intensity),j.distance=D.distance,j.decay=D.decay,D.castShadow){let q=D.shadow,C=e.get(D);C.shadowIntensity=q.intensity,C.shadowBias=q.bias,C.shadowNormalBias=q.normalBias,C.shadowRadius=q.radius,C.shadowMapSize=q.mapSize,C.shadowCameraNear=q.camera.near,C.shadowCameraFar=q.camera.far,n.pointShadow[f]=C,n.pointShadowMap[f]=G,n.pointShadowMatrix[f]=D.shadow.matrix,y++}n.point[f]=j,f++}else if(D.isHemisphereLight){let j=t.get(D);j.skyColor.copy(D.color).multiplyScalar(X),j.groundColor.copy(D.groundColor).multiplyScalar(X),n.hemi[T]=j,T++}}R>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=vt.LTC_FLOAT_1,n.rectAreaLTC2=vt.LTC_FLOAT_2):(n.rectAreaLTC1=vt.LTC_HALF_1,n.rectAreaLTC2=vt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=p,n.ambient[2]=u;let I=n.hash;(I.sunLength!==g||I.directionalLength!==m||I.pointLength!==f||I.spotLength!==S||I.rectAreaLength!==R||I.hemiLength!==T||I.numSunShadows!==_||I.numDirectionalShadows!==E||I.numPointShadows!==y||I.numSpotShadows!==d||I.numSpotMaps!==M)&&(n.sun.length=g,n.directional.length=m,n.spot.length=S,n.rectArea.length=R,n.point.length=f,n.hemi.length=T,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=b,n.sunShadowCascade.length=b,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=y,n.pointShadowMap.length=y,n.pointShadowMatrix.length=y,n.spotShadow.length=d,n.spotShadowMap.length=d,n.spotLightMatrix.length=d+M-N,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=N,I.sunLength=g,I.directionalLength=m,I.pointLength=f,I.spotLength=S,I.rectAreaLength=R,I.hemiLength=T,I.numSunShadows=_,I.numDirectionalShadows=E,I.numPointShadows=y,I.numSpotShadows=d,I.numSpotMaps=M,n.version=Lm++)}function l(c,h){let p=0,u=0,g=0,_=0,b=0,m=0,f=h.matrixWorldInverse;for(let S=0,R=c.length;S<R;S++){let T=c[S];if(T.isSunLight){let E=n.sun[p];E.direction.setFromMatrixPosition(T.matrixWorld),E.direction.transformDirection(f),p++}else if(T.isDirectionalLight){let E=n.directional[u];E.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(f),u++}else if(T.isSpotLight){let E=n.spot[_];E.position.setFromMatrixPosition(T.matrixWorld),E.position.applyMatrix4(f),E.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(f),_++}else if(T.isRectAreaLight){let E=n.rectArea[b];E.position.setFromMatrixPosition(T.matrixWorld),E.position.applyMatrix4(f),a.identity(),r.copy(T.matrixWorld),r.premultiply(f),a.extractRotation(r),E.halfWidth.set(T.width*.5,0,0),E.halfHeight.set(0,T.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),b++}else if(T.isPointLight){let E=n.point[g];E.position.setFromMatrixPosition(T.matrixWorld),E.position.applyMatrix4(f),g++}else if(T.isHemisphereLight){let E=n.hemi[m];E.direction.setFromMatrixPosition(T.matrixWorld),E.direction.transformDirection(f),m++}}}return{setup:o,setupView:l,state:n}}function Qc(i){let t=new Nm(i),e=[],n=[],s=[];function r(p){h.camera=p,e.length=0,n.length=0,s.length=0}function a(p){p.isLightProbeGrid?s.push(p):e.push(p)}function o(p){n.push(p)}function l(){t.setup(e),s.sort((p,u)=>p.priority-u.priority||p.id-u.id)}function c(p){t.setupView(e,p)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Um(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Qc(i),t.set(s,[o])):r>=a.length?(o=new Qc(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Fm=`void main() {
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
}`,Bm=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],zm=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],jc=new Jt,Ps=new z,Zo=new z;function km(i,t,e){let n=new Gn,s=new Nt,r=new Nt,a=new te,o=new Rr,l=new Cr,c={},h=e.maxTextureSize,p={[qn]:Me,[Me]:qn,[Ze]:Ze},u=new Ye({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Nt},radius:{value:4}},vertexShader:Fm,fragmentShader:Om}),g=u.clone();g.defines.HORIZONTAL_PASS=1;let _=new qe;_.setAttribute("position",new sn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new ue(_,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=vs;let f=this.type;this.render=function(y,d,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||y.length===0)return;this.type===Zl&&(Dt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=vs);let N=i.getRenderTarget(),I=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),W=i.state;W.setBlending(ai),W.buffers.depth.getReversed()===!0?W.buffers.color.setClear(0,0,0,0):W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);let D=f!==this.type;D&&d.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(X=>X.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,X=y.length;k<X;k++){let Q=y[k],G=Q.shadow;if(G===void 0){Dt("WebGLShadowMap:",Q,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let j=G.getFrameExtents();s.multiply(j),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/j.x),s.x=r.x*j.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/j.y),s.y=r.y*j.y,G.mapSize.y=r.y));let q=i.state.buffers.depth.getReversed();if(G.camera._reversedDepth=q,G.map===null||D===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===Oi){if(Q.isPointLight){Dt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new Oe(s.x,s.y,{format:Zn,type:an,minFilter:Pe,magFilter:Pe,generateMipmaps:!1}),G.map.texture.name=Q.name+".shadowMap",G.map.depthTexture=new Cn(s.x,s.y,ze),G.map.depthTexture.name=Q.name+".shadowMapDepth",G.map.depthTexture.format=pn,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=oe,G.map.depthTexture.magFilter=oe}else Q.isPointLight?(G.map=new Ds(s.x),G.map.depthTexture=new hs(s.x,rn)):(G.map=new Oe(s.x,s.y),G.map.depthTexture=new Cn(s.x,s.y,rn)),G.map.depthTexture.name=Q.name+".shadowMap",G.map.depthTexture.format=pn,this.type===vs?(G.map.depthTexture.compareFunction=q?Bo:Oo,G.map.depthTexture.minFilter=Pe,G.map.depthTexture.magFilter=Pe):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=oe,G.map.depthTexture.magFilter=oe);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==s.x||G.map.height!==s.y)&&G.map.setSize(s.x,s.y);let C=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();Q.isPointLight!==!0&&G.updateMatrices(Q,M);let Z=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:M.layers;for(let tt=0;tt<C;tt++){let pt=G.getCamera(tt);if(Q.isPointLight){let V=G.camera,st=G.matrix,ft=Q.distance||V.far;ft!==V.far&&(V.far=ft,V.updateProjectionMatrix()),Ps.setFromMatrixPosition(Q.matrixWorld),V.position.copy(Ps),Zo.copy(V.position),Zo.add(Bm[tt]),V.up.copy(zm[tt]),V.lookAt(Zo),V.updateMatrixWorld(),st.makeTranslation(-Ps.x,-Ps.y,-Ps.z),jc.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),G._frustum.setFromProjectionMatrix(jc,V.coordinateSystem,V.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)i.setRenderTarget(G.map,tt),i.clear();else{tt===0&&(i.setRenderTarget(G.map),i.clear());let V=G.getViewport(tt);a.set(r.x*V.x,r.y*V.y,r.x*V.z,r.y*V.w),W.viewport(a)}n=G.getFrustum(tt),T(d,M,pt,Q,Z,this.type)}G.isPointLightShadow!==!0&&this.type===Oi&&S(G,M),G.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(N,I,U)};function S(y,d){let M=t.update(b);u.defines.VSM_SAMPLES!==y.blurSamples&&(u.defines.VSM_SAMPLES=y.blurSamples,g.defines.VSM_SAMPLES=y.blurSamples,u.needsUpdate=!0,g.needsUpdate=!0),y.mapPass===null?y.mapPass=new Oe(s.x,s.y,{format:Zn,type:an}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),u.uniforms.shadow_pass.value=y.map.depthTexture,u.uniforms.resolution.value.set(y.map.width,y.map.height),u.uniforms.radius.value=y.radius,i.setRenderTarget(y.mapPass),i.clear(),i.renderBufferDirect(d,null,M,u,b,null),g.uniforms.shadow_pass.value=y.mapPass.texture,g.uniforms.resolution.value.set(y.map.width,y.map.height),g.uniforms.radius.value=y.radius,i.setRenderTarget(y.map),i.clear(),i.renderBufferDirect(d,null,M,g,b,null)}function R(y,d,M,N){let I=null,U=M.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(U!==void 0)I=U;else if(I=M.isPointLight===!0?l:o,i.localClippingEnabled&&d.clipShadows===!0&&Array.isArray(d.clippingPlanes)&&d.clippingPlanes.length!==0||d.displacementMap&&d.displacementScale!==0||d.alphaMap&&d.alphaTest>0||d.map&&d.alphaTest>0||d.alphaToCoverage===!0){let W=I.uuid,D=d.uuid,k=c[W];k===void 0&&(k={},c[W]=k);let X=k[D];X===void 0&&(X=I.clone(),k[D]=X,d.addEventListener("dispose",E)),I=X}if(I.visible=d.visible,I.wireframe=d.wireframe,N===Oi?I.side=d.shadowSide!==null?d.shadowSide:d.side:I.side=d.shadowSide!==null?d.shadowSide:p[d.side],I.alphaMap=d.alphaMap,I.alphaTest=d.alphaToCoverage===!0?.5:d.alphaTest,I.map=d.map,I.clipShadows=d.clipShadows,I.clippingPlanes=d.clippingPlanes,I.clipIntersection=d.clipIntersection,I.displacementMap=d.displacementMap,I.displacementScale=d.displacementScale,I.displacementBias=d.displacementBias,I.wireframeLinewidth=d.wireframeLinewidth,I.linewidth=d.linewidth,M.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let W=i.properties.get(I);W.light=M}return I}function T(y,d,M,N,I,U){if(y.visible===!1)return;if(y.layers.test(I)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&U===Oi)&&(!y.frustumCulled||y.intersectsFrustum(n))){y.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,y.matrixWorld);let k=t.update(y),X=y.material;if(Array.isArray(X)){let Q=k.groups;for(let G=0,j=Q.length;G<j;G++){let q=Q[G],C=X[q.materialIndex];if(C&&C.visible){let Z=R(y,C,N,U);y.onBeforeShadow(i,y,d,M,k,Z,q),i.renderBufferDirect(M,null,k,Z,y,q),y.onAfterShadow(i,y,d,M,k,Z,q)}}}else if(X.visible){let Q=R(y,X,N,U);y.onBeforeShadow(i,y,d,M,k,Q,null),i.renderBufferDirect(M,null,k,Q,y,null),y.onAfterShadow(i,y,d,M,k,Q,null)}}let D=y.children;for(let k=0,X=D.length;k<X;k++)T(D[k],d,M,N,I,U)}function E(y){y.target.removeEventListener("dispose",E);for(let M in c){let N=c[M],I=y.target.uuid;I in N&&(N[I].dispose(),delete N[I])}}}function Vm(i,t){function e(){let w=!1,Y=new te,nt=null,rt=new te(0,0,0,0);return{setMask:function(mt){nt!==mt&&!w&&(i.colorMask(mt,mt,mt,mt),nt=mt)},setLocked:function(mt){w=mt},setClear:function(mt,_t,Pt,it,Bt){Bt===!0&&(mt*=it,_t*=it,Pt*=it),Y.set(mt,_t,Pt,it),rt.equals(Y)===!1&&(i.clearColor(mt,_t,Pt,it),rt.copy(Y))},reset:function(){w=!1,nt=null,rt.set(-1,0,0,0)}}}function n(){let w=!1,Y=!1,nt=null,rt=null,mt=null;return{setReversed:function(_t){if(Y!==_t){let Pt=t.get("EXT_clip_control");_t?Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.ZERO_TO_ONE_EXT):Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.NEGATIVE_ONE_TO_ONE_EXT),Y=_t;let it=mt;mt=null,this.setClear(it)}},getReversed:function(){return Y},setTest:function(_t){_t?at(i.DEPTH_TEST):Et(i.DEPTH_TEST)},setMask:function(_t){nt!==_t&&!w&&(i.depthMask(_t),nt=_t)},setFunc:function(_t){if(Y&&(_t=Rc[_t]),rt!==_t){switch(_t){case dr:i.depthFunc(i.NEVER);break;case fr:i.depthFunc(i.ALWAYS);break;case pr:i.depthFunc(i.LESS);break;case Ri:i.depthFunc(i.LEQUAL);break;case mr:i.depthFunc(i.EQUAL);break;case gr:i.depthFunc(i.GEQUAL);break;case _r:i.depthFunc(i.GREATER);break;case xr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}rt=_t}},setLocked:function(_t){w=_t},setClear:function(_t){mt!==_t&&(mt=_t,Y&&(_t=1-_t),i.clearDepth(_t))},reset:function(){w=!1,nt=null,rt=null,mt=null,Y=!1}}}function s(){let w=!1,Y=null,nt=null,rt=null,mt=null,_t=null,Pt=null,it=null,Bt=null;return{setTest:function(Tt){w||(Tt?at(i.STENCIL_TEST):Et(i.STENCIL_TEST))},setMask:function(Tt){Y!==Tt&&!w&&(i.stencilMask(Tt),Y=Tt)},setFunc:function(Tt,xt,zt){(nt!==Tt||rt!==xt||mt!==zt)&&(i.stencilFunc(Tt,xt,zt),nt=Tt,rt=xt,mt=zt)},setOp:function(Tt,xt,zt){(_t!==Tt||Pt!==xt||it!==zt)&&(i.stencilOp(Tt,xt,zt),_t=Tt,Pt=xt,it=zt)},setLocked:function(Tt){w=Tt},setClear:function(Tt){Bt!==Tt&&(i.clearStencil(Tt),Bt=Tt)},reset:function(){w=!1,Y=null,nt=null,rt=null,mt=null,_t=null,Pt=null,it=null,Bt=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},p={},u={},g=new WeakMap,_=[],b=null,m=!1,f=null,S=null,R=null,T=null,E=null,y=null,d=null,M=new Ot(0,0,0),N=0,I=!1,U=null,W=null,D=null,k=null,X=null,Q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,j=0,q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(q)[1]),G=j>=1):q.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),G=j>=2);let C=null,Z={},tt=i.getParameter(i.SCISSOR_BOX),pt=i.getParameter(i.VIEWPORT),V=new te().fromArray(tt),st=new te().fromArray(pt);function ft(w,Y,nt,rt){let mt=new Uint8Array(4),_t=i.createTexture();i.bindTexture(w,_t),i.texParameteri(w,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(w,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Pt=0;Pt<nt;Pt++)w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY?i.texImage3D(Y,0,i.RGBA,1,1,rt,0,i.RGBA,i.UNSIGNED_BYTE,mt):i.texImage2D(Y+Pt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,mt);return _t}let gt={};gt[i.TEXTURE_2D]=ft(i.TEXTURE_2D,i.TEXTURE_2D,1),gt[i.TEXTURE_CUBE_MAP]=ft(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),gt[i.TEXTURE_2D_ARRAY]=ft(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),gt[i.TEXTURE_3D]=ft(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),at(i.DEPTH_TEST),a.setFunc(Ri),ie(!1),Ke(_o),at(i.CULL_FACE),le(ai);function at(w){h[w]!==!0&&(i.enable(w),h[w]=!0)}function Et(w){h[w]!==!1&&(i.disable(w),h[w]=!1)}function ae(w,Y){return w===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===Y&&u[i.READ_FRAMEBUFFER]===Y?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Y),u[i.DRAW_FRAMEBUFFER]=Y,u[i.READ_FRAMEBUFFER]=Y,!0):u[w]===Y?!1:(i.bindFramebuffer(w,Y),u[w]=Y,!0)}function Rt(w){return w===i.FRAMEBUFFER&&(w=i.DRAW_FRAMEBUFFER),u[w]||null}function Yt(w,Y){let nt=_,rt=!1;if(w){nt=g.get(Y),nt===void 0&&(nt=[],g.set(Y,nt));let mt=w.textures;if(nt.length!==mt.length||nt[0]!==i.COLOR_ATTACHMENT0){for(let _t=0,Pt=mt.length;_t<Pt;_t++)nt[_t]=i.COLOR_ATTACHMENT0+_t;nt.length=mt.length,rt=!0}}else nt[0]!==i.BACK&&(nt[0]=i.BACK,rt=!0);rt&&i.drawBuffers(nt)}function Qt(w){return b!==w?(i.useProgram(w),b=w,!0):!1}let Ht={[oi]:i.FUNC_ADD,[Jl]:i.FUNC_SUBTRACT,[$l]:i.FUNC_REVERSE_SUBTRACT};Ht[Ql]=i.MIN,Ht[jl]=i.MAX;let ve={[tc]:i.ZERO,[ec]:i.ONE,[nc]:i.SRC_COLOR,[yo]:i.SRC_ALPHA,[lc]:i.SRC_ALPHA_SATURATE,[ac]:i.DST_COLOR,[sc]:i.DST_ALPHA,[ic]:i.ONE_MINUS_SRC_COLOR,[Mo]:i.ONE_MINUS_SRC_ALPHA,[oc]:i.ONE_MINUS_DST_COLOR,[rc]:i.ONE_MINUS_DST_ALPHA,[cc]:i.CONSTANT_COLOR,[hc]:i.ONE_MINUS_CONSTANT_COLOR,[uc]:i.CONSTANT_ALPHA,[dc]:i.ONE_MINUS_CONSTANT_ALPHA};function le(w,Y,nt,rt,mt,_t,Pt,it,Bt,Tt){if(w===ai){m===!0&&(Et(i.BLEND),m=!1);return}if(m===!1&&(at(i.BLEND),m=!0),w!==Kl){if(w!==f||Tt!==I){if((S!==oi||E!==oi)&&(i.blendEquation(i.FUNC_ADD),S=oi,E=oi),Tt)switch(w){case Bi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ys:i.blendFunc(i.ONE,i.ONE);break;case xo:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case vo:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ct("WebGLState: Invalid blending: ",w);break}else switch(w){case Bi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ys:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case xo:Ct("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case vo:Ct("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ct("WebGLState: Invalid blending: ",w);break}R=null,T=null,y=null,d=null,M.set(0,0,0),N=0,f=w,I=Tt}return}mt=mt||Y,_t=_t||nt,Pt=Pt||rt,(Y!==S||mt!==E)&&(i.blendEquationSeparate(Ht[Y],Ht[mt]),S=Y,E=mt),(nt!==R||rt!==T||_t!==y||Pt!==d)&&(i.blendFuncSeparate(ve[nt],ve[rt],ve[_t],ve[Pt]),R=nt,T=rt,y=_t,d=Pt),(it.equals(M)===!1||Bt!==N)&&(i.blendColor(it.r,it.g,it.b,Bt),M.copy(it),N=Bt),f=w,I=!1}function ke(w,Y){w.side===Ze?Et(i.CULL_FACE):at(i.CULL_FACE);let nt=w.side===Me;Y&&(nt=!nt),ie(nt),w.blending===Bi&&w.transparent===!1?le(ai):le(w.blending,w.blendEquation,w.blendSrc,w.blendDst,w.blendEquationAlpha,w.blendSrcAlpha,w.blendDstAlpha,w.blendColor,w.blendAlpha,w.premultipliedAlpha),a.setFunc(w.depthFunc),a.setTest(w.depthTest),a.setMask(w.depthWrite),r.setMask(w.colorWrite);let rt=w.stencilWrite;o.setTest(rt),rt&&(o.setMask(w.stencilWriteMask),o.setFunc(w.stencilFunc,w.stencilRef,w.stencilFuncMask),o.setOp(w.stencilFail,w.stencilZFail,w.stencilZPass)),Ne(w.polygonOffset,w.polygonOffsetFactor,w.polygonOffsetUnits),w.alphaToCoverage===!0?at(i.SAMPLE_ALPHA_TO_COVERAGE):Et(i.SAMPLE_ALPHA_TO_COVERAGE)}function ie(w){U!==w&&(w?i.frontFace(i.CW):i.frontFace(i.CCW),U=w)}function Ke(w){w!==ql?(at(i.CULL_FACE),w!==W&&(w===_o?i.cullFace(i.BACK):w===Yl?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Et(i.CULL_FACE),W=w}function ye(w){w!==D&&(G&&i.lineWidth(w),D=w)}function Ne(w,Y,nt){w?(at(i.POLYGON_OFFSET_FILL),(k!==Y||X!==nt)&&(k=Y,X=nt,a.getReversed()&&(Y=-Y,nt=-nt),i.polygonOffset(Y,nt))):Et(i.POLYGON_OFFSET_FILL)}function Ve(w){w?at(i.SCISSOR_TEST):Et(i.SCISSOR_TEST)}function Ge(w){w===void 0&&(w=i.TEXTURE0+Q-1),C!==w&&(i.activeTexture(w),C=w)}function L(w,Y,nt){nt===void 0&&(C===null?nt=i.TEXTURE0+Q-1:nt=C);let rt=Z[nt];rt===void 0&&(rt={type:void 0,texture:void 0},Z[nt]=rt),(rt.type!==w||rt.texture!==Y)&&(C!==nt&&(i.activeTexture(nt),C=nt),i.bindTexture(w,Y||gt[w]),rt.type=w,rt.texture=Y)}function He(){let w=Z[C];w!==void 0&&w.type!==void 0&&(i.bindTexture(w.type,null),w.type=void 0,w.texture=void 0)}function se(){try{i.compressedTexImage2D(...arguments)}catch(w){Ct("WebGLState:",w)}}function re(){try{i.compressedTexImage3D(...arguments)}catch(w){Ct("WebGLState:",w)}}function ct(){try{i.texSubImage2D(...arguments)}catch(w){Ct("WebGLState:",w)}}function pe(){try{i.texSubImage3D(...arguments)}catch(w){Ct("WebGLState:",w)}}function It(){try{i.compressedTexSubImage2D(...arguments)}catch(w){Ct("WebGLState:",w)}}function Ft(){try{i.compressedTexSubImage3D(...arguments)}catch(w){Ct("WebGLState:",w)}}function A(){try{i.texStorage2D(...arguments)}catch(w){Ct("WebGLState:",w)}}function x(){try{i.texStorage3D(...arguments)}catch(w){Ct("WebGLState:",w)}}function F(){try{i.texImage2D(...arguments)}catch(w){Ct("WebGLState:",w)}}function et(){try{i.texImage3D(...arguments)}catch(w){Ct("WebGLState:",w)}}function $(w){return p[w]!==void 0?p[w]:i.getParameter(w)}function ot(w,Y){p[w]!==Y&&(i.pixelStorei(w,Y),p[w]=Y)}function ht(w){V.equals(w)===!1&&(i.scissor(w.x,w.y,w.z,w.w),V.copy(w))}function K(w){st.equals(w)===!1&&(i.viewport(w.x,w.y,w.z,w.w),st.copy(w))}function J(w,Y){let nt=c.get(Y);nt===void 0&&(nt=new WeakMap,c.set(Y,nt));let rt=nt.get(w);rt===void 0&&(rt=i.getUniformBlockIndex(Y,w.name),i.uniformBlockBinding(Y,rt,rt),nt.set(w,rt))}function lt(w,Y,nt){let mt=c.get(Y).get(w);l[mt]!==nt&&(i.bindBufferBase(i.UNIFORM_BUFFER,mt,nt),l[mt]=nt)}function Mt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},p={},C=null,Z={},u={},l={},g=new WeakMap,_=[],b=null,m=!1,f=null,S=null,R=null,T=null,E=null,y=null,d=null,M=new Ot(0,0,0),N=0,I=!1,U=null,W=null,D=null,k=null,X=null,V.set(0,0,i.canvas.width,i.canvas.height),st.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:at,disable:Et,bindFramebuffer:ae,getBoundFramebuffer:Rt,drawBuffers:Yt,useProgram:Qt,setBlending:le,setMaterial:ke,setFlipSided:ie,setCullFace:Ke,setLineWidth:ye,setPolygonOffset:Ne,setScissorTest:Ve,activeTexture:Ge,bindTexture:L,unbindTexture:He,compressedTexImage2D:se,compressedTexImage3D:re,texImage2D:F,texImage3D:et,pixelStorei:ot,getParameter:$,updateUBOMapping:J,uniformBlockBinding:lt,texStorage2D:A,texStorage3D:x,texSubImage2D:ct,texSubImage3D:pe,compressedTexSubImage2D:It,compressedTexSubImage3D:Ft,scissor:ht,viewport:K,reset:Mt}}function Gm(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Nt,h=new WeakMap,p=new Set,u,g=new WeakMap,_=new Set,b=new FinalizationRegistry(A=>_.delete(A)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(A,x){return m?new OffscreenCanvas(A,x):Ii("canvas")}function S(A,x,F){let et=1,$=Ft(A);if(($.width>F||$.height>F)&&(et=F/Math.max($.width,$.height)),et<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let ot=Math.floor(et*$.width),ht=Math.floor(et*$.height);u===void 0&&(u=f(ot,ht));let K=x?f(ot,ht):u;return K.width=ot,K.height=ht,K.getContext("2d").drawImage(A,0,0,ot,ht),Dt("WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+ot+"x"+ht+")."),K}else return"data"in A&&Dt("WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),A;return A}function R(A){return A.type===ze&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:A.generateMipmaps}function T(A){i.generateMipmap(A)}function E(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(A,x,F,et,$,ot=!1){if(A!==null){if(i[A]!==void 0)return i[A];Dt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let ht;et&&(ht=t.get("EXT_texture_norm16"),ht||Dt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=x;if(x===i.RED&&(F===i.FLOAT&&(K=i.R32F),F===i.HALF_FLOAT&&(K=i.R16F),F===i.UNSIGNED_BYTE&&(K=i.R8),F===i.UNSIGNED_SHORT&&ht&&(K=ht.R16_EXT),F===i.SHORT&&ht&&(K=ht.R16_SNORM_EXT)),x===i.RED_INTEGER&&(F===i.UNSIGNED_BYTE&&(K=i.R8UI),F===i.UNSIGNED_SHORT&&(K=i.R16UI),F===i.UNSIGNED_INT&&(K=i.R32UI),F===i.BYTE&&(K=i.R8I),F===i.SHORT&&(K=i.R16I),F===i.INT&&(K=i.R32I)),x===i.RG&&(F===i.FLOAT&&(K=i.RG32F),F===i.HALF_FLOAT&&(K=i.RG16F),F===i.UNSIGNED_BYTE&&(K=i.RG8),F===i.UNSIGNED_SHORT&&ht&&(K=ht.RG16_EXT),F===i.SHORT&&ht&&(K=ht.RG16_SNORM_EXT)),x===i.RG_INTEGER&&(F===i.UNSIGNED_BYTE&&(K=i.RG8UI),F===i.UNSIGNED_SHORT&&(K=i.RG16UI),F===i.UNSIGNED_INT&&(K=i.RG32UI),F===i.BYTE&&(K=i.RG8I),F===i.SHORT&&(K=i.RG16I),F===i.INT&&(K=i.RG32I)),x===i.RGB_INTEGER&&(F===i.UNSIGNED_BYTE&&(K=i.RGB8UI),F===i.UNSIGNED_SHORT&&(K=i.RGB16UI),F===i.UNSIGNED_INT&&(K=i.RGB32UI),F===i.BYTE&&(K=i.RGB8I),F===i.SHORT&&(K=i.RGB16I),F===i.INT&&(K=i.RGB32I)),x===i.RGBA_INTEGER&&(F===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),F===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),F===i.UNSIGNED_INT&&(K=i.RGBA32UI),F===i.BYTE&&(K=i.RGBA8I),F===i.SHORT&&(K=i.RGBA16I),F===i.INT&&(K=i.RGBA32I)),x===i.RGB&&(F===i.UNSIGNED_SHORT&&ht&&(K=ht.RGB16_EXT),F===i.SHORT&&ht&&(K=ht.RGB16_SNORM_EXT),F===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),F===i.UNSIGNED_INT_10F_11F_11F_REV&&(K=i.R11F_G11F_B10F)),x===i.RGBA){let J=ot?ji:Xt.getTransfer($);F===i.FLOAT&&(K=i.RGBA32F),F===i.HALF_FLOAT&&(K=i.RGBA16F),F===i.UNSIGNED_BYTE&&(K=J===Kt?i.SRGB8_ALPHA8:i.RGBA8),F===i.UNSIGNED_SHORT&&ht&&(K=ht.RGBA16_EXT),F===i.SHORT&&ht&&(K=ht.RGBA16_SNORM_EXT),F===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),F===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function d(A,x){let F;return A?x===null||x===rn||x===ci?F=i.DEPTH24_STENCIL8:x===ze?F=i.DEPTH32F_STENCIL8:x===zi&&(F=i.DEPTH24_STENCIL8,Dt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===rn||x===ci?F=i.DEPTH_COMPONENT24:x===ze?F=i.DEPTH_COMPONENT32F:x===zi&&(F=i.DEPTH_COMPONENT16),F}function M(A,x){return R(A)===!0||A.isFramebufferTexture&&A.minFilter!==oe&&A.minFilter!==Pe?Math.log2(Math.max(x.width,x.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?x.mipmaps.length:1}function N(A){let x=new WeakRef(A);n.get(A).__ref=x,_.add(x),b.register(A,x,x)}function I(A){let x=n.get(A).__ref;x!==void 0&&(_.delete(x),b.unregister(x))}function U(A){D(A.target)}function W(A){k(A.target)}function D(A){A.removeEventListener("dispose",U),I(A),Q(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&p.delete(A)}function k(A){A.removeEventListener("dispose",W),I(A),j(A)}function X(){for(let A of _){let x=A.deref();x!==void 0&&(x.isRenderTarget===!0?k(x):D(x))}_.clear(),p.clear()}function Q(A){let x=n.get(A);if(x.__webglInit===void 0)return;let F=A.source,et=g.get(F);if(et){let $=et[x.__cacheKey];$.usedTimes--,$.usedTimes===0&&G(A),Object.keys(et).length===0&&g.delete(F)}n.remove(A)}function G(A){let x=n.get(A);i.deleteTexture(x.__webglTexture);let F=A.source,et=g.get(F);delete et[x.__cacheKey],a.memory.textures--}function j(A){let x=n.get(A);x.__depthDisposeCallback&&x.__depthDisposeCallback();let F=A.depthTexture;if(F&&F.renderTarget===A&&D(F),A.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(x.__webglFramebuffer[$]))for(let ot=0;ot<x.__webglFramebuffer[$].length;ot++)i.deleteFramebuffer(x.__webglFramebuffer[$][ot]);else i.deleteFramebuffer(x.__webglFramebuffer[$]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[$])}else{if(Array.isArray(x.__webglFramebuffer))for(let $=0;$<x.__webglFramebuffer.length;$++)i.deleteFramebuffer(x.__webglFramebuffer[$]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let $=0;$<x.__webglColorRenderbuffer.length;$++)x.__webglColorRenderbuffer[$]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[$]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let et=A.textures;for(let $=0,ot=et.length;$<ot;$++){let ht=n.get(et[$]);ht.__webglTexture&&(i.deleteTexture(ht.__webglTexture),a.memory.textures--),n.remove(et[$])}n.remove(A)}let q=0;function C(){q=0}function Z(){return q}function tt(A){q=A}function pt(){let A=q;return A>=s.maxTextures&&Dt("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),q+=1,A}function V(A){let x=[];return x.push(A.wrapS),x.push(A.wrapT),x.push(A.wrapR||0),x.push(A.magFilter),x.push(A.minFilter),x.push(A.anisotropy),x.push(A.internalFormat),x.push(A.format),x.push(A.type),x.push(A.generateMipmaps),x.push(A.mipmapsAutoUpdate),x.push(A.premultiplyAlpha),x.push(A.flipY),x.push(A.unpackAlignment),x.push(A.colorSpace),x.join()}function st(A,x){let F=n.get(A);if(A.isVideoTexture&&pe(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&F.__version!==A.version){let et=A.image;if(et===null)Dt("WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)Dt("WebGLRenderer: Texture marked for update but image is incomplete");else{le(F,A,x);return}}else A.isExternalTexture&&(F.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,F.__webglTexture,i.TEXTURE0+x)}function ft(A,x){let F=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&F.__version!==A.version){le(F,A,x);return}else A.isExternalTexture&&(F.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,F.__webglTexture,i.TEXTURE0+x)}function gt(A,x){let F=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&F.__version!==A.version){le(F,A,x);return}e.bindTexture(i.TEXTURE_3D,F.__webglTexture,i.TEXTURE0+x)}function at(A,x){let F=n.get(A);if(A.version>0&&F.__version!==A.version){ke(F,A,x);return}e.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+x)}let Et={[vr]:i.REPEAT,[un]:i.CLAMP_TO_EDGE,[yr]:i.MIRRORED_REPEAT},ae={[oe]:i.NEAREST,[Hr]:i.NEAREST_MIPMAP_NEAREST,[Io]:i.NEAREST_MIPMAP_LINEAR,[Pe]:i.LINEAR,[mc]:i.LINEAR_MIPMAP_NEAREST,[li]:i.LINEAR_MIPMAP_LINEAR},Rt={[vc]:i.NEVER,[zo]:i.ALWAYS,[yc]:i.LESS,[Oo]:i.LEQUAL,[Mc]:i.EQUAL,[Bo]:i.GEQUAL,[Sc]:i.GREATER,[bc]:i.NOTEQUAL};function Yt(A,x){let F=x.magFilter,et=x.minFilter;if(x.type===ze&&x.format!==pn&&x.format!==vn&&t.has("OES_texture_float_linear")===!1&&((F!==oe||et!==oe&&et!==Hr)&&dn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),F=oe,et=et!==oe&&et!==Pe&&x.mipmaps.length>0?Hr:oe),i.texParameteri(A,i.TEXTURE_WRAP_S,Et[x.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,Et[x.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,Et[x.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,ae[F]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,ae[et]),x.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,Rt[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===oe||x.minFilter!==Io&&x.minFilter!==li||x.type===ze&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let $=t.get("EXT_texture_filter_anisotropic");i.texParameterf(A,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function Qt(A,x){let F=!1;A.__webglInit===void 0&&(A.__webglInit=!0,x.addEventListener("dispose",U),N(x));let et=x.source,$=g.get(et);$===void 0&&($={},g.set(et,$));let ot=V(x);if(ot!==A.__cacheKey){$[ot]===void 0&&($[ot]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,F=!0),$[ot].usedTimes++;let ht=$[A.__cacheKey];ht!==void 0&&($[A.__cacheKey].usedTimes--,ht.usedTimes===0&&G(x)),A.__cacheKey=ot,A.__webglTexture=$[ot].texture}return F}function Ht(A,x,F){return Math.floor(Math.floor(A/F)/x)}function ve(A,x,F,et){let ot=A.updateRanges;if(ot.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,F,et,x.data);else{ot.sort((Mt,w)=>Mt.start-w.start);let ht=0;for(let Mt=1;Mt<ot.length;Mt++){let w=ot[ht],Y=ot[Mt],nt=w.start+w.count,rt=Ht(Y.start,x.width,4),mt=Ht(w.start,x.width,4);Y.start<=nt+1&&rt===mt&&Ht(Y.start+Y.count-1,x.width,4)===rt?w.count=Math.max(w.count,Y.start+Y.count-w.start):(++ht,ot[ht]=Y)}ot.length=ht+1;let K=e.getParameter(i.UNPACK_ROW_LENGTH),J=e.getParameter(i.UNPACK_SKIP_PIXELS),lt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let Mt=0,w=ot.length;Mt<w;Mt++){let Y=ot[Mt],nt=Math.floor(Y.start/4),rt=Math.ceil(Y.count/4),mt=nt%x.width,_t=Math.floor(nt/x.width),Pt=rt,it=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,mt),e.pixelStorei(i.UNPACK_SKIP_ROWS,_t),e.texSubImage2D(i.TEXTURE_2D,0,mt,_t,Pt,it,F,et,x.data)}A.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,K),e.pixelStorei(i.UNPACK_SKIP_PIXELS,J),e.pixelStorei(i.UNPACK_SKIP_ROWS,lt)}}function le(A,x,F){let et=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(et=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(et=i.TEXTURE_3D);let $=Qt(A,x),ot=x.source;e.bindTexture(et,A.__webglTexture,i.TEXTURE0+F);let ht=n.get(ot);if(ot.version!==ht.__version||$===!0){if(e.activeTexture(i.TEXTURE0+F),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let it=Xt.getPrimaries(Xt.workingColorSpace),Bt=x.colorSpace===Dn?null:Xt.getPrimaries(x.colorSpace),Tt=x.colorSpace===Dn||it===Bt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt)}e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment);let J=S(x.image,!1,s.maxTextureSize);J=It(x,J);let lt=r.convert(x.format,x.colorSpace),Mt=r.convert(x.type),w=y(x.internalFormat,lt,Mt,x.normalized,x.colorSpace,x.isVideoTexture);Yt(et,x);let Y,nt=x.mipmaps,rt=x.isVideoTexture!==!0,mt=ht.__version===void 0||$===!0,_t=ot.dataReady,Pt=M(x,J);if(x.isDepthTexture)w=d(x.format===vn,x.type),mt&&(rt?e.texStorage2D(i.TEXTURE_2D,1,w,J.width,J.height):e.texImage2D(i.TEXTURE_2D,0,w,J.width,J.height,0,lt,Mt,null));else if(x.isDataTexture)if(nt.length>0){rt&&mt&&e.texStorage2D(i.TEXTURE_2D,Pt,w,nt[0].width,nt[0].height);for(let it=0,Bt=nt.length;it<Bt;it++)Y=nt[it],rt?_t&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,Y.width,Y.height,lt,Mt,Y.data):e.texImage2D(i.TEXTURE_2D,it,w,Y.width,Y.height,0,lt,Mt,Y.data);x.generateMipmaps=!1}else rt?(mt&&e.texStorage2D(i.TEXTURE_2D,Pt,w,J.width,J.height),_t&&ve(x,J,lt,Mt)):e.texImage2D(i.TEXTURE_2D,0,w,J.width,J.height,0,lt,Mt,J.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){rt&&mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Pt,w,nt[0].width,nt[0].height,J.depth);for(let it=0,Bt=nt.length;it<Bt;it++)if(Y=nt[it],x.format!==on)if(lt!==null)if(rt){if(_t)if(x.layerUpdates.size>0){let Tt=qo(Y.width,Y.height,x.format,x.type);for(let xt of x.layerUpdates){let zt=Y.data.subarray(xt*Tt/Y.data.BYTES_PER_ELEMENT,(xt+1)*Tt/Y.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,xt,Y.width,Y.height,1,lt,zt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,Y.width,Y.height,J.depth,lt,Y.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,it,w,Y.width,Y.height,J.depth,0,Y.data,0,0);else Dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else rt?_t&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,Y.width,Y.height,J.depth,lt,Mt,Y.data):e.texImage3D(i.TEXTURE_2D_ARRAY,it,w,Y.width,Y.height,J.depth,0,lt,Mt,Y.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{rt&&mt&&e.texStorage2D(i.TEXTURE_2D,Pt,w,nt[0].width,nt[0].height);for(let it=0,Bt=nt.length;it<Bt;it++)Y=nt[it],x.format!==on?lt!==null?rt?_t&&e.compressedTexSubImage2D(i.TEXTURE_2D,it,0,0,Y.width,Y.height,lt,Y.data):e.compressedTexImage2D(i.TEXTURE_2D,it,w,Y.width,Y.height,0,Y.data):Dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):rt?_t&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,Y.width,Y.height,lt,Mt,Y.data):e.texImage2D(i.TEXTURE_2D,it,w,Y.width,Y.height,0,lt,Mt,Y.data)}else if(x.isDataArrayTexture)if(rt){if(mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Pt,w,J.width,J.height,J.depth),_t)if(x.layerUpdates.size>0){let it=qo(J.width,J.height,x.format,x.type);for(let Bt of x.layerUpdates){let Tt=J.data.subarray(Bt*it/J.data.BYTES_PER_ELEMENT,(Bt+1)*it/J.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Bt,J.width,J.height,1,lt,Mt,Tt)}x.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,lt,Mt,J.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,w,J.width,J.height,J.depth,0,lt,Mt,J.data);else if(x.isData3DTexture)rt?(mt&&e.texStorage3D(i.TEXTURE_3D,Pt,w,J.width,J.height,J.depth),_t&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,lt,Mt,J.data)):e.texImage3D(i.TEXTURE_3D,0,w,J.width,J.height,J.depth,0,lt,Mt,J.data);else if(x.isFramebufferTexture){if(mt)if(rt)e.texStorage2D(i.TEXTURE_2D,Pt,w,J.width,J.height);else{let it=J.width,Bt=J.height;for(let Tt=0;Tt<Pt;Tt++)e.texImage2D(i.TEXTURE_2D,Tt,w,it,Bt,0,lt,Mt,null),it>>=1,Bt>>=1}}else if(x.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let it=i.canvas;if(it.getAttribute("content")!=="drawable"&&it.setAttribute("content","drawable"),J.hasAttribute("drawable")||J.setAttribute("drawable",""),J.parentNode!==it){it.appendChild(J),p.add(x),it.onpaint=zt=>{let de=zt.changedElements;for(let Je of p)de.includes(Je.image)&&(Je.needsUpdate=!0)},it.requestPaint();return}let Bt;try{Bt=it.getElementImageDefaultSize(J)}catch(zt){if(zt.name!=="InvalidStateError")throw zt;it.requestPaint();return}let Tt=Math.ceil(Bt.width),xt=Math.ceil(Bt.height);if(Tt===0||xt===0)return;(mt||A.__width!==Tt||A.__height!==xt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Tt,xt,0,i.RGBA,i.UNSIGNED_BYTE,null),A.__width=Tt,A.__height=xt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,J,{width:Tt,height:xt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(nt.length>0){if(rt&&mt){let it=Ft(nt[0]);e.texStorage2D(i.TEXTURE_2D,Pt,w,it.width,it.height)}for(let it=0,Bt=nt.length;it<Bt;it++)Y=nt[it],rt?_t&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,lt,Mt,Y):e.texImage2D(i.TEXTURE_2D,it,w,lt,Mt,Y);x.generateMipmaps=!1}else if(rt){if(mt){let it=Ft(J);e.texStorage2D(i.TEXTURE_2D,Pt,w,it.width,it.height)}_t&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,lt,Mt,J)}else e.texImage2D(i.TEXTURE_2D,0,w,lt,Mt,J);R(x)&&x.mipmapsAutoUpdate===!0&&T(et),ht.__version=ot.version,x.onUpdate&&x.onUpdate(x)}A.__version=x.version}function ke(A,x,F){if(x.image.length!==6)return;let et=Qt(A,x),$=x.source;e.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+F);let ot=n.get($);if($.version!==ot.__version||et===!0){e.activeTexture(i.TEXTURE0+F);let ht=Xt.getPrimaries(Xt.workingColorSpace),K=x.colorSpace===Dn?null:Xt.getPrimaries(x.colorSpace),J=x.colorSpace===Dn||ht===K?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let lt=x.isCompressedTexture||x.image[0].isCompressedTexture,Mt=x.image[0]&&x.image[0].isDataTexture,w=[];for(let xt=0;xt<6;xt++)!lt&&!Mt?w[xt]=S(x.image[xt],!0,s.maxCubemapSize):w[xt]=Mt?x.image[xt].image:x.image[xt],w[xt]=It(x,w[xt]);let Y=w[0],nt=r.convert(x.format,x.colorSpace),rt=r.convert(x.type),mt=y(x.internalFormat,nt,rt,x.normalized,x.colorSpace),_t=x.isVideoTexture!==!0,Pt=ot.__version===void 0||et===!0,it=$.dataReady,Bt=M(x,Y);Yt(i.TEXTURE_CUBE_MAP,x);let Tt;if(x.isDepthTexture){if(mt=d(x.format===vn,x.type),Pt)if(_t)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,mt,Y.width,Y.height);else for(let xt=0;xt<6;xt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,mt,Y.width,Y.height,0,nt,rt,null)}else if(lt){_t&&Pt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Bt,mt,Y.width,Y.height);for(let xt=0;xt<6;xt++){Tt=w[xt].mipmaps;for(let zt=0;zt<Tt.length;zt++){let de=Tt[zt];x.format!==on?nt!==null?_t?it&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,zt,0,0,de.width,de.height,nt,de.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,zt,mt,de.width,de.height,0,de.data):Dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):_t?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,zt,0,0,de.width,de.height,nt,rt,de.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,zt,mt,de.width,de.height,0,nt,rt,de.data)}}}else{if(Tt=x.mipmaps,_t&&Pt){Tt.length>0&&Bt++;let xt=Ft(w[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Bt,mt,xt.width,xt.height)}for(let xt=0;xt<6;xt++)if(Mt){_t?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,w[xt].width,w[xt].height,nt,rt,w[xt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,mt,w[xt].width,w[xt].height,0,nt,rt,w[xt].data);for(let zt=0;zt<Tt.length;zt++){let Je=Tt[zt].image[xt].image;_t?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,zt+1,0,0,Je.width,Je.height,nt,rt,Je.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,zt+1,mt,Je.width,Je.height,0,nt,rt,Je.data)}}else{_t?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,nt,rt,w[xt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,mt,nt,rt,w[xt]);for(let zt=0;zt<Tt.length;zt++){let de=Tt[zt];_t?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,zt+1,0,0,nt,rt,de.image[xt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,zt+1,mt,nt,rt,de.image[xt])}}}R(x)&&x.mipmapsAutoUpdate===!0&&T(i.TEXTURE_CUBE_MAP),ot.__version=$.version,x.onUpdate&&x.onUpdate(x)}A.__version=x.version}function ie(A,x,F,et,$,ot){let ht=r.convert(F.format,F.colorSpace),K=r.convert(F.type),J=y(F.internalFormat,ht,K,F.normalized,F.colorSpace),lt=n.get(x),Mt=n.get(F);if(Mt.__renderTarget=x,!lt.__hasExternalTextures){let w=Math.max(1,x.width>>ot),Y=Math.max(1,x.height>>ot);$===i.TEXTURE_3D||$===i.TEXTURE_2D_ARRAY?e.texImage3D($,ot,J,w,Y,x.depth,0,ht,K,null):e.texImage2D($,ot,J,w,Y,0,ht,K,null)}e.bindFramebuffer(i.FRAMEBUFFER,A),ct(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,et,$,Mt.__webglTexture,0,re(x)):($===i.TEXTURE_2D||$>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,et,$,Mt.__webglTexture,ot),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ke(A,x,F){if(i.bindRenderbuffer(i.RENDERBUFFER,A),x.depthBuffer){let et=x.depthTexture,$=et&&et.isDepthTexture?et.type:null,ot=d(x.stencilBuffer,$),ht=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ct(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,re(x),ot,x.width,x.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,re(x),ot,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,ot,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ht,i.RENDERBUFFER,A)}else{let et=x.textures;for(let $=0;$<et.length;$++){let ot=et[$],ht=r.convert(ot.format,ot.colorSpace),K=r.convert(ot.type),J=y(ot.internalFormat,ht,K,ot.normalized,ot.colorSpace);ct(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,re(x),J,x.width,x.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,re(x),J,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,J,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ye(A,x,F){let et=x.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,A),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let $=n.get(x.depthTexture);$.__renderTarget=x;let ot=et?x.depthTexture.image[0]:x.depthTexture.image;(!$.__webglTexture||ot.width!==x.width||ot.height!==x.height)&&(ot.width=x.width,ot.height=x.height,x.depthTexture.needsUpdate=!0),et?at(x.depthTexture,0):st(x.depthTexture,0);let ht=$.__webglTexture,K=re(x),J=et?i.TEXTURE_CUBE_MAP_POSITIVE_X+F:i.TEXTURE_2D,lt=x.depthTexture.format===vn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(x.depthTexture.format===pn)ct(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,lt,J,ht,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,lt,J,ht,0);else if(x.depthTexture.format===vn)ct(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,lt,J,ht,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,lt,J,ht,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ne(A){let x=n.get(A),F=A.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==A.depthTexture){let et=A.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),et){let $=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,et.removeEventListener("dispose",$)};et.addEventListener("dispose",$),x.__depthDisposeCallback=$}x.__boundDepthTexture=et}if(A.depthTexture&&!x.__autoAllocateDepthBuffer)if(F)for(let et=0;et<6;et++)ye(x.__webglFramebuffer[et],A,et);else A.texture.mipmaps.length>0?ye(x.__webglFramebuffer[0],A,0):ye(x.__webglFramebuffer,A,0);else if(F){x.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[et]),x.__webglDepthbuffer[et]===void 0)x.__webglDepthbuffer[et]=i.createRenderbuffer(),Ke(x.__webglDepthbuffer[et],A,!1);else{let $=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=x.__webglDepthbuffer[et];i.bindRenderbuffer(i.RENDERBUFFER,ot),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,ot)}}else if(A.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),Ke(x.__webglDepthbuffer,A,!1);else{let $=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ot),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,ot)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ve(A,x,F){let et=n.get(A);x!==void 0&&ie(et.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),F!==void 0&&Ne(A)}function Ge(A){let x=A.texture,F=n.get(A),et=n.get(x);A.addEventListener("dispose",W),N(A);let $=A.textures,ot=A.isWebGLCubeRenderTarget===!0,ht=$.length>1;if(ht||(et.__webglTexture===void 0&&(et.__webglTexture=i.createTexture()),et.__version=x.version,a.memory.textures++),ot){F.__webglFramebuffer=[];for(let K=0;K<6;K++)if(x.mipmaps.length>0){F.__webglFramebuffer[K]=[];for(let J=0;J<x.mipmaps.length;J++)F.__webglFramebuffer[K][J]=i.createFramebuffer()}else F.__webglFramebuffer[K]=i.createFramebuffer()}else{if(x.mipmaps.length>0){F.__webglFramebuffer=[];for(let K=0;K<x.mipmaps.length;K++)F.__webglFramebuffer[K]=i.createFramebuffer()}else F.__webglFramebuffer=i.createFramebuffer();if(ht)for(let K=0,J=$.length;K<J;K++){let lt=n.get($[K]);lt.__webglTexture===void 0&&(lt.__webglTexture=i.createTexture(),a.memory.textures++)}if(A.samples>0&&ct(A)===!1){F.__webglMultisampledFramebuffer=i.createFramebuffer(),F.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let K=0;K<$.length;K++){let J=$[K];F.__webglColorRenderbuffer[K]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,F.__webglColorRenderbuffer[K]);let lt=r.convert(J.format,J.colorSpace),Mt=r.convert(J.type),w=y(J.internalFormat,lt,Mt,J.normalized,J.colorSpace,A.isXRRenderTarget===!0),Y=re(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,Y,w,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.RENDERBUFFER,F.__webglColorRenderbuffer[K])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(F.__webglDepthRenderbuffer=i.createRenderbuffer(),Ke(F.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ot){e.bindTexture(i.TEXTURE_CUBE_MAP,et.__webglTexture),Yt(i.TEXTURE_CUBE_MAP,x);for(let K=0;K<6;K++)if(x.mipmaps.length>0)for(let J=0;J<x.mipmaps.length;J++)ie(F.__webglFramebuffer[K][J],A,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,J);else ie(F.__webglFramebuffer[K],A,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);R(x)?T(i.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}else if(ht){for(let K=0,J=$.length;K<J;K++){let lt=$[K],Mt=n.get(lt),w=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(w=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(w,Mt.__webglTexture),Yt(w,lt),ie(F.__webglFramebuffer,A,lt,i.COLOR_ATTACHMENT0+K,w,0),R(lt)&&T(w)}e.unbindTexture()}else{let K=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(K=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(K,et.__webglTexture),Yt(K,x),x.mipmaps.length>0)for(let J=0;J<x.mipmaps.length;J++)ie(F.__webglFramebuffer[J],A,x,i.COLOR_ATTACHMENT0,K,J);else ie(F.__webglFramebuffer,A,x,i.COLOR_ATTACHMENT0,K,0);R(x)?T(K):x.mipmaps.length>0&&i.texParameteri(K,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}A.depthBuffer&&Ne(A)}function L(A){let x=A.textures;for(let F=0,et=x.length;F<et;F++){let $=x[F];if(R($)&&$.mipmapsAutoUpdate===!0){let ot=E(A),ht=n.get($).__webglTexture;e.bindTexture(ot,ht),T(ot),e.unbindTexture()}}}let He=[];function se(A){if(A.samples>0){if(ct(A)===!1){let x=A.textures,F=A.width,et=A.height,$=i.COLOR_BUFFER_BIT,ot=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ht=n.get(A),K=x.length>1;if(K)for(let lt=0;lt<x.length;lt++)e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ht.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ht.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ht.__webglFramebuffer);for(let lt=0;lt<x.length;lt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&($|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&($|=i.STENCIL_BUFFER_BIT)),K){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ht.__webglColorRenderbuffer[lt]);let Mt=n.get(x[lt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Mt,0)}i.blitFramebuffer(0,0,F,et,0,0,F,et,$,i.NEAREST),l===!0&&(He.length=0,He.push(i.COLOR_ATTACHMENT0+lt),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&He.push(ot),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,He))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),K)for(let lt=0;lt<x.length;lt++){e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.RENDERBUFFER,ht.__webglColorRenderbuffer[lt]);let Mt=n.get(x[lt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.TEXTURE_2D,Mt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ht.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let x=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function re(A){return Math.min(s.maxSamples,A.samples)}function ct(A){let x=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function pe(A){let x=a.render.frame;h.get(A)!==x&&(h.set(A,x),A.update())}function It(A,x){let F=A.colorSpace,et=A.format,$=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||F!==Qi&&F!==Dn&&(Xt.getTransfer(F)===Kt?(et!==on||$!==De)&&Dt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ct("WebGLTextures: Unsupported texture color space:",F)),x}function Ft(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=pt,this.resetTextureUnits=C,this.getTextureUnits=Z,this.setTextureUnits=tt,this.setTexture2D=st,this.setTexture2DArray=ft,this.setTexture3D=gt,this.setTextureCube=at,this.rebindTextures=Ve,this.setupRenderTarget=Ge,this.updateRenderTargetMipmap=L,this.updateMultisampleRenderTarget=se,this.setupDepthRenderbuffer=Ne,this.setupFrameBufferTexture=ie,this.useMultisampledRTT=ct,this.dispose=X}function Hm(i,t){function e(n,s=Dn){let r,a=Xt.getTransfer(s);if(n===De)return i.UNSIGNED_BYTE;if(n===Xr)return i.UNSIGNED_SHORT_4_4_4_4;if(n===qr)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Do)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===No)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Po)return i.BYTE;if(n===Lo)return i.SHORT;if(n===zi)return i.UNSIGNED_SHORT;if(n===Wr)return i.INT;if(n===rn)return i.UNSIGNED_INT;if(n===ze)return i.FLOAT;if(n===an)return i.HALF_FLOAT;if(n===Uo)return i.ALPHA;if(n===Fo)return i.RGB;if(n===on)return i.RGBA;if(n===pn)return i.DEPTH_COMPONENT;if(n===vn)return i.DEPTH_STENCIL;if(n===Yr)return i.RED;if(n===Zr)return i.RED_INTEGER;if(n===Zn)return i.RG;if(n===Kr)return i.RG_INTEGER;if(n===Jr)return i.RGBA_INTEGER;if(n===As||n===Ts||n===Es||n===ws)if(a===Kt)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===As)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ts)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Es)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ws)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===As)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ts)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Es)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ws)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===$r||n===Qr||n===jr||n===ta)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===$r)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Qr)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===jr)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ta)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ea||n===na||n===ia||n===sa||n===ra||n===Rs||n===aa)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ea||n===na)return a===Kt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ia)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===sa)return r.COMPRESSED_R11_EAC;if(n===ra)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Rs)return r.COMPRESSED_RG11_EAC;if(n===aa)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===oa||n===la||n===ca||n===ha||n===ua||n===da||n===fa||n===pa||n===ma||n===ga||n===_a||n===xa||n===va||n===ya)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===oa)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===la)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ca)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ha)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ua)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===da)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===fa)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===pa)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ma)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ga)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===_a)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===xa)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===va)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ya)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ma||n===Sa||n===ba)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ma)return a===Kt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Sa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ba)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Aa||n===Ta||n===Cs||n===Ea)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Aa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ta)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Cs)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ea)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ci?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Wm=`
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

}`,nl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new us(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ye({vertexShader:Wm,fragmentShader:Xm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ue(new ri(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},il=class extends mn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,p=null,u=null,g=null,_=null,b=typeof XRWebGLBinding<"u",m=new nl,f={},S=e.getContextAttributes(),R=null,T=null,E=[],y=[],d=new Nt,M=null,N=null,I=new Ie;I.viewport=new te;let U=new Ie;U.viewport=new te;let W=[I,U],D=new Gr,k=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let st=E[V];return st===void 0&&(st=new Ni,E[V]=st),st.getTargetRaySpace()},this.getControllerGrip=function(V){let st=E[V];return st===void 0&&(st=new Ni,E[V]=st),st.getGripSpace()},this.getHand=function(V){let st=E[V];return st===void 0&&(st=new Ni,E[V]=st),st.getHandSpace()};function Q(V){let st=y.indexOf(V.inputSource);if(st===-1)return;let ft=E[st];ft!==void 0&&(ft.update(V.inputSource,V.frame,c||a),ft.dispatchEvent({type:V.type,data:V.inputSource}))}function G(){s.removeEventListener("select",Q),s.removeEventListener("selectstart",Q),s.removeEventListener("selectend",Q),s.removeEventListener("squeeze",Q),s.removeEventListener("squeezestart",Q),s.removeEventListener("squeezeend",Q),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",j);for(let V=0;V<E.length;V++){let st=y[V];st!==null&&(y[V]=null,E[V].disconnect(st))}k=null,X=null,m.reset();for(let V in f)delete f[V];if(t.setRenderTarget(R),g=null,u=null,p=null,s=null,T=null,pt.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(d.width,d.height,!1),N!==null){let V=N.camera;V.fov=N.fov,V.zoom=N.zoom,V.updateProjectionMatrix(),N=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){r=V,n.isPresenting===!0&&Dt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){o=V,n.isPresenting===!0&&Dt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(V){c=V},this.getBaseLayer=function(){return u!==null?u:g},this.getBinding=function(){return p===null&&b&&(p=new XRWebGLBinding(s,e)),p},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(V){if(s=V,s!==null){if(R=t.getRenderTarget(),s.addEventListener("select",Q),s.addEventListener("selectstart",Q),s.addEventListener("selectend",Q),s.addEventListener("squeeze",Q),s.addEventListener("squeezestart",Q),s.addEventListener("squeezeend",Q),s.addEventListener("end",G),s.addEventListener("inputsourceschange",j),S.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(d),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let ft=null,gt=null,at=null;S.depth&&(at=S.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ft=S.stencil?vn:pn,gt=S.stencil?ci:rn);let Et={colorFormat:e.RGBA8,depthFormat:at,scaleFactor:r};p=this.getBinding(),u=p.createProjectionLayer(Et),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),T=new Oe(u.textureWidth,u.textureHeight,{format:on,type:De,depthTexture:new Cn(u.textureWidth,u.textureHeight,gt,void 0,void 0,void 0,void 0,void 0,void 0,ft),stencilBuffer:S.stencil,colorSpace:t.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let ft={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,e,ft),s.updateRenderState({baseLayer:g}),t.setPixelRatio(1),t.setSize(g.framebufferWidth,g.framebufferHeight,!1),T=new Oe(g.framebufferWidth,g.framebufferHeight,{format:on,type:De,colorSpace:t.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),pt.setContext(s),pt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function j(V){for(let st=0;st<V.removed.length;st++){let ft=V.removed[st],gt=y.indexOf(ft);gt>=0&&(y[gt]=null,E[gt].disconnect(ft))}for(let st=0;st<V.added.length;st++){let ft=V.added[st],gt=y.indexOf(ft);if(gt===-1){for(let Et=0;Et<E.length;Et++)if(Et>=y.length){y.push(ft),gt=Et;break}else if(y[Et]===null){y[Et]=ft,gt=Et;break}if(gt===-1)break}let at=E[gt];at&&at.connect(ft)}}function q(V,st){st===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(st.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(s===null)return;let st=V.near,ft=V.far;m.texture!==null&&(m.depthNear>0&&(st=m.depthNear),m.depthFar>0&&(ft=m.depthFar)),D.near=U.near=I.near=st,D.far=U.far=I.far=ft,(k!==D.near||X!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),k=D.near,X=D.far),D.layers.mask=V.layers.mask|6,I.layers.mask=D.layers.mask&-5,U.layers.mask=D.layers.mask&-3;let gt=V.parent,at=D.cameras;q(D,gt);for(let Et=0;Et<at.length;Et++)q(at[Et],gt);D.projectionMatrix.copy(I.projectionMatrix),D.projectionMatrixInverse.copy(I.projectionMatrixInverse),N===null&&V.isPerspectiveCamera&&(N={camera:V,fov:V.fov,zoom:V.zoom}),C(V,D,gt)};function C(V,st,ft){ft===null?V.matrix.copy(st.matrixWorld):(V.matrix.copy(ft.matrixWorld),V.matrix.invert(),V.matrix.multiply(st.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(st.projectionMatrix),V.projectionMatrixInverse.copy(st.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=Sr*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(u===null&&g===null))return l},this.setFoveation=function(V){l=V,u!==null&&(u.fixedFoveation=V),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=V)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(V){return f[V]};let Z=null;function tt(V,st){if(h=st.getViewerPose(c||a),_=st,h!==null){let ft=h.views;g!==null&&(t.setRenderTargetFramebuffer(T,g.framebuffer),t.setRenderTarget(T));let gt=!1;ft.length!==D.cameras.length&&(D.cameras.length=0,gt=!0);for(let Rt=0;Rt<ft.length;Rt++){let Yt=ft[Rt],Qt=null;if(g!==null)Qt=g.getViewport(Yt);else{let ve=p.getViewSubImage(u,Yt);Qt=ve.viewport,Rt===0&&(t.setRenderTargetTextures(T,ve.colorTexture,ve.depthStencilTexture),t.setRenderTarget(T))}let Ht=W[Rt];Ht===void 0&&(Ht=new Ie,Ht.layers.enable(Rt),Ht.viewport=new te,W[Rt]=Ht),Ht.matrix.fromArray(Yt.transform.matrix),Ht.matrix.decompose(Ht.position,Ht.quaternion,Ht.scale),Ht.projectionMatrix.fromArray(Yt.projectionMatrix),Ht.projectionMatrixInverse.copy(Ht.projectionMatrix).invert(),Ht.viewport.set(Qt.x,Qt.y,Qt.width,Qt.height),Rt===0&&(D.matrix.copy(Ht.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),gt===!0&&D.cameras.push(Ht)}let at=s.enabledFeatures;if(at&&at.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){p=n.getBinding();let Rt=p.getDepthInformation(ft[0]);Rt&&Rt.isValid&&Rt.texture&&m.init(Rt,s.renderState)}if(at&&at.includes("camera-access")&&b){t.state.unbindTexture(),p=n.getBinding();for(let Rt=0;Rt<ft.length;Rt++){let Yt=ft[Rt].camera;if(Yt){let Qt=f[Yt];Qt||(Qt=new us,f[Yt]=Qt);let Ht=p.getCameraImage(Yt);Qt.sourceTexture=Ht}}}}for(let ft=0;ft<E.length;ft++){let gt=y[ft],at=E[ft];gt!==null&&at!==void 0&&at.update(gt,st,c||a)}Z&&Z(V,st),st.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:st}),_=null}let pt=new th;pt.setAnimationLoop(tt),this.setAnimationLoop=function(V){Z=V},this.dispose=function(){}}},qm=new Jt,hh=new Ut;hh.set(-1,0,0,0,1,0,0,0,1);function Ym(i,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,Ho(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,S,R,T){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?r(m,f):f.isMeshLambertMaterial?(r(m,f),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(r(m,f),p(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(r(m,f),u(m,f),f.isMeshPhysicalMaterial&&g(m,f,T)):f.isMeshMatcapMaterial?(r(m,f),_(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),b(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?l(m,f,S,R):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Me&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Me&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let S=t.get(f),R=S.envMap,T=S.envMapRotation;R&&(m.envMap.value=R,m.envMapRotation.value.setFromMatrix4(qm.makeRotationFromEuler(T)).transpose(),R.isCubeTexture&&R.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(hh),m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,S,R){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*S,m.scale.value=R*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function p(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function u(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function g(m,f,S){m.ior.value=f.ior,f.diffuseRoughness>0&&(m.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=f.diffuseRoughnessMap,e(f.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Me&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.retroreflectivity>0&&(m.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,f){f.matcap&&(m.matcap.value=f.matcap)}function b(m,f){let S=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Zm(i,t,e,n){let s={},r={};function a(S,R){let T=R.program;n.uniformBlockBinding(S,T,s[S.id])}function o(S,R){let T=s[S.id];T===void 0&&(_(S),T=l(S),s[S.id]=T,S.addEventListener("dispose",m));let E=R.program;n.updateUBOMapping(S,E);let y=t.render.frame;r[S.id]!==y&&(c(S),r[S.id]=y)}function l(S){let R=i.createBuffer(),T=S.__size,E=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,R),i.bufferData(i.UNIFORM_BUFFER,T,E),i.bindBuffer(i.UNIFORM_BUFFER,null),R}function c(S){let R=s[S.id],T=S.uniforms,E=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,R);for(let y=0,d=T.length;y<d;y++){let M=T[y];if(Array.isArray(M))for(let N=0,I=M.length;N<I;N++)h(M[N],y,N,E);else h(M,y,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(S,R,T,E){if(u(S,R,T,E)===!0){let y=S.__offset,d=S.value;if(Array.isArray(d)){let M=0;for(let N=0;N<d.length;N++){let I=d[N],U=b(I,!0);p(I,S.__data,M),M+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else p(d,S.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,y,S.__data)}}function p(S,R,T){typeof S=="number"||typeof S=="boolean"?R[T]=S:S.isMatrix3?(R[T]=S.elements[0],R[T+1]=S.elements[1],R[T+2]=S.elements[2],R[T+3]=0,R[T+4]=S.elements[3],R[T+5]=S.elements[4],R[T+6]=S.elements[5],R[T+7]=0,R[T+8]=S.elements[6],R[T+9]=S.elements[7],R[T+10]=S.elements[8],R[T+11]=0):ArrayBuffer.isView(S)?R.set(S.subarray(0,R.length-T),T):S.toArray(R,T)}function u(S,R,T,E){let y=S.value,d=R+"_"+T;if(Array.isArray(y)){E[d]===void 0&&(E[d]=[]);let M=E[d],N=!1;for(let I=0;I<y.length;I++)g(y[I],M,I)===!0&&(N=!0);return N}return g(y,E,d)}function g(S,R,T){if(R[T]===void 0)return typeof S=="number"||typeof S=="boolean"?R[T]=S:ArrayBuffer.isView(S)?R[T]=S.slice():R[T]=S.clone(),!0;{let E=R[T];if(typeof S=="number"||typeof S=="boolean"){if(E!==S)return R[T]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(E.equals(S)===!1)return E.copy(S),!0}}return!1}function _(S){let R=S.uniforms,T=0,E=16;for(let d=0,M=R.length;d<M;d++){let N=Array.isArray(R[d])?R[d]:[R[d]];for(let I=0,U=N.length;I<U;I++){let W=N[I],D=Array.isArray(W.value)?W.value:[W.value],k=Array.isArray(R[d])||Array.isArray(W.value),X=T;for(let G=0,j=D.length;G<j;G++){let q=D[G],C=b(q,k),Z=T%E,tt=Z%C.boundary,pt=Z+tt;T+=tt,pt!==0&&E-pt<C.storage&&(T+=E-pt),G===0&&(X=T),T+=C.storage}let Q=W.type==="int"?Int32Array:W.type==="uint"?Uint32Array:Float32Array;W.__data=new Q((T-X)/Float32Array.BYTES_PER_ELEMENT),W.__offset=X}}let y=T%E;return y>0&&(T+=E-y),S.__size=T,S.__cache={},this}function b(S,R){let T={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(T.boundary=4,T.storage=4):S.isVector2?(T.boundary=8,T.storage=8):S.isVector3||S.isColor?(T.boundary=16,T.storage=12):S.isVector4?(T.boundary=16,T.storage=16):S.isMatrix3?(T.boundary=16,T.storage=48):S.isMatrix4?(T.boundary=16,T.storage=64):S.isTexture?Dt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(T.boundary=16,T.storage=S.byteLength):Dt("WebGLRenderer: Unsupported uniform value type.",S),R===!0&&(T.boundary=16,T.storage=Math.ceil(T.storage/16)*16),T}function m(S){let R=S.target;R.removeEventListener("dispose",m),i.deleteBuffer(s[R.id]),delete s[R.id],delete r[R.id]}function f(){for(let S in s)i.deleteBuffer(s[S]);s={},r={}}return{bind:a,update:o,dispose:f}}var Km=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),yn=null;function Jm(){return yn===null&&(yn=new rs(Km,16,16,Zn,an),yn.name="DFG_LUT",yn.minFilter=Pe,yn.magFilter=Pe,yn.wrapS=un,yn.wrapT=un,yn.generateMipmaps=!1,yn.needsUpdate=!0),yn}var Da=class{constructor(t={}){let{canvas:e=Tc(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:u=!1,outputBufferType:g=De}=t;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=a;let b=g,m=new Set([Jr,Kr,Zr]),f=new Set([De,rn,zi,ci,Xr,qr]),S=new Uint32Array(4),R=new Int32Array(4),T={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,y=null,d=[],M=[],N=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=xn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,U=!1,W=null,D=null,k=null,X=null;this._outputColorSpace=Ce;let Q=0,G=0,j=null,q=-1,C=null,Z=new te,tt=new te,pt=null,V=new Ot(0),st=0,ft=e.width,gt=e.height,at=1,Et=null,ae=null,Rt=new te(0,0,ft,gt),Yt=new te(0,0,ft,gt),Qt=!1,Ht=new Gn,ve=new Er,le=!1,ke=!1,ie=new Jt,Ke=new z,ye=new te,Ne={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ve=!1;function Ge(){return j===null?at:1}let L=n;function He(v,P){return e.getContext(v,P)}let se,re,ct,pe,It,Ft,A,x,F,et,$,ot,ht,K,J,lt,Mt,w,Y,nt,rt,mt,_t;try{let v={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:p};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Bt,!1),e.addEventListener("webglcontextrestored",Tt,!1),e.addEventListener("webglcontextcreationerror",xt,!1),L===null){let P="webgl2";if(L=He(P,v),L===null)throw He(P)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Pt()}catch(v){throw e.removeEventListener("webglcontextlost",Bt,!1),e.removeEventListener("webglcontextrestored",Tt,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),Ct("WebGLRenderer: "+v.message),v}function Pt(){se=new op(L),se.init(),rt=new Hm(L,se),re=new Jf(L,se,t,rt),ct=new Vm(L,se),re.reversedDepthBuffer&&u&&ct.buffers.depth.setReversed(!0),D=L.createFramebuffer(),k=L.createFramebuffer(),X=L.createFramebuffer(),pe=new hp(L),It=new wm,Ft=new Gm(L,se,ct,It,re,rt,pe),A=new ap(I),x=new lu(L),mt=new Zf(L,x),F=new lp(L,x,pe,mt),et=new dp(L,F,x,mt,pe),w=new up(L,re,Ft),J=new $f(It),$=new Em(I,A,se,re,mt,J),ot=new Ym(I,It),ht=new Cm,K=new Um(se),Mt=new Yf(I,A,ct,et,_,l),lt=new km(I,et,re),_t=new Zm(L,pe,re,ct),Y=new Kf(L,se,pe),nt=new cp(L,se,pe),pe.programs=$.programs,I.capabilities=re,I.extensions=se,I.properties=It,I.renderLists=ht,I.shadowMap=lt,I.state=ct,I.info=pe}b!==De&&(N=new pp(b,e.width,e.height,o,s,r));let it=new il(I,L);this.xr=it,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let v=se.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=se.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return at},this.setPixelRatio=function(v){v===void 0||v===at||(at=v,this.setSize(ft,gt,!1))},this.getSize=function(v){return v.set(ft,gt)},this.setSize=function(v,P,H=!0){if(it.isPresenting){Dt("WebGLRenderer: Can't change size while VR device is presenting.");return}ft=v,gt=P,e.width=Math.floor(v*at),e.height=Math.floor(P*at),H===!0&&(e.style.width=v+"px",e.style.height=P+"px"),N!==null&&N.setSize(e.width,e.height),this.setViewport(0,0,v,P)},this.getDrawingBufferSize=function(v){return v.set(ft*at,gt*at).floor()},this.setDrawingBufferSize=function(v,P,H){ft=v,gt=P,at=H,e.width=Math.floor(v*H),e.height=Math.floor(P*H),N!==null&&N.setSize(e.width,e.height),this.setViewport(0,0,v,P)},this.setEffects=function(v){if(b===De){Ct("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(v){for(let P=0;P<v.length;P++)if(v[P].isOutputPass===!0){Dt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(v||[])},this.getCurrentViewport=function(v){return v.copy(Z)},this.getViewport=function(v){return v.copy(Rt)},this.setViewport=function(v,P,H,O){v.isVector4?Rt.set(v.x,v.y,v.z,v.w):Rt.set(v,P,H,O),ct.viewport(Z.copy(Rt).multiplyScalar(Ge()).round())},this.getScissor=function(v){return v.copy(Yt)},this.setScissor=function(v,P,H,O){v.isVector4?Yt.set(v.x,v.y,v.z,v.w):Yt.set(v,P,H,O),ct.scissor(tt.copy(Yt).multiplyScalar(Ge()).round())},this.getScissorTest=function(){return Qt},this.setScissorTest=function(v){ct.setScissorTest(Qt=v)},this.setOpaqueSort=function(v){Et=v},this.setTransparentSort=function(v){ae=v},this.getClearColor=function(v){return v.copy(Mt.getClearColor())},this.setClearColor=function(){Mt.setClearColor(...arguments)},this.getClearAlpha=function(){return Mt.getClearAlpha()},this.setClearAlpha=function(){Mt.setClearAlpha(...arguments)},this.clear=function(v=!0,P=!0,H=!0){let O=0;if(v){let B=!1;if(j!==null){let ut=j.texture.format;B=m.has(ut)}if(B){let ut=j.texture.type,St=f.has(ut),dt=Mt.getClearColor(),yt=Mt.getClearAlpha(),wt=dt.r,Lt=dt.g,Wt=dt.b;St?(S[0]=wt,S[1]=Lt,S[2]=Wt,S[3]=yt,L.clearBufferuiv(L.COLOR,0,S)):(R[0]=wt,R[1]=Lt,R[2]=Wt,R[3]=yt,L.clearBufferiv(L.COLOR,0,R))}else O|=L.COLOR_BUFFER_BIT}P&&(O|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),H&&(O|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O!==0&&L.clear(O)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(v){v.setRenderer(this),W=v},this.dispose=function(){e.removeEventListener("webglcontextlost",Bt,!1),e.removeEventListener("webglcontextrestored",Tt,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),N!==null&&N.dispose(),Mt.dispose(),ht.dispose(),K.dispose(),Ft.dispose(),It.dispose(),A.dispose(),et.dispose(),F.dispose(),mt.dispose(),_t.dispose(),$.dispose(),it.dispose(),it.removeEventListener("sessionstart",rl),it.removeEventListener("sessionend",al),Kn.stop()};function Bt(v){v.preventDefault(),Vo("WebGLRenderer: Context Lost."),U=!0}function Tt(){Vo("WebGLRenderer: Context Restored."),U=!1;let v=pe.autoReset,P=lt.enabled,H=lt.autoUpdate,O=lt.needsUpdate,B=lt.type;Pt(),pe.autoReset=v,lt.enabled=P,lt.autoUpdate=H,lt.needsUpdate=O,lt.type=B}function xt(v){Ct("WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function zt(v){let P=v.target;P.removeEventListener("dispose",zt),de(P)}function de(v){Je(v),It.remove(v)}function Je(v){let P=It.get(v).programs;P!==void 0&&(P.forEach(function(H){$.releaseProgram(H)}),(v.isShaderMaterial||v.isNodeMaterial)&&$.releaseShaderCache(v))}this.renderBufferDirect=function(v,P,H,O,B,ut){P===null&&(P=Ne);let St=B.isMesh&&B.matrixWorld.determinantAffine()<0,dt=xh(v,P,H,O,B);ct.setMaterial(O,St);let yt=H.index,wt=1;if(O.wireframe===!0){if(yt=F.getWireframeAttribute(H),yt===void 0)return;wt=2}let Lt=H.drawRange,Wt=H.attributes.position,At=Lt.start*wt,Vt=(Lt.start+Lt.count)*wt;ut!==null&&(At=Math.max(At,ut.start*wt),Vt=Math.min(Vt,(ut.start+ut.count)*wt)),yt!==null?(At=Math.max(At,0),Vt=Math.min(Vt,yt.count)):Wt!=null&&(At=Math.max(At,0),Vt=Math.min(Vt,Wt.count));let ce=Vt-At;if(ce<0||ce===1/0)return;mt.setup(B,O,dt,H,yt);let jt,$t=Y;if(yt!==null&&(jt=x.get(yt),$t=nt,$t.setIndex(jt)),B.isMesh)O.wireframe===!0?(ct.setLineWidth(O.wireframeLinewidth*Ge()),$t.setMode(L.LINES)):$t.setMode(L.TRIANGLES);else if(B.isLine){let Se=O.linewidth;Se===void 0&&(Se=1),ct.setLineWidth(Se*Ge()),B.isLineSegments?$t.setMode(L.LINES):B.isLineLoop?$t.setMode(L.LINE_LOOP):$t.setMode(L.LINE_STRIP)}else B.isPoints?$t.setMode(L.POINTS):B.isSprite&&$t.setMode(L.TRIANGLES);if(B.isBatchedMesh)if(se.get("WEBGL_multi_draw"))$t.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let Se=B._multiDrawStarts,bt=B._multiDrawCounts,Re=B._multiDrawCount,Zt=yt?x.get(yt).bytesPerElement:1,Jn=It.get(O).currentProgram.getUniforms();for(let be=0;be<Re;be++)Jn.setValue(L,"_gl_DrawID",be),$t.render(Se[be]/Zt,bt[be])}else if(B.isInstancedMesh)$t.renderInstances(At,ce,B.count);else if(H.isInstancedBufferGeometry){let Se=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,bt=Math.min(H.instanceCount,Se);$t.renderInstances(At,ce,bt)}else $t.render(At,ce)};function sl(v,P,H,O){W!==null&&v.isNodeMaterial&&W.setObject(O,v),le===!0&&J.setState(v,H,!1),v.transparent===!0&&v.side===Ze&&v.forceSinglePass===!1?(v.side=Me,v.needsUpdate=!0,Wi(v,P,O),v.side=qn,v.needsUpdate=!0,Wi(v,P,O),v.side=Ze):Wi(v,P,O)}this.compile=function(v,P,H=null){H===null&&(H=v),W!==null&&W.renderStart(v,P,H),y=K.get(H),y.init(P),M.push(y),H.traverseVisible(function(B){B.isLight&&B.layers.test(P.layers)&&(y.pushLight(B),B.castShadow&&y.pushShadow(B))}),v!==H&&v.traverseVisible(function(B){B.isLight&&B.layers.test(P.layers)&&(y.pushLight(B),B.castShadow&&y.pushShadow(B))}),y.setupLights(),W!==null&&W.updateLights(y.state.lightsArray),ke=this.localClippingEnabled,le=J.init(this.clippingPlanes,ke),le===!0&&J.setGlobalState(this.clippingPlanes,P),W!==null&&lt.render(y.state.shadowsArray,H,P);let O=new Set;return v.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let ut=B.material;if(ut)if(Array.isArray(ut))for(let St=0;St<ut.length;St++){let dt=ut[St];sl(dt,H,P,B),O.add(dt)}else sl(ut,H,P,B),O.add(ut)}),y=M.pop(),W!==null&&W.renderEnd(),O},this.compileAsync=function(v,P,H=null){let O=this.compile(v,P,H);return new Promise(B=>{function ut(){if(O.forEach(function(St){let yt=It.get(St).currentProgram;(yt===void 0||yt.isReady())&&O.delete(St)}),O.size===0){B(v);return}setTimeout(ut,10)}se.get("KHR_parallel_shader_compile")!==null?ut():setTimeout(ut,10)})};let Fa=null;function gh(v){Fa&&Fa(v)}function rl(){Kn.stop()}function al(){Kn.start()}let Kn=new th;Kn.setAnimationLoop(gh),typeof self<"u"&&Kn.setContext(self),this.setAnimationLoop=function(v){Fa=v,it.setAnimationLoop(v),v===null?Kn.stop():Kn.start()},it.addEventListener("sessionstart",rl),it.addEventListener("sessionend",al),this.render=function(v,P){if(P!==void 0&&P.isCamera!==!0){Ct("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;W!==null&&W.renderStart(v,P);let H=it.enabled===!0&&it.isPresenting===!0,O=N!==null&&(j===null||H)&&N.begin(I,j);if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(it.cameraAutoUpdate===!0&&it.updateCamera(P),P=it.getCamera()),v.isScene===!0&&v.onBeforeRender(I,v,P,j),y=K.get(v,M.length),y.init(P),y.state.textureUnits=Ft.getTextureUnits(),M.push(y),ie.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),P.isArrayCamera?ve.setFromArrayCamera(P):Ht.setFromProjectionMatrix(ie,Xe,P.reversedDepth),ke=this.localClippingEnabled,le=J.init(this.clippingPlanes,ke),E=ht.get(v,d.length),E.init(),d.push(E),this.info.render.frame++,it.enabled===!0&&it.isPresenting===!0){let St=I.xr.getDepthSensingMesh();St!==null&&Oa(St,P,-1/0,I.sortObjects)}Oa(v,P,0,I.sortObjects),E.finish(),W!==null&&W.updateLights(y.state.lightsArray),I.sortObjects===!0&&E.sort(Et,ae),Ve=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,Ve&&Mt.addToRenderList(E,v),this.info.autoReset===!0&&this.info.reset(),le===!0&&J.beginShadows();let B=y.state.shadowsArray;if(lt.render(B,v,P),le===!0&&J.endShadows(),(O&&N.hasRenderPass())===!1){let St=E.opaque,dt=E.transmissive;if(y.setupLights(),P.isArrayCamera){let yt=P.cameras;if(dt.length>0)for(let wt=0,Lt=yt.length;wt<Lt;wt++){let Wt=yt[wt];ll(St,dt,v,Wt)}Ve&&Mt.render(v);for(let wt=0,Lt=yt.length;wt<Lt;wt++){let Wt=yt[wt];ol(E,v,Wt,Wt.viewport)}}else dt.length>0&&ll(St,dt,v,P),Ve&&Mt.render(v),ol(E,v,P)}j!==null&&G===0&&(Ft.updateMultisampleRenderTarget(j),Ft.updateRenderTargetMipmap(j)),O&&N.end(I),v.isScene===!0&&v.onAfterRender(I,v,P),mt.resetDefaultState(),q=-1,C=null,M.pop(),M.length>0?(y=M[M.length-1],Ft.setTextureUnits(y.state.textureUnits),le===!0&&J.setGlobalState(I.clippingPlanes,y.state.camera)):y=null,d.pop(),d.length>0?E=d[d.length-1]:E=null,W!==null&&W.renderEnd()};function Oa(v,P,H,O){if(v.visible===!1)return;if(v.layers.test(P.layers)){if(v.isGroup)H=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(P);else if(v.isLight)y.pushLight(v),v.castShadow&&y.pushShadow(v);else if(v.isSprite){let St=P.isArrayCamera?ve:Ht;if(!v.frustumCulled||v.intersectsFrustum(St)){O&&ye.setFromMatrixPosition(v.matrixWorld).applyMatrix4(ie);let dt=et.update(v),yt=v.material;yt.visible&&E.push(v,dt,yt,H,ye.z,null,P)}}else if(v.isMesh||v.isLine||v.isPoints){let St=P.isArrayCamera?ve:Ht;if(!v.frustumCulled||v.intersectsFrustum(St)){let dt=et.update(v),yt=v.material;if(O&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),ye.copy(v.boundingSphere.center)):(dt.boundingSphere===null&&dt.computeBoundingSphere(),ye.copy(dt.boundingSphere.center)),ye.applyMatrix4(v.matrixWorld).applyMatrix4(ie)),Array.isArray(yt)){let wt=dt.groups;for(let Lt=0,Wt=wt.length;Lt<Wt;Lt++){let At=wt[Lt],Vt=yt[At.materialIndex];Vt&&Vt.visible&&E.push(v,dt,Vt,H,ye.z,At,P)}}else yt.visible&&E.push(v,dt,yt,H,ye.z,null,P)}}}let ut=v.children;for(let St=0,dt=ut.length;St<dt;St++)Oa(ut[St],P,H,O)}function ol(v,P,H,O){let{opaque:B,transmissive:ut,transparent:St}=v;y.setupLightsView(H),le===!0&&J.setGlobalState(I.clippingPlanes,H),O&&ct.viewport(Z.copy(O)),B.length>0&&Us(B,P,H),ut.length>0&&Us(ut,P,H),St.length>0&&Us(St,P,H),ct.buffers.depth.setTest(!0),ct.buffers.depth.setMask(!0),ct.buffers.color.setMask(!0),ct.setPolygonOffset(!1)}function ll(v,P,H,O){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[O.id]===void 0){let At=se.has("EXT_color_buffer_half_float")||se.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[O.id]=new Oe(1,1,{generateMipmaps:!0,type:At?an:De,minFilter:li,samples:Math.max(4,re.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Xt.workingColorSpace})}let ut=y.state.transmissionRenderTarget[O.id],St=O.viewport||Z;ut.setSize(St.z*I.transmissionResolutionScale,St.w*I.transmissionResolutionScale);let dt=I.getRenderTarget(),yt=I.getActiveCubeFace(),wt=I.getActiveMipmapLevel();I.setRenderTarget(ut),I.getClearColor(V),st=I.getClearAlpha(),st<1&&I.setClearColor(16777215,.5),I.clear(),Ve&&Mt.render(H);let Lt=I.toneMapping;I.toneMapping=xn;let Wt=O.viewport;if(O.viewport!==void 0&&(O.viewport=void 0),y.setupLightsView(O),le===!0&&J.setGlobalState(I.clippingPlanes,O),Us(v,H,O),Ft.updateMultisampleRenderTarget(ut),Ft.updateRenderTargetMipmap(ut),se.has("WEBGL_multisampled_render_to_texture")===!1){let At=!1;for(let Vt=0,ce=P.length;Vt<ce;Vt++){let jt=P[Vt],{object:$t,geometry:Se,material:bt,group:Re}=jt;if(bt.side===Ze&&$t.layers.test(O.layers)){let Zt=bt.side;bt.side=Me,bt.needsUpdate=!0,cl($t,H,O,Se,bt,Re),bt.side=Zt,bt.needsUpdate=!0,At=!0}}At===!0&&(Ft.updateMultisampleRenderTarget(ut),Ft.updateRenderTargetMipmap(ut))}I.setRenderTarget(dt,yt,wt),I.setClearColor(V,st),Wt!==void 0&&(O.viewport=Wt),I.toneMapping=Lt}function Us(v,P,H){let O=P.isScene===!0?P.overrideMaterial:null;for(let B=0,ut=v.length;B<ut;B++){let St=v[B],{object:dt,geometry:yt,group:wt}=St,Lt=St.material;Lt.allowOverride===!0&&O!==null&&(Lt=O),dt.layers.test(H.layers)&&cl(dt,P,H,yt,Lt,wt)}}function cl(v,P,H,O,B,ut){W!==null&&B.isNodeMaterial&&W.setObject(v,B),v.onBeforeRender(I,P,H,O,B,ut),v.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),B.onBeforeRender(I,P,H,O,v,ut),B.transparent===!0&&B.side===Ze&&B.forceSinglePass===!1?(B.side=Me,B.needsUpdate=!0,I.renderBufferDirect(H,P,O,B,v,ut),B.side=qn,B.needsUpdate=!0,I.renderBufferDirect(H,P,O,B,v,ut),B.side=Ze):I.renderBufferDirect(H,P,O,B,v,ut),v.onAfterRender(I,P,H,O,B,ut)}function hl(v){let P=0;for(let H of v)H.texture!==null&&P++;return P}function Wi(v,P,H){P.isScene!==!0&&(P=Ne);let O=It.get(v),B=y.state.lights,ut=y.state.shadowsArray,St=B.state.version,dt=$.getParameters(v,B.state,ut,P,H,y.state.lightProbeGridArray),yt=$.getProgramCacheKey(dt),wt=O.programs;O.environment=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?P.environment:null,O.fog=P.fog;let Lt=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap;O.envMap=A.get(v.envMap||O.environment,Lt),O.envMapRotation=O.environment!==null&&v.envMap===null?P.environmentRotation:v.envMapRotation,wt===void 0&&(v.addEventListener("dispose",zt),wt=new Map,O.programs=wt,O.programVariants=new Map);let Wt=wt.get(yt);if(Wt!==void 0){if(O.currentProgram===Wt&&O.lightsStateVersion===St)return dl(v,dt),Wt}else dt.uniforms=$.getUniforms(v),W!==null&&v.isNodeMaterial&&W.build(v,H,dt),v.onBeforeCompile(dt,I),Wt=$.acquireProgram(dt,yt),wt.set(yt,Wt),O.uniforms=dt.uniforms;let At=O.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(At.clippingPlanes=J.uniform),dl(v,dt),O.needsLights=yh(v),O.lightsStateVersion=St,O.needsLights&&(At.ambientLightColor.value=B.state.ambient,At.sunLights.value=B.state.sun,At.sunLightShadows.value=B.state.sunShadow,At.directionalLights.value=B.state.directional,At.directionalLightShadows.value=B.state.directionalShadow,At.spotLights.value=B.state.spot,At.spotLightShadows.value=B.state.spotShadow,At.rectAreaLights.value=B.state.rectArea,At.ltc_1.value=B.state.rectAreaLTC1,At.ltc_2.value=B.state.rectAreaLTC2,At.pointLights.value=B.state.point,At.pointLightShadows.value=B.state.pointShadow,At.hemisphereLights.value=B.state.hemi,At.sunShadowMatrix.value=B.state.sunShadowMatrix,At.sunShadowCascade.value=B.state.sunShadowCascade,At.directionalShadowMatrix.value=B.state.directionalShadowMatrix,At.spotLightMatrix.value=B.state.spotLightMatrix,At.spotLightMap.value=B.state.spotLightMap,At.pointShadowMatrix.value=B.state.pointShadowMatrix),O.numLightProbeGrids=hl(y.state.lightProbeGridArray),O.currentProgram=Wt,O.uniformsList=null,Wt}function _h(v,P,H,O,B){let ut=It.get(v),St=ut.currentProgram.id+","+O+","+B,dt=ut.programVariants.get(St);return dt===void 0?(dt=Wi(v,P,H),ut.programVariants.set(St,dt)):(ut.currentProgram=dt,ut.uniformsList=null,ut.outputColorSpace=O,ut.toneMapping=B),dt}function ul(v){if(v.uniformsList===null){let P=v.currentProgram.getUniforms();v.uniformsList=ki.seqWithValue(P.seq,v.uniforms)}return v.uniformsList}function dl(v,P){let H=It.get(v);H.outputColorSpace=P.outputColorSpace,H.batching=P.batching,H.batchingColor=P.batchingColor,H.instancing=P.instancing,H.instancingColor=P.instancingColor,H.instancingMorph=P.instancingMorph,H.skinning=P.skinning,H.morphTargets=P.morphTargets,H.morphNormals=P.morphNormals,H.morphColors=P.morphColors,H.morphTargetsCount=P.morphTargetsCount,H.numClippingPlanes=P.numClippingPlanes,H.numIntersection=P.numClipIntersection,H.vertexAlphas=P.vertexAlphas,H.vertexTangents=P.vertexTangents,H.toneMapping=P.toneMapping}function xh(v,P,H,O,B){P.isScene!==!0&&(P=Ne),Ft.resetTextureUnits();let ut=P.fog,St=O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial?P.environment:null,dt=j===null?I.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Xt.workingColorSpace,yt=O.isMeshStandardMaterial||O.isMeshLambertMaterial&&!O.envMap||O.isMeshPhongMaterial&&!O.envMap,wt=A.get(O.envMap||St,yt),Lt=O.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Wt=!!H.attributes.tangent&&(!!O.normalMap||O.anisotropy>0),At=!!H.morphAttributes.position,Vt=!!H.morphAttributes.normal,ce=!!H.morphAttributes.color,jt=xn;O.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(jt=I.toneMapping);let $t=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,Se=$t!==void 0?$t.length:0,bt=It.get(O),Re=y.state.lights;if(le===!0&&(ke===!0||v!==C)){let ee=v===C&&O.id===q;J.setState(O,v,ee)}let Zt=!1,Jn=!1;O.version===bt.__version?bt.needsLights&&bt.lightsStateVersion!==Re.state.version||B.isBatchedMesh&&bt.batching===!1||!B.isBatchedMesh&&bt.batching===!0||B.isBatchedMesh&&bt.batchingColor===!0&&B._colorsTexture===null||B.isBatchedMesh&&bt.batchingColor===!1&&B._colorsTexture!==null||B.isInstancedMesh&&bt.instancing===!1||!B.isInstancedMesh&&bt.instancing===!0||B.isSkinnedMesh&&bt.skinning===!1||!B.isSkinnedMesh&&bt.skinning===!0||B.isInstancedMesh&&bt.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&bt.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&bt.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&bt.instancingMorph===!1&&B.morphTexture!==null||bt.envMap!==wt||O.fog===!0&&bt.fog!==ut||bt.numClippingPlanes!==void 0&&(bt.numClippingPlanes!==J.numPlanes||bt.numIntersection!==J.numIntersection)||bt.vertexAlphas!==Lt||bt.vertexTangents!==Wt||bt.morphTargets!==At||bt.morphNormals!==Vt||bt.morphColors!==ce||bt.morphTargetsCount!==Se||bt.numLightProbeGrids!==hl(y.state.lightProbeGridArray)?Zt=!0:(bt.outputColorSpace!==dt||bt.toneMapping!==jt)&&(Jn=!0):(Zt=!0,bt.__version=O.version);let be=bt.currentProgram;(Zt===!0||Jn===!0)&&(be=Jn===!0?_h(O,P,B,dt,jt):Wi(O,P,B),W&&O.isNodeMaterial&&W.onUpdateProgram(O,be,bt));let Fs=!1,Nn=!1,$n=!1,qt=be.getUniforms(),xe=bt.uniforms;if(ct.useProgram(be.program)&&(Fs=!0,Nn=!0,$n=!0),O.id!==q&&(q=O.id,Nn=!0),Fs||C!==v){ct.buffers.depth.getReversed()&&v.reversedDepth!==!0&&(v._reversedDepth=!0,v.updateProjectionMatrix()),qt.setValue(L,"projectionMatrix",v.projectionMatrix),qt.setValue(L,"viewMatrix",v.matrixWorldInverse);let me=qt.map.cameraPosition;me!==void 0&&me.setValue(L,Ke.setFromMatrixPosition(v.matrixWorld)),re.logarithmicDepthBuffer&&qt.setValue(L,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(O.isMeshPhongMaterial||O.isMeshToonMaterial||O.isMeshLambertMaterial||O.isMeshBasicMaterial||O.isMeshStandardMaterial||O.isShaderMaterial)&&qt.setValue(L,"isOrthographic",v.isOrthographicCamera===!0),C!==v&&(C=v,Nn=!0,$n=!0)}if(bt.needsLights&&(Re.state.sunShadowMap.length>0&&qt.setValue(L,"sunShadowMap",Re.state.sunShadowMap,Ft),Re.state.directionalShadowMap.length>0&&qt.setValue(L,"directionalShadowMap",Re.state.directionalShadowMap,Ft),Re.state.spotShadowMap.length>0&&qt.setValue(L,"spotShadowMap",Re.state.spotShadowMap,Ft),Re.state.pointShadowMap.length>0&&qt.setValue(L,"pointShadowMap",Re.state.pointShadowMap,Ft)),B.isSkinnedMesh){qt.setOptional(L,B,"bindMatrix"),qt.setOptional(L,B,"bindMatrixInverse");let ee=B.skeleton;ee&&(ee.boneTexture===null&&ee.computeBoneTexture(),qt.setValue(L,"boneTexture",ee.boneTexture,Ft))}B.isBatchedMesh&&(qt.setOptional(L,B,"batchingTexture"),qt.setValue(L,"batchingTexture",B._matricesTexture,Ft),qt.setOptional(L,B,"batchingIdTexture"),qt.setValue(L,"batchingIdTexture",B._indirectTexture,Ft),qt.setOptional(L,B,"batchingColorTexture"),B._colorsTexture!==null&&qt.setValue(L,"batchingColorTexture",B._colorsTexture,Ft));let $e=H.morphAttributes;if(($e.position!==void 0||$e.normal!==void 0||$e.color!==void 0)&&w.update(B,H,be),(Nn||bt.receiveShadow!==B.receiveShadow)&&(bt.receiveShadow=B.receiveShadow,qt.setValue(L,"receiveShadow",B.receiveShadow)),(O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial)&&O.envMap===null&&P.environment!==null&&(xe.envMapIntensity.value=P.environmentIntensity),xe.dfgLUT!==void 0&&(xe.dfgLUT.value=Jm()),Nn){if(qt.setValue(L,"toneMappingExposure",I.toneMappingExposure),bt.needsLights&&vh(xe,$n),ut&&O.fog===!0&&ot.refreshFogUniforms(xe,ut),ot.refreshMaterialUniforms(xe,O,at,gt,y.state.transmissionRenderTarget[v.id]),bt.needsLights&&bt.numLightProbeGrids>0){let ee=T,me=0;for(let ln of y.state.lightProbeGridArray)ln.texture!==null&&(ee.textures[me]=ln.texture,ee.min[me]=ln.boundingBox.min,ee.max[me]=ln.boundingBox.max,ee.resolution[me]=ln.resolution,ee.intensity[me]=ln.intensity,me++);for(let ln in ee)ee[ln].length=me;xe.probesSH.value=ee.textures,xe.probesMin.value=ee.min,xe.probesMax.value=ee.max,xe.probesResolution.value=ee.resolution,xe.probesIntensity.value=ee.intensity}ki.upload(L,ul(bt),xe,Ft)}if(O.isShaderMaterial&&O.uniformsNeedUpdate===!0&&(ki.upload(L,ul(bt),xe,Ft),O.uniformsNeedUpdate=!1),O.isSpriteMaterial&&qt.setValue(L,"center",B.center),qt.setValue(L,"modelViewMatrix",B.modelViewMatrix),qt.setValue(L,"normalMatrix",B.normalMatrix),qt.setValue(L,"modelMatrix",B.matrixWorld),O.uniformsGroups!==void 0){let ee=O.uniformsGroups;for(let me=0,ln=ee.length;me<ln;me++){let pl=ee[me];_t.update(pl,be),_t.bind(pl,be)}}return be}function vh(v,P){v.ambientLightColor.needsUpdate=P,v.sunLights.needsUpdate=P,v.sunLightShadows.needsUpdate=P,v.directionalLights.needsUpdate=P,v.directionalLightShadows.needsUpdate=P,v.pointLights.needsUpdate=P,v.pointLightShadows.needsUpdate=P,v.spotLights.needsUpdate=P,v.spotLightShadows.needsUpdate=P,v.rectAreaLights.needsUpdate=P,v.hemisphereLights.needsUpdate=P}function yh(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return Q},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(v,P,H){let O=It.get(v);O.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,O.__autoAllocateDepthBuffer===!1&&(O.__useRenderToTexture=!1),It.get(v.texture).__webglTexture=P,It.get(v.depthTexture).__webglTexture=O.__autoAllocateDepthBuffer?void 0:H,O.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,P){let H=It.get(v);H.__webglFramebuffer=P,H.__useDefaultFramebuffer=P===void 0},this.setRenderTarget=function(v,P=0,H=0){j=v,Q=P,G=H;let O=null,B=!1,ut=!1;if(v){let dt=It.get(v);if(dt.__useDefaultFramebuffer!==void 0){ct.bindFramebuffer(L.FRAMEBUFFER,dt.__webglFramebuffer),Z.copy(v.viewport),tt.copy(v.scissor),pt=v.scissorTest,ct.viewport(Z),ct.scissor(tt),ct.setScissorTest(pt),q=-1;return}else if(dt.__webglFramebuffer===void 0)Ft.setupRenderTarget(v);else if(dt.__hasExternalTextures)Ft.rebindTextures(v,It.get(v.texture).__webglTexture,It.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let Lt=v.depthTexture;if(dt.__boundDepthTexture!==Lt){if(Lt!==null&&It.has(Lt)&&(v.width!==Lt.image.width||v.height!==Lt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ft.setupDepthRenderbuffer(v)}}let yt=v.texture;(yt.isData3DTexture||yt.isDataArrayTexture||yt.isCompressedArrayTexture)&&(ut=!0);let wt=It.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(wt[P])?O=wt[P][H]:O=wt[P],B=!0):v.samples>0&&Ft.useMultisampledRTT(v)===!1?O=It.get(v).__webglMultisampledFramebuffer:Array.isArray(wt)?O=wt[H]:O=wt,Z.copy(v.viewport),tt.copy(v.scissor),pt=v.scissorTest}else Z.copy(Rt).multiplyScalar(at).round(),tt.copy(Yt).multiplyScalar(at).round(),pt=Qt;if(H!==0&&(O=D),ct.bindFramebuffer(L.FRAMEBUFFER,O)&&ct.drawBuffers(v,O),ct.viewport(Z),ct.scissor(tt),ct.setScissorTest(pt),B){let dt=It.get(v.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+P,dt.__webglTexture,H)}else if(ut){let dt=P;for(let yt=0;yt<v.textures.length;yt++){let wt=It.get(v.textures[yt]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+yt,wt.__webglTexture,H,dt)}}else if(v!==null&&H!==0){let dt=It.get(v.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,dt.__webglTexture,H)}q=-1};function fl(v){let P=It.get(v);return(P.__readFormat!==v.format||P.__readType!==v.type)&&(P.__readFormat=v.format,P.__readType=v.type,P.__formatReadable=re.textureFormatReadable(v.format),P.__typeReadable=re.textureTypeReadable(v.type)),P}this.readRenderTargetPixels=function(v,P,H,O,B,ut,St,dt=0){if(!(v&&v.isWebGLRenderTarget)){Ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let yt=It.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&St!==void 0&&(yt=yt[St]),Array.isArray(yt)&&(yt=yt[0]),yt){let wt=ct.getBoundFramebuffer(L.READ_FRAMEBUFFER);ct.bindFramebuffer(L.READ_FRAMEBUFFER,yt);try{let Lt=v.textures[dt],Wt=Lt.format,At=Lt.type;v.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+dt);let Vt=fl(Lt);if(Vt.__formatReadable===!1){Ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Vt.__typeReadable===!1){Ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=v.width-O&&H>=0&&H<=v.height-B&&L.readPixels(P,H,O,B,rt.convert(Wt),rt.convert(At),ut)}finally{ct.bindFramebuffer(L.READ_FRAMEBUFFER,wt)}}},this.readRenderTargetPixelsAsync=async function(v,P,H,O,B,ut,St,dt=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let yt=It.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&St!==void 0&&(yt=yt[St]),Array.isArray(yt)&&(yt=yt[0]),yt)if(P>=0&&P<=v.width-O&&H>=0&&H<=v.height-B){let wt=ct.getBoundFramebuffer(L.READ_FRAMEBUFFER);ct.bindFramebuffer(L.READ_FRAMEBUFFER,yt);let Lt=v.textures[dt],Wt=Lt.format,At=Lt.type;v.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+dt);let Vt=fl(Lt);if(Vt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Vt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ce=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,ce),L.bufferData(L.PIXEL_PACK_BUFFER,ut.byteLength,L.STREAM_READ),L.readPixels(P,H,O,B,rt.convert(Wt),rt.convert(At),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),ct.bindFramebuffer(L.READ_FRAMEBUFFER,wt);let jt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await wc(L,jt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,ce),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,ut),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(ce),L.deleteSync(jt),ut}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,P=null,H=0){let O=Math.pow(2,-H),B=Math.floor(v.image.width*O),ut=Math.floor(v.image.height*O),St=P!==null?P.x:0,dt=P!==null?P.y:0;Ft.setTexture2D(v,0),ct.activeTexture(L.TEXTURE0),L.copyTexSubImage2D(L.TEXTURE_2D,H,0,0,St,dt,B,ut),ct.unbindTexture()},this.copyTextureToTexture=function(v,P,H=null,O=null,B=0,ut=0){let St,dt,yt,wt,Lt,Wt,At,Vt,ce,jt=v.isCompressedTexture?v.mipmaps[ut]:v.image;if(H!==null)St=H.max.x-H.min.x,dt=H.max.y-H.min.y,yt=H.isBox3?H.max.z-H.min.z:1,wt=H.min.x,Lt=H.min.y,Wt=H.isBox3?H.min.z:0;else{let qt=Math.pow(2,-B);St=Math.floor(v.width*qt),dt=Math.floor(v.height*qt),v.isDataArrayTexture?yt=jt.depth:v.isData3DTexture?yt=Math.floor(jt.depth*qt):yt=1,wt=0,Lt=0,Wt=0}O!==null?(At=O.x,Vt=O.y,ce=O.z):(At=0,Vt=0,ce=0);let $t=rt.convert(P.format),Se=rt.convert(P.type),bt;P.isData3DTexture?(Ft.setTexture3D(P,0),bt=L.TEXTURE_3D):P.isDataArrayTexture||P.isCompressedArrayTexture?(Ft.setTexture2DArray(P,0),bt=L.TEXTURE_2D_ARRAY):(Ft.setTexture2D(P,0),bt=L.TEXTURE_2D),ct.activeTexture(L.TEXTURE0),ct.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,P.flipY),ct.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),ct.pixelStorei(L.UNPACK_ALIGNMENT,P.unpackAlignment);let Re=ct.getParameter(L.UNPACK_ROW_LENGTH),Zt=ct.getParameter(L.UNPACK_IMAGE_HEIGHT),Jn=ct.getParameter(L.UNPACK_SKIP_PIXELS),be=ct.getParameter(L.UNPACK_SKIP_ROWS),Fs=ct.getParameter(L.UNPACK_SKIP_IMAGES);ct.pixelStorei(L.UNPACK_ROW_LENGTH,jt.width),ct.pixelStorei(L.UNPACK_IMAGE_HEIGHT,jt.height),ct.pixelStorei(L.UNPACK_SKIP_PIXELS,wt),ct.pixelStorei(L.UNPACK_SKIP_ROWS,Lt),ct.pixelStorei(L.UNPACK_SKIP_IMAGES,Wt);let Nn=v.isDataArrayTexture||v.isData3DTexture,$n=P.isDataArrayTexture||P.isData3DTexture;if(v.isDepthTexture){let qt=It.get(v),xe=It.get(P),$e=It.get(qt.__renderTarget),ee=It.get(xe.__renderTarget);ct.bindFramebuffer(L.READ_FRAMEBUFFER,$e.__webglFramebuffer),ct.bindFramebuffer(L.DRAW_FRAMEBUFFER,ee.__webglFramebuffer);for(let me=0;me<yt;me++)Nn&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,It.get(v).__webglTexture,B,Wt+me),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,It.get(P).__webglTexture,ut,ce+me)),L.blitFramebuffer(wt,Lt,wt+St,Lt+dt,At,Vt,At+St,Vt+dt,L.DEPTH_BUFFER_BIT,L.NEAREST);ct.bindFramebuffer(L.READ_FRAMEBUFFER,null),ct.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(B!==0||v.isRenderTargetTexture||It.has(v)){let qt=It.get(v),xe=It.get(P);ct.bindFramebuffer(L.READ_FRAMEBUFFER,k),ct.bindFramebuffer(L.DRAW_FRAMEBUFFER,X);for(let $e=0;$e<yt;$e++)Nn?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,qt.__webglTexture,B,Wt+$e):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,qt.__webglTexture,B),$n?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,xe.__webglTexture,ut,ce+$e):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,xe.__webglTexture,ut),B!==0?L.blitFramebuffer(wt,Lt,wt+St,Lt+dt,At,Vt,At+St,Vt+dt,L.COLOR_BUFFER_BIT,L.NEAREST):$n?L.copyTexSubImage3D(bt,ut,At,Vt,ce+$e,wt,Lt,St,dt):L.copyTexSubImage2D(bt,ut,At,Vt,wt,Lt,St,dt);ct.bindFramebuffer(L.READ_FRAMEBUFFER,null),ct.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else $n?v.isDataTexture||v.isData3DTexture?L.texSubImage3D(bt,ut,At,Vt,ce,St,dt,yt,$t,Se,jt.data):P.isCompressedArrayTexture?L.compressedTexSubImage3D(bt,ut,At,Vt,ce,jt.width,jt.height,yt,$t,jt.data):L.texSubImage3D(bt,ut,At,Vt,ce,St,dt,yt,$t,Se,jt):v.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,ut,At,Vt,St,dt,$t,Se,jt.data):v.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,ut,At,Vt,jt.width,jt.height,$t,jt.data):L.texSubImage2D(L.TEXTURE_2D,ut,At,Vt,St,dt,$t,Se,jt);ct.pixelStorei(L.UNPACK_ROW_LENGTH,Re),ct.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Zt),ct.pixelStorei(L.UNPACK_SKIP_PIXELS,Jn),ct.pixelStorei(L.UNPACK_SKIP_ROWS,be),ct.pixelStorei(L.UNPACK_SKIP_IMAGES,Fs),ut===0&&P.generateMipmaps===!0&&P.mipmapsAutoUpdate===!0&&L.generateMipmap(bt),ct.unbindTexture()},this.initRenderTarget=function(v){It.get(v).__webglFramebuffer===void 0&&Ft.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?Ft.setTextureCube(v,0):v.isData3DTexture?Ft.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?Ft.setTexture2DArray(v,0):Ft.setTexture2D(v,0),ct.unbindTexture()},this.resetState=function(){Q=0,G=0,j=null,ct.reset(),mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xe}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Xt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Xt._getUnpackColorSpace()}};var uh="data:image/webp;base64,UklGRtJoAQBXRUJQVlA4WAoAAAAQAAAA5wMArwQAQUxQSMACAAABkFvbtmo3Z4wPDYjVgF4hghcqVGi2Q4ZOmEpQZGZ8oZnZLuBHfzj6TPkJZkRMQExcnLz15l+7m8Lb/97cOlnEjA9966bzbwdnsf65m9I/ltM0z3XT+rnaRHPPu4n97twExc9uav9ZjGk86yb3G41R57vp/fyIspvgy4iovc9wbyJiTzfF70RUOa6KlU6O66we6Sb5I9ez3PlbWW73VZZ71cpyrS7/8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//8z//83/q/5/lWr+y3Kcqyz3azXLXz2a5o2udHNdZjirHVRF7ctxORO1NhnsbEbGd4cqhuJTfzsfIxrPs9qIxKhY+57Yv8zF+7m5muz8Xk9bO5bVLtZiy/JjT3q7HDA9+y2ffDsWMi5O33vxr57D2vze3ThYxMVZQOCDsZQEAsFMEnQEq6AOwBD4xFopDoiEhEki1PCADBLK3fyk+f7b/717ZTb8QL4K/uOp3gA/i38w/yn8i7QDzA9wR9z/Hef1/oeh/86/3fmWf0v/XcIB6DcT/1r1XiI9kAA/w/AT9AD+HbAjtEHHl/I/QN/CP4V/wv7z2jXkAem9aPbH8x/kP2o/efzB438D/dv7f/iv8r/ef/T/tfnlsz9m/sn+X/w/93/8/+z+4v+x/y/8N3Jdk+bP5N+lf7D+9f5z/w/6f////X7qf6v/mf4z3d/pP/jf5T99foB/jf88/0f93/zH/J/xn///+n1lf8D/Ce7L/Ef9L/vftB8Af6T/bP+x/kv9Z/7/mG/1H/u/yX/N+Dv99/1H/h/y3+n/9v0Af1j+9/9j/Vfvj/0Pnf////t+CT/Uf9L/+f9H4Bf6R/pf+5+f/xlf/P/g/8L///9r7T/6t/uP/h/sf+B///+R9j/9C/wX/f/zP+m////a+gD/2e1n/AP/Z6gHqr9LP69/cP8Z/dv7L/vfnz8f/Mf6//Zf8b/hf7j/3/+X70/ivyv9K/vH64f2P/h/7L5Bv7v+0+I30v+T/5f+2/y3sl/E/rd9w/sP+N/0X94/+/+x+937t/dP8v+yP+M/yf/W9kfy/9//2/+A/cD/JfIL+J/x3+yf2P/Ff5f+7/+j/b/ZT9v/w/8n+63hB7X/rP+j/k/YF9m/nH+I/vX+H/3n9w/eL6V/b/8t/ff3T/uH//+Tvrj/qv8J/nv+3/lv//+AH8y/oP+O/uv+X/3n9+////p/Bf9h/rf9F/evNo/Af8b/r/4r8pPsB/k/9U/0P9//zf/b/wX////f4y/xv+//x/+d/8H+X///+2+L/5t/f/+L/kf83/8v9L/////+hX8k/on+i/uf+T/8H+S////z+6z/s/n/9A/2+/6P5//+v7K/1s/7n7Vf/r/cBmsLVRHKC3oWn8xkreovk+9gdWYk30SYV+LwdbQZmEWjS1KRL0+wZnvD2UGusYAZpVXGwq2OlVcbCrY6VOqqI5QXBW3GI/w5ZI6pT5FOR9Kolu+6m7ZpbEda/wi3YXjwM8qiOUFX+PzCsm8C+lEcoLjC1URyguMLVRHKC4wmFdIa/wSNh9J9/cwnhh14p/w50EX1CLaNn8W2IXbyFYKjQ+GXyJ2q2t6oSCxuwts71cIxUxQ9viz6emZtDhxQ/twXGFnayFpf8S5RBBlninQ940DJjZyR/4wcYWqiOUFxham3Hfk1t2om7algf82Iw9vi1UlPGB2dNcHUHQlXyK2VPKKrOMLVP5gSUmJJEXawVVWtfQxPmlH8SidNK9IB0CioWs8R3mBPu8u1g0Pb4tU+lXuWPxSLMqiOUFxham1kTkfAu6ibYWqiGKC+UEvU0PSpYeU/IDXZpBZ2e46GAWamuxvJe30HfHTXQt0DURM/vngDNsgmqIpHqpj6uC8nC4wtVEcoLjC1URyguMLVRHKC4wm1EqgETjpESrjupV2pX7YzpRV5+mW6oWr4pXBxQ2KjXoSEJm8TbQXGFqojlBcYTDjngK0T+/M9Er+EwVvDxJ/2cQOKoaZNF8nMGh7fFqn+xEZsySZ6y3en2HM4kS9Prj8/DWvKwiPBPJqZVEcoLjC1NTFV2O//IMt3W9iC/wTTNtYvuJSVaeuH0eImayLdazLvRKdKRL0+tvl+GFjqlFMJxaJY6VVvziaFlQWvehSsAa+E7HrbguMLVRHKC4ws7cZtOenH4xe/Pf++5oiJawHNqH1f6uERuV7snZ9Zi6RzJlo/g/GFLxyLv5iOUFxcedlDkJiV9mwq2LM9oL7f3gWjPK8Ze1ExCxlbiYXD1454RZ+H2DQ9vi1URHBofBf5E+eE8r/0qL4tVEcoXD/dLzk4MiwP+l1ZgCP01URt85wYfE6uUfKojdeHIPKBZCUetd//6kAgFPhSAuOlyHQ3CmlWCuRN/k96ObJtTolMqN+7M1g0Pb4tU+mQTtxE+Dfa25ytSkS9PsEsHAdS85vbSMMNBqhc0pv5VELYDPo/A2P4VXSqqRqkiRWogS18288aNaoLFVHbryg2pgBIS69Ov345Q/oe3xap8lTZeTh4Y61XWrcoLjC1URygAigOFAEaA6EnYeant7aSaIX+w3zCOSXay0zw8Mc0nIqonmFbHSquMnAJIFiIQV5SYmZeECwtVEcoKwmmhCjV43VvnEvT7Boe3xamstoHOBH9wtA5pVVOJjsiw9Snt7HzNYSHXipjZD2UvT7BoeeLUIlqOSd/zOSCtSkS8vwQnzAawXl6XmDQ9vi1URygrj/300yQOpg+0PR3qIFG+/ZYVCz6Z/8JfKREBE975klqUiXp9cXYg4ZwiHrRiwaHt7G6fipfSZlicMS9PsGh7fFqohot0H6GLURQ9h6yWqgfSfmV+igPPHqrh5lXgbFP6RL0+waHtlyE6dWCvKWQ3pqog4tRAmBojlBcYWqiOUFxdtIabHchIFD7Ie3seb+UVZRnuCtG1anxhx1zqYJnTDMqrjYVbHSpp1YDeo4AroqmiXp9dBmryRBF6X5eURBdG6R03JE0S9PsGhjLaSb18Pcttn9Le6VfqFsP2QSalIbbxRs3lTIk1/Na8iavArwtGnlz7Boe3xap/i0Cb+zaGL/i0kS9PgJX9m878PbSADNM75Ldx/5q3PJ2TfCOCz4Vwfnyt6m/MIk4yu62dtbz6RctF1ktiPdDMzVB7JU1WBUKV7y82x0q9eZHU4TgunkYgiy44EmK+Bww8Xr8qiOUFxhRxJGbChIcYPjSDxHKC4EkBAn7JfgPH0UbxuxBIw7O91CeSgot5SnnAYcbb4V9mxZsvT/7sITycYXxWxNy4cHRDe1awrcAfBLnqYPb4s1fhXgwAnflxhRWwco/hrurQ3SXGOxIBXpc+AylfOX1i30fbdHXAbX5iTES0lzHBNG7mV1jyjE2D3c1dmNhVscti6k6zY8UAO7DwqnAgE0MylcXbLJHQnzkPUvENv89lW7kV2Qt91HSquMl7SMNmTj8p62voWkY6/mzUMlUEVtNP+6tpuDBHQ4mSrp5mfx3L/4oFtnJ8ATb5E/sQ39raYqHw29qEOtXRsqiOUFYNFYPkTLrkum3vvPrIPo3IVveqAxCGySlchL36URCjv4dHQ3DYzf40ssKwaHt7YTyUlX7ytR7jxmu+lZ76Z+PrCW88fUtTP7ZCePDzNZlMW/i7qtTpYkfVkL3eHhf1GdotWew3tqUiXp9hDkixC1d0CyW+J0RR7ZJQMEvXzYuhK2cAinbNHjlsl3x7nWyZHjZnuundjpVXGu+qE6QuGtxQV/RNE3YueWXCMWfcOQyVpri4N9yktncW9bFz6ABlTNCCHv/CWQyiCSdr/WQtuP3VRHKC4wk/bVz3xOl+xMIqvRpNXBAxNprUSPjIW+qQ69IAEXHEwWvLomHpjmuCR86/lhnBCGp9uu+tucJvdgXGFqojk/n9Sxp0T3jW1VRlWeoiJBUWhYSyoqc1Z1tLTPGQPsFfqprTkug2ieURCT0DwvC1p+T5WofAuMLVRHJ/Jax1XEg+YKR9avXgYRSnPrzf2xnp9KdjLw/QQj36D3WKMvj3vQd67ayquNhVscvEn5zZC55Q5x4rGDE3k/bk9IQBuY6FAibKvMxijt9m1xLWQTDgSMoup3aoH7rW3+zRfFEbuFnXIeXRYWqiOUFxhJjcRzyd7Ha3MkHrmN/5hj33QRUz9RP19kFJkDOYrJCgybE3YWF/MZXVcmo4PoL/fiiPHzWaVVxsKtjl2SG93Tk3c3ydHcSDLhCWXZMVwyrbgjqLrZPlnBkZfu204F2YuEb/GuZy5kD7C3ERVe/lLfHpIP9ZMsteySkhn84qe3xaqI5QXGFmtCG4Se0+1HNrwgLI/H3mjmYcsavT7Boe3xam3BJlfCvbrDTXf4tGxD5m83sPACL4o0ePlEM6BzicLgG6miNWcZDKWQAlNWAc4OEnIT96Wx7Y6VVxsKtjpVXQcbCrY6VVxsKtjpVVD0aYyTpJREkhODxLFB2lTyUDLdX4rvcmlqZFmRpShh2jW09b3jK9Jvtp1dg0Pb4tVEcoLjC1URyguMLVRHKC4uIIS2A/+yspHFOb1BUMEHA9Ho3H75urKR0xs+VqUiXp9g0Pb2m4PLccZy+9yRguMLVRHKC4wtVEH5GaXszCF9spP45xNhVsdKq42FWx0qrjYVbHMrrxf//CiH/FUu3IHauSgAILEpDKwoSWpSJen2DQ9viTm3Wo5NqMqQklqUiXp8vYy/9iO8KNINluNRMTbEmSOUFxhaqIOOxQcbNJI40QQh+a0NZGBOBBhaqI5QXGFqog9P93WqnfQ6SMU4wtVEbr1JDZXGYvgnElyvDVS5HSquNeiBPFLtrBoe2U5wgFCit+VqUiXp9g0Pb6vitHYQ3mx7aoR4KXp9glH34cDqeSWpRovD4aeot2NVEcoKw4pN+TOlIl6fYIMrza+mqiOUFxhaqIW2ojMLe2rd692DQ9FBlZTUcoLjCaFa/uw9vi1NpFD3353C8Pb4tVEIDg7P1OJEvT7Boe3xamt/c1wBZV7k2Ht8TeveqN1UdKq416/+THKI5QXFx8Pyk1+SJen1s7OWw6yn1cbCXpzYa4317xLIokif/F20vT20M++tBne0bT+pPQcxzPsGhiPbLBjH6lIl6fFGOsiTKuNhVrLcfJNrUZiWhi6uNd5OzCSVpWpHLYZPkIg7BNsl8wPIa1H9/mc/J+XAHMSUwM/gjB4DL+ULeIVHXsGh7fE4j2PDW7teYLjCYf1FjBVVxsKtjsNHL05l+NTObz99+Y/M89Yq/h7zqsjiOZXXf//thCS9CyM1hD0UmjsUp/ypXMyz1nkVhLEMEHRWp0WuJLROROP09kgIF3If+dL57aCQrUpEvUtDxIHxCfeJ01qkWx6l2qas+Gx0qrjYVbHSsBkndgzLqO6Baq6UGdB0/wNc9n1VgQPLm1EUn5V/mlfyi/S/V4ZFZ05LvKMJnJ7+9xwsZCOx0boTr0kvKqBP9ywkxVhpSJen2EVMg5nJUS12fWApOMLVRHKC4wtVEcoLgN5fA//Ak9cvtk/X0Fj2sE9yTUfnznX3Fivz7DoEBs8zMUdzLMDB63qthWSqVQiNq/bjeI7IMdQtGeYUBuxYcFqojlBcYWqiOUFxhaqI5QXGFqojkgGuqinDX42Hj9mOd/bplEdLyq2fJakN5x0JKgxJB4gxDJl9GwuFPA6tbBoe3xaqI5QXGFqojlBcYWqiOUFxho4l3+2cWto07urBrpx7uJZp6hpRxIr4uv/Fm1+QepTqvAogb/X/ura+j/HzynAg6VVxsKtjpVXGwq2OlVcbCrY6VVxsJNjtpC9Q6Ffen45y5ZECshB6WE7s53sqvKprRz//H3UzQ9U8jrxxQp1xC7mES9PsGh7fFqojlBcYWqiOUFxhaqI5QXGca9vCvSDFqFxIxw801UopEc7TnYJEvEcaoIZraG3QztunaqI5QXGFqojlBcYWqiOUFxhaqI5QXGFqoP5GuzLAbO96Ht7PpToVEoHqP0kwXGFqojlBcYWqiOUAsrVX40KZBrfKgh0zQiEJc80LJayicnJwmWVV2q3fkzvv4dGAia+yAd59lB9YMw/0tuyDAPUv1HW2poygFk6Nk5NV1AtHeSfrzD3zmWuF76sIdBRGn/loOo3ZVizYeeTwy9bCgd/uUdt3Re6JLIABDtlwty4LJ9tplMHEXBRh82oF9/FULVRHKC4wtVEcoLjC0gXHi9tdfqLODK8XtjJogd66VVxsKtjpVXGwq2OlVVYnlTp7hLbioKxYKLp1mm4tlI7Boe3xaXksQZQupdTY3UvlAAitpSXPW78XwiRA/7+p3++q68F5iGbT41or++THckr4JxZqd6aeWJEygrrvvuN/ks4Ti7p+cgNQAUQT7c/uOW5mr1qdOQJ/2ENrJQ53FKLL0MeEFpaXYktg0Pb28LQHNMUJJG/kJjX2cRI7Boe3xanl0OlqBrrSuAoN9aOWvpIoo5ox/O0wQiIS3z36/MNWp9DMquCSbIL+eRELQmPSmvlLeyT5VHbiib3j6+f0QJMFTSZC6+kEsXBHu55AgTh6p/c5w5EkZzeb2j7rHFJZqXOyYw9kFhFBga50j3ZUfS5cI7YRDH/CgzVgngxFKY7bXsSdO1KFrzUDqKTc1/rqvIxhhap/IY2PTGqNG5w3xGIxvAAgdyoXwFBcCIvG5ORIiRcq41JE8NV2U8MsmPPMdEBBGbquQ0/dSNyKVI2Iu8ImsJrqIuEwTxkaSa/50g/FfsV9Wx73MG90pX1gB0xJNwdUhf6GB3IwLBuNOQWgttiTxrPxvleiEFbFiVf0ONKqWb/UQXTa3phK39gjkS67xjKj0OniB7rL2rb+B218rzdXgmGUCJ3/WN/vX+2CtklHqR6rHjFHKC4N051wQ08wyywwXeLjwIoM7zx83vmE8n/6Brr4Htvmmv4I76u98XX5X99cnFa4Bi5ADgcVDvkX6oWR+zcKq/WMWO3QdYJMieTjchH5iwBuycx1mUjvotM7JJOTmelyXBZ0Bpy8cE2TYZDbTJq89Qrz+kK243krB5DDyxetVEimEdKrOzjYVbF18CN4uggzazXo7VSSmDIIcx3vHFSPQvmfKK1WYS4Qab+0mmGG5WyEnLQ8wVKaV7k9IJtPz7xx2YEEXSYg4SVhEUyF/M+yolCa2lR8k3ucqjHftcgdp5fSyMlEXORdEMkdKq42FWx0qrjYVTyLytRgq0vZzVzey6Q1XbjibptYUmrDGWRSotL4M16UObJ4eFBuhmkD+KD06jIodppiz528vy6FdDi4/7uFTBQcd+ivby2lEIIQPPODcCDqOm7WqpkalUdRPIheDlqUsw8C0WSm6tnJrynoEC1ZqIZm9JJbR9bBe9DfxZMMijjgCbd+GlMmCwquMp81XZDG/LXcI7pemmW2MuRGwq1cWSRisFheaVuKT20wA8KO/JR6GieiXMiSafFXKHCffDNLAyDDxjWLjDnjPUwxjJ3GqyBv+/w9qqIZmGAl0F55Ucx/zbNRd348HqDr0RJ6q5AWizzLJzKdebxmvdXrGXKDfAibvp/vihAq42ExxzfApy6tnZdWfEp9Y8fnkj4HDoFIUwS/upMS99G1tWCiQ9WFPLDIdsa2yNr/ZIdjG/oOcJB26VVv7KwlmJcq0UbmWSworl9pne7goHEvuGHO7ITHGM9WLjSoWq5T1DqXQz5K+d8VqvGZhM4YnaeYYSzn+KeP2Q3h1cQqmafYNDDi8a+h7fKD+PJtDF1igXuaHFQilEsZjQeTHGL/1ES3Xoaj6TLQ8/cxB26VVwHdOoBQGSIiLmFeCdERX/L2r3nd0x1DSt3GccEcyo1Uodfnv9jaYCxfF8QJHRp0S728ptP6mLSr6waW0amuGh8L4AHcoZ00m635X2Ihya0VlQB81WmRtMHC46oXKejsSoRIxf9F+p3NwOAlPI8r0GsW2gVotxiD7I/k32pwQi6Js9/+KoIupy/uLKq9z9bne1DcTQ9tt/bfaKEfV1NqesWRn8qg8sRq+g6ih3khpbIy+0mjcA5iC7tQvtU4amXXbjiblSx7fE23A6pzsAY6lPkc0xxeFViw/9ctMK/rjeb7RkYmzsBUV8/4ylP4JOtdlK2fr6tJOpJJxnWB7R3+iAgv5rV5/SRVNjFilIorIKfmEVuODvTTUQ8w9pxcXvuv/C3ZOtoRf4YOtOERos9pvEcqoZLyGLCPnkfCJjvwhJ0LvkvNMIeM7hORrurFKT5RLVzfCxKzKqzx+lJkU1fJvgysVh3YRYTUp6XN+VacaUhDfH2e3aOn3PZRktoSZ+Zi3e6CNuTw0flZlfWzXoa002K7Cr2KpRbA82Lk/OjKF3Aq3m/3bfSiOUOe5gx1rMCorOLCnp7ZmwncFveKYxJclXKq42GARk6ZVELMIaZki3dsKt4GOlVcbCrY5t2jSrbQdRbC5tRnjnVrmwrNb3QbCbvCfAWZZrCwsK2u0IETk3iQGjEDR4B+E42lQdCfyIe5UxOqEftziLmtWYILVS9pumQCMyE7YJJN6Pih1Zypo7nggXmakGEUVh8T3XpHPCIvcM9jmCHmuJS5YpdHSxmIkudMSfklY6VV6J5Kez5X11t7+85IB7u1bP9O1C+LVSyxj4ereHd0R1JZsd7hruvesd30Mnt8Wehml23P7XPpHLe64S16jzY85kjb4tU/eUksHFOsld5QXGEwIBcHjgYzmWbPiCp7fFqojlBcHL4379JSeak24VSy+S5hG5v048Hdt71n6kuqpOd+QFhzKTYvc6ZrstH7b8LOAREl+LmADwv1L20MwRNTUglRH+Fsqmua6SpKRPI0fKNwnsCrZjTNeY36sSKR7EAPMZMdmLW1C6KSXCxmtYl3IbjEr/UCnoEG5NvRf+R8djscBIFQOcfsfUnB7XfXfKUtWuz/ac5LArL7BY6uxPgxuCmuIrsK5Gcu0ZWqOFoJbrjPIBJBH1NY47kyjttBbnAAaRfOXvCYLhyU+OXYmluSOPaiP3fg+UbPAWZKQGE0eyynI/q66QwocGJqaJDYnQ7Oj0SY9Eu9bI45yvaLUQDdEfkZLbe43vJNzJ67ob0XKbzNgGV6IXMSwx1Cr9vLwM+wvToVUPXCkO9DVd2wYda9uvlAluSouChfJK/K/j2DXk4x1MAiujj2wMyqu4wtVEclD1RjXLmk0UU8B648w4qxNFNv89u2m5wdrmxwiVInNvQKgaUOt7C4uAGst5l/knB3d5wWQo6HjJ9xL4Ueiw2ZWsrBcCMokQBknAEBwQD5AIWLBmLk7DNgdXaao6mOq9PmmhvRZXKVhjuD6+Ul86E/MRhuQ5gMF3V9gLcX2fbTgVsiC8AVljFM7ls9nHMHgYyKGmNYggMBclpwYhXssmaL3e1hmg3ZJwd8cEwuyhHVEe4mBQ66RFTnhQq6tN0WaklNGbvV7U2adRCchx0JG5MBdjnDSVhNDKiGZdH2c9giP3AdWTZTeJUUhWc7gRZAcNtcEpnIggC7bAG8M/XKS6dFO7+J6vnwPb4tVEcktAArUi6ebyQz3b4tTxtXfHKbljosi/Bt2GTwVCNQdiyf2ayngAULGJ8xexDUFkiAxbX1b49+wTKJlvbhaqI5QAcg2oLIPXgbXChxcbJ02+JRWC2pCjB0JHa/nzO3NfkkOz7w/Gddmf+Q0fuY2NjTORFAk9rmD/dIEBAtmtcm4rXijxXX6fYdP6mBX8YVzMBrP5qJTlH6D65YPsK/6xENxpHHLFFnVgUkFsrko9W4TCK+1UrL2MWXxf+SWlAx+uung5DEyq0BPf3D+hKjn73c/y6asHpcF9am0fvUV5KFzXj8kqmZfd+6x+7DF1cxnA5AsmWxlhx86o8tSx2DitOvtZB8xZKh/vypx5acpecG0J8AYZVeBkAaP+lTcnXgkhVF2/WaRe1/xNZ5bPzQ7AExwSJDX9l6NiZgTDmPZAT8IOboOJr7Wd8FtWuIJfQ17jGqiOUFwac/SBwegwTybmlIf4/fCjzb0iM1BZ/s2eAIUdvxXnx9fQdvxyZK3+Xz5gSAWVMDCo+pQs2w60tIOeXQT6EulD5INSWrsgNhD5c+aGb3qJGT8h5d5394wvNDOBa8EoV2/5tqAf4+JYVyzfOYz+6b23fpbc5jNhL01d/UD8ljj2zkjd6K5rQGwC8ZriXOGbNALkU3Kc1BINPqNiKbSAk2nYjkwctlTVKKF83jtNpePjAb5P6HKkT4Xxa4E6OK6XNtqXMRvUT8Ui2lxlhcbFLCfH+/r5J4yMHfjd9op3s35atd0LgLvR9lzs9Zji2QY4d5U9nle4m0fFmcvNu19scbcuemhsVXnRu9MCmhp866gnSdHZqWx0qqmoRN0lTIulnq8vAZ8RW+s2lOVzXo1o7LTPbkzAcW33h8nJ2nWfUIVGICNl3Pt7NfzIijEiyohOrKFdNO2nxQKDPkt3vamSByEJvKp/JgmWKLE+3P8uZHsM8Roam+z67HYhDiEMIspsrHF4+4i6npWfM+QVLXFCcV3/qojlBcGP9MULPZi4v7DD8FDivsMISClBMCnKidiWLSRBtDb5MN8Uj2s8VFX3M+P64sGvlf3lvf7X5CObSX56nTWjTeXAeiKGb6h7AczXJUOAvtnp0mhkfBoxwjNOemreaTE9TAtvh3Vy7pVmT8tnt5JOiwOrf6y1ICWcmerMlqKRFk4CCkW1rdrOXefbNt8Owc7RLZtUiUWU1cQb7GypfyF4PChN2t5qNlURygr6WSfQPlax80vwzH4vDMjCZg/lCzozzAf0qWs4m+FAkQRZrYk22fZ3QYjd+KzxCz3W/gu1Q1CLySmDT/q+6OhfJq5it8NL2u9tv/iOJTGymEyCyueSspabXloLEuJ5rE0T8bfQafiOoZf/rcikbRgeASsX5lrYYLGJt+t8YCFXwLDyJX/z9gh7hQbf27j9NKH10MEEkd+SvdtZ9KT//U8DbwLFocXFTjR3BWVHA5Rmsx8PTnJymqHtLBJNX1w5MrKG58iYHK70Y7VI+eqQIy4uvQafyjaIiwAc5mmc59nfeZg1UB9mTRya3kagklVWliIvgNnv9MMMH8T2caqFPVUAbgxIPclAq0DP0b8ZTyvl47+Bk1MJ/k+7SHTZXj+ZA17792C1H0p4vnd86w8IhqElqUiXket1rv/L6jZO6j0n+94bN4+XaTetjogtu1/09IrqjbJ78FTyhlVzZUyCaBankW6ogLzZXd1LXG+goT9TqqFJWpt72aYZ3Pk4MfvQ2FVJ8w2MVw6E810YvFb0W/BeSQa7tTueu86Tx78gGJH1LT7EMycbd4UzsnoeGS0oZE1Ig+pmQi9g2KkVcNYt+UQogNCosTSmQQ4PiWBzzO8YLwqKiKwya4HXpPRAxnkO/iY2YhhlRB8lhS6Zg9kbQ5J+lAuwCLuLXeiW+M2/P79dvRtV1EGqyOOndiZfeEkYdt7isTxsKtjpVXIY7MMND291ApuMLXNDlBcYXxFg3z3dVVYHYNkyJen2DQ9vicKJ+EscZxROJQQX99NZpTfCS1eVavexZELwPuaXudgN7l1QdmuiXvsf7HeYpqtMkF6yEvO99TTADPGE4PkC4drPKGUCQ0Z96bdwKKbDt8WqiOUFxhaqI5KkM6sMjNo+xogWnhfRZrNULzezmHARfHBbh3Ep+jw44o8dbXLYZwAzUw3n3TYznnS9/koqMZ6KhfxAGAcYtv+LUFxdqOzCkBRF8+eWgKm5o/rbe9J49JI+2uQVIMJbvGY/Nqv2if7zDhImSUcNf/PiBPsjP4T6wYN8pG1+e7eju39n87eOhONgio5tdoAzcNnsw+07SuXrybENx0GUM7Ze9qxsZBszC1URyguMLVRHKCvg3IsC3FLDVZNv0/su6pXraUc0/ivsDLNTeUnH5AJrp3dIIaTcz0piqbNRbhQvI+9nftX1sRtMX5WVxZnMyS8873HZpM6l3gvpAgx4n4pLvB+yOlTY/6nTKs75ttu1jUqmXoenFvR6WEAvQVVh/3v7kaftVccvTGJUuVloIKQpAXKQqd/Cdx9JQFV8zB3hnXJdC9Y3vekiWcdlSiDJiroqLLzln5CPzs7Ozs7Ozs7Ozs7Ozs7OxLLljVnxuSEVTYs9W4H+jL2D6e0DRAgLgbbuCvwvnCOjzd55X9xCGKsZdKFGCuT8ljhwUTakOBy5vnfS2v1dGIxK1KRL0+waHt8WqllVsdq7afYND3K9j2PY8wtVEcoLsnCFqojlBcYWqiOUFxhaqI5QXGFqojlBcYWqiOUFxhaqI5QXGFc0MAAA/rYR4GO0Q3zLyf9eRFrIldh088LFkE2iUlg01kHj3kpiziaAO+NEQt8FLYO7rKCp8DkAjfLbYKw9hRChhxXh8WKwYv+OuDHW5v+53LCaynfiiDziZyvndtJBLjcTAXFSh/Z5Y4rSM5pVcz9jJtMNOCCa6w3L7seIozFHVmpmdWUdbM8qgHJ58bQenm7JeVxwTWDEpNbHysMsIdqibsD3VOHMMP5CB9gNsVkLoonT8ab+xj/4wbSkNhiZcF91bbs1qf3RKNfJsoUVkmHDLkKSCxJcZ1R/3rO3m5pE2oPXSdK4LVJqIGMYQomkT22FDZXC36xC4FJRjFnJ4AB2nBDVtmFP/ikNcYvQI0xVeeTKCcyejyNYBLjGE+u/AL3YPwJcq3Y/SZA6CVrICD6lxRKrrna5vpm+0pddixXe0F00n5bFW3y3Bn7Qw/vltG7vhNbxZg60qR++lFCSqP7TJGwfU+/G+a+cLn3P+hSYsuNe2Gdd13vchoaZxaussoB5prKsNxjLBjbnqAqgxRi4SxIk4eZNT2hswwL/Q2MqAADjPPxaYRsxaT41u2/x7AHQIl0CI8Yvdh5xH9K/sVC8OGS2RoYNvCGvZagZV2km1oebtnAVoPkfJzpuseGmtkSh43YLUFS+NFCQNr1K1NdaCpzebbPdnClLhwkEDkQUr44LmDrICte6Wu2qjJSEyndQYrkPizDdKDFAfss93wMfulBk0XVzlThcB2L6Ikl2TREUFsdk67bDzCabsggry6h7J1fBoQNfo/7Ilish1WZ+OcjdIRaAcGvSfeeeoKct0gcJWD8Rk28oNVDxrTy6dl+ysKUvGYtr/koU8no69HY8ciwBYroEFpvcyBEAAAAFYHOYFHCP9SkprLNodEul6lRgNZXaYW2QlZ4N5oj453bQsP8dU+znZ7g7IgItUn3tx+ehPUAsVetPWpUje87bEOrdm7IYfbNumVOVgfQaepe4lRY01bN4udEWb9lqtmLgDUpFiAAtgzceBe1U0Vh2qCGqAi4wcUxJqH5Ms6EBEamrwBe6deoXJo+sn3foCqREHJCCgUBJI/Aaxgv6bYOb7IaLobMO+tluYESG02XSsxOrgafRzbyhI4E1HVumfktKQ/4snCsLBV3+/FmSi5KCOe0NEbYL8BKH4djuDXWbF3gBzhO/wTyazm3796s1wslUfQSrO9zbrS31wAm1P88oXIWMrOlg2xAAAARmYCoPAGHyzBgirQMNRFXlCHcgX4fCmz/C9Btgt9Zb/xK3eNYWWNYVRHliWghcFYqQwPsjjcBjK36EwDMRooSF4sweJA9x4ZIG+yG1R36SssPPxtM2tQjdCFmwEphwQyUAv1keiuv7b9dE2/sbtMeDQpEpVjbivZ3RlFPnJdcN5g82wCdCkvzudW1OTT68ilswJUt9yBtyzz1SnT//W+h7ujmdXd05nwGD8zwVe0SUSknJnVHhmn1wk3DgWiCYxr2KIa6+M0Q2CBTCE+ojRW+Nk9Cnnf3Bl+9I4KvbUZEm8LZ4J3lS8VnZ+yEGbTAlQ/0BVPF1jOGhafxbCEIanpRaAML8VTssWeM91OoJXI5SO6BG6+liD9BIQw5lp1BSTFUI8VjRtlc1mlCzoMGHYjYU4dgDSDGU09pv+xCDvTdjVLDGxWqS18DmkRN7ESbqbMjOjmco4+FJlZCVF3dOTfq9vbd0E7LxDBioZsyUM2C0zYLVs+o/f+depNm6qN0yEQdUeNrV1d3eckxFBx59XJ5Vd6XJS1q8CFTAKrErSaf5LPjPIwlXv3ZqvM5+Hh3ASfYwTOXfSfBE9BIizk+cKRx876onkHtIcLgDekRZ/uWaozllrzY57e/q500pQNI6RjkbPlQH0gpHsYeI6C/bqtWNtya9ruZ8j1wqyepXWIy0gW0UO3PBnT4ux7ZOdCfMUmCZuEAjDATEFngKlQjSSPb2JH9nIQobEAmJF9Xyd4qaoZP0icmrUa/WVoFDh9GKIdGCBIYr+XVp/x1Jzdmsw0qtNIY+e3tmR9sA2/+7xulFxu+2tyVEtgDAzPtQKUSWdMjje/y5FYYbgfKyESRzdwSpRybLSJEyRBt7kLA6iALYGickd6eP4JNNYtEa7WGnHxKIV0M/b5gTw8HlMwBNV+csYeinzn25Jzln8L67+fgPk5oyEG18bLRMei5xw1CCXeFrNmJ6hlWACBSqAsYZUOMgLXxObHsKgnp5ljZd/xG7ZW+R0KfARdgRvOdmsLDn4EocsTO8xaS/5Up6ffUY37AXwaLq8hfH1CJs1jOG0ZYE1bRnwNLKv+WYn1QebiJZo1mH8yJqbF1ZWLIh+6+fweZhOGJPOjNUrdX2c6CbO3WEU/HXF+05pA/F+2BI3n/c7Cn4MjEYF6RDkqvS1g3MdsQdjepawiv33h0nzYaeWR3W9YuHZnqEPuKqT1GIt8BSquWO3ks72xFd1KtJo0W9sfqKFootce3nGfDxFkeU0iDbbfZ3yAC/RUrg1NGWGQ8LO018zaHRz8lUSIhOyCVMo8YNs8LF4yvoynJPTxlkVvhakcy2ZSPDHfKZj9IXmfpW3TzzZpl4VG6kQtKSPxloV9IoZwOUIAG5I1kigJZrmCz7L0juZovJH3QNn3zKYBxzJY/U0C/+AjC9jqYlqrx/TuKgsi65+n0MDwamUP48AEwSSiH8bypSPGi9NqyUd78sFf7kkSlHUuaFKE5tcfRQcP8UNjsyYTzKJIfNRPe1qQ7ulyQxAR2Wm1bQLyUop115IhCr8SFQWjIDl+lGIBGjjSyObIlfoqS1IXUjeJZCIctWRWyKiUlKXQ0A2tdJP7Wmqm/DLWwZSNBIYA9JN+qGIw2XNAbxdOe4JIJC5M0GeyWdfGwAAAKW3uHZW+4WkSDZG7lV2vAfQChEsIZ0ifjuy9TTOS+9GtOHoeW+yoW78M2LyxO1epXkTUBBp9zSzroPiczLYLMFjAAdfg0tEWt47AOXPOCkFpEf2BPAfYKgFgDUBgY3NbES5kxEqXpKtOJXFzHilX+HbI5hgbW+uqr0nCn3omjiWf2IO59+BfBVSp8YLBd7r4ftcRjy2bx+s6TXb620MdLwNIpY393y4EDpfMVlyLVgSNnTgCIEIG9u/L4k6wWAzy9X4f0ZD3mB6W/oiwChXNyZtrpIvuXAlXuFDloyB4SPOURDVSLMuupaUlOKRcq97TmxT7NM0T9fl7ctvTOfeCdsQYLb0GlnNXOyjviO/0xYQuoQvrvs5diFkw3YJPs9hh6Q04G50UkRHS8Hw74SDMuoQ46FpHm2g6098eiQZ1ecb4NSQT2YP7Vw7tCIFt4x5Yosa7xriGpEa6AFp3M/padixvNMomEnnHQ9C0e4hzS9C2DpGSI5DDPb8cc6KTk6veDhaGK5bcGPzoWZFRj+mXCyyTeycfDr7yoZnZ9lIpjELAt142V7XjobgzTJUsQAAAfs4laLwDgYQ03YHfPtbNm30jr2qQ2kIETzYZ8KIK4hdss8DJkPtGNaSrCmd042hECcjcLlVDi78NjlSBwO9rxmVVRVZQQfxvvT36MiBUuHYQHsP+2OFoNgqE0R8hJ0NEp2B4J6OE3Z1T0EEZetxlpd1koO6piQH/0X8JCNhGTWqiLWkhtoXUoMN2ZAsF1bKr/Us+VycFNPnsrtIOL3pf7du1eMLDi38/ufH/2Vzn+x5zRZAEDbdaWMfhhqj8Fyg6ZGYHSt5BslKU46Gd8MJPx4dQtZL2PdOrKpSvecdBuHNtciWkm/OWaqZnATjRWQdXkoUXnO/UM+DoO8Cyk0d17yCW7lTscLK5CjMZqtYAAADywGVlmrwsKj439hMRXM6EI7ty7wPiJ2HR/objuvbcVRA0OOwbDLXZrnFsWAVazhIWJSMyCHC4ICDB2PBf1qb+51KbWUWpHGp/VtdE0TxWn0Cbw5c92OF2dsW9TBhtN7zxdPczkHj7bow9m1/Rx2gaD/0yQc/7IQcPsnF6kOUrS9GxBQbC9x2Mc6u8Zd8d1ylVr5/gDExc3qp+cU62S84E3DUZZxtsfdqADTNAGrair0cL/GVnSOt8ZachB81Yb2CNySM81eNY9RPC/mgzX0niQf9W6hEL5VQZ2DS3Ab/2hfc9LcDSyxrpM5rxn0zQiOdQZ4ODESz8mmWR5FVoSNmWMcAA3wGNFDqE4zd4pB9KjyS1nnE/MYQ7h83svfkpJdKh7KCHBm0AEO8ot4nXg9ro5VZ2DxA3yexENomD/tKpRPV+hQSgCULC0OD9bJkqakMgjSjYgoLlthc5UC/0c88cwF53T/0GWa8RDBrT/zp+KmRW/2yNGLmWxSoTnbt4GAdd8Y6+a0vjVUgCgfQXAWAQJC2U4m9vWdAXv7VI3/pSuL2BF4dA19V77xlPU3elpFZwB+Y0dlo0OggegtdGpM6nYJuma3E7yMNCAoTqvSodrtya0H59lz6rRFpzSxgLYzMzScKseYScfikFHH5jit2MbJU1MQWlPskNFqCf7O6dpGaRgJqpPXhLDfSG0GGAP9kS7cohA5xSLA+Qjhf8Lel8Zk1LZHZb8hXYMLIyCbi8v8FiizE3uyLhzCTJgxWLaHLkHcDYv9fzvGirFhCN5qfSEN5kD2mj/xzoCTC9X6t7TJfBdlHu96UoTxp4NzCUkdEPeKWK/mQh/V3SEnoqGGQKE8gFza0WRYeVDw4jhGzOUODc5a17HqiApIuqhuN8H8iB//Bv9eEAhVEaEBpr1Afp+gjW+KdQo0+T3tjO1He5PT6Bh3HMaM3r8pjcXXJ2fKaVVzpTJFCLmf0wLpjiOz5aSGXvCMdP7+/DcDe9hEwcJ3ZCyLudAwnlMD2A47kr5AnTvGbkSHVsDEP8wvdyW2qDHA+AtxJA5RebulUkGePIJY4vLWHopzsWAAACx91KfDGGHSbPVdd1vzhHU7m1QRRMnkmt59daYGETbRq0HNz162d0+f5S01mYkkz82cQPUQOsxI8arhDl9I1jBVLfTqgIVk2c+IH+oivwBmo6gny3gDGmlHuz7Y+NtD7AYDwpBA9jqySB288Bkr/FXkLEZMPfuCJugg34fek59Sn4BNi+rAzP9EybfbnWRmuLHlfu8iuFVAN0nBrxY/QL5TzEtAe4F1LOwFe9Pc9kLipvVQbUVuXrsBqICAl8n1BSU7560FP/cC1ofJyNsfODQHvBzOXbqwKXYKPSEjF4L/OlaDzrAABWYKAdBAHF6TVcwe6xvCuT72j7Sk1Nd2zFOu4HaC+5NzVqQrFfEwGfTBU4ECqeGv8hn79c+T0VszJATF0OKal5/Vh4IsexKLg9lZZRTxjhC2alsvJGWA+5CwX3WKB54Td3uZhuVt4tQnqmw2HUnr7mH/JyxumnMIUzdUYgWneFSGryT+86r7LnvFuNBCoTLr/GMw2nQJejoLLsYwWCsXoRDYrvJC6ZCYXnHUe7bYnSf5N1M9tbNKDMwCykL/rXikd3HJDidg2DAAAgLsLgYdh/GdmA6KZOd1viXQMq658KPSTdRiwCEZvQDtpv3uL0doJCCMQcBlFOEKBJIM7s1vm+uUQ0nzRC8hNB6ehkIWSmZJCw/HPGCGQ5xeyrkCgLpA/XqpShetY9cdCJkdL1JWE4gqZk9aVsvJ7XgwLmIfpHeLO6v85KQ/9C92N6G9pXIA/Ubh4PeG+KKungPWe8zCuXmfiBBsEIEAVtmM4DGLaLKfVQwYfdIsI5DKqPtUlqcQJDimltdyt+uOsQGPB0KH1BHb5XPX4N10ru6jkhs/N8+wAsPea8nnd0i7dFPpyc5AEr8V0syOYsQ6Dm19vTLzp82SHB2Vgdma50/GaRLAsIlEKwEe+dMwJ5lJXUs2mW7aLiEqnoRiTAOPl81td1kmZ5QQDxBLcgllFs7eEWaxDYMMsK+FruIwdlP7KR37UdL6olIDjYWEIwlOo4QnnUGd57J+DPciBNJSKceoCj7Up0PrOYn0zy2xLQ/nlb1YwSXw9UoqzpV2woAAABTwzw4RyphIq2vtzICkoqpYZQI7lBCUDPwoDBGXYQsguqEp2/BY9k4f1/xxqJjxDWKsDi8piXRV3AC7rSqAXiqOTlkW/182hTFe65UTBisbmdLZThDxegBL8FrsXe9XonRyX31rcq2rjhd+FyAbCpFReXpuTC1AB6SgDJaoer4UGHyzndswksu+DfRy3L+LvKGG/f7ytVlkLQmSxswYPuca4V8uobCzkvZImwtEdM9klYHlgnJM29Vw8OPOCJ9wskGaE+6ZhQoDnOaRK0ZxEcGrbhruv/tA+DuKixy/ouGbsRoo2Bhffz72Tc9LMTIRCMyNWvwlxuUGK5JUl0UB6FXpuY+PmLeMtYw/s7fIggyZeoEFbRQPq2rA07nMgp1nnotXPe2llzFWCcTEZkWa0ftvt7nHTLJ0cN/UTcoiCEjICcBy4cXkQ2bnObVfsfjaDm/c/GGDiaVEkhblK5FAdOzShGr77gbfvx9wH89Za1aQrziQ5KaY4seKOA11wYL5cbezb5+SfJLIJckhKiFQWO9i2pCCeO4sokXx7HmXJfiNAafzNPh56den4CJg3efVo/6ZRjx8af3ZwjN6OsilU4hsszhTD2f/GxkA8ReQLp0vP4lMv53Ntl+/gMS9/bmyAH0mAwD2Vfa4JcG6JI3fUHeWIfSnQlKf/kxmQh0WndSvOJNoiANtor9fmoBp93yGJON8SLutYDAFBduyxHphMnfv6WQ3BJ4Nqh63hhfO1PCOx7HhSyILTZOoAEfrEXX1k/t6LMS/2I5LTYsKGpoaBtDQNkIl0y0zWy3fm7FpPbOgL/n0tp6M99nvqNjJFMa4CmHpQMdgtdwZ/T9nF3b6xpv+YaKLdBTGa6w8xBQ1/FDqKAg48U7YvnCVrxHM7TYLfB3EbDp6pzFTublJstJF4XmSjOcSLzF/QUkKANK2xws/auEsFnGFUjk8BGqsKlnNwIq4QA569ZtLBLgqssqM0t1rhQLGB2DUdg0w5f4B9cWp+oxMAOXgVuSvcdY+0Nlj5Joe8cZazDpqpEzmD/HaL8FWdaTpmkFAgfkQtWNhLXI4bbXlA9DyimxLnTk9isbgegwbDH481NDiGxmPmu+AoRrsFeGHCQ5uxuPK2TQVnaq4TrBT3C/D9S6IqCZPf9AtsHeutVbp1v+gADTv/pQNSw9h29urwZnB7v3Dub1wawVhdzT0VADYhqvKHf3/Dc4NvUjklOs465Vlo/yNqurdtnL6x2RD4yKJ2TZN2JuSubFHN+IJIiG51yKuy5l5gG3vwoz8TTO3YsVtFM3x+QxfI+oqIV1hv9XZrcrwlHAkHD2DAHTVeuVc5qCTvPUoRO9gXjJTWUhiQ1uIgN2toaJT+XmpXVGIe+QwiGX6M4QJ9l5Sy48lwPIXScvm3hjN/i4jwnl0ZLLD+cJs5YEzPORqMjOzyJ8JtOOZ1kVmkpppcYOu0ye0h1P+TXHACkvOCjQ5t/m6Q3sX76G6s/IXHoZyh0Z/IGUWP+KgUJbEHKVEbKDbePfW7e4qAsclAAAIDMCtQt28/3JQ7PtHQqgLwkoa+2gOAIpS1IUNVjHD2SnIsB1qonS4OrfGdTVlvPFBMVW7Wz0zJ3OS9U1kLW/1KQKl4/KbbPpyTGz99gbMUvEZXdnoW2qs7XgVktPCxTdnvRRI7j90xYX7ONUrQJfGnN0A3b3x7yRI4UUx80ZlEU0fuZCxnPajJbjrym3Xdmjc4O3sFrjv9V+GNvsVjbE8poIlHGIFltOLV56JVrf9Gzq032WQvTbQIBaDgvmDuNses45doKeR4qRBYynBVeqrsYnbD29xMW+f45BJU6mQ/meSprq5+Ztqgo+CcMCAdmLwvoeo/DnIZiW2Xz3lB8onv8HZBm9Yesh8Ki5/0EKwf7EFuwKGw9A/D0LrEYCDGmeCzU1ONR5FJ+G/AHDLJ4E7r8inciiJQVEvxvtPK+OQfehhIQo4wX95kyqy+9+f7EZdZVuJD3WGwYzs57Vb5GY06px02P70OYKW/W7xdvddj7JHHvJEwJSdblHzZh4VBifrL/yEU+HO0Ulgh7JilWNR1KLkd/cbuK4ONTNPvY2CZSLqrNV7CuiPm/GPc8lbdFNkSxKz/132NsPwbTbbGcN9uWugAPZhZORuGkgHP4MphYogqEYv0EridfE77nfpijmHIA6wSyGUxJ2N3ylob9BLf2FkYioIgvC2HcTPaIW5xASYPITnzOE/I5jMRq++VuwsAK+A7h07chwBP5BaP4RBn3+JHHLGi936JkS2VCbpratpn4yIG8XPwWus8y/R0275Ky5Ql5Dd6/nWEslISNby4/0QfjtyLs8/BlvVyxaN+WMKUAZcSRJtCdY7Mz1CutN3P9yLbJg2MxKekfRpNp0AMOeAjQ6Am2aeQFYDz33RYujD5Guc1MNZzBoub+pV+K+x8J/7RFZ4+o5fAFvi24Q8qZ4XHv1cAGdj/r599MkG2DcpQbcV7POtpB0sznc2LgCEMbB8u74gmXH3LS1yvjvH/VvgoLx7sFAl7cZCWxnJbMiwmfgj4tf839itIqXnKUbMa5Z4dM7U/YSIXqVnIG5wXsmjE4LFzyUPbJZaIxLYmpwpoq+lrhWUp0AX53sG+0ziTstM4D5P6RTfFf2uuAAAGWYYu7uct068AnMlb/FZBC5CaceE8igisO5RtdQgjrjUkJEBOdEh5hcIqZfpRBwtRv7JMEkwpfyVSJjobVZFuXUxjR2m0Pvih9JM87O4m9WLlcsipWwx8RxBbsGbMYjSGd8XxHnd8TQhgZMPpRZECaEMDJh8N+XO12tD1bjWhLkqVDbAB8TO9TIAQf95x3ueDadTn1KeaFu8nFF50Pf3Sb+8tKpPfGZpIOEk27Hi/FB0MyQPGtSKAJdmXPBVKzbVRdQH4t19Cqqyc4Mk0I4CT8Jz0tKR/QW1E66jalLLeBHm0zYH9isCEtwiEPfY7qlwADQfpE4kp8xt1oGCOO1e7hzmqEhLE/fwjPsDYIAYXVMqGpIQaqxuDhmkjP4IwekjTTDuajlihQC2+xeljVb3PsS+MM4ptHrL40sbur8SwUtLaEPVsZt1h/pMW1UsDI7UZputBvdcLvdA4RmHyARnpqnnDY3p70hIM5n8fZy0cKCP6LDm9KXULXTXLgJHtjTBtdx5PP5+2ZhGdQm1ij/c0SBBvQ3KkVsnyZMrnCejgiZ7tnhRWB1n4FVBCbYC9gaXfS+quOY1wZCPmhHti+c0e9AimcluEwxhk3Avg9oVcl6y7kFISbxV+ikYAxo+SGZHoVpzZc0dsnwGA35K57zCCIWegq4+aTq6BgzH3rFtbZAJA1JgR8UDfS3PVyjMb12nRX9ddFgrQoPoQ63+IrBAs3wlMSlS1+dpDGB21gFYSxwFNnEkdmq8WP9qayJoWysWpvNuplYl+BtH2WaYR4fM5girwivsM/W8WjiEQM99xTRbAhOesNpPlNqrwHhmtm4bJ25ARaW4h+VxBuMvVkEhRIa5GV3NMWhnuMExPQ8eklChkoAfqW1ZB/AddjQjel6aSy/xJrsLIdRIr3htWiP7RbRuw0iMm6NrvYf92ArdjsbflFg3q26rCpIAeO/4A0ATGNmoIa2wLbQfAFsCjwA5Ynkp83EdQPLf/YhPpy6kzzkSFVUG2x1TSv7TsaaoMp3tZkp9ugurDWllO7m8hPlrRBC+UzCFs42WF8C8c7MOCumC9wh4x+2GHws2sFWf9iXzpB40mX57qgabM7z7awBUQ7qAk9JwJ3HQ70L9sJCVJ+44T2Wv3Y3nYfTdN2pjYDjA9dzBVqVwqZOew/KhSpqiJ2U6OnruZRnFU3NUf5GoAUnSp6T/KckVw1kN9e/kRGmz1+lFevcsVQMTh6GkX5cHwfgXkaITSIA4Rr+hSz4WG+LdiC3Qqb/nuRvg7oMPRdC/wW/VTp6qU84esDkmjdroHyhsL7wW1BQwNxPOIgwJtradgdHt0rGVjJ6mc9luz9KYQESACrbI1y8AAGABzLZROw8189xf1dGtB6ysLQ965ky4zn8PlMEDnbBtvnOb0/x3B6TMTWwFxS5+TGtpVqJxLR8tb7K16007tmv7ydxcYBiNiaf10ZOaOYi3++IPI5JQS8cZ3KhFt1JJLt9kaGXs+VnyPMke/ObmqdZ7YYu/J3Ux38Cn9V47hmT+jMwArEz8DqILy1jmtDNdxbCjeQqQT11kcy52FcIzsS+P4MC2hK6vXCgrS9KiVb63v6wV4mjYN1bQAAk4+yL6fyEj8crpWw9OMZJd9Rm48zVv7656rR1vlAJiL1jaRmKw17vuZl8yB0BQN1NmVuXksGcQ1jhJ7oqZNpIAEtNGirujPP4wD9X9gra1Dg7+WopMRzNKmFYFf7s3Lb7NRpbH+Q9bBAu3WeWCDKDR4Gj05YdRpsZY2vp1cgxE9wAmvqcvOeNQkmBop22YrJtOU8jnRPnK7GxAqswqLRkEkjGg2tV6m27weBTqfq8Cc5iTaos8ot3vYzE0rI9F9LeAgMvRG8d8KlL1witcKbN5BL32Dyoq5+++wva9Mp4HwTHvnix6dV74PewYqIC1xWZhmHXiiG5KDAdRDOFh3MMn14uvSgAYMBVBkXk7eh2+V/ES6OVf8cFrG9iamonJq+XvEZloD4WfGhf71iNrHjhdCwY1xW0Hl71uO3iAltCuGphCej1diNXaKFOCiwM7UncGZo7SGtu/U7Ad2Sqj47LYLqciJjVINq+lQUudxhF7zPqTR7lUB8P63MWzJv848euYgTj9KKCmv10yshYUBAdshkzJvEEnWPxkEaC3ZM0jZdO+dHRLtjkQHmVyItOmqsIp8wx43t4EI7UXh5aAxOtU5FsAogfdlB5CZWkwkzqdw0LrS4NuIRPBvL3owL1K8CkHzOD8qZRO0hLuQQ9vuKuf6kUOnRaUDbcMGxQZJtfrqQC6BlVMZ3mzWZHnsE8HDTwQTOOKS9Fv0NJbpgR0pPazM9OXNC9T14C3ww1wA+IyGDWJPuNwGb5WQ2RNvxmwb6za8M/XmgACz9W1ebz5IHWyEC3QXkbAlMvHS91bKBPT0zObytZrLuldzZuNMthlLZZ75kPfgRm2i2OSG0qrw+M1o9g3oPUkEHQ6khIQn39Wi/QXOBh4dAvyXCLUshBBf2iZoD2tWMrvNToq4dG2qI855YJQs4qVgtE+WGVepbXFXvsl/IckLhYNqs5LQfXXiefmXhUBrgB2RBsADf9yTZFMixMjycfduVTK3FrKV5kyRSAo6r2qaMquU07+Tr9J3zFdjE8u0OuK77NgBdAlW7SC1DPufDOuceeet+liuGqLlybugW4JDji2zd/Ptln7qXb+hmhQgvBXQVjXPR6c5KmKdiEPgUXosARQ5g64YVGoifZpbqdQcwVlAQgrBBd+QdCsDZ9pjvc83qPBtcxYeJFK/TfRi7W0t9lYPilo74G5FXe8A3HdaiewvJ1mWCR6XQsIhbthQVeTLme1upJr70KRTW+6EJV+CYiz8N60ndFka6FqAAA5Dy6KjFGYwvGMZa05B+Dl1ksT+XTJ8EFQE5la8mSxwNLNtKluTGhp52W/NzkfASXPJ8Wy+frQ3gp7Kp/vkLICLpVEayueRdzbrlllUnOik7o0RdARaHRKBCfAuakZJ/rd0FYExNxz2iDck6biKqKVobtoRVfxv8z24wm2OeXlZA/hAjlKeDZIlTQDAk2bpmc95w3OIr4IeoNRiwpKzMPv4gJorbxmLSTC7WdOK2ODWZtENrJZZyw0Iw3YMTiBtMf17KSSQKeJFvFeRJe6b+q1gB3OkEAAYnBentG8hxkpbVUYc13CfA7qraGDK5tXKLcFi2NFgfLyD+OoRo5HNsyKTP+JtuOQANjFWgtAAPqBXtg3AY2Q9yh9x/A4GlAM4nTjtHIZSyuZD6uA2ucvhcNqCIUXhbDMn1ibqRntucpKMGoo9wnwqH7fowPGHxBb/6U5W0RECz9l6fLC8p7+PEn/yHImS6jekHdXyYJFx9BL8RL9pyxYm8YOiXcdVyA5Trs1X+LILOAshQg24MSHGVqo+E7Ap9I/JjXhofTfAi6CSINrqn1U76cMkUrsgZ36gNs/jnaNqCVrq4+hzlkAdeHuuV0lE7EaR4k/6ikLSAo43RTwOdRg+DblnCKRL7d0lhl16Z4yLGxOzSSnmZFlR6Yj5wpn1RlVTBPXovuj2cM2VFXGMh96c6qjhuoWzI3GrzN4LlpgykdFIltluKZ+3iS/TxzUiSUEbUF0a0MX47eMERK98xRc6pcHfWcg4E2LEtMV47ris24cZ/V484g3brGvMqztklkGlo1piQPCf4WrMUO1R4/vwiYBfZguloAxOBvqkePtQ9TudM058VM63y17Kdf1vr12Oa12Qo91vqrkjAZzy1aL2yWhaeaeuf1jays55nPkH3FWx8QEp+wMqmpRyEb36LMLks40xajkd9GbKiHJg/cFajsqRIwbyX2YTNh3YMo/AslDxlqaCXf5q89CRhrB6XfLcT8/T4l2GdKituew7C50PHNcVcFxdGr8lQwhjtr6/zfMATthOud4ZHxaMp7TdeL0IYqzuzg1BOVvKcI2gNXom7DkzJcfrwAANHbFLbVNjYfGbeK6GmRF+KKw1DR3Zl5Mrqra0v9DyyG2AByeRLibLIIW3M8xTA49J0whMXUxJD5cMOg/rsbnIeeTyCUKP3oMzB3VuMP3465LOnji3gPNyTmJkjhhJiRHiakBC1ByksuihyXcweR/h228leU5i06KsI8k/YDok0T9ZzTMcFKSl9D66pBu6gMArTPge4+W2wObbSRQIv8qKlm8edft4shWY3J+X6uSToL2KAt+Esuv+Ri50qQOC2OsC015DLbvF6BYLnROyNPMN/6QRmPmoJlfkBTp6D48C5Ae6RkiEKd9bEpb6yKSBwavqt+logFSMfeRJYMsP5v9dn5CLgv2nYw2dvpL3L1+zIzLVRUicyII7WA4/GVB7qHfS9VeCtg6ca/uDec46TZZSRKoL4Omm7WZ8Owmjin/N+oAAbT0IrLrl4FqCJ1UrqpNWPKKETTsOkLo6ZztY3nmktKwusMdIDenCYhty2lVE5jKm2TBOSBnN47LB49JXxeiZMWas5zHBFgXbWDzFXXvpH2B1KwgY0yfkWPU0wJ/zdSCsMCmrEbOxrChjJDTGOuzCUJDcvWGVmMyDcQ2AlHC+Mm/LNO8qYPyV+PhWsortu8TPluTTqwo6KT2+rlg0iYxl0lTO/ZvYaNHq+6eRowsBI+fW4Z2NQ3k3oTZqRJjgbtCEFGDhdPGAhg13ejC9sFC+pIB2VnkeOJSPdCp3qGswERjCKWImXwopvtsANaGC0WkQ0wox3kyVhlQ7LSrgdJLqLKOLcK+KJAQKZwbBARQsnQilNymF5Um3Pvp1qjOqgJy3+hosIhg0KverOb3lxIPeyqWCfJjBM4EobNUl/5n38wYdYFzvkCMOEpkvMNb2AXvUDerP9njqxhD/eS65kiFRQcmaDaS8pdw7eR9rD8devxC9oWsOoPhGbTnFoIRkdUtNbqn8tdM/ldb4pjTZtBZswRFb6VYJ8Z9dO9bVNjL/ionHRBQrJc+IDkRJyGRnEqP700q7ZtSbqmVaFItGsAyVZMvXWNc2HiPY9zT9rsGevgYe9uaVji+jvLU4Zn9Vpb8cX0Xk3aCS28jfgPdGxp8zM9O82Z4gIOfeI+v9ETOm4zLfv/S74rIFGWRlcEzvPcqPq9oNpgWF05Ffye0OZ2BxttUHGzJOSiJgb3PaKExlUlQMLiibwBGhTLna5AfUbZuvQQqquTMXa0+rLuVTDzuzxc7JRvcTOxXJKSP4y+b9XWNcPyKfsIAemRgqqRs3Jqln2A0C8MFBdxoxd3c02U3HB9hBogbLt0X7HaQ7aRCHtCHtSv9tJM3XX9RBfe+3LNYzXdc4zubX0sR9/PqELsBzED8T5fNEUIXra6DsIkNoS/K1j7ovxFFmRwkDNwxHqipwoUbYq4Yzx5R2VmPrpaoJocxIPwu40V2e8iW+r/BDS0yHXidD/nhAAARHwiIYD1pSb5zCNefpnNHuKMb8HNxZeGG2H8GEIG14QDnBsONozu8SxaGXRF01UJMQpQVHH+McLrAFVDhkfajwiKh/0jyKYWOPI+rYQ39BMImVYKDa2c2l/A9m3B9DTdxoZvvMk0GjQnPTDfqdx5fDOSn5VhF+T+S2c3uBpsXk5nwtG6mG5ylbgh2GSTSrwf+aLUcoTFW/FBkngckxDOAL+aAAoxAfefL7Zj0hQJ1mQyypEMltwsp5u62GEoAu4ZK8dPGxTXcTcJwX9dtlNXPDNu9sPraUrbpP+glpA1wISer6tjINo0yzxG3dBBCaS2+heWLn7xLki5z8p8ml0uZKWklrWiX7sgzUdl0RMVPQMzJ4AbRxFXutK1KoRWgMvp2ZSxfrIyGr+yqmVgDPItHAAErL5Zuzw2Fg4RRDdMz+2bfnhQqqMBrUCrkqY5XVHujtYPD08EZ11+SEkO+T7ZmxZGOutMV+g3267y6kyzwB2bH+y5nmagEITLO1CuyPkKYYMxOQ692SKfLZoshihrOpwIcOktlwHBxcv2H3AD0MbctRlijYAeEYmfey/+Jml7kr5nU90uK3kEKgIIT0sRaSJOyIe1sjPIXZLkojGoleCATyigMHbrHUWTFB+xhF3cHsyudHg2XZjRCh2uEZxxi3/W+lo5fUZJINTjAEzsBfifu3PGsGtrZoZynAQilS4j+ltcbZL5E3kGUwzA1qDIEbbXbQlmulXbTxS2j+lXwvdk2K/1BzYuui/nHHGhY09f7uK/D8lZKaZbVopE6svHoah/Ot5iYuOw5PibYJk4SA2B5badwUL/5UmER04wiZ4KvaJKRjrrFMTOmvNGG3c2tCvAhFK/d7kLBFzVcZxiXZg/oO24AcciBSeLQ7NnUFOCchxCHa0PrUh8DMyuaEjpYNBw5kPH9kDVPFne/HkfbB6KxJMnF4cMi5Bv7FId9qA8Ogh9pawWajClCjGOyxeB2hsRIFwjrDpURDKCy6TOzTcPu3j9el1tHHqb8RZZY9/F4Z+9wZK4XIiFFqFkRsWJMk0W8a5MPerFJuqUiqehSW7WJKf1iYToMq5zz/3bD0HGgopdnNvhXcLAx8+9XXlQ8PdGp1Mowf3KemlWhjCRDrbIWTnLDfNneOkAv6Ywc1mWuM41qSwHzJ4Ttvi2VR+7gRwP13hSbSsWW5ihei6yFKZev9PbmAGDp4Hwq4PORUkydiqTk86coWv2yb4AAQX51GOI+RY6bm2lV5DZUVS7UhrFPQ5heog/cRuP7YfMs3i2bwkPNyUdIw+/DzvsXJPC+Nqikof5GoCqeXqxoZ+bQEIQwPw/BewRg0zpUMtRBEiU8fN+dHGyABEgvkfOAFGRpt0hjtfzCXc9WPLeIiJwPwzIrEnxbQ7y0tzCafuRazxFQOFq26ywSj0Zbc9Krez0dh1Fp0XZ7Vjn+BZ5qtXCVmaJ5Frs29Ev8ACK3rfYASrx+e7Uo8a3MfXeL8QUZKb0dza28rAXYI8FQXgT7Irtc+FJZSuYS6v9ObCC4oBipKw5gNJiaAtP2rQR14mbQBVlibLnGlrytjQ+Q6JywJOCOjm02B7/IFZ6beOaJStnhp4xWk1qaUi9ewBxOs+IhkOLycFeZ1/U8rUw7U3youerq0tYg1xLeyqwnzeyzEe8BqrQFAYzeJXItTlEWQCbRNp7aiuo904jBvAOzrk9/Rcya9ZwZow1xvW/s/wiVkA5KTBjMS2ZM4HUC8SIKnMq9nQVnnaQMP0W+kFHJZW3oZHmUPFVRTQX+edFzYANfx6wAEzXJVWbprk0g6WGUOnE88XoWQXcMKL7zfd4p4XGRt8BYQlyPUgC2AX2DNIHF+OfUF7jWFQYi0NQJjDHyl0SVOhqmEEtn38jdgndGCbgFoKXKp4FOqoo1quXvf4WlNGZ8pUABCBZAChyHfdow6GQ4NXRf4VeK4Cb/10bnwvczwpiNjidmdd4HyHqSH6XPpoCEVwE640iOm1Te7o+gZ4GnzztdBDGwSdKwn7I0VH4LD2l6anfgtxjR9amxpaZd8kQDlqyF20gvi4GakY231TfUKw929F8/LxhZcEdhubwaRA8H3fKIsM321R7StCW01oX/gbRy6iqU+eG0gmowN8ndF2ZgUkD1VOIZgPf+KFpqFejznupR+wM4k6/2IUr033dvuYdu9fAKTybXtw40XjmhXBwbYUmYiO16VRx+WDyMJtHj1VHB2IgkEh6cXrdNGvZtuURfkTKmJ7UMW0l6CjCqC+WQFwgbw/3BS2+OYHSQJ4XV+08eHGwd2UL9fdKw/r4DvGlo1jpehDq29W3BWcnhSxV1mW/r0h70l0I2Mfgoa41dKF9XXVZb7+A+w67XrZAPDi3IlDwvkRPTrR5QJ3NnBZr2oDWAl6v+0wFbxeAcI1teU7uo1HE3SBj83qrQriQnNnf4D/Ajmm3U20jg0bqigNBoRvrFN2mEkytVsbI0P90F14Cl6rkWjkKuSoSXZJfJO2KY/0X4h3cvexY9CESrJRPsoJrrNxGDAafzVZ0A7sBZjEd4BeR8jUxY3CQq5aperkzi53NOsToLSiaiuODVEuoH2chFqGEyeFkMx7ZDqH3VMkYhFHDJMag719pnygbjq88XUZu0raBsOSZYh4c+CvcTucy5fChst3LwaroX9St1ETHjOYxCFAACAuJvoqy6O4PD8uy6G+CLjJ6lfP8n6yQeatUEV9dhEAowk1d61Rdl5REoAHSNNTCs5mavOj5XvVEnQPWWM0m8mmosLa2RI+koCpXxVQ2hEsDorQy0ECM7sI7D39EcOGZZ+AMLJogGfWU2rS6UQTfseNGxfeb+BxqTW+CeQ5KZ9hJZ2yjCGq0sfxPFfDg5O9D+XAzCyXKaKZQOSiJarEQEh5vNfYoZNeOg5xOVT0/2xoMJ7oZOzwC7GYRzouoHqZi9kNbITOhnHUgMrFpo/VblVGxz0mFQ97cNn5i+sEMz1Q5KZktoA2F4J39lo4BgFcnyMRhvgg2NyppkZzk2GJ2PEwgBdgyoUU1N03pWcNXeeTDUDlwAXk2ZwA/NHO2zk+oeFne0mIwcAnmvN4qNpfI6W+W4su/cjA1ZvA9+r8cjNOsrp+83nk7O1CATdPioitWMwij3jOKJio2m9FNEfl2MoBJBdeb2rtAlq33bms4nE6DowIZ9AqIKUXRRw5ZN46tUkoQE6w/ebZKD2GHiTAWwgMfZntWrI3kg86J12V1G9xmS3eO6az9JvP+RXo8QLBqdJZBwR1nb7AoIrzKJZeRLAzjNWWWicWYDk/BFxfexBDDEbnBn5YOIJfUgCD/4mPgDYesDWNpS/vJjbrLNIAAEP6K+Dot7fkLLHjDGsZk8Xohrj+MvdPaE6ESsARuE6FZxIY6PgNzuKNzJiGphArgEfcx4NEtwlljP3gcMtzaePDo7dNhaKHKDd7LtA7Cauo+a5/r2qMvnXhWXypEk2qEIORxd5sakkRjgsh8cn9YEq8XNiL0iotDrAKriph5FAxTES+3zuZ6Le21ar3qU8lyarg41CdY/9KIqCx1EHhslKLP014odMCWtm359fK8uKNg7uYRwOS4/BhtjbL0NLANzG9WHy7Op2a11aDMRKQnVFuo/eIsQL4rWpxVy6/6UwMGdpsrEMP+5cNQiThCqfGFPtcod6jrHLR7A5/Yh8s4tbeXEP4MFQ8JnRgO05uItezicD5n1EWCjvlMaPi08bjMf54uiyTQgIr0XG+DQvHkEkJiwfekDmivO0KoRCZP/swkNHFIj2HfClTB/b7t1wF72w6VNDL+xvCful8ltVBIG74slG7rrcnJwuVAuLVwjthKMVWTHxU/qvkkpUa00tjzJ4HoLcxJP8QdlIrv3MTdUasqUd/TmRblSHbHiAOzproFPR3dT3oANzyrMTCPTvm6f5+9p6aIuWMJFdqHdAhw6pJ6r/xTWlNbaRV6kLw6pUi5j1tm8WvWclyQo1MZItCT2G88wT8teR5n7aX1OklW2LpTTKmLFxZLh7tJYo6mqKd1NaBq7tOFLVQ3hycZ7i3rs1mzWmFGlGwfJq2Ku87QXD0v3MfvjGILzEDjq5hQ77QEqI4QGhtUcWjlI4R/grdnKfOfsjYrxi5S3Ej7Vk5S/a7hghMdkCG9WgEpoauMlY2WZ0Op+nUNJLrjTQCqj2QvgEAcjxGZRi21MW37S8WaPEbcAYsqytElQPsbWurm2j8csP/+NfO3Ko9Tk0Q7Gorh2E9G25S4Iva8WV1zGPlZrdT/rfrcV8OIXm70RcqCujpP0FRJadbuKlyFP5y87PbDrQVsMtg3pG7mlCSXj8skBj8D7NlOqAh4coo1ya1k7kmBEvt4P8jaLHJBjelC/zfX6KEDnXzNR4tbQJII4ljvC1iOTh91lcfOilOXp5shio5DCN1/qPfbBGp2y+Tpj4Y9AEV78xbYY+LL2JwYZDPWqJ7zpLIOy0ojOsMBHN5pkcrxtMndm7gaMm1fMrTMZs6ACnQ/cIjHRrtCWf1b1qAGt+qxMvXCorbEUFgBM5TCgj08nLdACJNNnAb56N7ikZ2j3zdL4xq5TxB3xur/Xodgg5ucOQRQbH/uZDuv8kjVHtC+ZeFXzHvaNbbs4wM+y+ArgX68eT1Lve7CG9J3L1hmsPwzxpVOuBoSZ0+3HI/uLrMhBsbxxhegkNAFJ2mQ/PdbmE4AILZUzEh6ObJ4cwcMgXtFgwuuTb1+Z/NX21gF5WJO44WTkqeSrwJ7YxtIiTfUXMFXDP42ndXPhrwJDa5xhaFw64H65Iwt013po38jx4JQocg72KHMIkg3q7AyqZkIvKmrDthItdbag3sqBXPZOjlhQP0MOxrV7zHTnaYOsopb57et/vPSS5SoJX5pXfib5XA4EMKZvUbOv3cNvL6lPixOmG19qa7p9IW9Aq35j21bjQt4Mk9V3IamdKu0JcV6oVNoo1e6d1+rqYcwBon4ggGUM3htSYfamMfLwOOD1rz9tbiY2r7ri7sgpRHLFihWLUmDv/6IRUMifToibw1n686GMZ3NiOyMuPTCZNR/LwCpffJeQlU2b96w+EE27hIWhIfPJz9YE5AuvSvkSi7Q7kiirT1cwTZin1UDOo78KCM9O5MwPmiRHWdzvdATt3HPnVi48IgyDyLkdl18ouWHI+O2ILbTDogFmlbh7fcSjCQIr9HbKtwakmcInn9dkzokAURfeIEVz0delOFakI4jvQ5+D+P0offbUMmfmABlP2P6B5/1Qur+kSo5Wl0+nJRHlK4f+z1aInYTThwoeW9+P7M854W8+VAijl/K2nrOi0Nr9110Nu1q2khpW43dUt+AWTgi5Da3hnGfLSS48/ziqVeskp2LM85xOGoqfy5OQRaq7cxSuS2c9EAVVjYUpKoL5cRKsjd5ZRl0fVekR+q+mKiOqoGoWYp2GYJ5V1KGmtmVi6Ax8oLeXd9F+NTah/WF8bQqirZAWXpVzhhKBltjDoN41O0eiIT7RvcpJfAwUPpuFzBWy9Zp2tCyfRiS39tLvYI1EXO7YOmUjhc1BGZ1LPYLaC+qWw0+/3ZziXHYbyF2yiDjvwKLlvBhfovxjc/RIr7gz+IqlRR+C1h/oKXhu8TcV/edhMBju8Xel+2NmC9JMMYiUf9BcxbDMLzKEkzojkEFHK0IZqtL8Q47lyGGU8EOVjd93PJxGF5dMtl9zX5Y5Ecr9MyhYK3/uW/iQbpaOf1LqTt9JbkXAQ5Rab2Z5Mv948NkBNv/JMeb1xBYErZ6wtzSAXDj60GVFeyxtLav1UALV6SFtVndHnTlpjn4qmsUkfbyIz92B2cv6/Vo8bHmlQeM3dOQDaRFjuXlOJCB6Vi5oz1Ao0ZgcDVC+z9780ZPzYnT8g+DYpIh3XkEypSeit95E+ZIFWUuAn9Nhrz+B1lvnNAO6JTYuq0CbgESAAktAsMdbBiEBHnmXTrVNZ2VkXVx4WTC8rMs4k9c/52t3Y9dEGr0isOqadosvoR6s6g0r9j6eVLq5xrl+mAKa1PKe1Dc+Z0y0VjelwDjCnmslXjq5jnIgA2ru4fhnBvGIAxmJktslQ48v84MwOCh3hVoSE5HoElK/+7pX4jt/f7k5QQTBNCU4FMe6dw7Zu3tZlcOQfIEhikCLhzF3yewAJzibIm7jFI9lr6mCEC/VOcPVvm0teemZcE5g3a6KfHZaJdHQ17j2oC5TBVejsjktFGNSIOjvj/CFymUZPc+yRVdQHf8RF+A9UCEdOArDL5PHW5LHgPweDBlQAiBjYCwyeokDPzTBf4VQsDbWacQkOyXNxs0JTfgc2+3hmHPLSS48/ziqT3PtUGgBawZZVjuU76MDd515qpa3RA3LqBsiIiJgDLmvWNSFYzA1BqWot+gqaaSWkGygxH3krv1t30tf6wQ2O/uD0Ubry/1ZQ8gi+8PBbO7/vxRqLEiruQshAkWFPYnwlCQIGAuZL2SBKUt+KzuXNhwo+zIHrwB3R0B11uDdv9c9uY78SQotqxgq5GO2iM08bdbAlW9Chr6pu44niICPwXsnJsaHnMa4N6wKgod8Vp3P1l03zKpWf6Lh/esQ7jGYi8kga66VcLczHkTjxklIAlVKm1L/zpc3iA9N6OJG1TXgv+gvorv6CCpo8lb/SPpi4yPD7V6A5xeqHx5zBHqZT5i3H8T/H4Aeah3fElWvNHkdud6tLRunK+aPfWXTb/hWbap9eQ9Olkb158pePayAkdmMui20ZfK1vQnq4EHkVbtm3Gds/wQQmB8ONKofmykfLJf9zOPqCAMs5BY3T/ctFxFAO8ZhS81ToQrndgKRy1FGQlrtXY/l6CQc0cosn5plha4pe+GqGRpRGgypc5ZL1Nx2wg7WcAKQ+ixTHJJm2ZdqW3TRWFYQi9G31XI1fTUkRZazxe6yGF1ZcFmgwAhzX8Gww/yJldO3fmhma52tRdnGZlQ/HB4K/DmZHdkazZmHxMjpxq2K1jET/G8Eo31UvBrIdtuXuB+Rpe73BjPIsjKmphETU3VuZc70ny7SGrV5DKLU9CYIvNM43gXMYXVq8lK4WYoy0p9vWFqoAPIZ3tphHBnz5rYCtH9cb5V62evfGKfDnlOImfM4yUAxn8slH0EozZys3GAXG+VV/gNj5JegRlkvR4V3t7wH3gkL6NKzzMn8fiz6o9KJzn52WUFqlikN1u6EoB5pr67J2nQvQyJAalsG6WSppbj9hThFakuhPV4QcHLrmCEEYccd/hviWwmcdHR858T66ce4wXE/fLOWGkfGbSkp+LfrpuogwTHMETOuOZx1Y08ZRj3vELOc/71v0cpty4HA5PHl5JkLiHWUr/SsjudyYDKuHAUtfS7h20mq96S+86R7EeiRR8N8cHocz2ziuupZE0kWq27MqwhQOKfo8KQHKWmS3dPBARAodpawEoui9TRzVierAubqHgSiMFHYAhya6704GOUUAOOLJxUgjyr1OUcbA5cCQfphVgnJTFCaVsnfgwrxYNMoq63gym+1Sgo9ouIHnuWQ3uje3xtZZIvso4SjmVGwBU4TeDMrzjhdLORLb7dljzrq7gmAilmpYL/R2twfeAAasqjzNRjxRaMCov4BlUhqKEHgPzeUomjkhdhQ20JQv97FTo2fwcV05HdjVnlo/1qsRhp7h+RRR4W/+2tmQZBOZp8AxFNjhuAm6eGHAj5Z2ayKo/4oPIP6WXoIVUO34hsAt9hYSMLE1NvbLkMEv136XrgLmbQO4sojvMsEocQlvuzqWxgB+MfaVob4tYgHDj+aIK1SEqAet6yx9JDO235XvpusHEcXaszmaTs/UoROYR66wCu4SYytAITMX3HRqFH78M4Gw9MXlMI5jcKbxnIkS+7mfb4dwPHT9V5MNJE6ImEiAlcEBlB0H2S88VyT3wvyyVySp+S7bP/ZoRhye6voBjCVTc/ohFFYqiBlALK7BHemBBbHr206yo02EzSp8V7flxkp2a1i11WwJ5kWJntW2jrb2yJmnCxCwQqXJU4JvNlSNZ+Vu10PI0DHTKCIithRbVT62JXlbjrGH4gqzVRiepVxqBArIBKQHWxKE9suzqs/rtumpfnneD8hiDk0qqhyGY/bsKXn9N0mSKUmZ8Mep2b/oSXbKe9Uu25U9tv+HRNZFWslnypsMcaUUKBWLHyBnBbVt4pLZ10bdWqH0/bUu5+8IMm8xTYJBQMKNBnJtUk4223LTUkP92+1rwY42pgPOZEt18uhHT4WtFBVg62PitbSGPkfPQ3jfaJyjfxDrtmgaLa6dNkY4X9hWKR2Wa8ACoggW0pXuqAA3k3U62UKnBRYbplrDwoQg5r+imw9lvyRD9GBXC4hVFsPCP+4wHARsHYCdWWxicJHQIqKdBg8e3f9LcmzrubsaPmuhERSwynrEWpKCAgxQ2W2EnrECvdyoEtaZxCazDHH8y1Pf+CcF3a8FLvBA7QpZq0BXqZcZwm3EQ9Sy4qNNS49/Mod3yoq/XlCNj4BbfC5C+Jdv24O/U2U71IIQxK5ERnMCynKMPuNz+wyHR4pTMcvI3HR4BecvUeDfnDUcKHdFeGzo8XSR/0JsHflD6ttI5v/ybEG5q+9EdX5XgmV6n2bW0oYBVtWqGjkvvEWaKXT4cOhGAUkX0L9Yo1jccLc58Vs8ZKgdGIh8a/FW4l3kCNpscQ/PglGrEHLz2ikMqAlK9EkBKzwVDz+oT+KkLsBD06gqJQie4ULvnL63dgrtsrHH1hwc5tn89oLd9MP57zKDHqw74ida0BgFSLHh9kWriA19t+qwdbcbRCXr1E42tg0m1vqzX60ljVTiVbJOz6J9fs1mtuZySwkazjq9Hf8e1pdDSDW7zktc0mZRdMOslaRDxiqyTyk325rLH2TTYpvSA2EOpuO4/XQcNmFvWUnda6oIqe73n7P0t7zlpBJPT4Mh3v9Thg8oZTjOewquJrvqHK5d5qQeFjQ2nIRuDLdNahbxxkFjNn4AIhBOgCQ6IMqvPEx6JQrSQXkdb/BrLRL9F5+ho8AIb/XnhuGnrN40Orc6fjDTeJ8ugXZ2BkFVAN+krmVKqezzv5THKvgi40b/HxQHb8J9ZtW/VzKcZIk28ZHbElq3fOaZPPiMqZ9lASfYv060YZ3DqU564RAizCD4TRXYFC1Wy7uCq0M8G6T2u3GzXxlgB1TamCkjbrnGMd+hhpIGSdtaGO7QsK0plZ35ncBJRTunSlQGnAglsSvExqCpthjR7aE2ZcpvjYRqoV5N0EeUa0qgX4MWJUCzmGlGYBdRzn1ofhghfw6Ts2k3hJZInsKXJSTB7xyVAyoXa5qlC1CwJGuAavtvfx9duVYdB6VSLXmY041hccKVF0KJUu+g5l1k/D4526Mxki+sWNPK1eIvVT7tNDWR7286Nhys1CRQbXc33bi2qqTeVQUUzM8A0AXyqoEhKw+6W5mgJJyIQseRSCswSl8yswiT6VOKhKTPoMygLe3lUQ3LTPjIITndwPwvZFWqRKaY91wLfOpJLYMwyLvBNrnM0E5iBdLrdxfOSlmk/ZPuzlQXcb3VAGyl+CZYJv4Mtfd5+DyTE+iv4TFAhSPDGECCSnDY49We+9EaJTlTeVDUlObkay7GF9Dx8UrgJ6O6GLO2x55XzX7wj9hSm9lW6Zym2ZWyezY3mK5vUF285eIv4KNyn1/OKeUwfcQBmM7JiciDO0xoM8HuFuVlP+x0tNWlyxW/TDOxGWMG4Vuf7bFDNWgQUdCYrglRMwFok1aIVAVIkKVH7AVdyEL1rmfMjanN1DWuco72mRnEJ4KqDVZJsE7byQLKtWaat8iOkW3HaVBIxrWX7GlF4lcorJ53PQUggFvzzIXso8SLcNl2JZyLS9/zSADI3M5iVMBGTTBZaeY6vgfEp7mZR0Bfrryp39iuuXf1qL+0UBYiSFxZQ9m9+63rdNFqRN8rtvmXG98tr0/OKhaUpXBUUKiYtlXHOH/yHOLc2wcKjibOC+nUpGBhdZhIniAkPRQS3yXcwez1fYBlCIGhnl2VCtB7FiBNPdEtOCcfj/CsuWDdPw5FnfrzASZwUr7dk9sryheFsj39sAeyQBkzI7PD5fg4MljmtckJ/NQoT8ZvYhF1XBGlPrtTY70eJeOvE29SpLzsD4E2mqfZSfTQL4H947ONCxRO7a6FNLJIDsqDNy+f/0vYw/2A9BhwgtNT61L/8onDtplc6H0CjypH42HK4mhECQ9l2dsF2963qeOudxWDcQVYHp97d2kkhT+//eLW/Rak4Jn+nXWfeDc3JvzVWJGHTLRGJ6l+1c4y5kL3xyDKigOJRIjlOaQ5yPEysw8RXytg8ej92bLXC/3S3DdN5BqcRjD1jx9MQ9P+Xpk/Ql4RxyyS/hDxPc2A05Fbq0PQjRrJ3483bJF+H75gajZlAzP99qDXGvj2BMnN0oMYiH7kk2ImktzR3RgKlsr43uUfafKcJGKetxBv9gQmZt4k3nxGRhJ+eZl8THPZ/HgU/ZwUJVVqUuhOOONNnwflWODzzVHW9d4dsiLH7fqtjpvInkyvn92C8JAi9l/PIK3px+1JiV9EDXggP5AHKuq7/06o5g5GQxrKZcnU1XWjiCVuDWdwaKTdO4sEKxmirrUhkGbo2UcJmIvdDd5Sr7r017my6GW8vTPPEn2eUvHCYditKkkcQ8cfCO+1ks6YhktTF1H5qv3mL7iR2lBHoIVgSSaXftLJRbnkc9zCN+srj4tVFu58WVikUhw4OY9Ssbuo1oUr3wQR8DTc7w7zi5nSNGcImcVd/heKZqKkThAmzCjyLq089htNkG4Cd+wHjUNXqQWXCyeX8TrU1IBEQkJtW0DI+c2kgSP/a1YuhyLHadkKdP6kLpWp4XAHxmh8wa632WWhhZVfln8YI5v04tsuBaJbS1tt8bzUSDxCEI3t1/TqiYSgmxhGNb4BZFW1W7yQdGUYmMLKXg2vHYaZRwTUjXwG+tGlv9voE+ZIsfqXPwDxjD6g7ILeMoyiDNlcZN9WZXngRb0mCMMk+Oojwu6epTT/zTyVvBevZpctve8cGfzDsV65kpz5GQoPbyaxA8lZ6Tm+PLz/IPWJKbmtj6E3YHbw0Zg6nzHSLLgzednfYCC3EXJrdDz+sHpxVvrUTFVK6jVFd1A/Qrvb1FTkQFzOYdIBZWgv18U+5GJcz5lTORWFWLwIY6+6rSFBaPAbAcHn7TUex+UdA1pffSAe15jcUtSBERX4AlLmvDpNdIBhVJ/2zw/bP9x9r/jkwM2ZVABsvBdebqGBCbQXOQurvkvsmjd3BuZT4BdT7oi5xaifnfol1EzEK1P3yxcJWhIx8gVuLWRmz0JLC8E0K3MLpPIE0fymS6a3STiflmNLyYJELTQH3Wt5j8hg2Pw+eC5Jzw5A8fFnDaNSc4ojrVhWbRceVjeDMNr3mU6f66xXOoNkA5FkvVXkjVpVdrzYFVLrtNACjQ9XwUCBRym2Rt5TxOrwgf2XQOtu7GDWMr0+R2ck/baRxvDkjyb5vEg+rMNdn9zPxvZM4Kd27YKWKHSkgeAv5tYuK2T76EQmbE83nmPP+pYitN7avZDE1vZ64uhEutYCx5ucYKIEYA7CVLEhpGpvwhVgmO24ls8bQGmbNXzqOgP5XKrrNjd+wnxoHtXKLDVXXs2oN/IQH2hjUPNwh8mhqBX0XxEdUTYCHJqgMfwjYtyoPH8EnMas+ceEehba/R8emyZ5R1LTRPXmmDe3opq4zywm+fbjNrT2kMFf3OXPJ2gUWNjvy3uVKuClu1hqgKHqK+jykujq/HOZ2CF7+oUAOau84LggFbyG79Dz2KgryGO6xAx32Sdf4UIquIWBpN1FN2IAPzQ3HJ6joyYbnjJI0ukpTWTSIv5yJe0SSNVHFiXa0OxbewUz1CnbH/NLo9sqgnOtLQrTVuwXnacdqurxS/zL2e4UztNbkm1jU70zxPYjprKMAaXeKbLhgYsK7R7gouvFlHa6P87YUWiedL/MF0ZTURTABcDKbev5w37kw3it/FwO+j+t0ZQWnJB5Pkdl77bLgr3ZiHqdB0ywsHXCGzK7hgKp4jPaxL+iXWpI8mvsEPrDkxDGI4Adr9jUzeACnln/eJuLPluLnmjIvD81hZUSs3IQYKb2Ov6NGW3hCjD7XL/8Elt+neCdU/EaM9IeO7Yz4/kr6x6OMo/By23FdBuvB8zonKcbQVA9dha+V8T6ctUg2s2KH2IOrbfTJkOe4QZdQTNIrbwpTKFZ3O/RGaOIh5qGDp93aNbKA01CRzux6g5o11+YsL2pIGEETL2w4yXICMZ3bmIB51Kec5CSDJElGlfwPgk/1YNqJawEWrG53r1vSv8AD3D5ZgtWglTrJlaUTonhQzpRycqw69PrmMF8PHlLS8vglBUeAaMKlCeiWnHTVYxcPwUl2rVquGIKJDuvkEfpW/trhOaYfX6UqYKlqvkuXWDO3zIThTOI+DCSgScjqMQxqrOAAGPGmQHnbJb8Cj/mZXm/nG1P9EDlDFR0EEAM+bIq9cKwVvDKhTM9Ojc1KWewVGMjITkVG6h5dVC5RR4Rodpr1HkREU2Ivtsd3uyaBbc8Gj/3yoX1wa/VTKBZqeEG4kJG+EZh6Db0JKQp1O7zyMT/4ra6fQyr3DMdd1Q8h5DGG/OzcDgwaIc/2LQwX2UcX7iUmGrhj5Nj+wrobU/nloMuYmqfA5W2ZkYAe3PJRr56nt5L8+xsPJDvIFPEPn4rNlYHJB9MMsIlkcsMT9XRFpUZoyc5msAsax0uNRAL8YqSCyMPigjqvapGRjOAC3eF29WFT0KQqwxyTCaZsDZMTMpuso1cq/4XUNi8KG30WSpcZPHwje+g1twzW407sqFW4FVZcUvatIei57PtzWjGGTORfp6yzvr4SwcauaVGA4Z2i4CzIwxJ0YsGfaXsIgeaWfOjAVO+gsk/E0HHvCOTfFnV7IlP6PGStUbc9+yZZzz9wYX4HS9XJByHCQsKq3JD18mJWpRuYctNf6U/3VyaKfTDG4n3jhRWNP6wdaJ/NSBC5ykgHALwxXgbpUW7AX+7bugALJED8z5uSTbMFijyZaPQrfWxxrYi+XVwONLIAcGr3XJl8IuR9+R/T0kn/5ch/Ffktwu3WIzLHBQZmhxF+RsLNcV3RKTrsweE9yJzY2Edbjc7V9iSUt6DnBL4Pa1bNNBui9QLM2MjoQ9mHQXodqNcnXT1hj0/LxyrUAou3b9kEuf3cRznMh/XBrXD8by4rOc6GjVGUjaXF2Iv+cEG24HudTGhUXycNupcY7xD0AbnjlLQvixdj/vjhAkh2YPQH1Wq7RmVF2PrSIhkDf94GDmcOLP56VsKw9DGPpEQeBriIPiYCUu1RcJ9VL+9e09WYcGdSLvv+/ySodRzzaztTFt09m0yPQ54W3BsWvDLPYxJbTT0jy9nqsdTwxt3RwchvYTcR60ut5JrJ00BjAaXcv5O5Z2hp6Q7iYyF1FMXenV8AVQnodgi1DXzlFBvfyr7JEnPGn2DtWFHNre7tGzpxcndIn3SOHGjDX3c+CAwqwVpQi7d/CQBEqPMJIpukqZChi4ou9z9jchyJ2wbNuXqxTWkBcZmh0URtG+qTBMLUHcRuZmXYDBxpk/8tpwID3s2BXkMcjGhxS2T1Tapq9+Lyo9QzJNTbcQ6X+xsJFoWNF3qsvHG6hA+eqfq/eIsRE3I0zJbUnFshVtkj3n5MZqYUPh6wYBmRaBq9kANxrkCFd0nsxcwqcnLXu1svW2yHFqEmFgBSmIu9ijhuMq8QcTUhiMgV0KDtPfu+S/Jz0tIIhbu99N7HIte7NC5zeM0aGQvD/bDXyQqPo34Q7gHfN0CFaRAInaa8APgNAZQMQNb7TAQlrcRwsGEUrI9dBD8BHwIbFFI9n5S5liPK6yXKDpcxt0No1qxctVZNRcmWfXEbBwSxcP/g6PxeNBj5hK/cGkqzDp2st5ycN3WpDGOWpmyj+FDtuQMVyXhJKaghdeO9wk/SEZE8VkeHG906yyj2Eza/6t4EOqLOIGKnx2KGLIP4kOSnY9rx3VXVBpLEY5L8tRbK3FKhQk23TmxDklszqSF8o8Hw22PsRbCE3ArJKiaox3AKPdWJ6ssZzDI+XCzpO897MRLnDBvaIhBPECLuVSiAEbpMtx+XMws1Lv91/Z1/fP8BKYy+8kbgRTFErSwHis0kRgb/goyPQkhMBlYdzDoXUyDXlDKY9nfv6+bpckAmUgI3tYly6ywFQ3FdIh8Dom4RGSYfSkylJ4ptgF6UzcU0pLKhiG8Mvc6sCHEySSs5qX/AtvMMnHspB2Au6IN65WRQYPlHXOsWp6llcjvSNm46c0JV2CM8X9C7eIwb9zGBgl3o6DsiU0+ZAAADpBTgbU76lObYDpOplKGr+omBTOeBYm6Q1JCfbqgVj2AdyhlDNTl1qyT6wUTtCupiHwuosbE6KePidHycHUI3PZqE6vbkKRrtyUZSbhLkhcBPG9Y0Vw/qLM2ThM86FUDUxsSBAUBo7C2at0rvP5xlWYd0j5ab89uBQdQzafbsWtaRmId/TEWRB4pcv+rAzC4bSHl2/DbRMBjZ07xeVspAN0BZ/AAgRfkP2ZME/KR/Qd1/ecqHSEq8/lLEnlrHJ9PohqCmt0pRkJgCRLh79WyHvWWGE497+JsvaZ/KFzqbkk8yP96q0+iP48xC+V4VU8oMYWkvturhvgA63uWchdoeO81iHlQQP2N76DcMOisIjZL1Stq4PhcoZm8rL0vaaO6HWWhv15sFGzCF0EPbFozMIHECIMZV4N1EAQKVMtzEran3QyCNcp3p7WneLb1t24mWaIYbhRyJWXFs5UqACK9xNmY/rZ/6JVQGreoi5N4rCEREenwBP6GQrYdlfae0nogZqFC7QvKMpMOn6HV+2XGrtFuBjMluLSNZ9GXRjDim+G7hsKIR+12rDYjpzgLWEAwJzqhvvgXnFa0AnXHY49GUBF2eMbREDZ1QfXqKyYblyhJblviDGEI4zQZm1QcOeaoTNuip/l+kbwGt4N7doq7tHCURokc7mUuPyP+cTAEjvPumFlcEF22Q1iZLdR6YvfEuxBzCra7Di1JrX77/qBMOLZc1tJiUyyc/6Z9Z2AZOsh35VVi85PebFfpzdAEo5ACM4uYMtIKvpS0OwVX3RM1YSM1QmRZr6RtYm1Eq2gf5AxwqthyuzihhjHYmb2d7Xh3ikTbJxEMoA7JmzeOHVzt1y8fjflAVeBwQWNOnket2smVjNVY5ldaHt8CC/gUD39peZZrztrwmOCLMrXiD/wpJ1hlyAAAAAArrJmUyFTBvGZnxpZjQdjTGpeL+7Z5jUFXYA70dCKJID95/DtQV0KleiE0Y0u2umNMq2qacAf7iofgbfyWhOXl5k2pfbJJQ6vmcwndwi5KBbEv+wo36za1cDvu7b/CDpNGANR3c0KtduBIm50LKnRMdkvts2/ImTjGyvDp2mPMUeRF8IOaKx+bimQNFuh4t9CCdCb43W+4FnGVPCpMa9DEopmos7oah0VMlizfjl/f8+qcEMY/t6wI2Xdxurf5dnBvaagXUKzYVqjDJspyRHVfiObodwWzrnS5P8FGBGgS1kAeRXjlHPyI3u6jv361mCsrx4gHdAJrvvJXxHWmkxMj6YZ16cAX7m7AecRrb7cnI0TNfY50ac0bntbv2CjosQAGxHSJx49qcy998nHuM10tVPK0B6gyD8WZZt/XphVJe6krWqeW50IdkMxd5eDj7ITHvXPfi4OslclAAV5y4n6RCWkMJfXa+vo3TwS5B2qPwvs3kaq4UsfYP1XMvqbugyG12FBdYl1wydT3AE2a0eD84TeBUAkVqjJBp3HqVd20mKEPpIjWGhYixoQz0CWi3PSmvEM4PrIwUV+F5p0YQyX1NKFIyJ/Sg4t/3k8peFKDKAs3wy4u0QrXuNTfaTeCm8Bbrp7JEYktk+cei71m8CfXfLuFQJ3riNzYUPh3fju967lo4blx7CWu4CkAAAESs9WGqbxu8vuEKZVjMJylCPV2FJKpKB6SImRf9mMm1WvULo6TaZB/UcLltZK3ptXLJkRUgVryVGB7sYwPLHYTBGRqPvpusOKMTyeNKHbCvJ77XtyyQ7M68WoW8ZeVCOP8tBPLSGWiILCioLTOqcc5hgj+X8WDPncLBT9bTTUgJiY/vTlMkPU5JdHBIgA83uS5iifMS4rrFEx88r3U060BJ7hD2SHi8n4joFIzmvj0I2wH3HeB7iU1TbLYMVg3RnDSkbRbCfClEesj/ldcxR+ayK3hBBZaZhjXRnoUT+UE33sqEXr8eTLY55zn6VzIGfLw5v+k6A33znCVii4tlapU9ee+2Nu6XV7Z5rPszdfyci6I1HF38zUp7NSQDydhuimy4+Xa0sD8tDRV3mfoKELMEAAAZoubEM3falkZybCAN2W91hy49y1JMyfWxJET8GY7DL8L03p4LR9foxrlXLIe0tuLv5IXhWo7HftJwfghulWO4Eehb4lT4OU5HITQTlZyu9MV/ALBASdS2ACFGCCzRDvWSu3UpwFyqBCoYQk1dy0BLuB9Q/dJLHQCVfIEdqqOvZfDqGwqZBv0adwRNbhaHLtDQDuoAQoyZU4ZtoonefHSVNX/HvqpYehX1Mlq+uimg/uO/pi4yG5HGhAq2tyUrcVtaO2TaD6KaWyDD/WyZgWRWyeyvPOYkA0CprJuEEY03sPMKkga5c4ynKbYMLHePsfymBZjiox/4eostD9aDtzQhCY6MIVfZW4aohCp9a7ptie4PLJdLcjLBVpFjjFPeT5p7DBhD4fgYNsQxRdH5f1kb7Ha+3WWUKiPRZrcklObXBLMUOxOS4PnongqJGlWPKYjfMHce7t9GAc+gwAAAADpbf5Vj1Q37FzPuQ10gv7rlTrieMhcp239hy72Q6VFG+L0fvCO3ZAb2vFCx6USJ3bkmg/wj/IRmpqKaaeiSUG0rrGCI/gd71WvM1DwIaJxlbDqrlMo4asigKU9Im7MEREE2Y4ObGZ3OTSFYu/gMZThHthZctUdosvV1p80INAVB5jR8Z5QZTJlLuYtdZf/f6k7C4pK52743+vUMUtlMQKCZuWcztcPXhY1eeCEGAyLYABAyYSAJ7nijKduw/pdzqEahprquD1G7mZmY5MhSazuhNEMAbBjRYWdmZ1Xo8Y3euCAU3aP1EuDJHg5IRSDVGLk1AsRM/Fa5IXHbD7rRiIpbU17oGNwiQkD9VfINauqlesxaSPnkc+vyiKcxJCT3Kd5Tm8CYYfoQz4kpgs0F+yDMch/daUvgAs1TOz4iNfm6hSZKQOwxAH+0bzcuMnkMIJs97/EOzJmTrYx+SX7eMtcuH8aGa/XkfLXf5OOWf0ISiFyE/oD5K4Rh1BxVa0wpx+5qzoWtbh2L/jdvcH4guqX9luMuUxtIQLxwL0HgAAEr1FVUa890NJqYzJUKiIBhw+OiyUCVzQaEHwtutWxBYPv7Ye51TuYVis16D8OAY5hn5Y9YuunBAsrwy/oJRv/+9PDgrWx3597L+w69RZwoz9YMAjdx3vfF32ewkpVi6jS5SPDhtdXq/pWg8rHhj3ui+bhj/RZKqvcK5CmJohjO0w3QuvDiAYMbD5Lok5//GSy1EYyCPl0VuxaGLMUfGgDRZjMA0uX5gVU639oiMug+ZrAcYE4OlKv77qGsXM6566NffabMvuxNzAo86xV7UXcgyOwcrVDTJW0PBCpNN1rsTuyPR8cpOY/89JaLFm5cmMHQV1nUio64L//5zMKbQB+uZ8j10C9fKDUaVcmm7Qyj+tuLns9xH2cWPKVzoz3d0pMAADfTd9e8kn3z2PWIRQ623nh/BuspaNO3MYbIUbcUeW2MXBdYbKDcnfkDz/d50a2ZdUL9CDxDEUu0sscM+oIO7eWse9x4VHbx0ZgRLb3yojRsbf55RJ9q5onEQquvfXJSGgwjc+cKtlPQE9VUqEgSjSfeS0/HKytlocL1ORaPc1ZJ5QCubRzjE+MA2s+V+VBde+6jr1P+RtG/CQR1Te67qE1PbFfj+uip0HpRCycZiPnY3UjH0lqkbea2QMkGjGcVm3qR09VchiFrusEij50xZVRKR+hQ62K1JjIPLiLcObxNjViOA5A5N6wQblrPmUYCWNsp5ctKJSBcga8Yn4UWBIIBVGaR+c3KW2pHwUgQ2xiqZv5/7hoK8iL8IKT//Oj9BgKoE/dee9rGRuWn/q444BvK8mYlf2kNfCWUFhweqij8WcgReYq87IoKGx3EgyRki4tPVJ52z3EmOlWYAADPnbMCqtKUzU9RHqUf6tq7KcQkD69emfOtnnZ96qfWcXXLqO6JQSkBq34OoohDyE808cwtw5Fnhc5Hdf/Fbc9eB0M6y4EKloB2r4QQ4DkQHNlZGiEB4zu0lL/x3/v1n6/mknr7ngRB+l/fR35lE3lBsUtFyyEVbAZ99hk17zfEAhw9d515U0+Kyg95Qnlv8H8Chw3kHcx+AANRZi7A1oEGD5K97B9T1fBenlFe1ef2F3KPJg/zyTkeYdjP89vEbVRPga269yB0S4F9DsJgQeo6ATWgO07joIXaLGcUedw14TTrlsjqwAEX4nbuqRcJuFmPhAlqRRxuxrOdVNfxP1bMA8R5kP7CeY11+2iSld2tMt9oQv8e7Qx9Q2U4fBYhZjznMGUtcSXAj+7ImPbOS+LsrWlDRwJU16rWL0Lte4QiFPqnFaFZsHhVww9rAjzg8RtanLSN6aVha4MhlwqogFlZOUCfyDz5b8DfVOspyZ82D+fIyFVf38u03cuIK7KRmLopatolF05LOSUw3QqguyGguP/Sax73Avqe3HGRb7HJLvR4313ccKy4HhZ8b7HrTstKJB3Gz7mcJSg8MWgAEGAAAbZzxcqZ4HXWrSGH4PydWEi6loF+kHDnG9f6+19iWNgICtX2+JqfJOKBKtcs59NbxkAwCNyVcsYVSXyWI3KqyuU4KTQj1QQQ6VsgmcsaMMAACGKgye+LoWhBpYta8OFnAzcwmRbhCXWuSWXC6wwUdU2FLOxNcCTB/mjTMh6OABq7G5IIay1+rvXr68GJVKBx1hWXxe0s6msi49BHJ+4emUY6CHqZe13pkssutakltA6S6JMEXUC2Oa7RaucazHeI13cHOjO08Tj4OafpkvOUUddFlFsRmOhi/zvY34NeLGrk5vOA7mkUxk7ChlhXmkTKeGZgPW4a6nKnK7iGOS+E0PocsurNZc/92w8/qomKT4pBnnlmCvgAGgHS+nMWmr/XGE/lvXMWQQCEu0NXIAGqY9KINfvkWHfIhXcsPDQQrp6w/rI6EbbF1S5Z99V8xz1u9Nd9mCwHxHBIaWwNRhbYwl2mkHzP9f5+85k2NxnL48lW1uAf0EEJNX+deVRlgFiMYmcBoPZbEC226FfTzZZSL/2RJmZJsJdrvQoQkgP8oDwMUqY/euuFI82z040tnSFyC3HwAo3XapL5evJLa5zyMpHoqLAoeyBmlv5YYVYc4qKX5wEDeta+07mrsUqHU+UBpcNZLlWCegX30Yq/w0N1IjqvBIZQmtqZhFBsESWlcXfiTYl9WTnfZbpc0hSZhjZnkmISOzDgMSdVeuFrE+O1J15WOHyq5rlpA1TBBInq7DTxfqjVZGFklDtkLDOpFlooXI/AADx+krmgbkmD6n+heNeNj/O1rMQuP+DDRfAd1lFDYAUQmzUTAcZHp32rttso60cv2ZcibPnf6KJL5tqV10LSCSTwGuq3eyKXPc/bdFXrFWyAtCNGwVa9HPlk4OPQVz+fR1O4dQxQGAHxXw/mOlCAYsUnscFUBIaPa0GPxBoHqv2UBVlJmNMEy+nPfnrc4l57FT7sZrvRqboDsFktc9sjdrSdddzEWfG2+NWNL9wI+hfVcvcpfLNtE4a/rQU7w8W6eXSiZCPhcEya58YRtd6YUJcej+X/KZVJUgVtUbMiEPl8ovcW1rRH8HgUIiUsyZu7CKTM6WYXtvujZQg42BlmSyty84MToJf8T85YTcimsDh0J20pOH2U9MJUihSHbW63y0mFI0xQqyttLrstSSbikNpI/KnkYRgGo2gTJIfPgo+sg9lXHTVxethrO0xe9pCLrfCaPEMt6p4/9PWl3xbF5XX3PRpHDwNxaQBewFkeZTLoWswRDEyN1+q+XL69GdD975yb16OjMZTGBOV6La3GfcsrmLIe5iXBf2odfP4yXmAZdVTHnn6Qry0Odwi5J30q4dW4Pmi5edGPLbGVGDsQxMeexXAaWCB6JXRSgPSNfx0PMAEXU3TDi4VP86SlFXjUfJ+6nk4wTlfguAPJ8q0QlbFhK9KUX9Zty1KDQh2WNDN8xv6zur1i8pkmqh9x0dhgGfhAQy9oaje8P2Ed+qMKZdSX/CH+xQiMEbti/oT2RcWtFxg00lfxvRWsariJMs17kOHXVVR4DdADgbhD3Cqh0qmKgmDvyUxmIShqLkUp8n5bCdlkLgxOVE2wnMU5ktxH2YksjdDQqw8acNGwcAEIrsfhMjH2I3GdRbUz5rTkFbX5ZE7fNAOWBTD6gcL8+Ey3mknfdfDCs/Mx2DfXSbdNlZ15B8Z0Hv6wjRlyO6g+cvASfWz8ExtEPidDpnSRHQ/DLupA8ItaoU3vYeQgX6YAHqmPdTMJJZcPPUPexrpW2A/kCUB/v0pDXjlgxi0v7SWPce+kiX+7LEiSfEo6PAOc2TxvKQYX1iBWyf+oQUeQBIlOoFFNzGu9bPz2EE5SzSi9KM9rDdHgrdg0mBFq2+UvPyOomEgIP8AVjtHpdTy08H1aHzjkNV/8EQw/bqij7nniGwpG1DeOev0wwZuUJGY7/iNWRg1LxAGX/PpiZM8w+X+WeCn94jHLIVLBCYuM2tkKywAoM30OG8PHNPUamYWoE6MMpzmR1gEIV78uJasgvoUTsPY6CSxyNIIN1eRqWJ2Vz4J+JdxN+K9sknOUfuFvdvadUqT4GFdcnEK7yhY0HfsBx43BRZDNu+GTcXEUNjPfzYo+9aaFrhEt621WES6/BZ0kSjmpah6N7HWwiAGVrBffQ09XUireMVPJZVhTBcLN4ZZctC+TP/tpwh+OFZGU17Qv6WESEgG9sF4/yGxAuZMGbNR4fPom9SRJywrYFldoWvB4N24jPzXON3UTUG5C2JZN8lZclPXjxhzI6THj9ZIGD9EVGmO6oQXYGjv6cgthAgFxSrd4riYeuIue3jmS5GB41vPGTeSJJr5T0dOVUY/aqbq6pXtJPuaQfue9nxwyYeZ2iAuOr05dyEW+oaVAeNwnuSqImTeXWueCm5ecfe1WFqlpIl/eclOvuoKejHEMuoNOyHza67jC+B3n9NgL2nACVquVqW8tk4zT+uPu2UTpJK2XyW9mDCsi+UlcN/YR/XW38S8SeKz922VM6C9YGwzHdktLR1RkaqNnjkLThiaJtxGbFAds1FqTCSFTtsTyTHajNiNA/WCp4Lhe4zMrQbcWY3vv+n372fUerYDE4nPWtaO6JF7JTeCc9bD47zCCIY1HotnYhp/3ek0lqtR7E0SA5oo6crU27xJA+F+2UXUQnMcG1H7AUSVnGbQy/3CqgIfuH4FIZL6hripuGcOvEk1Cth9Cb10squHKOwFEDr8VYkmAte2Y1Bk7En0ep/O5rmxziQhYTY3TR+IHV4UAAAB+DdQ5vF+GIlh6liR+VKOG3RCgJi9OEMCaFn6/NJ7X5PXnvPRpdHQyP4QhE1E2WmCWpTAcDYB5MCbfqGdphr5Vnqrhwu1sFNdThmMTvsVVPki2jdAW2FRww63ugG03h6cQm7i+tPCzN3K1Lme9wotpx5FDAzNxZzC9IVJ/aDCa+BgAeDgOIPqJ41BYFWx6hROpkEmpmpp6Ca/TANV3PpIEgBXr/3E/QYBwiqqDu1fJ8zZK5lmk+BFD4dYvFM3yFsMGwy/8Kf33L6flKNUFq1EhXSS3btuExu/rEiCVvk5ZXURMg0ZjDslufIC0E1J6nNNMiqLU1zwVxNi4LOJwxtpRuHfSNXJeVii8DaYYgmdyOSf8oFIb3XlxSXrPJQGFO7Syui/Tnm8Ne8n37kf1K/6fk/dDg+kHvFF7qhaaBDKFCb2SsBkHQDOD4dYF5P29PZ5JXgH3JTutLcoxcJ//iLRaWYkSaab95rlyk29fIJMoRnzvrhzNJOFkfDXz8xK3LfLqOetL7SILQFmZwCFkH5mbOZ1jQlbJysx2BFE9eW4UfIB0ndzzLpf+nq/7R1pHzuUny79ECboUY6XWpGfKl6ZFM13C2YTs2qxi/SIDlJFV1MY+rjqN8ohRdXCIr6/SAydZkZVuZkz55Yv9wPjbZ0E5EGHdApEKQ402Idr0NPVgKEVx314IIaw7pvSfrRM9/QhZ8i5uWsoxWWrQC4iGO8Je41wvHRv76NtZuiSxhxePHc7u2lEpusgWG2sjJNahP1zbNrWtXJjIkMNOWxHXUy2LX+Nz+dZEP/UI7vLdvKaQWPa3NhyX63RjtKqA+EZUGi2ssjXKMxx62nrcAFeg7CGb+RCQTKpIon+2Z2Ov8oPX716VTbWF2Ei5Rhd34TnjhbQ6v2f/NGv0jwzzoswVIkqMO8Bh/ncSJf1qGMtlmhgJeqMqPp9EeZsWII6OaeC4y653RX/kMa7U1SplgbvLn9KvtAoAD5baONOcePAmp0GjJjZbN3rnxQBGt6rqhk6qwLvvdR+5EzJT+JbkBZqB9RKm71U4zPHWgOl7MnE3cP8CYI7gHXodKZJmva2H0+zplMOjwcsdgaXQjxr7aVxkxNbH8gv1wbnAO+lNujZXdvqNNlw3vThvfx80KXpXuSeoE3kYg5lZ18VzDWy75j7Hbid//ZOv4eWiyLawymc4RZMBs+HwFN7eCEASYQVC3xeTZPke/syOSuAMt2Hyu/4K/clAhRMfqg85bwl9gHVmjnQoMvoMDlF67j25eW3hx0Nt+dEtSTUF1uME7Xb7P19hs3W/Uykx1V43B1BFtPYesH2ZNAzkKzB5Ii1AxpzlG2fCaLqwUNPNg3i88cMhXlrkc7kRAJJdHwK+B/ksgUDEQdHkZkV2tJdJvsMaYOTkAQqm1YwNjNCcwGM4udHSKQ5o1G3gRrL6CmabUzoxCMQa5RYCRK+/HT3U2ASERh7bC21asrOnT/VUrGO9ekOibJu1svQA5Px7o6Qk3VtpMWK7G9N507i0ieM6w9L6trIaOm7ISliyOE5A7dwIlNn/j+lUTD94ngbxBWsdUq+DdNgKYAJso5X4NL4bFLkp3RhOHUeC84YTP9bPkGQFK2HjjJRHXUoAaFlZIgcR6CfRoMpivmU2MDVH/UvPnzQ0HrkBuDpIX6m+vZ7eKLjwsHkRDJBGXaNlH7BZ2KL7t2RePlceI8LRyihoJBAtXH1qVQvtgY3jp45bC8zNyplYgqD3Jx83wmh9vo4tu8IcQbYBiBsM/o+2fYUFeAzHzVBDvGrExLhvx4WaQ9V4nqxpZWUpLa6E08zoc5vHJBBJdBEmPzFHcxLWbUSEQRT8UqWgTfGIvmKkQmm5Jn6DDlwrg5vRwns97EVJ19gscFkbHAGhI5iet8FBwPEcO2erBYJ0AAAAAABB9+tj2Ibrpm8nzDHmdUyumuaQjkiGo96lzZ+pQvXoohaHJo+K96BoD4JlwAWTlOfvaEEDLDnqosdeX+Qe3gCnwDcUkA6fgaDC8HMYKsirCmNWKjrih+GUj7nv5JnPLSGMFwalVlGsDywUlOGMFlmwoCmMx5ILwt18zBEgjJRYQDoVIFrp7O391CPNU8M8TPlCegDuFP38KLQ9K2BJOWgiT7XCBkqAhLrlwH/+i2+ilv+aMUmREFxXN2HEHFb4KZV1fEZXNjlxzO0fIReGBVPnzo0qxEudT20gUKBBbEJhRAd+C9twH0K891KOaGY6m7Ezr3jwoTm5q5o+YtjoA0QtdZJawkomgADwLfSi99U7/DrO+72WeQbayTvMLHMkiaF/77baSKT6c+juPPac1fzI5gMm9vd/2QZ2Wp4MC/Ram2V4Xi3XdWlfmGd+idhIw3gYLEQUcgo34rqN+W/K43i5cfYrExHTs61eBhVWFaNOlYktrRW8GZoQSr0l134v39xm7X0amUgCE1TKiCVPx8J7wLlLHYriRWV/UXG1Y1M0OD/t4RZwfAqVFdWaaDtjt9qHhF5cNOgAEFQB4zkMCmAZINPhKY4IJtJNwk07OtQKDnwEUPIGYBtkaiCC5ajdt59U30ko05fsvrMX9mo1kdqgh7pbK/MFU0kYIWQ2wUpOnHetlu8Qvqb96UY6qTGZamWzafb98FHulmr8r+fGwbbGnKXIvAp36J+1W7ZRpL0/OymCoH+AkNv+JPXkvA/0lnxVqFsW0eC47SZC+VGPe0wlHM2fqkoDIrRYd5ZPbs7Tw2L21RxxRJRnH/M4Fkn8m1z38UY/2xLOh+vDfNJqLlXSXBEQUX5KGttj1UVJRt7eU9Pbp1v0ODox1VtnNVP2n8xdgayxDzmDoADPa/QbN9wCLkj6YKth+3QbQ1+aR996RuLQ/mJoGkSGe5OB0eb6gGUImSaYkoJNl3AN1UvwQXkDehO+PSFDNe+26MgQu7K8tOtkL35hZR0+sAALCtsPpOWQbQA3atpP84BgSr1at4Y+DU/8TDQjNMPXE9YrelLI0dRSC1kl+4/uJqrp5zwre+f6xcHe1lW4xFnUkmi2oKUv+aTsYHwNeHvFVTaaRyUccjNo0xE7me6FE8LL4oFOxc0cRluhQAAAAYuh/tQZLyrqDUMGupqaUNpK3WCh0EEXFCUgqUkovOyLpKE9fSpj9ZgZ9TPSfLGzCqTlDVTU12tgdUwDN2CNo3fdFsAZBwN2x9zx6wb1MEGU9Y1Ly4h2Bybnf2wchofO83+MMvOoGDjnhdLp3eaN6AKMMR96AJi3ol0nbHZ8IS5gZvUoKYeoutcraQ4czeaythbLDxXw1S+2n6Z9aezKr/nF/2WSGKxPXvq7tiCpY9Pz+LRMLVGNID2YCY+I5jTBpBSrwah3G3OT2wyd9I3aClCuIysLk85iP0nB/BVOfdFKyg6QgT4ReiqPMcsru+L/9fdHSBoDHW+LALJzGW1BaZrLwGkHgcQv+KVkEsaLud9O1lXlJM4K6Umj2uUxWfivgwZONpaqSg7retPbStFrXnmK0b/XvVqxtUfusTBK+YwJ5o5gWWc82BXRxNZQMxm0y2FZGiiukCcvvmBFDGCnXeiT15SctxBu3D6gw2XZt/A1osaHaPtrkARekqfn6u1+pDxcS8VwE3eFtu/T50yOte7Cs53SMy9A8zXF2BiqdDthNqwYADCnno/YMP9HnqOSlqLRh+NPH4l9SakkovyDPtOsjxvxgG+3pf0KRACEPGXqUg2VbSG0iETBBZ9uKZZe1lWBLfbrxyCyOp23EzJ0PNWrugmVUijTVphsRl/p1Dk6YzwwY6HLDAdqmE8WDq+r9DyVu0/VOMkKlE4RVG+YPVTr0YTJdFYtawF/5TigmHBNTxEdC7ygohGITesBui2Ddl/ZHnbrSRfOdTuc42zAxBV5/5fC61mdTa9auHpxsW5ql0xBnWcWeUrIP/cmmLMlu55sjExVTf+O3w70iNHGJXOebtj6e+X+B9D1o7+Kdoe6vYS4BVeU/pdV/v1Gpj9UEonhSHPIpt8QzVQJiwWfhNIAH9imGwIlz46VjXzBxK34e+ggAAAC03x4L/JpRCV6nMJJCXEFe5oBjKH2RxaRadugUBP9BF4CVMP9Zn332AuePn7w/o2Tp5QJlcia72oRK7NbYDvHxlXbXu4xagjHFtGi0hQSpE2qUal0WLevdNDQlBv5TvmfCminp7IG8HUpUjF71veMP3m4D/BWaJAzp1YU6GBl3x7yJnA1ZLI5vP+/T0J93n+Oh9ftgjtJa0xefWeZd+2kTJHM91lkS7ockhjesvtx90CQuc6zve6WIW6OXljpbxlOcAJpgBeIa2bqAAAAAEpqk73pGb2GtQAa1WUs0ovSjQH3E6cLf1/+FxxPjW/9bVbdUHfxqIudW2s1zeypdtWJj81ssp4L3AK0g0Lb2oRd33M333iQUDvjp3Iljb9xSoQiUDcfb1wcY1exAnDJCYZ1dmw0p04DAPHVF5cWrb/IV/d/iZquzIXa2yTBoGX/vWWXlRsOnKTliz8GoSk578mb98A8K46I989Hzqd6pfLOzeWqNExnwTLwbBebnkUcWUI5A8K6ArF8kOzapMFSodxpPLC6X5egAxn5LYtUYdXT/sJRUg3bUSgVaiqQVwqn3CoZoMKnFF4M8VICutSlZb8FovRCCSMAAAAocj5z6nRmsaGtpXWsJhWZcGJouW1t98ZZ/vdtreUSy2YGQatX1rWX7PY8uAcH2AVAeN0CMiodqD3ilaprZo1AQfXHOm3V9hnCcJtyk2MrnWEsRWa3Cx6wo9igdGrU+Fxrkv7o9FELUrA6eII9HrOKapVvyof8rddPesJ1JsnRtPEG9yTC+dmkq98eNhrpVpdWUj+79WO1kV4ZsuMeEyhOVmheQnYeGRkhiTdp026QS0R5itEyLKmE5nRVnkiPe5bfql2QVxUjrxIuJElXxnN+nV10IZFM76AVEoMCOUzaCDUctPAweqg1v1vOQDugj+9y+VwSbA08bHYeUakpnt/qLwPajpNchk1QWyDnanH7fVa0lgi9TeRStH1Rgjz7QKJsS7vL+psP5vqIxjeXVtoxn7hyUmVi49LVVxR4kMY89LFniT/Zc94yDNt4oxVfCn1/7RB4hkSs7Jhz2XLCVMVkQk0GBL3G2yLgG774NnWbgGjnBmuYip+90vAtWCrOx8f94/oZtaq7l44cqOU3E/2qIgcuyGqQGGsgCBPrhaww1YwWEB+2Ji0rJfcuUqeSr0ZANB9qsC0c5pMso7lGuKcps7LOMJS4pH7/G/tV0qKSbZ4U7WGeO+yivpqro4t+5uAkzaFKt+KzUpMy3xgDvVSzXfJawXSpFi8gzKapv2cSz94E1THqan9Naf05S9f44JpBL171w54GOd261D7HtGHM7knmKMZWq6qx/DWTPcNsnVN+v730ndHbjMOOOPR6jPRk64gx3Z2T2P0P4dFRFjpqEYurceBJTrjedYOTOjm3jx1y5/4OOQSj+QiEuEg1t5ekPEKzoHYI8+lNAj+8FMkguEfruTuqK3ocR8DZ9USQN9co/OgAAABc87KIURYi+aVm+Dged6af7dF673jT7KpSqhVT9nUPzLtPQEcoT9VZOFHpQqyr30+p/rlsYjknkre2ABjPRQ3/NOYkruDtO+KBQjjNwGtrHoyGpqKPtwlnSbBVBkq7q74fbjbaLvbZOF9DzHHG0Y3+dJLj8DWhGXhj57i/vH+0F5AHqrPL2uSrkAhWa8bygbP0j58VFRgZN7aA1c285WS7nBlAPIUWWwiEQ+8TXDScwiOovn3vRC2OCjMJtTFqFFHSwLiA1IaQUMBdUXPtQkxUiKJPMr7dxysrG4Cg0Id0W3tbWuqJSD+n+wyaqZREk9LU16jm1kJ0BQloiR/N8Lj64NHf1KNnK3fO9zg9fn/6f4bh4Cs/CoznIY796h0VKneE+DkBJlkVEaRtDmJMekn4FR9+V8WBfa5KRkFnqfVC3C9kkECUZeH7qln2A1LMCoJVAMsr9VqQBcsVpngHEag4jr7U8ws4EERidSZp903UuYL6xPwmF4iUcw3OetpgcAB5wrQwOQfD9r4WuINSkNp0ObpfojfvGpbQiE6GIfEk8NO+ZjFLWRkEOAzBQ+wJNX+EoomGpJ/CAKTYLFHmIzWC6FJhKdIW323CJOFhy4FfRF8IGTxSwmyzEK5y6Nj5kuSVl4Mjox1B0ErTjezO2Be+N2FLn9CiLVv31YS0UQ7qgHX5KzJ2ky1eAFdgvr/mIL0X+Ky5lX3IdiH8O9CDg2d+wgsjCqlz1dJhxJ7Ra9XgKAKFswZH7gjxkMQeQAAAAAG6OvMXKhT96SQYvwhq2chZF+kahcgq75MO0TQtuuuqAnYidMEFFGrU4ZvSFPnUxfd6f8YR3+xDC1tilOFXaseIq1Om5j6OMGPr0N4a8epsCVpb+qPl/Y0c67VrrZOS3h/Oxy8pLP03s27j5c08IbmXgTUVSaHoTtOz4iSPJKZc5PnBY6KGZ0ljzdukH45NgvpqeNIfEw23F6RWISfrwNOmn2WV1TPQWQTEcPtgnc3VJg5QwUN+35wza8GRh8298AAnv755SNZvHoXRbDNgrm77dMasQPkjJ/Xi9HHh5OV+OdyCDZ6rC9ZCjVHNPOlK8i0Yq+SMf0fecXM6HU5wvkMEsMdhRPagEWeEK5c8H3u3uao7lupjM5he+xpR/KvMBgvqYdXJA6mAbyxSrQlB2b/BcAJivXLH3rqr2qx4ah9fkuJfNeylIDKS80S4AAAAAMpsPcgNOhyiXaBCONvwBDn766jxAv/fV/I/+kS/BD2wBVmUIvEID/vT9QlLPwUrkebdjEcQK+pcz68oF10jN0X9CBNlX5xd+M7PetikUcFpausX7eknsJxGlPzF+ToYabT/K8pZpPXrgPDNTYsHk1WPhm/WPHoZIkPYuhqd0uMGoxNlLifBs4md0i9WjoK+IvrwGhkJBE3/kaVKzTTlEy95O4UtEmX4OtLvirwbN7VCujKDDm++QpAwh8wO+59iVsGjLaeYShXrvU46hPem3VPFXkEPMwhHuVlSrhZixw2r48hFVFHLOZUV5gAAAX1HBAmKLLxlItQYEbuhfmKbAHdC9cIg7K1+JXoSBvNJf4QvGunM0k+UyYnC30JLtXKozP7W2ucPeACgbWNRdtJn2qdl4+IZEkKZsSaWCVWQJQNS6aaFX2AT+vOnX+uSmSkrWPCiy1uxbNHvJ1iQazS2de00uBSHLyEP+8iQK8451s5ezLti+dSpukxt6kQF4FxkMIw73K6LOoi7fKQethWY+JsMuhLU82LkrCL2+lkLXUXe97pgVoo101+pIOCB1MKs6NHEFampswF8H6P2ccaO/ouz8h+998ol/8SLY6rhm4SJWxy987IMawqjpeI/MS0woIyg6FqMkDpbV/0AIMqkXrwWFRt9QHmHNjDedr6lAmZqOWNsmO4KsjKAYQiOkLuMeww4g2pPNdMu6dNfjWBmqIsD9bTEVYj2s3Vi9GcVR4FUtBkyJtTUo1dtfmfXvEzcpj5Fhs8JDB72380XWQRJ7QqfY9IK8JFcONdKa6rLrdn2HEIsf4GhW54EVsbj0+jrY3BH37BGIpicNDp9QwD4h88+L+DAvMjOGXmIb34SpWHhsqrlEjkqz1/nVa66tnKmMZrPEi2h5fTP5pLOlJEHzt67+jJW2j854+ZIT1EzpoqZk98L0dZUCBWmquThLsusW70lWyXfs3OewSKDsTnSoRX7yDtMahD/U048iaYE5ea5wrD7yn6mPK/33IW9635zQdNakq2CWKbbhv3/afyXFh4Bp2pOLPBLOCnuZs47vKalSY9QlmExCawRHwe+VuZ7gN4uEJgMIBDgOrR/xBnroP0PCVTppbXurnLxqC1vHBgm3D1l/ywb0xxTlDDkOTodLHmF+sNiZk9KK6hgivKmPX6QpuXpvH4DHXR+RAPhmPnciLac3TgahklB20LW2FgBZ55aiyDZ9AYvFMWDLQPX3B1EpaO0I4D220H6SWAh1ONQNeaeTmBFeczAb3OK/2QbEt0ZmtvZPtOZ2KsWjklwUhlGLS9k22A1VB1sYyvNuxBCB5yAZEjSdJfC9bLXDhZLIM5xrpqngeMRgSoB1Gjx+gOAAZe8rOwAAANxzN5IbBGNBCxVBZjLl74H4T09zK4V6lwk/UuNOM2ayFjhMXlm0ZQD8XVQbLoahNgMQN83x0vjd1Qc/7d+jhqBkLUoWC+m4HYYtjYYR88WWb5GNmfF18W/nFlkCsfLYYRa3hMbiEyoTt7GY3bFAhOLRFV0ulzwdS11wbhgABOIPXdy2mfOpWzluhEJg8g0XYTJsbIIYs19JPDp4kA1o59RgisyHr350tuTA2w3SXzy1cnCDQcPgle0hrwldPVTHsJ3HWeqDc9QHuTXVzxL1DIuwMjpenzfVdjZN9muejgGUIgA1quyQgDilQF7Hc3Y3mmHGsh9xkuMvfb3zeCq+HW3s/sy+olNNlBGYUWj7p0SKjKbaNvylQwhBLp5ZGZPb30KqzXCVyqm7RRCRRg7cyqwJGAMfldhH5WIuJHJL0tQcdRkvl2swhhCubjL4FDO+59GX4g7i4i61kO5ozEk7OcXoTR7/4Zc5hWJJ3whrFXG/QtBgrge3CUq6q1v8WSRhNrQPzdAoSllyAs5s7GGCWoN3ZQEfzicm8vYnDJvJ1qMQoyFC3NgJAwRSj6XF/gTq+jvkxzNoyHQlM6sXQeDbmCVrXyNN1fHwT0OM1pPUrwXQ49XScb45RZpd2oMF4WzQ2lXVnnxq9Za0Xrn0DuHBap3FIYNhjJg02RuyM5T0/Y6O/xPYDPbdHWL9bjhj2NNrGN19Uwv78/2b5ksxJprgVp3hnFWWlH2hSzRKvcKnmBtEVVhaFwpmTUN3NH1bXYmyRsBy7IxidXKKh+z6jHud0Pd1jysEcgJxV/Y+Y7g8DJx4iV3sRdxFotRY/Yp3vxtccZxkporEgKmc61vxHO5Qa61M8Y+WiMlRm6Vl87O3X2jhm6V58b77iCR/blhMrvNzlWHKOI6WYAImCJjqn3kGw7UQ+fHBQmyMlKSJzfNz000MAK6s9szAxOpcm52O6HDPddo1vh2Tkt6dy37OJbSSp/bmJ8kvUSoT1goeyEr+JsiNdqh8waxOfWGRYuAIT9O1EhA+kfB3+8DkNxmYZ59vIiomsBBP2dT+OplEL0IaqdJYhKOWWMclTq10jVS4HotKVsGwQCmnQlPPlNh5z9MjSkxhMzDCxVgSnyUtHYavBF1OApIJ2ilzXeJIgVssymLZO0u4AxLpLLg140+RRIgJhRj7AKzCNzxFmYsz/ensbuROPbbqYYXC4MaNUgZiEMtGfe8MYryT/20gLN+6PKcsw+M1vwYEFXN2B2iz1Ez25Z6Wreor5PeLc+as12kVsXNyg2e/BUj1KrYImw8Vy8E/9mMMT9uYIVCu7w8EFYh1glCQgldX0zfeFnftkQN3rQ4u9tQrvqlvKqTXuEFOawwYmJ+hVwX30swihwFFo4xfmiUWZIbZB9CeuBM0qCY5fnjA7K8w+v2hOeUs2y5ow8M9V5vvf3my/QT3PqR1SOjl9fTOutlqtOCBn4QEbKnkvYdwYpkfjTLyvnocrmc9U4eLftgDfmaNKJVZRNt2C4saoVmiPjgxEOHFNp84OQBiHNQOfa40a8t11IZMZDvwe5VIMoF7knXQMMHIlB6VN9nloj7sGbHf7i6QuE3/gdw25oZrNvhEkLFsK0PVLVaOKqv7bbsh4RlDCsUcF2jHu6dGFnnenYxsbE6nkl8p1CWvDA2cpdvbix8H8WJmbv6hLy51Q6NBCqmLxQKVTU2ZoWqHf0nFrUyJeOYkqQcOw2BjOzr8/CXvg4wok3Vj7CX8PT07+xnSoVwCDLGEmxa4r6YcZO/Xnpi7/R37uDxCnMLuxUiGZNFJr/goLqwrkaXtlz013eCPsNL7LzEHZ9LJkL0FxglhMpWopjOJjycJ8thQqekTp8S9U8BjJP0HE8WYiKV4C981/P1FBxRtaOfy/237jbJqegDehDUN7wClv0s1Bt1pOLYJozWeRwxAMXbbE0WbiuXu9kHifX29b2ysN8DRECuIoIHbfqCx9v/rP0FqiBBorgVVIak21Hi+MJL+1JwOvzGD3JBCs8XydwnhmnItUr3O1qBzzXoy/VGJd/TIZZ5SUNkqNgk9OanvtTlE5HrRQIo/fN+9uU4+QYd7m01NcehjEnDgH09KW34rrtrw/saAna2IosndJo8X2JswcWg/Bw77gkgsBoPDOgNcMGlXYdxZwBe0w41dj1/xlK3gFB08HJA+gZ9EZma/NspMe27/7Vw25OFSleC2ifb0nd7RgZtHgmxKb6Fs7U1MXFY3h8XV69ntLD0Qt11U4cA+npNbl3ufXGtR2gTa7PzWy9CZWQogWo+8y/pveBZlgtASLNmuPHy6+6kCG6GpS6S5c9Mh6Zv7g3jd1b2G66P2qhhnsn4QIsSQ4ZCUZ2NDqAPYhGOyuzVeH5UFwDnUNZu0c2qZYfyJD48q4B0TAGMCeNXYvOe9+wsLYj3ZSyI0AWDwCXS4UzOZYnDeWty1u1uRjKOxME3qI08ViTZFgZyRfGvu4FJFOxIVFTDuhiwcuAIPg5SvbodOzTVbCFs5pjVUuYlPplvbH86hPZ1FGalayNPRVTxiRKyW0dy1KGELlmFmQriYfkpwEG2tXM75GOFLmhTVTejCKUtIDp2DapRnudHYF2ruO6hRCTLd4WzzxK/oYma7ngdwH4VxtGR/ahOyzC3Z2TS1xWw8GvZBsmpqM/qkU1Mt0TnFMMQdEg0AOdbgLCdiJtxev4sXHxkx+6FOBAWu1YTe/+Cb4x5WWTDUDThwHrHHndTt/5uOxxKp/qqYzY4yy1ZDn6DBlhHAzRJuCntoJt4W3/RmwHwNsYxWJon/Rn7HIuG0jbB9XpAb0NgQR/X81Xs5Qz9zDfdQ8UF/PyOFsSVHOtsN2oEyeaEP4olv1o8zk4bLabJemqbJBnivh8j8EQG6czXd7c9xVzrYHW8stdVZht9PTlQ2lOeKZDH21vim/iMiX4Z7r84180fCrAMMK+QMDEORg+d9UzWrq+PK/9J497pGz48oxgDjqfJwjFF70FNIe8ICPl/NWmqHDZTCj48HHdx5nUJq1yM4Ff1XzoaaTrO83kK5RvHvo+c4TQ7V9FG3LR9D2s+u+EtPUiWyezQXvA/dwDGCsOAxJBOOSGFiy0RcPhtoZU+Ua8G/0fvagJVbeZvjGoyvKYZLlxjqPMOdg/0qRIWQSSXVN/mRjNiAALgoPwOnmlya+9ligUOsPxZy7b5NZn5c/Vx2sLJFaFXR88ihbGmNdjoWnmGiv9cfj/zZBARdAvfet3WDkosgMShoGe3RpiL/otNQdFrrD+GMRIHDJOLNibRfmpnW8+i/dEQSeTsn8wCOyoQhLJUXjPreM2QCuvVmezjhIFApdhykJKbJOZxIO45SITGYBAVby0+ZDDWF3TLCXwEFqUzqPCLOfyI6h2ozcjM4PNTo/BDTlJDEv4ryjRIaUkbsG6Df3IQYy35sDfgkqM7iwomvAZeP6ZWHdrVzrSHXgg609AOa3FC/iIoGyv6z1Qf4kA7mAg6cmSDBXBzEwhFFsig2scoTyVR2FxyxRFZjgO+00MhQW38XGYgzTRwLAETt9YObhxaTXFzkdq6ZUqOpJsUd5F5YBWDPseFQX04HM9ByurvEpd0s2bTYYcHPsa+ofb41SqX96gcXqyr2y5bMonyB/L0NzhCW6QaJp54WHsnexjZsV8tafQyFSMndCt8c0OMappV6vOrq1o2XD9Y1FAsSZkT/3lvZHKTVGLnoWumYKou92/PqFffdmSFTRYKc/mfF0mAw+cq683QZ8eo8VCYXVfI+/VIZhg0A/7ZrFvJqrC0fuCeGLok08cux/NnjABdyL+7UteeJuahfNd2/vtfTLrsZiKGY+La7QDgmNDtYI0JZQR/BRTCdyyKacbVMv8E6boCE9C2b1UeFqc96u5XCSfsqXbp+cb8XhCIyfJItx/A59cAoVzi7KeIfouw1NI/6O9epAdta5A4/SN+Q/bO0m/5i4br6VdaV/l8t3thhX+snu1qfVDuoO2tBSQKRJQWyf4DKjqRYRKSINUe72GyEElSbsNmxeXoTN/SOfr/M4zIGsxoUBfMR+SJZe/z/RXpAHkhiHeL4bR2mJ9deKFh0mSqgUF2ElgRU3AcDemxxoCcjPdxKHTD0e/Gt79XNO/AYg4iXx+uE6axg9dyMjZ5DsizlcChaM+3saUQoat1sdtpcdgoQm/lJ9lHWIZ1RX14kJI7gZprcwTcQTFqes6Fa2fTZbeX6jFdGyljgY8wGIae4Dhzm0xtH0t4X5MZfh01yAgL70vby/nhFDhgWZ7Piy3Hf5AUsG+THU2qK/QJADxZdyq2Gn31riA/0qJQknXT+NadEcoB6ax9ggLrtoTqMsFKEK9W2MH4nsOcgzZ3oIP7hBqnsduLkO1/oBbgjNPOBjodoO0Z5RPA3QJ774nms8PZdtemvE88IpRfQ/uy8iIozwQctbE0dS0rCY0Yy7py5CFyfvUTUlFs8ZmtBtioajdCq4rZ+WrV4hGFwfiMq2X2C2UBbH+kn5L8AwojsNzr9ua6lld4QOSoH7wLaexMnnWBdl2t8rVNN40o+iMOQveoPkNvEkN+KoEGdEoiNe4AEkk29cWpWEgtxRHGiWlsRV8bP3SrFZ+gDOgjt1w2efserzLSU2/YNSTdnoZsAN/RdoHWvg9a89g4zdsEV7X1Wv13wBxfdj8ZovBsG+iFWYwJ1CyO3uzkOsQTu3O6IH6TcvUlKt0eOmjHJnTjPhHzb1BJ+XKfX4NeKDwCs03JruC8+SR1Gm9a02IEUpxweE+X+TkOQ6OXN5eEOIR5hzI3UKjnTesCRWxlj3Xx5Ua/N2RIBE2O2SdYPzw3XRTryr+v6ZM2akRA/MSwBbAZ8f/yMk1dMCsZxeI9G41owPYCAty3PvPQLdADjbcSeolA0CkBpwAHZbpvOdS6OZNVrNeVw7pedZybICEHNVBPkADTuuoFJH1Cky5wuXLiBx1sUbDHnKONGQdM55CgDHoUPkLEtqf+cmgu+TC+PEbN2+gfOr172GXaBajoEHtDOfZkZ/X9TcadQhRA8yf2A33xAfKn3n29Aya7eAb1xAWf8nsgZqbRtUW6BLVzmmujXcjLlP4bOKadvyrbOMo6vGb57a0yvIxwTVsMrRnfO+M8znSfLTmnjUdhLcZGLpzwTxEgHzFSOkVSYAljf9AI+deTjnRex5LneIN8ASZkb1wFeawYKNXyS0HAC2/BESr125jBpz2Cwq+eoxmZHlupR44hfukkCwwU6DoT6b7tgNgbtjzW/qm7OwM/FSDR36MLzB5m/Xo98fcUUb8zKbCr3XRNcY88YQgAlRoDLGw6ce0ua1jqf0OSI4TEq2c0eWBFCC1kkneyfNXUtF3qEibhB7W5YbCsP9/JBWdojUer5+wi+hPp0Q5TFmytfhgEkMUDuufXMmVlgHleaa4BT6W4e0kIHZBBPSWs538b2WUZwry0W/q4rYGY8uOaxNlZQXCgUe0KCpu0zhF7jwYlmB+EoihPAaoqHDhpe9wltt+V9VIib1FgHX3DRwkj4t8OdB+BwjbblGrc/hGZc+bcdDpIAC0jesBuO5Yqht+dSFpFe+AHkylxa9pq/nJ8GxxynaAqhcmNyhBRys1ADJKUdVjeI0kpTwUAdL6Y7Mnxc4wreNpkg0+m9AFGO9wTHHf92En6/gCfSyUh2/XJdbTvYn75qv74aGEDJvhwcr9O9aUoKKc7bH+Tk92ff1eTC30ayQ15nbKpqEV2Z5OnLpk+I0tQnvyJ8/pC0tZ8yfWajG4k7sdiasxB5Y0sPvWDLhlpUelwuc83B8n0mAIgzdEVroE0REGPcwgh+egdXASiVKPNWFI1NyoCd/kDeKqwP2hbCppeyZTrBLUxIPFA+tWXfkIBRgkQ//E466OxIXgmXsg41YloWafPHjGYK9Znw7k8DZfZt7BQFU9Z8hoGjBytx3LWkeqHKlViU6WMrp7z8zhEbRvnAmBoT8jI+255bH73V63t/P3LPEO2+0ogGzBKe7353lvO0lzx7NKN2A+JEp8GOZ+TBASfEctFmr8yvJahGvbQen8viTw7K4Q8EHmSxHWJjyEq4AN1RokWMuY6/vSQcRVlw8uq9oBst864ITCACwNNGUKyAjnqU8x3psuW84zxP0hKslJNf3pklD/+9QA2yv2Gb5i7JqmdrIwpIYOsrRMs9pvcHUnf8QKAnLKSAwGed2be2gHLHZW8dRt8DLEC0lnlGKAvNax/5Y9tlnP2Okd2cIT6U87lXTCSgTBhYycewsylT7nDsA2DOpRWwlY2q2xwxWgMZKwcjAil65Tg2OBYRGUplx2sBCb49gYpdzPIEOJA6ju4hOw6PZ2nulWK2g1gAWqmN89zZ4NdTpzSumfiYHpazK2FpWa3hx8CK2eilwS+A7EBrFTPy2CUGK5ZJoF385nmJjcDzdlWFuwZr8z2lUCdSbwbiT67WeTASrJGcUN37PfHaJXpguqGWMdYSpiL4UNJyki1RTK0P0npG7Qss0sHMsH0na/u/Kj3pY5+NFd5ly5zC5yWADBlwxqK++jgeORr7NLMd3icQZrHpOy+Jv6q8VHtgZn1vG59lwqur2qXeNIr1LWqCjRzOlAsQ4yL7cjP8GCLQRiE+xTAajTP2RqWWiiTZRs1Bz4vQp4Q7e6RfrCG82yw0eEjuh4eGPkIRycRtDJ57kHZQdEUbSfBHx8Rx+r3eZa/RZ/iwY6mP3FD0VVcDEowSBYJvuVMd7gh68GpGuwEfd/W4kpOBu2kxEsZ/QAJTw24grYB5j/s2uxUz12PBPt7QxDVS0Xq66HjFgfxgslV+x8aXWh01FPDbNBZtKR1WcahxpeehM563y35lY/s+3HAqoTRt/KaP7MEPluTsPeDvoJr+55vIg+T3xNqC+Uvk8vwUQrSnryXWi80FDSdn2YtR5xfDC/OwQ594gnHQk7KNEp6zv050wfzYtr3Jk5LYx8vPwmSa7HBpvhWgQ+vkwYEtdCLcjcZ1gmD6bjzKZlkDNbyi6elx1Kdmvv/INKp3Hy7r8aScH0rWhj9zIq+rBqHX7GJgEEPw/2BkHLuD9M7p+WqGBgpYkwg4Hl1sBJVzV1N0fWCiN9tJIwtV4KndsGcaw8GP76EVE3lbYst2QhNaLAiKLZWP3+0qpBP04xPxcM+G4849pThO3zxGAQSY15A5c52nnm5EV1hR9RVhQBtxKlnq5X4lzY93UN6hMlCZLxv8zB+LHlSgDzDyz7gACn5CgdCLpD+ZHpQh/hQG1nz5PO1SrQ1bU6NrGg+3JVQMLQ60XzUVaPGkkaCywdwkbSH7IGfMVtxq3rYNAme7MYvJ8xd9Mbk+N424Ba35QITdjdA0DrYZ0nPx1QtQ5cCrDNcfh1b9ZtAT+rriLQtTutGs+M3Tpxx2TfT3ODbaYcKda+jGrWtAl5xJmfXKDKqMivW+Nq5fqjxwbJsR3Rhn6Eypr6y68HjKpXGlKTE3Zj09Q33bWA/NVdkUGlvOIsW8fiAHF+iY8ocZb1yQxqMpgOTVKabJi9yHzDgJ0ZTlyyWv2c/9B4eK/mZyS5xqVK8FVv0ot/kKLqR3OAVFVFZUp0QzlwVbPcFV7uXQ3pcC4WMCiSDfdCn8ZokFTCRLS4YFVSirb8KIupG58RM7EtZ+jiSmxbq7VrIdUVOmk1tbgIedaNigMLmjhoFYj8a8t+AmDbKd/7NDy7hSoCHr2P9zOA0LndnF/CO6s1MN9QESR6QKk9zhVr84nQYOw2AA9txheGS42hFc3ikVjzktn2LNXHckNGI1FMsfRB6n+gNGqryTUFUIx9Nnsm2r19VkO6ST5a4hlMzTyzY5AC3fKn9tsXewRmWG2NXYNbVqgUlXwlFFqtFswy3dARIJZTTVBEmT6PfuVKQPvpObIqWvFNQmKY6G7OrYQHx/R78Gactfdx6Fcy6wBFQHGoD2A6Elik4sGG5XDs6YulcF8PZeNqonXX4s56/sCZ2BdQXNDA44KI5PRlPyTLSwK8vOjQl+cCw0nTexWQiFVcfY3VjtdHMYVG4U6++YBQYOdLjHdbKm2MWc/lIFXCt4J26gCDe4WjLf3a34poLtp+DqaHShYsoZ/SDlFi3O1n0ZD5NxkA4NSJ1m1LZHNa5GjV2WxL8elVzHAwLD8XS7cfC0DhPdcmjOCeHlsLSfwI2tSqrA4w0a7mvzLcg3RqA3rp85mIgLkGnwLsQFViLhLoqBV30rlmE/Mm/ScUc3GJ05SNzfpiPRE2xD7vbnKc1LA8RYjnihzmWWqe+vRsVMROBQuAxNkpPWW9MYTx1qQKKF4UATnKykd8zF5wXutnCNP149JEuPzHeQq3IS8JN+dXod/yqAOmBHS2Ipn/zvPUFH1/XO2nrbJQV11k1Nbs9pl6k9oiNM8Xzp1QOoeP548C0V/8Ar4UEe4yb1VPYdsLAT6u3CH7ukV0HPipfnCjO1teTMz5EBpX6SrLwF4Y0wn8OQqMsntZEPLWSWNFwmP1EJKwIGFvNRPJ4r4Qx48H9n1XVarFe7hFjBozhr20SkH7dVNjonU0TztBGKj+wN7BzwaVSLmrlMeqIrvlg60W659KLWWeBSBb1y+HLDvAj7Kxgtzq2HPoYytmGWMZ2nlHmfURHf2QbrK5FVFX7Znssywd0VPuFlJ1p3dEW2cABNJym2rDlMsTfAZMKiVOuPsBKLbpsx6oul9CJZF4KJHZo3eNfNzDg+EGNUCacYeWx/Hlz2OEd0uW1HTe8LqNb5jwywPpdIkMfgobaxchswzT+tB402rjpyD1WIBvl/z+BwiXppcl4ofiL9nwwppHKQ7vn3bertNa1nWGfeNjwaQGMBsRuwDwv0q5gFFCjKG0FKHJfYGsS65oWqFZ4xoTugBHmbyKgSUcC1vd1V8Ek8ZsCMEsQQZf36Cs0WUfrM5Y9YwiQO2sC7ajgj5iPGAL3sUg87cJ1h3Q72CvY0F1UcQmHgQqa4CX02KHF70nwtuZzJ71r6rFApxTlr0wI9svvI1nR8OcCPbIujaGOt95se5/oSell+UJM8Wg3kGbpqqVWimLfas3PoQZ8sO3zXiKLXyONIPRSoQedqQRt8XQwfADOjcCuFgnQtI0paOEB82CuLmo2iTyLKXAxdGOPiYhMOjQM+TtiPJNy9fSjhy6UdI2FMHF9UD7ONafXKkCCD1rpNYCMljCoVAGirstY4to4lUJ1Hm5Pc20wx5TeDyahrUtnn08iSK4REF0gosw/xztwML84SSPitkz98gEBYPgXkLDKp7PgHD2dbID2bXqyFLYXH/hvsAlN074qL3RDUi1k8PzK2k+vrsMkzq3i+gzsLRT/7CDnZyRMSXuGWv6rTUwQq0E4kBXn8lMaOkbpjhLGNpsA6S4cNQcV/voeJsUHsJgbIcY4n6qVopaWTy/azTEqTMpUCu0fi/vs6m3m6g6F3mxr8z/VN2tH3pxSrqrd7fZ6ywAp/IYfHaWmsoG1rQp8J2Rl0yz/V6O/0HgkyUudryV8VbHmIX+IgXHWE43/iE82neCCWDP+tlFdIL+8mOAV50AQp7LyFrQ/kocqVWFLOkpj1Z2CqWlmJ9Lx6v/zNobg7/ytpehjY28UGcV+qH0zDmdugNJ/M2E8HMRSuLgXWn44fr3L3qgTs2WJShLAM5jDgvRZhQ3t2P7ZmUZSBqg/zIndswJtCDqMZ6X2eBwfjAtwSqtq+QXsZmsPNCgoePsMpSGOs63a/Lf0FJkOiaYzYQvk56ynyBlt9Xx/a/Il7m9nGH6TN+JXA4uHgffH1uRk9D2NMRkKvP9EI39V9GQUSLojV2J5woVGk5/tUtoP0IEJ86Gkh6Nvkbd7Mx8RTw/hpG6LNWkwEw9p2ylThmRBu/UASsJMQDfrtQ3X19VuJ0BYh/+p5q9ucreTHVAiqCd7dMQ/FHpP+4bCDDHNXWjGf0qcIuo22wTA6k5RGeQUDWgiG7vB7ZDVG0OIyzk6nSrdsdXRUfKuyQlclA1JymXCLaCStHoBilMcXYgImXZKGY8bgDZEIYw/llfDNvg/MQMLXZspIKgQLpQ26IuCjgdu3sxECiwWMoH5zQKpsR38gyHoni2f6bF49sgzUXvhFCeV3kikrr2mQW6r0Dc8bNZBsO8AWrluxgPPOBghVZlcnLvYLtQ5yzXCmRW6Xm5Wbop8OMHtV6XoBCLpgO2kjP0z9nv2kJlL+7Ia8rrLN4wCXAQzOuVg8zs7d9dX8iWMNXlWAkw4ykdOmrYUJM4pzoKPErbxuQ7ZUwoT3GKhCxxSIblQjukyfBgpwr2hnF4ZyYKyZlImOEDMne7zJrKBoMhboScj2C3lMgx052+kq2VxNYHb982s7CxQgKOFZWi0B60G/eKwWAhtSfUo1icuoROcjO/pRa5PxlCtGqQ7leJI+0fWyELI5jnEysYVSV7UxWiEqTnWYcrNkVGVV40EhgHk/6FAMK0LUvNNM1qc3n+sMYsrNJhxT2oyDFOi8ur610wevPnTejsatz6M6KYBF80zyIo9rWVM9jqNPwEKeyuZamj8JRHNjDvRnHhDNOOdUhAAAAAAABNwxhe9CMjZjIfXhOu8HF+R0KK8PKhIvCM6/8bMpCdUjZdqA4Ijelmx7UAjCYO3xz86ppc6HxYUQKielLRcEKoac1Rx7ZDip9HDz1bVLRcvSWF2Llr3DtZGkngOwnr9dbFvC4k2WDddiT6rz+LWc87PjdzPvTUhQFTCutpULfdp/SP8FOBHcaBc3vPiex2fsimXf0bwIhJ6ZKhaavDyRDrHhC6khCrNK6IYNQ8zKZWE1BLOAyHrD0UGorlTefmoThrJEsLaUnlACbb9FReCNAH2Vri98j9LivlpiMPun0t4AmtoTxdMB2sBs3hXPV6zQTuwEfbQrmNalI5kX0T5E7FNWisOHu9udW0ki9DKHI7yK5YbiDN7nm2HL1ble6nvv+lfrXROAZMioSpJTpT/q+YlJB67LtCq3W3ufjY6oB1Ki20onvuMiqN6Lmz5KIgIPEFVsUa5gtWzwXNSocup/YhP3Y+R/AV9yDP3IWDf3toac+zxKEWfsTUD1kMNL7Q4KGxkTvLAkiIRC31XbXjytbBxXweFbOl2Ew+rA9Qd+qt6p/IEob+M7fHEHfu621Y2bhWyhlIGca+JKS+WYQeBznywpPvET4UzQLrW5xTmo4O0YbymNtrDEvHb06g9rbUltXy/sAB88qBxo5q3GSt4W0gh496ocAZAA4yJsEsbTI6z2yumC855bzzBZScImcKRH3oiSR0F+q8m5pl+0Nen6iUtlGzPM9EE+zuyOk6HwCXZFvspTzhPMFxRGaVYGI4NueKR9IUgwH9ai6MA+0MHSS4NRhrig9JNdZbV4rMSC+ddgUi7A6eBSj5wagBDC76zdRN+/j+9Lv1PdndWn1PA1vAQi4NimODV27LC5Ss8BjDuRRrjKpNS48780i9pXz895Tv8Hsl/EJU63ql2dlG18TqIRt9Sx62zguofauPYAQUI+gb1qV+110CgQQ6H0WYJbTo24ELgx5SEZsKjrpftwlBHC33Ae3Qd7fg9eHp/urV0dy626749sjkpQMG+aXrmiYe3DPOP1sNP+KAdCKCsryy4MnqZi+kxecKD4EJfPXxzSP0ZDRIswn7Uy60e6hqlEBgTWS6s+kDRABGNmoUiR+JQjUU7/bLpS1Fk2sDtDj/EbHJTivJ5gifNRZtZoy/FjCe6KTJ345pKYp6uBKU4w6AQRWmfa8PhkggIOs/aJ5ucwk97fzZKu2XIBSEbDXta/aZ7P8wnLe3Ye58h6KdbMGt6qwA+qS/EjE27vXgFpEJWEQUBfQhB7pSZgfc3IrSPlD12RQnS5CmVCqTBw8PQyJ3LzgJww/0XAbDqYpJy6gX7Z1K0o6z7JOMOCld5lJHITdlPgQk64CEFS5mRc2rIFo5jVwUKKMhto0vmgFRWS6HcwgQng7iPgmFN4KA6LvTfFqHya/R0AVepG+uLny7UqGBJbcpcHebcgBwrZuXUNtstc4aDCP7lj/Uin58K+XjPGq9PT2sgCmJElRo/V4TJk01CNoGOn6ABVBGTFQXemw0R7mMJfZHuojmrV7a3De7ihqwXqt5hdEqu5e/m9/fcqtP7OWDlT3j6Srv8Yf+qYueZDEj7AO4XkUAdVFsn1R563ZwH5OSOHRteJSKebT/zCNi7S+HyZaMexj99mSD6+FT2vo9lCAzfpijdv5VH6DsaF0O2x7YTWoRXjrSZhTQS5iaAH1OURPuF9Kh/0txn84mkAeVOhe/qsTG7hsRRpTrpfWRmjWqxjKqKk72TlRdCV1nt1U5Xvcstm2C5F4Yh/Kj8fQSRYo7wHP7e+wN/y70frn73WKJ7aH+lRzEVxygsgKPkNRMZ/Fo5MZmgxHeByNK/WNzyXXkFT2hlB+Yvpqp3eUKytfaXaV+itDcMAhZT8TMXQvmk/1+glFsAzIx+P88iHqIdr5p3AKYb2ktkK3jQcfQ8fKxDOHmCKOqMWbwc7/Pv/PfE0tJu3sMICKUxbYhPZcO1ogpxjQvQAup/tdT63c1paAF3eBVM4IW7G0fbTtPn3jdjWE03IfAUtpH0SXirE2LyXV5j/0pqtaAIGl2NqHEYT5gzT1Eg5IDfAl4Y5pzM55/DgMBatDfcsvTD8mShJF6OwPXjmnsxOkNA9glyT82L9d7ugnx4y1yutv2BEW1A9zkaCInteoUW3eR399YT1VmVkpHR66wFLAUDFN+g74BkTThMKd+HvSF1N4foSCMT6NGfUIvYYBkS2OXOw79YwW9vHREF1DRjp2dmcgeJeDWpVcbXxX9USB41wP+Grh/mV4Wf7AIi92DaWXfwQ+6Wgyd3IDPrk/4Q7liBDJWsnsL6OrFD6U0BYRxFra7CofnzIfBFaG2Du3S60diu3ETxVeBfD1t5DL7i8hdnAFFSW1HWsoHvYFAJLpV2MzC7cq2rNOj4vck7WbeKoPL2yufD963o11jDxkRodPEFNCfselIqZvdBbJ2pIkF4fLZcgoEWGXcDLk+sVKWtrCuiKRXXBg6XrjBu+J1R1AxvFixfBNW/clAmHM20r/N/DTx9OlNXMfEyR4UdzffCYx+Zy22x3ORrobhuEgixgmOeUToye/4z4iYUTjjpeXcVBb0gNFPHPEsGgqGb/hhhkFD+zLx8O029tTcYq2X6LSRdQroyW43BWvMdqhLYEonjTOL/ImVC6xZc8KzlX866uU6+Qw/yXfFi65eGpuuoGs5NRadOIhB3zcNKZszFhOFVuoNQWvegw/iqoO0tnehDnzuRd7DK6wHVksgJ1zXVfjQNph5xGDlf5uJlRPbwvs3oaH0zYxvSdxwKx/cHtyO8bmhOUTZA4QkIkW2kDkOyq38XlD7hmiLEJJVeDf5bNMO9pnT7z54GTs7FUJBwL/B3Q8rgoCm/RM92QdkNSKDE3A7KRGds262ElfomK6Bb0L1aPAECuzlz4z6VtQFi82bxICPQSFgi0q7KBt6oqCf8gXraiGjuWoe0zWLAti5UUrRtet4DvDx5oJjMP+R13iNIwLKAGoYczkoMPk7uypA10mpu/CI5HSvsa8n0+NUMlVVxaY/QhvRMoCTVGmFf5briMRDn8qAKiOkrDjyCxjtHcieMGnIOiSpNJxNoH0vjVmEUNAhdYbzHnLbd9HJ4PAfhGz42eaIju6/1dF1eQ5xqSC5tU3V0T7ZHTP6sIXXrxt+UOPSeaPyzoSY5Kh5U5LM5OXDJf5zCedKCMnC8CLHopEnt4JahPa7gXnii6+OeI4bZVN24kFH+g34f2kPXpnQF0yKuInV710ATvE1Nz6ag/zPEVkeotFcFFZEu2k9xYDGEyFxY/oPsuOyqANoPTaDLyftOwxfYzQ5iXxEcijFZa3HyHq8FgaMcjCTdlvz7KRacDG1CcM9OScSMHIBlCbxHhn7IJ/JuSPrHFa5toNREagAijcWulPTHP79yjIpxAdgS5W2HROqY1zeb/Mco1JTOB8BeIZ71MXRzsXrESu2Y2oTR9PFlxspZNaSWiYurSKqkg0VYNz+FESv8K8aAR0RxRUK5RxiApyjpQSYMSnqh0BOKhj876H47Mmg1GKn7+Rm1X8I1B3VCXJmej+CyCD4WvtXz1AcxnkNu1KWeTIG5WTCWgl6yL2cIEDnOGylMHV3rmtWnsv3gLku6xgVcki4fX/JdjKSnaljHXtGbl6gVX1LGPUZk2WjYXvyKH+eMTyzB3Zcxixn7sX22nIJHbLSr2Fxv6xVXHYkBw7KcNTCJjShH/xouzN4lNsPi3bRjne0Hjej7NvUpHdSgy4hDWZgfhBoqH3Ac3E1yD03mvNlzIJFSuSQ4NjBzyngvx41NM9Qd+d3ft4/Kwm/k1d8G5kR/xKj7n4chFSaKDbss4Y4VCX4FF5v/HG6YCnP8Tbf/T9+KvP2wUNT4dgR1PXsvi3+IkP1+ZVa0FJ+Pkd6btK/mJ1DEujIrzic3L9Y5gaLFJ1NhtWeaFw+RreKCX97LmRFqSv7nvgJLSujfwxuFsAxVS3QH3BhuDE/EbdmOpEj6+l5LMbnehggYUbAkajl/XkU7bNgehy2PuRigEasAKnxIxFy39gdGvI4dU//nxLR0Djw121A7GwKK4CILgUqd8fzaZcCtdO8JRc5d5a5F2BQDhmBdvXrrbdZFbbkRwkkpLZPn1pKlwx3u9SS07yGhLvEU1NUmGZlaNYbBBdkY7Mq1Hjk7hW7TJbFFkwalg7J/t2b2g6VS5L070UeenUgVhSx2n5iZUmsR1a2qkdU0qlcrNq49KboN7namJ/LmX6/kAtvd5Xf93foUy22EnNVRXiQ2l35Z0K8CNMNPLje8FSbFwIjjK/vW9ix6qepMCYhkMtTN0krD6A+2tUxBaoFhGF7687ejD3tGVO8bVMcQQR/bNfuFCCycmfStioa8Ki8axPlow58R0Dgp0weWcWPAkdW4J/n3jNdhgdSvqkyvcmZok/ognZj9GL5a8W0/qGxaimkw7XBTxMQ3TpvewZQSSkCSLCxdKFfU9IU3q90IIgIR6wYuD/OzIM1M4etL+0gUiYWKujfkL9IY/W3vO43K/e1TLZjZfvoumTiwVCHIhIy4PVO4mGL0JH3UP0id7znV/oYN6WRlWICtydqs5Vj+qjyXgfNTW/rWo5Pa9zLuLA6olg4qhguLRRqmcD9TyXdk61sDmxV36nZGjvzOytt8XrtE7sTCMCXK61nIQAgx+wPVTizA4Marg3znCVi7dyz3w1JEWcr7F0euOk207JNU2dan9jy5ciQPwD0LwzFfN8L0fyi5fYo6/lDwlXNmJo5ufsZm7/1xs/SaEcFE6Mwb0bIoRWqTx+yMfZdrVJ2vcAA5zocJRK6vZpwMmPvWOv2iOTud2cC0rgk28lefTVXVmRCaq+2MMZ2Ft44ZSdtuun3UeOQXlk4jiIsmhMYytIF9ARDuKyLhNE1e1McWmdWLTyvX3ycvuACLQ7vXXJr3jXDY7oCN7RUOIURay7HRBYDAWhtVR3BATTMLpTnv8Sjq4/lchiM9ZTUQRdaxRIPu0CRFKih3laIMDgKIjMSmHmYgmqCq6lysRJVKOhO/knKt3YyPE3N57QetqkZ6nhcQeqDDO1PheqFVyht3wrnqRBmLAWwgcZPjpD1c9Jc/oo3nDRizfgoEKRLFjxH5FaNrhdnsXabPrzmPPOR4kGbNeCTFIr3PkJ3rYTdIDMcHiPKG1Vp3wdsT7OA+VspUU92DY7q4rq8/qSEPxjTJ1vpzcv3vSPy/glfNIPuQMgKsjLhbZRbpSeTZez7P1wseZ0FqAII77hAc18p6vYaQVAzD+iqT6EPANFpWKIW1BT5Klupx/fM7lw67q1MAElwO18nIkRJPmRdit3Dy312L2YU68g26HvABKTL3NpC4NLO2eeuX5OsBh/WsCQL6etQbdQuAER78GkTcMPrJfQT0LT5W0P8yXreGgtEXsrSrQQ5STBG/3BL27UB2hat+sqXQejyrw5U50qY9obfJ+PsZKGgmFFq82eSPcVQ9h/IgvbkHrODoZMMxmIFIIvRJWQy4ozNjLH8jO9SCQw5sjbe4828i36yTnsKow3cCqVSh793KD3w4jXf2BcbkD3x+DgUnuIwDoDm9lTHUythESYlcpznLFo379R+hu7EynMupbBYUZPx77uyb+Ugief2HzRyJonqdKD5zoP0Aw+/v5kBBlcULWvF3nXyTed7fEEBhPZTv+VjqOC/S/HQPn8w0cxuZ7kO6CqpurSggOdTe7oE2zmR0dZJAVJsKdoWLfZa1CP5gX57ykDwXTD6Ht/Dfo/zna2w++7gdbcHyeD0u7++EgsGFEzCAK90f0FmlZbWE8IiXdMDXkVJvtU6qN44U0NpiRujKzRmv9J0sMiE1Wtck2ucit3vd1JI+iXOkOykE2mWxxMTb7OKqA9xaySkjhDiEgVTJbG0rPvV5YTZA2g500xCZR4RAu4N1b++UlBYaVg8266VTpovifAYmh7tp+Ju4dYsimGt5yQqyvR7OBJhRQe7boOwjdXu3fx62xvKbB2N4fSNF9LL8JBsT1jSac05t+rGMCgJ4ibb+z5aYqm8nWrYYb/d24kxKsSk/Y9W32eMnm/5EnhyBQX5VCd1smKcSHFbATm+bJxg0ldwYT7Kv/cmDwBfbQ+k2/LDVbr0DfQ2b3P6Ytgfun7zC1nE57xNyUJJXvE4QvTEU+SC1u4BDW+6pwmRMZ2LL/5TWzA2NLDaqL2qRd5s+NVydqZTzbGfKUZdXy0gxRWddsGt45LEBOYCn9hQOngaN1pgZwNRy71tn5eV2zzcYmzkHIpXegT430opGZ41GEGsDtvCzaggV/2Ws3ltzM3a7dNn4FrEu/nrhIaZ472R2eZT4p2tO7n18jvEMUV8Lgm0hwbFMtmPgDEjaYdyNwLoIXKGl1f6CPbvv9ms0Zoaql0+ehTNmC8pYPLH0rRrhzh+2ri1VvtLnoA0OGxx2CTa3VQdWS7C/nSrud3GHJvl853Ujx6QUHgop1t1S7u/RHBL9SFgMtYBdpZKoEDO081VBMBvm7tbQ+I1wxmfH5txoqJQEnW5zdn5TDoUsCBC4NeKXFZS7VMNwK+uxOx7E5b7wNNriwW27mp0N7+GZeHGNS1EXdZWfZ+I1Gc57FDkV4L6knCow06Qi6ynVjxO6tg5xw8lQ8Pnd/OPlbNCaBPpjcLal11bEzLXjv6G0K4K8nZO1Gk7KHzHDKpfmMmlibT0m6QhJjtoXbRvzIiWj9PM9+KG3ApcbZ0fq/cPJ1HlpSn+2pCZZPT2GofVrpXJlRXp8+4w9SQEDm+Gh+icVoM9YKSki5PJ19ukP3GYA3NWP5SX09uqs1VF+wPHK4R+BGsquTDPxwjS3knoVrGvNHPCJMp5hBEMS9DCe/O4lrtr3eVdXXPOw7T9maMh6+x5mBUki/4bjlY56WAWqHDDAh6gxCKCsxokrXCRjr3w75reESHRiqkaXobm/Btyc0wrK56PKko49sq3fV2T7S+5sMIsmpOMW2jooX70WJ3/AZbvf0HOX0gKrPzwrI6c46q1/bPU1TxqDLqISU6kfs5i3xDiWSHJpfbDGMVyCMhBvJonZqPt4wdzph4gPCHmhUc0yqRS5QkCWSZYmvu2nIDcJPtBvp0mx1/A9XUWhvO0IiKNKCDBKuF6hyEXiTeQ4dPSKW8orosJ5OR+0uaCj+5feuH8EnT5W6n6aemFHbwj/ugKcfjq2af26W2+2GuVVKPUYIny+rj/SfJ1WU+l/9zxrLp6zpNQDq2HPsuIpR+q1cTKjYQPOIO8CjQ/iqQ/enOSLhYDoDQjT61usVyjyxEVm9i/Ule4Jen6ejAuYnQAoA7JVoUfYYPT03OMANtlv8QADs1XOXdCOF0tIwPwd3BHwReLaQx2b2jfaTRg4uOTRcvED649Q+5nSWjAsEmdn5xSz9SX3vxF2kx3VjTyaK88ytF/E1sLwwW1eucAGyx30n7zPFVoo/AB5p48HhVHo5GfH2d6KfzgKykEFcWD50M4M4Iy6kmqg/bz+l4mC2pf5qzBhTVCmSz/r5cIFbLTd5gRbogxrNs9WNJPnZNWM3smvFmOTDkHXxwOEUwmWbYV02ZIAAAAC4ut0NQmNHRIcVyxgvtQvYEdIvewpTpcq5jf9HkbjQxWvpO5CUcaHG6ECvAUl0tUAbiU+pZCYD754jnVE32r/odawNTbJkU7KNT8agiU/ieZq5YQOBPOuGEy3CgOPlAKZUMFN8/ZslHS0U05CGnhFD5R4I4C4vT4OcO0cU9439baCwzFaow5MApsp0iNQBWWbG3oo3jhypE0r8XeAyKOaESQXz4+8SgVJy/aK7kAdXzPYax5LcUG34KK6kBIvSTDt0l09JK345pPiKNBjjQTgzMfAErnCvPHdh3/65D2uZTJNxnRWilzBAKVuuGJEOTnRswRit4AUg0C8PDM6dJTfyXxpyqRAgEOT4Ws3yBV95QX2yzn19d/V+kTZmoF7qwfNlCN13D+IqDOtLTGjeNizcdqnoaViZWgSruUjCmlVnpat1rFkP/uZv/IMlhX/Hc5gP2zsTjMwD2kToZBCTLBEEVxb9oczQjHyCfcSS4AmZAxv9gkckRuzNCy+B2TWoCXOReYxhBMzL08jzsk90nnmScMRAgP9w7qynbOXHZXBd0/Ew4WrvcR9AOSu2TmgRAYOOGeMOvCwX8wVb9x7uRLgwC4jS1B6UFqxpiBMCOlc5DkpDlVZgmnP2GZ2Bj/FuU5x2pEoGbWQfrBLGMNI6fdvn6eMrQR3TZO8ZCna+BYK5LqrTwySPmesmwvA9ZNheCJwQuBwqc7A2mrREEuNQwsSWHZoCSD/FQFcXjmoE5Rs6sn5qpws7JhCUbPyoIB9ciFEDoP+fEqOX1WgS+QO5sqH38825uoYv7c9Yxt5YUWxHZYpHuzpV3wjjwYZZsiUpaLHMgGcaDfID/bJ8ELpOMcPE5UQiMb+pMuxK8C+31Bi9U6YSZBHXDT/dvqRCggfxE22hSLQciNzPyRyTCnRddVToX0vUwDNuVbmzejFEwllY76YQIe5FqRMrbbtZjmfC+Zf6SIL6UhDIvkU3Ww0k6EQFpKz8sSLR8AC7MLb8KB1AemKdQWnz0v0y1jq5LB1MlXhoenPjMSgAOL9EoUUm9iJdSogqUFn2nI2zY6QR/RPMZ2oQctB5MyoO1iOtnPOByHQkLVyKbZ4mmyFJ6FnDpvEV+iGBLlUtPIsNXRh3KGm1y/fvDlPvPdCttJWM0cG1+giUbQIT1WzkIDMs+DsmT4whUZpA+G5iL4kXsCUkeoDVPiH2fnGv9qnKIQxGRlGHCtfthkRqLd+rrH7izGqDmpAgc1F5vkRcqleSpF/ka7aPQW99xCNW+tkJxZQT44uW2YoX2QlUH3+N1BjvnABSzhOfQW2R53pD1ZT2vBtYsTlWNWee9qS2v5igFYlw+lACMzat/z73Lth1iLmasRAKmyEPZEBADg0i2qDjRH8/jP+HdvC8ez5Wjl9nOdCYGqZUr0RCB9sayVGbYGC/qOJ0Ikgn8PajhhNQUre5zN6IWrzJAKvAxPx7c/VUUMF0OAauzg6mswsJKHi3GZk76oBibar0mux/AHDf4W3XNPcRvP3hXXkfgqLuwMrQhjAQhGKG9fhKHs+8bKDnC1uQgHpCLO9lKDAETR6CfW9ZYHujQVpoTNYFzovnHbXWI3xnPArW606wbAfeQQbyRFX1dNlk1550BvqLq30+JiIPFOe/jEdbvIeLh9DNfAvyJik0HaXSyxLIONxRM0L0EHNznRPUkNaLx80w39yJ9o795uxtlZ1hE2uvKv9Tsj0iOV+u35gyFXjGWpy4QapiNAYPbXHqCEYa8gGNXZ6qxjJNn7mm5y7YANlgabhShK818oFk7RpmyAv9SFBb2coxKLEM3FPd9YCQsNoCmfYuUIdxcx3b9gS4vjtx+lRnCNg7O9/FYluAatSdzcPkUhIegzWivb13RDqYOqNQnadkAp0YJcRTJ+V/HT3EIqANOdnn4ktNhBHxZFz/bOieutGO9I5Ob2HBy8UeqDLAXT3Wk8ON11F7f5RY+UAFlFSio0JYHtqF3DfalFAI1VP5deIwuZlVsj9i5Um6s6NWfpRUZYhS4tYCJugZCmJOkrKupZaTZIJHWECsm2zi8Zrx7aEqwdPwXHeryORarY/2kL6migv8mx5Mybcb3HWFBKHEKcS5kiXCxm8r97eNX7Vn6yFYqmCK6I4BSxsIn4W/u2PPalnQYhLH/C1ZaPalQiUm211ufG43gcAixD3M4bTNA0IAsk4m6aS1050ppe67P3/pTiEHVZyg0UcrRwPuaQy/5FbznkQ97OEFv7+qtnPe88e/PMH+MN+L/bDaopmGzhxXjUU4lGTSdGMqkTVKjCwCnq35/jOiAFvmAwN1qZbLCcLEf+LY7L2OEU5ocetZSszwT6s3ekKZ/Art8301rwpwqwZgPfyypnLmll0Wplh57cm5V/LCyd+ibtbSzHHC5kqfbsR8A5piqJZCCZAi+Fagf6vvObjpE4GZtgoy1w/8lJUTRwrTVwsq+gcgyNkkhFsQXDlPBiKVwyZrovZcFJM0bCZ5pxjYK24gHNdDrvcO8QUz/i2nbEX6qEWr4M//oTPVHEvFa5m50K+MYGHEe9IxjVgANmZzyVyCItInyrKDXkHy2CcXpZcAwHS/1a606Kzr6nPri5mLEM4FudQ0Ps8c/WZxtPLNMj8SrDqxhRekfInRrGG577e33hCaKBLI+xyuxtgs/cqtY4Sdahen0fVx1/SOSH97JQDUhcr7Y2Tk2Ky6svAOY+CixiV1yADHsveU8X0kgbyutUzN7oceCF14OShzKUHM8M/qYPmrtHgmvcVmmThS8xsjt/qceqVEOolJxxACxOREVLK27fy7srdJQL/0tCYQeh9If8fz9xp4K3O8e5S4+/l4lySIswJLmuUGihzMa3Xr9QHMSEXKJI9W19kTHa1pitiw3Q8yLhPTIyM0tifX2678ZkhEiFJBHdmcI7epcshu/cNiKNrrGaeBFCgEMGbvr2MOjTVZJABeUb7SWEGcpVipAZsF3TzWPIX5jOPouJKxdx9bIdgUhmmNI2gg+UUNOMQwE/tPwaYDoe3DC9Cgk4yJg4oPzu2VWjKyWAvGgdEpaV10k5BSOZ87rrzeR9rHw0PzLv8aeTAaBPvVDoO+Nlu8jE5xE/sdiN/lEuQL9+5XPxhi6cmgANMcGutzX7tPtbK/xCfxs2eC4rVqOqc6uLzKj0Au7UmXZglXHBN6dvAhxYUwtAp6I08MFFq8oYV+db3kN2+IEJY62N8Jver3kENMCuYwaW9ZfbFedmNCong52jaRt+/mqXaGxNEWs9wxvzqXnpzu/yXZZ3E+7g1/Z6u7zmAZLPRjbZDiHyyCGUFzS5tfU7fJaAkmBe4qy8f8N50TgqxM1JWOxrJMM4x4U/jhQJ5IeymWbUYYoLuB7R9h8OF75q37ZfOeYx+9Yxsf9Pq4BacDNtI0fRQ6xGM7wfDbL2MmzYGU0cpnVvRdCziyuQj8COGlEsUkAILP9HKteN/53nWnKpdVEmj2X/lhZOobMhGON+Lh7xx0psKOyhnfJTaNL9jTqHxoJNyXVfx6APlp1flrgKhHjKoPfBU2sLPH8H9enCi9aB53k3cT8tQCoJxNxRS6icIzoyRNwnyqJ4VPXk3QcWWbeGF2yMCSXKh/AxQFQgd//QNSNV2BNW4ibyG8dQ7CElRifnPigQCcz5vFPapukQVk4Xa81j6H6KT5HufHcU2OiSqtuFVSdCmAKoZgo32B4ZSEYRqITfxB7nnEI7Qd73KFJPrFIerq6yfVG5QOjWBxqezl+S4RiWrJfozwUuU56xcCmbNKGZQ02gyNQ8sdPJrDzwKj9KHLRhWgm/H8gF8XiOlu4iQm30MiV9c44Q3Rtpdydh3DNQ+jCoLA0XtBpkWa1aSrmT65ly1cHfZjaTRwPZIBNgrF48jNwoaR8k0TAX11ovD5UIivc1iMas8xRpSdrv/j89eyHt7jPZLQxlb8HGAJMQ/KxUmSV+rKIaYpCrnJrD3xUjFwSBwAIpxaUP6eKBAst5Y2wFJ0DqYCOzwiJIiL9nPN9jqS7mlK7wobDGIFivQ1lnJJvPZzYQzwDXnSOIcprxiUB2oyv0AIY4mQl3zdaHnXeXDnJwZQ95Qen1IcDPP1FGy2mUmXofNZVtuy82zw++QvE5XfkzVrnRxRC9+ekdi2rVT248TV9xyw9pPz0yQdmeJRImPocOeDk0Xp9UVhh4+S4jxkB5xEMpZl2ztMAepdnPgcWIPcVFa4AMlhfG3brEJTDrOn2ekC0cMppmZtrACmibOnfld5GzzTcJKjbiGHdgtgnGivC2ZxpOD+d2ylh5avKGAC2wBB8GeVuSHpdqGGGQlzAFSOxbVFj2uyIioLWXJXc4azdtjanMov5xbTy4VVT04Wizi78I212plH72Cc4rlg+qEXdRNtjMPdO4ds3a9dHKy6BAkVUTBboGDVrRfuhQqshG6CVEFeeMY9Qx0mTBNPUK2WuDmL6EvM3hI3wro1r5DJ424UCNkoUuuIImC16fsxhH3J1loCpUKCh22kZSaOgHEsF8qv3JNmN53y7p5cLXZtc0VFw0g2mNA86p//HCDU6kyAHXNPPcRmknu7b/JPPM2Az9gLzTHsOOpds/FstAFzYpV7o7kmanvHlyFim1F9iIA/hI1Ops9mszvlACON+X8idirMaqUeUwDMmyLz1zdfopPx8Gw8F8QPvwxcqsd2tpR0+VTNyPrUuvEapAYN7bQzAThmfTgi4HJk78rTlsBnIZjwnkOP9OuOmf+CBNUkoWq1nYCK6eUX1wy0syR/+Dl9N01rYHFtqweJ6UKsOZgBEFHRuWonNfjc/RPALnHHCHsOL6ImUXMOAkEVsXAG39Qs61i406uFcsVl03XGfPtkgddwDKX6EnI8yo5k3Wb07lUmEb0lumI8VQnE+40fWPQllOiMyMEezxqVSvPktVm+zrSuJVMmFEBl3vKYQwDACZB9FhSEXm7LzdzLvet54iwrcXIspfbyXY8oZO41jqJ8TRExEVa8cvg0lancddVbD2KLlJUpfW+R7ya7tj6HINPPZAVWCCSolmeq4BebdnB48CKoEUVRyONc1RzFkKVmLujz0NSd2h0XSYrSIbFrfv8N0D/yrE0SU60oXY22eADVtRRqzeHGCVUSsKl6FMa4jcKPSBhOjIzPDfiQE5VzNUCoZ17s491Kq5oTO1BHf/8r3wjavPvD4chM+QKuFIP/4scOQdXgjGNMy25n8P9JMTs7uCQ8b7qV5zieYAj9ePbqT96TpoV08COm063aAvuL7AifM9RIaIkQb97Ows++Y/kgKSw/QDScA427YVu/Ze4dRsKLQ5yo7TIxkJMJZ2qtKyvsEv93kvEFBqjmU8AW11WvcL0+e2VQ0zOOTneTCJb4v/YuJmYNLWYihiFHSANZlLngiAzdecU3T1Hpo6uVCdyqbHtfybv7rg9+3rrmu6eZZSngZs//8GqhfQ/ny6+t3meYcNq0YoUS4nxHg829SJXMO4Gpb8aeBsxzey3+V7RnGzVX6M57GvHB8b3Rqx12ajcCKJlhkISF6kTDFH9ziCyqW6408Eal01PYc0LWgEpQY//eyodV4RaJnl8ywZKBSB126O3Ue78I0Hw7RJiAbLh7g41iYP8xwh4WgxsB7Y1H962smhmcoRr1DaTTWy+7uBRNzxdRVePW4vUuCRUZyy7lDSIbnFx3NrVlmRmC+yYZvlRp524mugyj1euVGvq8bq+fYQ4wabI5uu364emRJoZZui9EPlb+g1CE2YudUeEzoYnDh8eByqXB22zAFGpHaFfuqKXmgz/YNCfilhOx13ch12Z3Un/6gN0xnNq9McWsWa+OIRnPCj+LCSgBGVrwHnyxs55vS0Px4d5XN7ZM//GNaceq/7ximOML50iXaKH09sswlagviWNw9LBKjQB6OWtHX0gzhPz/SmMGT7x26CwJNbC8HhpbEeLOf27U82WDSfmdFalEx21T0+NMsv+B35ewxRx28mM/O4WModAaO3WBOgzHLZ5QJpEKWyLtdVOmeO92d14qO5B7DzzmVzLPIoQSe2OIOxZ0lbX324z2kOGZvCXztn/5xN7vBPA9OGNWqWvBFiDakyzn6UxSEYW6lgFlgr754KJ4zA/qFLBHKS4UPnZd/KIw6S0tXZ7XZQA2mc1yLy58Li9aWWZDV+lM9RxEn8GeUn4VeodXNHeTeOk3pU5fTRTLGsSbWFE43BbGt+6d0Z1Kqd8dVPJpi13FgXlSNmWhWLoZQzGYwUhfyztk9vE/D7cm70e40yberaOaNE4rXMudX4/wkBjZ/Tp4m4SeNgApZ60ZDFFVFXaBu8h5y082J0tAZMuW3u83VmiVB7qNI0hzv4UOU+UI3FIyY9McS9XD6OVB/L67GQV3qtqQbtBdsHbhWZGqYGYvbQNcDDBhXbLKxYQMYdcgh4wxK321KJXK8zrn+9PubeDD73Blp8k9jWZIgo1EE1l9HS9TxckBBeCo04HlYMSawQ+b+856LBLo3uVPwpOyMmFfiJhvbyJvn9QU9h3n69X3+Cw9LKM5kwHbpLi1Pvn7iWywc9qdlpRhojL+Ph29XsnGPG5sbNCQ7h3oDDpWNLViXuhhj2OKkoaeIv7gVC69qZM5O12GZcwFchid5TF0AHW3KMvIjD3oU0jTW2fF2us6ThOT12w7g4bRXyoJHe+ulIV0Eve1quWbAHCJqlfYg9fIG4W/QdV9NhOA4L4iLUPB2YYZgyzkDTr7Sd8/ckUvJomRwiMyRCSYg338txh9OFljuWFwDWQonpnxzCV6Ka0dO8VIzhq+rLvFjbC8N01fvZsrzQNhNPiNeKdeINwq2h5EJx7p8e/7khSBsTJiG1Xtvnw35tvDvh334fIxe3tkUFq2F3cxdEs+7HBsa2hOQRYjsfSa0Z+WGvGcRlS33LksWUxad5OuU1Xe6HCntoDzUt4FdnNibY3JAmD8nd2Sil+HgLxjoYtjI0NYnodysa2Gv6bd4WE8u3TgjJpNBh4Bc58ve8CWzzdT2vAJ4kNM2mZz5e6UhpJsN9gT9WbR11Cy8RNbtmLunE61VpZMsPDvdXIZD7HZOMuJY2DbG9AQT8mjbd2bmrTYdO/H8P0rfJg3cMSwW/a3JVhqAW+IpPbwsXH1G3CRdPG2QCv+GDZIJLrKng2cUTduH9fZ7SghkL/vvfJg40o/UIQU3KLMcUevbgeO+WsWy1Q7Z4SW+/1R7beh0GkHRYQh58hGbm2/tlHgNBrmDg1cZ62ZU+yrnOJNLJlWBpZPPyOHyRQpfe4j3AsRYLZ0rWgyOxGhoqlHv8d/7/KxzaFXwK3YCmhFtW/vzH2ZsWJVQRS5/94UY+RD7zWCRalpH0yU+6LDXXv8rGpwUqH/g2dxpeWfWdPkHIb7pQiRID1sCLPIxnIFf3HN2z0qB0303XOdv6LoVu7TUJfh31rMtcbtt7Is2rKFolP5SXadHYArtpTGQyry7qbdmcjdGyggThNSHCc6pR516GFFIJm0iq4btwCeTVrFUMyZzgA1AZiIA1gWa8IShve+Q87aSPT3qUfJVSO0laJ7PL0LSp1DFyWxoJP5Dwwp4TRUyUSDFNdS+/uUcGbZnjoO3ca9A1FQ1vsMxTCQoEmZnpe/xaBcghY2XDYdEbvhj3jMz2/qsbaxbihETuAMcI6wVsCNjH2wmQaN83h4DI/DMUY8Olx8XXt2MaGewvS3sIg3HNc/4FzHKHUx1JNmHj3JHITWS8iao5p7P+PeHJBr0Jip65m+p1829UXiwrfVKHNQ62HADauPTy1gpKoR/uHABy6MMIHi1lHsrb7ceocSQXNdCTGSwiwEU8tgBY54y6uhYkV4DHe7r5vLVHhhQwmT27+3W9eoPUlfMQEmR9npTSA5g9fL6noUmX5YZRG9o3IzeKqVOtvII+iv6PSrCTw12U8slAHQrW1P7vJxEbTfP95KC3azyvHuNh0WDE0zHzU3XkA32JDdSeQpwTberqY4ZTZB4bI1DT03jgeVmLjpB2Ak44fTdz91DvbS5Wsxq3Io99Mla/Glg7Y0ymysN0WsLRx2cwHtzuLchOtHjP8EqTuqSp01xP6tW5rRvv11KmV0u0bdVJoN7hizkC88Bs4eh+YwaiIWz4ZRBlfI1FYSR/z9aJJg95N5ZPAC0/dywN5qqO517GbxJsS3xKrcA/1926M5Gm1Rd9/2lLVRCz+clJOMwZx4wwcVlyGRKGldQYD8dg3he9XPwaDajGl5DqWJ3zLHrggAAAApB7Ma4IhhL0d3RTsu0D57C9ptxBXLZd/W+rimLPSvRZwbeS0aMlL2wYX+SniBTN1EP136TW7U59hcwUkXa/bAHLGAAi2/cre7c5WOg7BsqHlxoDkt0V/XfukCqZ4YoIofFq7ybRzDqWom5xQqQhelcerUW0I9jE+X20fdcMpcEI/aCUMXn/2TYulAAAAAwb3Uv6YblavYzv4iut4HP93vPpcMMc7s5wbBI7sDPAAAAGPkPbU6a1k9PDAG582ksuuxn3oK5R6iHiO8mKP8/O44xUJmC69LbAAAAAAAAAAAAwOZy13w1HVQV/amPLxiBzeku7hLsqmaky9nmCOOmvV1d78GSxUe3OTh49j04o7fRdF1ORkJToSVzISFSKY1lstAIjax31kCtPUeTWKWFdDva1qzhRM+NrOO5PLRaFW8vO0ucaj7Y/RGFy3NCtsw9i+f1eMDM6m98g6qCqH9OxeauSJRyDPNSPe8mpzRbZZL8UTG4+iNXuKtulC+RCuxG1pLW9f65TKmVu/v+/7+MBF4XheF0OABAEAP/QOn6fp+mz1KfbLaJayl45JaTWZp8RZAMjYUN1rEctqD/plxhW/j4OIBDA+vhctzQrbLlk0VemDbIZt6cAVqiPVhAzUVd3U4nXWPeaQZbufySuHioXVO+sgVp6jWUsIAMhMBbklhV2zKL7MKQZi4j4BtR1+Qd/iK+C2BNNadiiYwNFS68VidAd0tQtlnYh2CQCAPF6qSKMuzoGfxL6laBE3E7Y5DUhSg8swMuqY5lmWZY0waVA+0vlNs081KnQiWLoqv5TydTZD5PkUy05vDrudBCa78L1RFcDNZyhICxEK4Alty4+NjRBuMxobd/AMBtSAXkk5mW2noEPyxSd+AWF+rnL15q6j8v+l6SYhNTLkeSKR0KDOLxzPavidiHlR80tnkqRgk5Bv7lIJyZcbEd1QWeXOgNv6fBEHz68WNnY/xI6vg0fjywCnvkG4U7fzlNupS3tQWQqUrK+qDQzhaP8gufcPbPILmhWD6pU8RQTs4rwTlV0rVKwnrC64TFfDOcF+gOb7Otc2xKILnm7CV/f4Mduh9PojqKIJYZNHCiPgnLhGdNiNvJKaufFLREFjzhMt2dfMvELez7Y59igBNXxEvwMZy4aDneQR6r8dLS65vA/Hu3AQ/5pv24ep7gc6YCTtb8y/1R3px/nDYS3gJoYfdf6pU8Z28fqQC+z7D4eM5ec2o93Js2gVoJPfwXSn0RSfLj5GCZa3j07lxaAaCz2FHskzqhuKXYoBNUeqf65I017p9j7ybrJYHzKz5pLVkP/j1Mhp6iPAPJqsGWNQtOSbVBJADYjuBd5uY6yLIMAh0wHjPzz+zF9Aq2HIFHvLqxjJrt0fupdbSAHUPowam3fajjP9+UVpJA6OlkYj573yjuiUueJ/1BoRAAAAAAAAAAAAAAAAAFTU4j5+5/+NccZPu7vAgoQGfSaNGnQS2r8GpttiDGmiXlJtFf2SGxsKSTSP7tLYWFLpdWnsAAAAAAAAAAAAc1P7R8k+RIEJbDaA8B5XnN3wqvezgsmsoFuRdEWhT4TsjLplosQRJ6vK1olKUEUc6zXMvJuRgXhuP9OWzOAz3iVgx63gLl4ENPpE2tcgLSs4ukh3ILFHtyVpkBoG98T0pHBaECWUs9+YkNyssRmDY41jcnwg8XC9EhCU9jgIUQIZ3qsXvjVFMXJURODgprmzrKcfAtJBS90WK73UpkWkhesDCdGKi+qsYVM8cILMPcSB7lzp78IkwjW9i9VyBW98kdOEBwuypOAWviV4rdA8Ti3xwbGmREz+hVoF7OYgClYrnAs3u+iCHXk1fzPNICbMlOOM/5Tail89ewOI92JpaET0r/UBuQFmRoWveHyNFPo/YVg4hKQFFzdPBnEjOBM8+Bgfz8aqDE268v5XPJQNFNZQachSP4HRBWKKFnHhL/Sf01DzkAmo0pl1b7otICVnTbIOvRzpjvTbslnw9carndLAfbciG9z14nqHJWCO9ZUljLXkFtr9oinE1P0dnvWD03Zpa1fSnt7wZh61ZPpWqoNdPF0cK9fQvEflvl1Ms9/vebJwIq5bhyLkdrQ+cQDbXSgBOtOk5kbsQYNs8BQAr5X+MkvLvpS1L2X9anggI3KIMG/v8TWGarippw+4CpCUWH0RCRcH2GDm2Si9Zusc7yRzZmjGtmL0ipSzkwgkTrxwj4GHaksLLdEHik7uH3TW1gySjwnQ/QUAvqIa2AAgd2FOh6wmxTWnMEIz4wV1kMRmHhKvztcvUh5A/pMVWHvIshmT9qi2ev9DPB3PegAqvKkt28WYtUcGmI81VA7y3j7BYavzZRYPo8LzAU/09vYLmZPG3ABDIEM1l/PwJ5mAWLtOflWI4TAYNijNu5Rr3psCiks0Cv3Cd2nxwPFuPjjniHf/6ZjRKuntEn6XZ0zs8XuCFXz9cBRvbi0h3QFkI0FulIn7lJTrzCf5AiiHQyGHfQyVYo53RDF0l+tAiIqu5yR+F1K+LxabrVEcbSxA1pmQ5Y7iOlsVxVxS2dI/ggWoXXqMpt8Od/P1VzKu4fltFWA5u3GI+UsJUDTY9dwuv18RxqayAiZ334hTM0YzbpV1tfjAfy+RS14hFc4nuBZkwzAdTqoLiy/z6776+ldbZy6rKEmCyQdhymwrvkAsjG9Oj171qIPgdX5gjaUmXhaejeHYvb46s725pknk2z7rD0j2uzyxt7NtQxoRrzPPCt7ctKTHcp2ZzWf6DxTR2Hk1YYMK3Clg+u4E2ORfE3PemDntmmJiXdBbLTvalukAFlWbixqeok2XYXKkIylzmFD9e1nIrhqzdoGEPpFEtR2GfhiR32zoms5uz9V7r1pAUazs0VjJwK3xZE+JShMyaSf/FKWRwuCIPwR/sgDw8eDFn7vi8HSPMpFcKpCP71SMyK5jxHcqjs3wFWVWWNwRn8FcgSzddHuRkCXPxTjbeP2EhzdCeG8xv6XnylV7HRs1ajNx5niHylGpsd5ulGl8Y3oFLmHvY/dblEVjo9RMLO/pITTU69Zk3pQx/olse/pxndBf/NeSvF/Ptu61S1OyADGiNPkSDMpuMglrRFyEyaMPMQ67X3sKVcAANTKY7j129e7S6wSJmphrFNo9u8/5wBGGT3EMuztHlZslz1eFzTxqVm/O9gRYk9KZWs0xbttic1q4MlEY0waBY5T1eDvxF+OoGCXETTlwn1E7gdd17cinOzDHECwqEC9zX9F4XTu1dmhKE22P6csSSsnet0ZU6PqtJvxg5OGYp7bxZq3pIMm+kcsxeD7FTHvchygW+g1tORZbhyThaR9whg87NBH4bZUqPeVSz4ur1jFSsSKeu4V0wltXvjUqsEfnZRdF6v+J+Dhnk3cpOlyDVgfwdvqhWsiAONQpgkV6+347AzBmmP7J8kZF3fq0Nnmza9BxKS0RiSy7t1Wzqd5SuRg2Z0AeGz+4rj3d2GpVLS9TwEHKEib0MEkL710+MXgNaBY2SgcFg/hxFBLyAsKf/pY2urb8KamYIUBVLqjUjgqPyfla4D1bmrfY4ODSx8DjYoAMQRTl9EsoTOQ9rH3JA+/dOUXzMtwqOsTClCVle/87A3u1gsHhVrju3hv0B9PBzbjceU+JEUzdkZqKgh3E31zDPQ3zDS+X5p6vcxIaIn263iur0yikmAUeahDR2biUd3ZWeDfzaFHu+jngXEPcBZ2pa9whZ5rBnDrJPCUDgV2aVwHaJNSxJFot4ASpAvT/jQ/736SPuuz1YiNmwF1PtsKy/8mm8eraPCumpeb3MHo7aO+7t65D6r3Zq8AwyIB3F4AtQ4ANNDwsiZ6AEImCmmCHYGyvo+BwirkwsPwu/3uQosU+p+zzSsCKmYlC0aOHFRQC6mV6h3lPOkv9a7SXALg2pvKDnnbkak7NJFYhqN6H5EBC0UEsxzlo4IXfLxPp/Xi1pN+lISfz1h+kPjAVmVSj+Tm5XAumLORzvl4G9nrgzbkSPRBLlwuwFbRA4Lu1Swto/MQzy9ZZqpaKVfA58RsyhV/dy5M+oTh4dWFPp+caGftFQO6ahNKfi4iFxY1TQhOCw2LEqPyAiS9KtYSEh6nrOkmAkNNWJrkdYVUw3BPE/7mGkFQkxRaiECO1u0FGCOywbfqusI8VT88Ev4doUW8XJjo7Fr2rrcys4QXcK88mD3GiQ5bcUwxJS3JlJAeoy/PSRvQrE5bGyY96DdW1teftvKDFYb7j6LYkocsXMm/5Tx0UxqaJwG7FzGIrokTH0NipPFoIpWL6Kl9c0zZBajVvYVnGHGUaxt7fcBdO68vwKXSqH+XwAzwT+5f9v7J7Wj3LzDgdIOzmeTmENIkhic0SBlVEFQyy63oPmVRkVOpgGnRg8kvnLpx6Bg6YyPHaQRmiU06vbNaZqtkTA8U4/5VAC9cVSxYZFp5LTSQum8PfOclumX9vxGwAxpe6NnX8owfgmXQGhUuDXeSokCn/0rXtyHV0zhJv90uBQ9YaAEzCPawkYM/7wweS3F5vqcR5OXDJcuYj7860pFirijck628On2Vdppkd1Pw9Nk4e0dr+4ZCM5owm243QYC7jKTWX62CgWnkpoRNWcmf3gPlAWbjB3jZ7yJUulf4pXZd8ECCAw3qKRBmoIVC97SNtFGe0ClBv//CT4ro7xTACLd7IBcG5KJE0oJtzkh8+VJzEAdUyGionom/XMERptL4hlo/WhYeBF7eUTVxWu9qFM8FegVfogdgwcukNbhetyGmqxqhDoWURM6crqJO/rABJjpFz0XvC6WIrMUV4FFZo2VGGq6IO4CWJz71w/pPIbmHrQZ02t5UgokkRutjolKGiZ2PGfU4zLZKp49wLXGeeSDrcFpRjfpSSVMdKRAkUe98303XswBx1/mFXg1BRzXTvM+0+sf91RG7tstV1vHX6aA+NidUinvFa4FppdoQv7crlrAvtRw5a+I7soN6DlKCW3ha2V1yYeGsXjJnv+sigU7yJFbvxi/gzht74MOh9nggnhLUul7lK+HjH/kRGXvEbo6WBX/qGQQdzzxLXHImYTIuR006SIDsvHPxbtAGTJUoo7xa0hLUu33Z7LlNLESLmv7bPxQxClZ7jctkJxL9avtsJnUBBJtTUAmCwgY0pzZQp1XGo4bfljdeK6WD5qUrLBbWPGSauMJzUK8797vW98RIiojN5/5Ge2yAI944qbdz4BzJgcyh9bQgHZFw3ECn5pyqWbS11EdZAPduLa3RAlS/oEI0WqZEeQH3PzvTXsyaTucSkAAyR/QKhvEsFWOmI2mg4kxfVxwuGyg238/B5gK0SUJTowxpWydJHw47Fvk3NMbvtigac9Xl3n+vV1hzOwMJZ9PjUTPX5ImQ9GAV84hl6rZU0NkVlRYQWsM+GM37eGuUs+Vc1z8TH4MWG8DhglAjcpRHTjWVOsw/qCJFFI74bp+t6gRKX+rMs8wygHoOyFVbGLuYpNUxXezHLaZXby/1BjHj1vOCMLoR2Z4tgDATb7Z/0XZL3dEGbeRiZSsqkyrXVETQAAnGxYeahnjxEKd1N2ZY+kWZrm8VLtkgkSA8aUX3bbGtOAOoRQBps1bRaqdnRB4/nlXxxvTVo3YoP5UahX5NVrmXX/UaGTbUJXcAvIeuzrslrVP81yKsuL/gUl4vmzhz5RD69PreP3ajRr4Jfom7gZeNSB/LX3X2U7xneWk/ZhmHFO1gWfA3VaAlFcV5xLPHpp2jBUTwugqHgZshNBbzmUu25ZZ4a/NMxrgo3zQGectcD+HFj4SrfpkEP/acPbEfGnvQ6evF/ow3+PuYHkPdNqX1bKLFPRDute73fpSsmhulnuyAPl7Y95f8BDHdcmQfYzMUkQWienCeHyoQGDkV0DYF9TRbh7N/v/T9H88+sFtr2SBxs6cHmE8kbvj7UT1YFzdQ+U7d6OKB5cR5OhOJyZYm/oIa5hX2impKuHMMQUJ146E3edxG1moT8DkHC2U0qog2u0tJCBICpmnJykYK0ZuvNPjGoeifwU7GYiNSIROnOf8HiTQf8ti9qQLAnWqr6+kdKVAV2uIMVHixE5AwjejDOOt4XneapUXT7uZa8gVFQQU6QU60W5Me6VXBuA87aXvYwE12Fn9emNaqR2u8nQivX/dH0XyqJ74vJnQPBmp3UAaY/RCeNEu3kqMt5zKXbcss8M5xXuz+QH7nxXy1gIw120Z79Arirn630xTku71+OJg9wdhfgDhxY1oznuLqtqyzJ/RSkbMiDNMOoZ34N2uc8OX0WKkzevWo4Zvc92oocH/EzQHxsTlPgxAG6oJBhCAsW8qqegBJeXcliHCkKgtWwTK5tCff4Q0OSc8K4gZVhxtgCo5hyfyPaDB+s7q5HzJNSCFQdiowriSnK+yvKZBY/EpSdAR8yZSaJYzu6rejLK3yPmij3wjnCg3hGt8FVwR+lCLTYDjrJhnNhS+TmFWH17YeBPgwf7xy8iu9eAyUAAInPRL2PO4ZTPyG2hD6N6GYWW0Ka+DPuUs/0f8c65gPDBiCc94AxLDoTDW4SmRUDYNx7amIXu0qrJReup+UXcRy2EoMj1066X4zDvCqny/EONDWP5Ufb+g4r6vfL2TDjKW6rHjeBtSGtxoXDtpjdNPZ+cNmXhKzp6/7lddWupEL+nyQ1GZJpJr8DsRPnfFGJvP6yWuYF+4DL5Mgp+Pyah0iEJgDqvxPqPf5RFl2+IdVVBvLVCbuzoM6Jlgda/4onXdijSbMmIyihxhngWAYPIy2AeR3KoZFIGot+UpRpfiOUBTDKH4ijDdithX6xeU0LDjM+daip2RBKzYJ0/7uA2JlbonvCZzIJZpRLsbDDzzKLVHX0y0Elf/Ts3spD9ZDE6uGRBL6TD37CX1f0bnbUWNxs0FE5Q1Zk7QN4yUhRioPHZox0uenq+cwXGS+ZTnQFGhhjWCMICbA/sNd2BILnjd+pj9ffgoVsckGeQwwnqI6fb5VHPr6kKIOANO8CRXWG2JmuPQmQU089xTHm6R2+KTosxUpTrh5Uj+/ks+e86nAWxA1Hf6ZpDfGGihS4IU6k2MF2t/DpYxBLpZxoORO5VmSj9rTvaluIKsUQlBAuE7vbZDcbMPVTUPWs5Lhgd2eZ478BYzTruzltXoWHnX/9fIwq7H4bTkiXnCv9DEv/79Zh9uDs27yqe+9L/Dog8Y3wOtkHXmWsiOfn+7ya48k2lBgp0hyFHZeSRs9m+tjrtoDj5HPEXJycfumvVGn6deKOtWifhUGExB3wZ0W3H+XCw/Jq6qgD6I/2+hZO4L8Ak4+KZm4VCPBMKupjeQdbUD+IjEb7z5+ko2R30dcjh+d3TfeY11iGkBTFVzhw0elhLvMabnXgusNeOBgkP12JoQG6UUYLwVeHPrH2zK/ofQ7QqjgERUKdPkDABWOrqj/gXsDJ1xPumHrdxiiER4xjp9wmFlajMH6hQwStvua3Rkr39SRCPjUkmpBrUJUsyGftZ9d9S6JsyUi0S7QUQAXRZE2O8Lch8cVvJhz60waP5Ok+8kXCHzRx1H/sm7EoZlKoHmNnsQTrdkWwE92Pg+/bhcQIUqDunB6p0cRZFB1jVrfYka8JjjS6p5wrU8GignpvCophRwbuxdOGcbPJ9/kNGcEKILdn34nj5QpQL5YzFgdM4a+2Rv5x9DWiB7dWWdRgRR5jvWjVo4mL0ha4ioZMCL7f3zBlf3K1nvgj1lH0ljadI2eJ9IE4lKmUHlPZrmRePphL1JLF2/YtGWqa8RD/1xRFdo6sDhL1aaixl0j4bLlHKWOtWXSCIfub39xYB7cM76OFfqrfoGEmoVHV/O41j4V0f4Zbtp9I+7NFF8mojcNlmRR6wEgmIRzbnt7YUdUKly2ZmWPyBA4eUmyFXJsZqy5p3kwHJyobbDpNrNFixNS73Cv5PEhxMwW1DwpS8xm8zbyxNyA4slbAiqg2l6vPxRj3fqP/BxvW2G175jlJjjl1cFPp7RmDEFCtuNrmo1Y++JAe7fQqzTx4C6qnob04yVdtek2xU9f+LtwW1l0CTvL2pKhCREPMcbpHcCDOsmOz80KUHbkRIq6PVvfqYDmmzsX+bhDZldvt52h6oQ1YvQtdfHLJZRylfPVVK04oiCMNbwbR5UjE6JZkzmAWHT3899mvh6wa84rzWSnUsmFgGeCdnsF/hKis/IOKP4CYjAGmW1YIghjZqxzPyZm3OQV2jd7izARDXJrIY/AYVLqXBs29xQM3g4yaLIXejuM8FBdbjUDtnDTlZ8TzHFvkz/tH6+axF6O0Zip6qkXQkpXYrdCbpj5XRWG9v00VkIMmXq0z6JlsEVjND559LUpjOG0OEtu8Q7fRT7Fn22KZh43cnfHzSAS4oaA2n5GHTyYjKyn3cef4Cnx0lXcIWUNR7E0VCJJqEbEqBDlFPC2AvWJOFQmsJRtR9wOr5aMcbI5/1ha/5LI5uxGBJc/7sETlRIxy1eksBVza7t62e05TyJp10UuFe3kKiPUAsETYVEe7kHA0VpJI5oW+RjnibrIAEwTaweS44wKh3m8UKGblOdBgtcuvQQyy8QzduXj8NXjPTv3Wjqx2wE47HF7wa/mfs/33hHbEsKwaTUS0uB24EHOTlcT+KyvhGdgqN+SGjnl/xOQ/hAqjFAH6VIWO5i4YxV5My+/8+Yp4lAx/u87I4dqYTYL7s7zu8wqxzdVe9EoVtRtlBYXj1CijcMTtagPZAwqPCPMApuvdbAQt+FgK8HHMcnpk67LRtJ21Mc8XnMPxprBa5EmRTjUlnbyKtIZj+5MX2eCyv1Obh/pVsd3JqsH3tvtxOHXGZ5X/weAi2Ihhmorxy+ra42uH8nrVBVhkUYtmWNEqx6Y0QoUphjAeCmW1kHFT2dIRKfzGzGRNvpBIJ6nK/RSOX1+q50OLgybxldazyDzO4BvSHZHSELEVU4/XqH2NQEVkhwL840g1bpd4tTgF3V8ixoA+rdQP9pA/ooMuiRJe6UyciPHOh48ZMNXIpy102eyZ31l9Bbi6PYE8bQ+UZmaQcrJEqETM4/rbiVt3M0z5oU5HtbuZbKU18EbkTDCuSjRqcv+HC0qJkXsSWKqYgUpqT9m8uOFhrakGfTYRZdVPSxVVW8s/3jqv1wOEUl6HUb2NCCP4YGKnDclXZ3JCBNiXddHgBZSKgFRcrmCXaprYWqkUK9hUQs3JgaAzGcRo3dQXNBjLvF5LQAmahFaNNEJ0yZOzSVaMzsbxz1Am7McNl1KIxthdoCywZJ/d4NEaXqcC/0kN/uylss1i0e1p018JewVB/Lpwtb+e7+Zstwa+iZnxpAjivknWX6z/e/quscY2eOPD0wbUk5A9p+iANge58ay3JncqY4W+5w2CeeqmcPjIcwRdrjthrtDaOgIjoYimdA/C3FI6RzQK8dVDq4itvXyslP+E8SNxFPLG36u3W3Efy1Kat0qzXsJVwrUcRyWOXLCw1bcQiIMyQYX3HsjpZRoCQDI/1L1NqFa8Pqhkt1vDLupQfsMQKAIvfEAbqYdVTNrXly8m3/FCzgbeiFeYVK/nimSkVBUqwpoGvR6FD5W/pB4fSyN4F4LMm1T/M4hxtHdHKtG7abG6v976YztmLhv+5AopGw1TO9WQ13LLyizMv63wX9X5WXU8T3Qq5eFMANtJmFyOtZeVqH/UWdX9r254+iqwE900prNkatNPJV5oHX9HRLrfPfN3J9yw1i0XBP91uGk3ze6qk68u8JAwPeYZZfa3Aj6xZGx6faHNiKOFbsPTM/IQ7PxVmQFeK3V/UlW0c3a+r+2hMQIwNJQ/KU6gyGYYvxkXHyDVm4ltvUNdM+CrcDIH79l4upSBZUte0rx31vuayQx65YTIBMuA5Z7etYmhKF3AMIYmpkEfQIZK1k7/Iu3hOPWhIfM+Uc6hNdoVsr//FEvnHes7L45N2BMe1uoBlr2cWZwcGDycCQ6t5ILG5jCEzhUx2DrgG14TsnTffaMM2Me9/YaFoU/xNYYV9jNQVnZoDV8U0cOd2gBGovJ2GOll8t3JNDpbYwzW8IulGMT76DHSrE/Nfo2Hmb/EgelZAkKxAWkz6w67zYjq2+pxTDuinn0+EcOTmAi7dP+QwKlyFXOwxjJK++7WsUx4nGCAorD4r2Ci9x+c5yGUOI6l79okOf//BygVkaf09R21Gll+B3Mfr1CUC4VVbKFolrWqI3DWpvNeCleOzrQS4tCNX8xdOXKHdqTMl5anaEK9gmFpOW9L+1B0DQB4llKx1OuSpURDsNBwJ60VLbLW+eiFotXu4f3sUyC3/NVNhkBDHwYibOUN6bpZDjdPdNU/feSN64s1MaHhFwtXs9TgHGbXZUpgj/brP5XVVzL1t/xteZxOUo0lfaV/Ip75OIygy1oMuTMiUnB1jH5vl/Yv181iLyzg39pCVxEgC76Hu+uTqfN/HdwksEoG8KNuT1CAc7QDG/7iMZXG/vcxYNz8CqdhXPBTsY/7D025Fyc0WXSxeJZzeBLlq5rifEWud+DJsGsUP4itH68Au+ykl1I3xbooN7jyo7HA2cYa+dcAr9ydku+pEZEBjTJR7Wn0de225Q4i9PKjFAsZ6e16vZ1OEcmwdqqnHcmrsYPBIk8b8uPsVaN6dHuVt1A8s1W1J+fNsWV8uAS4hwe9uZEwrbY2x7BK3efdX5FedDZAec0eD5PT2Kdjsx9Yi90FthtiS75SylkkynY9toJGtRo8JV5InKl9CZU30TmGSrof6B2AqR2qpGYQcoJXt11e9ZEWsZ4x6HXxSK1N8axjjm8hTuvrBfunaiDUEALwAY4E4SgjntxeGWYesjIxktgw9vIaIE8Rc9kwfLi3sK7Cr7YyYMHQT9tfvnLdEqvRfu0BZGBsCMQlz2HcRayTeGyDH9OoMxkNBmvsJ6hlaqm5LD/f2kINoHeTEFV9UrtvU3IYnfKN40MLyBDaAwIMvkQOkuBUSO3Lm+dceoW660NEowt1OI8Xr2EPu1wQJv4MUzryCGj0NheSZB+UoTXMBvx6gNmVLC3pdvfecQJXta2ijDo2gihNvNNWvD4iRoDOhsZ6dtrLJXyYpRCEduV/nU6DZKHpfErc0f2PpC2Z4306QJ8nssF2kC29fvQ6cRAxYng5KcAVmCT2hcvRWSSQMjqsim7yRk3NdpcxfvZGmExdbhnSmbyJKuqCrNttFcIuwtwXhWrSt0Uvj70l5X/Aas4bmiowAeSRh+Q4ZDEfmWmr5SU+w1Yp9IQ/7Hy7PfS7R1hWVg+mYpQ3FLbyqOVXmk6bKA4rhX0h1erM5DN6Sx82OkJ4xvp5/oBkByc/ONjlhkBAX4JXAgiEIx1Sfs7Mp1bli1BklppvOPlHewFxMFqeFBHx0En5UVHmzKN3HmL1dwdQmCis7Q4+hpkYAqbFLN7YCHxTQxQI2CdG1uWt4hXiP06YhESSqP/rhZOG8SFei/3V70xe8mcgkjVIsm/mH3YRqHugRi/vrKtTos208U47xyuinyNSdFozIi56dMAX02DIYfBXw/PMPJZ/FBvSo8sM2dyVBirJVwu7brbMgxrDq6Hy3LOLAe4XfYyqrOzA24zypnNonxzyqCC4IPgIWPfGlq1yBuAS4leGBF9oBjxRRQWaOGJc1SWZ4D0oPBR4DQYldyMQKyyrjia5kwz3/fbwiL+hybUAutHvokhGsHkskJ08cJKV2eDoRpiWZ/iwIMkZn5Kx0HmkpNOsvdOBVJxnK8KrLxU2Cyy2/aoJzw4GA0O7hU1G53Ppujk3lgMreGTdXKJyjWxTYr1SJCqDfRbsbgFSM/g9akiFnLNjGW8vwuIGDdTt1w74TzGo2tseWd0bgSQru4FWQBVxxQHrBhhKol6nvfhc6zgtyYjf473yMGVDmO9EAf7th/1tuqgBAi0rYn3iHf/xRbDD/oX9Y5I97htwAsmFUVOGt8QWmqp5983vKFEWZRHCBrqPGQgk9vaxluZg9fnzhaxsgw7OOufS6+m2OGpm4VujiYUy8WSNw44NMVNWdGoHa7wrKTIBaeYepHCnfu7/TzcLbDjIxrJT9VI8Fdy5kCWMApjVlX+WVkTwAHlnV0bI7VmwKpsVpresqzx5GPUqAYJ6mm3Wv23LrcJp4jZphNunGpJo5nVLrKqv0pvj6lNTPuna5qkEpsGd6B+MiTNOAc1WW0IEa0FqII7RrNXiVBa8OSwBriVv4e2AJ2njHDoNGfgcLYu1NsN0TL0MKWvglvTijYxtYzP5JBuAAbgjAxzYv/EUTBkataFLSIo7DdaP1npYtXSV5b/S++ODfqNksTTGMPIBlzYYAP5MXOHctG5NQdQi+W+YBjOYxs4q5NaBSHrD/fvOcrTV/lgsUEeWcOqIEH0rwhCBiYcnOkljBk7paAdcw/b48BMAeqtoe2Ka8f+lYhH7cF3pQ6jDfgO9NLHgdjTnYqLRkT929AIz59g6KBD4eSPjK1kjBZ9cnIh6BDsK3rcVMDgS8khZBIH7XN/F6WKvK6++efbTe8PWkJM+gUFZkDbMVYb756rqLvFfnI5NV1X9UYmDcK9U3hQSu7yzPmgBmr7nE95LbGl21BeEHrd+tVntxtpWrsH8v4e+y0IYZZmyvQfjlz8yOz068tAX2eMDJXW7PVgBT/bo14GmZSRhE4xnkHmfHiHnlRWic2C6A4SDDFrc73+ZYoIoGV8Hoy5KMIeyWMcgW6JZkMQSsCG24E+Qk0xvMvXdTKoCvj/CXjSOd5cU1RP25L3y/C4V3hBlKIMoC+d1sK6hWn7jCVLwaVJwZ9DnZUUsEY0MaMQB9pSAe99F8r0sOsQCEAdl/szI4AWQSO1WwZLO/Q3Kc5Xe9PmqEhIpO5RRwt+eHqrd1eUCINc7QWSSEWxBaSyYI2TfM0iS83KFtdAy2V9nGpAYe3gwVVnIcZA370XTgkaFsJASVUKJeNAnP7j6J8Ep45YbfKzdBZZ6YN6SRzjJOaxdGZgmTzJqq3aiHxK+Li0/ftToXa5aIdnrpPDk4n1pCAxNdyN08NDqq96fAj5/zhpRpzp7dfIKRGqmd2VuiGCBtotUW44ywJj8tw70mC0kvXRmBHtxU+NgvbduALbLa1TEbayG4QyX9HqkHZFIYe1csN5kAIzKMJQbLCd7oqw1GLfq8/lXJbdSUEMx4OTwbcVyZ/zffCyldHOiWr21YjrOtYT6mvOfLyq57lfIa1gA9bZiX7IL8d2YuUqLGOCnPQbGb37WU4VNvBKOhHKvLmKKmfYGvUOi1oO/7avRmiOQ0H8PGqE62pX2K52RnnccPmQqW3SvcoWNngupMN1VCOUKAk2eul38eD6e93CClMm7yJScSN6oN2tTb1A6fFwOKCOrD6aHbptz+2meofvxUqM7robqxU9dsZRciIKOKndyMwMdwV0bYjXGtUNRkEKqOLT1MNdXZXrsXgwzE6lJe27rIHDnxAI9HEOX7BPiREa2uQmMh1gpHjwMBaXHxBOTBPNly2ibyBEgtbYSqx+NCr+2pghZwVvY9VMTv38yj6pZpNLEkDg6HxhsLrwVP2KV4n+/1CjmNyDCqERf9Z2T3YPh+ibHXqbaEEQdEOGAJOi270Z+ietSQMHFp74LCkWIeO9Qr/G5Wwl2CzmpnyuBbBp0xudHNXLhxDxphZJJ44P3/WQjwJGegkLdDZJlY4BGwVWvR8FgHw4ITxfxYXo8XfyG18yjq+9thNWcuovjGdOogI3BkT+6cxjNj0Oy/G73RMowmvn5/hbQZvJEbML3lKWJ693cKKDGnb7gAE3tosI17rBVrq7NA35LW/Ky6O2d8QMxmvh6UB2shm61uEKdDA3c5nEsrcKdThVoETXvZjvW7obw4LpcM5jPtmpvUKGx0e2QOIQkMYabyoakoeiUfzi+aNynXDK1fQbCqmAwAvtWs8CEq/nwGp3xgZyashOnDV9XVQt+OJ0W8fdC/ddt7DbTcGGhHQJi6QnbPSkbQngWaVlbriBZ6ZaxElKCgVfnMztT63yt+moVx4OV/+YMfEACgHPNV+sY9f16MxXTtuHUCEfb3qdGJ9kCxoDhdgfnCRVQ7AwRreOChCYd7IApnH9fbcLJvbhRNe7o2r58APnOcYk5SVfnYWF6jadIySLnJrZ7lKMvYJfD0Lig8RmYVG5dPHPNRu1CHkMe15SECvHMFWaRhgO5laerDHMntRI+dx7+T+CwtpqYXUdtBY8H3L4Gnm+pGYFlOT7NafI6QpznCA93ThCWoISz8WdVzsthQQ7poKsJEMDeizc1xyoufCraiwoMm5a6b10isP5snTbNPGv8Twj66Jo27qH2k0OekOLaK/Dd03/IaYS0P9Xr3gN+NsqiCy5AY+CC5Pp2N0NFWZ8lGwIdoWIni1y3FQ/N7XNEuydBVH491NV5O8FPr28jhMnh4cGekzoFO/50zYbyvXCNGWMTX2Fs1sy+Yz3leaURwjFDvbPZz/Kzw7LUa3EApd1B9OAqWmTlYpdulFNnaWA/R5Osh0S7lG1pXxXGeDboz+C7l5YejPGexkUmnrS6FKTLAYZf6KdtHb/ANWiYsAStB+rSCc6UIrmqi0Y0PXpxxj/pf74m5HWJJkMIcPbkCgRqfzg7Ke7kXpummd2SnTcFnxIPLalp+Z/NfsxvteYDk6zVrbD6a3rxnG9Mj6+VCrwK4NIYdqPnRpIef30mTOJY3or2h2oOJiKDhvRn8ltBVmFHfLV8A/lBiHUFxAYdu8Y8gGkRQ2uMkbVFwVPWOt2eu/pCoHSoYUZXt6ZVt2KACKLYTRrt5YqqdtI39uOnUhhhl/mDZuIJl0HXi+t+05Krk1JC9qb2LlEMddyg5q1UiXV/gZEnUWwSmlUm9Xmm3yD/XlvFytZp80teJkrF/o9zsaf643U8Xd8CF6mJr40qawi7V9EmkEx5y+3m0yY/pSrq0Z0iQbWapSDkeyc9KXWC0jvBrKY0u1SFPJwVTyBnKQZw/Bm3BdteCR1rpAUluUDzJ+bh5/yzdiVZGOfR86Nj58hGguscRCYf06gkQg0VHFsdmTpyI+p3tDZWEsXqCqkAMeyAGj6naDTkBRoDVtB8QZdVSYUkxLOZPN3vlOlx8MaiHvKSnK0YRH5JA00eLxMRxmpbzzcW5QUOcAxQ3jsxy6AOAYrkgs5FJFs6WIjaxG++uM+GeUoGkVXTVtec8BDT876XLQ5n+IRn/UL4UNDqW50clipTDIdU9f/yByRePUXQDvBVCB/ljzsA4wdtEfUyqsYDVxGT7N/dfOe/XJBJfVR/ls0zuuKSnhGOcJ3dFXzLPib/FQ5UpBipgPJdtQFhiNdmastqc/tVcVYevaxyPuL4kU8Wonc4O6hYhmuDs+1o1dDNQ7rFZ+/JlskOUWUuho1pIisYe/wXrFkbTHnJy97sfLQ9TgF2s9nlaJrzZvfFfFi5GpPyd/P7nbfX6jFoBksrTQOaMIODO+yDphMvcxsRpkuIedWWJxJ2HNNpVDKbgZPj9LD/VsMumKcUsU51JtrqPp6DUwtOxJK3oRbKYcWnvgpfPsK+6rOwJe7RcjRr7FnbqTOyvX+sBKpo+Bo7+7LaX1sShwhWqmiTuXEhxvzHsVariVflk40ZFdysituXdWvyHRCJI6G1qQlTpgIytip8W+V5PMiF0nm7J53G/vmX937sbmHagyAldEj8i5SItrpcYBbM3cXaTjFaJRzqKrjF7upbCLrqgm4fLdghFlVTjxTcCuhgydLSkGKmCiI0/QysrW6THPFb36MQI3ai3iICNJ8UsPmKPgPxHmdn5nMNvxXyL/2+j1FIms28ILEGv9EozpKoSqnTGxhl91U9rFDbYbB+a+PwjdfMRew+4OYB9lR42IZFZkKlo00+Rx/1iF4fnLTffYKseBOtDPw7p+nxGaYVpCgTYt9f7WyxWn2ZqPczHvLYaDn/x07vJBVUuLxRgC+LV+JlBbnFIWzYSwm5rKabD8MunQ7SERGZXrNLD5QXu3grX1NB4uA3w2W+M3zpityKErcoKX5mR1HL5S4+zXU1dS8fyw8t1Bt4+szqW9iA7AmTLLCE4Q9R00/InmLJyt3yiQK2M845B4i7KRbTzsm4BJU66zFFZLXfjTXu35fk6uN3Yzhx/CkGYPAzsj1/8/mMynDTMcPFlhfrHbQR57xtlN3KyjXaaNfr8Tl4lVVu/5oG8/z62eeTGG9eVdZQ3cBbK9auHHKL7r7YQDuEUtXOn/OxZPIiw+4mchyrVtyOhSSc7o6I48nj6nKcXN9zTjuGaIk5vzvuEk7PEAw4QHg3KL81q5gLbOuMfqF/EJSS4FAwO3GI0e6T4PazLOm1yvMqqCX+B1Kxbua4pY+e6MWi0Z0zp6pOtJeYVT8NGflADv9URlb4W2Zv/x4Tn4hsQFDFMn//5SDvEPNdvr4uqso3Mn1ihsW9yM8OFy6OHvo60ZCPobOQ4hAxNHg2SpnGz2mqVnRSnNwWaek9DG/xmFd2/FV5M7hyGS5zduTgOzF+2FgeplrWiRQBA3aFChri6UtFmMjmi5qg+YfijMkvZr+8qitlss9VLV66R5/uDqlo180A8SG72cAKeq09ypwEvlXDhA3of4O/eqiOrofpKaMpT+clXyGkWtRWpAxJMfQsVc9tvKEfc+2QCR3Jij5hCir7xToushIbwMQgPgN6RZgax1VrG6P/vNxI0lYAq8rWbH4fJNC2wVVSF0BjY/FXNJOSp2/kr4WDm1lR4VNSPwfqtBXH+9P6+Gb4IvgFKhNxJVB+g+TcapuU1A5K5OiawPp7ncuYfonKp9VF4433aC1MUZzVs0IIQ2On7bHtWJhZycpiZgq4s6AVPlcLGZ1hn4NQfu8eAPBlGBgzoQshgS1UEwBdP/9cBLl6aLVZITbuEoZvizyfKA+VwwzTXOIvhiIuyLnw/Y1pSVkO4sVOJnfR//VaBlA41KaRcPxgpZY6yU5E55XrcdCLZgvANEwJaj+2LrCqq1Xv2spwqbeCUdCOVw+wEEHNm1/4sJhouWKmf5dh0o5L270cYY9KbtB0zRey5lFObC0olTkQkzsh2A+ajHKkH+Hfl3P6uEE7biJGPVcb0ev+/ONBz9ucLHWAQc3otz8OpGRkCQcSKw43uvj2s3Ql82D3nlnfn7I3VaCi725xndwmfNWvxx/kyOR0wd2vjI22kbANODRw1RqtKP54yZ2HfjVSb3iHHBC9adFpPHUji6fHD6wSZ75+16XjUdLRxo5VLTXtJJ9umbK6d19VbjnEwXkhBnUw1s887WFlLS6NzkfnrTP7PxQ1gOqIupP4gtoxrESGGCBGmiUCKSofMrqzcfpTWjK1SUSy3qkEOai3OQWAyxPcqE6UmMS6BZ4kP696J+hdo+IWuh1FWFpxu21X545y+SwnuzYCj3uU9w0RQeNvb9JFx6MGcBsJdUegiyeLflm8S+gzJtfWNKhxesi+XAEhKz2fhGQUSju23n1u3/o+tTbJkem+mggKrxv2/d/SbCJzD8UAu58f9eNSgMPy3Qnbemm+DEbh/3u4Asp7icTjOzevVF8ton41rR4calz8BATr5bUeo7hZrmUHSAZjxTNJH6vZzzl0LgU3Hzp9NNCgIhZquzKBR969Qnx99VFNCbjcl53ls0l21h3d0pVlCbCyopNqAe4EHGpCx0BLqKEUWkwpHJz3dJKwfW98aq7L8B94STvd7x5z3JcGlNSos8iq7WXaedSXgLrPIP6ijBdTEJFURrLlbAdXFr1XRZvHHNcBwzpxF0L2VTNDOr+JysqqFXPkgRKxEwUYC6x3xErYAC1yBvMJMwY5qGJccEPxw8i1u76nbRyzKji26w3LaT8s+mwHx+BAOse01VZvPoh2ZkCtyDjJxpqp7YpkD0/gTjVN1LwxsaSYCLBMUmi8Osbb/X4sejsw6B+uGVVRWM1TG+FhgQ1/nsAvgYgQlg1oE3Tboi4z+i92bQL6uE7RrmCYULnZg7k53v2muQ32IYTjbrHIkKd2pacuCmdu76P/kcsLIwkWergEFiN45ApmaQjZoFdmq842AFZ5c5zx2V+Wh1kHrz+PAqxykRhsSYgDhQmXbVG7lzjhpRjYGYOU6R3xUstzzIpa4mXW42SP9KXhrxvhbSo1OqZB5sw7zv3+ntj8Bkrt4iFugGWXlzU8QXzFBRP5W4UByB+ZrwXxhWzKhwELLcca5dfspQjV8B6Z08IJenqa/+iGUSERQWDf9BhmIlSqET/2GyivYPEzFxLLo5IK6vls1bH0USFOCTefxpKLZrxxVqxAfJmJdHKyVFU4Y5oD8fnxuxJJNMwqids3pQ4A4QnTEWPvFq5ieG9oDYWxnbJtF+SMTviJNctVQgS8lCPwTejpeQH+DuB+B6IimIWQz+uMP0UCgokrmhHGeuRk1speGEzJZoVe89MshsXq2hRmm344MtjYCoD+1oHWuJ0LrhqS8T7CTzTkQC4JWBt4b1dNIb9MisyZQwRmsFMOg+3TJK8YlgeQlIfWf6sXV26HWeW7+loLdbN1gk6znrPAxczvek829P7c7Wcvbg2NauG9lwbu3kkr2yTEGzgmFJ+WvmRc62pMMgTQi5BTbMN0BF78qeaQqpIu2J84csMHzfzZHkc1Zv09C38HHaPnvUjiP7UGVk2dX2n90qMeikYJz6b69rSOViJDUa1pSbEVeLE8at8Yld09vb9bCu4RjsHQD8BFt4lvfh3XIPdCoALwcH7PBiVbyKsTCi3zboxyEgUoOE/L+vB8rtoTRYpWPCWUcscgwLwXcmWbNvmG2cgS2c5eon2WbhaQVU4UYUdQpT8mRoAuge7aQiGBzu1QLgOEDqzkCQ7nnd4kcl0xSuXzn6/qyJHsn3ddfiOBIpgcvGWWWtol2WNkIG0k7/sHoBs6joTPN3SFJ3IjDxtTpKmeo4Bb/rzUZHWRG+e+YFjwrLYw9QszeHDw+d+Fb2yT+jC4cqB6q/6TX/x2/5o2mv5pYbkv6jDLw809g8alE6Y8l9BEObyoVRDGYON/S9ibVFJwOzhLVFO9DvbFX6CgcSF1SXMezDMRCWiqlyzBx1dbGuly/De9sf4SqaX8w8zYmKzJIF430MVOHmqRxH8qMTyyr4lWd+nEKyddNLVgpuFUn81aBr2gs03i/vx5Jj4PS2vuDd4bsoQJiCbALHhGn7/7RXQsKisxsLRGCtoHAjA9Xwt81kfo1x+CMCemj0f2okPVUrm6qmwxAW2PurWFI2AHRgWrJanL979amtySzr+//xsgj2P8ILs1o4DToFGhWwqZT/Jy6+Rrf6bpKSA2bat+qbC+p6+2zBTAlc7xZi20M0zOc8uiz5Vnk6maadP6uzqGB0bB+cHqSoLdlIViUdt5DhqnMKVaBfEXNn0MAamWcWoaCowHdJAPRkVbTMGanCNI90tcYipunaYBHmK6Qv+P3VDTgsU+cVlkLm/Sk7NvfM5bcUTTRITMQiYwWf8rMKcDzrhlR3v1SSoYuFA5ca/JjMRxGtlmsoTg3s9E+ptviIDNOiNcRr/phsE17YOzBK+AS0TzmVDTIu5hfj8CmJ+bewweVWoB3NnE6LfXlBE9HRBIAdReABSyjFUQ9F+1hqhrDboRlzyh1mF3XLz59wYdNPFOFnus4qH5JsseLXJSwI+WCtxoBC4BIjtwL8zs9sAG7fVJyWc1LBFdpzqZ8RdiRfwPnCseIOv53Ew53LY/yLA8VNxMMUfcwYlpsGtq0VcQIwKjxEUNK54881TlvTTXGqduGtKTW50Bk7hOaz0bcmsA9SZVI7doQ6vfF+f0YK4Zg+mrbLJ9GTkjo+VSmpsWK9eRnV4gK0oiBur+SVHyPVMVuZAfh//0f52JddDkTpTo6j3ybXFAZj1dVZfU5tV8XBisFNVCv4I1ufVDcSz6cuxVEJSNogZZKcijyF/XqO6eVuLt8v3U0jc8gmFNq1VOuVKiPWaeVzr9Z2z6IBWx4kyCW0J3hkIBGbD7iymClGKqrnNfmpIllfpp2arZUIXSIs3I2rfjogFUJgmcp55AqY9lpkC9DIABxmbDFpDXQxgzEsycFCnUNxAaQMIwdy6EwRfUrQWM0MGoa7tthGxcYS4Qa7c379jTmFwFmziLkYmFvXYjxC4GhXuWaojWoCNEnSCu85px6U7Q1jHQ2hwv3c68r94VwddmyzZ1Rz36PQXFychLdd3CiI4HXz6DurOEmb7dM8ab28uhiazl58xru6l7b3JEVyIvAQHnFKPYFBn6PSUD7JxbMrDEm3GI03PooSA2QWuKf3IPtChRbMBoLWVQTVj7m8DnlaeAEvEgxqKlOLpHpR4t9yNvVi5vMZx7XwkqcwXychx/Ltiwe0mUS4bIX/Y3/fZJyLmLfArXk0GrfQ/JI6/YHCcSueDRufzp56VfBwCuJb2/J5pG50LaL73ghNO/UriOnty6okOuHEeZnlRH88iorSDeHLXVtwJ4KqiivxYTWY5MlO/YXIV3B9Lk67/zhh0Bq//0+7PWb9wZkbcf0pnOK1/bpOBwNFTJ7M14lONWbZVqmDUV3Gib/7Ebzdx+dvsZFsPdXBsAyBgQwwZP2juaoBOT8izk/SnwfOH5OOibweZ9qoGgliK3BH1FkvpJrHQ4yfD4ZGVN4K43Zpe+zgmDiihkWS3VMIdsR8800gosPZ/hH6MJAmgdF2qj4eoAE/YSo7TKtwcTQSmB6YNTi1/hYnm146ycFhQG5st7U7JHwb0j4QLdjMfUqXaC3k24QbN/TpP3dSbfAe+RcHRRXfMYLpRTq2pjDHlrJlDUq7FWN1M+4J41QLZMUWNZFLng13KZnmarbaaKznnk6zpHxYDjohwMJ+Ikkx0dytu0UJ0F1suc5DvRhU7Wu+PBnDnQcWpM2ODASULv4PvVi+/4ieNwiHUwFgAYA6xyEz3ZybQVAwvHOr3THHib6JzVDDjqofvXC+2VRTEsD4TJ8gKqBYIxQUnc7rIgderXAI8S07wgvjUAg15+mehX4jlxxFtbpT1lqjvX2q2lLr2/ZJ2NhYe3A3eaHyrD4ZLkmjixS2PTGU2ZyKPAq5FkZMOC4w8leNJn+e2YI/Y9uWuhsTYsDT61GDyDdcQJIxZF2Nc1NM9owopcej3fGARjWpRM6XnhFXSemLo3Xnvqr1mQTaQW1kGzeYGiP2490i+6EHU3cIFq80WXa5VzXMZ/oQTXXQdh1C7cBAepJRBkN4tSpETP8cBSFibRfM5PDRymczsaHZbbSaGKwN9fzj+fAwISETFCqsxQUmhb9ji+ZzVgswkp1bi0WFB0r89bF2AD3HGmBea5eelWBQ1DYtlruf9l5u0w8t/8gzlBiw2y8XY6eFB36QQnGCJtuQFBX4+T/KK0YLeT7/zJvxsvVz4XWHGlgJajf7Hf+ERr3KNRtBXCg9RDGScI1pxyZrkpVZBEmvZvItT+p00iR4ZXRY9LKjaDaQakMT9xyPZw8yTekAfN4cjngaOE5pmmBs/MDqHr3u3ADS5fCfhpVqjKnRrB3JGH41AbJ7hUyhLTtBJt0I6d2J9189wNgHKkkbn64Mg307D9j/BB4O7lWUssngby9tD7L399tJhPxHkmz7yY3i+ifjwvXpu/1CTYpfszooJD3PGyvV24QZ46CvSmOY8xwVAFZBKtblLOw0PNWWYgHRyzF0oAc0b/l/pwscPRlU7NXPzC6Cc/ibAuCGOgnOIJ+eBhkmQSpsSfmaGgfdNqJ8FBLBwmCHzBLFRJ7zleY2Cs+bhSLAT84dLkDrf4MzpC5fqUqb2tPhKDjlOAYY3YZHEYJnmkcbAoJxAgg/jW0nGZjVC10UsxHPbzZsb7ijGoMWzMfAx1huqpL17ypU+uQ7UWntFMw+3BiPQAZqsK5v5DrWt2E1WSdqgITLU6YHBnq+x/xODq4DUjlj6ELMMc4Y29gtJ411Eby7+EAQQoKDlEAJHBZbbMXarTarBke9bYhLCkzF1jMwRBbqAKLxPiqD3fUyI1KNm50EdtlmpRHdlH0e8yaEbzrgCPUxJYNsEzFwGEq5MtZk0wwFKqM+2Lse4pJKqOiKIObBcoAWvYH3k+mTh0mOzPZBHwji0xSa4K5p8RDmE5Xv7wGgjG46tx6OqD1eLuA1iDeyZj0wqnASkuFdZcxVeaR/spSHG0C3mZF40KpVGo0xfmilOiDf5VoBdkdN0V7KCjiXnVacghXbamEG+oLcbN0NhaglWw6aSDBVMiqctTIlAcV7BHVEOYPsi75JFCoyNgR/NUwm2g7rGrvqw5CwmvHli207xPU74D64umPQMiUace/PDwgWwKMU5VYc76RG//z+9gkNN/ZjwiZJSzpM51QkhYKa8CUIMVc2VQquoVdyWLobnQ2E7iDFN4APOmhTKrQ3bdxLct2NAyJBFQQU7rBhhyCEhyyqmp4ZmqGYglAC9c48vjxP7EwijuVUeP/FpLJHiCfk6TlQevZFgcMfmy1Ni+GUgSPTyLYZEYF7RedAV0j1Z9AwAhBfrmsjG30CAMq2+Tr8cAjmTHru7q4BnSjdNxHsHmTpQDQChcjYAWJNt9qQAAMq8zDABBAkT+3Zr10aB6G/oC6T8bpzh5YoXRpABGQwL48z4EHh7DsQ/En70fK4cCcQ577UFnli+KArQwovBQVsF+7D9sL4Cce+qNw1mmBoNx8XAnkd+6Z2JHl0aemiYmM3VQ3PEMD+egdu7R6JvogSwKEqWSl6X4LCUrVMxw2NYfAVxqp01J9svg8q1v1zn1EMQbZ6OsUsJaL1C61KpCaqLorICERZGjr7lqyJwZPTB1zlmYbJWu9BE5taAXZwiGz8Xn6BvHYfv0YsfUueE8D40YIY+hXgd/L1E5I1KVGi+wwQySepbnx+mVeJXrEpP7mBXf2L2S9C3gYMroCmGYZdOTZyRU3+afLouoE5muYmVSPfTO6MVjjm02x4xDPOwt4bdsQ8MJX8CdZ5hOG1VO5fsLt/u7bw+5PDzAjcrpUytKONBPglmDuGg+y+178UR5b+PsMV14J6qkGKzECkSGLB8lqoo1kf0pChZfBE1pONhgfb48IW6BHSC1eeiul+c4URH6QC+TxNuWSu0hNT4zgeUC9prZSVzOvJ6LTpHu2Y4Y1T73ekx9EHXotgyWy1s7YmN9Svg6V11wz3beP4Y2KX4m68OyLlhdMOkIjkemvS4EWvuBkfaeIJ12uPI80fCa9mGnb1FdWqd+3W6TEk12VxuUvfL4uRWfWTWxEKZ9f5RoZQh5Q33X/7aCncnsQBAyNX7bqQpR46PJIIb/VuERZhR/SStufJ+6DKCLLLrf5zY6o+0Ak0c+D5jmdVaEajM1zpTsmPEz6n0KvuhDYQEWjyvjwCG78dg7uAbxJF96TLRMR0en3lHOtrgVv1khoC1hOdEmVrwU/iEK+pZzekKudJaUAQuP01VcLu8mcmr1eBOSVX5TzdKEbaCeU3qzOam96tK5PhwaCI2picUgLFudAXR1843G+qN5J5ZXXTdTa1pfhIevbCuG3p9bXmAkxSHPSHeYqCbO1fu2iKfTxGA9YP+ZDAfMixi6OMGCk1huxEL7NLFZ7E4OgG+1Yn6XOtGxa5W/26xGShJo3FceASZg430kACVfg2fkrR3gcmxm3W6yV91+cLxlXPr4auxY3uChkGBtypG4MWxM8Y9ZK7iyVQaD1SKaLm/GmRlD+rR0BxXkVavinGxK5SjOMi2qDRjuPCmVhEPOQ5g2y+9eKz7nTwzvTt7myWd7/wh5ojDYBu5FIXoOKqaEVGg1w7hCHoa32BB1W7X5guSS1vTxQiAGMP+f9nbjz+bC47PsX0eRawmkQ7kstSoExYxolcuduPDjcp75aN6Ds/L7LiH2/hQe2JgLKouSmVqkD8A5Pv3DGeUQ8YlA3/y/pDBe1x/W1tRIqaex4BpjLcIWdPCsdd8XI0j6eas12NTiaD7HTlwvNQRY54jgY+Iii3EZ8OFYIK9HNNvl/wJnUeydOxPuH3O5Cmy1be1nQ23XyCrcaDGRDUdsbBxlTD97kbdqK6TusL6rUR33BNrqZYsxBJls3HwEp5p/ll4rEQYLR3Qk2kKNqQM2orGYtxP6QICm9S2Oneyo2Ht5gMmfgLUWHfTgXAJSisS9Ziuh3HR9OrNsVNhtplnWRDp3ZLYmcA6a8AeMNpKDI/BjbLwKC9/ScrAYP0EYML6axi+svU/E+r4+xGqJjNKtp8osTt1STr2T6xFvG1ISHo8t9S+M6dti9UtuynP6/VskhLp8RcXCnLgOR4lYgAAVcHF0Vc6TBXEM8zMu/NtQtP3tptf8nngpZedT1rzAxNteOcYCqDqNq41+khu4iHRvlOTnw10OFd+xeEfUzTyOKYiTEujpPMC0iJSYkbgjAHjMGksuSMftf3jr79vDCiIO3dOyLDbhfJ+l0ByIcAxZAvBXiOjaEDny4xata4ZwMtDPYO3dHDU1qLme4lZ6L/KbMVjgVgUM2QhuCPVDOLFldFYH+i2pU9b/Atbys019wQi5BLrzkpffsPpCdAop2DfMPXxLZ3OPhPUMD4kAFLvtAyX+azo6qsQPA4pvn40fK1OlXjGXR07aGoOjDqDp4oRADGIZ9DoCq0ywwuCh4+GzsRzLZQMKeOx2yUArhLSQAprzLY/fXqKqnF1i/JRUon/wpqRHRVav3bRFPp4jAesH/MhgPmRYxdHGDBSaw3YiF9mlis9icHQDHBnzXankUT1fNvH00r6FYRoo04fxklk0fnuaZBHQB0pPm6ehTtcjVQS3Gnh36hTXzyFKgFiJlJcOnse5YxtchqaEArT2QAmSRuiLi/c+Gdc489KDlDwgvR7TbUdA1szOTnwM1I9gGuWdQlH0DNGyH3p4FWiGg5OnZb8DdI+96gKQplonT1UvN8N4rgP+VlC799NPHGDmh58+V52q6qgsWtJtVxLTV9ZyLzz6XWm73a0lIVMdstjiJ2uIrhMbWDF4MP4F2e64q8OkpMxlJUmqIANd5FcBBmvQlPz/ojQdgwOfMsBW8tfFPKMVZ93BxTLXPa/LFevW6R+hCEJ16bVlJPFl/Kr0v+pD4UlRIOdXW6Sk8NFLy7biE2V15voJ3WKIZ0QkE9lHIvZeyR26NzCDW38sp5yAGDkjbYfAC6F5dFD0uehsgLokzBOSmDfVWIWWUfA8ajR9Tnua2Eod30gX6mU3MKd6qRJbbBtYaraQshwtGCqHg9aWffIjdx9LrqDOZ5Hz47AzvdeicWN5ljLc/M+DfW2uxfDQ92ImRzKoL2M1x8bBE8O0BCwHfbUz6pL7pOJS9YkJdweP3WpX/HSqjHvgr7/W/4A9izpvTdK1t6VbOUl6EWURzrDa3igN66+6LZ6qca4ss4wh8JuoxCHv5s6MdznkUxCkA+9OoD8O/Dy/xM9LRXPwX9n86W5B3ZT5U610gH3DOUxU8mwdlQrP356iHURYL5Aoej6Bao9P0NJLm/zrFUIybOoECOTFR/rddo9mL7Wh8KrqiaOIy7JQfwH9Txa/E3opOa3vWaNwxoey1XOoATVUCul2wtwAYK8afs36OC6zWhb9K7lmHC3mtrvQqjbxv7DqB+Kvufuuehs7fTUHrRo7bc6caC4pp1vVoWceoueGywNchmOo74eP2ejwZQF7S3aMLW6MwJ+a8avGmIxH18YWNfhHXSMLVCsB91MWCKCTEVC1L7kVALGbpTw5JdwMsgUwwyxu+xmjGmtP0R0rvcPVE7ZdaT22Umm7vtjG24hGE8McxAwfX9MssWLB1a+LvRYUHZHraapOclSUDRc/UPY2VR9jBJTrT97AT26pNVuHfpix3ZFSkaDtVQB/fV4eoctoLQscV4iv8pNj0J/98MEHIVgZU9GtESizkeSBsxuVsQVDxuYSYL6DsGpKIj55A6IkDvmcXLd2S6mMT5pmq+fNwIR5kT7PXgEZFrAkaZHSPCYcZr9grB5swskQfmklz9aAyqD3HDcMhnLJUf51uiBm4prg3JZPvY23DLeF5zvrS9KEQZXXQxAEBmG9oetoEKPe356Up6/DCGKqK2ezl1FeE7gsklft3IDH95IBfcdf4OjT/c5xIxvjos+ttWxsEm5a0ywJN0QqahYkWhvZuIxOVd3ckTPxeaIpLriu1kktKMoHvOnUcFUOoBjrF/9eYK11U1ZrZcA7NyBu4HAAk+wjiPQqcWeoRgMvjU1uh5z8DPUX+mDnlfB8GctcA85E82UXyZYioSA5KiHY4vSpV7ltN5LL66zcWsBYOjaOsvPNfMUqbQf7yR4goyBmAJ179Gu+30qiB1q1dfXLR9z9Tly6f9roNZsRNsXvKAtJxwu40t0FZeNEk6J5MuPyKiBMrfAqZSd2+RwArmTT8gpmPmK241QtfDEj2Lak41bAvBtPR/mkJ2/DRFoeXPOpdaynUHpETym6qDrcTpSlTHILuPle9UUltJ0VylizMlvDUl9N67rLUesX8P2NzSFBe4ENv7bnMv55n1zZyh/b4AiyO3rV3LOn8TC1XZYQLifaasIhCFy0mAO9rhUMHbmQmIoZaeGnsAzwPo+k8y+R/FhovHYGO+/oJUNiiM8cWeYYu7Ri5080T1iNAjc++oWmmTTsSq//CvxyCjJRt6wo3/p/JrmMWg18zPHYGQxcqFcE/oY9M7212PPMDBCN6d9NFpLok/LIicG3jNVYYhWTq3T69OjEtPjWSgxy5ugCUW/tTNus9K2blrEpSHpi2r6DvlLFXBsd925h+p8QKKBD9Z8Bjkk1ey8WTML/NkJLJwoDXB3v6+d5weLl+LkeP+BPtwstSwzw5raDKtxTKKs6sT2c0xxurLVF775DWeV+6BIT8Lu6A3GG7uUYKdE+LOJNe3jNGuhERS+AICHoe4/25jWsD61R+IpSFpOcLMtXAzMo41y1BmJ4pCH+D8AsSCybwbfj2mqpqIdoJK+QHfQIwaYE/fd0gGl6GRa/41leKnSnIQ+9+XRMAv9jIp3QSZzQs5dFJbGQlaHLeKoDo3BVqEZiAw9B3Hu8JfYJylwKjfbOCDfitGXWRIiEgoPPQLGkhd+uWpf8HVNueyjwGeqtxdWtbEM36U6QZwLmCjhrPHgMcOXt/NWtv2VMzIPZF+4IkTMAvNaj1XTEfdxudt2HjZ5EvnXynP0kJcrzkMkZF8eGWtZ5oiIresFPyBNUnVS47u41cUoWaZCrxUUWwTeaz6f8NjQU7wu919mGaXFr5NINKR1uJn4hqKXe/IdoiReOgVaY9bZotEHXho01sjyBJcnhWuiFYFqgPI9DieFYjnn6XG22n9uymSSoBV9q2grlD0zBlQLgORe8AiHcBGjycEO+R7nIlinl85+rf1CuD6/Ps8jXL1Pi+wGjWEzfdVNeiWvNAujhqPSuwa9JvkNsB2XytwrbGT0UnDAN8Ec41V0Nda/fqyxqdoD3vtonyFG61NijaK0ZVYGPjbuBulGnT56cc1F5kHPY4v5dwO0JFQUHRP6KV9jOlhNiIxO4YO+8+myTCl2BaTDPqrPvFSGaxs2h+8yISwCDALnleUX5p2WwvRBjvd5V7E4lM5+RvXVi/i4wtTpxzkLY4ZSbxQ7c6GP+T6VbJxewfdO/UaooySF/kdnoo0ZvWLz4D4isSQEpNajdD5AynR/lQU5NWpfDOhetxnP4faGoj1PXbpMUAcloXbs/lX3ySXI0Z2oNWOoOJHISbwZBKZAXz3TcrOiilySnbGpOQcCOVX6kCjoyopDWAd4AYZ9mpZjkLb3axSDRcQqbTzN2njitCZbcEy1/gcrE2Yd4zk/VWr+Bu20fIWsQkreCZjWeiCmDJPqvdDqK4O1vDDkzgly0Mb2/JsrGMEFKM7fENFgaRrt0eFBc2537LU8xXOYloGtiVc6wRAaudUaQMEKjPXlzKVKM5CWG4BqGZ9VRw/o9DAhXs6IJnGvg1VDQDB8LN+lpA6ARhAaRiAeBzfSHFWt2rUjw26yDm7+RJYGRTj+l1+frE/3g0i42MHGRW/uMXY+KbrhxQ+yPvNyNIlIR0tpUwg/hQ6GoPtAPuXC5Vn9LqhTIxLGqwBzdaKGeJjTOodQ7rLhd+9Tyc8Tob8aOt5UQ/oAEXEtBQndi1svPFGqOBXQzIhjtJqVmwIXkEJbQ4VM7AdNeayTfnWgDDbHEi19f6VMXkgsjvr2Qr5DQsAsJ4ottZXK2W8Bjq0FrosnpHfnlOMkkKpEov4rN14l1r0jAIPtiPPYeRBGHVJX5oE6u/zjTYoNEJR8rB+aRZiyP1ZH10xDWp689+iIl6MxWUwSTGfld+AuwO4Aogx0+S6quoEdCclLt0+Om06O07S8o3YVjXhG/so7skSq6eZ4tISAR3Z1FolJNtdJE7g2ZqJQs3ISub14HxigFtxcFYmOqEYWaKbYaOxt+uE5mfyt1KsmpEk1+U6tXnJRwwKy2ylxAGYfMsNjsas5eAfcWaHhtjqktGoSnUhFpCjAlxxqRF5RcDF/LCixTljlwXqvUnm264XY/H+IQbhXAi8zwjiAfbwQkm5Z7qJ4BIfRKiNBBiF+taSHKcKAX8caKSCp7N8skmUwU1EYYO7ZjhKwdqGe1ke77J010pCOOX2M/SFrlhKW6NaprQjk9sY7/vBpvQS33DQTwWXwPkW21V/8XqXWJDOXwYcqyQaYcyBa3pyecKDa7ZZlprEVqpVKDTyPhtrgvVqeD4YBN1mLH0j0QDcyxp5Cmys15uZfD/2nq4DGu6GB9zVnRnxxNe1XeFn5oVntOdNYs2j5IFhMoUNji69uPmNSacMCA8W+PhYzqcg403NZb68oSZS7zx1+M6yCxexu6zRJFpU/BkOdOFXZ4VHbHpWLug4ZK9jtgxsp7H+U45ZcqKKIXGVl99n4XA5me8Mb2g5b8PX8imBUjhgZYZdSPABUYZ1szoarPayuM1NAHa811I9PFt4AKlpJ8YFYiQNRWOOdgYm+lZUFUimc8GmHgE/m6o4w5p+S64ZN7Nn59Ntu7AVHWf9pwNgoCYpRllRPjSPlWK0B86julTHZS+10UxeMvqU4/PgDNocCicbYpIuIiTKtt3Z/EVWD4rOGT/JKxZu25vYt98iFi+I7OrCLQtPuC3SyaTcEM0EuXaBK2neEGrhyTmmSTdJjx5L4SztKIKF0iYa0Odt8n7Qz34tYA7lM4qmefVSxRMUTh284TsT3OkQ3Hah0iU33lHSjuhwbxUGL6GtWOWOMajKUu1Yzeya8Y8S0HNq1SPtUrTG7vBxMkAPAtMgQ8lzO7Zy5a8OmvU255tdfRlxBH74dCJ3FD0l2iXiRC1vujMyk+fi/nbxnP528bTpMKhEsspbIFGwmESlu0ofusSr4rwfOTUSzzKs30deam8RK4rGNjOJpMo7S5iLOGlZftQnoetzdFfR4pyBc8P2JLkjior8QhBB2XGtT+lUyg7rEcBAHJkJfHgkNU0An+6sNI6MqjWiynIBIVAemToSVx6x6Hg+2JGL0WOEQOP8fRVAXRn+XHSL3nK05rRRGhasay1YRSN7JqIfWgeYXqBqJkJSdYlraEnUTH0DD1T3OQo0N6icv8qd0cbZuFahiNVTVfq77Y0Iv3GVqLej9/Gx+NGX1WfcAvVOez22fw1Bonk8vpoirTv80fBxSxOY4eWbxibNUYOPJx4qRiakZGwmImskglOWG+VLEAmWiNmjxPWC1Kh17OLqZCxsnCkUwXe5tPGnp97pZQA3GHTovtxJIt99vRx5XZb5vUButSrhjTAcoH7czFz8Iiwma0urfyiKpz9l7TrGn1SIN6b3gdmdTcsTizi3jG8x1c6xe/4XztkiG9QrRIzt8uz/BZ2fZxc/2A9Ab47kiKGDkAAyhFokrCSEuyO0/UxzuIta4ok1n6j8P/UJIezvZSvxBAoJZ2MvLCox6K43taW5zZslDaV/WmiYE2O13aLNnye5lnTx78jAfxzkz8NhI+AbAPsNoUYGN3kSEPF/Hbl17o2UOVkczB27+18f3K+PHHgRTHqXjuqswo2YV2t8tVy3vXq24XAhljz8zB0HMjivMoVuJnyqi7ehOS96KMY9cUZLJuXqu6TfKl5hfjbjEHLaQ/qUnW1FJdkx3Zgr/e34ZkLkB+R/et5KEgmksE6jDHmq7MuHOvpLLtOTHdWCGzQnrj8+GYXtr0rD0c3cJWeDKH9S94i8MwToBJbQEjOd83frEvoJ/w0Sivtq2Z+f0pXPp9XyhWD2pgJEtLMNOkfa29TAov/b/Qyd2txHITNST/4c6KUgDHOKwJG2qD2EhX1DIxQVrEKYjGC+AsKoAqAIr1xIZtAcETVaOruu66qSnFpNIjTS/s/gfcjEQZ//nR+q44M80YxFau3mbznw7GOuqdFl/ZdDBp1BJBOQTQDq6vyv2md/es3IQQQCIV/bKV14pyeNNuHVxeX2ZHTCOaAQeG0acLPnCClDPgcgQ2ed7uufyH8S2gTGjUj0+lQrbNqrpHnnsjcKBDFsJfBPiLx3BL6svALevKCAMLSYOqWzruKZRCA4y9UXQNiJKyChJVdli29mVE7lGzbTrE/Va28KEk43nOCGIaCe5m0/SJPCARLPyV8SEnWiHaxp5LBeNAse8JYDLC0rwmB4+EuazGIzTWprljFGPrVox9+Fi5smB3lGbljOJpJtQrcJcXmqgFq6g/uPVHpo+aF7iO31+MszT8/Px9lkNh5qiu8fWiUs09wiHSYOtFmQ32SVOUA4TYjeGcd/bwV7YRVQhLnBIHf8wL6GoXOy3XchOIeChDJsUy0SPvelieqrhPLL9bRPjnlMox8QJfaJaa/jm9kQWuXZLaILztIy3XUD2lRrrtIP5djT65noy21gCVwaE6+77V6s1V7JCsUcOeNMflnNokf6NROve+NbC4P+mVlP+D3QEiZf5VUBX3ABmSN+YXcodnXl5NBEoGd0yB6+FSzS8gfIflvvEiBcBsk7dIg/TvGQxJaNmHV0ARiBGBpKH5BvBnUV7HcFS19RxlS3PuePNjxGMRuYBkwkTZ6Qvp205bu2cXJGMLJ7ghovCCZWi0J0fL3306VMXNxjatHMVUtNS9BR09mV+gllK7IdDYMRMPe8i8SA0ssU42YX4bGjW4bwfOoqtFVKpYcgc0NiKpox98beXNQu5Xh/dqCf8+31ddMuH+u9NRG+uSRFv0VqtBZ7AeILazrkfft4vXFhypDnt0YeCMJk2MZjb/PZtvUa2/6vO5Z5APXeS7RYxjuqOLkwYl2wttNd7RqsZ1UomEAbt9DN5qum21wX9yWZ2uYFXnKcjgAxwJwlBHPbUSfa66xQd1uLxa6qwTD9cCL36n3dWfsA/Xw/PMPWZpA0lD9JaaMAjDfplKGAMlBLbtUf+LYWG193jEG9QCwe+ztKywZQIp07vEVt6+Vkp/dOopWBlvXXO8hLFuwe4Bm8ZLFo/ERuvGDBdfGFtdzI/1L1NqFa8PqhkuYyVj09j8QGPH9cm8BaT2F0QpaXGAaOQT7z2HpSK8Pqd+/7CL6RwEOh53RpugvAJi6JM1Bnm2TQ+y8fNfDAj08fMhcZ62D5n1H5FABh/5tyhr4R6bJBSLtIu0p+z3gd/PUFyeOYALpZyjhQ0BijmnJzuUry6W5MRORXbR6pK3fF5L08CPPpWdUzlCBMIzWbVwS9hTo8+jhEeIgodZEmoYt8EL5RbOShAErjMbNkZkNvlMUcVtR7wjkqAw2iwvOz+yK4N0YNz5DkrwCQzd6qLhHVv4jhjcdknvvcmSMc3v3D5P1y//4lPrx/V1/OAewOORfR2bP7vrrtAMX2lgbbaWzd0DoTuWRN3mg9XFQXi3vel6F/jLS0Zs8fYJ11+G0oneUfjWDsDjKJwTbWLkIN428q9lkXTx/8+VYZ5AqqTeqthIbl6Po5+lw5KWMfnYTzwbaNK15Rre/k4ch8ErxuABNjIv2C/jK6HOiHnYWktbcwKdkLwwqkD2MIK6sD5wcLJ9LXFbrJZc769QOUFxRKE+avoJHCMXApBBnFbbS4GC549xKb6WNQKPV2l02IcSQiwouMVuKtWfHOfw3JvfpgrQfskFf+Z5eSqn76yGwVnkkKeuG4z7wH08YiPY0OVoyipwG4Mc0KcMyVu6jM1n53mHV0AIFzMxvwYKi5jUSWZ6n6GFQAfnD+d19pe68rKIAdGjkEldvRNvMNhaYFNIG5iVMMwU5Y1uML7IJ1weAV7y1XDIOkkqWPgnMlsW5m5xKaLPpJc+81cxHcNX1Mk53mzFAuLLp81a/km3lOvgQk5LwJxC7nYn8JM91OxcVQh6aOhzcmeXqB2uY7TekV/IDJZ/FBvSo8Yhp4OyClf+lDq58zKBId+6UzAC3nQQruxWEtHGK4Jor29La7fx15vRcvbvHYiOSporMz2L/3OD90GAnDiWqzErp5kkLiCat2voC5Y195Dny3D7tzKlEagqfsYlgfBJZ/eoxJCnqK9xzBJQlLOESflKPRMYBSv1zNB9MNNvrJjILgneLDpvpkGngl9tnqeW54zKuUI14o2nwYAlpNxseGI9ir1oJ1wYAauVkjH+OMcguKJFxL6HILNgh72xQiK+X0g42qFFHYBMtSNSZjmd13KhvrH5R6jYZ5uBoIV0456R/3pFyptSEvF04rdoY1f1Iat5YABQCbzA8nfF8C24uaOWqKuKXVmNydscqQGKTQTUahRudH7X0f6gzP6dR4Iatv+7z9lRaTkcw7jFnMjgNIbGKNmxozcJbxaCobCkzNEO+DDwl9pZDAQrpE32kJcZ1W+59X23vwTFfiG6X+mAQSgwTtfaVx2AZ5ZY9YqouqF5bN4EFpxGavF87ANLsWXMlx7Y8TxI4F2YBMvOZClF91jBcXANXHPNRo+iHugJmKrJp8BIaEC1yBeI7VwysrQOCackjHcqI/NPwJhUFa8MLIvRv/9TojjXiN9x0pg+IZe/WJRtaAwQO0kbu39jbDrrVmNq2lXdSdqLnOIK0ZbMX+mnGrTkW1zLIlInR+1Itl45cV+PTlPaXoI1xKoUSibgizIKAgc0T8TfOLF9NaYaKoufcn+MQrVYH+TwZXlXk+iOlg5FFGq4nf/b9QoOtwZJo+WuIYB3fBGc/Qo1SgooWFSdZZ5q4ZFvIiB4gUMAwjTt3GO5HLMzonK/Wb1ymRs5GGUJRUhJ/yThPmisXLN/u/oBP94loPLRaou+HXU19rvzFCZS7VJ36X+4bxLfvCD2Hs+dLnJ+wKS7M6BHkGsAQKQ5Wl5AM6P3YpgJCDWhCDw3VQJ8OGxd/ns2pJRlNrYAj8UwVm0RuHtaUOSB6Z84fUqrxSeBL4La4x4uypifP+hulMByMpZRHL0fxeV5WctsWI9P+jkSwW1w3jLeJFWvUSt/wOMgbRogiQGJyjZCQKW9/54LFjBq6v3ku3LDC88IugJja+gUAGbTqAYwkPtqyhtv61owAK53FXHBT2JBPiGh/bhl4UNhSZmiHetq1jcwOh2o4AtatMlevDwM9I3Yrok8GAJa8ua890GuJRzrVNT65KKaqscrmEr2R77fsQSkEBPdZW7VsIF3+dhXVgSCk4i40dcnLEe3cGf5Cwli2hQM2+I1uKPZxUw/8ZQg0XIUYTTZDS0c9Qjg1rUc8yUSoAugi/YwAAAAAAAAAAIxjtnp3RHmq8RHdbsI4GxzcYtP/7j4YLrSWdyQQxq0Sz3ebB/rApVgnqA5k2PgxZOQswb6CgjpUQgWVoHDugfJGh3E5LNfgdoB8crXs2Fxe3LkbH74nez+4Ig8BpRD3hGXaMfBtIu/UVFfg0kiyTLjtGpCa7QSxK9TnU+B/nGQ1qo47iEH8TBpwWlZqCvcEuoj9rAdM/qNTN8xIKyqLxxvy1FWOPvular18acUCj0OcggNl9mIULD8hx8GRS4tkyEfTVJV+lCLc6whtxeYkIVfMVR6h483KcZgB7dZ69772mzND73Ut8G3TRe+a1qcGhEaqMzJshLk4zmSRwCxa9fTlGvknp2gxCtnm5+8FSnc3xXziR3i27Fhl0zF4AzZ/MdJAyXuYaq5zFW+9kTm6USV1QlZ/ajg3IruysqeVfDB9PeUtslqyqcSObERPaSWb6g/ywQew+VZW8OVSnxboX6gB9GAReKrhswDzRSASsFFs//Aw0rlb15e/7spJ98t+m/TD0UVZfY4n+iSD23GR/ccLW+mL+9/5S+p6C/wZBpu5Pb8fhsN6VnZ+bJ20U1pcsyGgzM4uMOWUnnZmJ6SQBfLC4WE6xRCyPGz3DH0tn2OASywYJJGSEb2WXmA3Wpy1LZi6M3BNQtx3JCb9dFXDIkYO55Kyh2FhV3bzMMlZJKlLOMq0iuo+ZqgGSOarvJ+hOBeTmeU2NHkGHA05oLYp5j/HfxKYC5KN16d+TLgw9d2dpep874P+M5wQZOtOf8uYqNqhiC9HDG/Ie3Euh1WOXbvNM6XU2kpBwn+duBmL3FL6l4Nv+S4cFlt6s9maOCfesya8Ryc66xajQqH9L9TI9xAntLcVZrX6yWsKQ6q5L2XLaRoe8TVBcNPYYF9VtGTbYgmlqf21Ym53pOh3H018ADHYusFM0VZ4pxn/lJU2/jQTAmJEELPL0GGkJkxShQD+8fFwLnVKJX6bUrEU33PU8IxfQgZlGpyLm3kihWtrgrqV4uh1x7EvHDV3JUpJLEJf/QCTE1bAwdAUpjEcczXZlGtyegkoV8DestR/lkuH3FBLukrgJSp1K/RI5Pg2TThFBccoB0HrKZH2hOZC0kfYOZK+u+a95x1QQKUMNKW82MXgNpHF4k9gxHqGeRgP/zkaT8IY1apKnsOMsxQ5f485p5PjIWNfUQggJtmlntr/cUnZl/HAUQ6EegQDXVmIRRw4rMIprRwZgBtGGtu0/ZEsXYN0MYLKcAzOIsl9CjC2nOIgNHoAAQZ7GjggDKLXVFJT2InF3st+5HWKeKMEikLXQY6ULkqD1RnwgRqXNcfI87BKsLVBzZsFHWjWU4OiW9fSjTtemAe026ytFY/8qWv0rhqhqcZ/8sY/1o8vW/WX321L6nRehX0ROhNyXp1ptF1MKRYkUBmyMHFOpFuJiS05g96QV1feqkuCAqB96gX/XGOsTblNRS2k6eJ295nzHh6765sir1xeZTS/feh+UU9Xou4fPglu2wld+/YVDbjbSl5VpiS3uMbnbLu9R9exiXPf+rlJGAGz0CFqewWHZNu2bh+0K3lhkbXqIscicbqy0pf5V6GnMxHdnr7gPiqwfVemqzee1AWWyduatA4mL0XNdFo/rBvkBz3ffG7f3JSOieluy0j5BoK7kZmyY22zsvBYQa4mv0WvJ5zzcu4SxOL/APc+e6EM9m4bYAaaHpkslhU56veYyytMCsnP5xQA2EztOWjCoVNzdleJRRGNDZ2kVBW5VaAZIRZhz6lW4hcQIpd1BrY00IqfGIEFLJV4/8R+WwXiGReRZowH8svOt+/BFARtPqk+Hkox/qOU5DodwFHpv2+wO6LB5sbz9fbaEpWkUxJo2bx5V/Ai5KOqtVidDe0fNLYmc419eYx+qZWvm6fnQlFm/oWidxeysVAZndnQRE8YffImFtYZNGFuDvASNNmO+gYPeOKe4/wmhja4//oI819ySXUSA9QnfU4TDuku/rKrCW6bi/zmy/Nwmmo+E2i2/lrhbmBr88GP+mWJdkTl/vtglqtaJpMu0UfUGEExn/yn52lRDiBEnAQZP74mFOX5LVY/q60tEj2etxU9KKE2za/1yeYQJyAueZu2Xuy+m85QLWImwKgoclDbZchSNNdqLdEtjqgmHt0DrqYFwloZxdJdBqVbr1I20lBsmHLx9rnmJOdO5lM+VJCJDq03C99CvDddodLAa3J9YoM6JC6PIx0fNcXNgZMljPtYn/oJho2LrxXk1rzB+TF3WfcRJvkNsBz4arcxbwuq4a48+BOeb5T0sdjfYJGKVS8jE6Rdw5uY4EoRlSRB6B7djsV/JaqFoVHt5XW/095uQhWwBzAAiPHpdEGU9h/2UCmD12SlEiCQZbI6cTz7jJ81MMwYp9612RQD31Hs6b8KUT6zRhwrKnZcfE+prFzo8df2EXm+/8Ol3y5eHnffdkbZSmcDUWV9lJNiONMlEWE6UevxisjHCD2bpj2H2MhiqtjJFQB180RipEcbfr3hy/2RWxp26/x30FDKx0OWEAnDN/biRftHPxba0T5Og7J/TqgjHyLRic+0TPf7hKoiDq+UY0unXp1kZjLZizkXSSa9WN/yarATD7OdGyGj3u7oSgHSoZ2aTu1fH6We51kUKbQygaCofE7quFZilbxAbZ/rQ3YN/uNudF7kEdIPjwnvfamCw8LUGvoVKNkj20KGgbN5c7S7n0YCQ9zJepRZinJE/u6ZUXhOKHfVDR8jnrDI4zVQuHSSlybO4UPGlmtirF9RDWvVa6EhA3DT8RTJScjbFukG8NpH7ohMxdxkC2O1bYb0tCxDDxgIg4wzsq/6620EIkfDPVKFkP8hRpilpeHRi5juZ2hNVLA1XQXMqMAfVf8zqRafTnYcmI0u1T5wXOIIK5pAZjln0hcFmOJKNZTYn1m5BxSkiDwmgAbVIshugOeEz/rTEcYBb/+24xXeXzstqqeiPMnJ6KLOfH2GZZghsdHw1jqynFCuSqZONSzu/c+J+vXf8XW8Wd17nJZIspwwFEy2OtnSfzv8KZMtoWt/vmxW8z6GY0hW9qK7EYPNhsOu59M+EE27hLKUJ7SmsdFxvABu7TGAw6IYYba7/+mG+s4jx/AG7dFzeoUk3WGqRO/zb9dCK1Jnn14viBMKF4fMQoBW6cQw/H4ftWU4c4XRXeqAqo1lLeeE47Ve+zwqR9g6OOuyty8FZLXPNGvoMKwlAnxqNvyVeKUcwq+xEv4RUM9NXASy/0EPYQn5Cw+nZrBMClU7iMTjNFYBcQfZIcmmmE9REVaDNIYruZ1dNN/jk9yaRAmLhy0I/t3yJv79lJGeCcV7tyvXRNmcxUOuCnWXgsLbJdmN57ppEMoaFN0159WjPSTYA/XNOSDfM8LMqaQm+aPw2SJQzYiR8vQ2ZgqCdkYNk+Z5TESsnnVIHi6LRjqugK5pVFVJRUeqlzQ0SfqbqUtMZiyJYfy83Eur31HI5lzhPsDev5r/VNLJI32VBhvWA+ADnJ0pWNtllVCL9V9clD5F5o+9DdFPiLRzJdNpFhVJKNV40X4Bc/1uZpZV4xhkj2w6VJNFVEO5aYVHIJZTccaiwbjlxdUf72/a29nuJsYU72qS5rOUAj/BelKY4Ml2nK++83vGYC4p3/PDyNTRXLuevSjoE8HDE2s0s2PpGgSgdgyyr1re4lQSmOt0eE4PBs8GNbIr060z2mciXKeUYlDaJHDpyvBmYR7Vw+kKBtNgF2pHlfp4iOvOtfkcVADrwoc4KVQhvwCWO/F3LmGH7hiV3dSedorLGNh6e5UWFaiPERDTWVYpCnKlRGbFiuwE2qrwmyENUjDSAO5e3bspKpPFgTFSpgcLBxYqLnBJdp7EwND2wbcPaig/3MS/wmKt3Z1i0IINthd3xOzDWgABZQmlnZIs49DD7LULXMHFZeDcG1gSB11KnVS+GotClWSe/NUgaquB7eEav/4hp9LcOufDGTz4NEkOtfR3Lk1GzZiYCGlvVxLNyYdE5NB1xGBPkb3/hFqw8D3y8IeuMYR/Ml25Xnj0csE2UXOnBFYYp5oBQgFU3QCSiISeLUfx8Rn/vRK3gOQlnhELrMJGA5BNolS3rta72gck9xoQqWAVhqLH3OxwP1b/9uEypywf1iOdnBCswa5lOXmTRSYShMxJf/3DmgCUSgeaUvMR0vXc0rE3XcYSGWnWOoFeyUhE39+hzaJcn5ax7Fh4rAtlpkEU9bzgms/ig+0raDWOyO80uZDjIDiIulyHjcAo655zMJbU2vEIY7Vrq1bjJRxbvtszV0XNlvek1MCcXxgsDaXX7diYQlxJfYBy3UjkANrdnwDhy5z4mzx5NKQY9RF+lIIo1Lf/vHv3XL8Nnh7lcUnNX30v+nISrQBmrT0/yohtJg97jzLljV3gg11oSKuVd/BHeKJiEnypvGkwPFdIWiNMVpTFiY8xcA/2vSCrUl4wWeOw3NYGnHnpHLck2Eya99ri0NOej7LUxm7Y/dyC2BYOJb+6qcEFaTf3lPy7y68U0txAehtWcPgss6VQLUV2pqoiP05qX9peJ0BhLQV8pAPwfyvxjeCy0cCEBzGEPR3vbQbcqCkXxp9Qvp/GaNY0Irvi+bsrdl6KpQW/N6s9mCU0iiOwX5HBeWWVvx00dIq9FxL9t1IsGVPwDTBPUMuXFZTlEkl/e+fx5GvzQ9gopkYVWr0SudQkTvqfhIBfywKoHHm312gEw6ELBYHXXpfEOF14Ij0x38zV1rPNbfBl8ynn1OjJ3zpO2koX/o4PUsJjcG40fGrbcx8bkaLybbX/SEoRN4ZLalT1wBmn95G6C/rXeSzuNyt0YHNpRphHF8883Of1v0WVV151HmOLEUDRD8z8CnOUkyT2NDXe+uaOZHm3slnpC00zndd715qmHEe4yLaEYrO0eS0AeL9RjTv+t4iiC+fKCEy7WNcvPc11Kv2ZdNEITwYYbrgtgCZegLIpla/skzvWxZrngt2SjTnLLG9gHbvo47AXyiJvPj8AfgB/p/Z94v8Ch2tO/rHBJDB6zCR93vCmcLOTYbW3O9Z+u4POuHNEBPHvV3+gQs83CFdUkStUqN4rPZnQfzjZzU1VOLB4Hyirbschk9M155rZcHSjcD4aoZ6JdoA2JPs0puzGZxPT8GjqMeNKnP0VZFyU/UZdTvkD6NWFXinrhqJwBBjqcb3nSEX9JIuvnvjU6uIPMeXlvbC6LdR3p3E1VH8FUUZft4gcwQw9oEdF4uu1Ezr4NKXzkHm2R5VuZLtYzd21XJlVsrIGApEbByXjNtpr3P40duE8bEKz9tniu9wBXNMczMl5TLqeFFdDa8eCqMGpV8TFW+s3RMUKXPFRZIhhsd/xUVmTZjhX8tOhlYd9Qv6sjofkM+bywIhKCiWS0CjENBSz/cvY1O9VvQBFoFAOY+dvWaSA9mIoWMIhvRiCivEG1nXSIW6pkPLwou3T8sTgAtSyywVXy3QBYKHJHqz8unfh0DwMg/sC/N5Oj0uY+6nS/GG9eBUNtpCWiyDDtDPDzOOQSeKMTeEJ68FX219CTdaELvXTNNSubd+trY2qPiF5AsKXCm1vbQZOjhIRAadv7IPEWCp16IfMHiBlLnK3rgfnOTKmthpVYEaxbxJR9iEDry1eiePnDCGSVOVKJUXVigIiEJAJL7sJkMsC3GyradCs5gMUdR3P91RFlFTLF6pZIyJB2nzAbr1Zv3+ifmIiCcacAxPu+mTHfZoGslCHSiENOH1F20w5/IOl4U5pou/Ta9W5ZBsmbh9BpF1p6Tc6sGZTGLWcmlFB5+Leyg50Phps92NHmYlB6HPSk2kHKa62Cqyo2EsUpY3BIzVMIoLv0aRRx1u627LC275omVlC9CQ+enuG7+RSTofANAthoMfM7IDlisu+T2OtUCE+6AFo6PVrnytYzv5ReudX448jCjZBG30wThg7aYTfqKTsTZnKkdKpaX/XtMasEY0FEcLpXlYvfuOvxPIfKYS6KANrEwL+mp2KtbBHi8vsit7MzirYg57R4FcC2BHi7h8QPQf+nXP3kfknyil8hMkNxr6QmjE2oL0dOXS16qMYpbq4Ydb/E9MwPRDRyiRgX5zSVV34c0SFPZJNS0RsBfQrx3mk+5TN/zSz7gicRAqJWxhHX6aP80v5w3jKqxXlcKHHdS4r4B3QPwMdJAyRHsNKSE/cyZ3tWJHiKg2CSJICBQ+vRerPt4znzcP420JFzGAd9Qa29Gd50kq97vIsbcSGlWl0djIp3QsVFf9Qjhizvy/L8kKOMYm0qqIlfHbtsZ+lI/YaoQwAEGIflbaDH3p2TUjeSBPuJvEUXZ/1eX9SLTlewMJy1xIS1cNSSLpRdHQjV8rFTkV3Czvm8BmlrlAkqVPnS5vDKCFpW09Sr1pV6TQ0NQtfd2qP8oEz9gyZKvYvUD0YalqW3aGUXkXLntvec+0X5g3WD9QmuVI95UG7xeIaAxjhZzB+yFXGKVlcbiSGPTvy/J/SiC/N00YMAkgMOcocqyNiGSrPrk+GutauVfcPSoBa4CJ3y5iSC1bAdJ80/WQHfvPSjq2HKmBOyvcrohe9urbYVeC9iCVgCePPFhCrzEqtSMume17aBKrzXqvylTPanxy9OR3b6e/8By/tX5OMfqAVRga+M8Ysv18AioQwqE9Xp+hqmO4g9b7zminc/A3+krr/YcZqkH1whDAri+FV8Gq9ZRklJtqKMVR3w0V60glFSfVEK1H0Im0czFocFGOunMp3kLX9DWKb1/zuuXcAg9hUE+Bfb4790W6GJWiJayoeRFFGDvRplke+oXU3CinXwAAAAAAAAAAR0BYl4S3lcAAAAAFUIJl91WgDfr2nIFGuljnfX7tdBgAA=";var dh="data:image/webp;base64,UklGRshaAQBXRUJQVlA4WAoAAAAQAAAA5wMArwQAQUxQSMoCAAABkNtq27I3j/TDAmYv4G8Q2/nKlC7DScmwCdMIrsKMXxlmTgb4q1+pfqb+kXwiYgJi4uLkrTf/2t0U3v735tbJImZ86Fs3nX87OIv1z92U/rGcpnmum9bP1Saae95N7HfnJih+dlP7z2JM41k3ud9ojDrfTe/nR5TdBF9GRO19hnsTEXu6KX4rospxVax0clxn9Ug3yR+5nuXO38py26+y3KtWlmt1+Z//+Z//+Z//+Z//+Z//+Z//+Z//+Z//+Z//+Z//+Z//+Z//+Z//+Z//+Z//+Z//+Z//+Z//+Z//+Z//+Z//+Z//+Z//+Z//+Z//+Z//+Z//+Z//+Z//+Z//+Z//+Z//+Z//Pfoo//Ef//Ef/+1sJ7LcUf7jP/7jP/7jP/7jP/7jP/7jPxLrHuU//uM/geJ//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//ud//t9R8P8s1/qV5T5VWe7Rdpa7fjbLHV3r5LjOclQ5rorYk+O2ImpvMtzbiIjdGa4cikv57XyMbDzLbi8ao2Lhc277Mh/j5+5mtvtzMWntXF67VIspy4857e16zPDgt3z27VDMuDh5682/dg5r/3tz62QREwNWUDgg2FcBAPBuBJ0BKugDsAQ+MRaKQ6IhIRJopUwgAwSyt38jH9N833Ef671+dPX7p+QHrL8vfzn43corMnoBfiv8X/r38z/YDYX7TeoD+D/xL/Afz7tK/Ozki/cB/QPdV6UUgH48/znnlfzn+b9SH5h/hv9r/l/cj/Jv6l/pP8D/l/+v3wvoAeiDEH+D/pHnkWk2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";var ui=(i,t=0,e=1)=>Math.min(e,Math.max(t,i));var jm=(i,t,e)=>i+(t-i)*e;function fh(i,t,e){{let C=new ii,Z=(pt,V,st,ft,gt,at)=>{let Et=new ue(new In(pt,V,.1),new Vn({color:new Ot(at,at,at)}));Et.position.set(st,ft,gt),Et.lookAt(0,0,0),C.add(Et)};C.add(new ue(new In(40,40,40),new Vn({color:"#b9aeb0",side:Me}))),Z(5,18,-11,4,8,9),Z(3,16,13,3,6,7),Z(14,10,0,16,2,5),Z(4,14,10,4,-12,6);let tt=new Vi(i);t.environment=tt.fromScene(C,.015).texture,tt.dispose()}let n=new _s("#fff6e8",.75);n.position.set(-8,16,14),t.add(n);let s=2.5,r=12.9,a=1.1,o=1.76,l=r+a,c=11.7,h=(C,Z)=>new Nt(C,Z),p=(C,Z,tt,pt,V,st=8)=>Array.from({length:st+1},(ft,gt)=>{let at=(pt+(V-pt)*gt/st)*Math.PI/180;return h(C+tt*Math.cos(at),Z+tt*Math.sin(at))}),u=(C,Z,tt=14)=>Array.from({length:tt},(pt,V)=>{let st=(V+1)/tt;return h(jm(C,Z,st*st*(3-2*st)),r+a*st)}),g=new si([h(.001,.18),h(1.3,.14),h(1.8,0),...p(s-.5,.5,.5,-90,0),h(s,r),...u(s,o),h(o+.18,l+.05),h(o+.18,l+.15),h(o,l+.2),h(o,l+1.7)],96),_=new si([h(.001,.2),h(1.7,.16),...p(s-.56,.58,.46,-90,0),...Array.from({length:13},(C,Z)=>h(s-.1,1+Z*(r-1)/12)),...u(s-.1,o-.1),h(o-.1,l+1.2),h(.001,l+1.2)],72),b=(()=>{let C=o+.24,Z=l+1.7,tt=new si([h(C,l+.28),h(C,l+.52),h(C-.05,l+.55),h(C-.05,l+.6),h(C,l+.64),h(C,l+.68),h(C,Z-.1),...p(C-.14,Z+.05,.14,0,90,5),h(C-.5,Z+.19),h(C-.55,Z+.16),h(.001,Z+.16)],288),pt=tt.attributes.position;for(let V=0;V<pt.count;V++)if(pt.getY(V)>l+.66&&pt.getY(V)<Z+.08){let st=1-.045*(.5+.5*Math.cos(Math.atan2(pt.getZ(V),pt.getX(V))*72));pt.setX(V,pt.getX(V)*st),pt.setZ(V,pt.getZ(V)*st)}return tt.computeVertexNormals(),tt})(),m=(()=>{let C=s+.015,Z=48,tt=[],pt=[],V=[],st=[];for(let gt=0;gt<=Z;gt++)for(let at of[0,1]){let Et=(gt/Z-.5)*5/C;tt.push(C*Math.sin(Et),2.2+at*6,C*Math.cos(Et)),pt.push(Math.sin(Et),0,Math.cos(Et)),V.push(gt/Z,at)}for(let gt=0;gt<Z;gt++)st.push(2*gt,2*gt+2,2*gt+3,2*gt,2*gt+3,2*gt+1);let ft=new qe;return ft.setIndex(st),ft.setAttribute("position",new he(tt,3)),ft.setAttribute("normal",new he(pt,3)),ft.setAttribute("uv",new he(V,2)),ft})(),f=new Ye({transparent:!0,depthWrite:!1,toneMapped:!1,vertexShader:"varying vec3 n,v;void main(){vec4 q=modelViewMatrix*vec4(position,1.);v=-q.xyz;n=normalMatrix*normal;gl_Position=projectionMatrix*q;}",fragmentShader:"varying vec3 n,v;void main(){float f=1.-abs(dot(normalize(n),normalize(v)));gl_FragColor=vec4(vec3(.30,.22,.22),pow(f,3.)*.42);}"}),S=new Pn({color:"#000",roughness:.06,metalness:0,transparent:!0,blending:ys,depthWrite:!1,envMapIntensity:1.15}),R=new Pn({color:"#1b1716",roughness:.42,envMapIntensity:.8}),T=new ps,E=C=>{let Z=T.load(C,e);return Z.colorSpace=Ce,Z.anisotropy=i.capabilities.getMaxAnisotropy(),new Pn({map:Z,transparent:!0,roughness:.5,envMapIntensity:.55})},y={alus:E(uh),utuh:E(dh)},d={utuh:["#6f8236","#8fa348"],alus:["#aab27e","#bcc394"]};function M(C){let Z={titik:{value:new z},arah:{value:new z(0,1,0)},santan:{value:2.12},aduk:{value:0},putar:{value:0},gelap:{value:new Ot(d[C][0])},terang:{value:new Ot(d[C][1])},serat:{value:C==="utuh"?1:0}},tt=new Pn({roughness:.42,side:Ze,envMapIntensity:.5});return tt.onBeforeCompile=pt=>{Object.assign(pt.uniforms,Z),pt.vertexShader=pt.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vO,vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vO=position;vW=(modelMatrix*vec4(position,1.)).xyz;`),pt.fragmentShader=pt.fragmentShader.replace("#include <common>",`#include <common>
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
        if(!gl_FrontFacing)normal=normalize((viewMatrix*vec4(arah,0.)).xyz);`)},{m:tt,u:Z}}let N=(()=>{let C=document.createElement("canvas");C.width=C.height=128;let Z=C.getContext("2d"),tt=Z.createRadialGradient(64,64,4,64,64,64);return tt.addColorStop(0,"rgba(40,10,14,.62)"),tt.addColorStop(.35,"rgba(40,10,14,.34)"),tt.addColorStop(1,"rgba(40,10,14,0)"),Z.fillStyle=tt,Z.fillRect(0,0,128,128),new cs(C)})(),I=new ri(1,1).rotateX(-Math.PI/2);function U(C,Z){let tt=new fn,pt=new fn,{m:V,u:st}=M(C),ft=new ue(_,V),gt=new ue(g,f),at=new ue(g,S),Et=new ue(b,R),ae=new ue(m,y[C]);ft.renderOrder=1,ae.renderOrder=2,gt.renderOrder=3,at.renderOrder=4,pt.add(ft,gt,at,Et,ae);for(let Qt of pt.children)Qt.position.y=-8;let Rt=new ue(I,new Vn({map:N,transparent:!0,depthWrite:!1,toneMapped:!1}));Rt.renderOrder=-1,tt.add(pt),t.add(tt,Rt);let Yt={v:C,g:tt,badan:pt,tutup:Et,bayang:Rt,u:st,pemeran:Z,isi:1,aduk:0,buka:0,putar:0,laju:0,miring:0,lm:0,lompat:0,ll:0,sx:0,sz:0,lsx:0,lsz:0,px:0,py:0,jatuh:Z?0:40,lj:0,ada:Z};return gt.userData.o=Yt,Yt}let W=new ds(.34,18,12);W.scale(1.28,1,1);let D=new Pn({roughness:.3,envMapIntensity:.6});D.onBeforeCompile=C=>{C.vertexShader=C.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vO;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vO=position;`),C.fragmentShader=C.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vO;`).replace("#include <color_fragment>",`#include <color_fragment>
      float mt=length(vec2(vO.x*.55,vO.z));if(vO.y>0.)diffuseColor.rgb=mix(vec3(.93,.92,.78),diffuseColor.rgb,smoothstep(.055,.085,mt));`)};let k=7,X=()=>(k=k*16807%2147483647)/2147483647;function Q(C){let Z=new os(W,D,C);Z.frustumCulled=!1,t.add(Z);for(let tt=0;tt<C;tt++)Z.setColorAt(tt,new Ot().setHSL(.255+X()*.035,.66+X()*.14,.19+X()*.09));return Z}let G=new z,j=new z;function q(C,Z,tt,pt){C.tahan||(C.putar+=C.laju*Z,C.laju*=Math.exp(-2.2*Z),Math.abs(C.laju)<1.2&&(C.putar+=(Math.round(C.putar/6.2832)*6.2832-C.putar)*Math.min(1,Z*2.2))),C.lm+=(-C.miring*90-C.lm*7)*Z,C.miring=ui(C.miring+C.lm*Z,-.4,.4),(C.ll||C.lompat>0)&&(C.ll-=90*Z,C.lompat+=C.ll*Z,C.lompat<=0&&(C.lompat=0,C.lsx+=3,C.ll=C.ll<-10?-C.ll*.3:0));let V=pt.kocok||0;C.g.position.set(pt.x+Math.sin(tt*31)*.8*V,8+C.lompat+Math.abs(Math.sin(tt*24))*1.6*V,0),C.badan.rotation.set(0,pt.hadap-Math.atan((pt.x-pt.kx)/pt.jauh)+C.putar,C.miring+(pt.miring||0)+Math.sin(tt*27)*.2*V),C.lsx+=(-C.sx*130-C.lsx*3.2-C.lm*9+Math.sin(tt*29)*90*V)*Z,C.sx=ui(C.sx+C.lsx*Z,-.5,.5),C.lsz+=(-C.sz*110-C.lsz*3+Math.cos(tt*23)*80*V+C.laju*1.5)*Z,C.sz=ui(C.sz+C.lsz*Z,-.35,.35);let st=pt.isi??1,ft=pt.buka||0;C.tutup.position.set(ft*4.2,-8+ft*4.6,0),C.tutup.rotation.set(0,ft*9,-ft*.7),G.set(-C.sx,1,-C.sz).normalize(),C.badan.updateWorldMatrix(!0,!0),C.u.titik.value.copy(j.set(0,.12+st*(c-.12)-8,0)).applyMatrix4(C.badan.matrixWorld),st<.02&&(C.u.titik.value.y-=30),C.u.arah.value.copy(G),C.u.santan.value=2.12*(pt.santan??1),C.u.aduk.value=C.aduk,C.u.putar.value=C.aduk*9,C.bayang.position.set(pt.x+.4,-.05,.2);let gt=11*(1+C.lompat*.06);C.bayang.scale.set(gt,1,gt*.8),C.bayang.material.opacity=ui(.85-C.lompat*.06)}return{botol:U,kacang:Q,acak:X,langkah:q,gk:W,mk:D,sinar:n}}var mh=(i,t=document)=>[...t.querySelectorAll(i)],Ns=matchMedia("(prefers-reduced-motion: reduce)"),ph=new URLSearchParams(location.search).has("uji");function tg(i){let t=document.createElement("canvas"),e=new Da({canvas:t,antialias:!0});e.toneMapping=Ms,e.toneMappingExposure=1.05;let n=new ii,s=new Ie(28,1,1,300);n.background=new Ot(i.dataset.latar);let r=!0,a=()=>{r=!0},{botol:o,kacang:l,acak:c,langkah:h}=fh(e,n,a);function p(){let g=i.clientWidth,_=i.clientHeight;return!g||!_?1:(e.setPixelRatio(Math.min(devicePixelRatio,2)),e.setSize(g,_,!1),s.aspect=g/_,a(),g/_)}function u(g){let _=!1,b=0,m=0,f=0,S=T=>{m=_&&!document.hidden?requestAnimationFrame(S):0;let E=ui((T-b)/1e3,.001,.033);b=T,Ns.matches||(f+=E),(g(E,f)||r||!Ns.matches)&&(r=!1,e.render(n,s))},R=()=>{!m&&_&&!document.hidden&&!ph&&(m=requestAnimationFrame(S))};new IntersectionObserver(([T])=>{_=T.isIntersecting,R()},{rootMargin:"80px"}).observe(i),document.addEventListener("visibilitychange",R),g(.016,0),e.render(n,s),i.append(t),i.classList.add("hidup"),ph&&(window.__g||=[]).push(T=>{for(let E=0;E<T;E++)g(.016,f+=.016);e.render(n,s)})}return{el:i,kanvas:t,r:e,adegan:n,kamera:s,botol:o,kacang:l,acak:c,langkah:h,ukuran:p,jalankan:u,minta:a}}function eg(i){let t=tg(i),e=i.dataset.botol.split(" ").map(y=>t.botol(y,!0)),n=e.length,s=6.8,r=t.kacang(n*26),a=new Le,o=n*s+7;for(let y=0;y<n*26;y++){let d,M;do d=(t.acak()-.5)*o*1.15,M=-7+t.acak()*15;while(e.some((N,I)=>Math.hypot(d-(I-(n-1)/2)*s,M)<3.4));a.position.set(d,.3,M),a.rotation.set((t.acak()-.5)*1.4,t.acak()*6.3,0),a.scale.setScalar(.85+t.acak()*.3),a.updateMatrix(),r.setMatrixAt(y,a.matrix)}let l=60,c=()=>{let y=t.ukuran();l=Math.max(21.5,(o-1)/y)/2/Math.tan(14*Math.PI/180),t.kamera.position.set(0,7.6+l*.13,l),t.kamera.lookAt(0,7.7,0),t.kamera.updateProjectionMatrix()};c(),new ResizeObserver(c).observe(i);let h=new xs,p=new Nt,u=null,g=0,_=0,b=0,m=0,f=0,S=y=>{let d=t.kanvas.getBoundingClientRect();return p.set((y.clientX-d.left)/d.width*2-1,1-(y.clientY-d.top)/d.height*2),h.setFromCamera(p,t.kamera),h.intersectObjects(e.map(M=>M.badan.children[1]))[0]?.object.userData.o};t.kanvas.addEventListener("pointerdown",y=>{u=S(y),g=0,_=y.clientX,b=y.clientY,u&&(u.tahan=!0,t.kanvas.setPointerCapture(y.pointerId),t.kanvas.classList.add("pegang"))}),addEventListener("pointermove",y=>{let d=i.getBoundingClientRect();if(y.pointerType==="mouse"&&(m=ui((y.clientX-d.left-d.width/2)/innerWidth,-1,1)),!u)return;let M=y.clientX-_;g+=Math.abs(M)+Math.abs(y.clientY-b),_=y.clientX,b=y.clientY,u.putar+=M*.011,u.laju=M*.5,u.lm-=M*.02,t.minta()},{passive:!0});let R=y=>{u&&(u.tahan=!1,g<7&&y.type==="pointerup"&&!Ns.matches&&(u.ll=20,u.laju+=8),u=null,t.kanvas.classList.remove("pegang"))};addEventListener("pointerup",R),addEventListener("pointercancel",R);let T=0,E=mh("[data-kocok]");n===1&&E.length&&(E[0].parentElement.hidden=!1,E.forEach(y=>y.addEventListener("click",()=>{T=+y.dataset.kocok,E.forEach(d=>d.setAttribute("aria-pressed",d===y)),Ns.matches&&(e[0].aduk=T),t.minta()}))),t.jalankan((y,d)=>(f+=((Ns.matches?0:m)-f)*Math.min(1,y*4),e.forEach((M,N)=>{let I=0;M.aduk<T?(M.aduk=Math.min(T,M.aduk+y/1.5),I=Math.sin(M.aduk*3.1416)):M.aduk>T&&(M.aduk=Math.max(T,M.aduk-y*1.6)),t.langkah(M,y,d,{x:(N-(n-1)/2)*s,kx:0,jauh:l,kocok:I,hadap:(n>1?N?-.12:.12:-.1)+f*.7+Math.sin(d*.6+N*1.7)*.06})}),u||e.some(M=>Math.abs(M.laju)>.01||Math.abs(M.putar%6.2832)>.002||Math.abs(M.sx)+Math.abs(M.sz)>.002)))}try{if(!document.createElement("canvas").getContext("webgl2"))throw new Error("WebGL tidak ada");mh("[data-botol]").forEach(eg)}catch(i){console.warn(i)}})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
