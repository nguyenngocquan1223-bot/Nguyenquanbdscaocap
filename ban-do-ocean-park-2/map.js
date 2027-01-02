(()=>{var xs={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},ys={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Ju=0,Zc=1,Ku=2;var Us=1,ju=2,Cr=3,vs=0,hn=1,He=2,Fs=0,Ir=1,ui=2,Jc=3,Kc=4,Qu=5;var Os=100,tf=101,ef=102,nf=103,sf=104,rf=200,af=201,of=202,lf=203,jc=204,Qc=205,cf=206,hf=207,uf=208,ff=209,df=210,pf=211,mf=212,gf=213,_f=214,Co=0,Io=1,Po=2,fr=3,Lo=4,Do=5,No=6,Uo=7,cl=0,xf=1,yf=2,Li=0,th=1,eh=2,nh=3,Pa=4,ih=5,sh=6,rh=7;var ah=300,Zi=301,Ms=302,La=303,Da=304,Xi=1e3,vi=1001,Fo=1002,nn=1003,hl=1004;var oh=1005;var Rn=1006,vf=1007;var Bs=1008;var Un=1009,lh=1010,ch=1011,Pr=1012,ul=1013,fi=1014,Pn=1015,di=1016,fl=1017,dl=1018,ks=1020,hh=35902,uh=35899,fh=1021,dh=1022,pi=1023,bi=1026,Di=1027,pl=1028,ml=1029,Ss=1030,gl=1031;var _l=1033,Na=33776,Ua=33777,Fa=33778,Oa=33779,xl=35840,yl=35841,vl=35842,Ml=35843,Sl=36196,bl=37492,wl=37496,Tl=37488,El=37489,Ba=37490,Al=37491,Rl=37808,Cl=37809,Il=37810,Pl=37811,Ll=37812,Dl=37813,Nl=37814,Ul=37815,Fl=37816,Ol=37817,Bl=37818,kl=37819,zl=37820,Gl=37821,Vl=36492,Hl=36494,Wl=36495,Xl=36283,ql=36284,ka=36285,Yl=36286;var na=2300,Oo=2301,Ao=2302,Fc=2303,Oc=2400,Bc=2401,kc=2402;var Mf=3200;var za=0,Sf=1,Ji="",cn="srgb",ia="srgb-linear",sa="linear",Ge="srgb";var Ro=7680;var bf=519,wf=512,Tf=513,Ef=514,ph=515,Af=516,Rf=517,mh=518,gh=519,Cf=35044;var _h="300 es",ni=2e3,dr=2001;function vp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Mp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Mp.Float16Array=Float16Array);function Sp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ra(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function If(){let i=ra("canvas");return i.style.display="block",i}var uu={},pr=null;function xh(...i){let t="THREE."+i.shift();pr?pr("log",t,...i):console.log(t,...i)}function Pf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ae(...i){i=Pf(i);let t="THREE."+i.shift();if(pr)pr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Ee(...i){i=Pf(i);let t="THREE."+i.shift();if(pr)pr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Mi(...i){let t=i.join(" ");t in uu||(uu[t]=!0,Ae(...i))}function Lf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Df={[Co]:Co,[Po]:No,[Lo]:Lo,[fr]:Do,[Io]:Io,[No]:Po,[Uo]:Uo,[Do]:fr},hi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],fu=1234567,jr=Math.PI/180,mr=180/Math.PI;function zs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(vn[i&255]+vn[i>>8&255]+vn[i>>16&255]+vn[i>>24&255]+"-"+vn[t&255]+vn[t>>8&255]+"-"+vn[t>>16&15|64]+vn[t>>24&255]+"-"+vn[e&63|128]+vn[e>>8&255]+"-"+vn[e>>16&255]+vn[e>>24&255]+vn[n&255]+vn[n>>8&255]+vn[n>>16&255]+vn[n>>24&255]).toLowerCase()}function Pe(i,t,e){return Math.max(t,Math.min(e,i))}function yh(i,t){return(i%t+t)%t}function bp(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function wp(i,t,e){return i!==t?(e-i)/(t-i):0}function Qr(i,t,e){return(1-e)*i+e*t}function Tp(i,t,e,n){return Qr(i,t,1-Math.exp(-e*n))}function Ep(i,t=1){return t-Math.abs(yh(i,t*2)-t)}function Ap(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Rp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Cp(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Ip(i,t){return i+Math.random()*(t-i)}function Pp(i){return i*(.5-Math.random())}function Lp(i){i!==void 0&&(fu=i);let t=fu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Dp(i){return i*jr}function Np(i){return i*mr}function Up(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Fp(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Ga(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Op(i,t,e,n,s){let r=Math.cos,a=Math.sin,l=r(e/2),o=a(e/2),h=r((t+n)/2),c=a((t+n)/2),m=r((t-n)/2),f=a((t-n)/2),u=r((n-t)/2),p=a((n-t)/2);switch(s){case"XYX":i.set(l*c,o*m,o*f,l*h);break;case"YZY":i.set(o*f,l*c,o*m,l*h);break;case"ZXZ":i.set(o*m,o*f,l*c,l*h);break;case"XZX":i.set(l*c,o*p,o*u,l*h);break;case"YXY":i.set(o*u,l*c,o*p,l*h);break;case"ZYZ":i.set(o*p,o*u,l*c,l*h);break;default:Ae("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function vh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Nf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=vh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Uf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=vh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var $l={DEG2RAD:jr,RAD2DEG:mr,generateUUID:zs,clamp:Pe,euclideanModulo:yh,mapLinear:bp,inverseLerp:wp,lerp:Qr,damp:Tp,pingpong:Ep,smoothstep:Ap,smootherstep:Rp,randInt:Cp,randFloat:Ip,randFloatSpread:Pp,seededRandom:Lp,degToRad:Dp,radToDeg:Np,isPowerOfTwo:Up,ceilPowerOfTwo:Fp,floorPowerOfTwo:Ga,setQuaternionFromProperEuler:Op,normalize:Uf,denormalize:Nf},Eh=class Eh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Pe(this.x,t.x,e.x),this.y=Pe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Pe(this.x,t,e),this.y=Pe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Pe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Pe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Eh.prototype.isVector2=!0;var Qt=Eh,Yn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,l){let o=n[s+0],h=n[s+1],c=n[s+2],m=n[s+3],f=r[a+0],u=r[a+1],p=r[a+2],M=r[a+3];if(m!==M||o!==f||h!==u||c!==p){let g=o*f+h*u+c*p+m*M;g<0&&(f=-f,u=-u,p=-p,M=-M,g=-g);let d=1-l;if(g<.9995){let x=Math.acos(g),S=Math.sin(x);d=Math.sin(d*x)/S,l=Math.sin(l*x)/S,o=o*d+f*l,h=h*d+u*l,c=c*d+p*l,m=m*d+M*l}else{o=o*d+f*l,h=h*d+u*l,c=c*d+p*l,m=m*d+M*l;let x=1/Math.sqrt(o*o+h*h+c*c+m*m);o*=x,h*=x,c*=x,m*=x}}t[e]=o,t[e+1]=h,t[e+2]=c,t[e+3]=m}static multiplyQuaternionsFlat(t,e,n,s,r,a){let l=n[s],o=n[s+1],h=n[s+2],c=n[s+3],m=r[a],f=r[a+1],u=r[a+2],p=r[a+3];return t[e]=l*p+c*m+o*u-h*f,t[e+1]=o*p+c*f+h*m-l*u,t[e+2]=h*p+c*u+l*f-o*m,t[e+3]=c*p-l*m-o*f-h*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,l=Math.cos,o=Math.sin,h=l(n/2),c=l(s/2),m=l(r/2),f=o(n/2),u=o(s/2),p=o(r/2);switch(a){case"XYZ":this._x=f*c*m+h*u*p,this._y=h*u*m-f*c*p,this._z=h*c*p+f*u*m,this._w=h*c*m-f*u*p;break;case"YXZ":this._x=f*c*m+h*u*p,this._y=h*u*m-f*c*p,this._z=h*c*p-f*u*m,this._w=h*c*m+f*u*p;break;case"ZXY":this._x=f*c*m-h*u*p,this._y=h*u*m+f*c*p,this._z=h*c*p+f*u*m,this._w=h*c*m-f*u*p;break;case"ZYX":this._x=f*c*m-h*u*p,this._y=h*u*m+f*c*p,this._z=h*c*p-f*u*m,this._w=h*c*m+f*u*p;break;case"YZX":this._x=f*c*m+h*u*p,this._y=h*u*m+f*c*p,this._z=h*c*p-f*u*m,this._w=h*c*m-f*u*p;break;case"XZY":this._x=f*c*m-h*u*p,this._y=h*u*m-f*c*p,this._z=h*c*p+f*u*m,this._w=h*c*m+f*u*p;break;default:Ae("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],l=e[5],o=e[9],h=e[2],c=e[6],m=e[10],f=n+l+m;if(f>0){let u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(c-o)*u,this._y=(r-h)*u,this._z=(a-s)*u}else if(n>l&&n>m){let u=2*Math.sqrt(1+n-l-m);this._w=(c-o)/u,this._x=.25*u,this._y=(s+a)/u,this._z=(r+h)/u}else if(l>m){let u=2*Math.sqrt(1+l-n-m);this._w=(r-h)/u,this._x=(s+a)/u,this._y=.25*u,this._z=(o+c)/u}else{let u=2*Math.sqrt(1+m-n-l);this._w=(a-s)/u,this._x=(r+h)/u,this._y=(o+c)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Pe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,l=e._x,o=e._y,h=e._z,c=e._w;return this._x=n*c+a*l+s*h-r*o,this._y=s*c+a*o+r*l-n*h,this._z=r*c+a*h+n*o-s*l,this._w=a*c-n*l-s*o-r*h,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,l=this.dot(t);l<0&&(n=-n,s=-s,r=-r,a=-a,l=-l);let o=1-e;if(l<.9995){let h=Math.acos(l),c=Math.sin(h);o=Math.sin(o*h)/c,e=Math.sin(e*h)/c,this._x=this._x*o+n*e,this._y=this._y*o+s*e,this._z=this._z*o+r*e,this._w=this._w*o+a*e,this._onChangeCallback()}else this._x=this._x*o+n*e,this._y=this._y*o+s*e,this._z=this._z*o+r*e,this._w=this._w*o+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Ah=class Ah{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(du.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(du.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,l=t.z,o=t.w,h=2*(a*s-l*n),c=2*(l*e-r*s),m=2*(r*n-a*e);return this.x=e+o*h+a*m-l*c,this.y=n+o*c+l*h-r*m,this.z=s+o*m+r*c-a*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Pe(this.x,t.x,e.x),this.y=Pe(this.y,t.y,e.y),this.z=Pe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Pe(this.x,t,e),this.y=Pe(this.y,t,e),this.z=Pe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Pe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,l=e.y,o=e.z;return this.x=s*o-r*l,this.y=r*a-n*o,this.z=n*l-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return uc.copy(this).projectOnVector(t),this.sub(uc)}reflect(t){return this.sub(uc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Pe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ah.prototype.isVector3=!0;var tt=Ah,uc=new tt,du=new Yn,Rh=class Rh{constructor(t,e,n,s,r,a,l,o,h){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,l,o,h)}set(t,e,n,s,r,a,l,o,h){let c=this.elements;return c[0]=t,c[1]=s,c[2]=l,c[3]=e,c[4]=r,c[5]=o,c[6]=n,c[7]=a,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],l=n[3],o=n[6],h=n[1],c=n[4],m=n[7],f=n[2],u=n[5],p=n[8],M=s[0],g=s[3],d=s[6],x=s[1],S=s[4],y=s[7],E=s[2],b=s[5],_=s[8];return r[0]=a*M+l*x+o*E,r[3]=a*g+l*S+o*b,r[6]=a*d+l*y+o*_,r[1]=h*M+c*x+m*E,r[4]=h*g+c*S+m*b,r[7]=h*d+c*y+m*_,r[2]=f*M+u*x+p*E,r[5]=f*g+u*S+p*b,r[8]=f*d+u*y+p*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],o=t[6],h=t[7],c=t[8];return e*a*c-e*l*h-n*r*c+n*l*o+s*r*h-s*a*o}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],o=t[6],h=t[7],c=t[8],m=c*a-l*h,f=l*o-c*r,u=h*r-a*o,p=e*m+n*f+s*u;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/p;return t[0]=m*M,t[1]=(s*h-c*n)*M,t[2]=(l*n-s*a)*M,t[3]=f*M,t[4]=(c*e-s*o)*M,t[5]=(s*r-l*e)*M,t[6]=u*M,t[7]=(n*o-h*e)*M,t[8]=(a*e-n*r)*M,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,l){let o=Math.cos(r),h=Math.sin(r);return this.set(n*o,n*h,-n*(o*a+h*l)+a+t,-s*h,s*o,-s*(-h*a+o*l)+l+e,0,0,1),this}scale(t,e){return Mi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(fc.makeScale(t,e)),this}rotate(t){return Mi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(fc.makeRotation(-t)),this}translate(t,e){return Mi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(fc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Rh.prototype.isMatrix3=!0;var Ie=Rh,fc=new Ie,pu=new Ie().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),mu=new Ie().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Bp(){let i={enabled:!0,workingColorSpace:ia,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ge&&(s.r=Wi(s.r),s.g=Wi(s.g),s.b=Wi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ge&&(s.r=ur(s.r),s.g=ur(s.g),s.b=ur(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ji?sa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ia]:{primaries:t,whitePoint:n,transfer:sa,toXYZ:pu,fromXYZ:mu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:cn},outputColorSpaceConfig:{drawingBufferColorSpace:cn}},[cn]:{primaries:t,whitePoint:n,transfer:Ge,toXYZ:pu,fromXYZ:mu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:cn}}}),i}var Oe=Bp();function Wi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ur(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ks,Bo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ks===void 0&&(Ks=ra("canvas")),Ks.width=t.width,Ks.height=t.height;let s=Ks.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ks}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ra("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Wi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Wi(e[n]/255)*255):e[n]=Wi(e[n]);return{data:e,width:t.width,height:t.height}}else return Ae("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},kp=0,gr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:kp++}),this.uuid=zs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,l=s.length;a<l;a++)s[a].isDataTexture?r.push(dc(s[a].image)):r.push(dc(s[a]))}else r=dc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function dc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Bo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ae("Texture: Unable to serialize Texture."),{})}var zp=0,pc=new tt,Cn=class i extends hi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=vi,s=vi,r=Rn,a=Bs,l=pi,o=Un,h=i.DEFAULT_ANISOTROPY,c=Ji){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zp++}),this.uuid=zs(),this.name="",this.source=new gr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=l,this.internalFormat=null,this.type=o,this.offset=new Qt(0,0),this.repeat=new Qt(1,1),this.center=new Qt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ie,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(pc).x}get height(){return this.source.getSize(pc).y}get depth(){return this.source.getSize(pc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Ae(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ae(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ah)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Xi:t.x=t.x-Math.floor(t.x);break;case vi:t.x=t.x<0?0:1;break;case Fo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Xi:t.y=t.y-Math.floor(t.y);break;case vi:t.y=t.y<0?0:1;break;case Fo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Cn.DEFAULT_IMAGE=null;Cn.DEFAULT_MAPPING=ah;Cn.DEFAULT_ANISOTROPY=1;var Ch=class Ch{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Pe(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,o=t.elements,h=o[0],c=o[4],m=o[8],f=o[1],u=o[5],p=o[9],M=o[2],g=o[6],d=o[10];if(Math.abs(c-f)<.01&&Math.abs(m-M)<.01&&Math.abs(p-g)<.01){if(Math.abs(c+f)<.1&&Math.abs(m+M)<.1&&Math.abs(p+g)<.1&&Math.abs(h+u+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(h+1)/2,y=(u+1)/2,E=(d+1)/2,b=(c+f)/4,_=(m+M)/4,v=(p+g)/4;return S>y&&S>E?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=b/n,r=_/n):y>E?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=b/s,r=v/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=_/r,s=v/r),this.set(n,s,r,e),this}let x=Math.sqrt((g-p)*(g-p)+(m-M)*(m-M)+(f-c)*(f-c));return Math.abs(x)<.001&&(x=1),this.x=(g-p)/x,this.y=(m-M)/x,this.z=(f-c)/x,this.w=Math.acos((h+u+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Pe(this.x,t.x,e.x),this.y=Pe(this.y,t.y,e.y),this.z=Pe(this.z,t.z,e.z),this.w=Pe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Pe(this.x,t,e),this.y=Pe(this.y,t,e),this.z=Pe(this.z,t,e),this.w=Pe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Pe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Ch.prototype.isVector4=!0;var Xe=Ch,ko=class extends hi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Rn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Xe(0,0,t,e),this.scissorTest=!1,this.viewport=new Xe(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Cn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Rn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let l=this.textures[r],o=l.images?l.images[0]:l.image;o.width=t,o.height=e,o.depth=n,l.isData3DTexture!==!0&&(l.isArrayTexture=o.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new gr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},$n=class extends ko{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},aa=class extends Cn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var zo=class extends Cn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ll=class ll{constructor(t,e,n,s,r,a,l,o,h,c,m,f,u,p,M,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,l,o,h,c,m,f,u,p,M,g)}set(t,e,n,s,r,a,l,o,h,c,m,f,u,p,M,g){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=a,d[9]=l,d[13]=o,d[2]=h,d[6]=c,d[10]=m,d[14]=f,d[3]=u,d[7]=p,d[11]=M,d[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ll().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/js.setFromMatrixColumn(t,0).length(),r=1/js.setFromMatrixColumn(t,1).length(),a=1/js.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),l=Math.sin(n),o=Math.cos(s),h=Math.sin(s),c=Math.cos(r),m=Math.sin(r);if(t.order==="XYZ"){let f=a*c,u=a*m,p=l*c,M=l*m;e[0]=o*c,e[4]=-o*m,e[8]=h,e[1]=u+p*h,e[5]=f-M*h,e[9]=-l*o,e[2]=M-f*h,e[6]=p+u*h,e[10]=a*o}else if(t.order==="YXZ"){let f=o*c,u=o*m,p=h*c,M=h*m;e[0]=f+M*l,e[4]=p*l-u,e[8]=a*h,e[1]=a*m,e[5]=a*c,e[9]=-l,e[2]=u*l-p,e[6]=M+f*l,e[10]=a*o}else if(t.order==="ZXY"){let f=o*c,u=o*m,p=h*c,M=h*m;e[0]=f-M*l,e[4]=-a*m,e[8]=p+u*l,e[1]=u+p*l,e[5]=a*c,e[9]=M-f*l,e[2]=-a*h,e[6]=l,e[10]=a*o}else if(t.order==="ZYX"){let f=a*c,u=a*m,p=l*c,M=l*m;e[0]=o*c,e[4]=p*h-u,e[8]=f*h+M,e[1]=o*m,e[5]=M*h+f,e[9]=u*h-p,e[2]=-h,e[6]=l*o,e[10]=a*o}else if(t.order==="YZX"){let f=a*o,u=a*h,p=l*o,M=l*h;e[0]=o*c,e[4]=M-f*m,e[8]=p*m+u,e[1]=m,e[5]=a*c,e[9]=-l*c,e[2]=-h*c,e[6]=u*m+p,e[10]=f-M*m}else if(t.order==="XZY"){let f=a*o,u=a*h,p=l*o,M=l*h;e[0]=o*c,e[4]=-m,e[8]=h*c,e[1]=f*m+M,e[5]=a*c,e[9]=u*m-p,e[2]=p*m-u,e[6]=l*c,e[10]=M*m+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Gp,t,Vp)}lookAt(t,e,n){let s=this.elements;return Hn.subVectors(t,e),Hn.lengthSq()===0&&(Hn.z=1),Hn.normalize(),os.crossVectors(n,Hn),os.lengthSq()===0&&(Math.abs(n.z)===1?Hn.x+=1e-4:Hn.z+=1e-4,Hn.normalize(),os.crossVectors(n,Hn)),os.normalize(),Ja.crossVectors(Hn,os),s[0]=os.x,s[4]=Ja.x,s[8]=Hn.x,s[1]=os.y,s[5]=Ja.y,s[9]=Hn.y,s[2]=os.z,s[6]=Ja.z,s[10]=Hn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],l=n[4],o=n[8],h=n[12],c=n[1],m=n[5],f=n[9],u=n[13],p=n[2],M=n[6],g=n[10],d=n[14],x=n[3],S=n[7],y=n[11],E=n[15],b=s[0],_=s[4],v=s[8],L=s[12],P=s[1],Q=s[5],j=s[9],R=s[13],F=s[2],V=s[6],N=s[10],I=s[14],k=s[3],D=s[7],U=s[11],W=s[15];return r[0]=a*b+l*P+o*F+h*k,r[4]=a*_+l*Q+o*V+h*D,r[8]=a*v+l*j+o*N+h*U,r[12]=a*L+l*R+o*I+h*W,r[1]=c*b+m*P+f*F+u*k,r[5]=c*_+m*Q+f*V+u*D,r[9]=c*v+m*j+f*N+u*U,r[13]=c*L+m*R+f*I+u*W,r[2]=p*b+M*P+g*F+d*k,r[6]=p*_+M*Q+g*V+d*D,r[10]=p*v+M*j+g*N+d*U,r[14]=p*L+M*R+g*I+d*W,r[3]=x*b+S*P+y*F+E*k,r[7]=x*_+S*Q+y*V+E*D,r[11]=x*v+S*j+y*N+E*U,r[15]=x*L+S*R+y*I+E*W,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],l=t[5],o=t[9],h=t[13],c=t[2],m=t[6],f=t[10],u=t[14],p=t[3],M=t[7],g=t[11],d=t[15],x=o*u-h*f,S=l*u-h*m,y=l*f-o*m,E=a*u-h*c,b=a*f-o*c,_=a*m-l*c;return e*(M*x-g*S+d*y)-n*(p*x-g*E+d*b)+s*(p*S-M*E+d*_)-r*(p*y-M*b+g*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],l=t[9],o=t[2],h=t[6],c=t[10];return e*(a*c-l*h)-n*(r*c-l*o)+s*(r*h-a*o)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],o=t[6],h=t[7],c=t[8],m=t[9],f=t[10],u=t[11],p=t[12],M=t[13],g=t[14],d=t[15],x=e*l-n*a,S=e*o-s*a,y=e*h-r*a,E=n*o-s*l,b=n*h-r*l,_=s*h-r*o,v=c*M-m*p,L=c*g-f*p,P=c*d-u*p,Q=m*g-f*M,j=m*d-u*M,R=f*d-u*g,F=x*R-S*j+y*Q+E*P-b*L+_*v;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/F;return t[0]=(l*R-o*j+h*Q)*V,t[1]=(s*j-n*R-r*Q)*V,t[2]=(M*_-g*b+d*E)*V,t[3]=(f*b-m*_-u*E)*V,t[4]=(o*P-a*R-h*L)*V,t[5]=(e*R-s*P+r*L)*V,t[6]=(g*y-p*_-d*S)*V,t[7]=(c*_-f*y+u*S)*V,t[8]=(a*j-l*P+h*v)*V,t[9]=(n*P-e*j-r*v)*V,t[10]=(p*b-M*y+d*x)*V,t[11]=(m*y-c*b-u*x)*V,t[12]=(l*L-a*Q-o*v)*V,t[13]=(e*Q-n*L+s*v)*V,t[14]=(M*S-p*E-g*x)*V,t[15]=(c*E-m*S+f*x)*V,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,l=t.y,o=t.z,h=r*a,c=r*l;return this.set(h*a+n,h*l-s*o,h*o+s*l,0,h*l+s*o,c*l+n,c*o-s*a,0,h*o-s*l,c*o+s*a,r*o*o+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,l=e._z,o=e._w,h=r+r,c=a+a,m=l+l,f=r*h,u=r*c,p=r*m,M=a*c,g=a*m,d=l*m,x=o*h,S=o*c,y=o*m,E=n.x,b=n.y,_=n.z;return s[0]=(1-(M+d))*E,s[1]=(u+y)*E,s[2]=(p-S)*E,s[3]=0,s[4]=(u-y)*b,s[5]=(1-(f+d))*b,s[6]=(g+x)*b,s[7]=0,s[8]=(p+S)*_,s[9]=(g-x)*_,s[10]=(1-(f+M))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=js.set(s[0],s[1],s[2]).length(),l=js.set(s[4],s[5],s[6]).length(),o=js.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ai.copy(this);let h=1/a,c=1/l,m=1/o;return ai.elements[0]*=h,ai.elements[1]*=h,ai.elements[2]*=h,ai.elements[4]*=c,ai.elements[5]*=c,ai.elements[6]*=c,ai.elements[8]*=m,ai.elements[9]*=m,ai.elements[10]*=m,e.setFromRotationMatrix(ai),n.x=a,n.y=l,n.z=o,this}makePerspective(t,e,n,s,r,a,l=ni,o=!1){let h=this.elements,c=2*r/(e-t),m=2*r/(n-s),f=(e+t)/(e-t),u=(n+s)/(n-s),p,M;if(o)p=r/(a-r),M=a*r/(a-r);else if(l===ni)p=-(a+r)/(a-r),M=-2*a*r/(a-r);else if(l===dr)p=-a/(a-r),M=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return h[0]=c,h[4]=0,h[8]=f,h[12]=0,h[1]=0,h[5]=m,h[9]=u,h[13]=0,h[2]=0,h[6]=0,h[10]=p,h[14]=M,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,e,n,s,r,a,l=ni,o=!1){let h=this.elements,c=2/(e-t),m=2/(n-s),f=-(e+t)/(e-t),u=-(n+s)/(n-s),p,M;if(o)p=1/(a-r),M=a/(a-r);else if(l===ni)p=-2/(a-r),M=-(a+r)/(a-r);else if(l===dr)p=-1/(a-r),M=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return h[0]=c,h[4]=0,h[8]=0,h[12]=f,h[1]=0,h[5]=m,h[9]=0,h[13]=u,h[2]=0,h[6]=0,h[10]=p,h[14]=M,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};ll.prototype.isMatrix4=!0;var Ve=ll,js=new tt,ai=new Ve,Gp=new tt(0,0,0),Vp=new tt(1,1,1),os=new tt,Ja=new tt,Hn=new tt,gu=new Ve,_u=new Yn,wi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],l=s[8],o=s[1],h=s[5],c=s[9],m=s[2],f=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(Pe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Pe(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(l,u),this._z=Math.atan2(o,h)):(this._y=Math.atan2(-m,r),this._z=0);break;case"ZXY":this._x=Math.asin(Pe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-m,u),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(o,r));break;case"ZYX":this._y=Math.asin(-Pe(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(o,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(Pe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-m,r)):(this._x=0,this._y=Math.atan2(l,u));break;case"XZY":this._z=Math.asin(-Pe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,h),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-c,u),this._y=0);break;default:Ae("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return gu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(gu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return _u.setFromEuler(this),this.setFromQuaternion(_u,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};wi.DEFAULT_ORDER="XYZ";var _r=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Hp=0,xu=new tt,Qs=new Yn,ki=new Ve,Ka=new tt,Xr=new tt,Wp=new tt,Xp=new Yn,yu=new tt(1,0,0),vu=new tt(0,1,0),Mu=new tt(0,0,1),Su={type:"added"},qp={type:"removed"},tr={type:"childadded",child:null},mc={type:"childremoved",child:null},gc=!0,_c=!0,sn=class i extends hi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Hp++}),this.uuid=zs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new tt,e=new wi,n=new Yn,s=new tt(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ve},normalMatrix:{value:new Ie}}),this.matrix=new Ve,this.matrixWorld=new Ve,this.matrixAutoUpdate=gc,this.matrixWorldAutoUpdate=_c,this.matrixWorldNeedsUpdate=!1,this.layers=new _r,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Qs.setFromAxisAngle(t,e),this.quaternion.multiply(Qs),this}rotateOnWorldAxis(t,e){return Qs.setFromAxisAngle(t,e),this.quaternion.premultiply(Qs),this}rotateX(t){return this.rotateOnAxis(yu,t)}rotateY(t){return this.rotateOnAxis(vu,t)}rotateZ(t){return this.rotateOnAxis(Mu,t)}translateOnAxis(t,e){return xu.copy(t).applyQuaternion(this.quaternion),this.position.add(xu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(yu,t)}translateY(t){return this.translateOnAxis(vu,t)}translateZ(t){return this.translateOnAxis(Mu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ki.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ka.copy(t):Ka.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Xr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ki.lookAt(Xr,Ka,this.up):ki.lookAt(Ka,Xr,this.up),this.quaternion.setFromRotationMatrix(ki),s&&(ki.extractRotation(s.matrixWorld),Qs.setFromRotationMatrix(ki),this.quaternion.premultiply(Qs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ee("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Su),tr.child=t,this.dispatchEvent(tr),tr.child=null):Ee("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(qp),mc.child=t,this.dispatchEvent(mc),mc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ki.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ki.multiply(t.parent.matrixWorld)),t.applyMatrix4(ki),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Su),tr.child=t,this.dispatchEvent(tr),tr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xr,t,Wp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xr,Xp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,o){return l[o.uuid]===void 0&&(l[o.uuid]=o.toJSON(t)),o.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let o=l.shapes;if(Array.isArray(o))for(let h=0,c=o.length;h<c;h++){let m=o[h];r(t.shapes,m)}else r(t.shapes,o)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let o=0,h=this.material.length;o<h;o++)l.push(r(t.materials,this.material[o]));s.material=l}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let o=this.animations[l];s.animations.push(r(t.animations,o))}}if(e){let l=a(t.geometries),o=a(t.materials),h=a(t.textures),c=a(t.images),m=a(t.shapes),f=a(t.skeletons),u=a(t.animations),p=a(t.nodes);l.length>0&&(n.geometries=l),o.length>0&&(n.materials=o),h.length>0&&(n.textures=h),c.length>0&&(n.images=c),m.length>0&&(n.shapes=m),f.length>0&&(n.skeletons=f),u.length>0&&(n.animations=u),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(l){let o=[];for(let h in l){let c=l[h];delete c.metadata,o.push(c)}return o}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Mi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),gc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Mi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),gc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Mi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),_c}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Mi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),_c=t}};sn.DEFAULT_UP=new tt(0,1,0);var Ps=class extends sn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Yp={type:"move"},xr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ps,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ps,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new tt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new tt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ps,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new tt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new tt,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,l=this._targetRay,o=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){a=!0;for(let M of t.hand.values()){let g=e.getJointPose(M,n),d=this._getHandJoint(h,M);g!==null&&(d.matrix.fromArray(g.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=g.radius),d.visible=g!==null}let c=h.joints["index-finger-tip"],m=h.joints["thumb-tip"],f=c.position.distanceTo(m.position),u=.02,p=.005;h.inputState.pinching&&f>u+p?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&f<=u-p&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else o!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:t,target:this})));l!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(Yp)))}return l!==null&&(l.visible=s!==null),o!==null&&(o.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ps;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Ff={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},oi={h:0,s:0,l:0},Es={h:0,s:0,l:0};function xc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var pe=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=cn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Oe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Oe.workingColorSpace){return this.r=t,this.g=e,this.b=n,Oe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Oe.workingColorSpace){if(t=yh(t,1),e=Pe(e,0,1),n=Pe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=xc(a,r,t+1/3),this.g=xc(a,r,t),this.b=xc(a,r,t-1/3)}return Oe.colorSpaceToWorking(this,s),this}setStyle(t,e=cn){function n(r){r!==void 0&&parseFloat(r)<1&&Ae("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],l=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ae("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Ae("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=cn){let n=Ff[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ae("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Wi(t.r),this.g=Wi(t.g),this.b=Wi(t.b),this}copyLinearToSRGB(t){return this.r=ur(t.r),this.g=ur(t.g),this.b=ur(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=cn){return Oe.workingToColorSpace(Mn.copy(this),t),Math.round(Pe(Mn.r*255,0,255))*65536+Math.round(Pe(Mn.g*255,0,255))*256+Math.round(Pe(Mn.b*255,0,255))}getHexString(t=cn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Oe.workingColorSpace){Oe.workingToColorSpace(Mn.copy(this),e);let n=Mn.r,s=Mn.g,r=Mn.b,a=Math.max(n,s,r),l=Math.min(n,s,r),o,h,c=(l+a)/2;if(l===a)o=0,h=0;else{let m=a-l;switch(h=c<=.5?m/(a+l):m/(2-a-l),a){case n:o=(s-r)/m+(s<r?6:0);break;case s:o=(r-n)/m+2;break;case r:o=(n-s)/m+4;break}o/=6}return t.h=o,t.s=h,t.l=c,t}getRGB(t,e=Oe.workingColorSpace){return Oe.workingToColorSpace(Mn.copy(this),e),t.r=Mn.r,t.g=Mn.g,t.b=Mn.b,t}getStyle(t=cn){Oe.workingToColorSpace(Mn.copy(this),t);let e=Mn.r,n=Mn.g,s=Mn.b;return t!==cn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(oi),this.setHSL(oi.h+t,oi.s+e,oi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(oi),t.getHSL(Es),oi.s===0&&(oi.h=Es.h),Es.s===0&&(Es.h=oi.h);let n=Qr(oi.h,Es.h,e),s=Qr(oi.s,Es.s,e),r=Qr(oi.l,Es.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Mn=new pe;pe.NAMES=Ff;var oa=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new pe(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},us=class extends sn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new wi,this.environmentIntensity=1,this.environmentRotation=new wi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},li=new tt,zi=new tt,yc=new tt,Gi=new tt,er=new tt,nr=new tt,bu=new tt,vc=new tt,Mc=new tt,Sc=new tt,bc=new Xe,wc=new Xe,Tc=new Xe,la=class i{constructor(t=new tt,e=new tt,n=new tt){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),li.subVectors(t,e),s.cross(li);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){li.subVectors(s,e),zi.subVectors(n,e),yc.subVectors(t,e);let a=li.dot(li),l=li.dot(zi),o=li.dot(yc),h=zi.dot(zi),c=zi.dot(yc),m=a*h-l*l;if(m===0)return r.set(0,0,0),null;let f=1/m,u=(h*o-l*c)*f,p=(a*c-l*o)*f;return r.set(1-u-p,p,u)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Gi)===null?!1:Gi.x>=0&&Gi.y>=0&&Gi.x+Gi.y<=1}static getInterpolation(t,e,n,s,r,a,l,o){return this.getBarycoord(t,e,n,s,Gi)===null?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(r,Gi.x),o.addScaledVector(a,Gi.y),o.addScaledVector(l,Gi.z),o)}static getInterpolatedAttribute(t,e,n,s,r,a){return bc.setScalar(0),wc.setScalar(0),Tc.setScalar(0),bc.fromBufferAttribute(t,e),wc.fromBufferAttribute(t,n),Tc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(bc,r.x),a.addScaledVector(wc,r.y),a.addScaledVector(Tc,r.z),a}static isFrontFacing(t,e,n,s){return li.subVectors(n,e),zi.subVectors(t,e),li.cross(zi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return li.subVectors(this.c,this.b),zi.subVectors(this.a,this.b),li.cross(zi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,l;er.subVectors(s,n),nr.subVectors(r,n),vc.subVectors(t,n);let o=er.dot(vc),h=nr.dot(vc);if(o<=0&&h<=0)return e.copy(n);Mc.subVectors(t,s);let c=er.dot(Mc),m=nr.dot(Mc);if(c>=0&&m<=c)return e.copy(s);let f=o*m-c*h;if(f<=0&&o>=0&&c<=0&&o-c>0)return a=o/(o-c),e.copy(n).addScaledVector(er,a);Sc.subVectors(t,r);let u=er.dot(Sc),p=nr.dot(Sc);if(p>=0&&u<=p)return e.copy(r);let M=u*h-o*p;if(M<=0&&h>=0&&p<=0)return l=h/(h-p),e.copy(n).addScaledVector(nr,l);let g=c*p-u*m;if(g<=0&&m-c>=0&&u-p>=0)return bu.subVectors(r,s),l=(m-c)/(m-c+(u-p)),e.copy(s).addScaledVector(bu,l);let d=1/(g+M+f);return a=M*d,l=f*d,e.copy(n).addScaledVector(er,a).addScaledVector(nr,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ti=class{constructor(t=new tt(1/0,1/0,1/0),e=new tt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ci.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ci.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ci.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,l=r.count;a<l;a++)t.isMesh===!0?t.getVertexPosition(a,ci):ci.fromBufferAttribute(r,a),ci.applyMatrix4(t.matrixWorld),this.expandByPoint(ci);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ja.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ja.copy(n.boundingBox)),ja.applyMatrix4(t.matrixWorld),this.union(ja)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,ci),ci.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(qr),Qa.subVectors(this.max,qr),ir.subVectors(t.a,qr),sr.subVectors(t.b,qr),rr.subVectors(t.c,qr),!Ec($p,ir,sr,rr,Qa)))return!1;ls.subVectors(sr,ir),cs.subVectors(rr,sr),As.subVectors(ir,rr);let e=[0,-ls.z,ls.y,0,-cs.z,cs.y,0,-As.z,As.y,ls.z,0,-ls.x,cs.z,0,-cs.x,As.z,0,-As.x,-ls.y,ls.x,0,-cs.y,cs.x,0,-As.y,As.x,0];return Ec(e,ir,sr,rr,Qa)?(to.crossVectors(ls,cs),e=[to.x,to.y,to.z],Ec(e,ir,sr,rr,Qa)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ci).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ci).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Vi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Vi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Vi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Vi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Vi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Vi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Vi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Vi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Vi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Vi=[new tt,new tt,new tt,new tt,new tt,new tt,new tt,new tt],ci=new tt,ja=new Ti,ir=new tt,sr=new tt,rr=new tt,ls=new tt,cs=new tt,As=new tt,qr=new tt,Qa=new tt,to=new tt,Rs=new tt,$p=[1,0,0,0,1,0,0,0,1];function Ec(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Rs.fromArray(i,r);let l=s.x*Math.abs(Rs.x)+s.y*Math.abs(Rs.y)+s.z*Math.abs(Rs.z),o=t.dot(Rs),h=e.dot(Rs),c=n.dot(Rs);if(Math.max(-Math.max(o,h,c),Math.min(o,h,c))>l)return!1}return!0}var on=new tt,eo=new Qt,Zp=0,qn=class extends hi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Zp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Cf,this.updateRanges=[],this.gpuType=Pn,this.version=0,this._normalizationScale=t!==void 0?vh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)eo.fromBufferAttribute(this,e),eo.applyMatrix3(t),this.setXY(e,eo.x,eo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.applyMatrix3(t),this.setXYZ(e,on.x,on.y,on.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.applyMatrix4(t),this.setXYZ(e,on.x,on.y,on.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.applyNormalMatrix(t),this.setXYZ(e,on.x,on.y,on.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.transformDirection(t),this.setXYZ(e,on.x,on.y,on.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Nf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Uf(t,this.array)}};var yr=class extends qn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var vr=class extends qn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var we=class extends qn{constructor(t,e,n){super(new Float32Array(t),e,n)}},Jp=new Ti,Yr=new tt,Ac=new tt,qi=class{constructor(t=new tt,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Jp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Yr.subVectors(t,this.center);let e=Yr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Yr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ac.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Yr.copy(t.center).add(Ac)),this.expandByPoint(Yr.copy(t.center).sub(Ac))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Kp=0,ei=new Ve,Rc=new sn,ar=new tt,Wn=new Ti,$r=new Ti,xi=new tt,no=new tt,io=new tt,Ye=class i extends hi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Kp++}),this.uuid=zs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(vp(t)?vr:yr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ie().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ei.makeRotationFromQuaternion(t),this.applyMatrix4(ei),this}rotateX(t){return ei.makeRotationX(t),this.applyMatrix4(ei),this}rotateY(t){return ei.makeRotationY(t),this.applyMatrix4(ei),this}rotateZ(t){return ei.makeRotationZ(t),this.applyMatrix4(ei),this}translate(t,e,n){return ei.makeTranslation(t,e,n),this.applyMatrix4(ei),this}scale(t,e,n){return ei.makeScale(t,e,n),this.applyMatrix4(ei),this}lookAt(t){return Rc.lookAt(t),Rc.updateMatrix(),this.applyMatrix4(Rc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ar).negate(),this.translate(ar.x,ar.y,ar.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new we(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ae("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ti);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ee("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new tt(-1/0,-1/0,-1/0),new tt(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Wn.setFromBufferAttribute(r),this.morphTargetsRelative?(no.addVectors(this.boundingBox.min,Wn.min),io.addVectors(this.boundingBox.max,Wn.max),this.boundingBox.expandByPoint(no),this.boundingBox.expandByPoint(io)):(this.boundingBox.expandByPoint(Wn.min),this.boundingBox.expandByPoint(Wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ee('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ee("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new tt,1/0);return}if(t){let n=this.boundingSphere.center;if(Wn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let l=e[r];$r.setFromBufferAttribute(l),this.morphTargetsRelative?(no.addVectors(Wn.min,$r.min),io.addVectors(Wn.max,$r.max),Wn.expandByPoint(no),Wn.expandByPoint(io)):(Wn.expandByPoint($r.min),Wn.expandByPoint($r.max))}Wn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)xi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(xi));if(e)for(let r=0,a=e.length;r<a;r++){let l=e[r],o=this.morphTargetsRelative;for(let h=0,c=l.count;h<c;h++)xi.fromBufferAttribute(l,h),o&&(ar.fromBufferAttribute(t,h),xi.add(ar)),s=Math.max(s,n.distanceToSquared(xi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ee('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ee("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new qn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let l=[],o=[],h=new Uint8Array(n.count);for(let L=0;L<n.count;L++)l[L]=new tt,o[L]=new tt;let c=new tt,m=new tt,f=new tt,u=new Qt,p=new Qt,M=new Qt,g=new tt,d=new tt;function x(L,P,Q){h[L]=h[P]=h[Q]=1,c.fromBufferAttribute(n,L),m.fromBufferAttribute(n,P),f.fromBufferAttribute(n,Q),u.fromBufferAttribute(r,L),p.fromBufferAttribute(r,P),M.fromBufferAttribute(r,Q),m.sub(c),f.sub(c),p.sub(u),M.sub(u);let j=1/(p.x*M.y-M.x*p.y);isFinite(j)&&(g.copy(m).multiplyScalar(M.y).addScaledVector(f,-p.y).multiplyScalar(j),d.copy(f).multiplyScalar(p.x).addScaledVector(m,-M.x).multiplyScalar(j),l[L].add(g),l[P].add(g),l[Q].add(g),o[L].add(d),o[P].add(d),o[Q].add(d))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let L=0,P=S.length;L<P;++L){let Q=S[L],j=Q.start,R=Q.count;for(let F=j,V=Math.min(t.count,j+R);F<V;F+=3)x(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let y=new tt,E=new tt,b=new tt,_=new tt;function v(L){b.fromBufferAttribute(s,L),_.copy(b);let P=l[L];y.copy(P),y.sub(b.multiplyScalar(b.dot(P))).normalize(),y.lengthSq()===0&&(Math.abs(_.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(_,y).normalize()),E.crossVectors(_,P);let j=E.dot(o[L])<0?-1:1;a.setXYZW(L,y.x,y.y,y.z,j)}for(let L=0,P=n.count;L<P;++L)h[L]&&v(L);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new qn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,u=n.count;f<u;f++)n.setXYZ(f,0,0,0);let s=new tt,r=new tt,a=new tt,l=new tt,o=new tt,h=new tt,c=new tt,m=new tt;if(t)for(let f=0,u=t.count;f<u;f+=3){let p=t.getX(f+0),M=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,M),a.fromBufferAttribute(e,g),c.subVectors(a,r),m.subVectors(s,r),c.cross(m),l.fromBufferAttribute(n,p),o.fromBufferAttribute(n,M),h.fromBufferAttribute(n,g),l.add(c),o.add(c),h.add(c),n.setXYZ(p,l.x,l.y,l.z),n.setXYZ(M,o.x,o.y,o.z),n.setXYZ(g,h.x,h.y,h.z)}else for(let f=0,u=e.count;f<u;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),c.subVectors(a,r),m.subVectors(s,r),c.cross(m),n.setXYZ(f+0,c.x,c.y,c.z),n.setXYZ(f+1,c.x,c.y,c.z),n.setXYZ(f+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)xi.fromBufferAttribute(t,e),xi.normalize(),t.setXYZ(e,xi.x,xi.y,xi.z)}toNonIndexed(){function t(l,o){let h=l.array,c=l.itemSize,m=l.normalized,f=new h.constructor(o.length*c),u=0,p=0;for(let M=0,g=o.length;M<g;M++){l.isInterleavedBufferAttribute?u=o[M]*l.data.stride+l.offset:u=o[M]*c;for(let d=0;d<c;d++)f[p++]=h[u++]}return new qn(f,c,m)}if(this.index===null)return Ae("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let l in s){let o=s[l],h=t(o,n);e.setAttribute(l,h)}let r=this.morphAttributes;for(let l in r){let o=[],h=r[l];for(let c=0,m=h.length;c<m;c++){let f=h[c],u=t(f,n);o.push(u)}e.morphAttributes[l]=o}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,o=a.length;l<o;l++){let h=a[l];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let h in o)o[h]!==void 0&&(t[h]=o[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let o in n){let h=n[o];t.data.attributes[o]=h.toJSON(t.data)}let s={},r=!1;for(let o in this.morphAttributes){let h=this.morphAttributes[o],c=[];for(let m=0,f=h.length;m<f;m++){let u=h[m];c.push(u.toJSON(t.data))}c.length>0&&(s[o]=c,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let h in s){let c=s[h];this.setAttribute(h,c.clone(e))}let r=t.morphAttributes;for(let h in r){let c=[],m=r[h];for(let f=0,u=m.length;f<u;f++)c.push(m[f].clone(e));this.morphAttributes[h]=c}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let h=0,c=a.length;h<c;h++){let m=a[h];this.addGroup(m.start,m.count,m.materialIndex)}let l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());let o=t.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Cc=new tt,jp=new tt,Qp=new Ie,Xn=class{constructor(t=new tt(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Cc.subVectors(n,e).cross(jp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Cc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Qp.getNormalMatrix(t),s=this.coplanarPoint(Cc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},tm=0,Ei=class extends hi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:tm++}),this.uuid=zs(),this.name="",this.type="Material",this.blending=Ir,this.side=vs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=jc,this.blendDst=Qc,this.blendEquation=Os,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new pe(0,0,0),this.blendAlpha=0,this.depthFunc=fr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=bf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ro,this.stencilZFail=Ro,this.stencilZPass=Ro,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Ae(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ae(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let l in r){let o=r[l];delete o.metadata,a.push(o)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new pe().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Xn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Qt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Qt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Hi=new tt,Ic=new tt,so=new tt,ro=new tt,fs=class{constructor(t=new tt,e=new tt(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Hi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Hi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Hi.copy(this.origin).addScaledVector(this.direction,e),Hi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ic.copy(t).add(e).multiplyScalar(.5),so.copy(e).sub(t).normalize(),ro.copy(this.origin).sub(Ic);let r=t.distanceTo(e)*.5,a=-this.direction.dot(so),l=ro.dot(this.direction),o=-ro.dot(so),h=ro.lengthSq(),c=Math.abs(1-a*a),m,f,u,p;if(c>0)if(m=a*o-l,f=a*l-o,p=r*c,m>=0)if(f>=-p)if(f<=p){let M=1/c;m*=M,f*=M,u=m*(m+a*f+2*l)+f*(a*m+f+2*o)+h}else f=r,m=Math.max(0,-(a*f+l)),u=-m*m+f*(f+2*o)+h;else f=-r,m=Math.max(0,-(a*f+l)),u=-m*m+f*(f+2*o)+h;else f<=-p?(m=Math.max(0,-(-a*r+l)),f=m>0?-r:Math.min(Math.max(-r,-o),r),u=-m*m+f*(f+2*o)+h):f<=p?(m=0,f=Math.min(Math.max(-r,-o),r),u=f*(f+2*o)+h):(m=Math.max(0,-(a*r+l)),f=m>0?r:Math.min(Math.max(-r,-o),r),u=-m*m+f*(f+2*o)+h);else f=a>0?-r:r,m=Math.max(0,-(a*f+l)),u=-m*m+f*(f+2*o)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,m),s&&s.copy(Ic).addScaledVector(so,f),u}intersectSphere(t,e){if(t.radius<0)return null;Hi.subVectors(t.center,this.origin);let n=Hi.dot(this.direction),s=Hi.dot(Hi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),l=n-a,o=n+a;return o<0?null:l<0?this.at(o,e):this.at(l,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,l,o,h=1/this.direction.x,c=1/this.direction.y,m=1/this.direction.z,f=this.origin;return h>=0?(n=(t.min.x-f.x)*h,s=(t.max.x-f.x)*h):(n=(t.max.x-f.x)*h,s=(t.min.x-f.x)*h),c>=0?(r=(t.min.y-f.y)*c,a=(t.max.y-f.y)*c):(r=(t.max.y-f.y)*c,a=(t.min.y-f.y)*c),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),m>=0?(l=(t.min.z-f.z)*m,o=(t.max.z-f.z)*m):(l=(t.max.z-f.z)*m,o=(t.min.z-f.z)*m),n>o||l>s)||((l>n||n!==n)&&(n=l),(o<s||s!==s)&&(s=o),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Hi)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,l=this.direction,o=l.x,h=l.y,c=l.z,m=t.x-a.x,f=t.y-a.y,u=t.z-a.z,p=e.x-a.x,M=e.y-a.y,g=e.z-a.z,d=n.x-a.x,x=n.y-a.y,S=n.z-a.z,y=Math.abs(o),E=Math.abs(h),b=Math.abs(c),_,v,L,P,Q,j,R,F,V,N,I,k;if(y>=E&&y>=b?(L=o,j=m,V=p,k=d,o>=0?(_=h,v=c,P=f,Q=u,R=M,F=g,N=x,I=S):(_=c,v=h,P=u,Q=f,R=g,F=M,N=S,I=x)):E>=b?(L=h,j=f,V=M,k=x,h>=0?(_=c,v=o,P=u,Q=m,R=g,F=p,N=S,I=d):(_=o,v=c,P=m,Q=u,R=p,F=g,N=d,I=S)):(L=c,j=u,V=g,k=S,c>=0?(_=o,v=h,P=m,Q=f,R=p,F=M,N=d,I=x):(_=h,v=o,P=f,Q=m,R=M,F=p,N=x,I=d)),L===0)return null;let D=_/L,U=v/L,W=1/L,Z=P-D*j,ft=Q-U*j,X=R-D*V,nt=F-U*V,ot=N-D*k,$=I-U*k,J=ot*nt-$*X,ut=Z*$-ft*ot,wt=X*ft-nt*Z;if(s){if(J<0||ut<0||wt<0)return null}else if((J<0||ut<0||wt<0)&&(J>0||ut>0||wt>0))return null;let Y=J+ut+wt;if(Y===0)return null;let O=W*(J*j+ut*V+wt*k);return(Y>0?O<0:O>0)?null:this.at(O/Y,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Sn=class extends Ei{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wi,this.combine=cl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},wu=new Ve,Cs=new fs,ao=new qi,Tu=new tt,oo=new tt,lo=new tt,co=new tt,Eu=new tt,Au=new tt,Ru=new tt,ho=new Qt,uo=new Qt,fo=new Qt,Pc=new Xe,po=new Xe,Cu=new tt,mo=new tt,le=class extends sn{constructor(t=new Ye,e=new Sn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],l=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(a&&o){po.setScalar(0);for(let h=0,c=a.length;h<c;h++){let m=o[h];m!==0&&(Pc.fromBufferAttribute(a[h],e),l?po.addScaledVector(Pc,m):po.addScaledVector(Pc.sub(n),m))}n.add(po)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ao.copy(n.boundingSphere),ao.applyMatrix4(r),Cs.copy(t.ray).recast(t.near),!(ao.containsPoint(Cs.origin)===!1&&(Cs.intersectSphere(ao,Tu)===null||Cs.origin.distanceToSquared(Tu)>(t.far-t.near)**2))&&(wu.copy(r).invert(),Cs.copy(t.ray).applyMatrix4(wu),!(n.boundingBox!==null&&Cs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Cs)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,l=r.index,o=r.attributes.position,h=r.attributes.uv,c=r.attributes.uv1,m=r.attributes.normal,f=r.groups,u=r.drawRange;if(l!==null)if(Array.isArray(a))for(let p=0,M=f.length;p<M;p++){let g=f[p],d=a[g.materialIndex],x=Math.max(g.start,u.start),S=Math.min(l.count,Math.min(g.start+g.count,u.start+u.count));for(let y=x,E=S;y<E;y+=3){let b=l.getX(y),_=l.getX(y+1),v=l.getX(y+2);s=go(this,d,t,n,h,c,m,b,_,v),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,u.start),M=Math.min(l.count,u.start+u.count);for(let g=p,d=M;g<d;g+=3){let x=l.getX(g),S=l.getX(g+1),y=l.getX(g+2);s=go(this,a,t,n,h,c,m,x,S,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(o!==void 0)if(Array.isArray(a))for(let p=0,M=f.length;p<M;p++){let g=f[p],d=a[g.materialIndex],x=Math.max(g.start,u.start),S=Math.min(o.count,Math.min(g.start+g.count,u.start+u.count));for(let y=x,E=S;y<E;y+=3){let b=y,_=y+1,v=y+2;s=go(this,d,t,n,h,c,m,b,_,v),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,u.start),M=Math.min(o.count,u.start+u.count);for(let g=p,d=M;g<d;g+=3){let x=g,S=g+1,y=g+2;s=go(this,a,t,n,h,c,m,x,S,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function em(i,t,e,n,s,r,a,l){let o;if(t.side===hn?o=n.intersectTriangle(a,r,s,!0,l):o=n.intersectTriangle(s,r,a,t.side===vs,l),o===null)return null;mo.copy(l),mo.applyMatrix4(i.matrixWorld);let h=e.ray.origin.distanceTo(mo);return h<e.near||h>e.far?null:{distance:h,point:mo.clone(),object:i}}function go(i,t,e,n,s,r,a,l,o,h){i.getVertexAttribute("position",l,oo),i.getVertexAttribute("position",o,lo),i.getVertexAttribute("position",h,co);let c=em(i,t,e,n,oo,lo,co,Cu);if(c){let m=new tt;la.getBarycoord(Cu,oo,lo,co,m),s&&(i.getVertexAttribute("uv",l,ho),i.getVertexAttribute("uv",o,uo),i.getVertexAttribute("uv",h,fo),c.uv=new Qt().addScaledVector(ho,m.x).addScaledVector(uo,m.y).addScaledVector(fo,m.z)),r&&(i.getVertexAttribute("uv1",l,ho),i.getVertexAttribute("uv1",o,uo),i.getVertexAttribute("uv1",h,fo),c.uv1=new Qt().addScaledVector(ho,m.x).addScaledVector(uo,m.y).addScaledVector(fo,m.z)),a&&(i.getVertexAttribute("normal",l,Eu),i.getVertexAttribute("normal",o,Au),i.getVertexAttribute("normal",h,Ru),c.normal=new tt().addScaledVector(Eu,m.x).addScaledVector(Au,m.y).addScaledVector(Ru,m.z),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));let f={a:l,b:o,c:h,normal:new tt,materialIndex:0};la.getNormal(oo,lo,co,f.normal),c.face=f,c.barycoord=m}return c}var ca=class extends Cn{constructor(t=null,e=1,n=1,s,r,a,l,o,h=nn,c=nn,m,f){super(null,a,l,o,h,c,s,r,m,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Mr=class extends qn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},or=new Ve,Iu=new Ve,_o=[],Pu=new Ti,nm=new Ve,Zr=new le,Jr=new qi,gn=class extends le{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Mr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,nm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ti),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,or),Pu.copy(t.boundingBox).applyMatrix4(or),this.boundingBox.union(Pu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new qi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,or),Jr.copy(t.boundingSphere).applyMatrix4(or),this.boundingSphere.union(Jr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let l=0;l<n.length;l++)n[l]=s[a+l]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Zr.geometry=this.geometry,Zr.material=this.material,Zr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Jr.copy(this.boundingSphere),Jr.applyMatrix4(n),t.ray.intersectsSphere(Jr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,or),Iu.multiplyMatrices(n,or),Zr.matrixWorld=Iu,Zr.raycast(t,_o);for(let a=0,l=_o.length;a<l;a++){let o=_o[a];o.instanceId=r,o.object=this,e.push(o)}_o.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Mr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ca(new Float32Array(s*this.count),s,this.count,pl,Pn));let r=this.morphTexture.source.data.data,a=0;for(let h=0;h<n.length;h++)a+=n[h];let l=this.geometry.morphTargetsRelative?1:1-a,o=s*t;return r[o]=l,r.set(n,o+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Is=new qi,im=new Qt(.5,.5),xo=new tt,ds=class{constructor(t=new Xn,e=new Xn,n=new Xn,s=new Xn,r=new Xn,a=new Xn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ni,n=!1){let s=this.planes,r=t.elements,a=r[0],l=r[1],o=r[2],h=r[3],c=r[4],m=r[5],f=r[6],u=r[7],p=r[8],M=r[9],g=r[10],d=r[11],x=r[12],S=r[13],y=r[14],E=r[15];if(s[0].setComponents(h-a,u-c,d-p,E-x).normalize(),s[1].setComponents(h+a,u+c,d+p,E+x).normalize(),s[2].setComponents(h+l,u+m,d+M,E+S).normalize(),s[3].setComponents(h-l,u-m,d-M,E-S).normalize(),n)s[4].setComponents(o,f,g,y).normalize(),s[5].setComponents(h-o,u-f,d-g,E-y).normalize();else if(s[4].setComponents(h-o,u-f,d-g,E-y).normalize(),e===ni)s[5].setComponents(h+o,u+f,d+g,E+y).normalize();else if(e===dr)s[5].setComponents(o,f,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Is.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Is.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Is)}intersectsSprite(t){Is.center.set(0,0,0);let e=im.distanceTo(t.center);return Is.radius=.7071067811865476+e,Is.applyMatrix4(t.matrixWorld),this.intersectsSphere(Is)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(xo.x=s.normal.x>0?t.max.x:t.min.x,xo.y=s.normal.y>0?t.max.y:t.min.y,xo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(xo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Lu=new Ve,Go=class i{constructor(){this.coordinateSystem=ni,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Lu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ds),n[s].setFromProjectionMatrix(Lu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ds),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Ai=class extends Ei{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new pe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Du=new Ve,zc=new fs,yo=new qi,vo=new tt,Yi=class extends sn{constructor(t=new Ye,e=new Ai){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),yo.copy(n.boundingSphere),yo.applyMatrix4(s),yo.radius+=r,t.ray.intersectsSphere(yo)===!1)return;Du.copy(s).invert(),zc.copy(t.ray).applyMatrix4(Du);let l=r/s.getMaxScaleOnAxis(),o=l*l,h=n.index,m=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),u=Math.min(h.count,a.start+a.count);for(let p=f,M=u;p<M;p++){let g=h.getX(p);vo.fromBufferAttribute(m,g),Nu(vo,g,o,s,t,e,this)}}else{let f=Math.max(0,a.start),u=Math.min(m.count,a.start+a.count);for(let p=f,M=u;p<M;p++)vo.fromBufferAttribute(m,p),Nu(vo,p,o,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function Nu(i,t,e,n,s,r,a){let l=zc.distanceSqToPoint(i);if(l<e){let o=new tt;zc.closestPointToPoint(i,o),o.applyMatrix4(n);let h=s.ray.origin.distanceTo(o);if(h<s.near||h>s.far)return;r.push({distance:h,distanceToRay:Math.sqrt(l),point:o,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var ha=class extends Cn{constructor(t=[],e=Zi,n,s,r,a,l,o,h,c){super(t,e,n,s,r,a,l,o,h,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ri=class extends Cn{constructor(t,e,n,s,r,a,l,o,h){super(t,e,n,s,r,a,l,o,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var $i=class extends Cn{constructor(t,e,n=fi,s,r,a,l=nn,o=nn,h,c=bi,m=1){if(c!==bi&&c!==Di)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:m};super(f,s,r,a,l,o,c,n,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new gr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ua=class extends $i{constructor(t,e=fi,n=Zi,s,r,a=nn,l=nn,o,h=bi){let c={width:t,height:t,depth:1},m=[c,c,c,c,c,c];super(t,t,e,n,s,r,a,l,o,h),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},fa=class extends Cn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},_n=class i extends Ye{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let l=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let o=[],h=[],c=[],m=[],f=0,u=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,s,a,2),p("x","z","y",1,-1,t,n,-e,s,a,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(o),this.setAttribute("position",new we(h,3)),this.setAttribute("normal",new we(c,3)),this.setAttribute("uv",new we(m,2));function p(M,g,d,x,S,y,E,b,_,v,L){let P=y/_,Q=E/v,j=y/2,R=E/2,F=b/2,V=_+1,N=v+1,I=0,k=0,D=new tt;for(let U=0;U<N;U++){let W=U*Q-R;for(let Z=0;Z<V;Z++){let ft=Z*P-j;D[M]=ft*x,D[g]=W*S,D[d]=F,h.push(D.x,D.y,D.z),D[M]=0,D[g]=0,D[d]=b>0?1:-1,c.push(D.x,D.y,D.z),m.push(Z/_),m.push(1-U/v),I+=1}}for(let U=0;U<v;U++)for(let W=0;W<_;W++){let Z=f+W+V*U,ft=f+W+V*(U+1),X=f+(W+1)+V*(U+1),nt=f+(W+1)+V*U;o.push(Z,ft,nt),o.push(ft,X,nt),k+=6}l.addGroup(u,k,L),u+=k,f+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Ke=class i extends Ye{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,l=0,o=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:l,thetaLength:o};let h=this;s=Math.floor(s),r=Math.floor(r);let c=[],m=[],f=[],u=[],p=0,M=[],g=n/2,d=0;x(),a===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(c),this.setAttribute("position",new we(m,3)),this.setAttribute("normal",new we(f,3)),this.setAttribute("uv",new we(u,2));function x(){let y=new tt,E=new tt,b=0,_=(e-t)/n;for(let v=0;v<=r;v++){let L=[],P=v/r,Q=P*(e-t)+t;for(let j=0;j<=s;j++){let R=j/s,F=R*o+l,V=Math.sin(F),N=Math.cos(F);E.x=Q*V,E.y=-P*n+g,E.z=Q*N,m.push(E.x,E.y,E.z),y.set(V,_,N).normalize(),f.push(y.x,y.y,y.z),u.push(R,1-P),L.push(p++)}M.push(L)}for(let v=0;v<s;v++)for(let L=0;L<r;L++){let P=M[L][v],Q=M[L+1][v],j=M[L+1][v+1],R=M[L][v+1];(t>0||L!==0)&&(c.push(P,Q,R),b+=3),(e>0||L!==r-1)&&(c.push(Q,j,R),b+=3)}h.addGroup(d,b,0),d+=b}function S(y){let E=p,b=new Qt,_=new tt,v=0,L=y===!0?t:e,P=y===!0?1:-1;for(let j=1;j<=s;j++)m.push(0,g*P,0),f.push(0,P,0),u.push(.5,.5),p++;let Q=p;for(let j=0;j<=s;j++){let F=j/s*o+l,V=Math.cos(F),N=Math.sin(F);_.x=L*N,_.y=g*P,_.z=L*V,m.push(_.x,_.y,_.z),f.push(0,P,0),b.x=V*.5+.5,b.y=N*.5*P+.5,u.push(b.x,b.y),p++}for(let j=0;j<s;j++){let R=E+j,F=Q+j;y===!0?c.push(F,F+1,R):c.push(F+1,F,R),v+=3}h.addGroup(d,v,y===!0?1:2),d+=v}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},xn=class i extends Ke{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,l=Math.PI*2){super(0,t,e,n,s,r,a,l),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:l}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Vo=class i extends Ye{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];l(s),h(n),c(),this.setAttribute("position",new we(r,3)),this.setAttribute("normal",new we(r.slice(),3)),this.setAttribute("uv",new we(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function l(x){let S=new tt,y=new tt,E=new tt;for(let b=0;b<e.length;b+=3)u(e[b+0],S),u(e[b+1],y),u(e[b+2],E),o(S,y,E,x)}function o(x,S,y,E){let b=E+1,_=[];for(let v=0;v<=b;v++){_[v]=[];let L=x.clone().lerp(y,v/b),P=S.clone().lerp(y,v/b),Q=b-v;for(let j=0;j<=Q;j++)j===0&&v===b?_[v][j]=L:_[v][j]=L.clone().lerp(P,j/Q)}for(let v=0;v<b;v++)for(let L=0;L<2*(b-v)-1;L++){let P=Math.floor(L/2);L%2===0?(f(_[v][P+1]),f(_[v+1][P]),f(_[v][P])):(f(_[v][P+1]),f(_[v+1][P+1]),f(_[v+1][P]))}}function h(x){let S=new tt;for(let y=0;y<r.length;y+=3)S.x=r[y+0],S.y=r[y+1],S.z=r[y+2],S.normalize().multiplyScalar(x),r[y+0]=S.x,r[y+1]=S.y,r[y+2]=S.z}function c(){let x=new tt;for(let S=0;S<r.length;S+=3){x.x=r[S+0],x.y=r[S+1],x.z=r[S+2];let y=g(x)/2/Math.PI+.5,E=d(x)/Math.PI+.5;a.push(y,1-E)}p(),m()}function m(){for(let x=0;x<a.length;x+=6){let S=a[x+0],y=a[x+2],E=a[x+4],b=Math.max(S,y,E),_=Math.min(S,y,E);b>.9&&_<.1&&(S<.2&&(a[x+0]+=1),y<.2&&(a[x+2]+=1),E<.2&&(a[x+4]+=1))}}function f(x){r.push(x.x,x.y,x.z)}function u(x,S){let y=x*3;S.x=t[y+0],S.y=t[y+1],S.z=t[y+2]}function p(){let x=new tt,S=new tt,y=new tt,E=new tt,b=new Qt,_=new Qt,v=new Qt;for(let L=0,P=0;L<r.length;L+=9,P+=6){x.set(r[L+0],r[L+1],r[L+2]),S.set(r[L+3],r[L+4],r[L+5]),y.set(r[L+6],r[L+7],r[L+8]),b.set(a[P+0],a[P+1]),_.set(a[P+2],a[P+3]),v.set(a[P+4],a[P+5]),E.copy(x).add(S).add(y).divideScalar(3);let Q=g(E);M(b,P+0,x,Q),M(_,P+2,S,Q),M(v,P+4,y,Q)}}function M(x,S,y,E){E<0&&x.x===1&&(a[S]=x.x-1),y.x===0&&y.z===0&&(a[S]=E/2/Math.PI+.5)}function g(x){return Math.atan2(x.z,-x.x)}function d(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Zn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ae("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let l=0,o=r-1,h;for(;l<=o;)if(s=Math.floor(l+(o-l)/2),h=n[s]-a,h<0)l=s+1;else if(h>0)o=s-1;else{o=s;break}if(s=o,n[s]===a)return s/(r-1);let c=n[s],f=n[s+1]-c,u=(a-c)/f;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),l=this.getPoint(r),o=e||(a.isVector2?new Qt:new tt);return o.copy(l).sub(a).normalize(),o}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new tt,s=[],r=[],a=[],l=new tt,o=new Ve;for(let u=0;u<=t;u++){let p=u/t;s[u]=this.getTangentAt(p,new tt)}r[0]=new tt,a[0]=new tt;let h=Number.MAX_VALUE,c=Math.abs(s[0].x),m=Math.abs(s[0].y),f=Math.abs(s[0].z);c<=h&&(h=c,n.set(1,0,0)),m<=h&&(h=m,n.set(0,1,0)),f<=h&&n.set(0,0,1),l.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],l),a[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),a[u]=a[u-1].clone(),l.crossVectors(s[u-1],s[u]),l.length()>Number.EPSILON){l.normalize();let p=Math.acos(Pe(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(o.makeRotationAxis(l,p))}a[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(Pe(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(l.crossVectors(r[0],r[t]))>0&&(u=-u);for(let p=1;p<=t;p++)r[p].applyMatrix4(o.makeRotationAxis(s[p],u*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Sr=class extends Zn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,l=!1,o=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=l,this.aRotation=o}getPoint(t,e=new Qt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let l=this.aStartAngle+t*r,o=this.aX+this.xRadius*Math.cos(l),h=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){let c=Math.cos(this.aRotation),m=Math.sin(this.aRotation),f=o-this.aX,u=h-this.aY;o=f*c-u*m+this.aX,h=f*m+u*c+this.aY}return n.set(o,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ho=class extends Sr{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Mh(){let i=0,t=0,e=0,n=0;function s(r,a,l,o){i=r,t=l,e=-3*r+3*a-2*l-o,n=2*r-2*a+l+o}return{initCatmullRom:function(r,a,l,o,h){s(a,l,h*(l-r),h*(o-a))},initNonuniformCatmullRom:function(r,a,l,o,h,c,m){let f=(a-r)/h-(l-r)/(h+c)+(l-a)/c,u=(l-a)/c-(o-a)/(c+m)+(o-l)/m;f*=c,u*=c,s(a,l,f,u)},calc:function(r){let a=r*r,l=a*r;return i+t*r+e*a+n*l}}}var Uu=new tt,Fu=new tt,Lc=new Mh,Dc=new Mh,Nc=new Mh,ps=class extends Zn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new tt){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,l=Math.floor(a),o=a-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/r)+1)*r:o===0&&l===r-1&&(l=r-2,o=1);let h,c;this.closed||l>0?h=s[(l-1)%r]:(Fu.subVectors(s[0],s[1]).add(s[0]),h=Fu);let m=s[l%r],f=s[(l+1)%r];if(this.closed||l+2<r?c=s[(l+2)%r]:(Uu.subVectors(s[r-1],s[r-2]).add(s[r-1]),c=Uu),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,p=Math.pow(h.distanceToSquared(m),u),M=Math.pow(m.distanceToSquared(f),u),g=Math.pow(f.distanceToSquared(c),u);M<1e-4&&(M=1),p<1e-4&&(p=M),g<1e-4&&(g=M),Lc.initNonuniformCatmullRom(h.x,m.x,f.x,c.x,p,M,g),Dc.initNonuniformCatmullRom(h.y,m.y,f.y,c.y,p,M,g),Nc.initNonuniformCatmullRom(h.z,m.z,f.z,c.z,p,M,g)}else this.curveType==="catmullrom"&&(Lc.initCatmullRom(h.x,m.x,f.x,c.x,this.tension),Dc.initCatmullRom(h.y,m.y,f.y,c.y,this.tension),Nc.initCatmullRom(h.z,m.z,f.z,c.z,this.tension));return n.set(Lc.calc(o),Dc.calc(o),Nc.calc(o)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new tt().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Ou(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,l=i*i,o=i*l;return(2*e-2*n+r+a)*o+(-3*e+3*n-2*r-a)*l+r*i+e}function sm(i,t){let e=1-i;return e*e*t}function rm(i,t){return 2*(1-i)*i*t}function am(i,t){return i*i*t}function ta(i,t,e,n){return sm(i,t)+rm(i,e)+am(i,n)}function om(i,t){let e=1-i;return e*e*e*t}function lm(i,t){let e=1-i;return 3*e*e*i*t}function cm(i,t){return 3*(1-i)*i*i*t}function hm(i,t){return i*i*i*t}function ea(i,t,e,n,s){return om(i,t)+lm(i,e)+cm(i,n)+hm(i,s)}var da=class extends Zn{constructor(t=new Qt,e=new Qt,n=new Qt,s=new Qt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Qt){let n=e,s=this.v0,r=this.v1,a=this.v2,l=this.v3;return n.set(ea(t,s.x,r.x,a.x,l.x),ea(t,s.y,r.y,a.y,l.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Wo=class extends Zn{constructor(t=new tt,e=new tt,n=new tt,s=new tt){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new tt){let n=e,s=this.v0,r=this.v1,a=this.v2,l=this.v3;return n.set(ea(t,s.x,r.x,a.x,l.x),ea(t,s.y,r.y,a.y,l.y),ea(t,s.z,r.z,a.z,l.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},pa=class extends Zn{constructor(t=new Qt,e=new Qt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Qt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Qt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Xo=class extends Zn{constructor(t=new tt,e=new tt){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new tt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new tt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ma=class extends Zn{constructor(t=new Qt,e=new Qt,n=new Qt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Qt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(ta(t,s.x,r.x,a.x),ta(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ga=class extends Zn{constructor(t=new tt,e=new tt,n=new tt){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new tt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(ta(t,s.x,r.x,a.x),ta(t,s.y,r.y,a.y),ta(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},_a=class extends Zn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Qt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),l=r-a,o=s[a===0?a:a-1],h=s[a],c=s[a>s.length-2?s.length-1:a+1],m=s[a>s.length-3?s.length-1:a+2];return n.set(Ou(l,o.x,h.x,c.x,m.x),Ou(l,o.y,h.y,c.y,m.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Qt().fromArray(s))}return this}},Gc=Object.freeze({__proto__:null,ArcCurve:Ho,CatmullRomCurve3:ps,CubicBezierCurve:da,CubicBezierCurve3:Wo,EllipseCurve:Sr,LineCurve:pa,LineCurve3:Xo,QuadraticBezierCurve:ma,QuadraticBezierCurve3:ga,SplineCurve:_a}),qo=class extends Zn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Gc[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,l=this.curves[r],o=l.getLength(),h=o===0?0:1-a/o;return l.getPointAt(h,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],l=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,o=a.getPoints(l);for(let h=0;h<o.length;h++){let c=o[h];n&&n.equals(c)||(e.push(c),n=c)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Gc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Ls=class extends qo{constructor(t){super(),this.type="Path",this.currentPoint=new Qt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new pa(this.currentPoint.clone(),new Qt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new ma(this.currentPoint.clone(),new Qt(t,e),new Qt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let l=new da(this.currentPoint.clone(),new Qt(t,e),new Qt(n,s),new Qt(r,a));return this.curves.push(l),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new _a(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let l=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(t+l,e+o,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,l,o){let h=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(t+h,e+c,n,s,r,a,l,o),this}absellipse(t,e,n,s,r,a,l,o){let h=new Sr(t,e,n,s,r,a,l,o);if(this.curves.length>0){let m=h.getPoint(0);m.equals(this.currentPoint)||this.lineTo(m.x,m.y)}this.curves.push(h);let c=h.getPoint(1);return this.currentPoint.copy(c),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},br=class extends Ls{constructor(t){super(t),this.uuid=zs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Ls().fromJSON(s))}return this}};function um(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Of(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let l,o,h;if(n&&(r=gm(i,t,r,e)),i.length>80*e){l=i[0],o=i[1];let c=l,m=o;for(let f=e;f<s;f+=e){let u=i[f],p=i[f+1];u<l&&(l=u),p<o&&(o=p),u>c&&(c=u),p>m&&(m=p)}h=Math.max(c-l,m-o),h=h!==0?32767/h:0}return xa(r,a,e,l,o,h,0),a}function Of(i,t,e,n,s){let r;if(s===Am(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=Bu(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Bu(a/n|0,i[a],i[a+1],r);return r&&wr(r,r.next)&&(va(r),r=r.next),r}function Ds(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(wr(e,e.next)||en(e.prev,e,e.next)===0)){if(va(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function xa(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Mm(i,n,s,r);let l=i;for(;i.prev!==i.next;){let o=i.prev,h=i.next;if(r?dm(i,n,s,r):fm(i)){t.push(o.i,i.i,h.i),va(i),i=h.next,l=h.next;continue}if(i=h,i===l){a?a===1?(i=pm(Ds(i),t),xa(i,t,e,n,s,r,2)):a===2&&mm(i,t,e,n,s,r):xa(Ds(i),t,e,n,s,r,1);break}}}function fm(i){let t=i.prev,e=i,n=i.next;if(en(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,l=t.y,o=e.y,h=n.y,c=Math.min(s,r,a),m=Math.min(l,o,h),f=Math.max(s,r,a),u=Math.max(l,o,h),p=n.next;for(;p!==t;){if(p.x>=c&&p.x<=f&&p.y>=m&&p.y<=u&&Kr(s,l,r,o,a,h,p.x,p.y)&&en(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function dm(i,t,e,n){let s=i.prev,r=i,a=i.next;if(en(s,r,a)>=0)return!1;let l=s.x,o=r.x,h=a.x,c=s.y,m=r.y,f=a.y,u=Math.min(l,o,h),p=Math.min(c,m,f),M=Math.max(l,o,h),g=Math.max(c,m,f),d=Vc(u,p,t,e,n),x=Vc(M,g,t,e,n),S=i.prevZ,y=i.nextZ;for(;S&&S.z>=d&&y&&y.z<=x;){if(S.x>=u&&S.x<=M&&S.y>=p&&S.y<=g&&S!==s&&S!==a&&Kr(l,c,o,m,h,f,S.x,S.y)&&en(S.prev,S,S.next)>=0||(S=S.prevZ,y.x>=u&&y.x<=M&&y.y>=p&&y.y<=g&&y!==s&&y!==a&&Kr(l,c,o,m,h,f,y.x,y.y)&&en(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;S&&S.z>=d;){if(S.x>=u&&S.x<=M&&S.y>=p&&S.y<=g&&S!==s&&S!==a&&Kr(l,c,o,m,h,f,S.x,S.y)&&en(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;y&&y.z<=x;){if(y.x>=u&&y.x<=M&&y.y>=p&&y.y<=g&&y!==s&&y!==a&&Kr(l,c,o,m,h,f,y.x,y.y)&&en(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function pm(i,t){let e=i;do{let n=e.prev,s=e.next.next;!wr(n,s)&&kf(n,e,e.next,s)&&ya(n,s)&&ya(s,n)&&(t.push(n.i,e.i,s.i),va(e),va(e.next),e=i=s),e=e.next}while(e!==i);return Ds(e)}function mm(i,t,e,n,s,r){let a=i;do{let l=a.next.next;for(;l!==a.prev;){if(a.i!==l.i&&wm(a,l)){let o=zf(a,l);a=Ds(a,a.next),o=Ds(o,o.next),xa(a,t,e,n,s,r,0),xa(o,t,e,n,s,r,0);return}l=l.next}a=a.next}while(a!==i)}function gm(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let l=t[r]*n,o=r<a-1?t[r+1]*n:i.length,h=Of(i,l,o,n,!1);h===h.next&&(h.steiner=!0),s.push(bm(h))}s.sort(_m);for(let r=0;r<s.length;r++)e=xm(s[r],e);return e}function _m(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function xm(i,t){let e=ym(i,t);if(!e)return t;let n=zf(e,i);return Ds(n,n.next),Ds(e,e.next)}function ym(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(wr(i,e))return e;do{if(wr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let m=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(m<=n&&m>r&&(r=m,a=e.x<e.next.x?e:e.next,m===n))return a}e=e.next}while(e!==t);if(!a)return null;let l=a,o=a.x,h=a.y,c=1/0;e=a;do{if(n>=e.x&&e.x>=o&&n!==e.x&&Bf(s<h?n:r,s,o,h,s<h?r:n,s,e.x,e.y)){let m=Math.abs(s-e.y)/(n-e.x);ya(e,i)&&(m<c||m===c&&(e.x>a.x||e.x===a.x&&vm(a,e)))&&(a=e,c=m)}e=e.next}while(e!==l);return a}function vm(i,t){return en(i.prev,i,t.prev)<0&&en(t.next,i,i.next)<0}function Mm(i,t,e,n){let s=i;do s.z===0&&(s.z=Vc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Sm(s)}function Sm(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,l=0;for(let h=0;h<e&&(l++,a=a.nextZ,!!a);h++);let o=e;for(;l>0||o>0&&a;)l!==0&&(o===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,l--):(s=a,a=a.nextZ,o--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Vc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function bm(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Bf(i,t,e,n,s,r,a,l){return(s-a)*(t-l)>=(i-a)*(r-l)&&(i-a)*(n-l)>=(e-a)*(t-l)&&(e-a)*(r-l)>=(s-a)*(n-l)}function Kr(i,t,e,n,s,r,a,l){return!(i===a&&t===l)&&Bf(i,t,e,n,s,r,a,l)}function wm(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Tm(i,t)&&(ya(i,t)&&ya(t,i)&&Em(i,t)&&(en(i.prev,i,t.prev)||en(i,t.prev,t))||wr(i,t)&&en(i.prev,i,i.next)>0&&en(t.prev,t,t.next)>0)}function en(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function wr(i,t){return i.x===t.x&&i.y===t.y}function kf(i,t,e,n){let s=So(en(i,t,e)),r=So(en(i,t,n)),a=So(en(e,n,i)),l=So(en(e,n,t));return!!(s!==r&&a!==l||s===0&&Mo(i,e,t)||r===0&&Mo(i,n,t)||a===0&&Mo(e,i,n)||l===0&&Mo(e,t,n))}function Mo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function So(i){return i>0?1:i<0?-1:0}function Tm(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&kf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ya(i,t){return en(i.prev,i,i.next)<0?en(i,t,i.next)>=0&&en(i,i.prev,t)>=0:en(i,t,i.prev)<0||en(i,i.next,t)<0}function Em(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function zf(i,t){let e=Hc(i.i,i.x,i.y),n=Hc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Bu(i,t,e,n){let s=Hc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function va(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Hc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Am(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Wc=class{static triangulate(t,e,n=2){return um(t,e,n)}},Si=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];ku(t),zu(n,t);let a=t.length;e.forEach(ku);for(let o=0;o<e.length;o++)s.push(a),a+=e[o].length,zu(n,e[o]);let l=Wc.triangulate(n,s);for(let o=0;o<l.length;o+=3)r.push(l.slice(o,o+3));return r}};function ku(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function zu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Ci=class i extends Vo{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var In=class i extends Ye{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,l=Math.floor(n),o=Math.floor(s),h=l+1,c=o+1,m=t/l,f=e/o,u=[],p=[],M=[],g=[];for(let d=0;d<c;d++){let x=d*f-a;for(let S=0;S<h;S++){let y=S*m-r;p.push(y,-x,0),M.push(0,0,1),g.push(S/l),g.push(1-d/o)}}for(let d=0;d<o;d++)for(let x=0;x<l;x++){let S=x+h*d,y=x+h*(d+1),E=x+1+h*(d+1),b=x+1+h*d;u.push(S,y,b),u.push(y,E,b)}this.setIndex(u),this.setAttribute("position",new we(p,3)),this.setAttribute("normal",new we(M,3)),this.setAttribute("uv",new we(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Ma=class i extends Ye{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let l=[],o=[],h=[],c=[],m=t,f=(e-t)/s,u=new tt,p=new Qt;for(let M=0;M<=s;M++){for(let g=0;g<=n;g++){let d=r+g/n*a;u.x=m*Math.cos(d),u.y=m*Math.sin(d),o.push(u.x,u.y,u.z),h.push(0,0,1),p.x=(u.x/e+1)/2,p.y=(u.y/e+1)/2,c.push(p.x,p.y)}m+=f}for(let M=0;M<s;M++){let g=M*(n+1);for(let d=0;d<n;d++){let x=d+g,S=x,y=x+n+1,E=x+n+2,b=x+1;l.push(S,y,b),l.push(y,E,b)}}this.setIndex(l),this.setAttribute("position",new we(o,3)),this.setAttribute("normal",new we(h,3)),this.setAttribute("uv",new we(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Sa=class i extends Ye{constructor(t=new br([new Qt(0,.5),new Qt(-.5,-.5),new Qt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],a=[],l=0,o=0;if(Array.isArray(t)===!1)h(t);else for(let c=0;c<t.length;c++)h(t[c]),this.addGroup(l,o,c),l+=o,o=0;this.setIndex(n),this.setAttribute("position",new we(s,3)),this.setAttribute("normal",new we(r,3)),this.setAttribute("uv",new we(a,2));function h(c){let m=s.length/3,f=c.extractPoints(e),u=f.shape,p=f.holes;Si.isClockWise(u)===!1&&(u=u.reverse());for(let g=0,d=p.length;g<d;g++){let x=p[g];Si.isClockWise(x)===!0&&(p[g]=x.reverse())}let M=Si.triangulateShape(u,p);for(let g=0,d=p.length;g<d;g++){let x=p[g];u=u.concat(x)}for(let g=0,d=u.length;g<d;g++){let x=u[g];s.push(x.x,x.y,0),r.push(0,0,1),a.push(x.x,x.y)}for(let g=0,d=M.length;g<d;g++){let x=M[g],S=x[0]+m,y=x[1]+m,E=x[2]+m;n.push(S,y,E),o+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Rm(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}return new i(n,t.curveSegments)}};function Rm(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Ii=class i extends Ye{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:l},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let o=Math.min(a+l,Math.PI),h=0,c=[],m=new tt,f=new tt,u=[],p=[],M=[],g=[];for(let d=0;d<=n;d++){let x=[],S=d/n,y=a+S*l,E=t*Math.cos(y),b=Math.sqrt(t*t-E*E),_=0;d===0&&a===0?_=.5/e:d===n&&o===Math.PI&&(_=-.5/e);for(let v=0;v<=e;v++){let L=v/e,P=s+L*r;m.x=-b*Math.cos(P),m.y=E,m.z=b*Math.sin(P),p.push(m.x,m.y,m.z),f.copy(m).normalize(),M.push(f.x,f.y,f.z),g.push(L+_,1-S),x.push(h++)}c.push(x)}for(let d=0;d<n;d++)for(let x=0;x<e;x++){let S=c[d][x+1],y=c[d][x],E=c[d+1][x],b=c[d+1][x+1];(d!==0||a>0)&&u.push(S,y,b),(d!==n-1||o<Math.PI)&&u.push(y,E,b)}this.setIndex(u),this.setAttribute("position",new we(p,3)),this.setAttribute("normal",new we(M,3)),this.setAttribute("uv",new we(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Tr=class i extends Ye{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:l},n=Math.floor(n),s=Math.floor(s);let o=[],h=[],c=[],m=[],f=new tt,u=new tt,p=new tt;for(let M=0;M<=n;M++){let g=a+M/n*l;for(let d=0;d<=s;d++){let x=d/s*r;u.x=(t+e*Math.cos(g))*Math.cos(x),u.y=(t+e*Math.cos(g))*Math.sin(x),u.z=e*Math.sin(g),h.push(u.x,u.y,u.z),f.x=t*Math.cos(x),f.y=t*Math.sin(x),p.subVectors(u,f).normalize(),c.push(p.x,p.y,p.z),m.push(d/s),m.push(M/n)}}for(let M=1;M<=n;M++)for(let g=1;g<=s;g++){let d=(s+1)*M+g-1,x=(s+1)*(M-1)+g-1,S=(s+1)*(M-1)+g,y=(s+1)*M+g;o.push(d,x,y),o.push(x,S,y)}this.setIndex(o),this.setAttribute("position",new we(h,3)),this.setAttribute("normal",new we(c,3)),this.setAttribute("uv",new we(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Ns=class i extends Ye{constructor(t=new ga(new tt(-1,-1,0),new tt(-1,1,0),new tt(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let l=new tt,o=new tt,h=new Qt,c=new tt,m=[],f=[],u=[],p=[];M(),this.setIndex(p),this.setAttribute("position",new we(m,3)),this.setAttribute("normal",new we(f,3)),this.setAttribute("uv",new we(u,2));function M(){for(let S=0;S<e;S++)g(S);g(r===!1?e:0),x(),d()}function g(S){c=t.getPointAt(S/e,c);let y=a.normals[S],E=a.binormals[S];for(let b=0;b<=s;b++){let _=b/s*Math.PI*2,v=Math.sin(_),L=-Math.cos(_);o.x=L*y.x+v*E.x,o.y=L*y.y+v*E.y,o.z=L*y.z+v*E.z,o.normalize(),f.push(o.x,o.y,o.z),l.x=c.x+n*o.x,l.y=c.y+n*o.y,l.z=c.z+n*o.z,m.push(l.x,l.y,l.z)}}function d(){for(let S=1;S<=e;S++)for(let y=1;y<=s;y++){let E=(s+1)*(S-1)+(y-1),b=(s+1)*S+(y-1),_=(s+1)*S+y,v=(s+1)*(S-1)+y;p.push(E,b,v),p.push(b,_,v)}}function x(){for(let S=0;S<=e;S++)for(let y=0;y<=s;y++)h.x=S/e,h.y=y/s,u.push(h.x,h.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Gc[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Gs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Gu(s))s.isRenderTargetTexture?(Ae("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Gu(s[0])){let r=[];for(let a=0,l=s.length;a<l;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function bn(i){let t={};for(let e=0;e<i.length;e++){let n=Gs(i[e]);for(let s in n)t[s]=n[s]}return t}function Gu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Cm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Sh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Oe.workingColorSpace}var Gf={clone:Gs,merge:bn},Im=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Pm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Pi=class extends Ei{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Im,this.fragmentShader=Pm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Gs(t.uniforms),this.uniformsGroups=Cm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new pe().setHex(s.value);break;case"v2":this.uniforms[n].value=new Qt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new tt().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Xe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ie().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ve().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Yo=class extends Pi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ba=class extends Ei{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new pe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=za,this.normalScale=new Qt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var ln=class extends Ei{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=za,this.normalScale=new Qt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wi,this.combine=cl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},$o=class extends Ei{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Mf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Zo=class extends Ei{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function lr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function bo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ms=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let l=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let l=e[1];t<l&&(n=2,r=l);for(let o=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let l=n+a>>>1;t<e[l]?a=l:n=l+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Jo=class extends ms{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Oc,endingEnd:Oc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,l=s[r],o=s[a];if(l===void 0)switch(this.getSettings_().endingStart){case Bc:r=t,l=2*e-n;break;case kc:r=s.length-2,l=e+s[r]-s[r+1];break;default:r=t,l=n}if(o===void 0)switch(this.getSettings_().endingEnd){case Bc:a=t,o=2*n-e;break;case kc:a=1,o=n+s[1]-s[0];break;default:a=t-1,o=e}let h=(n-e)*.5,c=this.valueSize;this._weightPrev=h/(e-l),this._weightNext=h/(o-n),this._offsetPrev=r*c,this._offsetNext=a*c}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=t*l,h=o-l,c=this._offsetPrev,m=this._offsetNext,f=this._weightPrev,u=this._weightNext,p=(n-e)/(s-e),M=p*p,g=M*p,d=-f*g+2*f*M-f*p,x=(1+f)*g+(-1.5-2*f)*M+(-.5+f)*p+1,S=(-1-u)*g+(1.5+u)*M+.5*p,y=u*g-u*M;for(let E=0;E!==l;++E)r[E]=d*a[c+E]+x*a[h+E]+S*a[o+E]+y*a[m+E];return r}},Ko=class extends ms{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=t*l,h=o-l,c=(n-e)/(s-e),m=1-c;for(let f=0;f!==l;++f)r[f]=a[h+f]*m+a[o+f]*c;return r}},jo=class extends ms{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Qo=class extends ms{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=t*l,h=o-l,c=this.inTangents,m=this.outTangents;if(!c||!m){let p=(n-e)/(s-e),M=1-p;for(let g=0;g!==l;++g)r[g]=a[h+g]*M+a[o+g]*p;return r}let f=l*2,u=t-1;for(let p=0;p!==l;++p){let M=a[h+p],g=a[o+p],d=u*f+p*2,x=m[d],S=m[d+1],y=t*f+p*2,E=c[y],b=c[y+1],_=Dm(n,e,x,E,s);r[p]=Vf(_,M,S,b,g)}return r}};function Vf(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Lm(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Dm(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let l=Vf(r,t,e,n,s)-i;if(Math.abs(l)<1e-10)break;let o=Lm(r,t,e,n,s);if(Math.abs(o)<1e-10)break;r=Math.max(0,Math.min(1,r-l/o))}return r}var Jn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=lr(e,this.TimeBufferType),this.values=lr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:lr(t.times,Array),values:lr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),bo(t.settings)&&(n.settings={inTangents:lr(t.settings.inTangents,Array),outTangents:lr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new jo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ko(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Jo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Qo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case na:e=this.InterpolantFactoryMethodDiscrete;break;case Oo:e=this.InterpolantFactoryMethodLinear;break;case Ao:e=this.InterpolantFactoryMethodSmooth;break;case Fc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ae("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return na;case this.InterpolantFactoryMethodLinear:return Oo;case this.InterpolantFactoryMethodSmooth:return Ao;case this.InterpolantFactoryMethodBezier:return Fc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;bo(this.settings)&&(Vu(this.settings.inTangents,t),Vu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;bo(this.settings)&&(Hu(this.settings.inTangents,t),Hu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let l=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*l,a*l)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ee("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ee("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let l=0;l!==r;l++){let o=n[l];if(typeof o=="number"&&isNaN(o)){Ee("KeyframeTrack: Time is not a valid number.",this,l,o),t=!1;break}if(a!==null&&a>o){Ee("KeyframeTrack: Out of order keys.",this,l,o,a),t=!1;break}a=o}if(s!==void 0&&Sp(s))for(let l=0,o=s.length;l!==o;++l){let h=s[l];if(isNaN(h)){Ee("KeyframeTrack: Value is not a valid number.",this,l,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ao,r=t.length-1,a=1;for(let l=1;l<r;++l){let o=!1,h=t[l],c=t[l+1];if(h!==c&&(l!==1||h!==t[0]))if(s)o=!0;else{let m=l*n,f=m-n,u=m+n;for(let p=0;p!==n;++p){let M=e[m+p];if(M!==e[f+p]||M!==e[u+p]){o=!0;break}}}if(o){if(l!==a){t[a]=t[l];let m=l*n,f=a*n;for(let u=0;u!==n;++u)e[f+u]=e[m+u]}++a}}if(r>0){t[a]=t[r];for(let l=r*n,o=a*n,h=0;h!==n;++h)e[o+h]=e[l+h];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,bo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Vu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Hu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Jn.prototype.ValueTypeName="";Jn.prototype.TimeBufferType=Float32Array;Jn.prototype.ValueBufferType=Float32Array;Jn.prototype.DefaultInterpolation=Oo;var gs=class extends Jn{constructor(t,e,n){super(t,e,n)}};gs.prototype.ValueTypeName="bool";gs.prototype.ValueBufferType=Array;gs.prototype.DefaultInterpolation=na;gs.prototype.InterpolantFactoryMethodLinear=void 0;gs.prototype.InterpolantFactoryMethodSmooth=void 0;var tl=class extends Jn{constructor(t,e,n,s){super(t,e,n,s)}};tl.prototype.ValueTypeName="color";var el=class extends Jn{constructor(t,e,n,s){super(t,e,n,s)}};el.prototype.ValueTypeName="number";var nl=class extends ms{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=(n-e)/(s-e),h=t*l;for(let c=h+l;h!==c;h+=4)Yn.slerpFlat(r,0,a,h-l,a,h,o);return r}},wa=class extends Jn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new nl(this.times,this.values,this.getValueSize(),t)}};wa.prototype.ValueTypeName="quaternion";wa.prototype.InterpolantFactoryMethodSmooth=void 0;var _s=class extends Jn{constructor(t,e,n){super(t,e,n)}};_s.prototype.ValueTypeName="string";_s.prototype.ValueBufferType=Array;_s.prototype.DefaultInterpolation=na;_s.prototype.InterpolantFactoryMethodLinear=void 0;_s.prototype.InterpolantFactoryMethodSmooth=void 0;var il=class extends Jn{constructor(t,e,n,s){super(t,e,n,s)}};il.prototype.ValueTypeName="vector";var sl=class{constructor(t,e,n){let s=this,r=!1,a=0,l=0,o,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(c){l++,r===!1&&s.onStart!==void 0&&s.onStart(c,a,l),r=!0},this.itemEnd=function(c){a++,s.onProgress!==void 0&&s.onProgress(c,a,l),a===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return c=c.normalize("NFC"),o?o(c):c},this.setURLModifier=function(c){return o=c,this},this.addHandler=function(c,m){return h.push(c,m),this},this.removeHandler=function(c){let m=h.indexOf(c);return m!==-1&&h.splice(m,2),this},this.getHandler=function(c){for(let m=0,f=h.length;m<f;m+=2){let u=h[m],p=h[m+1];if(u.global&&(u.lastIndex=0),u.test(c))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Hf=new sl,rl=class{constructor(t){this.manager=t!==void 0?t:Hf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};rl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ta=class extends sn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new pe(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ea=class extends Ta{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(sn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new pe(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Uc=new Ve,Wu=new tt,Xu=new tt,al=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Qt(512,512),this.mapType=Un,this.map=null,this.mapPass=null,this.matrix=new Ve,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ds,this._frameExtents=new Qt(1,1),this._viewportCount=1,this._viewports=[new Xe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Wu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Wu),Xu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Xu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Uc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Uc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,l=s?s.w/r.y:1,o=s?s.x/r.x:0,h=s?s.y/r.y:0;t.coordinateSystem===dr||t.reversedDepth?e.set(.5*a,0,0,.5*a+o,0,.5*l,0,.5*l+h,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+o,0,.5*l,0,.5*l+h,0,0,.5,.5,0,0,0,1),e.multiply(Uc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},wo=new tt,To=new Yn,yi=new tt,Aa=class extends sn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ve,this.projectionMatrix=new Ve,this.projectionMatrixInverse=new Ve,this.coordinateSystem=ni,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(wo,To,yi),yi.x===1&&yi.y===1&&yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wo,To,yi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(wo,To,yi),yi.x===1&&yi.y===1&&yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wo,To,yi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},hs=new tt,qu=new Qt,Yu=new Qt,An=class extends Aa{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=mr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(jr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return mr*2*Math.atan(Math.tan(jr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){hs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(hs.x,hs.y).multiplyScalar(-t/hs.z),hs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(hs.x,hs.y).multiplyScalar(-t/hs.z)}getViewSize(t,e){return this.getViewBounds(t,qu,Yu),e.subVectors(Yu,qu)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(jr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let o=a.fullWidth,h=a.fullHeight;r+=a.offsetX*s/o,e-=a.offsetY*n/h,s*=a.width/o,n*=a.height/h}let l=this.filmOffset;l!==0&&(r+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ra=class extends Aa{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,l=s+e,o=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,l-=c*this.view.offsetY,o=l-c*this.view.height}this.projectionMatrix.makeOrthographic(r,a,l,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Xc=class extends al{constructor(){super(new Ra(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ca=class extends Ta{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(sn.DEFAULT_UP),this.updateMatrix(),this.target=new sn,this.shadow=new Xc}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var cr=-90,hr=1,Er=class extends sn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new An(cr,hr,t,e);s.layers=this.layers,this.add(s);let r=new An(cr,hr,t,e);r.layers=this.layers,this.add(r);let a=new An(cr,hr,t,e);a.layers=this.layers,this.add(a);let l=new An(cr,hr,t,e);l.layers=this.layers,this.add(l);let o=new An(cr,hr,t,e);o.layers=this.layers,this.add(o);let h=new An(cr,hr,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,l,o]=e;for(let h of e)this.remove(h);if(t===ni)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(t===dr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,l,o,h,c]=this.children,m=t.getRenderTarget(),f=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let M=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),n.texture.mipmapsAutoUpdate=M,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(m,f,u),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},ol=class extends An{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var bh="\\[\\]\\.:\\/",Nm=new RegExp("["+bh+"]","g"),wh="[^"+bh+"]",Um="[^"+bh.replace("\\.","")+"]",Fm=/((?:WC+[\/:])*)/.source.replace("WC",wh),Om=/(WCOD+)?/.source.replace("WCOD",Um),Bm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",wh),km=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",wh),zm=new RegExp("^"+Fm+Om+Bm+km+"$"),Gm=["material","materials","bones","map"],Eo=["__proto__","constructor","prototype"],qc=class{constructor(t,e,n){let s=n||Je.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Je=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Nm,"")}static parseTrackName(t){let e=zm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Gm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let l=r[a];if(l.name===e||l.uuid===e)return l;let o=n(l.children);if(o)return o}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ae("PropertyBinding: No target node found for track: "+this.path+".");return}if(Eo.includes(n)||Eo.includes(e.objectIndex)||Eo.includes(s)||Eo.includes(r)){Ee("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let h=e.objectIndex;switch(n){case"materials":if(!t.material){Ee("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ee("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ee("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===h){h=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ee("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ee("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Ee("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(h!==void 0){if(t[h]===void 0){Ee("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let a=t[s];if(a===void 0){let h=e.nodeName;Ee("PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let o=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ee("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ee("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Ee("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}o=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(o=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(o=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Je.Composite=qc;Je.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Je.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Je.prototype.GetterByBindingType=[Je.prototype._getValue_direct,Je.prototype._getValue_array,Je.prototype._getValue_arrayElement,Je.prototype._getValue_toArray];Je.prototype.SetterByBindingTypeAndVersioning=[[Je.prototype._setValue_direct,Je.prototype._setValue_direct_setNeedsUpdate,Je.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Je.prototype._setValue_array,Je.prototype._setValue_array_setNeedsUpdate,Je.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Je.prototype._setValue_arrayElement,Je.prototype._setValue_arrayElement_setNeedsUpdate,Je.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Je.prototype._setValue_fromArray,Je.prototype._setValue_fromArray_setNeedsUpdate,Je.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var My=new Float32Array(1);var $u=new Ve,Ar=class{constructor(t,e,n=0,s=1/0){this.ray=new fs(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new _r,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Ee("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return $u.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4($u),this}intersectObject(t,e=!0,n=[]){return Yc(t,this,n,e),n.sort(Zu),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Yc(t[s],this,n,e);return n.sort(Zu),n}};function Zu(i,t){return i.distance-t.distance}function Yc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,l=r.length;a<l;a++)Yc(r[a],t,e,!0)}}var Rr=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Pe(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Pe(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Ih=class Ih{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Ih.prototype.isMatrix2=!0;var $c=Ih;var Ia=class extends hi{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function Th(i,t,e,n){let s=Vm(n);switch(e){case fh:return i*t;case pl:return i*t/s.components*s.byteLength;case ml:return i*t/s.components*s.byteLength;case Ss:return i*t*2/s.components*s.byteLength;case gl:return i*t*2/s.components*s.byteLength;case dh:return i*t*3/s.components*s.byteLength;case pi:return i*t*4/s.components*s.byteLength;case _l:return i*t*4/s.components*s.byteLength;case Na:case Ua:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Fa:case Oa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case yl:case Ml:return Math.max(i,16)*Math.max(t,8)/4;case xl:case vl:return Math.max(i,8)*Math.max(t,8)/2;case Sl:case bl:case Tl:case El:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case wl:case Ba:case Al:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Rl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Cl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Il:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Pl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ll:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Dl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Nl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ul:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Fl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ol:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Bl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case kl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case zl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Gl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Vl:case Hl:case Wl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Xl:case ql:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ka:case Yl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Vm(i){switch(i){case Un:case lh:return{byteLength:1,components:1};case Pr:case ch:case di:return{byteLength:2,components:1};case fl:case dl:return{byteLength:2,components:4};case fi:case ul:case Pn:return{byteLength:4,components:1};case hh:case uh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ae("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function ud(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Zm(i){let t=new WeakMap;function e(o,h){let c=o.array,m=o.usage,f=c.byteLength,u=i.createBuffer();i.bindBuffer(h,u),i.bufferData(h,c,m),o.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,h,c){let m=h.array,f=h.updateRanges;if(i.bindBuffer(c,o),f.length===0)i.bufferSubData(c,0,m);else{f.sort(s);let u=0;for(let p=1;p<f.length;p++){let M=f[u],g=f[p];g.start<=M.start+M.count+1?M.count=Math.max(M.count,g.start+g.count-M.start):(++u,f[u]=g)}f.length=u+1;for(let p=0,M=f.length;p<M;p++){let g=f[p];i.bufferSubData(c,g.start*m.BYTES_PER_ELEMENT,m,g.start,g.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(o,h){return o.start-h.start}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let h=t.get(o);h&&(i.deleteBuffer(h.buffer),t.delete(o))}function l(o,h){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let m=t.get(o);(!m||m.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,h));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,h),c.version=o.version}}return{get:r,remove:a,update:l}}var Jm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Km=`#ifdef USE_ALPHAHASH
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
#endif`,jm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Qm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,t0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,e0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,n0=`#ifdef USE_AOMAP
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
#endif`,i0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,s0=`#ifdef USE_BATCHING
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
#endif`,r0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,a0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,o0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,l0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,c0=`#ifdef USE_IRIDESCENCE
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
#endif`,h0=`#ifdef USE_BUMPMAP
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
#endif`,u0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,f0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,d0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,p0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,m0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,g0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,_0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,x0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,y0=`#define PI 3.141592653589793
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
} // validated`,v0=`vec3 transformedNormal = objectNormal;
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
#endif`,M0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,S0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,b0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,w0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,T0="gl_FragColor = linearToOutputTexel( gl_FragColor );",E0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,A0=`#ifdef USE_ENVMAP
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
#endif`,R0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,C0=`#ifdef USE_ENVMAP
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
#endif`,I0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,P0=`#ifdef USE_ENVMAP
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
#endif`,L0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,D0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,N0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,U0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,F0=`#ifdef USE_GRADIENTMAP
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
}`,O0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,B0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,k0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,z0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,G0=`#ifdef USE_ANISOTROPY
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
#endif`,V0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,H0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,W0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,X0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,q0=`PhysicalMaterial material;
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
#endif`,Y0=`uniform sampler2D dfgLUT;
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
}`,$0=`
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
#endif`,Z0=`#if defined( RE_IndirectDiffuse )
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
#endif`,J0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,K0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,j0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Q0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,eg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ng=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ig=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,sg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,rg=`#if defined( USE_POINTS_UV )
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
#endif`,ag=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,og=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,lg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,cg=`#if defined( USE_MORPHCOLORS )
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
#endif`,hg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ug=`#ifdef USE_MORPHTARGETS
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
#endif`,fg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,pg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,mg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_g=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,xg=`#ifdef USE_NORMALMAP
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
#endif`,yg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,vg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Mg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Sg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,bg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,wg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Tg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Eg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ag=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Rg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Cg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ig=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Pg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Lg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Dg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ng=`float getShadowMask() {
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
}`,Ug=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Fg=`#ifdef USE_SKINNING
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
#endif`,Og=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Bg=`#ifdef USE_SKINNING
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
#endif`,kg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,zg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Gg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Vg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Hg=`#ifdef USE_TRANSMISSION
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
#endif`,Wg=`#ifdef USE_TRANSMISSION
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
#endif`,Xg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$g=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Zg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Jg=`uniform sampler2D t2D;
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
}`,Kg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jg=`uniform float backgroundBlurriness;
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
}`,Qg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,t1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,e1=`#include <common>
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
}`,n1=`#if DEPTH_PACKING == 3200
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
}`,i1=`#define DISTANCE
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
}`,s1=`#define DISTANCE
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
}`,r1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,a1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,o1=`uniform float scale;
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
}`,l1=`uniform vec3 diffuse;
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
}`,c1=`#include <common>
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
}`,h1=`uniform vec3 diffuse;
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
}`,u1=`#define LAMBERT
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
}`,f1=`#define LAMBERT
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
}`,d1=`#define MATCAP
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
}`,p1=`#define MATCAP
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
}`,m1=`#define NORMAL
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
}`,g1=`#define NORMAL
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
}`,_1=`#define PHONG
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
}`,x1=`#define PHONG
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
}`,y1=`#define STANDARD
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
}`,v1=`#define STANDARD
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
}`,M1=`#define TOON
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
}`,S1=`#define TOON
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
}`,b1=`uniform float size;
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
}`,w1=`uniform vec3 diffuse;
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
}`,T1=`#include <common>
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
}`,E1=`uniform vec3 color;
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
}`,A1=`uniform float rotation;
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
}`,R1=`uniform vec3 diffuse;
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
}`,Ne={alphahash_fragment:Jm,alphahash_pars_fragment:Km,alphamap_fragment:jm,alphamap_pars_fragment:Qm,alphatest_fragment:t0,alphatest_pars_fragment:e0,aomap_fragment:n0,aomap_pars_fragment:i0,batching_pars_vertex:s0,batching_vertex:r0,begin_vertex:a0,beginnormal_vertex:o0,bsdfs:l0,iridescence_fragment:c0,bumpmap_pars_fragment:h0,clipping_planes_fragment:u0,clipping_planes_pars_fragment:f0,clipping_planes_pars_vertex:d0,clipping_planes_vertex:p0,color_fragment:m0,color_pars_fragment:g0,color_pars_vertex:_0,color_vertex:x0,common:y0,defaultnormal_vertex:v0,displacementmap_pars_vertex:M0,displacementmap_vertex:S0,emissivemap_fragment:b0,emissivemap_pars_fragment:w0,colorspace_fragment:T0,colorspace_pars_fragment:E0,envmap_fragment:A0,envmap_common_pars_fragment:R0,envmap_pars_fragment:C0,envmap_pars_vertex:I0,envmap_physical_pars_fragment:G0,envmap_vertex:P0,fog_vertex:L0,fog_pars_vertex:D0,fog_fragment:N0,fog_pars_fragment:U0,gradientmap_pars_fragment:F0,lightmap_pars_fragment:O0,lights_lambert_fragment:B0,lights_lambert_pars_fragment:k0,lights_pars_begin:z0,lights_toon_fragment:V0,lights_toon_pars_fragment:H0,lights_phong_fragment:W0,lights_phong_pars_fragment:X0,lights_physical_fragment:q0,lights_physical_pars_fragment:Y0,lights_fragment_begin:$0,lights_fragment_maps:Z0,lights_fragment_end:J0,lightprobes_pars_fragment:K0,logdepthbuf_fragment:j0,logdepthbuf_pars_fragment:Q0,logdepthbuf_pars_vertex:tg,logdepthbuf_vertex:eg,map_fragment:ng,map_pars_fragment:ig,map_particle_fragment:sg,map_particle_pars_fragment:rg,metalnessmap_fragment:ag,metalnessmap_pars_fragment:og,morphinstance_vertex:lg,morphcolor_vertex:cg,morphnormal_vertex:hg,morphtarget_pars_vertex:ug,morphtarget_vertex:fg,normal_fragment_begin:dg,normal_fragment_maps:pg,normal_pars_fragment:mg,normal_pars_vertex:gg,normal_vertex:_g,normalmap_pars_fragment:xg,clearcoat_normal_fragment_begin:yg,clearcoat_normal_fragment_maps:vg,clearcoat_pars_fragment:Mg,iridescence_pars_fragment:Sg,opaque_fragment:bg,packing:wg,premultiplied_alpha_fragment:Tg,project_vertex:Eg,dithering_fragment:Ag,dithering_pars_fragment:Rg,roughnessmap_fragment:Cg,roughnessmap_pars_fragment:Ig,shadowmap_pars_fragment:Pg,shadowmap_pars_vertex:Lg,shadowmap_vertex:Dg,shadowmask_pars_fragment:Ng,skinbase_vertex:Ug,skinning_pars_vertex:Fg,skinning_vertex:Og,skinnormal_vertex:Bg,specularmap_fragment:kg,specularmap_pars_fragment:zg,tonemapping_fragment:Gg,tonemapping_pars_fragment:Vg,transmission_fragment:Hg,transmission_pars_fragment:Wg,uv_pars_fragment:Xg,uv_pars_vertex:qg,uv_vertex:Yg,worldpos_vertex:$g,background_vert:Zg,background_frag:Jg,backgroundCube_vert:Kg,backgroundCube_frag:jg,cube_vert:Qg,cube_frag:t1,depth_vert:e1,depth_frag:n1,distance_vert:i1,distance_frag:s1,equirect_vert:r1,equirect_frag:a1,linedashed_vert:o1,linedashed_frag:l1,meshbasic_vert:c1,meshbasic_frag:h1,meshlambert_vert:u1,meshlambert_frag:f1,meshmatcap_vert:d1,meshmatcap_frag:p1,meshnormal_vert:m1,meshnormal_frag:g1,meshphong_vert:_1,meshphong_frag:x1,meshphysical_vert:y1,meshphysical_frag:v1,meshtoon_vert:M1,meshtoon_frag:S1,points_vert:b1,points_frag:w1,shadow_vert:T1,shadow_frag:E1,sprite_vert:A1,sprite_frag:R1},Wa=class extends $n{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ha(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new _n(5,5,5),r=new Pi({name:"CubemapFromEquirect",uniforms:Gs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:hn,blending:Fs});r.uniforms.tEquirect.value=e;let a=new le(s,r),l=e.minFilter;return e.minFilter===Bs&&(e.minFilter=Rn),new Er(1,10,this).update(t,a),e.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Kl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Er(1,10,null),this._boxMesh=new le(new _n(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Zi||t.mapping===Ms?(this._cubemapMaterial===null&&(this._cubemapMaterial=Xf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Wf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Xf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Wf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function jl(i,t,e){return new Wa(i,{minFilter:Bs,generateMipmaps:t,type:di,colorSpace:ia,depthBuffer:e})}function Nr(i,t,e){return new Pi({name:i,uniforms:t,vertexShader:Ne.cube_vert,fragmentShader:e,side:hn,blending:Fs,depthTest:!1,depthWrite:!1})}function Wf(i){return Nr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Xf(i){return Nr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var C1=256,qf=256,I1=512,Dh=class{constructor(t){this._cubeMapGenerator=new Kl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Ga(6/r),16),C1),l=Math.min(2*a,qf),o=2/l,h=2/a,c=Math.max(Math.sqrt(Math.max(r*r-h*h/3-o*o/6,0)),.25*h);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=jl(a,!1,!1),n.texture.minFilter=Rn);let m=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=P1());let f=this._blurMaterial.uniforms;return f.envMap.value=m.texture,f.falloff.value=-.5/(c*c),f.level.value=Math.log2(m.width/l),f.sourceSize.value=l,f.radius.value=a>16?Math.ceil(4*c/o):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Zi||t.mapping===Ms?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Ga(s),qf),I1);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=jl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function P1(){return Nr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var ae={common:{diffuse:{value:new pe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ie},alphaMap:{value:null},alphaMapTransform:{value:new Ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ie}},envmap:{envMap:{value:null},envMapRotation:{value:new Ie},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ie},normalScale:{value:new Qt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new pe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new pe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ie},alphaTest:{value:0},uvTransform:{value:new Ie}},sprite:{diffuse:{value:new pe(16777215)},opacity:{value:1},center:{value:new Qt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ie},alphaMap:{value:null},alphaMapTransform:{value:new Ie},alphaTest:{value:0}}},Ui={basic:{uniforms:bn([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.fog]),vertexShader:Ne.meshbasic_vert,fragmentShader:Ne.meshbasic_frag},lambert:{uniforms:bn([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,ae.lights,{emissive:{value:new pe(0)},envMapIntensity:{value:1}}]),vertexShader:Ne.meshlambert_vert,fragmentShader:Ne.meshlambert_frag},phong:{uniforms:bn([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,ae.lights,{emissive:{value:new pe(0)},specular:{value:new pe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ne.meshphong_vert,fragmentShader:Ne.meshphong_frag},standard:{uniforms:bn([ae.common,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.roughnessmap,ae.metalnessmap,ae.fog,ae.lights,{emissive:{value:new pe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ne.meshphysical_vert,fragmentShader:Ne.meshphysical_frag},toon:{uniforms:bn([ae.common,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.gradientmap,ae.fog,ae.lights,{emissive:{value:new pe(0)}}]),vertexShader:Ne.meshtoon_vert,fragmentShader:Ne.meshtoon_frag},matcap:{uniforms:bn([ae.common,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,{matcap:{value:null}}]),vertexShader:Ne.meshmatcap_vert,fragmentShader:Ne.meshmatcap_frag},points:{uniforms:bn([ae.points,ae.fog]),vertexShader:Ne.points_vert,fragmentShader:Ne.points_frag},dashed:{uniforms:bn([ae.common,ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ne.linedashed_vert,fragmentShader:Ne.linedashed_frag},depth:{uniforms:bn([ae.common,ae.displacementmap]),vertexShader:Ne.depth_vert,fragmentShader:Ne.depth_frag},normal:{uniforms:bn([ae.common,ae.bumpmap,ae.normalmap,ae.displacementmap,{opacity:{value:1}}]),vertexShader:Ne.meshnormal_vert,fragmentShader:Ne.meshnormal_frag},sprite:{uniforms:bn([ae.sprite,ae.fog]),vertexShader:Ne.sprite_vert,fragmentShader:Ne.sprite_frag},background:{uniforms:{uvTransform:{value:new Ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ne.background_vert,fragmentShader:Ne.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ie}},vertexShader:Ne.backgroundCube_vert,fragmentShader:Ne.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ne.cube_vert,fragmentShader:Ne.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ne.equirect_vert,fragmentShader:Ne.equirect_frag},distance:{uniforms:bn([ae.common,ae.displacementmap,{referencePosition:{value:new tt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ne.distance_vert,fragmentShader:Ne.distance_frag},shadow:{uniforms:bn([ae.lights,ae.fog,{color:{value:new pe(0)},opacity:{value:1}}]),vertexShader:Ne.shadow_vert,fragmentShader:Ne.shadow_frag}};Ui.physical={uniforms:bn([Ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ie},clearcoatNormalScale:{value:new Qt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ie},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ie},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ie},sheen:{value:0},sheenColor:{value:new pe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ie},transmissionSamplerSize:{value:new Qt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ie},attenuationDistance:{value:0},attenuationColor:{value:new pe(0)},specularColor:{value:new pe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ie},anisotropyVector:{value:new Qt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ie}}]),vertexShader:Ne.meshphysical_vert,fragmentShader:Ne.meshphysical_frag};var Zl={r:0,b:0,g:0},L1=new Ve,fd=new Ie;fd.set(-1,0,0,0,1,0,0,0,1);function D1(i,t,e,n,s,r){let a=new pe(0),l=s===!0?0:1,o,h,c=null,m=0,f=null,u=new WeakMap,p=null;function M(E){let b=E.isScene===!0?E.background:null;if(b&&b.isTexture){let _=b.mapping;(_===Zi||_===Ms||_===La||_===Da)&&E.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=g(E):b=t.get(b)}return b}function g(E){let b=E.background,_=u.get(E);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},u.set(E,_));let v=E.backgroundBlurriness;if(_.texture!==b||_.version!==b.pmremVersion||_.blurriness!==v){let L=b.image;if(!(L&&(b.isCubeTexture===!0?L.length===6&&L.includes(void 0)===!1:L.height>0)))return null;p===null&&(p=new Dh(i)),_.renderTarget=p.fromTexture(b,v,_.renderTarget),_.texture!==b&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),b.addEventListener("dispose",_.onTextureDispose),_.texture=b),_.version=b.pmremVersion,_.blurriness=v}return _.renderTarget.texture}function d(E){let b=!1,_=M(E);_===null?S(a,l):_&&_.isColor&&(S(_,1),b=!0);let v=i.xr.getEnvironmentBlendMode();v==="additive"?e.buffers.color.setClear(0,0,0,1,r):v==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(E,b){let _=M(b);_&&_.isCubeTexture?(h===void 0&&(h=new le(new _n(1,1,1),new Pi({name:"BackgroundCubeMaterial",uniforms:Gs(Ui.backgroundCube.uniforms),vertexShader:Ui.backgroundCube.vertexShader,fragmentShader:Ui.backgroundCube.fragmentShader,side:hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(v,L,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),h.material.uniforms.envMap.value=_,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(L1.makeRotationFromEuler(b.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(fd),h.material.toneMapped=Oe.getTransfer(_.colorSpace)!==Ge,(c!==_||m!==_.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,c=_,m=_.version,f=i.toneMapping),h.layers.enableAll(),E.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(o===void 0&&(o=new le(new In(2,2),new Pi({name:"BackgroundMaterial",uniforms:Gs(Ui.background.uniforms),vertexShader:Ui.background.vertexShader,fragmentShader:Ui.background.fragmentShader,side:vs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(o)),o.material.uniforms.t2D.value=_,o.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,o.material.toneMapped=Oe.getTransfer(_.colorSpace)!==Ge,_.matrixAutoUpdate===!0&&_.updateMatrix(),o.material.uniforms.uvTransform.value.copy(_.matrix),(c!==_||m!==_.version||f!==i.toneMapping)&&(o.material.needsUpdate=!0,c=_,m=_.version,f=i.toneMapping),o.layers.enableAll(),E.unshift(o,o.geometry,o.material,0,0,null))}function S(E,b){E.getRGB(Zl,Sh(i)),e.buffers.color.setClear(Zl.r,Zl.g,Zl.b,b,r)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),u=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(E,b=1){a.set(E),l=b,S(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(E){l=E,S(a,l)},render:d,addToRenderList:x,dispose:y}}function N1(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function l(Q,j,R,F,V){let N=!1,I=m(Q,F,R,j);r!==I&&(r=I,h(r.object)),N=u(Q,F,R,V),N&&p(Q,F,R,V),V!==null&&t.update(V,i.ELEMENT_ARRAY_BUFFER),(N||a)&&(a=!1,y(Q,j,R,F),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function o(){return i.createVertexArray()}function h(Q){return i.bindVertexArray(Q)}function c(Q){return i.deleteVertexArray(Q)}function m(Q,j,R,F){let V=F.wireframe===!0,N=n[j.id];N===void 0&&(N={},n[j.id]=N);let I=Q.isInstancedMesh===!0?Q.id:0,k=N[I];k===void 0&&(k={},N[I]=k);let D=k[R.id];D===void 0&&(D={},k[R.id]=D);let U=D[V];return U===void 0&&(U=f(o()),D[V]=U),U}function f(Q){let j=[],R=[],F=[];for(let V=0;V<e;V++)j[V]=0,R[V]=0,F[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:j,enabledAttributes:R,attributeDivisors:F,object:Q,attributes:{},index:null}}function u(Q,j,R,F){let V=r.attributes,N=j.attributes,I=0,k=R.getAttributes();for(let D in k)if(k[D].location>=0){let W=V[D],Z=N[D];if(Z===void 0&&(D==="instanceMatrix"&&Q.instanceMatrix&&(Z=Q.instanceMatrix),D==="instanceColor"&&Q.instanceColor&&(Z=Q.instanceColor)),W===void 0||W.attribute!==Z||Z&&W.data!==Z.data)return!0;I++}return r.attributesNum!==I||r.index!==F}function p(Q,j,R,F){let V={},N=j.attributes,I=0,k=R.getAttributes();for(let D in k)if(k[D].location>=0){let W=N[D];W===void 0&&(D==="instanceMatrix"&&Q.instanceMatrix&&(W=Q.instanceMatrix),D==="instanceColor"&&Q.instanceColor&&(W=Q.instanceColor));let Z={};Z.attribute=W,W&&W.data&&(Z.data=W.data),V[D]=Z,I++}r.attributes=V,r.attributesNum=I,r.index=F}function M(){let Q=r.newAttributes;for(let j=0,R=Q.length;j<R;j++)Q[j]=0}function g(Q){d(Q,0)}function d(Q,j){let R=r.newAttributes,F=r.enabledAttributes,V=r.attributeDivisors;R[Q]=1,F[Q]===0&&(i.enableVertexAttribArray(Q),F[Q]=1),V[Q]!==j&&(i.vertexAttribDivisor(Q,j),V[Q]=j)}function x(){let Q=r.newAttributes,j=r.enabledAttributes;for(let R=0,F=j.length;R<F;R++)j[R]!==Q[R]&&(i.disableVertexAttribArray(R),j[R]=0)}function S(Q,j,R,F,V,N,I){I===!0?i.vertexAttribIPointer(Q,j,R,V,N):i.vertexAttribPointer(Q,j,R,F,V,N)}function y(Q,j,R,F){M();let V=F.attributes,N=R.getAttributes(),I=j.defaultAttributeValues;for(let k in N){let D=N[k];if(D.location>=0){let U=V[k];if(U===void 0&&(k==="instanceMatrix"&&Q.instanceMatrix&&(U=Q.instanceMatrix),k==="instanceColor"&&Q.instanceColor&&(U=Q.instanceColor)),U!==void 0){let W=U.normalized,Z=U.itemSize,ft=t.get(U);if(ft===void 0)continue;let X=ft.buffer,nt=ft.type,ot=ft.bytesPerElement,$=nt===i.INT||nt===i.UNSIGNED_INT||U.gpuType===ul;if(U.isInterleavedBufferAttribute){let J=U.data,ut=J.isInterleavedBuffer===!0?J.stride:J.itemSize,wt=U.offset;if(J.isInstancedInterleavedBuffer||J.isInstancedBufferAttribute){for(let Y=0;Y<D.locationSize;Y++)d(D.location+Y,J.meshPerAttribute);Q.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let Y=0;Y<D.locationSize;Y++)g(D.location+Y);i.bindBuffer(i.ARRAY_BUFFER,X);for(let Y=0;Y<D.locationSize;Y++)S(D.location+Y,Z/D.locationSize,nt,W,ut*ot,(wt+Z/D.locationSize*Y)*ot,$)}else{if(U.isInstancedBufferAttribute){for(let J=0;J<D.locationSize;J++)d(D.location+J,U.meshPerAttribute);Q.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=U.meshPerAttribute*U.count)}else for(let J=0;J<D.locationSize;J++)g(D.location+J);i.bindBuffer(i.ARRAY_BUFFER,X);for(let J=0;J<D.locationSize;J++)S(D.location+J,Z/D.locationSize,nt,W,Z*ot,Z/D.locationSize*J*ot,$)}}else if(I!==void 0){let W=I[k];if(W!==void 0)switch(W.length){case 2:i.vertexAttrib2fv(D.location,W);break;case 3:i.vertexAttrib3fv(D.location,W);break;case 4:i.vertexAttrib4fv(D.location,W);break;default:i.vertexAttrib1fv(D.location,W)}}}}x()}function E(){L();for(let Q in n){let j=n[Q];for(let R in j){let F=j[R];for(let V in F){let N=F[V];for(let I in N)c(N[I].object),delete N[I];delete F[V]}}delete n[Q]}}function b(Q){if(n[Q.id]===void 0)return;let j=n[Q.id];for(let R in j){let F=j[R];for(let V in F){let N=F[V];for(let I in N)c(N[I].object),delete N[I];delete F[V]}}delete n[Q.id]}function _(Q){for(let j in n){let R=n[j];for(let F in R){let V=R[F];if(V[Q.id]===void 0)continue;let N=V[Q.id];for(let I in N)c(N[I].object),delete N[I];delete V[Q.id]}}}function v(Q){for(let j in n){let R=n[j],F=Q.isInstancedMesh===!0?Q.id:0,V=R[F];if(V!==void 0){for(let N in V){let I=V[N];for(let k in I)c(I[k].object),delete I[k];delete V[N]}delete R[F],Object.keys(R).length===0&&delete n[j]}}}function L(){P(),a=!0,r!==s&&(r=s,h(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:L,resetDefaultState:P,dispose:E,releaseStatesOfGeometry:b,releaseStatesOfObject:v,releaseStatesOfProgram:_,initAttributes:M,enableAttribute:g,disableUnusedAttributes:x}}function U1(i,t,e){let n;function s(o){n=o}function r(o,h){i.drawArrays(n,o,h),e.update(h,n,1)}function a(o,h,c){c!==0&&(i.drawArraysInstanced(n,o,h,c),e.update(h,n,c))}function l(o,h,c){if(c===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,o,0,h,0,c);let f=0;for(let u=0;u<c;u++)f+=h[u];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=l}function F1(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==pi&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(_){let v=_===di&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==Un&&_!==Pn&&!v&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function o(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",c=o(h);c!==h&&(Ae("WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);let m=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&m===!1;e.reversedDepthBuffer===!0&&m===!1&&Ae("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&m===!0&&Ae("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:o,textureFormatReadable:a,textureTypeReadable:l,precision:h,logarithmicDepthBuffer:f,reversedDepthBuffer:m,maxTextures:u,maxVertexTextures:p,maxTextureSize:M,maxCubemapSize:g,maxAttributes:d,maxVertexUniforms:x,maxVaryings:S,maxFragmentUniforms:y,maxSamples:E,samples:b}}function O1(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Xn,l=new Ie,o={value:null,needsUpdate:!1};this.uniform=o,this.numPlanes=0,this.numIntersection=0,this.init=function(m,f){let u=m.length!==0||f||n!==0||s;return s=f,n=m.length,u},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(m,f){e=c(m,f,0)},this.setState=function(m,f,u){let p=m.clippingPlanes,M=m.clipIntersection,g=m.clipShadows,d=i.get(m);if(!s||p===null||p.length===0||r&&!g)r?c(null):h();else{let x=r?0:n,S=x*4,y=d.clippingState||null;o.value=y,y=c(p,f,S,u);for(let E=0;E!==S;++E)y[E]=e[E];d.clippingState=y,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=x}};function h(){o.value!==e&&(o.value=e,o.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function c(m,f,u,p){let M=m!==null?m.length:0,g=null;if(M!==0){if(g=o.value,p!==!0||g===null){let d=u+M*4,x=f.matrixWorldInverse;l.getNormalMatrix(x),(g===null||g.length<d)&&(g=new Float32Array(d));for(let S=0,y=u;S!==M;++S,y+=4)a.copy(m[S]).applyMatrix4(x,l),a.normal.toArray(g,y),g[y+3]=a.constant}o.value=g,o.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,g}}var Yf=256,B1=3,k1=20,dd=256,pd=16,z1=3,G1=new tt,V1=new pe,Dr=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Kl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:l=G1}=r,o=this._renderer;this._setSize(a);let h=this._allocateTarget(),c=this._getSourceTarget(!0);e>0&&(c.texture.mipmapsAutoUpdate=!1);let m=o.autoClear,f=o.autoClearColor,u=o.autoClearDepth,p=o.autoClearStencil,M=t.background;o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,M===null&&(t.background=o.getClearColor(V1));let g=new Er(n,s,c);return g.position.copy(l),g.update(o,t),o.autoClear=m,o.autoClearColor=f,o.autoClearDepth=u,o.autoClearStencil=p,t.background=M,e>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(h,e)),this._applyPMREM(h),h}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Yf,Ga(t))}_fromTexture(t,e){t.mapping===Zi||t.mapping===Ms?this._setSize(t.image.length===0?Yf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=jl(t,!1,!1),n=Math.log2(t)-B1;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=jl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=H1(),this._integrationMaterial=W1());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/pd);for(let a=0;a<=n;a++){let l=i.lodToRoughness(a,n);if(a>n-z1)r.roughness.value=l,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let o=l>0?Math.log2(e)+.5*Math.log2(6/(dd*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=o,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=X1());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function H1(){return Nr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${dd}u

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
	`)}function W1(){return Nr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:pd}},`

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
	`)}function X1(){return Nr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${k1}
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
	`)}function q1(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,u=!1){return f==null?null:u?a(f):r(f)}function r(f){if(f&&f.isTexture){let u=f.mapping;if(u===La||u===Da)if(t.has(f)){let p=t.get(f).texture;return l(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let M=new Wa(p.height);return M.fromEquirectangularTexture(i,f),t.set(f,M),f.addEventListener("dispose",h),l(M.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let u=f.mapping,p=u===La||u===Da,M=u===Zi||u===Ms;if(p||M){let g=e.get(f),d=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==d)return n===null&&(n=new Dr(i)),g=p?n.fromEquirectangular(f,g):n.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),g.texture;if(g!==void 0)return g.texture;{let x=f.image;return p&&x&&x.height>0||M&&x&&o(x)?(n===null&&(n=new Dr(i)),g=p?n.fromEquirectangular(f):n.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),f.addEventListener("dispose",c),g.texture):null}}}return f}function l(f,u){return u===La?f.mapping=Zi:u===Da&&(f.mapping=Ms),f}function o(f){let u=0,p=6;for(let M=0;M<p;M++)f[M]!==void 0&&u++;return u===p}function h(f){let u=f.target;u.removeEventListener("dispose",h);let p=t.get(u);p!==void 0&&(t.delete(u),p.dispose())}function c(f){let u=f.target;u.removeEventListener("dispose",c);let p=e.get(u);p!==void 0&&(e.delete(u),p.dispose())}function m(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:m}}function Y1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Mi("WebGLRenderer: "+n+" extension not supported."),s}}}function $1(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function l(p){o(p.target)}function o(p){p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",l),delete s[p.id],a.unregister(p);let M=r.get(p);M&&(t.remove(M),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function h(p,M){return s[M.id]!==void 0||(M.addEventListener("dispose",l),s[M.id]=new WeakRef(M),a.register(M,M.id,M),e.memory.geometries++),M}function c(p){let M=p.attributes;for(let g in M)t.update(M[g],i.ARRAY_BUFFER)}function m(p){let M=p.index,g=p.attributes.position,d=0;if(g===void 0)return;let x=M!==null?M.count:g.count-1,S=g.count>=65535?vr:yr,y=new S(Math.ceil(x/3)*6,1),E=y.array;if(M!==null){let _=M.array;d=M.version;for(let v=0,L=0;v<x;v+=3){let P=_[v+0],Q=_[v+1],j=_[v+2];E[L++]=P,E[L++]=Q,E[L++]=Q,E[L++]=j,E[L++]=j,E[L++]=P}}else{d=g.version;for(let _=0,v=0;_<x;_+=3){let L=_+0,P=_+1,Q=_+2;E[v++]=L,E[v++]=P,E[v++]=P,E[v++]=Q,E[v++]=Q,E[v++]=L}}y.version=d;let b=r.get(p);b&&t.remove(b),r.set(p,y)}function f(p){let M=r.get(p);if(M){let g=p.index;g!==null&&M.version<g.version&&m(p)}else m(p);return r.get(p)}function u(){for(let p in s){let M=s[p].deref();M!==void 0&&o(M)}}return{get:h,update:c,getWireframeAttribute:f,dispose:u}}function Z1(i,t,e){let n;function s(m){n=m}let r,a;function l(m){r=m.type,a=m.bytesPerElement}function o(m,f){i.drawElements(n,f,r,m*a),e.update(f,n,1)}function h(m,f,u){u!==0&&(i.drawElementsInstanced(n,f,r,m*a,u),e.update(f,n,u))}function c(m,f,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,m,0,u);let M=0;for(let g=0;g<u;g++)M+=f[g];e.update(M,n,1)}this.setMode=s,this.setIndex=l,this.render=o,this.renderInstances=h,this.renderMultiDraw=c}function J1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,l){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=l*(r/3);break;case i.LINES:e.lines+=l*(r/2);break;case i.LINE_STRIP:e.lines+=l*(r-1);break;case i.LINE_LOOP:e.lines+=l*r;break;case i.POINTS:e.points+=l*r;break;default:Ee("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function K1(i,t,e){let n=new WeakMap,s=new Xe;function r(a,l,o){let h=a.morphTargetInfluences,c=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,m=c!==void 0?c.length:0,f=n.get(l);if(f===void 0||f.count!==m){let L=function(){_.dispose(),n.delete(l),l.removeEventListener("dispose",L)};f!==void 0&&f.texture.dispose();let u=l.morphAttributes.position!==void 0,p=l.morphAttributes.normal!==void 0,M=l.morphAttributes.color!==void 0,g=l.morphAttributes.position||[],d=l.morphAttributes.normal||[],x=l.morphAttributes.color||[],S=0;u===!0&&(S=1),p===!0&&(S=2),M===!0&&(S=3);let y=l.attributes.position.count*S,E=1;y>t.maxTextureSize&&(E=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let b=new Float32Array(y*E*4*m),_=new aa(b,y,E,m);_.type=Pn,_.needsUpdate=!0;let v=S*4;for(let P=0;P<m;P++){let Q=g[P],j=d[P],R=x[P],F=y*E*4*P;for(let V=0;V<Q.count;V++){let N=V*v;u===!0&&(s.fromBufferAttribute(Q,V),b[F+N+0]=s.x,b[F+N+1]=s.y,b[F+N+2]=s.z,b[F+N+3]=0),p===!0&&(s.fromBufferAttribute(j,V),b[F+N+4]=s.x,b[F+N+5]=s.y,b[F+N+6]=s.z,b[F+N+7]=0),M===!0&&(s.fromBufferAttribute(R,V),b[F+N+8]=s.x,b[F+N+9]=s.y,b[F+N+10]=s.z,b[F+N+11]=R.itemSize===4?s.w:1)}}f={count:m,texture:_,size:new Qt(y,E)},n.set(l,f),l.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)o.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let u=0;for(let M=0;M<h.length;M++)u+=h[M];let p=l.morphTargetsRelative?1:1-u;o.getUniforms().setValue(i,"morphTargetBaseInfluence",p),o.getUniforms().setValue(i,"morphTargetInfluences",h)}o.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),o.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function j1(i,t,e,n,s){let r=new WeakMap;function a(h){let c=s.render.frame,m=h.geometry,f=t.get(h,m);if(r.get(f)!==c&&(t.update(f),r.set(f,c)),h.isInstancedMesh&&(h.hasEventListener("dispose",o)===!1&&h.addEventListener("dispose",o),r.get(h)!==c&&(e.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&e.update(h.instanceColor,i.ARRAY_BUFFER),r.set(h,c))),h.isSkinnedMesh){let u=h.skeleton;r.get(u)!==c&&(u.update(),r.set(u,c))}return f}function l(){r=new WeakMap}function o(h){let c=h.target;c.removeEventListener("dispose",o),n.releaseStatesOfObject(c),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:a,dispose:l}}var Q1={[th]:"LINEAR_TONE_MAPPING",[eh]:"REINHARD_TONE_MAPPING",[nh]:"CINEON_TONE_MAPPING",[Pa]:"ACES_FILMIC_TONE_MAPPING",[sh]:"AGX_TONE_MAPPING",[rh]:"NEUTRAL_TONE_MAPPING",[ih]:"CUSTOM_TONE_MAPPING"};function t_(i,t,e,n,s,r){let a=new $n(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,o=null,h=null,c=new Ye;c.setAttribute("position",new we([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new we([0,2,0,0,2,0],2));let m=new Yo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new le(c,m),u=new Ra(-1,1,1,-1,0,1),p=null,M=null,g=!1,d,x=null,S=[],y=!1,E=performance.now();this.setSize=function(b,_){a.setSize(b,_),l!==null&&l.setSize(b,_),o!==null&&o.setSize(b,_);for(let v=0;v<S.length;v++){let L=S[v];L.setSize&&L.setSize(b,_)}},this.setEffects=function(b){S=b,y=S.length>0&&S[0].isRenderPass===!0;let _=a.width,v=a.height;S.length>0&&l===null&&(l=new $n(_,v,{type:di,depthBuffer:!1,stencilBuffer:!1}),o=new $n(_,v,{type:di,depthBuffer:!1,stencilBuffer:!1}));let L=s===!0&&S.some(P=>P.needsDepthTexture===!0);L!==(a.depthTexture!==null)&&(L===!0&&h===null&&(h=new $i(_,v),r===!0&&(h.format=Di,h.type=ks)),a.dispose(),a.depthTexture=L?h:null,a.resolveDepthBuffer=L,a.storeMultisampledDepthBuffer=L);for(let P=0;P<S.length;P++){let Q=S[P];Q.setSize&&Q.setSize(_,v),L&&Q.needsDepthTexture===!0&&Q.setDepthTexture&&Q.setDepthTexture(h)}},this.begin=function(b,_){if(g||b.toneMapping===Li&&S.length===0)return!1;if(x=_,_!==null){let v=_.width,L=_.height;(a.width!==v||a.height!==L)&&this.setSize(v,L)}return y===!1&&b.setRenderTarget(a),d=b.toneMapping,b.toneMapping=Li,!0},this.hasRenderPass=function(){return y},this.end=function(b){b.toneMapping=d,g=!0;let _=performance.now(),v=(_-E)/1e3;E=_;let L=a,P=l;for(let Q=0;Q<S.length;Q++){let j=S[Q];j.enabled!==!1&&(j.render(b,P,L,v),j.needsSwap!==!1&&(L=P,P=P===l?o:l))}if(p!==b.outputColorSpace||M!==b.toneMapping){p=b.outputColorSpace,M=b.toneMapping,m.defines={},Oe.getTransfer(p)===Ge&&(m.defines.SRGB_TRANSFER="");let Q=Q1[M];Q&&(m.defines[Q]=""),m.needsUpdate=!0}m.uniforms.tDiffuse.value=L.texture,b.setRenderTarget(x),b.render(f,u),x=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),o!==null&&o.dispose(),h!==null&&h.dispose(),c.dispose(),m.dispose()}}var md=new Cn,gd=new $i(1,1),_d=new ua(1),xd=new aa,yd=new zo,vd=new ha,$f=[],Zf=[],Jf=new Float32Array(16),Kf=new Float32Array(9),jf=new Float32Array(4);function Ur(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=$f[s];if(r===void 0&&(r=new Float32Array(s),$f[s]=r),t!==0){n.toArray(r,0);for(let a=1,l=0;a!==t;++a)l+=e,i[a].toArray(r,l)}return r}function un(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function fn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function tc(i,t){let e=Zf[t];e===void 0&&(e=new Int32Array(t),Zf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function e_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function n_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(un(e,t))return;i.uniform2fv(this.addr,t),fn(e,t)}}function i_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(un(e,t))return;i.uniform3fv(this.addr,t),fn(e,t)}}function s_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(un(e,t))return;i.uniform4fv(this.addr,t),fn(e,t)}}function r_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(un(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),fn(e,t)}else{if(un(e,n))return;jf.set(n),i.uniformMatrix2fv(this.addr,!1,jf),fn(e,n)}}function a_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(un(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),fn(e,t)}else{if(un(e,n))return;Kf.set(n),i.uniformMatrix3fv(this.addr,!1,Kf),fn(e,n)}}function o_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(un(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),fn(e,t)}else{if(un(e,n))return;Jf.set(n),i.uniformMatrix4fv(this.addr,!1,Jf),fn(e,n)}}function l_(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function c_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(un(e,t))return;i.uniform2iv(this.addr,t),fn(e,t)}}function h_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(un(e,t))return;i.uniform3iv(this.addr,t),fn(e,t)}}function u_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(un(e,t))return;i.uniform4iv(this.addr,t),fn(e,t)}}function f_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function d_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(un(e,t))return;i.uniform2uiv(this.addr,t),fn(e,t)}}function p_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(un(e,t))return;i.uniform3uiv(this.addr,t),fn(e,t)}}function m_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(un(e,t))return;i.uniform4uiv(this.addr,t),fn(e,t)}}function ec(i){return i.version===0&&(i.compareFunction=gh,i.needsUpdate=!0),i}function g_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=ec(gd):r=md,e.setTexture2D(t||r,s)}function __(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||yd,s)}function x_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=ec(_d):r=vd,e.setTextureCube(t||r,s)}function y_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||xd,s)}function v_(i){switch(i){case 5126:return e_;case 35664:return n_;case 35665:return i_;case 35666:return s_;case 35674:return r_;case 35675:return a_;case 35676:return o_;case 5124:case 35670:return l_;case 35667:case 35671:return c_;case 35668:case 35672:return h_;case 35669:case 35673:return u_;case 5125:return f_;case 36294:return d_;case 36295:return p_;case 36296:return m_;case 35678:case 36198:case 36298:case 36306:case 35682:return g_;case 35679:case 36299:case 36307:return __;case 35680:case 36300:case 36308:case 36293:return x_;case 36289:case 36303:case 36311:case 36292:return y_}}function M_(i,t){i.uniform1fv(this.addr,t)}function S_(i,t){let e=Ur(t,this.size,2);i.uniform2fv(this.addr,e)}function b_(i,t){let e=Ur(t,this.size,3);i.uniform3fv(this.addr,e)}function w_(i,t){let e=Ur(t,this.size,4);i.uniform4fv(this.addr,e)}function T_(i,t){let e=Ur(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function E_(i,t){let e=Ur(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function A_(i,t){let e=Ur(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function R_(i,t){i.uniform1iv(this.addr,t)}function C_(i,t){i.uniform2iv(this.addr,t)}function I_(i,t){i.uniform3iv(this.addr,t)}function P_(i,t){i.uniform4iv(this.addr,t)}function L_(i,t){i.uniform1uiv(this.addr,t)}function D_(i,t){i.uniform2uiv(this.addr,t)}function N_(i,t){i.uniform3uiv(this.addr,t)}function U_(i,t){i.uniform4uiv(this.addr,t)}function F_(i,t,e){let n=this.cache,s=t.length,r=tc(e,s);un(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=ec(gd):a=md;for(let l=0;l!==s;++l)e.setTexture2D(t[l]||a,r[l])}function O_(i,t,e){let n=this.cache,s=t.length,r=tc(e,s);un(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||yd,r[a])}function B_(i,t,e){let n=this.cache,s=t.length,r=tc(e,s);un(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=ec(_d):a=vd;for(let l=0;l!==s;++l)e.setTextureCube(t[l]||a,r[l])}function k_(i,t,e){let n=this.cache,s=t.length,r=tc(e,s);un(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||xd,r[a])}function z_(i){switch(i){case 5126:return M_;case 35664:return S_;case 35665:return b_;case 35666:return w_;case 35674:return T_;case 35675:return E_;case 35676:return A_;case 5124:case 35670:return R_;case 35667:case 35671:return C_;case 35668:case 35672:return I_;case 35669:case 35673:return P_;case 5125:return L_;case 36294:return D_;case 36295:return N_;case 36296:return U_;case 35678:case 36198:case 36298:case 36306:case 35682:return F_;case 35679:case 36299:case 36307:return O_;case 35680:case 36300:case 36308:case 36293:return B_;case 36289:case 36303:case 36311:case 36292:return k_}}var Nh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=v_(e.type)}},Uh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=z_(e.type)}},Fh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let l=s[r];l.setValue(t,e[l.id],n)}}},Ph=/(\w+)(\])?(\[|\.)?/g;function Qf(i,t){i.seq.push(t),i.map[t.id]=t}function G_(i,t,e){let n=i.name,s=n.length;for(Ph.lastIndex=0;;){let r=Ph.exec(n),a=Ph.lastIndex,l=r[1],o=r[2]==="]",h=r[3];if(o&&(l=l|0),h===void 0||h==="["&&a+2===s){Qf(e,h===void 0?new Nh(l,i,t):new Uh(l,i,t));break}else{let m=e.map[l];m===void 0&&(m=new Fh(l),Qf(e,m)),e=m}}}var Lr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let l=t.getActiveUniform(e,a),o=t.getUniformLocation(e,l.name);G_(l,o,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let l=e[r],o=n[l.id];o.needsUpdate!==!1&&l.setValue(t,o.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function td(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var V_=37297,H_=0;function W_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let l=a+1;n.push(`${l===t?">":" "} ${l}: ${e[a]}`)}return n.join(`
`)}var ed=new Ie;function X_(i){Oe._getMatrix(ed,Oe.workingColorSpace,i);let t=`mat3( ${ed.elements.map(e=>e.toFixed(4))} )`;switch(Oe.getTransfer(i)){case sa:return[t,"LinearTransferOETF"];case Ge:return[t,"sRGBTransferOETF"];default:return Ae("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function nd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let l=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+W_(i.getShaderSource(t),l)}else return r}function q_(i,t){let e=X_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Y_={[th]:"Linear",[eh]:"Reinhard",[nh]:"Cineon",[Pa]:"ACESFilmic",[sh]:"AgX",[rh]:"Neutral",[ih]:"Custom"};function $_(i,t){let e=Y_[t];return e===void 0?(Ae("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Jl=new tt;function Z_(){Oe.getLuminanceCoefficients(Jl);let i=Jl.x.toFixed(4),t=Jl.y.toFixed(4),e=Jl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function J_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ha).join(`
`)}function K_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function j_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:l}}return e}function Ha(i){return i!==""}function id(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function sd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Q_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Oh(i){return i.replace(Q_,tx)}function tx(i,t){let e=Ne[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Oh(e)}var ex=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function rd(i){return i.replace(ex,nx)}function nx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ad(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var ix={[Us]:"SHADOWMAP_TYPE_PCF",[Cr]:"SHADOWMAP_TYPE_VSM"};function sx(i){return ix[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var rx={[Ms]:"ENVMAP_MODE_REFRACTION"};function ax(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":rx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var ox={[cl]:"ENVMAP_BLENDING_MULTIPLY",[xf]:"ENVMAP_BLENDING_MIX",[yf]:"ENVMAP_BLENDING_ADD"};function lx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":ox[i.combine]||"ENVMAP_BLENDING_NONE"}function cx(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,l=e.fragmentShader,o=sx(e),h=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=ax(e),m=lx(e),f=J_(e),u=K_(r),p=s.createProgram(),M,g,d=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(M=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Ha).join(`
`),M.length>0&&(M+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Ha).join(`
`),g.length>0&&(g+=`
`)):(M=[ad(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+o:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ha).join(`
`),g=[ad(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+c:"",e.envMap?"#define "+m:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+o:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Li?"#define TONE_MAPPING":"",e.toneMapping!==Li?Ne.tonemapping_pars_fragment:"",e.toneMapping!==Li?$_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ne.colorspace_pars_fragment,q_("linearToOutputTexel",e.outputColorSpace),Z_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ha).join(`
`)),a=Oh(a),a=id(a,e),a=sd(a,e),l=Oh(l),l=id(l,e),l=sd(l,e),a=rd(a),l=rd(l),e.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,M=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,g=["#define varying in",e.glslVersion===_h?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===_h?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let x=d+M+a,S=d+g+l,y=td(s,s.VERTEX_SHADER,x),E=td(s,s.FRAGMENT_SHADER,S);s.attachShader(p,y),s.attachShader(p,E),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function b(P){if(i.debug.checkShaderErrors){let Q=s.getProgramInfoLog(p)||"",j=s.getShaderInfoLog(y)||"",R=s.getShaderInfoLog(E)||"",F=Q.trim(),V=j.trim(),N=R.trim(),I=!0,k=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(I=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,y,E);else{let D=nd(s,y,"vertex"),U=nd(s,E,"fragment");Ee("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+F+`
`+D+`
`+U)}else F!==""?Ae("WebGLProgram: Program Info Log:",F):(V===""||N==="")&&(k=!1);k&&(P.diagnostics={runnable:I,programLog:F,vertexShader:{log:V,prefix:M},fragmentShader:{log:N,prefix:g}})}s.deleteShader(y),s.deleteShader(E),_=new Lr(s,p),v=j_(s,p)}let _;this.getUniforms=function(){return _===void 0&&b(this),_};let v;this.getAttributes=function(){return v===void 0&&b(this),v};let L=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(p,V_)),L},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=H_++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=E,this}var hx=0,Bh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new kh(t),e.set(t,n)),n}},kh=class{constructor(t){this.id=hx++,this.code=t,this.usedTimes=0}};function ux(i){return i===Ss||i===Ba||i===ka}function fx(i,t,e,n,s,r){let a=new _r,l=new Bh,o=new Set,h=[],c=new Map,m=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(_){return o.add(_),_===0?"uv":`uv${_}`}function p(_,v,L,P,Q,j){let R=P.fog,F=Q.geometry,V=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?P.environment:null,N=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,I=t.get(_.envMap||V,N),k=f[_.type],D=n.precision;_.precision!==null&&(D=n.getMaxPrecision(_.precision),D!==_.precision&&Ae("WebGLProgram.getParameters:",_.precision,"not supported, using",D,"instead."));let U=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,W=U!==void 0?U.length:0,Z=0;F.morphAttributes.position!==void 0&&(Z=1),F.morphAttributes.normal!==void 0&&(Z=2),F.morphAttributes.color!==void 0&&(Z=3);let ft,X,nt,ot;if(k){let re=Ui[k];ft=re.vertexShader,X=re.fragmentShader}else{ft=_.vertexShader,X=_.fragmentShader;let re=l.getVertexShaderStage(_),Ce=l.getFragmentShaderStage(_);l.update(_,re,Ce),nt=re.id,ot=Ce.id}let $=i.getRenderTarget(),J=i.state.buffers.depth.getReversed(),ut=Q.isInstancedMesh===!0,wt=Q.isBatchedMesh===!0,Y=!!_.map,O=!!_.matcap,K=!!I,it=K&&I.isPMREMTexture===!0,Nt=!!_.aoMap,Ot=!!_.lightMap,Ht=!!_.bumpMap&&_.wireframe===!1,oe=!!_.normalMap,Me=!!_.displacementMap,be=!!_.emissiveMap,xe=!!_.metalnessMap,At=!!_.roughnessMap,kt=_.anisotropy>0,G=_.clearcoat>0,It=_.diffuseRoughness>0,Ut=_.dispersion>0,$t=_.retroreflectivity>0,St=_.iridescence>0,Tt=_.sheen>0,Bt=_.transmission>0,te=kt&&!!_.anisotropyMap,C=G&&!!_.clearcoatMap,T=G&&!!_.clearcoatNormalMap,et=G&&!!_.clearcoatRoughnessMap,Rt=It&&!!_.diffuseRoughnessMap,xt=St&&!!_.iridescenceMap,Et=St&&!!_.iridescenceThicknessMap,Pt=Tt&&!!_.sheenColorMap,pt=Tt&&!!_.sheenRoughnessMap,yt=!!_.specularMap,Vt=!!_.specularColorMap,Wt=!!_.specularIntensityMap,H=Bt&&!!_.transmissionMap,vt=Bt&&!!_.thicknessMap,Dt=!!_.gradientMap,Xt=!!_.alphaMap,ee=_.alphaTest>0,Kt=!!_.alphaHash,ge=!!_.extensions,Lt=Li;_.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(Lt=i.toneMapping);let me=it?I.isCompressedCubeTexture?I.image[0].mipmaps:I.mipmaps:null,ce={shaderID:k,shaderType:_.type,shaderName:_.name,vertexShader:ft,fragmentShader:X,defines:_.defines,customVertexShaderID:nt,customFragmentShaderID:ot,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:D,batching:wt,batchingColor:wt&&Q._colorsTexture!==null,instancing:ut,instancingColor:ut&&Q.instanceColor!==null,instancingMorph:ut&&Q.morphTexture!==null,outputColorSpace:$===null?i.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:Oe.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Y,matcap:O,envMap:K,envMapMode:K&&I.mapping,envMapPMREM:it,envMapMaxLod:it?me.length-1:null,envMapSize:it?me[0].width:null,aoMap:Nt,lightMap:Ot,bumpMap:Ht,normalMap:oe,displacementMap:Me,emissiveMap:be,normalMapObjectSpace:oe&&_.normalMapType===Sf,normalMapTangentSpace:oe&&_.normalMapType===za,packedNormalMap:oe&&_.normalMapType===za&&ux(_.normalMap.format),metalnessMap:xe,roughnessMap:At,anisotropy:kt,anisotropyMap:te,clearcoat:G,clearcoatMap:C,clearcoatNormalMap:T,clearcoatRoughnessMap:et,diffuseRoughness:It,diffuseRoughnessMap:Rt,dispersion:Ut,retroreflection:$t,iridescence:St,iridescenceMap:xt,iridescenceThicknessMap:Et,sheen:Tt,sheenColorMap:Pt,sheenRoughnessMap:pt,specularMap:yt,specularColorMap:Vt,specularIntensityMap:Wt,transmission:Bt,transmissionMap:H,thicknessMap:vt,gradientMap:Dt,opaque:_.transparent===!1&&_.blending===Ir&&_.alphaToCoverage===!1,alphaMap:Xt,alphaTest:ee,alphaHash:Kt,combine:_.combine,mapUv:Y&&u(_.map.channel),aoMapUv:Nt&&u(_.aoMap.channel),lightMapUv:Ot&&u(_.lightMap.channel),bumpMapUv:Ht&&u(_.bumpMap.channel),normalMapUv:oe&&u(_.normalMap.channel),displacementMapUv:Me&&u(_.displacementMap.channel),emissiveMapUv:be&&u(_.emissiveMap.channel),metalnessMapUv:xe&&u(_.metalnessMap.channel),roughnessMapUv:At&&u(_.roughnessMap.channel),anisotropyMapUv:te&&u(_.anisotropyMap.channel),clearcoatMapUv:C&&u(_.clearcoatMap.channel),clearcoatNormalMapUv:T&&u(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:et&&u(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Rt&&u(_.diffuseRoughnessMap.channel),iridescenceMapUv:xt&&u(_.iridescenceMap.channel),iridescenceThicknessMapUv:Et&&u(_.iridescenceThicknessMap.channel),sheenColorMapUv:Pt&&u(_.sheenColorMap.channel),sheenRoughnessMapUv:pt&&u(_.sheenRoughnessMap.channel),specularMapUv:yt&&u(_.specularMap.channel),specularColorMapUv:Vt&&u(_.specularColorMap.channel),specularIntensityMapUv:Wt&&u(_.specularIntensityMap.channel),transmissionMapUv:H&&u(_.transmissionMap.channel),thicknessMapUv:vt&&u(_.thicknessMap.channel),alphaMapUv:Xt&&u(_.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(oe||kt),vertexNormals:!!F.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:Q.isPoints===!0&&!!F.attributes.uv&&(Y||Xt),fog:!!R,useFog:_.fog===!0,fogExp2:!!R&&R.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||F.attributes.normal===void 0&&oe===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:J,skinning:Q.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:W,morphTextureStride:Z,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbeGrids:j.filter(re=>re.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:Lt,decodeVideoTexture:Y&&_.map.isVideoTexture===!0&&Oe.getTransfer(_.map.colorSpace)===Ge,decodeVideoTextureEmissive:be&&_.emissiveMap.isVideoTexture===!0&&Oe.getTransfer(_.emissiveMap.colorSpace)===Ge,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===He,flipSided:_.side===hn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:ge&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ge&&_.extensions.multiDraw===!0||wt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return ce.vertexUv1s=o.has(1),ce.vertexUv2s=o.has(2),ce.vertexUv3s=o.has(3),o.clear(),ce}function M(_){let v=[];if(_.shaderID?v.push(_.shaderID):(v.push(_.customVertexShaderID),v.push(_.customFragmentShaderID)),_.defines!==void 0)for(let L in _.defines)v.push(L),v.push(_.defines[L]);return _.isRawShaderMaterial===!1&&(g(v,_),d(v,_)),v.push(_.customProgramCacheKey),v.join()}function g(_,v){_.push(v.precision),_.push(v.outputColorSpace),_.push(v.envMapMode),_.push(v.envMapPMREM),_.push(v.envMapMaxLod),_.push(v.envMapSize),_.push(v.mapUv),_.push(v.alphaMapUv),_.push(v.lightMapUv),_.push(v.aoMapUv),_.push(v.bumpMapUv),_.push(v.normalMapUv),_.push(v.displacementMapUv),_.push(v.emissiveMapUv),_.push(v.metalnessMapUv),_.push(v.roughnessMapUv),_.push(v.anisotropyMapUv),_.push(v.clearcoatMapUv),_.push(v.clearcoatNormalMapUv),_.push(v.clearcoatRoughnessMapUv),_.push(v.diffuseRoughnessMapUv),_.push(v.iridescenceMapUv),_.push(v.iridescenceThicknessMapUv),_.push(v.sheenColorMapUv),_.push(v.sheenRoughnessMapUv),_.push(v.specularMapUv),_.push(v.specularColorMapUv),_.push(v.specularIntensityMapUv),_.push(v.transmissionMapUv),_.push(v.thicknessMapUv),_.push(v.combine),_.push(v.fogExp2),_.push(v.sizeAttenuation),_.push(v.morphTargetsCount),_.push(v.numSunLights),_.push(v.numDirLights),_.push(v.numPointLights),_.push(v.numSpotLights),_.push(v.numSpotLightMaps),_.push(v.numHemiLights),_.push(v.numRectAreaLights),_.push(v.numSunLightShadows),_.push(v.numDirLightShadows),_.push(v.numPointLightShadows),_.push(v.numSpotLightShadows),_.push(v.numSpotLightShadowsWithMaps),_.push(v.numLightProbeGrids),_.push(v.shadowMapType),_.push(v.toneMapping),_.push(v.numClippingPlanes),_.push(v.numClipIntersection),_.push(v.depthPacking)}function d(_,v){a.disableAll(),v.instancing&&a.enable(0),v.instancingColor&&a.enable(1),v.instancingMorph&&a.enable(2),v.matcap&&a.enable(3),v.envMap&&a.enable(4),v.normalMapObjectSpace&&a.enable(5),v.normalMapTangentSpace&&a.enable(6),v.clearcoat&&a.enable(7),v.iridescence&&a.enable(8),v.alphaTest&&a.enable(9),v.vertexColors&&a.enable(10),v.vertexAlphas&&a.enable(11),v.vertexUv1s&&a.enable(12),v.vertexUv2s&&a.enable(13),v.vertexUv3s&&a.enable(14),v.vertexTangents&&a.enable(15),v.anisotropy&&a.enable(16),v.alphaHash&&a.enable(17),v.batching&&a.enable(18),v.dispersion&&a.enable(19),v.retroreflection&&a.enable(24),v.diffuseRoughness&&a.enable(25),v.batchingColor&&a.enable(20),v.gradientMap&&a.enable(21),v.packedNormalMap&&a.enable(22),v.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reversedDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),v.numLightProbeGrids>0&&a.enable(22),v.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function x(_){let v=f[_.type],L;if(v){let P=Ui[v];L=Gf.clone(P.uniforms)}else L=_.uniforms;return L}function S(_,v){let L=c.get(v);return L!==void 0?++L.usedTimes:(L=new cx(i,v,_,s),h.push(L),c.set(v,L)),L}function y(_){if(--_.usedTimes===0){let v=h.indexOf(_);h[v]=h[h.length-1],h.pop(),c.delete(_.cacheKey),_.destroy()}}function E(_){l.remove(_)}function b(){l.dispose()}return{getParameters:p,getProgramCacheKey:M,getUniforms:x,acquireProgram:S,releaseProgram:y,releaseShaderCache:E,programs:h,dispose:b}}function dx(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let l=i.get(a);return l===void 0&&(l={},i.set(a,l)),l}function n(a){i.delete(a)}function s(a,l,o){i.get(a)[l]=o}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function px(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function od(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function ld(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f){let u=0;return f.isInstancedMesh&&(u+=2),f.isSkinnedMesh&&(u+=1),u}function l(f,u,p,M,g,d){let x=i[t];return x===void 0?(x={id:f.id,object:f,geometry:u,material:p,materialVariant:a(f),groupOrder:M,renderOrder:f.renderOrder,z:g,group:d},i[t]=x):(x.id=f.id,x.object=f,x.geometry=u,x.material=p,x.materialVariant=a(f),x.groupOrder=M,x.renderOrder=f.renderOrder,x.z=g,x.group=d),t++,x}function o(f,u,p,M,g,d,x){x.reversedDepth===!0&&(g=-g);let S=l(f,u,p,M,g,d);p.transmission>0?n.push(S):p.transparent===!0?s.push(S):e.push(S)}function h(f,u,p,M,g,d){let x=l(f,u,p,M,g,d);p.transmission>0?n.unshift(x):p.transparent===!0?s.unshift(x):e.unshift(x)}function c(f,u){e.length>1&&e.sort(f||px),n.length>1&&n.sort(u||od),s.length>1&&s.sort(u||od)}function m(){for(let f=t,u=i.length;f<u;f++){let p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:h,finish:m,sort:c}}function mx(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new ld,i.set(n,[a])):s>=r.length?(a=new ld,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function gx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new tt,color:new pe};break;case"SpotLight":e={position:new tt,direction:new tt,color:new pe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new tt,color:new pe,distance:0,decay:0};break;case"HemisphereLight":e={direction:new tt,skyColor:new pe,groundColor:new pe};break;case"RectAreaLight":e={color:new pe,position:new tt,halfWidth:new tt,halfHeight:new tt};break}return i[t.id]=e,e}}}function _x(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var xx=0;function yx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function vx(i){let t=new gx,e=_x(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new tt,r=new Ve,a=new Ve;function l(h){let c=0,m=0,f=0,u=0,p=0,M=0,g=0,d=0,x=0,S=0,y=0,E=0,b=0,_=0,v=0,L=0;h.sort(yx);for(let Q=0,j=h.length;Q<j;Q++){let R=h[Q],F=R.color,V=R.intensity,N=R.distance,I=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===Ss?I=R.shadow.map.texture:I=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)c+=F.r*V,m+=F.g*V,f+=F.b*V;else if(R.isSunLight){let k=t.get(R);if(k.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let D=R.shadow,U=e.get(R);U.shadowIntensity=D.intensity,U.shadowBias=D.bias,U.shadowNormalBias=D.normalBias,U.shadowRadius=D.radius,U.shadowMapSize.copy(D.mapSize).multiply(D.getFrameExtents()),n.sunShadow[p]=U,n.sunShadowMap[p]=I;let W=D.getViewportCount();for(let Z=0;Z<W;Z++)n.sunShadowMatrix[M+Z]=D.getMatrix(Z),n.sunShadowCascade[M+Z]=D._cascadeData[Z];M+=W,p++}n.sun[u]=k,u++}else if(R.isDirectionalLight){let k=t.get(R);if(k.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let D=R.shadow,U=e.get(R);U.shadowIntensity=D.intensity,U.shadowBias=D.bias,U.shadowNormalBias=D.normalBias,U.shadowRadius=D.radius,U.shadowMapSize=D.mapSize,n.directionalShadow[g]=U,n.directionalShadowMap[g]=I,n.directionalShadowMatrix[g]=R.shadow.matrix,E++}n.directional[g]=k,g++}else if(R.isSpotLight){let k=t.get(R);k.position.setFromMatrixPosition(R.matrixWorld),k.color.copy(F).multiplyScalar(V),k.distance=N,k.coneCos=Math.cos(R.angle),k.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),k.decay=R.decay,n.spot[x]=k;let D=R.shadow;if(R.map&&(n.spotLightMap[v]=R.map,v++,D.updateMatrices(R),R.castShadow&&L++),n.spotLightMatrix[x]=D.matrix,R.castShadow){let U=e.get(R);U.shadowIntensity=D.intensity,U.shadowBias=D.bias,U.shadowNormalBias=D.normalBias,U.shadowRadius=D.radius,U.shadowMapSize=D.mapSize,n.spotShadow[x]=U,n.spotShadowMap[x]=I,_++}x++}else if(R.isRectAreaLight){let k=t.get(R);k.color.copy(F).multiplyScalar(V),k.halfWidth.set(R.width*.5,0,0),k.halfHeight.set(0,R.height*.5,0),n.rectArea[S]=k,S++}else if(R.isPointLight){let k=t.get(R);if(k.color.copy(R.color).multiplyScalar(R.intensity),k.distance=R.distance,k.decay=R.decay,R.castShadow){let D=R.shadow,U=e.get(R);U.shadowIntensity=D.intensity,U.shadowBias=D.bias,U.shadowNormalBias=D.normalBias,U.shadowRadius=D.radius,U.shadowMapSize=D.mapSize,U.shadowCameraNear=D.camera.near,U.shadowCameraFar=D.camera.far,n.pointShadow[d]=U,n.pointShadowMap[d]=I,n.pointShadowMatrix[d]=R.shadow.matrix,b++}n.point[d]=k,d++}else if(R.isHemisphereLight){let k=t.get(R);k.skyColor.copy(R.color).multiplyScalar(V),k.groundColor.copy(R.groundColor).multiplyScalar(V),n.hemi[y]=k,y++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ae.LTC_FLOAT_1,n.rectAreaLTC2=ae.LTC_FLOAT_2):(n.rectAreaLTC1=ae.LTC_HALF_1,n.rectAreaLTC2=ae.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=m,n.ambient[2]=f;let P=n.hash;(P.sunLength!==u||P.directionalLength!==g||P.pointLength!==d||P.spotLength!==x||P.rectAreaLength!==S||P.hemiLength!==y||P.numSunShadows!==p||P.numDirectionalShadows!==E||P.numPointShadows!==b||P.numSpotShadows!==_||P.numSpotMaps!==v)&&(n.sun.length=u,n.directional.length=g,n.spot.length=x,n.rectArea.length=S,n.point.length=d,n.hemi.length=y,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+v-L,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=L,P.sunLength=u,P.directionalLength=g,P.pointLength=d,P.spotLength=x,P.rectAreaLength=S,P.hemiLength=y,P.numSunShadows=p,P.numDirectionalShadows=E,P.numPointShadows=b,P.numSpotShadows=_,P.numSpotMaps=v,n.version=xx++)}function o(h,c){let m=0,f=0,u=0,p=0,M=0,g=0,d=c.matrixWorldInverse;for(let x=0,S=h.length;x<S;x++){let y=h[x];if(y.isSunLight){let E=n.sun[m];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(d),m++}else if(y.isDirectionalLight){let E=n.directional[f];E.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(d),f++}else if(y.isSpotLight){let E=n.spot[p];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(d),E.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(d),p++}else if(y.isRectAreaLight){let E=n.rectArea[M];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(d),a.identity(),r.copy(y.matrixWorld),r.premultiply(d),a.extractRotation(r),E.halfWidth.set(y.width*.5,0,0),E.halfHeight.set(0,y.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),M++}else if(y.isPointLight){let E=n.point[u];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(d),u++}else if(y.isHemisphereLight){let E=n.hemi[g];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(d),g++}}}return{setup:l,setupView:o,state:n}}function cd(i){let t=new vx(i),e=[],n=[],s=[];function r(m){c.camera=m,e.length=0,n.length=0,s.length=0}function a(m){m.isLightProbeGrid?s.push(m):e.push(m)}function l(m){n.push(m)}function o(){t.setup(e),s.sort((m,f)=>m.priority-f.priority||m.id-f.id)}function h(m){t.setupView(e,m)}let c={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:c,setupLights:o,setupLightsView:h,pushLight:a,pushShadow:l}}function Mx(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),l;return a===void 0?(l=new cd(i),t.set(s,[l])):r>=a.length?(l=new cd(i),a.push(l)):l=a[r],l}function n(){t=new WeakMap}return{get:e,dispose:n}}var Sx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,bx=`uniform sampler2D shadow_pass;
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
}`,wx=[new tt(1,0,0),new tt(-1,0,0),new tt(0,1,0),new tt(0,-1,0),new tt(0,0,1),new tt(0,0,-1)],Tx=[new tt(0,-1,0),new tt(0,-1,0),new tt(0,0,1),new tt(0,0,-1),new tt(0,-1,0),new tt(0,-1,0)],hd=new Ve,Va=new tt,Lh=new tt;function Ex(i,t,e){let n=new ds,s=new Qt,r=new Qt,a=new Xe,l=new $o,o=new Zo,h={},c=e.maxTextureSize,m={[vs]:hn,[hn]:vs,[He]:He},f=new Pi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Qt},radius:{value:4}},vertexShader:Sx,fragmentShader:bx}),u=f.clone();u.defines.HORIZONTAL_PASS=1;let p=new Ye;p.setAttribute("position",new qn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new le(p,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Us;let d=this.type;this.render=function(b,_,v){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||b.length===0)return;this.type===ju&&(Ae("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Us);let L=i.getRenderTarget(),P=i.getActiveCubeFace(),Q=i.getActiveMipmapLevel(),j=i.state;j.setBlending(Fs),j.buffers.depth.getReversed()===!0?j.buffers.color.setClear(0,0,0,0):j.buffers.color.setClear(1,1,1,1),j.buffers.depth.setTest(!0),j.setScissorTest(!1);let R=d!==this.type;R&&_.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(V=>V.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,V=b.length;F<V;F++){let N=b[F],I=N.shadow;if(I===void 0){Ae("WebGLShadowMap:",N,"has no shadow.");continue}if(I.autoUpdate===!1&&I.needsUpdate===!1)continue;s.copy(I.mapSize);let k=I.getFrameExtents();s.multiply(k),r.copy(I.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/k.x),s.x=r.x*k.x,I.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/k.y),s.y=r.y*k.y,I.mapSize.y=r.y));let D=i.state.buffers.depth.getReversed();if(I.camera._reversedDepth=D,I.map===null||R===!0){if(I.map!==null&&(I.map.depthTexture!==null&&(I.map.depthTexture.dispose(),I.map.depthTexture=null),I.map.dispose()),this.type===Cr){if(N.isPointLight){Ae("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}I.map=new $n(s.x,s.y,{format:Ss,type:di,minFilter:Rn,magFilter:Rn,generateMipmaps:!1}),I.map.texture.name=N.name+".shadowMap",I.map.depthTexture=new $i(s.x,s.y,Pn),I.map.depthTexture.name=N.name+".shadowMapDepth",I.map.depthTexture.format=bi,I.map.depthTexture.compareFunction=null,I.map.depthTexture.minFilter=nn,I.map.depthTexture.magFilter=nn}else N.isPointLight?(I.map=new Wa(s.x),I.map.depthTexture=new ua(s.x,fi)):(I.map=new $n(s.x,s.y),I.map.depthTexture=new $i(s.x,s.y,fi)),I.map.depthTexture.name=N.name+".shadowMap",I.map.depthTexture.format=bi,this.type===Us?(I.map.depthTexture.compareFunction=D?mh:ph,I.map.depthTexture.minFilter=Rn,I.map.depthTexture.magFilter=Rn):(I.map.depthTexture.compareFunction=null,I.map.depthTexture.minFilter=nn,I.map.depthTexture.magFilter=nn);I.camera.updateProjectionMatrix()}I.map.isWebGLCubeRenderTarget!==!0&&(I.map.width!==s.x||I.map.height!==s.y)&&I.map.setSize(s.x,s.y);let U=I.map.isWebGLCubeRenderTarget?6:I.getViewportCount();N.isPointLight!==!0&&I.updateMatrices(N,v);let W=(I.camera.layers.mask&4294967294)!==0?I.camera.layers:v.layers;for(let Z=0;Z<U;Z++){let ft=I.getCamera(Z);if(N.isPointLight){let X=I.camera,nt=I.matrix,ot=N.distance||X.far;ot!==X.far&&(X.far=ot,X.updateProjectionMatrix()),Va.setFromMatrixPosition(N.matrixWorld),X.position.copy(Va),Lh.copy(X.position),Lh.add(wx[Z]),X.up.copy(Tx[Z]),X.lookAt(Lh),X.updateMatrixWorld(),nt.makeTranslation(-Va.x,-Va.y,-Va.z),hd.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),I._frustum.setFromProjectionMatrix(hd,X.coordinateSystem,X.reversedDepth)}if(I.map.isWebGLCubeRenderTarget)i.setRenderTarget(I.map,Z),i.clear();else{Z===0&&(i.setRenderTarget(I.map),i.clear());let X=I.getViewport(Z);a.set(r.x*X.x,r.y*X.y,r.x*X.z,r.y*X.w),j.viewport(a)}n=I.getFrustum(Z),y(_,v,ft,N,W,this.type)}I.isPointLightShadow!==!0&&this.type===Cr&&x(I,v),I.needsUpdate=!1}d=this.type,g.needsUpdate=!1,i.setRenderTarget(L,P,Q)};function x(b,_){let v=t.update(M);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,u.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),b.mapPass===null?b.mapPass=new $n(s.x,s.y,{format:Ss,type:di}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),f.uniforms.shadow_pass.value=b.map.depthTexture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(_,null,v,f,M,null),u.uniforms.shadow_pass.value=b.mapPass.texture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(_,null,v,u,M,null)}function S(b,_,v,L){let P=null,Q=v.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(Q!==void 0)P=Q;else if(P=v.isPointLight===!0?o:l,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let j=P.uuid,R=_.uuid,F=h[j];F===void 0&&(F={},h[j]=F);let V=F[R];V===void 0&&(V=P.clone(),F[R]=V,_.addEventListener("dispose",E)),P=V}if(P.visible=_.visible,P.wireframe=_.wireframe,L===Cr?P.side=_.shadowSide!==null?_.shadowSide:_.side:P.side=_.shadowSide!==null?_.shadowSide:m[_.side],P.alphaMap=_.alphaMap,P.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,P.map=_.map,P.clipShadows=_.clipShadows,P.clippingPlanes=_.clippingPlanes,P.clipIntersection=_.clipIntersection,P.displacementMap=_.displacementMap,P.displacementScale=_.displacementScale,P.displacementBias=_.displacementBias,P.wireframeLinewidth=_.wireframeLinewidth,P.linewidth=_.linewidth,v.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let j=i.properties.get(P);j.light=v}return P}function y(b,_,v,L,P,Q){if(b.visible===!1)return;if(b.layers.test(P)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&Q===Cr)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,b.matrixWorld);let F=t.update(b),V=b.material;if(Array.isArray(V)){let N=F.groups;for(let I=0,k=N.length;I<k;I++){let D=N[I],U=V[D.materialIndex];if(U&&U.visible){let W=S(b,U,L,Q);b.onBeforeShadow(i,b,_,v,F,W,D),i.renderBufferDirect(v,null,F,W,b,D),b.onAfterShadow(i,b,_,v,F,W,D)}}}else if(V.visible){let N=S(b,V,L,Q);b.onBeforeShadow(i,b,_,v,F,N,null),i.renderBufferDirect(v,null,F,N,b,null),b.onAfterShadow(i,b,_,v,F,N,null)}}let R=b.children;for(let F=0,V=R.length;F<V;F++)y(R[F],_,v,L,P,Q)}function E(b){b.target.removeEventListener("dispose",E);for(let v in h){let L=h[v],P=b.target.uuid;P in L&&(L[P].dispose(),delete L[P])}}}function Ax(i,t){function e(){let H=!1,vt=new Xe,Dt=null,Xt=new Xe(0,0,0,0);return{setMask:function(ee){Dt!==ee&&!H&&(i.colorMask(ee,ee,ee,ee),Dt=ee)},setLocked:function(ee){H=ee},setClear:function(ee,Kt,ge,Lt,me){me===!0&&(ee*=Lt,Kt*=Lt,ge*=Lt),vt.set(ee,Kt,ge,Lt),Xt.equals(vt)===!1&&(i.clearColor(ee,Kt,ge,Lt),Xt.copy(vt))},reset:function(){H=!1,Dt=null,Xt.set(-1,0,0,0)}}}function n(){let H=!1,vt=!1,Dt=null,Xt=null,ee=null;return{setReversed:function(Kt){if(vt!==Kt){let ge=t.get("EXT_clip_control");Kt?ge.clipControlEXT(ge.LOWER_LEFT_EXT,ge.ZERO_TO_ONE_EXT):ge.clipControlEXT(ge.LOWER_LEFT_EXT,ge.NEGATIVE_ONE_TO_ONE_EXT),vt=Kt;let Lt=ee;ee=null,this.setClear(Lt)}},getReversed:function(){return vt},setTest:function(Kt){Kt?J(i.DEPTH_TEST):ut(i.DEPTH_TEST)},setMask:function(Kt){Dt!==Kt&&!H&&(i.depthMask(Kt),Dt=Kt)},setFunc:function(Kt){if(vt&&(Kt=Df[Kt]),Xt!==Kt){switch(Kt){case Co:i.depthFunc(i.NEVER);break;case Io:i.depthFunc(i.ALWAYS);break;case Po:i.depthFunc(i.LESS);break;case fr:i.depthFunc(i.LEQUAL);break;case Lo:i.depthFunc(i.EQUAL);break;case Do:i.depthFunc(i.GEQUAL);break;case No:i.depthFunc(i.GREATER);break;case Uo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Xt=Kt}},setLocked:function(Kt){H=Kt},setClear:function(Kt){ee!==Kt&&(ee=Kt,vt&&(Kt=1-Kt),i.clearDepth(Kt))},reset:function(){H=!1,Dt=null,Xt=null,ee=null,vt=!1}}}function s(){let H=!1,vt=null,Dt=null,Xt=null,ee=null,Kt=null,ge=null,Lt=null,me=null;return{setTest:function(ce){H||(ce?J(i.STENCIL_TEST):ut(i.STENCIL_TEST))},setMask:function(ce){vt!==ce&&!H&&(i.stencilMask(ce),vt=ce)},setFunc:function(ce,re,Ce){(Dt!==ce||Xt!==re||ee!==Ce)&&(i.stencilFunc(ce,re,Ce),Dt=ce,Xt=re,ee=Ce)},setOp:function(ce,re,Ce){(Kt!==ce||ge!==re||Lt!==Ce)&&(i.stencilOp(ce,re,Ce),Kt=ce,ge=re,Lt=Ce)},setLocked:function(ce){H=ce},setClear:function(ce){me!==ce&&(i.clearStencil(ce),me=ce)},reset:function(){H=!1,vt=null,Dt=null,Xt=null,ee=null,Kt=null,ge=null,Lt=null,me=null}}}let r=new e,a=new n,l=new s,o={},h=new WeakMap,c={},m={},f={},u=new WeakMap,p=[],M=null,g=!1,d=null,x=null,S=null,y=null,E=null,b=null,_=null,v=new pe(0,0,0),L=0,P=!1,Q=null,j=null,R=null,F=null,V=null,N=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),I=!1,k=0,D=i.getParameter(i.VERSION);D.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(D)[1]),I=k>=1):D.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(D)[1]),I=k>=2);let U=null,W={},Z=i.getParameter(i.SCISSOR_BOX),ft=i.getParameter(i.VIEWPORT),X=new Xe().fromArray(Z),nt=new Xe().fromArray(ft);function ot(H,vt,Dt,Xt){let ee=new Uint8Array(4),Kt=i.createTexture();i.bindTexture(H,Kt),i.texParameteri(H,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(H,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ge=0;ge<Dt;ge++)H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY?i.texImage3D(vt,0,i.RGBA,1,1,Xt,0,i.RGBA,i.UNSIGNED_BYTE,ee):i.texImage2D(vt+ge,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ee);return Kt}let $={};$[i.TEXTURE_2D]=ot(i.TEXTURE_2D,i.TEXTURE_2D,1),$[i.TEXTURE_CUBE_MAP]=ot(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[i.TEXTURE_2D_ARRAY]=ot(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),$[i.TEXTURE_3D]=ot(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),l.setClear(0),J(i.DEPTH_TEST),a.setFunc(fr),oe(!1),Me(Zc),J(i.CULL_FACE),Ot(Fs);function J(H){c[H]!==!0&&(i.enable(H),c[H]=!0)}function ut(H){c[H]!==!1&&(i.disable(H),c[H]=!1)}function wt(H,vt){return H===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===vt&&f[i.READ_FRAMEBUFFER]===vt?!1:(i.bindFramebuffer(i.FRAMEBUFFER,vt),f[i.DRAW_FRAMEBUFFER]=vt,f[i.READ_FRAMEBUFFER]=vt,!0):f[H]===vt?!1:(i.bindFramebuffer(H,vt),f[H]=vt,!0)}function Y(H){return H===i.FRAMEBUFFER&&(H=i.DRAW_FRAMEBUFFER),f[H]||null}function O(H,vt){let Dt=p,Xt=!1;if(H){Dt=u.get(vt),Dt===void 0&&(Dt=[],u.set(vt,Dt));let ee=H.textures;if(Dt.length!==ee.length||Dt[0]!==i.COLOR_ATTACHMENT0){for(let Kt=0,ge=ee.length;Kt<ge;Kt++)Dt[Kt]=i.COLOR_ATTACHMENT0+Kt;Dt.length=ee.length,Xt=!0}}else Dt[0]!==i.BACK&&(Dt[0]=i.BACK,Xt=!0);Xt&&i.drawBuffers(Dt)}function K(H){return M!==H?(i.useProgram(H),M=H,!0):!1}let it={[Os]:i.FUNC_ADD,[tf]:i.FUNC_SUBTRACT,[ef]:i.FUNC_REVERSE_SUBTRACT};it[nf]=i.MIN,it[sf]=i.MAX;let Nt={[rf]:i.ZERO,[af]:i.ONE,[of]:i.SRC_COLOR,[jc]:i.SRC_ALPHA,[df]:i.SRC_ALPHA_SATURATE,[uf]:i.DST_COLOR,[cf]:i.DST_ALPHA,[lf]:i.ONE_MINUS_SRC_COLOR,[Qc]:i.ONE_MINUS_SRC_ALPHA,[ff]:i.ONE_MINUS_DST_COLOR,[hf]:i.ONE_MINUS_DST_ALPHA,[pf]:i.CONSTANT_COLOR,[mf]:i.ONE_MINUS_CONSTANT_COLOR,[gf]:i.CONSTANT_ALPHA,[_f]:i.ONE_MINUS_CONSTANT_ALPHA};function Ot(H,vt,Dt,Xt,ee,Kt,ge,Lt,me,ce){if(H===Fs){g===!0&&(ut(i.BLEND),g=!1);return}if(g===!1&&(J(i.BLEND),g=!0),H!==Qu){if(H!==d||ce!==P){if((x!==Os||E!==Os)&&(i.blendEquation(i.FUNC_ADD),x=Os,E=Os),ce)switch(H){case Ir:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ui:i.blendFunc(i.ONE,i.ONE);break;case Jc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Kc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ee("WebGLState: Invalid blending: ",H);break}else switch(H){case Ir:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ui:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Jc:Ee("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Kc:Ee("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ee("WebGLState: Invalid blending: ",H);break}S=null,y=null,b=null,_=null,v.set(0,0,0),L=0,d=H,P=ce}return}ee=ee||vt,Kt=Kt||Dt,ge=ge||Xt,(vt!==x||ee!==E)&&(i.blendEquationSeparate(it[vt],it[ee]),x=vt,E=ee),(Dt!==S||Xt!==y||Kt!==b||ge!==_)&&(i.blendFuncSeparate(Nt[Dt],Nt[Xt],Nt[Kt],Nt[ge]),S=Dt,y=Xt,b=Kt,_=ge),(Lt.equals(v)===!1||me!==L)&&(i.blendColor(Lt.r,Lt.g,Lt.b,me),v.copy(Lt),L=me),d=H,P=!1}function Ht(H,vt){H.side===He?ut(i.CULL_FACE):J(i.CULL_FACE);let Dt=H.side===hn;vt&&(Dt=!Dt),oe(Dt),H.blending===Ir&&H.transparent===!1?Ot(Fs):Ot(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),a.setFunc(H.depthFunc),a.setTest(H.depthTest),a.setMask(H.depthWrite),r.setMask(H.colorWrite);let Xt=H.stencilWrite;l.setTest(Xt),Xt&&(l.setMask(H.stencilWriteMask),l.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),l.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),xe(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?J(i.SAMPLE_ALPHA_TO_COVERAGE):ut(i.SAMPLE_ALPHA_TO_COVERAGE)}function oe(H){Q!==H&&(H?i.frontFace(i.CW):i.frontFace(i.CCW),Q=H)}function Me(H){H!==Ju?(J(i.CULL_FACE),H!==j&&(H===Zc?i.cullFace(i.BACK):H===Ku?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ut(i.CULL_FACE),j=H}function be(H){H!==R&&(I&&i.lineWidth(H),R=H)}function xe(H,vt,Dt){H?(J(i.POLYGON_OFFSET_FILL),(F!==vt||V!==Dt)&&(F=vt,V=Dt,a.getReversed()&&(vt=-vt,Dt=-Dt),i.polygonOffset(vt,Dt))):ut(i.POLYGON_OFFSET_FILL)}function At(H){H?J(i.SCISSOR_TEST):ut(i.SCISSOR_TEST)}function kt(H){H===void 0&&(H=i.TEXTURE0+N-1),U!==H&&(i.activeTexture(H),U=H)}function G(H,vt,Dt){Dt===void 0&&(U===null?Dt=i.TEXTURE0+N-1:Dt=U);let Xt=W[Dt];Xt===void 0&&(Xt={type:void 0,texture:void 0},W[Dt]=Xt),(Xt.type!==H||Xt.texture!==vt)&&(U!==Dt&&(i.activeTexture(Dt),U=Dt),i.bindTexture(H,vt||$[H]),Xt.type=H,Xt.texture=vt)}function It(){let H=W[U];H!==void 0&&H.type!==void 0&&(i.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function Ut(){try{i.compressedTexImage2D(...arguments)}catch(H){Ee("WebGLState:",H)}}function $t(){try{i.compressedTexImage3D(...arguments)}catch(H){Ee("WebGLState:",H)}}function St(){try{i.texSubImage2D(...arguments)}catch(H){Ee("WebGLState:",H)}}function Tt(){try{i.texSubImage3D(...arguments)}catch(H){Ee("WebGLState:",H)}}function Bt(){try{i.compressedTexSubImage2D(...arguments)}catch(H){Ee("WebGLState:",H)}}function te(){try{i.compressedTexSubImage3D(...arguments)}catch(H){Ee("WebGLState:",H)}}function C(){try{i.texStorage2D(...arguments)}catch(H){Ee("WebGLState:",H)}}function T(){try{i.texStorage3D(...arguments)}catch(H){Ee("WebGLState:",H)}}function et(){try{i.texImage2D(...arguments)}catch(H){Ee("WebGLState:",H)}}function Rt(){try{i.texImage3D(...arguments)}catch(H){Ee("WebGLState:",H)}}function xt(H){return m[H]!==void 0?m[H]:i.getParameter(H)}function Et(H,vt){m[H]!==vt&&(i.pixelStorei(H,vt),m[H]=vt)}function Pt(H){X.equals(H)===!1&&(i.scissor(H.x,H.y,H.z,H.w),X.copy(H))}function pt(H){nt.equals(H)===!1&&(i.viewport(H.x,H.y,H.z,H.w),nt.copy(H))}function yt(H,vt){let Dt=h.get(vt);Dt===void 0&&(Dt=new WeakMap,h.set(vt,Dt));let Xt=Dt.get(H);Xt===void 0&&(Xt=i.getUniformBlockIndex(vt,H.name),i.uniformBlockBinding(vt,Xt,Xt),Dt.set(H,Xt))}function Vt(H,vt,Dt){let ee=h.get(vt).get(H);o[ee]!==Dt&&(i.bindBufferBase(i.UNIFORM_BUFFER,ee,Dt),o[ee]=Dt)}function Wt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),c={},m={},U=null,W={},f={},o={},u=new WeakMap,p=[],M=null,g=!1,d=null,x=null,S=null,y=null,E=null,b=null,_=null,v=new pe(0,0,0),L=0,P=!1,Q=null,j=null,R=null,F=null,V=null,X.set(0,0,i.canvas.width,i.canvas.height),nt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),l.reset()}return{buffers:{color:r,depth:a,stencil:l},enable:J,disable:ut,bindFramebuffer:wt,getBoundFramebuffer:Y,drawBuffers:O,useProgram:K,setBlending:Ot,setMaterial:Ht,setFlipSided:oe,setCullFace:Me,setLineWidth:be,setPolygonOffset:xe,setScissorTest:At,activeTexture:kt,bindTexture:G,unbindTexture:It,compressedTexImage2D:Ut,compressedTexImage3D:$t,texImage2D:et,texImage3D:Rt,pixelStorei:Et,getParameter:xt,updateUBOMapping:yt,uniformBlockBinding:Vt,texStorage2D:C,texStorage3D:T,texSubImage2D:St,texSubImage3D:Tt,compressedTexSubImage2D:Bt,compressedTexSubImage3D:te,scissor:Pt,viewport:pt,reset:Wt}}function Rx(i,t,e,n,s,r,a){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Qt,c=new WeakMap,m=new Set,f,u=new WeakMap,p=new Set,M=new FinalizationRegistry(C=>p.delete(C)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(C,T){return g?new OffscreenCanvas(C,T):ra("canvas")}function x(C,T,et){let Rt=1,xt=te(C);if((xt.width>et||xt.height>et)&&(Rt=et/Math.max(xt.width,xt.height)),Rt<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let Et=Math.floor(Rt*xt.width),Pt=Math.floor(Rt*xt.height);f===void 0&&(f=d(Et,Pt));let pt=T?d(Et,Pt):f;return pt.width=Et,pt.height=Pt,pt.getContext("2d").drawImage(C,0,0,Et,Pt),Ae("WebGLRenderer: Texture has been resized from ("+xt.width+"x"+xt.height+") to ("+Et+"x"+Pt+")."),pt}else return"data"in C&&Ae("WebGLRenderer: Image in DataTexture is too big ("+xt.width+"x"+xt.height+")."),C;return C}function S(C){return C.type===Pn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function y(C){i.generateMipmap(C)}function E(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(C,T,et,Rt,xt,Et=!1){if(C!==null){if(i[C]!==void 0)return i[C];Ae("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Pt;Rt&&(Pt=t.get("EXT_texture_norm16"),Pt||Ae("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let pt=T;if(T===i.RED&&(et===i.FLOAT&&(pt=i.R32F),et===i.HALF_FLOAT&&(pt=i.R16F),et===i.UNSIGNED_BYTE&&(pt=i.R8),et===i.UNSIGNED_SHORT&&Pt&&(pt=Pt.R16_EXT),et===i.SHORT&&Pt&&(pt=Pt.R16_SNORM_EXT)),T===i.RED_INTEGER&&(et===i.UNSIGNED_BYTE&&(pt=i.R8UI),et===i.UNSIGNED_SHORT&&(pt=i.R16UI),et===i.UNSIGNED_INT&&(pt=i.R32UI),et===i.BYTE&&(pt=i.R8I),et===i.SHORT&&(pt=i.R16I),et===i.INT&&(pt=i.R32I)),T===i.RG&&(et===i.FLOAT&&(pt=i.RG32F),et===i.HALF_FLOAT&&(pt=i.RG16F),et===i.UNSIGNED_BYTE&&(pt=i.RG8),et===i.UNSIGNED_SHORT&&Pt&&(pt=Pt.RG16_EXT),et===i.SHORT&&Pt&&(pt=Pt.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(et===i.UNSIGNED_BYTE&&(pt=i.RG8UI),et===i.UNSIGNED_SHORT&&(pt=i.RG16UI),et===i.UNSIGNED_INT&&(pt=i.RG32UI),et===i.BYTE&&(pt=i.RG8I),et===i.SHORT&&(pt=i.RG16I),et===i.INT&&(pt=i.RG32I)),T===i.RGB_INTEGER&&(et===i.UNSIGNED_BYTE&&(pt=i.RGB8UI),et===i.UNSIGNED_SHORT&&(pt=i.RGB16UI),et===i.UNSIGNED_INT&&(pt=i.RGB32UI),et===i.BYTE&&(pt=i.RGB8I),et===i.SHORT&&(pt=i.RGB16I),et===i.INT&&(pt=i.RGB32I)),T===i.RGBA_INTEGER&&(et===i.UNSIGNED_BYTE&&(pt=i.RGBA8UI),et===i.UNSIGNED_SHORT&&(pt=i.RGBA16UI),et===i.UNSIGNED_INT&&(pt=i.RGBA32UI),et===i.BYTE&&(pt=i.RGBA8I),et===i.SHORT&&(pt=i.RGBA16I),et===i.INT&&(pt=i.RGBA32I)),T===i.RGB&&(et===i.UNSIGNED_SHORT&&Pt&&(pt=Pt.RGB16_EXT),et===i.SHORT&&Pt&&(pt=Pt.RGB16_SNORM_EXT),et===i.UNSIGNED_INT_5_9_9_9_REV&&(pt=i.RGB9_E5),et===i.UNSIGNED_INT_10F_11F_11F_REV&&(pt=i.R11F_G11F_B10F)),T===i.RGBA){let yt=Et?sa:Oe.getTransfer(xt);et===i.FLOAT&&(pt=i.RGBA32F),et===i.HALF_FLOAT&&(pt=i.RGBA16F),et===i.UNSIGNED_BYTE&&(pt=yt===Ge?i.SRGB8_ALPHA8:i.RGBA8),et===i.UNSIGNED_SHORT&&Pt&&(pt=Pt.RGBA16_EXT),et===i.SHORT&&Pt&&(pt=Pt.RGBA16_SNORM_EXT),et===i.UNSIGNED_SHORT_4_4_4_4&&(pt=i.RGBA4),et===i.UNSIGNED_SHORT_5_5_5_1&&(pt=i.RGB5_A1)}return(pt===i.R16F||pt===i.R32F||pt===i.RG16F||pt===i.RG32F||pt===i.RGBA16F||pt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),pt}function _(C,T){let et;return C?T===null||T===fi||T===ks?et=i.DEPTH24_STENCIL8:T===Pn?et=i.DEPTH32F_STENCIL8:T===Pr&&(et=i.DEPTH24_STENCIL8,Ae("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===fi||T===ks?et=i.DEPTH_COMPONENT24:T===Pn?et=i.DEPTH_COMPONENT32F:T===Pr&&(et=i.DEPTH_COMPONENT16),et}function v(C,T){return S(C)===!0||C.isFramebufferTexture&&C.minFilter!==nn&&C.minFilter!==Rn?Math.log2(Math.max(T.width,T.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?T.mipmaps.length:1}function L(C){let T=new WeakRef(C);n.get(C).__ref=T,p.add(T),M.register(C,T,T)}function P(C){let T=n.get(C).__ref;T!==void 0&&(p.delete(T),M.unregister(T))}function Q(C){R(C.target)}function j(C){F(C.target)}function R(C){C.removeEventListener("dispose",Q),P(C),N(C),C.isVideoTexture&&c.delete(C),C.isHTMLTexture&&m.delete(C)}function F(C){C.removeEventListener("dispose",j),P(C),k(C)}function V(){for(let C of p){let T=C.deref();T!==void 0&&(T.isRenderTarget===!0?F(T):R(T))}p.clear(),m.clear()}function N(C){let T=n.get(C);if(T.__webglInit===void 0)return;let et=C.source,Rt=u.get(et);if(Rt){let xt=Rt[T.__cacheKey];xt.usedTimes--,xt.usedTimes===0&&I(C),Object.keys(Rt).length===0&&u.delete(et)}n.remove(C)}function I(C){let T=n.get(C);i.deleteTexture(T.__webglTexture);let et=C.source,Rt=u.get(et);delete Rt[T.__cacheKey],a.memory.textures--}function k(C){let T=n.get(C);T.__depthDisposeCallback&&T.__depthDisposeCallback();let et=C.depthTexture;if(et&&et.renderTarget===C&&R(et),C.isWebGLCubeRenderTarget)for(let xt=0;xt<6;xt++){if(Array.isArray(T.__webglFramebuffer[xt]))for(let Et=0;Et<T.__webglFramebuffer[xt].length;Et++)i.deleteFramebuffer(T.__webglFramebuffer[xt][Et]);else i.deleteFramebuffer(T.__webglFramebuffer[xt]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[xt])}else{if(Array.isArray(T.__webglFramebuffer))for(let xt=0;xt<T.__webglFramebuffer.length;xt++)i.deleteFramebuffer(T.__webglFramebuffer[xt]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let xt=0;xt<T.__webglColorRenderbuffer.length;xt++)T.__webglColorRenderbuffer[xt]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[xt]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let Rt=C.textures;for(let xt=0,Et=Rt.length;xt<Et;xt++){let Pt=n.get(Rt[xt]);Pt.__webglTexture&&(i.deleteTexture(Pt.__webglTexture),a.memory.textures--),n.remove(Rt[xt])}n.remove(C)}let D=0;function U(){D=0}function W(){return D}function Z(C){D=C}function ft(){let C=D;return C>=s.maxTextures&&Ae("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),D+=1,C}function X(C){let T=[];return T.push(C.wrapS),T.push(C.wrapT),T.push(C.wrapR||0),T.push(C.magFilter),T.push(C.minFilter),T.push(C.anisotropy),T.push(C.internalFormat),T.push(C.format),T.push(C.type),T.push(C.generateMipmaps),T.push(C.mipmapsAutoUpdate),T.push(C.premultiplyAlpha),T.push(C.flipY),T.push(C.unpackAlignment),T.push(C.colorSpace),T.join()}function nt(C,T){let et=n.get(C);if(C.isVideoTexture&&Tt(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&et.__version!==C.version){let Rt=C.image;if(Rt===null)Ae("WebGLRenderer: Texture marked for update but no image data found.");else if(Rt.complete===!1)Ae("WebGLRenderer: Texture marked for update but image is incomplete");else{Ot(et,C,T);return}}else C.isExternalTexture&&(et.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,et.__webglTexture,i.TEXTURE0+T)}function ot(C,T){let et=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&et.__version!==C.version){Ot(et,C,T);return}else C.isExternalTexture&&(et.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,et.__webglTexture,i.TEXTURE0+T)}function $(C,T){let et=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&et.__version!==C.version){Ot(et,C,T);return}e.bindTexture(i.TEXTURE_3D,et.__webglTexture,i.TEXTURE0+T)}function J(C,T){let et=n.get(C);if(C.version>0&&et.__version!==C.version){Ht(et,C,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,et.__webglTexture,i.TEXTURE0+T)}let ut={[Xi]:i.REPEAT,[vi]:i.CLAMP_TO_EDGE,[Fo]:i.MIRRORED_REPEAT},wt={[nn]:i.NEAREST,[hl]:i.NEAREST_MIPMAP_NEAREST,[oh]:i.NEAREST_MIPMAP_LINEAR,[Rn]:i.LINEAR,[vf]:i.LINEAR_MIPMAP_NEAREST,[Bs]:i.LINEAR_MIPMAP_LINEAR},Y={[wf]:i.NEVER,[gh]:i.ALWAYS,[Tf]:i.LESS,[ph]:i.LEQUAL,[Ef]:i.EQUAL,[mh]:i.GEQUAL,[Af]:i.GREATER,[Rf]:i.NOTEQUAL};function O(C,T){let et=T.magFilter,Rt=T.minFilter;if(T.type===Pn&&T.format!==bi&&T.format!==Di&&t.has("OES_texture_float_linear")===!1&&((et!==nn||Rt!==nn&&Rt!==hl)&&Mi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),et=nn,Rt=Rt!==nn&&Rt!==Rn&&T.mipmaps.length>0?hl:nn),i.texParameteri(C,i.TEXTURE_WRAP_S,ut[T.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,ut[T.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,ut[T.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,wt[et]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,wt[Rt]),T.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,Y[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===nn||T.minFilter!==oh&&T.minFilter!==Bs||T.type===Pn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let xt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,xt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function K(C,T){let et=!1;C.__webglInit===void 0&&(C.__webglInit=!0,T.addEventListener("dispose",Q),L(T));let Rt=T.source,xt=u.get(Rt);xt===void 0&&(xt={},u.set(Rt,xt));let Et=X(T);if(Et!==C.__cacheKey){xt[Et]===void 0&&(xt[Et]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,et=!0),xt[Et].usedTimes++;let Pt=xt[C.__cacheKey];Pt!==void 0&&(xt[C.__cacheKey].usedTimes--,Pt.usedTimes===0&&I(T)),C.__cacheKey=Et,C.__webglTexture=xt[Et].texture}return et}function it(C,T,et){return Math.floor(Math.floor(C/et)/T)}function Nt(C,T,et,Rt){let Et=C.updateRanges;if(Et.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,et,Rt,T.data);else{Et.sort((Wt,H)=>Wt.start-H.start);let Pt=0;for(let Wt=1;Wt<Et.length;Wt++){let H=Et[Pt],vt=Et[Wt],Dt=H.start+H.count,Xt=it(vt.start,T.width,4),ee=it(H.start,T.width,4);vt.start<=Dt+1&&Xt===ee&&it(vt.start+vt.count-1,T.width,4)===Xt?H.count=Math.max(H.count,vt.start+vt.count-H.start):(++Pt,Et[Pt]=vt)}Et.length=Pt+1;let pt=e.getParameter(i.UNPACK_ROW_LENGTH),yt=e.getParameter(i.UNPACK_SKIP_PIXELS),Vt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let Wt=0,H=Et.length;Wt<H;Wt++){let vt=Et[Wt],Dt=Math.floor(vt.start/4),Xt=Math.ceil(vt.count/4),ee=Dt%T.width,Kt=Math.floor(Dt/T.width),ge=Xt,Lt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,ee),e.pixelStorei(i.UNPACK_SKIP_ROWS,Kt),e.texSubImage2D(i.TEXTURE_2D,0,ee,Kt,ge,Lt,et,Rt,T.data)}C.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,pt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,yt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Vt)}}function Ot(C,T,et){let Rt=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(Rt=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(Rt=i.TEXTURE_3D);let xt=K(C,T),Et=T.source;e.bindTexture(Rt,C.__webglTexture,i.TEXTURE0+et);let Pt=n.get(Et);if(Et.version!==Pt.__version||xt===!0){if(e.activeTexture(i.TEXTURE0+et),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let Lt=Oe.getPrimaries(Oe.workingColorSpace),me=T.colorSpace===Ji?null:Oe.getPrimaries(T.colorSpace),ce=T.colorSpace===Ji||Lt===me?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ce)}e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let yt=x(T.image,!1,s.maxTextureSize);yt=Bt(T,yt);let Vt=r.convert(T.format,T.colorSpace),Wt=r.convert(T.type),H=b(T.internalFormat,Vt,Wt,T.normalized,T.colorSpace,T.isVideoTexture);O(Rt,T);let vt,Dt=T.mipmaps,Xt=T.isVideoTexture!==!0,ee=Pt.__version===void 0||xt===!0,Kt=Et.dataReady,ge=v(T,yt);if(T.isDepthTexture)H=_(T.format===Di,T.type),ee&&(Xt?e.texStorage2D(i.TEXTURE_2D,1,H,yt.width,yt.height):e.texImage2D(i.TEXTURE_2D,0,H,yt.width,yt.height,0,Vt,Wt,null));else if(T.isDataTexture)if(Dt.length>0){Xt&&ee&&e.texStorage2D(i.TEXTURE_2D,ge,H,Dt[0].width,Dt[0].height);for(let Lt=0,me=Dt.length;Lt<me;Lt++)vt=Dt[Lt],Xt?Kt&&e.texSubImage2D(i.TEXTURE_2D,Lt,0,0,vt.width,vt.height,Vt,Wt,vt.data):e.texImage2D(i.TEXTURE_2D,Lt,H,vt.width,vt.height,0,Vt,Wt,vt.data);T.generateMipmaps=!1}else Xt?(ee&&e.texStorage2D(i.TEXTURE_2D,ge,H,yt.width,yt.height),Kt&&Nt(T,yt,Vt,Wt)):e.texImage2D(i.TEXTURE_2D,0,H,yt.width,yt.height,0,Vt,Wt,yt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Xt&&ee&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ge,H,Dt[0].width,Dt[0].height,yt.depth);for(let Lt=0,me=Dt.length;Lt<me;Lt++)if(vt=Dt[Lt],T.format!==pi)if(Vt!==null)if(Xt){if(Kt)if(T.layerUpdates.size>0){let ce=Th(vt.width,vt.height,T.format,T.type);for(let re of T.layerUpdates){let Ce=vt.data.subarray(re*ce/vt.data.BYTES_PER_ELEMENT,(re+1)*ce/vt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Lt,0,0,re,vt.width,vt.height,1,Vt,Ce)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Lt,0,0,0,vt.width,vt.height,yt.depth,Vt,vt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Lt,H,vt.width,vt.height,yt.depth,0,vt.data,0,0);else Ae("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Xt?Kt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Lt,0,0,0,vt.width,vt.height,yt.depth,Vt,Wt,vt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Lt,H,vt.width,vt.height,yt.depth,0,Vt,Wt,vt.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{Xt&&ee&&e.texStorage2D(i.TEXTURE_2D,ge,H,Dt[0].width,Dt[0].height);for(let Lt=0,me=Dt.length;Lt<me;Lt++)vt=Dt[Lt],T.format!==pi?Vt!==null?Xt?Kt&&e.compressedTexSubImage2D(i.TEXTURE_2D,Lt,0,0,vt.width,vt.height,Vt,vt.data):e.compressedTexImage2D(i.TEXTURE_2D,Lt,H,vt.width,vt.height,0,vt.data):Ae("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Xt?Kt&&e.texSubImage2D(i.TEXTURE_2D,Lt,0,0,vt.width,vt.height,Vt,Wt,vt.data):e.texImage2D(i.TEXTURE_2D,Lt,H,vt.width,vt.height,0,Vt,Wt,vt.data)}else if(T.isDataArrayTexture)if(Xt){if(ee&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ge,H,yt.width,yt.height,yt.depth),Kt)if(T.layerUpdates.size>0){let Lt=Th(yt.width,yt.height,T.format,T.type);for(let me of T.layerUpdates){let ce=yt.data.subarray(me*Lt/yt.data.BYTES_PER_ELEMENT,(me+1)*Lt/yt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,me,yt.width,yt.height,1,Vt,Wt,ce)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,yt.width,yt.height,yt.depth,Vt,Wt,yt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,H,yt.width,yt.height,yt.depth,0,Vt,Wt,yt.data);else if(T.isData3DTexture)Xt?(ee&&e.texStorage3D(i.TEXTURE_3D,ge,H,yt.width,yt.height,yt.depth),Kt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,yt.width,yt.height,yt.depth,Vt,Wt,yt.data)):e.texImage3D(i.TEXTURE_3D,0,H,yt.width,yt.height,yt.depth,0,Vt,Wt,yt.data);else if(T.isFramebufferTexture){if(ee)if(Xt)e.texStorage2D(i.TEXTURE_2D,ge,H,yt.width,yt.height);else{let Lt=yt.width,me=yt.height;for(let ce=0;ce<ge;ce++)e.texImage2D(i.TEXTURE_2D,ce,H,Lt,me,0,Vt,Wt,null),Lt>>=1,me>>=1}}else if(T.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let Lt=i.canvas;if(Lt.getAttribute("content")!=="drawable"&&Lt.setAttribute("content","drawable"),yt.hasAttribute("drawable")||yt.setAttribute("drawable",""),yt.parentNode!==Lt){Lt.appendChild(yt),m.add(T),Lt.onpaint=Ce=>{let qe=Ce.changedElements;for(let pn of m)qe.includes(pn.image)&&(pn.needsUpdate=!0)},Lt.requestPaint();return}let me;try{me=Lt.getElementImageDefaultSize(yt)}catch(Ce){if(Ce.name!=="InvalidStateError")throw Ce;Lt.requestPaint();return}let ce=Math.ceil(me.width),re=Math.ceil(me.height);if(ce===0||re===0)return;(ee||C.__width!==ce||C.__height!==re)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,ce,re,0,i.RGBA,i.UNSIGNED_BYTE,null),C.__width=ce,C.__height=re),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,yt,{width:ce,height:re}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Dt.length>0){if(Xt&&ee){let Lt=te(Dt[0]);e.texStorage2D(i.TEXTURE_2D,ge,H,Lt.width,Lt.height)}for(let Lt=0,me=Dt.length;Lt<me;Lt++)vt=Dt[Lt],Xt?Kt&&e.texSubImage2D(i.TEXTURE_2D,Lt,0,0,Vt,Wt,vt):e.texImage2D(i.TEXTURE_2D,Lt,H,Vt,Wt,vt);T.generateMipmaps=!1}else if(Xt){if(ee){let Lt=te(yt);e.texStorage2D(i.TEXTURE_2D,ge,H,Lt.width,Lt.height)}Kt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Vt,Wt,yt)}else e.texImage2D(i.TEXTURE_2D,0,H,Vt,Wt,yt);S(T)&&T.mipmapsAutoUpdate===!0&&y(Rt),Pt.__version=Et.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function Ht(C,T,et){if(T.image.length!==6)return;let Rt=K(C,T),xt=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+et);let Et=n.get(xt);if(xt.version!==Et.__version||Rt===!0){e.activeTexture(i.TEXTURE0+et);let Pt=Oe.getPrimaries(Oe.workingColorSpace),pt=T.colorSpace===Ji?null:Oe.getPrimaries(T.colorSpace),yt=T.colorSpace===Ji||Pt===pt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,yt);let Vt=T.isCompressedTexture||T.image[0].isCompressedTexture,Wt=T.image[0]&&T.image[0].isDataTexture,H=[];for(let re=0;re<6;re++)!Vt&&!Wt?H[re]=x(T.image[re],!0,s.maxCubemapSize):H[re]=Wt?T.image[re].image:T.image[re],H[re]=Bt(T,H[re]);let vt=H[0],Dt=r.convert(T.format,T.colorSpace),Xt=r.convert(T.type),ee=b(T.internalFormat,Dt,Xt,T.normalized,T.colorSpace),Kt=T.isVideoTexture!==!0,ge=Et.__version===void 0||Rt===!0,Lt=xt.dataReady,me=v(T,vt);O(i.TEXTURE_CUBE_MAP,T);let ce;if(T.isDepthTexture){if(ee=_(T.format===Di,T.type),ge)if(Kt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,ee,vt.width,vt.height);else for(let re=0;re<6;re++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,ee,vt.width,vt.height,0,Dt,Xt,null)}else if(Vt){Kt&&ge&&e.texStorage2D(i.TEXTURE_CUBE_MAP,me,ee,vt.width,vt.height);for(let re=0;re<6;re++){ce=H[re].mipmaps;for(let Ce=0;Ce<ce.length;Ce++){let qe=ce[Ce];T.format!==pi?Dt!==null?Kt?Lt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ce,0,0,qe.width,qe.height,Dt,qe.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ce,ee,qe.width,qe.height,0,qe.data):Ae("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Kt?Lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ce,0,0,qe.width,qe.height,Dt,Xt,qe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ce,ee,qe.width,qe.height,0,Dt,Xt,qe.data)}}}else{if(ce=T.mipmaps,Kt&&ge){ce.length>0&&me++;let re=te(H[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,me,ee,re.width,re.height)}for(let re=0;re<6;re++)if(Wt){Kt?Lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,H[re].width,H[re].height,Dt,Xt,H[re].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,ee,H[re].width,H[re].height,0,Dt,Xt,H[re].data);for(let Ce=0;Ce<ce.length;Ce++){let pn=ce[Ce].image[re].image;Kt?Lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ce+1,0,0,pn.width,pn.height,Dt,Xt,pn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ce+1,ee,pn.width,pn.height,0,Dt,Xt,pn.data)}}else{Kt?Lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,Dt,Xt,H[re]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,ee,Dt,Xt,H[re]);for(let Ce=0;Ce<ce.length;Ce++){let qe=ce[Ce];Kt?Lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ce+1,0,0,Dt,Xt,qe.image[re]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ce+1,ee,Dt,Xt,qe.image[re])}}}S(T)&&T.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),Et.__version=xt.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function oe(C,T,et,Rt,xt,Et){let Pt=r.convert(et.format,et.colorSpace),pt=r.convert(et.type),yt=b(et.internalFormat,Pt,pt,et.normalized,et.colorSpace),Vt=n.get(T),Wt=n.get(et);if(Wt.__renderTarget=T,!Vt.__hasExternalTextures){let H=Math.max(1,T.width>>Et),vt=Math.max(1,T.height>>Et);xt===i.TEXTURE_3D||xt===i.TEXTURE_2D_ARRAY?e.texImage3D(xt,Et,yt,H,vt,T.depth,0,Pt,pt,null):e.texImage2D(xt,Et,yt,H,vt,0,Pt,pt,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),St(T)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Rt,xt,Wt.__webglTexture,0,$t(T)):(xt===i.TEXTURE_2D||xt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&xt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Rt,xt,Wt.__webglTexture,Et),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Me(C,T,et){if(i.bindRenderbuffer(i.RENDERBUFFER,C),T.depthBuffer){let Rt=T.depthTexture,xt=Rt&&Rt.isDepthTexture?Rt.type:null,Et=_(T.stencilBuffer,xt),Pt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;St(T)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,$t(T),Et,T.width,T.height):et?i.renderbufferStorageMultisample(i.RENDERBUFFER,$t(T),Et,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,Et,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Pt,i.RENDERBUFFER,C)}else{let Rt=T.textures;for(let xt=0;xt<Rt.length;xt++){let Et=Rt[xt],Pt=r.convert(Et.format,Et.colorSpace),pt=r.convert(Et.type),yt=b(Et.internalFormat,Pt,pt,Et.normalized,Et.colorSpace);St(T)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,$t(T),yt,T.width,T.height):et?i.renderbufferStorageMultisample(i.RENDERBUFFER,$t(T),yt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,yt,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function be(C,T,et){let Rt=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let xt=n.get(T.depthTexture);xt.__renderTarget=T;let Et=Rt?T.depthTexture.image[0]:T.depthTexture.image;(!xt.__webglTexture||Et.width!==T.width||Et.height!==T.height)&&(Et.width=T.width,Et.height=T.height,T.depthTexture.needsUpdate=!0),Rt?J(T.depthTexture,0):nt(T.depthTexture,0);let Pt=xt.__webglTexture,pt=$t(T),yt=Rt?i.TEXTURE_CUBE_MAP_POSITIVE_X+et:i.TEXTURE_2D,Vt=T.depthTexture.format===Di?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===bi)St(T)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Vt,yt,Pt,0,pt):i.framebufferTexture2D(i.FRAMEBUFFER,Vt,yt,Pt,0);else if(T.depthTexture.format===Di)St(T)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Vt,yt,Pt,0,pt):i.framebufferTexture2D(i.FRAMEBUFFER,Vt,yt,Pt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function xe(C){let T=n.get(C),et=C.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==C.depthTexture){let Rt=C.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),Rt){let xt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,Rt.removeEventListener("dispose",xt)};Rt.addEventListener("dispose",xt),T.__depthDisposeCallback=xt}T.__boundDepthTexture=Rt}if(C.depthTexture&&!T.__autoAllocateDepthBuffer)if(et)for(let Rt=0;Rt<6;Rt++)be(T.__webglFramebuffer[Rt],C,Rt);else C.texture.mipmaps.length>0?be(T.__webglFramebuffer[0],C,0):be(T.__webglFramebuffer,C,0);else if(et){T.__webglDepthbuffer=[];for(let Rt=0;Rt<6;Rt++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[Rt]),T.__webglDepthbuffer[Rt]===void 0)T.__webglDepthbuffer[Rt]=i.createRenderbuffer(),Me(T.__webglDepthbuffer[Rt],C,!1);else{let xt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Et=T.__webglDepthbuffer[Rt];i.bindRenderbuffer(i.RENDERBUFFER,Et),i.framebufferRenderbuffer(i.FRAMEBUFFER,xt,i.RENDERBUFFER,Et)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),Me(T.__webglDepthbuffer,C,!1);else{let xt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Et=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Et),i.framebufferRenderbuffer(i.FRAMEBUFFER,xt,i.RENDERBUFFER,Et)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function At(C,T,et){let Rt=n.get(C);T!==void 0&&oe(Rt.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),et!==void 0&&xe(C)}function kt(C){let T=C.texture,et=n.get(C),Rt=n.get(T);C.addEventListener("dispose",j),L(C);let xt=C.textures,Et=C.isWebGLCubeRenderTarget===!0,Pt=xt.length>1;if(Pt||(Rt.__webglTexture===void 0&&(Rt.__webglTexture=i.createTexture()),Rt.__version=T.version,a.memory.textures++),Et){et.__webglFramebuffer=[];for(let pt=0;pt<6;pt++)if(T.mipmaps.length>0){et.__webglFramebuffer[pt]=[];for(let yt=0;yt<T.mipmaps.length;yt++)et.__webglFramebuffer[pt][yt]=i.createFramebuffer()}else et.__webglFramebuffer[pt]=i.createFramebuffer()}else{if(T.mipmaps.length>0){et.__webglFramebuffer=[];for(let pt=0;pt<T.mipmaps.length;pt++)et.__webglFramebuffer[pt]=i.createFramebuffer()}else et.__webglFramebuffer=i.createFramebuffer();if(Pt)for(let pt=0,yt=xt.length;pt<yt;pt++){let Vt=n.get(xt[pt]);Vt.__webglTexture===void 0&&(Vt.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&St(C)===!1){et.__webglMultisampledFramebuffer=i.createFramebuffer(),et.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,et.__webglMultisampledFramebuffer);for(let pt=0;pt<xt.length;pt++){let yt=xt[pt];et.__webglColorRenderbuffer[pt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,et.__webglColorRenderbuffer[pt]);let Vt=r.convert(yt.format,yt.colorSpace),Wt=r.convert(yt.type),H=b(yt.internalFormat,Vt,Wt,yt.normalized,yt.colorSpace,C.isXRRenderTarget===!0),vt=$t(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,vt,H,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,et.__webglColorRenderbuffer[pt])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(et.__webglDepthRenderbuffer=i.createRenderbuffer(),Me(et.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Et){e.bindTexture(i.TEXTURE_CUBE_MAP,Rt.__webglTexture),O(i.TEXTURE_CUBE_MAP,T);for(let pt=0;pt<6;pt++)if(T.mipmaps.length>0)for(let yt=0;yt<T.mipmaps.length;yt++)oe(et.__webglFramebuffer[pt][yt],C,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,yt);else oe(et.__webglFramebuffer[pt],C,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0);S(T)?y(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(Pt){for(let pt=0,yt=xt.length;pt<yt;pt++){let Vt=xt[pt],Wt=n.get(Vt),H=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(H=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(H,Wt.__webglTexture),O(H,Vt),oe(et.__webglFramebuffer,C,Vt,i.COLOR_ATTACHMENT0+pt,H,0),S(Vt)&&y(H)}e.unbindTexture()}else{let pt=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(pt=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(pt,Rt.__webglTexture),O(pt,T),T.mipmaps.length>0)for(let yt=0;yt<T.mipmaps.length;yt++)oe(et.__webglFramebuffer[yt],C,T,i.COLOR_ATTACHMENT0,pt,yt);else oe(et.__webglFramebuffer,C,T,i.COLOR_ATTACHMENT0,pt,0);S(T)?y(pt):T.mipmaps.length>0&&i.texParameteri(pt,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&xe(C)}function G(C){let T=C.textures;for(let et=0,Rt=T.length;et<Rt;et++){let xt=T[et];if(S(xt)&&xt.mipmapsAutoUpdate===!0){let Et=E(C),Pt=n.get(xt).__webglTexture;e.bindTexture(Et,Pt),y(Et),e.unbindTexture()}}}let It=[];function Ut(C){if(C.samples>0){if(St(C)===!1){let T=C.textures,et=C.width,Rt=C.height,xt=i.COLOR_BUFFER_BIT,Et=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pt=n.get(C),pt=T.length>1;if(pt)for(let Vt=0;Vt<T.length;Vt++)e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Vt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Vt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer);for(let Vt=0;Vt<T.length;Vt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(xt|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(xt|=i.STENCIL_BUFFER_BIT)),pt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Pt.__webglColorRenderbuffer[Vt]);let Wt=n.get(T[Vt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Wt,0)}i.blitFramebuffer(0,0,et,Rt,0,0,et,Rt,xt,i.NEAREST),o===!0&&(It.length=0,It.push(i.COLOR_ATTACHMENT0+Vt),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&It.push(Et),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,It))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),pt)for(let Vt=0;Vt<T.length;Vt++){e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Vt,i.RENDERBUFFER,Pt.__webglColorRenderbuffer[Vt]);let Wt=n.get(T[Vt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Vt,i.TEXTURE_2D,Wt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&o){let T=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function $t(C){return Math.min(s.maxSamples,C.samples)}function St(C){let T=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Tt(C){let T=a.render.frame;c.get(C)!==T&&(c.set(C,T),C.update())}function Bt(C,T){let et=C.colorSpace,Rt=C.format,xt=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||et!==ia&&et!==Ji&&(Oe.getTransfer(et)===Ge?(Rt!==pi||xt!==Un)&&Ae("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ee("WebGLTextures: Unsupported texture color space:",et)),T}function te(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(h.width=C.naturalWidth||C.width,h.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(h.width=C.displayWidth,h.height=C.displayHeight):(h.width=C.width,h.height=C.height),h}this.allocateTextureUnit=ft,this.resetTextureUnits=U,this.getTextureUnits=W,this.setTextureUnits=Z,this.setTexture2D=nt,this.setTexture2DArray=ot,this.setTexture3D=$,this.setTextureCube=J,this.rebindTextures=At,this.setupRenderTarget=kt,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=Ut,this.setupDepthRenderbuffer=xe,this.setupFrameBufferTexture=oe,this.useMultisampledRTT=St,this.dispose=V}function Cx(i,t){function e(n,s=Ji){let r,a=Oe.getTransfer(s);if(n===Un)return i.UNSIGNED_BYTE;if(n===fl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===dl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===hh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===uh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===lh)return i.BYTE;if(n===ch)return i.SHORT;if(n===Pr)return i.UNSIGNED_SHORT;if(n===ul)return i.INT;if(n===fi)return i.UNSIGNED_INT;if(n===Pn)return i.FLOAT;if(n===di)return i.HALF_FLOAT;if(n===fh)return i.ALPHA;if(n===dh)return i.RGB;if(n===pi)return i.RGBA;if(n===bi)return i.DEPTH_COMPONENT;if(n===Di)return i.DEPTH_STENCIL;if(n===pl)return i.RED;if(n===ml)return i.RED_INTEGER;if(n===Ss)return i.RG;if(n===gl)return i.RG_INTEGER;if(n===_l)return i.RGBA_INTEGER;if(n===Na||n===Ua||n===Fa||n===Oa)if(a===Ge)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Na)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Na)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ua)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Fa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Oa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===xl||n===yl||n===vl||n===Ml)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===xl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===yl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===vl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ml)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Sl||n===bl||n===wl||n===Tl||n===El||n===Ba||n===Al)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Sl||n===bl)return a===Ge?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===wl)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Tl)return r.COMPRESSED_R11_EAC;if(n===El)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ba)return r.COMPRESSED_RG11_EAC;if(n===Al)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Rl||n===Cl||n===Il||n===Pl||n===Ll||n===Dl||n===Nl||n===Ul||n===Fl||n===Ol||n===Bl||n===kl||n===zl||n===Gl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Rl)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Cl)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Il)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Pl)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ll)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Dl)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Nl)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ul)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Fl)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ol)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Bl)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===kl)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===zl)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Gl)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Vl||n===Hl||n===Wl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Vl)return a===Ge?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Hl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Wl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Xl||n===ql||n===ka||n===Yl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Xl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ql)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ka)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Yl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ks?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Ix=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Px=`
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

}`,zh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new fa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Pi({vertexShader:Ix,fragmentShader:Px,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new le(new In(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Gh=class extends hi{constructor(t,e){super();let n=this,s=null,r=1,a=null,l="local-floor",o=1,h=null,c=null,m=null,f=null,u=null,p=null,M=typeof XRWebGLBinding<"u",g=new zh,d={},x=e.getContextAttributes(),S=null,y=null,E=[],b=[],_=new Qt,v=null,L=null,P=new An;P.viewport=new Xe;let Q=new An;Q.viewport=new Xe;let j=[P,Q],R=new ol,F=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let nt=E[X];return nt===void 0&&(nt=new xr,E[X]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function(X){let nt=E[X];return nt===void 0&&(nt=new xr,E[X]=nt),nt.getGripSpace()},this.getHand=function(X){let nt=E[X];return nt===void 0&&(nt=new xr,E[X]=nt),nt.getHandSpace()};function N(X){let nt=b.indexOf(X.inputSource);if(nt===-1)return;let ot=E[nt];ot!==void 0&&(ot.update(X.inputSource,X.frame,h||a),ot.dispatchEvent({type:X.type,data:X.inputSource}))}function I(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",I),s.removeEventListener("inputsourceschange",k);for(let X=0;X<E.length;X++){let nt=b[X];nt!==null&&(b[X]=null,E[X].disconnect(nt))}F=null,V=null,g.reset();for(let X in d)delete d[X];if(t.setRenderTarget(S),u=null,f=null,m=null,s=null,y=null,ft.stop(),n.isPresenting=!1,t.setPixelRatio(v),t.setSize(_.width,_.height,!1),L!==null){let X=L.camera;X.fov=L.fov,X.zoom=L.zoom,X.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&Ae("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){l=X,n.isPresenting===!0&&Ae("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(X){h=X},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return m===null&&M&&(m=new XRWebGLBinding(s,e)),m},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",I),s.addEventListener("inputsourceschange",k),x.xrCompatible!==!0&&await e.makeXRCompatible(),v=t.getPixelRatio(),t.getSize(_),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let ot=null,$=null,J=null;x.depth&&(J=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ot=x.stencil?Di:bi,$=x.stencil?ks:fi);let ut={colorFormat:e.RGBA8,depthFormat:J,scaleFactor:r};m=this.getBinding(),f=m.createProjectionLayer(ut),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new $n(f.textureWidth,f.textureHeight,{format:pi,type:Un,depthTexture:new $i(f.textureWidth,f.textureHeight,$,void 0,void 0,void 0,void 0,void 0,void 0,ot),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let ot={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,ot),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),y=new $n(u.framebufferWidth,u.framebufferHeight,{format:pi,type:Un,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(o),h=null,a=await s.requestReferenceSpace(l),ft.setContext(s),ft.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function k(X){for(let nt=0;nt<X.removed.length;nt++){let ot=X.removed[nt],$=b.indexOf(ot);$>=0&&(b[$]=null,E[$].disconnect(ot))}for(let nt=0;nt<X.added.length;nt++){let ot=X.added[nt],$=b.indexOf(ot);if($===-1){for(let ut=0;ut<E.length;ut++)if(ut>=b.length){b.push(ot),$=ut;break}else if(b[ut]===null){b[ut]=ot,$=ut;break}if($===-1)break}let J=E[$];J&&J.connect(ot)}}function D(X,nt){nt===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(nt.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let nt=X.near,ot=X.far;g.texture!==null&&(g.depthNear>0&&(nt=g.depthNear),g.depthFar>0&&(ot=g.depthFar)),R.near=Q.near=P.near=nt,R.far=Q.far=P.far=ot,(F!==R.near||V!==R.far)&&(s.updateRenderState({depthNear:R.near,depthFar:R.far}),F=R.near,V=R.far),R.layers.mask=X.layers.mask|6,P.layers.mask=R.layers.mask&-5,Q.layers.mask=R.layers.mask&-3;let $=X.parent,J=R.cameras;D(R,$);for(let ut=0;ut<J.length;ut++)D(J[ut],$);R.projectionMatrix.copy(P.projectionMatrix),R.projectionMatrixInverse.copy(P.projectionMatrixInverse),L===null&&X.isPerspectiveCamera&&(L={camera:X,fov:X.fov,zoom:X.zoom}),U(X,R,$)};function U(X,nt,ot){ot===null?X.matrix.copy(nt.matrixWorld):(X.matrix.copy(ot.matrixWorld),X.matrix.invert(),X.matrix.multiply(nt.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(nt.projectionMatrix),X.projectionMatrixInverse.copy(nt.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=mr*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(f===null&&u===null))return o},this.setFoveation=function(X){o=X,f!==null&&(f.fixedFoveation=X),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=X)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(R)},this.getCameraTexture=function(X){return d[X]};let W=null;function Z(X,nt){if(c=nt.getViewerPose(h||a),p=nt,c!==null){let ot=c.views;u!==null&&(t.setRenderTargetFramebuffer(y,u.framebuffer),t.setRenderTarget(y));let $=!1;ot.length!==R.cameras.length&&(R.cameras.length=0,$=!0);for(let Y=0;Y<ot.length;Y++){let O=ot[Y],K=null;if(u!==null)K=u.getViewport(O);else{let Nt=m.getViewSubImage(f,O);K=Nt.viewport,Y===0&&(t.setRenderTargetTextures(y,Nt.colorTexture,Nt.depthStencilTexture),t.setRenderTarget(y))}let it=j[Y];it===void 0&&(it=new An,it.layers.enable(Y),it.viewport=new Xe,j[Y]=it),it.matrix.fromArray(O.transform.matrix),it.matrix.decompose(it.position,it.quaternion,it.scale),it.projectionMatrix.fromArray(O.projectionMatrix),it.projectionMatrixInverse.copy(it.projectionMatrix).invert(),it.viewport.set(K.x,K.y,K.width,K.height),Y===0&&(R.matrix.copy(it.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),$===!0&&R.cameras.push(it)}let J=s.enabledFeatures;if(J&&J.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){m=n.getBinding();let Y=m.getDepthInformation(ot[0]);Y&&Y.isValid&&Y.texture&&g.init(Y,s.renderState)}if(J&&J.includes("camera-access")&&M){t.state.unbindTexture(),m=n.getBinding();for(let Y=0;Y<ot.length;Y++){let O=ot[Y].camera;if(O){let K=d[O];K||(K=new fa,d[O]=K);let it=m.getCameraImage(O);K.sourceTexture=it}}}}for(let ot=0;ot<E.length;ot++){let $=b[ot],J=E[ot];$!==null&&J!==void 0&&J.update($,nt,h||a)}W&&W(X,nt),nt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:nt}),p=null}let ft=new ud;ft.setAnimationLoop(Z),this.setAnimationLoop=function(X){W=X},this.dispose=function(){}}},Lx=new Ve,Md=new Ie;Md.set(-1,0,0,0,1,0,0,0,1);function Dx(i,t){function e(g,d){g.matrixAutoUpdate===!0&&g.updateMatrix(),d.value.copy(g.matrix)}function n(g,d){d.color.getRGB(g.fogColor.value,Sh(i)),d.isFog?(g.fogNear.value=d.near,g.fogFar.value=d.far):d.isFogExp2&&(g.fogDensity.value=d.density)}function s(g,d,x,S,y){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?r(g,d):d.isMeshLambertMaterial?(r(g,d),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(r(g,d),m(g,d)):d.isMeshPhongMaterial?(r(g,d),c(g,d),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(r(g,d),f(g,d),d.isMeshPhysicalMaterial&&u(g,d,y)):d.isMeshMatcapMaterial?(r(g,d),p(g,d)):d.isMeshDepthMaterial?r(g,d):d.isMeshDistanceMaterial?(r(g,d),M(g,d)):d.isMeshNormalMaterial?r(g,d):d.isLineBasicMaterial?(a(g,d),d.isLineDashedMaterial&&l(g,d)):d.isPointsMaterial?o(g,d,x,S):d.isSpriteMaterial?h(g,d):d.isShadowMaterial?(g.color.value.copy(d.color),g.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(g,d){g.opacity.value=d.opacity,d.color&&g.diffuse.value.copy(d.color),d.emissive&&g.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(g.map.value=d.map,e(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.bumpMap&&(g.bumpMap.value=d.bumpMap,e(d.bumpMap,g.bumpMapTransform),g.bumpScale.value=d.bumpScale,d.side===hn&&(g.bumpScale.value*=-1)),d.normalMap&&(g.normalMap.value=d.normalMap,e(d.normalMap,g.normalMapTransform),g.normalScale.value.copy(d.normalScale),d.side===hn&&g.normalScale.value.negate()),d.displacementMap&&(g.displacementMap.value=d.displacementMap,e(d.displacementMap,g.displacementMapTransform),g.displacementScale.value=d.displacementScale,g.displacementBias.value=d.displacementBias),d.emissiveMap&&(g.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,g.emissiveMapTransform)),d.specularMap&&(g.specularMap.value=d.specularMap,e(d.specularMap,g.specularMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest);let x=t.get(d),S=x.envMap,y=x.envMapRotation;S&&(g.envMap.value=S,g.envMapRotation.value.setFromMatrix4(Lx.makeRotationFromEuler(y)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Md),g.reflectivity.value=d.reflectivity,g.ior.value=d.ior,g.refractionRatio.value=d.refractionRatio),d.lightMap&&(g.lightMap.value=d.lightMap,g.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,g.lightMapTransform)),d.aoMap&&(g.aoMap.value=d.aoMap,g.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,g.aoMapTransform))}function a(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,d.map&&(g.map.value=d.map,e(d.map,g.mapTransform))}function l(g,d){g.dashSize.value=d.dashSize,g.totalSize.value=d.dashSize+d.gapSize,g.scale.value=d.scale}function o(g,d,x,S){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.size.value=d.size*x,g.scale.value=S*.5,d.map&&(g.map.value=d.map,e(d.map,g.uvTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function h(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.rotation.value=d.rotation,d.map&&(g.map.value=d.map,e(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function c(g,d){g.specular.value.copy(d.specular),g.shininess.value=Math.max(d.shininess,1e-4)}function m(g,d){d.gradientMap&&(g.gradientMap.value=d.gradientMap)}function f(g,d){g.metalness.value=d.metalness,d.metalnessMap&&(g.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,g.metalnessMapTransform)),g.roughness.value=d.roughness,d.roughnessMap&&(g.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,g.roughnessMapTransform)),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)}function u(g,d,x){g.ior.value=d.ior,d.diffuseRoughness>0&&(g.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=d.diffuseRoughnessMap,e(d.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),d.sheen>0&&(g.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),g.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(g.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,g.sheenColorMapTransform)),d.sheenRoughnessMap&&(g.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,g.sheenRoughnessMapTransform))),d.clearcoat>0&&(g.clearcoat.value=d.clearcoat,g.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(g.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,g.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(g.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===hn&&g.clearcoatNormalScale.value.negate())),d.dispersion>0&&(g.dispersion.value=d.dispersion),d.retroreflectivity>0&&(g.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(g.iridescence.value=d.iridescence,g.iridescenceIOR.value=d.iridescenceIOR,g.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(g.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,g.iridescenceMapTransform)),d.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),d.transmission>0&&(g.transmission.value=d.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),d.transmissionMap&&(g.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,g.transmissionMapTransform)),g.thickness.value=d.thickness,d.thicknessMap&&(g.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=d.attenuationDistance,g.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(g.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(g.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=d.specularIntensity,g.specularColor.value.copy(d.specularColor),d.specularColorMap&&(g.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,g.specularColorMapTransform)),d.specularIntensityMap&&(g.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,d){d.matcap&&(g.matcap.value=d.matcap)}function M(g,d){let x=t.get(d).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Nx(i,t,e,n){let s={},r={};function a(x,S){let y=S.program;n.uniformBlockBinding(x,y,s[x.id])}function l(x,S){let y=s[x.id];y===void 0&&(p(x),y=o(x),s[x.id]=y,x.addEventListener("dispose",g));let E=S.program;n.updateUBOMapping(x,E);let b=t.render.frame;r[x.id]!==b&&(h(x),r[x.id]=b)}function o(x){let S=i.createBuffer(),y=x.__size,E=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,y,E),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function h(x){let S=s[x.id],y=x.uniforms,E=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let b=0,_=y.length;b<_;b++){let v=y[b];if(Array.isArray(v))for(let L=0,P=v.length;L<P;L++)c(v[L],b,L,E);else c(v,b,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function c(x,S,y,E){if(f(x,S,y,E)===!0){let b=x.__offset,_=x.value;if(Array.isArray(_)){let v=0;for(let L=0;L<_.length;L++){let P=_[L],Q=M(P,!0);m(P,x.__data,v),v+=Q.storage/Float32Array.BYTES_PER_ELEMENT}}else m(_,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,x.__data)}}function m(x,S,y){typeof x=="number"||typeof x=="boolean"?S[y]=x:x.isMatrix3?(S[y]=x.elements[0],S[y+1]=x.elements[1],S[y+2]=x.elements[2],S[y+3]=0,S[y+4]=x.elements[3],S[y+5]=x.elements[4],S[y+6]=x.elements[5],S[y+7]=0,S[y+8]=x.elements[6],S[y+9]=x.elements[7],S[y+10]=x.elements[8],S[y+11]=0):ArrayBuffer.isView(x)?S.set(x.subarray(0,S.length-y),y):x.toArray(S,y)}function f(x,S,y,E){let b=x.value,_=S+"_"+y;if(Array.isArray(b)){E[_]===void 0&&(E[_]=[]);let v=E[_],L=!1;for(let P=0;P<b.length;P++)u(b[P],v,P)===!0&&(L=!0);return L}return u(b,E,_)}function u(x,S,y){if(S[y]===void 0)return typeof x=="number"||typeof x=="boolean"?S[y]=x:ArrayBuffer.isView(x)?S[y]=x.slice():S[y]=x.clone(),!0;{let E=S[y];if(typeof x=="number"||typeof x=="boolean"){if(E!==x)return S[y]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(E.equals(x)===!1)return E.copy(x),!0}}return!1}function p(x){let S=x.uniforms,y=0,E=16;for(let _=0,v=S.length;_<v;_++){let L=Array.isArray(S[_])?S[_]:[S[_]];for(let P=0,Q=L.length;P<Q;P++){let j=L[P],R=Array.isArray(j.value)?j.value:[j.value],F=Array.isArray(S[_])||Array.isArray(j.value),V=y;for(let I=0,k=R.length;I<k;I++){let D=R[I],U=M(D,F),W=y%E,Z=W%U.boundary,ft=W+Z;y+=Z,ft!==0&&E-ft<U.storage&&(y+=E-ft),I===0&&(V=y),y+=U.storage}let N=j.type==="int"?Int32Array:j.type==="uint"?Uint32Array:Float32Array;j.__data=new N((y-V)/Float32Array.BYTES_PER_ELEMENT),j.__offset=V}}let b=y%E;return b>0&&(y+=E-b),x.__size=y,x.__cache={},this}function M(x,S){let y={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(y.boundary=4,y.storage=4):x.isVector2?(y.boundary=8,y.storage=8):x.isVector3||x.isColor?(y.boundary=16,y.storage=12):x.isVector4?(y.boundary=16,y.storage=16):x.isMatrix3?(y.boundary=16,y.storage=48):x.isMatrix4?(y.boundary=16,y.storage=64):x.isTexture?Ae("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(y.boundary=16,y.storage=x.byteLength):Ae("WebGLRenderer: Unsupported uniform value type.",x),S===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function g(x){let S=x.target;S.removeEventListener("dispose",g),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function d(){for(let x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:a,update:l,dispose:d}}var Ux=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ni=null;function Fx(){return Ni===null&&(Ni=new ca(Ux,16,16,Ss,di),Ni.name="DFG_LUT",Ni.minFilter=Rn,Ni.magFilter=Rn,Ni.wrapS=vi,Ni.wrapT=vi,Ni.generateMipmaps=!1,Ni.needsUpdate=!0),Ni}var Ql=class{constructor(t={}){let{canvas:e=If(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:h=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:f=!1,outputBufferType:u=Un}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let M=u,g=new Set([_l,gl,ml]),d=new Set([Un,fi,Pr,ks,fl,dl]),x=new Uint32Array(4),S=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,b=null,_=[],v=[],L=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Li,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,Q=!1,j=null,R=null,F=null,V=null;this._outputColorSpace=cn;let N=0,I=0,k=null,D=-1,U=null,W=new Xe,Z=new Xe,ft=null,X=new pe(0),nt=0,ot=e.width,$=e.height,J=1,ut=null,wt=null,Y=new Xe(0,0,ot,$),O=new Xe(0,0,ot,$),K=!1,it=new ds,Nt=new Go,Ot=!1,Ht=!1,oe=new Ve,Me=new tt,be=new Xe,xe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},At=!1;function kt(){return k===null?J:1}let G=n;function It(w,q){return e.getContext(w,q)}let Ut,$t,St,Tt,Bt,te,C,T,et,Rt,xt,Et,Pt,pt,yt,Vt,Wt,H,vt,Dt,Xt,ee,Kt;try{let w={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:o,preserveDrawingBuffer:h,powerPreference:c,failIfMajorPerformanceCaveat:m};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",me,!1),e.addEventListener("webglcontextrestored",ce,!1),e.addEventListener("webglcontextcreationerror",re,!1),G===null){let q="webgl2";if(G=It(q,w),G===null)throw It(q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ge()}catch(w){throw e.removeEventListener("webglcontextlost",me,!1),e.removeEventListener("webglcontextrestored",ce,!1),e.removeEventListener("webglcontextcreationerror",re,!1),Ee("WebGLRenderer: "+w.message),w}function ge(){Ut=new Y1(G),Ut.init(),Xt=new Cx(G,Ut),$t=new F1(G,Ut,t,Xt),St=new Ax(G,Ut),$t.reversedDepthBuffer&&f&&St.buffers.depth.setReversed(!0),R=G.createFramebuffer(),F=G.createFramebuffer(),V=G.createFramebuffer(),Tt=new J1(G),Bt=new dx,te=new Rx(G,Ut,St,Bt,$t,Xt,Tt),C=new q1(P),T=new Zm(G),ee=new N1(G,T),et=new $1(G,T,Tt,ee),Rt=new j1(G,et,T,ee,Tt),H=new K1(G,$t,te),yt=new O1(Bt),xt=new fx(P,C,Ut,$t,ee,yt),Et=new Dx(P,Bt),Pt=new mx,pt=new Mx(Ut),Wt=new D1(P,C,St,Rt,p,o),Vt=new Ex(P,Rt,$t),Kt=new Nx(G,Tt,$t,St),vt=new U1(G,Ut,Tt),Dt=new Z1(G,Ut,Tt),Tt.programs=xt.programs,P.capabilities=$t,P.extensions=Ut,P.properties=Bt,P.renderLists=Pt,P.shadowMap=Vt,P.state=St,P.info=Tt}M!==Un&&(L=new t_(M,e.width,e.height,l,s,r));let Lt=new Gh(P,G);this.xr=Lt,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let w=Ut.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Ut.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(w){w===void 0||w===J||(J=w,this.setSize(ot,$,!1))},this.getSize=function(w){return w.set(ot,$)},this.setSize=function(w,q,dt=!0){if(Lt.isPresenting){Ae("WebGLRenderer: Can't change size while VR device is presenting.");return}ot=w,$=q,e.width=Math.floor(w*J),e.height=Math.floor(q*J),dt===!0&&(e.style.width=w+"px",e.style.height=q+"px"),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,w,q)},this.getDrawingBufferSize=function(w){return w.set(ot*J,$*J).floor()},this.setDrawingBufferSize=function(w,q,dt){ot=w,$=q,J=dt,e.width=Math.floor(w*dt),e.height=Math.floor(q*dt),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,w,q)},this.setEffects=function(w){if(M===Un){Ee("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let q=0;q<w.length;q++)if(w[q].isOutputPass===!0){Ae("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(W)},this.getViewport=function(w){return w.copy(Y)},this.setViewport=function(w,q,dt,ht){w.isVector4?Y.set(w.x,w.y,w.z,w.w):Y.set(w,q,dt,ht),St.viewport(W.copy(Y).multiplyScalar(kt()).round())},this.getScissor=function(w){return w.copy(O)},this.setScissor=function(w,q,dt,ht){w.isVector4?O.set(w.x,w.y,w.z,w.w):O.set(w,q,dt,ht),St.scissor(Z.copy(O).multiplyScalar(kt()).round())},this.getScissorTest=function(){return K},this.setScissorTest=function(w){St.setScissorTest(K=w)},this.setOpaqueSort=function(w){ut=w},this.setTransparentSort=function(w){wt=w},this.getClearColor=function(w){return w.copy(Wt.getClearColor())},this.setClearColor=function(){Wt.setClearColor(...arguments)},this.getClearAlpha=function(){return Wt.getClearAlpha()},this.setClearAlpha=function(){Wt.setClearAlpha(...arguments)},this.clear=function(w=!0,q=!0,dt=!0){let ht=0;if(w){let ct=!1;if(k!==null){let Gt=k.texture.format;ct=g.has(Gt)}if(ct){let Gt=k.texture.type,ne=d.has(Gt),at=Wt.getClearColor(),Mt=Wt.getClearAlpha(),Ct=at.r,qt=at.g,ie=at.b;ne?(x[0]=Ct,x[1]=qt,x[2]=ie,x[3]=Mt,G.clearBufferuiv(G.COLOR,0,x)):(S[0]=Ct,S[1]=qt,S[2]=ie,S[3]=Mt,G.clearBufferiv(G.COLOR,0,S))}else ht|=G.COLOR_BUFFER_BIT}q&&(ht|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),dt&&(ht|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ht!==0&&G.clear(ht)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),j=w},this.dispose=function(){e.removeEventListener("webglcontextlost",me,!1),e.removeEventListener("webglcontextrestored",ce,!1),e.removeEventListener("webglcontextcreationerror",re,!1),L!==null&&L.dispose(),Wt.dispose(),Pt.dispose(),pt.dispose(),te.dispose(),Bt.dispose(),C.dispose(),Rt.dispose(),et.dispose(),ee.dispose(),Kt.dispose(),xt.dispose(),Lt.dispose(),Lt.removeEventListener("sessionstart",Ts),Lt.removeEventListener("sessionend",Dn),Nn.stop()};function me(w){w.preventDefault(),xh("WebGLRenderer: Context Lost."),Q=!0}function ce(){xh("WebGLRenderer: Context Restored."),Q=!1;let w=Tt.autoReset,q=Vt.enabled,dt=Vt.autoUpdate,ht=Vt.needsUpdate,ct=Vt.type;ge(),Tt.autoReset=w,Vt.enabled=q,Vt.autoUpdate=dt,Vt.needsUpdate=ht,Vt.type=ct}function re(w){Ee("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Ce(w){let q=w.target;q.removeEventListener("dispose",Ce),qe(q)}function qe(w){pn(w),Bt.remove(w)}function pn(w){let q=Bt.get(w).programs;q!==void 0&&(q.forEach(function(dt){xt.releaseProgram(dt)}),(w.isShaderMaterial||w.isNodeMaterial)&&xt.releaseShaderCache(w))}this.renderBufferDirect=function(w,q,dt,ht,ct,Gt){q===null&&(q=xe);let ne=ct.isMesh&&ct.matrixWorld.determinantAffine()<0,at=Ft(w,q,dt,ht,ct);St.setMaterial(ht,ne);let Mt=dt.index,Ct=1;if(ht.wireframe===!0){if(Mt=et.getWireframeAttribute(dt),Mt===void 0)return;Ct=2}let qt=dt.drawRange,ie=dt.attributes.position,Yt=qt.start*Ct,A=(qt.start+qt.count)*Ct;Gt!==null&&(Yt=Math.max(Yt,Gt.start*Ct),A=Math.min(A,(Gt.start+Gt.count)*Ct)),Mt!==null?(Yt=Math.max(Yt,0),A=Math.min(A,Mt.count)):ie!=null&&(Yt=Math.max(Yt,0),A=Math.min(A,ie.count));let z=A-Yt;if(z<0||z===1/0)return;ee.setup(ct,ht,at,dt,Mt);let lt,_t=vt;if(Mt!==null&&(lt=T.get(Mt),_t=Dt,_t.setIndex(lt)),ct.isMesh)ht.wireframe===!0?(St.setLineWidth(ht.wireframeLinewidth*kt()),_t.setMode(G.LINES)):_t.setMode(G.TRIANGLES);else if(ct.isLine){let mt=ht.linewidth;mt===void 0&&(mt=1),St.setLineWidth(mt*kt()),ct.isLineSegments?_t.setMode(G.LINES):ct.isLineLoop?_t.setMode(G.LINE_LOOP):_t.setMode(G.LINE_STRIP)}else ct.isPoints?_t.setMode(G.POINTS):ct.isSprite&&_t.setMode(G.TRIANGLES);if(ct.isBatchedMesh)if(Ut.get("WEBGL_multi_draw"))_t.renderMultiDraw(ct._multiDrawStarts,ct._multiDrawCounts,ct._multiDrawCount);else{let mt=ct._multiDrawStarts,rt=ct._multiDrawCounts,Jt=ct._multiDrawCount,jt=Mt?T.get(Mt).bytesPerElement:1,de=Bt.get(ht).currentProgram.getUniforms();for(let he=0;he<Jt;he++)de.setValue(G,"_gl_DrawID",he),_t.render(mt[he]/jt,rt[he])}else if(ct.isInstancedMesh)_t.renderInstances(Yt,z,ct.count);else if(dt.isInstancedBufferGeometry){let mt=dt._maxInstanceCount!==void 0?dt._maxInstanceCount:1/0,rt=Math.min(dt.instanceCount,mt);_t.renderInstances(Yt,z,rt)}else _t.render(Yt,z)};function Zs(w,q,dt,ht){j!==null&&w.isNodeMaterial&&j.setObject(ht,w),Ot===!0&&yt.setState(w,dt,!1),w.transparent===!0&&w.side===He&&w.forceSinglePass===!1?(w.side=hn,w.needsUpdate=!0,_i(w,q,ht),w.side=vs,w.needsUpdate=!0,_i(w,q,ht),w.side=He):_i(w,q,ht)}this.compile=function(w,q,dt=null){dt===null&&(dt=w),j!==null&&j.renderStart(w,q,dt),b=pt.get(dt),b.init(q),v.push(b),dt.traverseVisible(function(ct){ct.isLight&&ct.layers.test(q.layers)&&(b.pushLight(ct),ct.castShadow&&b.pushShadow(ct))}),w!==dt&&w.traverseVisible(function(ct){ct.isLight&&ct.layers.test(q.layers)&&(b.pushLight(ct),ct.castShadow&&b.pushShadow(ct))}),b.setupLights(),j!==null&&j.updateLights(b.state.lightsArray),Ht=this.localClippingEnabled,Ot=yt.init(this.clippingPlanes,Ht),Ot===!0&&yt.setGlobalState(this.clippingPlanes,q),j!==null&&Vt.render(b.state.shadowsArray,dt,q);let ht=new Set;return w.traverse(function(ct){if(!(ct.isMesh||ct.isPoints||ct.isLine||ct.isSprite))return;let Gt=ct.material;if(Gt)if(Array.isArray(Gt))for(let ne=0;ne<Gt.length;ne++){let at=Gt[ne];Zs(at,dt,q,ct),ht.add(at)}else Zs(Gt,dt,q,ct),ht.add(Gt)}),b=v.pop(),j!==null&&j.renderEnd(),ht},this.compileAsync=function(w,q,dt=null){let ht=this.compile(w,q,dt);return new Promise(ct=>{function Gt(){if(ht.forEach(function(ne){let Mt=Bt.get(ne).currentProgram;(Mt===void 0||Mt.isReady())&&ht.delete(ne)}),ht.size===0){ct(w);return}setTimeout(Gt,10)}Ut.get("KHR_parallel_shader_compile")!==null?Gt():setTimeout(Gt,10)})};let ss=null;function Js(w){ss&&ss(w)}function Ts(){Nn.stop()}function Dn(){Nn.start()}let Nn=new ud;Nn.setAnimationLoop(Js),typeof self<"u"&&Nn.setContext(self),this.setAnimationLoop=function(w){ss=w,Lt.setAnimationLoop(w),w===null?Nn.stop():Nn.start()},Lt.addEventListener("sessionstart",Ts),Lt.addEventListener("sessionend",Dn),this.render=function(w,q){if(q!==void 0&&q.isCamera!==!0){Ee("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(Q===!0)return;j!==null&&j.renderStart(w,q);let dt=Lt.enabled===!0&&Lt.isPresenting===!0,ht=L!==null&&(k===null||dt)&&L.begin(P,k);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),Lt.enabled===!0&&Lt.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(Lt.cameraAutoUpdate===!0&&Lt.updateCamera(q),q=Lt.getCamera()),w.isScene===!0&&w.onBeforeRender(P,w,q,k),b=pt.get(w,v.length),b.init(q),b.state.textureUnits=te.getTextureUnits(),v.push(b),oe.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),q.isArrayCamera?Nt.setFromArrayCamera(q):it.setFromProjectionMatrix(oe,ni,q.reversedDepth),Ht=this.localClippingEnabled,Ot=yt.init(this.clippingPlanes,Ht),E=Pt.get(w,_.length),E.init(),_.push(E),this.info.render.frame++,Lt.enabled===!0&&Lt.isPresenting===!0){let ne=P.xr.getDepthSensingMesh();ne!==null&&rs(ne,q,-1/0,P.sortObjects)}rs(w,q,0,P.sortObjects),E.finish(),j!==null&&j.updateLights(b.state.lightsArray),P.sortObjects===!0&&E.sort(ut,wt),At=Lt.enabled===!1||Lt.isPresenting===!1||Lt.hasDepthSensing()===!1,At&&Wt.addToRenderList(E,w),this.info.autoReset===!0&&this.info.reset(),Ot===!0&&yt.beginShadows();let ct=b.state.shadowsArray;if(Vt.render(ct,w,q),Ot===!0&&yt.endShadows(),(ht&&L.hasRenderPass())===!1){let ne=E.opaque,at=E.transmissive;if(b.setupLights(),q.isArrayCamera){let Mt=q.cameras;if(at.length>0)for(let Ct=0,qt=Mt.length;Ct<qt;Ct++){let ie=Mt[Ct];gi(ne,at,w,ie)}At&&Wt.render(w);for(let Ct=0,qt=Mt.length;Ct<qt;Ct++){let ie=Mt[Ct];as(E,w,ie,ie.viewport)}}else at.length>0&&gi(ne,at,w,q),At&&Wt.render(w),as(E,w,q)}k!==null&&I===0&&(te.updateMultisampleRenderTarget(k),te.updateRenderTargetMipmap(k)),ht&&L.end(P),w.isScene===!0&&w.onAfterRender(P,w,q),ee.resetDefaultState(),D=-1,U=null,v.pop(),v.length>0?(b=v[v.length-1],te.setTextureUnits(b.state.textureUnits),Ot===!0&&yt.setGlobalState(P.clippingPlanes,b.state.camera)):b=null,_.pop(),_.length>0?E=_[_.length-1]:E=null,j!==null&&j.renderEnd()};function rs(w,q,dt,ht){if(w.visible===!1)return;if(w.layers.test(q.layers)){if(w.isGroup)dt=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(q);else if(w.isLight)b.pushLight(w),w.castShadow&&b.pushShadow(w);else if(w.isSprite){let ne=q.isArrayCamera?Nt:it;if(!w.frustumCulled||w.intersectsFrustum(ne)){ht&&be.setFromMatrixPosition(w.matrixWorld).applyMatrix4(oe);let at=Rt.update(w),Mt=w.material;Mt.visible&&E.push(w,at,Mt,dt,be.z,null,q)}}else if(w.isMesh||w.isLine||w.isPoints){let ne=q.isArrayCamera?Nt:it;if(!w.frustumCulled||w.intersectsFrustum(ne)){let at=Rt.update(w),Mt=w.material;if(ht&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),be.copy(w.boundingSphere.center)):(at.boundingSphere===null&&at.computeBoundingSphere(),be.copy(at.boundingSphere.center)),be.applyMatrix4(w.matrixWorld).applyMatrix4(oe)),Array.isArray(Mt)){let Ct=at.groups;for(let qt=0,ie=Ct.length;qt<ie;qt++){let Yt=Ct[qt],A=Mt[Yt.materialIndex];A&&A.visible&&E.push(w,at,A,dt,be.z,Yt,q)}}else Mt.visible&&E.push(w,at,Mt,dt,be.z,null,q)}}}let Gt=w.children;for(let ne=0,at=Gt.length;ne<at;ne++)rs(Gt[ne],q,dt,ht)}function as(w,q,dt,ht){let{opaque:ct,transmissive:Gt,transparent:ne}=w;b.setupLightsView(dt),Ot===!0&&yt.setGlobalState(P.clippingPlanes,dt),ht&&St.viewport(W.copy(ht)),ct.length>0&&Gn(ct,q,dt),Gt.length>0&&Gn(Gt,q,dt),ne.length>0&&Gn(ne,q,dt),St.buffers.depth.setTest(!0),St.buffers.depth.setMask(!0),St.buffers.color.setMask(!0),St.setPolygonOffset(!1)}function gi(w,q,dt,ht){if((dt.isScene===!0?dt.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[ht.id]===void 0){let Yt=Ut.has("EXT_color_buffer_half_float")||Ut.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[ht.id]=new $n(1,1,{generateMipmaps:!0,type:Yt?di:Un,minFilter:Bs,samples:Math.max(4,$t.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Oe.workingColorSpace})}let Gt=b.state.transmissionRenderTarget[ht.id],ne=ht.viewport||W;Gt.setSize(ne.z*P.transmissionResolutionScale,ne.w*P.transmissionResolutionScale);let at=P.getRenderTarget(),Mt=P.getActiveCubeFace(),Ct=P.getActiveMipmapLevel();P.setRenderTarget(Gt),P.getClearColor(X),nt=P.getClearAlpha(),nt<1&&P.setClearColor(16777215,.5),P.clear(),At&&Wt.render(dt);let qt=P.toneMapping;P.toneMapping=Li;let ie=ht.viewport;if(ht.viewport!==void 0&&(ht.viewport=void 0),b.setupLightsView(ht),Ot===!0&&yt.setGlobalState(P.clippingPlanes,ht),Gn(w,dt,ht),te.updateMultisampleRenderTarget(Gt),te.updateRenderTargetMipmap(Gt),Ut.has("WEBGL_multisampled_render_to_texture")===!1){let Yt=!1;for(let A=0,z=q.length;A<z;A++){let lt=q[A],{object:_t,geometry:mt,material:rt,group:Jt}=lt;if(rt.side===He&&_t.layers.test(ht.layers)){let jt=rt.side;rt.side=hn,rt.needsUpdate=!0,ti(_t,dt,ht,mt,rt,Jt),rt.side=jt,rt.needsUpdate=!0,Yt=!0}}Yt===!0&&(te.updateMultisampleRenderTarget(Gt),te.updateRenderTargetMipmap(Gt))}P.setRenderTarget(at,Mt,Ct),P.setClearColor(X,nt),ie!==void 0&&(ht.viewport=ie),P.toneMapping=qt}function Gn(w,q,dt){let ht=q.isScene===!0?q.overrideMaterial:null;for(let ct=0,Gt=w.length;ct<Gt;ct++){let ne=w[ct],{object:at,geometry:Mt,group:Ct}=ne,qt=ne.material;qt.allowOverride===!0&&ht!==null&&(qt=ht),at.layers.test(dt.layers)&&ti(at,q,dt,Mt,qt,Ct)}}function ti(w,q,dt,ht,ct,Gt){j!==null&&ct.isNodeMaterial&&j.setObject(w,ct),w.onBeforeRender(P,q,dt,ht,ct,Gt),w.modelViewMatrix.multiplyMatrices(dt.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),ct.onBeforeRender(P,q,dt,ht,w,Gt),ct.transparent===!0&&ct.side===He&&ct.forceSinglePass===!1?(ct.side=hn,ct.needsUpdate=!0,P.renderBufferDirect(dt,q,ht,ct,w,Gt),ct.side=vs,ct.needsUpdate=!0,P.renderBufferDirect(dt,q,ht,ct,w,Gt),ct.side=He):P.renderBufferDirect(dt,q,ht,ct,w,Gt),w.onAfterRender(P,q,dt,ht,ct,Gt)}function Bi(w){let q=0;for(let dt of w)dt.texture!==null&&q++;return q}function _i(w,q,dt){q.isScene!==!0&&(q=xe);let ht=Bt.get(w),ct=b.state.lights,Gt=b.state.shadowsArray,ne=ct.state.version,at=xt.getParameters(w,ct.state,Gt,q,dt,b.state.lightProbeGridArray),Mt=xt.getProgramCacheKey(at),Ct=ht.programs;ht.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?q.environment:null,ht.fog=q.fog;let qt=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;ht.envMap=C.get(w.envMap||ht.environment,qt),ht.envMapRotation=ht.environment!==null&&w.envMap===null?q.environmentRotation:w.envMapRotation,Ct===void 0&&(w.addEventListener("dispose",Ce),Ct=new Map,ht.programs=Ct,ht.programVariants=new Map);let ie=Ct.get(Mt);if(ie!==void 0){if(ht.currentProgram===ie&&ht.lightsStateVersion===ne)return gt(w,at),ie}else at.uniforms=xt.getUniforms(w),j!==null&&w.isNodeMaterial&&j.build(w,dt,at),w.onBeforeCompile(at,P),ie=xt.acquireProgram(at,Mt),Ct.set(Mt,ie),ht.uniforms=at.uniforms;let Yt=ht.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Yt.clippingPlanes=yt.uniform),gt(w,at),ht.needsLights=fe(w),ht.lightsStateVersion=ne,ht.needsLights&&(Yt.ambientLightColor.value=ct.state.ambient,Yt.sunLights.value=ct.state.sun,Yt.sunLightShadows.value=ct.state.sunShadow,Yt.directionalLights.value=ct.state.directional,Yt.directionalLightShadows.value=ct.state.directionalShadow,Yt.spotLights.value=ct.state.spot,Yt.spotLightShadows.value=ct.state.spotShadow,Yt.rectAreaLights.value=ct.state.rectArea,Yt.ltc_1.value=ct.state.rectAreaLTC1,Yt.ltc_2.value=ct.state.rectAreaLTC2,Yt.pointLights.value=ct.state.point,Yt.pointLightShadows.value=ct.state.pointShadow,Yt.hemisphereLights.value=ct.state.hemi,Yt.sunShadowMatrix.value=ct.state.sunShadowMatrix,Yt.sunShadowCascade.value=ct.state.sunShadowCascade,Yt.directionalShadowMatrix.value=ct.state.directionalShadowMatrix,Yt.spotLightMatrix.value=ct.state.spotLightMatrix,Yt.spotLightMap.value=ct.state.spotLightMap,Yt.pointShadowMatrix.value=ct.state.pointShadowMatrix),ht.numLightProbeGrids=Bi(b.state.lightProbeGridArray),ht.currentProgram=ie,ht.uniformsList=null,ie}function B(w,q,dt,ht,ct){let Gt=Bt.get(w),ne=Gt.currentProgram.id+","+ht+","+ct,at=Gt.programVariants.get(ne);return at===void 0?(at=_i(w,q,dt),Gt.programVariants.set(ne,at)):(Gt.currentProgram=at,Gt.uniformsList=null,Gt.outputColorSpace=ht,Gt.toneMapping=ct),at}function st(w){if(w.uniformsList===null){let q=w.currentProgram.getUniforms();w.uniformsList=Lr.seqWithValue(q.seq,w.uniforms)}return w.uniformsList}function gt(w,q){let dt=Bt.get(w);dt.outputColorSpace=q.outputColorSpace,dt.batching=q.batching,dt.batchingColor=q.batchingColor,dt.instancing=q.instancing,dt.instancingColor=q.instancingColor,dt.instancingMorph=q.instancingMorph,dt.skinning=q.skinning,dt.morphTargets=q.morphTargets,dt.morphNormals=q.morphNormals,dt.morphColors=q.morphColors,dt.morphTargetsCount=q.morphTargetsCount,dt.numClippingPlanes=q.numClippingPlanes,dt.numIntersection=q.numClipIntersection,dt.vertexAlphas=q.vertexAlphas,dt.vertexTangents=q.vertexTangents,dt.toneMapping=q.toneMapping}function Ft(w,q,dt,ht,ct){q.isScene!==!0&&(q=xe),te.resetTextureUnits();let Gt=q.fog,ne=ht.isMeshStandardMaterial||ht.isMeshLambertMaterial||ht.isMeshPhongMaterial?q.environment:null,at=k===null?P.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:Oe.workingColorSpace,Mt=ht.isMeshStandardMaterial||ht.isMeshLambertMaterial&&!ht.envMap||ht.isMeshPhongMaterial&&!ht.envMap,Ct=C.get(ht.envMap||ne,Mt),qt=ht.vertexColors===!0&&!!dt.attributes.color&&dt.attributes.color.itemSize===4,ie=!!dt.attributes.tangent&&(!!ht.normalMap||ht.anisotropy>0),Yt=!!dt.morphAttributes.position,A=!!dt.morphAttributes.normal,z=!!dt.morphAttributes.color,lt=Li;ht.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(lt=P.toneMapping);let _t=dt.morphAttributes.position||dt.morphAttributes.normal||dt.morphAttributes.color,mt=_t!==void 0?_t.length:0,rt=Bt.get(ht),Jt=b.state.lights;if(Ot===!0&&(Ht===!0||w!==U)){let We=w===U&&ht.id===D;yt.setState(ht,w,We)}let jt=!1,de=!1;ht.version===rt.__version?rt.needsLights&&rt.lightsStateVersion!==Jt.state.version||ct.isBatchedMesh&&rt.batching===!1||!ct.isBatchedMesh&&rt.batching===!0||ct.isBatchedMesh&&rt.batchingColor===!0&&ct._colorsTexture===null||ct.isBatchedMesh&&rt.batchingColor===!1&&ct._colorsTexture!==null||ct.isInstancedMesh&&rt.instancing===!1||!ct.isInstancedMesh&&rt.instancing===!0||ct.isSkinnedMesh&&rt.skinning===!1||!ct.isSkinnedMesh&&rt.skinning===!0||ct.isInstancedMesh&&rt.instancingColor===!0&&ct.instanceColor===null||ct.isInstancedMesh&&rt.instancingColor===!1&&ct.instanceColor!==null||ct.isInstancedMesh&&rt.instancingMorph===!0&&ct.morphTexture===null||ct.isInstancedMesh&&rt.instancingMorph===!1&&ct.morphTexture!==null||rt.envMap!==Ct||ht.fog===!0&&rt.fog!==Gt||rt.numClippingPlanes!==void 0&&(rt.numClippingPlanes!==yt.numPlanes||rt.numIntersection!==yt.numIntersection)||rt.vertexAlphas!==qt||rt.vertexTangents!==ie||rt.morphTargets!==Yt||rt.morphNormals!==A||rt.morphColors!==z||rt.morphTargetsCount!==mt||rt.numLightProbeGrids!==Bi(b.state.lightProbeGridArray)?jt=!0:(rt.outputColorSpace!==at||rt.toneMapping!==lt)&&(de=!0):(jt=!0,rt.__version=ht.version);let he=rt.currentProgram;(jt===!0||de===!0)&&(he=de===!0?B(ht,q,ct,at,lt):_i(ht,q,ct),j&&ht.isNodeMaterial&&j.onUpdateProgram(ht,he,rt));let se=!1,_e=!1,De=!1,Re=he.getUniforms(),Ze=rt.uniforms;if(St.useProgram(he.program)&&(se=!0,_e=!0,De=!0),ht.id!==D&&(D=ht.id,_e=!0),se||U!==w){St.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),Re.setValue(G,"projectionMatrix",w.projectionMatrix),Re.setValue(G,"viewMatrix",w.matrixWorldInverse);let tn=Re.map.cameraPosition;tn!==void 0&&tn.setValue(G,Me.setFromMatrixPosition(w.matrixWorld)),$t.logarithmicDepthBuffer&&Re.setValue(G,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(ht.isMeshPhongMaterial||ht.isMeshToonMaterial||ht.isMeshLambertMaterial||ht.isMeshBasicMaterial||ht.isMeshStandardMaterial||ht.isShaderMaterial)&&Re.setValue(G,"isOrthographic",w.isOrthographicCamera===!0),U!==w&&(U=w,_e=!0,De=!0)}if(rt.needsLights&&(Jt.state.sunShadowMap.length>0&&Re.setValue(G,"sunShadowMap",Jt.state.sunShadowMap,te),Jt.state.directionalShadowMap.length>0&&Re.setValue(G,"directionalShadowMap",Jt.state.directionalShadowMap,te),Jt.state.spotShadowMap.length>0&&Re.setValue(G,"spotShadowMap",Jt.state.spotShadowMap,te),Jt.state.pointShadowMap.length>0&&Re.setValue(G,"pointShadowMap",Jt.state.pointShadowMap,te)),ct.isSkinnedMesh){Re.setOptional(G,ct,"bindMatrix"),Re.setOptional(G,ct,"bindMatrixInverse");let We=ct.skeleton;We&&(We.boneTexture===null&&We.computeBoneTexture(),Re.setValue(G,"boneTexture",We.boneTexture,te))}ct.isBatchedMesh&&(Re.setOptional(G,ct,"batchingTexture"),Re.setValue(G,"batchingTexture",ct._matricesTexture,te),Re.setOptional(G,ct,"batchingIdTexture"),Re.setValue(G,"batchingIdTexture",ct._indirectTexture,te),Re.setOptional(G,ct,"batchingColorTexture"),ct._colorsTexture!==null&&Re.setValue(G,"batchingColorTexture",ct._colorsTexture,te));let mn=dt.morphAttributes;if((mn.position!==void 0||mn.normal!==void 0||mn.color!==void 0)&&H.update(ct,dt,he),(_e||rt.receiveShadow!==ct.receiveShadow)&&(rt.receiveShadow=ct.receiveShadow,Re.setValue(G,"receiveShadow",ct.receiveShadow)),(ht.isMeshStandardMaterial||ht.isMeshLambertMaterial||ht.isMeshPhongMaterial)&&ht.envMap===null&&q.environment!==null&&(Ze.envMapIntensity.value=q.environmentIntensity),Ze.dfgLUT!==void 0&&(Ze.dfgLUT.value=Fx()),_e){if(Re.setValue(G,"toneMappingExposure",P.toneMappingExposure),rt.needsLights&&zt(Ze,De),Gt&&ht.fog===!0&&Et.refreshFogUniforms(Ze,Gt),Et.refreshMaterialUniforms(Ze,ht,J,$,b.state.transmissionRenderTarget[w.id]),rt.needsLights&&rt.numLightProbeGrids>0){let We=y,tn=0;for(let Vn of b.state.lightProbeGridArray)Vn.texture!==null&&(We.textures[tn]=Vn.texture,We.min[tn]=Vn.boundingBox.min,We.max[tn]=Vn.boundingBox.max,We.resolution[tn]=Vn.resolution,We.intensity[tn]=Vn.intensity,tn++);for(let Vn in We)We[Vn].length=tn;Ze.probesSH.value=We.textures,Ze.probesMin.value=We.min,Ze.probesMax.value=We.max,Ze.probesResolution.value=We.resolution,Ze.probesIntensity.value=We.intensity}Lr.upload(G,st(rt),Ze,te)}if(ht.isShaderMaterial&&ht.uniformsNeedUpdate===!0&&(Lr.upload(G,st(rt),Ze,te),ht.uniformsNeedUpdate=!1),ht.isSpriteMaterial&&Re.setValue(G,"center",ct.center),Re.setValue(G,"modelViewMatrix",ct.modelViewMatrix),Re.setValue(G,"normalMatrix",ct.normalMatrix),Re.setValue(G,"modelMatrix",ct.matrixWorld),ht.uniformsGroups!==void 0){let We=ht.uniformsGroups;for(let tn=0,Vn=We.length;tn<Vn;tn++){let Za=We[tn];Kt.update(Za,he),Kt.bind(Za,he)}}return he}function zt(w,q){w.ambientLightColor.needsUpdate=q,w.sunLights.needsUpdate=q,w.sunLightShadows.needsUpdate=q,w.directionalLights.needsUpdate=q,w.directionalLightShadows.needsUpdate=q,w.pointLights.needsUpdate=q,w.pointLightShadows.needsUpdate=q,w.spotLights.needsUpdate=q,w.spotLightShadows.needsUpdate=q,w.rectAreaLights.needsUpdate=q,w.hemisphereLights.needsUpdate=q}function fe(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return N},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(w,q,dt){let ht=Bt.get(w);ht.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,ht.__autoAllocateDepthBuffer===!1&&(ht.__useRenderToTexture=!1),Bt.get(w.texture).__webglTexture=q,Bt.get(w.depthTexture).__webglTexture=ht.__autoAllocateDepthBuffer?void 0:dt,ht.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,q){let dt=Bt.get(w);dt.__webglFramebuffer=q,dt.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(w,q=0,dt=0){k=w,N=q,I=dt;let ht=null,ct=!1,Gt=!1;if(w){let at=Bt.get(w);if(at.__useDefaultFramebuffer!==void 0){St.bindFramebuffer(G.FRAMEBUFFER,at.__webglFramebuffer),W.copy(w.viewport),Z.copy(w.scissor),ft=w.scissorTest,St.viewport(W),St.scissor(Z),St.setScissorTest(ft),D=-1;return}else if(at.__webglFramebuffer===void 0)te.setupRenderTarget(w);else if(at.__hasExternalTextures)te.rebindTextures(w,Bt.get(w.texture).__webglTexture,Bt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let qt=w.depthTexture;if(at.__boundDepthTexture!==qt){if(qt!==null&&Bt.has(qt)&&(w.width!==qt.image.width||w.height!==qt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");te.setupDepthRenderbuffer(w)}}let Mt=w.texture;(Mt.isData3DTexture||Mt.isDataArrayTexture||Mt.isCompressedArrayTexture)&&(Gt=!0);let Ct=Bt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ct[q])?ht=Ct[q][dt]:ht=Ct[q],ct=!0):w.samples>0&&te.useMultisampledRTT(w)===!1?ht=Bt.get(w).__webglMultisampledFramebuffer:Array.isArray(Ct)?ht=Ct[dt]:ht=Ct,W.copy(w.viewport),Z.copy(w.scissor),ft=w.scissorTest}else W.copy(Y).multiplyScalar(J).round(),Z.copy(O).multiplyScalar(J).round(),ft=K;if(dt!==0&&(ht=R),St.bindFramebuffer(G.FRAMEBUFFER,ht)&&St.drawBuffers(w,ht),St.viewport(W),St.scissor(Z),St.setScissorTest(ft),ct){let at=Bt.get(w.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+q,at.__webglTexture,dt)}else if(Gt){let at=q;for(let Mt=0;Mt<w.textures.length;Mt++){let Ct=Bt.get(w.textures[Mt]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+Mt,Ct.__webglTexture,dt,at)}}else if(w!==null&&dt!==0){let at=Bt.get(w.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,at.__webglTexture,dt)}D=-1};function Fe(w){let q=Bt.get(w);return(q.__readFormat!==w.format||q.__readType!==w.type)&&(q.__readFormat=w.format,q.__readType=w.type,q.__formatReadable=$t.textureFormatReadable(w.format),q.__typeReadable=$t.textureTypeReadable(w.type)),q}this.readRenderTargetPixels=function(w,q,dt,ht,ct,Gt,ne,at=0){if(!(w&&w.isWebGLRenderTarget)){Ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Mt=Bt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ne!==void 0&&(Mt=Mt[ne]),Array.isArray(Mt)&&(Mt=Mt[0]),Mt){let Ct=St.getBoundFramebuffer(G.READ_FRAMEBUFFER);St.bindFramebuffer(G.READ_FRAMEBUFFER,Mt);try{let qt=w.textures[at],ie=qt.format,Yt=qt.type;w.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+at);let A=Fe(qt);if(A.__formatReadable===!1){Ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(A.__typeReadable===!1){Ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=w.width-ht&&dt>=0&&dt<=w.height-ct&&G.readPixels(q,dt,ht,ct,Xt.convert(ie),Xt.convert(Yt),Gt)}finally{St.bindFramebuffer(G.READ_FRAMEBUFFER,Ct)}}},this.readRenderTargetPixelsAsync=async function(w,q,dt,ht,ct,Gt,ne,at=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Mt=Bt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ne!==void 0&&(Mt=Mt[ne]),Array.isArray(Mt)&&(Mt=Mt[0]),Mt)if(q>=0&&q<=w.width-ht&&dt>=0&&dt<=w.height-ct){let Ct=St.getBoundFramebuffer(G.READ_FRAMEBUFFER);St.bindFramebuffer(G.READ_FRAMEBUFFER,Mt);let qt=w.textures[at],ie=qt.format,Yt=qt.type;w.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+at);let A=Fe(qt);if(A.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(A.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let z=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,z),G.bufferData(G.PIXEL_PACK_BUFFER,Gt.byteLength,G.STREAM_READ),G.readPixels(q,dt,ht,ct,Xt.convert(ie),Xt.convert(Yt),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),St.bindFramebuffer(G.READ_FRAMEBUFFER,Ct);let lt=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await Lf(G,lt,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,z),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,Gt),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(z),G.deleteSync(lt),Gt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,q=null,dt=0){let ht=Math.pow(2,-dt),ct=Math.floor(w.image.width*ht),Gt=Math.floor(w.image.height*ht),ne=q!==null?q.x:0,at=q!==null?q.y:0;te.setTexture2D(w,0),St.activeTexture(G.TEXTURE0),G.copyTexSubImage2D(G.TEXTURE_2D,dt,0,0,ne,at,ct,Gt),St.unbindTexture()},this.copyTextureToTexture=function(w,q,dt=null,ht=null,ct=0,Gt=0){let ne,at,Mt,Ct,qt,ie,Yt,A,z,lt=w.isCompressedTexture?w.mipmaps[Gt]:w.image;if(dt!==null)ne=dt.max.x-dt.min.x,at=dt.max.y-dt.min.y,Mt=dt.isBox3?dt.max.z-dt.min.z:1,Ct=dt.min.x,qt=dt.min.y,ie=dt.isBox3?dt.min.z:0;else{let Re=Math.pow(2,-ct);ne=Math.floor(w.width*Re),at=Math.floor(w.height*Re),w.isDataArrayTexture?Mt=lt.depth:w.isData3DTexture?Mt=Math.floor(lt.depth*Re):Mt=1,Ct=0,qt=0,ie=0}ht!==null?(Yt=ht.x,A=ht.y,z=ht.z):(Yt=0,A=0,z=0);let _t=Xt.convert(q.format),mt=Xt.convert(q.type),rt;q.isData3DTexture?(te.setTexture3D(q,0),rt=G.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(te.setTexture2DArray(q,0),rt=G.TEXTURE_2D_ARRAY):(te.setTexture2D(q,0),rt=G.TEXTURE_2D),St.activeTexture(G.TEXTURE0),St.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,q.flipY),St.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),St.pixelStorei(G.UNPACK_ALIGNMENT,q.unpackAlignment);let Jt=St.getParameter(G.UNPACK_ROW_LENGTH),jt=St.getParameter(G.UNPACK_IMAGE_HEIGHT),de=St.getParameter(G.UNPACK_SKIP_PIXELS),he=St.getParameter(G.UNPACK_SKIP_ROWS),se=St.getParameter(G.UNPACK_SKIP_IMAGES);St.pixelStorei(G.UNPACK_ROW_LENGTH,lt.width),St.pixelStorei(G.UNPACK_IMAGE_HEIGHT,lt.height),St.pixelStorei(G.UNPACK_SKIP_PIXELS,Ct),St.pixelStorei(G.UNPACK_SKIP_ROWS,qt),St.pixelStorei(G.UNPACK_SKIP_IMAGES,ie);let _e=w.isDataArrayTexture||w.isData3DTexture,De=q.isDataArrayTexture||q.isData3DTexture;if(w.isDepthTexture){let Re=Bt.get(w),Ze=Bt.get(q),mn=Bt.get(Re.__renderTarget),We=Bt.get(Ze.__renderTarget);St.bindFramebuffer(G.READ_FRAMEBUFFER,mn.__webglFramebuffer),St.bindFramebuffer(G.DRAW_FRAMEBUFFER,We.__webglFramebuffer);for(let tn=0;tn<Mt;tn++)_e&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Bt.get(w).__webglTexture,ct,ie+tn),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Bt.get(q).__webglTexture,Gt,z+tn)),G.blitFramebuffer(Ct,qt,Ct+ne,qt+at,Yt,A,Yt+ne,A+at,G.DEPTH_BUFFER_BIT,G.NEAREST);St.bindFramebuffer(G.READ_FRAMEBUFFER,null),St.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(ct!==0||w.isRenderTargetTexture||Bt.has(w)){let Re=Bt.get(w),Ze=Bt.get(q);St.bindFramebuffer(G.READ_FRAMEBUFFER,F),St.bindFramebuffer(G.DRAW_FRAMEBUFFER,V);for(let mn=0;mn<Mt;mn++)_e?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Re.__webglTexture,ct,ie+mn):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Re.__webglTexture,ct),De?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ze.__webglTexture,Gt,z+mn):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Ze.__webglTexture,Gt),ct!==0?G.blitFramebuffer(Ct,qt,Ct+ne,qt+at,Yt,A,Yt+ne,A+at,G.COLOR_BUFFER_BIT,G.NEAREST):De?G.copyTexSubImage3D(rt,Gt,Yt,A,z+mn,Ct,qt,ne,at):G.copyTexSubImage2D(rt,Gt,Yt,A,Ct,qt,ne,at);St.bindFramebuffer(G.READ_FRAMEBUFFER,null),St.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else De?w.isDataTexture||w.isData3DTexture?G.texSubImage3D(rt,Gt,Yt,A,z,ne,at,Mt,_t,mt,lt.data):q.isCompressedArrayTexture?G.compressedTexSubImage3D(rt,Gt,Yt,A,z,lt.width,lt.height,Mt,_t,lt.data):G.texSubImage3D(rt,Gt,Yt,A,z,ne,at,Mt,_t,mt,lt):w.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,Gt,Yt,A,ne,at,_t,mt,lt.data):w.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,Gt,Yt,A,lt.width,lt.height,_t,lt.data):G.texSubImage2D(G.TEXTURE_2D,Gt,Yt,A,ne,at,_t,mt,lt);St.pixelStorei(G.UNPACK_ROW_LENGTH,Jt),St.pixelStorei(G.UNPACK_IMAGE_HEIGHT,jt),St.pixelStorei(G.UNPACK_SKIP_PIXELS,de),St.pixelStorei(G.UNPACK_SKIP_ROWS,he),St.pixelStorei(G.UNPACK_SKIP_IMAGES,se),Gt===0&&q.generateMipmaps===!0&&q.mipmapsAutoUpdate===!0&&G.generateMipmap(rt),St.unbindTexture()},this.initRenderTarget=function(w){Bt.get(w).__webglFramebuffer===void 0&&te.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?te.setTextureCube(w,0):w.isData3DTexture?te.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?te.setTexture2DArray(w,0):te.setTexture2D(w,0),St.unbindTexture()},this.resetState=function(){N=0,I=0,k=null,St.reset(),ee.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ni}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Oe._getDrawingBufferColorSpace(t),e.unpackColorSpace=Oe._getUnpackColorSpace()}};var Sd={type:"change"},Hh={type:"start"},wd={type:"end"},nc=new fs,bd=new Xn,Ox=Math.cos(70*$l.DEG2RAD),dn=new tt,Fn=2*Math.PI,ke={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Vh=1e-6,ic=class extends Ia{constructor(t,e=null){super(t,e),this.state=ke.NONE,this.target=new tt,this.cursor=new tt,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:xs.ROTATE,MIDDLE:xs.DOLLY,RIGHT:xs.PAN},this.touches={ONE:ys.ROTATE,TWO:ys.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new tt,this._lastQuaternion=new Yn,this._lastTargetPosition=new tt,this._quat=new Yn().setFromUnitVectors(t.up,new tt(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Rr,this._sphericalDelta=new Rr,this._scale=1,this._panOffset=new tt,this._rotateStart=new Qt,this._rotateEnd=new Qt,this._rotateDelta=new Qt,this._panStart=new Qt,this._panEnd=new Qt,this._panDelta=new Qt,this._dollyStart=new Qt,this._dollyEnd=new Qt,this._dollyDelta=new Qt,this._dollyDirection=new tt,this._mouse=new Qt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=kx.bind(this),this._onPointerDown=Bx.bind(this),this._onPointerUp=zx.bind(this),this._onContextMenu=Yx.bind(this),this._onMouseWheel=Hx.bind(this),this._onKeyDown=Wx.bind(this),this._onTouchStart=Xx.bind(this),this._onTouchMove=qx.bind(this),this._onMouseDown=Gx.bind(this),this._onMouseMove=Vx.bind(this),this._interceptControlDown=$x.bind(this),this._interceptControlUp=Zx.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=ke.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(Sd),this.update(),this.state=ke.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;dn.copy(e).sub(this.target),dn.applyQuaternion(this._quat),this._spherical.setFromVector3(dn),this.autoRotate&&this.state===ke.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Fn:n>Math.PI&&(n-=Fn),s<-Math.PI?s+=Fn:s>Math.PI&&(s-=Fn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(dn.setFromSpherical(this._spherical),dn.applyQuaternion(this._quatInverse),e.copy(this.target).add(dn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let l=dn.length();a=this._clampDistance(l*this._scale);let o=l-a;this.object.position.addScaledVector(this._dollyDirection,o),this.object.updateMatrixWorld(),r=!!o}else if(this.object.isOrthographicCamera){let l=new tt(this._mouse.x,this._mouse.y,0);l.unproject(this.object);let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=o!==this.object.zoom;let h=new tt(this._mouse.x,this._mouse.y,0);h.unproject(this.object),this.object.position.sub(h).add(l),this.object.updateMatrixWorld(),a=dn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(nc.origin.copy(this.object.position),nc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(nc.direction))<Ox?this.object.lookAt(this.target):(bd.setFromNormalAndCoplanarPoint(this.object.up,this.target),nc.intersectPlane(bd,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Vh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Vh||this._lastTargetPosition.distanceToSquared(this.target)>Vh?(this.dispatchEvent(Sd),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Fn/60*this.autoRotateSpeed*t:Fn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){dn.setFromMatrixColumn(e,0),dn.multiplyScalar(-t),this._panOffset.add(dn)}_panUp(t,e){this.screenSpacePanning===!0?dn.setFromMatrixColumn(e,1):(dn.setFromMatrixColumn(e,0),dn.crossVectors(this.object.up,dn)),dn.multiplyScalar(t),this._panOffset.add(dn)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;dn.copy(s).sub(this.target);let r=dn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,a=n.width,l=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/l)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Fn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Fn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Fn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Fn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Fn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Fn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Fn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Fn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(t.pageX+e.x)*.5,l=(t.pageY+e.y)*.5;this._updateZoomParameters(a,l)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Qt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function Bx(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function kx(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function zx(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(wd),this.state=ke.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Gx(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case xs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=ke.DOLLY;break;case xs.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ke.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ke.ROTATE}break;case xs.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ke.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ke.PAN}break;default:this.state=ke.NONE}this.state!==ke.NONE&&this.dispatchEvent(Hh)}function Vx(i){switch(this.state){case ke.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case ke.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case ke.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Hx(i){this.enabled===!1||this.enableZoom===!1||this.state!==ke.NONE||(i.preventDefault(),this.dispatchEvent(Hh),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(wd))}function Wx(i){this.enabled!==!1&&this._handleKeyDown(i)}function Xx(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case ys.ROTATE:if(this.enableRotate===!1){this.state=ke.NONE;break}this._handleTouchStartRotate(i),this.state=ke.TOUCH_ROTATE;break;case ys.PAN:if(this.enablePan===!1){this.state=ke.NONE;break}this._handleTouchStartPan(i),this.state=ke.TOUCH_PAN;break;default:this.state=ke.NONE}break;case 2:switch(this.touches.TWO){case ys.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=ke.TOUCH_DOLLY_PAN;break;case ys.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=ke.TOUCH_DOLLY_ROTATE;break;default:this.state=ke.NONE}break;default:this.state=ke.NONE}this.state!==ke.NONE&&this.dispatchEvent(Hh)}function qx(i){switch(this._trackPointer(i),this.state){case ke.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case ke.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case ke.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case ke.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=ke.NONE}}function Yx(i){this.enabled!==!1&&i.preventDefault()}function $x(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Zx(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function ii(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},l=i[0].morphTargetsRelative,o=new Ye;o.morphTargetsRelative=l;let h=0;for(let c=0;c<i.length;++c){let m=i[c],f=0,u=0;if(e!==(m.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in m.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(m.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(l!==m.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in m.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;if(m.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(m.morphAttributes[p]),u++}if(u!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=m.index.count;else if(m.attributes.position!==void 0)p=m.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;o.addGroup(h,p,c),h+=p}}if(e){let c=0,m=[];for(let f=0;f<i.length;++f){let u=i[f].index;for(let p=0;p<u.count;++p)m.push(u.getX(p)+c);c+=i[f].attributes.position.count}o.setIndex(m)}for(let c in r){let m=Td(r[c]);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;o.setAttribute(c,m)}for(let c in a){let m=a[c][0].length;if(m!==0){o.morphAttributes=o.morphAttributes||{},o.morphAttributes[c]=[];for(let f=0;f<m;++f){let u=[];for(let M=0;M<a[c].length;++M)u.push(a[c][M][f]);let p=Td(u);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;o.morphAttributes[c].push(p)}}}return o}function Td(i){let t,e,n,s=-1,r=0;for(let h=0;h<i.length;++h){let c=i[h];if(t===void 0&&(t=c.array.constructor),t!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=c.itemSize),e!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=c.normalized),n!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let m=c.isInterleavedBufferAttribute?Pn:c.gpuType;if(s===-1&&(s=m),s!==m)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=c.count*e}let a=new t(r),l=new qn(a,e,n),o=0;for(let h=0;h<i.length;++h){let c=i[h];if(c.isInterleavedBufferAttribute){let m=o/e;for(let f=0,u=c.count;f<u;f++)for(let p=0;p<e;p++){let M=c.getComponent(f,p);l.setComponent(f+m,p,M)}}else a.set(c.array,o);o+=c.count*e}return s!==void 0&&(l.gpuType=s),l}var Jx=new Float64Array(1),S2=new Int32Array(Jx.buffer);var Xh=performance.now(),Ad=-1e4,sc=8,Ed=0;addEventListener("scroll",()=>{Ad=performance.now()},{passive:!0,capture:!0});var Rd=new MessageChannel,Cd=[],Wh=i=>{Cd.push(i),Rd.port2.postMessage(0)};Rd.port1.onmessage=()=>Cd.shift()();var qh=()=>performance.now()-Ad<250,Se=()=>performance.now()-Xh>sc,Zt=()=>new Promise(i=>{let t=()=>{Xh=performance.now(),i()};if(!qh()||document.hidden){sc=8,Wh(t);return}if(performance.now()-Xh<sc/2){Wh(i);return}requestAnimationFrame(e=>{let n=e-Ed;Ed=e,sc=n<250?Math.min(20,Math.max(8,n*.35)):8,Wh(t)})});var mi=i=>{let t=new pe(i);return[t.r,t.g,t.b]};async function Id(i,t,e,n,s){let r=new t,a=new t,l=[],o=[],h=s?10:18,c=Object.fromEntries(Object.entries({wood:"#b9793f",deck:"#d8b98c",white:"#ffffff",stone:"#e9dfcb",green:"#3f9a4e",blue:"#2f74c4",navy:"#1f5aa5",red:"#d2493a",org:"#f08a2c",yel:"#ffc930",pink:"#f58fae",grass:"#6cc04a",grass2:"#58ad3c",pur:"#8d6bd0",sky:"#4fc3ea",hedge:"#3d7a35",gold:"#d9a441",dark:"#5a4a3f",rub:"#f2b25a",mint:"#6fd0b4"}).map(([y,E])=>[y,mi(E)])),m=mi("#29c3e6"),f=mi("#8deaf2"),u=mi("#3fb8c4"),p=([y,E,b,_,v,L,P],Q)=>{let j=L*Math.PI/180,R=Math.cos(j),F=Math.sin(j),V=(Y,O)=>[E-e+Y*R-O*F,b-n+Y*F+O*R],N=(Y,O,K,it)=>{let Nt=O.reduce((Ot,Ht)=>[Ot[0]+Ht[0]/O.length,Ot[1]+Ht[1]/O.length],[0,0]);O.forEach((Ot,Ht)=>Y.cap([Nt,Ot,O[(Ht+1)%O.length]],K,it))},I=(Y,O,K,it)=>[V(Y-K/2,O-it/2),V(Y+K/2,O-it/2),V(Y+K/2,O+it/2),V(Y-K/2,O+it/2)],k=(Y,O,K,it,Nt,Ot,Ht,oe)=>{let Me=I(Y,O,K,it);r.ring(Me,Nt,Ot,Ht),r.cap(Me,Ot,oe||Ht)},D=(Y,O,K,it,Nt,Ot)=>r.cap(I(Y,O,K,it),Nt,Ot),U=(Y,O,K,it=K,Nt=h)=>Array.from({length:Nt},(Ot,Ht)=>V(Y+Math.cos(Ht/Nt*6.283)*K,O+Math.sin(Ht/Nt*6.283)*it)),W=(Y,O,K,it,Nt,Ot,Ht)=>r.cap(U(Y,O,K,Ot,Ht),it,Nt),Z=(Y,O,K,it,Nt,Ot,Ht,oe=6)=>{let Me=U(Y,O,K,K,oe);r.ring(Me,it,Nt,Ot),r.cap(Me,Nt,Ht||Ot)},ft=(Y,O,K,it,Nt,Ot,Ht=6)=>{let oe=U(Y,O,K,K,Ht),Me=V(Y,O);oe.forEach((be,xe)=>{let At=oe[(xe+1)%Ht],kt=r.p.length/3,G=(be[0]+At[0])/2-Me[0],It=(be[1]+At[1])/2-Me[1],Ut=Math.hypot(G,It),$t=xe%2?1:.88;r.p.push(be[0],it,be[1],At[0],it,At[1],Me[0],Nt,Me[1]);for(let St=0;St<3;St++)r.n.push(G/Ut*.6,.8,It/Ut*.6),r.c.push(...Ot.map(Tt=>Tt*$t)),r.u.push(0,0);r.i.push(kt,kt+2,kt+1)})},X=(Y,O,K)=>{ft(Y,O,1.05,1.5,2.2,K,6),k(Y,O,.14,.14,.3,1.6,c.white)},nt=(Y,O)=>k(Y,O,.6,1.5,.4,.75,c.white),ot=(Y,O,K,it)=>k(Y,O,.22,.22,0,K,it),$=(Y,O,K,it,Nt,Ot,Ht=.24)=>{D(Y,O-it/2,K,Ht,Nt,Ot),D(Y,O+it/2,K,Ht,Nt,Ot),D(Y-K/2,O,Ht,it,Nt,Ot),D(Y+K/2,O,Ht,it,Nt,Ot)},J=(Y,O,K)=>{for(let it of[-1,1])k(0,it*O/2,Y,.12,.2,.95,K),k(it*Y/2,0,.12,O,.2,.95,K)},ut=(Y,O,K)=>{let it=s?16:28;return Array.from({length:it},(Nt,Ot)=>{let Ht=Ot/it*6.283,oe=1+.16*Math.sin(2*Ht+Q)+.09*Math.sin(3*Ht+Q*2);return V(Math.cos(Ht)*Y/2*oe*K,Math.sin(Ht)*O/2*oe*K)})},wt=(Y,O)=>{let K=Y?it=>U(0,0,_/2*it,v/2*it,s?16:28):it=>ut(_,v,it);r.ring(K(1.12),0,.42,O),N(r,K(1.12),.42,O),N(a,K(.94),.5,m),N(a,K(.98),.46,f)};if(y==="pool"||y==="poolr"){wt(y==="poolr",y==="poolr"?c.wood:c.deck);let Y=Math.max(2,Math.min(s?4:7,Math.round((_+v)/5)));for(let O=0;O<Y;O++){let K=(O+.5)/Y*6.283+Q,it=Math.cos(K)*_*.58,Nt=Math.sin(K)*v*.58;X(it,Nt,O%2?c.white:c.org),_>5&&(nt(it+.9,Nt),l.push([...V(Math.cos(K+.4)*(_*.58+2),Math.sin(K+.4)*(v*.58+2)),.62]))}o.push([...V(0,0),1.5])}else if(y==="pond"){wt(0,c.stone),[[.15,.1],[-.2,-.15]].forEach(([Y,O],K)=>K||_>5?Z(Y*_,O*v,.5,.5,.9,c.stone):ft(Y*_,O*v,.5,.5,2.4,c.white,5));for(let Y=0;Y<3;Y++)l.push([...V(Math.cos(Y*2.1+Q)*(_/2+1.6),Math.sin(Y*2.1+Q)*(v/2+1.6)),.55])}else if(y==="ten"||y==="bad"){let Y=_<v,O=Math.max(_,v),K=Math.min(_,v),it=(xe,At,kt,G,It,Ut)=>Y?D(At,xe,G,kt,It,Ut):D(xe,At,kt,G,It,Ut),Nt=y==="ten"?c.green:Q%3?c.mint:c.rub,Ot=y==="ten"?c.blue:Q%3?c.navy:c.red;k(0,0,_,v,0,.3,Nt);let Ht=O*.72,oe=K*.66;it(0,0,Ht,oe,.36,Ot);let Me=(xe,At,kt,G)=>it(xe,At,kt,G,.42,c.white),be=Math.min(.26,K*.06);Me(0,oe/2,Ht,be),Me(0,-oe/2,Ht,be),Me(Ht/2,0,be,oe),Me(-Ht/2,0,be,oe),K>3&&(Me(0,oe*.37,Ht,be*.8),Me(0,-oe*.37,Ht,be*.8),Me(Ht*.26,0,be*.8,oe*.74),Me(-Ht*.26,0,be*.8,oe*.74),Me(0,0,Ht*.52,be*.8)),Y?k(0,0,oe*1.08,.12,.3,1.05,c.white):k(0,0,.12,oe*1.08,.3,1.05,c.white),y==="ten"&&!s&&J(_,v,c.hedge)}else if(y==="bas"){let Y=_<v,O=Math.max(_,v),K=Math.min(_,v),it=(Ot,Ht)=>Y?[Ht,Ot]:[Ot,Ht],Nt=(Ot,Ht)=>Y?[Ht,Ot]:[Ot,Ht];k(0,0,_,v,0,.3,c.mint),D(0,0,...Nt(O*.9,K*.86),.35,c.org),$(0,0,...Nt(O*.86,K*.8),.42,c.white),D(0,0,...Nt(.22,K*.8),.42,c.white),W(0,0,K*.17,.42,c.white,K*.17,12),W(0,0,K*.13,.46,c.red,K*.13,12);for(let Ot of[-1,1])D(...it(Ot*O*.35,0),...Nt(O*.16,K*.32),.4,c.red),k(...it(Ot*O*.44,0),.2,.2,.3,2.3,c.white),k(...it(Ot*O*.42,0),...Nt(.15,1.3),2,2.9,c.white)}else if(y==="foot"){k(0,0,_,v,0,.3,c.grass2);let Y=_<v,O=Math.max(_,v),K=Math.min(_,v);for(let it=0;it<6;it+=2){let Nt=-O/2+(it+.5)*O/6;Y?D(0,Nt,_,O/6,.34,c.grass):D(Nt,0,O/6,v,.34,c.grass)}$(0,0,_*.92,v*.9,.4,c.white,.28),Y?D(0,0,_*.92,.28,.4,c.white):D(0,0,.28,v*.9,.4,c.white),W(0,0,K*.17,.4,c.white,K*.17,14),W(0,0,K*.13,.44,c.grass2,K*.13,14);for(let it of[-1,1])Y?k(0,it*O*.46,K*.3,.3,.3,1.5,c.white):k(it*O*.46,0,.3,K*.3,.3,1.5,c.white);s||J(_,v,c.hedge)}else if(y==="play"){let Y=Math.min(_,v);N(r,ut(_,v,1),.3,c.rub),N(r,ut(_,v,.66),.36,c.sky),W(-_*.24,v*.2,Y*.16,.42,c.pink,Y*.16,8),W(_*.25,-v*.2,Y*.14,.42,c.yel,Y*.14,8);let O=Math.min(1.25,Math.max(.7,Y/7));for(let it of[-1,1])Z(it*1.3*O,0,.75*O,.3,2.4*O,it<0?c.red:c.yel),ft(it*1.3*O,0,1.05*O,2.4*O,3.7*O,it<0?c.blue:c.red);k(0,0,2.2*O,.5*O,1.5*O,1.9*O,c.wood);let K=[V(1.6*O,.6*O),V(1*O,.6*O),V(1*O,3*O),V(1.6*O,3*O)];r.quad([K[0][0],1.9*O,K[0][1]],[K[1][0],1.9*O,K[1][1]],[K[2][0],.4,K[2][1]],[K[3][0],.4,K[3][1]],[0,1,0],[0,0,0,0,0,0,0,0],c.sky),Y>5&&(Z(-_*.28,-v*.18,.9,.3,.8,c.pur,c.pink),ft(_*.28,v*.2,.9,.3,1.7,c.mint,6))}else if(y==="splash")N(r,ut(_,v,1),.3,c.rub),N(a,ut(_,v,.8),.42,f),W(_*.15,0,Math.min(_,v)*.2,.5,c.sky,Math.min(_,v)*.2,8),[c.red,c.yel,c.pur].forEach((Y,O)=>{let K=(O-1)*_*.24,it=(O%2-.5)*v*.3;ot(K,it,2,c.white),ft(K,it,1,1.9,2.7,Y,6)});else if(y==="lawn"||y==="gard"){if(N(r,ut(_,v,1),.24,c.stone),N(r,ut(_,v,.88),.3,c.grass),y==="gard")D(0,0,_*.8,.8,.36,c.stone),D(0,0,.8,v*.8,.36,c.stone),W(0,0,Math.min(_,v)*.2,.4,c.stone,void 0,10),[c.pink,c.yel,c.pur,c.red].forEach((Y,O)=>W((O%2?.22:-.22)*_,(O>1?.22:-.22)*v,Math.min(_,v)*.1,.42,Y,void 0,7));else if([c.pink,c.yel].forEach((Y,O)=>W((O?.24:-.24)*_,(O?-.2:.2)*v,Math.min(_,v)*.13,.4,Y,void 0,7)),P.includes("BBQ"))for(let Y=0;Y<6;Y++){let O=(Y%3-1)*_*.24,K=(Y>2?.2:-.2)*v;k(O,K,1.5,.8,.3,1,c.wood),Y%2&&X(O,K,c.white)}}else if(y==="plaza"||y==="clock"||y==="bloom"||y==="gazebo"||y==="light"){let Y=Math.min(_,v)/2;if(W(0,0,Y,.26,c.stone),W(0,0,Y*.8,.32,y==="bloom"?c.pink:y==="clock"?c.sky:c.rub),W(0,0,Y*.62,.38,c.stone),W(0,0,Y*.36,.44,y==="plaza"?f:c.grass),y==="plaza"&&Y>2.4){a.cap(U(0,0,Y*.33,Y*.33,10),.56,m),ft(0,0,.45,.5,2.6,c.white,5);for(let O=0;O<6;O++)k(Math.cos(O*1.047)*Y*.72,Math.sin(O*1.047)*Y*.72,.9,.4,.3,.75,c.wood)}if(y==="gazebo"){for(let O=0;O<4;O++)ot((O%2-.5)*2,((O>>1)-.5)*2,2.2,c.wood);ft(0,0,2.1,2.1,3.7,c.red,6)}if(y==="clock"){k(0,0,2.2,2.2,.4,9,mi("#f3e6cf")),k(0,0,2.7,2.7,9,11.6,mi("#e8d3ae"));for(let O of[-1,1])k(O*1.4,0,.1,1.7,9.5,11.2,c.white),k(0,O*1.4,1.7,.1,9.5,11.2,c.white);ft(0,0,2.2,11.6,15.6,mi("#a5523c"),4),o.push([...V(0,0),11])}if(y==="light"){for(let O=0;O<5;O++)Z(0,0,1.7-O*.16,.4+O*2,2.4+O*2,O%2?c.white:c.red,c.white,10);Z(0,0,1.5,10.4,10.8,c.white,c.white,10),Z(0,0,.8,10.8,12.2,c.yel,c.yel,8),ft(0,0,1.25,12.2,13.7,c.red,8),o.push([...V(0,0),11.6])}if(y==="bloom")for(let O=0;O<5;O++){let K=O*1.257,it=Math.cos(K)*Y*.5,Nt=Math.sin(K)*Y*.5;ot(it,Nt,2.6,c.white),ft(it,Nt,1.2,3.3,2.4,c.pink,7)}}else if(y==="yoga"){wt(1,c.deck),k(0,0,_*.4,v*.36,.5,.8,c.wood);for(let Y=0;Y<6;Y++){let O=Y*1.047;ot(Math.cos(O)*_*.15,Math.sin(O)*_*.15,2.7,c.white)}ft(0,0,_*.23,2.6,4.6,mi("#f2d9a8"),s?8:12),k(_*.34,0,_*.34,.9,.5,.75,c.wood);for(let Y=0;Y<5;Y++)X(Math.cos(Y*1.26+.6)*_*.58,Math.sin(Y*1.26+.6)*v*.58,Y%2?c.gold:c.white),l.push([...V(Math.cos(Y*1.26)*_*.72,Math.sin(Y*1.26)*v*.72),.62]);o.push([...V(0,0),3])}else if(y==="jap"){wt(0,mi("#a9b59a"));for(let Y=0;Y<6;Y++){let O=(Y-2.5)*_*.19,K=.7+1.7*Math.sin((Y+.5)/6*3.14);k(O,0,_*.2,1.5,K-.35,K,c.red);for(let it of[-1,1])k(O,it*.75,_*.2,.16,K,K+.55,c.red)}k(-_*.1,v*.3,1.9,1.9,.5,1.9,mi("#f5e9d6")),ft(-_*.1,v*.3,2,1.9,3.1,c.dark,4);for(let Y=0;Y<7;Y++){let O=Y*.9,K=Math.cos(O)*_*.66,it=Math.sin(O)*v*.62;ot(K,it,1.5,c.dark),ft(K,it,1.35,1.2,2.9,c.pink,7),ft(K,it,1,2.1,3.5,mi("#ffb3c8"),7)}o.push([...V(0,0),2])}else if(y==="eiffel"){k(0,0,_,v,0,.3,c.stone),$(0,0,_*.86,v*.8,.36,c.gold,.35),D(0,0,_*.4,v*.5,.36,c.rub);let Y=c.dark,O=v*.3;for(let K of[-1,1])for(let it of[-1,1])for(let Nt=0;Nt<4;Nt++)k(K*O*(.5-Nt*.1),it*O*(.5-Nt*.1),.55,.55,.3+Nt*1.5,1.9+Nt*1.5,Y);k(0,0,O,O,3,3.4,Y),k(0,0,O*.6,O*.6,6.1,6.5,Y),ft(0,0,O*.32,6.5,13.5,Y,4);for(let K of[-1,1])for(let it=0;it<4;it++)k((it-1.5)*_*.24,K*v*.46,_*.16,.7,.3,1.1,c.hedge);o.push([...V(0,0),7])}else if(y==="gym"){k(0,0,_,v,0,.28,c.stone),D(0,0,_*.92,v*.82,.33,c.org);let Y=_<v,O=Math.max(_,v),K=Math.max(2,Math.round(O/3));for(let it=0;it<K;it++){let Nt=((it+.5)/K-.5)*O*.9,Ot=Y?[0,Nt]:[Nt,0],Ht=Ot[0],oe=Ot[1];ot(Ht-.6,oe,1.9,c.yel),ot(Ht+.6,oe,1.9,c.yel),k(Ht,oe,1.4,.2,1.8,2,c.red)}}else if(y==="bbq"){N(r,ut(_,v,1),.26,c.stone);for(let Y=0;Y<4;Y++){let O=(Y%2-.5)*_*.5,K=((Y>>1)-.5)*v*.5;k(O,K,1.5,.9,.3,1,c.wood),X(O,K,Y%2?c.white:c.org)}}else if(y==="petal"){N(r,ut(_,v,1.05),.24,c.stone),N(r,ut(_,v,.92),.3,c.grass);for(let Y=0;Y<6;Y++){let O=Y*1.047,K=Math.cos(O)*_*.24,it=Math.sin(O)*v*.24;ot(K,it,3.2,c.white),ft(K,it,2.1,4.2,3,c.white,9)}W(0,0,2.4,.4,c.rub)}};for(let y=0;y<i.length;y++)p(i[y],y),Se()&&await Zt();let M=(y,E)=>{let b=new le(y.build(),E);return b.receiveShadow=!s,b},g=new ln({vertexColors:!0,side:He,emissive:16767392,emissiveIntensity:0}),d=new ln({vertexColors:!0,side:He,emissive:1620188,emissiveIntensity:.12}),x=M(r,g),S=M(a,d);return x.castShadow=!0,{meshes:[x,S],palms:l,lamps:o,night:[[d,"emissiveIntensity",.12,1],[g,"emissiveIntensity",0,.16]]}}var Pd=19,rn=()=>(Pd=Pd*16807%2147483647)/2147483647,$h=i=>{let t=new pe(i);return[t.r,t.g,t.b]},Vs=1024,Fr=1696,Fi={A:[0,320],M:[320,80],N:[400,80],S:[480,352],X:[832,352],V:[1184,208],E:[1392,144],R:[1536,160]},rc=(i,t)=>1-(Fi[i][0]+Fi[i][1]*(1-t))/Fr,Yh=null;function Zh(i){if(Yh)return Yh;let t=i?.5:1,e=g=>{let d=document.createElement("canvas");d.width=Vs*g,d.height=Fr*g;let x=d.getContext("2d");return x.scale(g,g),[d,x]},[n,s]=e(t),[r,a]=e(t),[l,o]=e(t*.5),[h,c]=e(i?1/Vs:.5);s.fillStyle="#fff",s.fillRect(0,0,Vs,Fr),c.fillStyle="#00e600",c.fillRect(0,0,Vs,Fr),o.fillStyle="#05070c",o.fillRect(0,0,Vs,Fr),a.fillStyle="#05070c",a.fillRect(0,0,Vs,Fr);for(let g of["A","S","X","V","E"]){let[d,x]=Fi[g],S=a.createLinearGradient(0,d+x,0,d);S.addColorStop(0,"#5c3c16"),S.addColorStop(.35,"#2c1d0c"),S.addColorStop(1,"#0c0a0c"),a.fillStyle=S,a.fillRect(0,d,Vs,x)}let m=["#ffd98c","#ffc769","#ffe9bd","#ffbf5c","#f6d9a4"],f=(g,d,x,S,y=.42,E)=>{s.save(),s.beginPath(),E?(s.moveTo(g,d+S),s.lineTo(g,d+x/2),s.arc(g+x/2,d+x/2,x/2,Math.PI,0),s.lineTo(g+x,d+S),s.closePath()):s.rect(g,d,x,S),s.lineWidth=4,s.strokeStyle="#fdfbf6",s.stroke();let b=s.createLinearGradient(g,d,g+x,d+S);if(b.addColorStop(0,"#4a5f6e"),b.addColorStop(.5,"#8fa9b8"),b.addColorStop(.56,"#50677a"),b.addColorStop(1,"#2c3a46"),s.fillStyle=b,s.fill(),s.clip(),s.fillStyle="rgba(255,255,255,.75)",s.fillRect(g+x/2-.8,d,1.6,S),s.fillRect(g,d+S*.34,x,1.4),s.restore(),c.fillStyle="#003000",c.fillRect(g,d,x,S),rn()<y){let _=m[rn()*5|0];a.fillStyle=_,a.fillRect(g,d,x,S),a.fillStyle="rgba(40,24,6,.55)",a.fillRect(g+x/2-1,d,2,S),rn()<.35&&(o.fillStyle="#8c6c3e",o.fillRect(g,d,x,S))}else a.fillStyle="#141a26",a.fillRect(g,d,x,S)},u=(g,d,x,S=5,y=.2)=>{s.fillStyle="#fffdf8",s.fillRect(g,d,x,S),s.fillStyle=`rgba(40,34,26,${y})`,s.fillRect(g,d+S,x,3.5)},p=(g,d,x,S)=>{s.fillStyle="rgba(70,64,56,.28)",s.fillRect(g,d,x,S),s.fillStyle="#fffdf7",s.fillRect(g,d,x,2.5),s.fillRect(g,d+S-2.5,x,2.5);for(let y=2;y<x;y+=6)s.fillRect(g+y,d,2.2,S)};for(let g=0;g<8;g++){let d=g*128,x=g%4;{let S=Fi.A[0];s.fillStyle=["#ffffff","#f7f2e9","#fbf8f2","#f2ede4"][x],s.fillRect(d,S,128,320),s.fillStyle="rgba(70,60,48,.3)",s.fillRect(d,S,2,320),s.fillStyle="rgba(255,255,255,.9)",s.fillRect(d+3,S,7,320),s.fillRect(d+118,S,7,320),u(d,S,128,8,.3);for(let y of[86,168,246])u(d,S+y,128,5);x===1?(f(d+22,S+24,84,54,.5),f(d+22,S+104,84,56,.5),p(d+16,S+150,96,17)):x===3?(f(d+40,S+22,48,58,.5,1),f(d+40,S+102,48,60,.5,1),p(d+30,S+150,68,17)):(f(d+20,S+24,34,54),f(d+74,S+24,34,54),f(d+20,S+104,34,56),f(d+74,S+104,34,56),p(d+14,S+150,46,17),p(d+68,S+150,46,17)),f(d+20,S+184,34,54),f(d+74,S+184,34,54),s.fillStyle="#d9d0c0",s.fillRect(d+2,S+251,124,69),f(d+14,S+262,52,56,.6),s.fillStyle=x%2?"#5a4030":"#3f474d",s.fillRect(d+78,S+264,32,56),a.fillStyle="#ffdf9a",a.fillRect(d+70,S+262,5,9),a.fillRect(d+113,S+262,5,9)}for(let[S,y,E]of[["M","#566069","#434c54"],["N","#8f5f4b","#774c3b"]]){let b=Fi[S][0],_=s.createLinearGradient(0,b,0,b+80);_.addColorStop(0,E),_.addColorStop(1,y),s.fillStyle=_,s.fillRect(d,b,128,80),s.fillStyle="rgba(0,0,0,.14)";for(let v=8;v<80;v+=9)s.fillRect(d,b+v,128,1.6);s.fillStyle="#e9e5dc",s.fillRect(d,b,128,4),s.fillStyle="rgba(20,20,20,.35)",s.fillRect(d,b,2,80);for(let v of x===1?[64]:[37,91])s.fillStyle="#f6f3ec",s.fillRect(d+v-15,b+20,30,54),f(d+v-9,b+30,18,40,.35)}{let S=Fi.S[0],y=["#e9e3d8","#9c7360","#6f7276","#f4f1ea","#b08a72","#dcd6cb","#585c61","#c9a98c"][g];s.fillStyle=y,s.fillRect(d,S,128,352),s.fillStyle="rgba(0,0,0,.35)",s.fillRect(d,S,2,352);for(let b of[0,66,132,198,264])s.fillStyle="rgba(0,0,0,.28)",s.fillRect(d,S+b,128,4);for(let b of[14,80,146,212])if(f(d+14,S+b,x%2?100:60,46,.55),x%2===0){s.fillStyle="rgba(60,40,28,.55)";for(let _=0;_<6;_++)s.fillRect(d+84+_*6,S+b-4,3,54)}s.fillStyle="#2e3236",s.fillRect(d,S+268,128,84),f(d+8,S+296,112,54,.95);let E=["#c23b32","#e0a12c","#2f7d6b","#3b5f93","#b5482f","#7a4a8a","#d06a3a","#2f6f8f"][g];s.fillStyle=E,s.fillRect(d+10,S+276,108,15),a.fillStyle=E,a.fillRect(d+10,S+276,108,15),o.fillStyle=E,o.globalAlpha=.6,o.fillRect(d+10,S+276,108,15),o.globalAlpha=1}{let S=Fi.X[0];s.fillStyle="#ffffff",s.fillRect(d,S,128,352),s.fillStyle="rgba(70,50,30,.35)",s.fillRect(d,S,2,352),u(d,S,128,10,.3);for(let y of[76,146,214])u(d,S+y,128,5);for(let y of[20,88,156])for(let E of x===2?[20,52,84]:[24,74])f(d+E,S+y,x===2?24:30,50,.5,1);p(d+12,S+130,104,15),s.fillStyle="#efe6d6",s.fillRect(d,S+222,128,130);for(let y of[12,70])f(d+y,S+238,46,112,.95,1)}{let S=Fi.R[0];s.fillStyle=["#b9b5ab","#aaa79f","#c4bfb3","#b1aca2"][x],s.fillRect(d,S,128,160),s.strokeStyle="#ece8df",s.lineWidth=7,s.strokeRect(d+2,S+2,124,156),s.fillStyle="rgba(0,0,0,.25)",s.fillRect(d+24,S+74,58,62),s.fillStyle="#e4dfd4",s.fillRect(d+18,S+66,56,60),g%3===0&&(s.fillStyle="#6f9a55",s.fillRect(d+84,S+14,32,50)),s.fillStyle="#d7dde0",s.beginPath(),s.arc(d+100,S+104,11,0,7),s.fill(),s.fillStyle="#8d9296",s.fillRect(d+90,S+132,20,12),s.fillRect(d+24,S+22,22,13)}}for(let g=0;g<4;g++){let d=g*256;{let x=Fi.V[0];s.fillStyle=["#ffffff","#faf6ee","#fdfbf6","#f5f0e6"][g],s.fillRect(d,x,256,208),u(d,x,256,7,.28),u(d,x+74,256),u(d,x+140,256);for(let S of[18,74,148,204])f(d+S,x+20,34,46),f(d+S,x+86,34,48);f(d+18,x+152,78,54,.6),f(d+160,x+152,78,54,.6),s.fillStyle="#4c3a2e",s.fillRect(d+112,x+150,32,58),s.fillStyle="#fff";for(let S of[104,146])s.fillRect(d+S,x+142,6,66);p(d+104,x+124,48,16),a.fillStyle="#ffdf9a",a.fillRect(d+98,x+156,5,9),a.fillRect(d+153,x+156,5,9)}{let x=Fi.E[0];s.fillStyle="#fbf8f1",s.fillRect(d,x,256,144),u(d,x,256,5,.2),u(d,x+50,256,4,.12),u(d,x+98,256,4,.12);for(let S of[40,116,192])for(let y of[14,62,108])rn()<.7&&f(d+S,x+y,24,30,.4)}}let M=(g,d)=>{let x=new Ri(g);return x.wrapS=Xi,d&&(x.colorSpace=cn),x.anisotropy=8,x};return Yh={map:M(n,1),rough:M(h),lit:M(r,1),dim:M(l,1)}}var Kx={"san-ho":{w:["#ffffff","#f8f6f2","#f3f4f4"],m:"M",r:["#59646d","#4d5860"]},"ngoc-trai":{w:["#ffffff","#faf7f0"],m:"M",r:["#4b5660","#566069"]},"hai-au":{w:["#f6e3d2","#f3d8c4","#f8ebdd"],m:"N",r:["#8f5f4b","#7f5342"]},"dao-dua":{w:["#f2e2c8","#eed9b8","#f6ead6"],m:"N",r:["#96644c","#85573f"]},"co-xanh":{w:["#f9f2e2","#f4ead4","#fbf7ec"],m:"M",r:["#5d6870","#6b7478"]},"cha-la":{w:["#f7efe0","#fbf6ec","#f0e4cf"],m:"N",r:["#8c6450","#a07058"]},"sao-bien":{w:["#fbf6ea","#f3ecdc","#ffffff"],m:"M",r:["#55616b","#64707a"]},"kinh-do":{w:["#f5ecd8","#efe2c6","#faf4e6"],m:"M",r:["#4a545c","#566068"]},"pho-bien":{w:["#ffffff","#f6f1e6"],m:"M",r:["#59646d"]},kt:{w:["#f6e6d2","#ecd5ba","#fbf1e2","#e2c8aa"],s:"S",h:6.5},lhk:{w:["#fbf1dc","#f6e7ca","#fff8ea"],m:"M",r:["#4d565e","#5a646c"]},ven:{w:["#f3d27a","#e9a06c","#f4e7c8","#a9cfe0","#e7b9a4","#f0c987","#c9dcc4","#f6efe0","#d98f78","#9fc1d9"],s:"X",h:6.4},"vinh-xanh":{w:["#ffffff","#faf7f0","#f4f1ea"],m:"M",r:["#5a656e","#6a747c"]},"dao-ngoc":{lw:3.3,ld:4.6,w:["#fbf6ea","#ffffff","#f3ecdc"],m:"M",r:["#5b6a78","#6d7a86"]},"vinh-tay":{w:["#f5e3b8","#f0d8a4","#f8eccf"],m:"M",r:["#4f5a62"]},"thoi-dai":{w:["#f3dcae","#efe0c0","#f7ead0"],m:"N",r:["#85573f","#96644c"]},"anh-duong":{w:["#ffffff","#f2efe9","#e9e2d6","#dfe3e5"],m:"M",f:1,h:5.5,r:["#454f57","#525c64"]},"thien-duong":{w:["#ffffff","#efe9df","#e6ddcf","#f6f3ee"],m:"M",f:1,h:5.5,r:["#4b555d"]},bien:{w:["#ffffff","#eef1f2","#e4e0d8","#f4efe6"],m:"M",f:1,h:5.3,r:["#4b555d"]},"fullton-edition":{w:["#efe8dc","#e3d8c8","#f7f2ea"],m:"M",r:["#4a4f54","#5a5f64"]},"fullton-regal":{w:["#e9dfce","#f3ecdf","#dccfbb"],m:"M",r:["#4c443e","#5d544c"]}};async function Jh(i,t,e,n){let s=new $e,r=new $e,a=Kx[i],l=a.w.map($h),o=(a.r||["#555"]).map($h),h=e?3:1,c=(p,M,g,d,x,S,y,E,b,_,v,L)=>{if(s.quad(p,M,g,d,x,[y,rc(S,b),E,rc(S,b),E,rc(S,_),y,rc(S,_)],v),L){let P=s.c.length;for(let Q=P-12;Q<P-6;Q++)s.c[Q]*=L}},m=(p,M,g,d,x)=>{let S=r.p.length/3;for(let y of[p,M,g])r.p.push(...y),r.n.push(...d),r.c.push(...x),r.u.push(0,0);r.i.push(S,S+1,S+2)},f=([p,M,g,d,x,S,y])=>{let E=x*Math.PI/180,b=Math.cos(E),_=Math.sin(E),v=-_,L=b,P=p-je,Q=M-Qe,j=S&&y,R=(F,V,N)=>[P+b*F+v*V,N,Q+_*F+L*V];[[S,1],[y,-1]].forEach(([F,V])=>{if(!F)return;let N=a.s?.55:.75,I=V*(d/2-N),k=j?0:-V*(d/2-.5),D=[v*V,0,L*V],U=[-v*V,0,-L*V],W=F.reduce((nt,ot)=>nt+ot[1],0),Z=(nt,ot,$,J,ut,wt=$)=>V>0?[R(nt,$,J),R(ot,$,J),R(ot,wt,ut),R(nt,wt,ut)]:[R(ot,$,J),R(nt,$,J),R(nt,wt,ut),R(ot,wt,ut)],ft=-g/2;F.forEach(([nt,ot])=>{let $=ot*g/W,J=ft;if(ft+=$,nt===0||a.s){let ut=a.s==="X"?2.5:a.s?2:i==="kinh-do"?2.3:2.03,wt=Math.max(1,Math.round($/ut)),Y=$/wt,O=a.h||(i==="kinh-do"?5.3:4.9);for(let K=0;K<wt;K+=h){let it=Math.min(h,wt-K),Nt=J+K*Y,Ot=Nt+it*Y,Ht=O+(a.s?(rn()*3|0)*.45-.4:(K%7===3||K===0||K+it>=wt?.32:0)+(rn()-.5)*.16),oe=l[a.s==="X"?(K/2|0)*7%l.length:rn()*l.length|0],Me=.93+rn()*.1,be=oe.map(It=>Math.min(1,It*Me)),xe=rn()*8|0,At=a.s||"A";c(...Z(Nt,Ot,I,.1,Ht),D,At,xe/8,(xe+it)/8,0,1,be,.7),j||c(...Z(Ot,Nt,k,.1,Ht),U,At,xe/8,(xe+it)/8,0,1,be,.7);let kt=I,G=Ht;if(!a.s&&!a.f){kt=I-V*.62,G=Ht+1.2;let It=[v*V*.88,.47,L*V*.88];c(...Z(Nt,Ot,I,Ht,G,kt),It,a.m,xe/8,(xe+it)/8,0,1,[1,1,1])}if(c(...Z(Nt,Ot,kt,G,G,k),[0,1,0],"R",xe/8,(xe+it)/8,0,1,[1,1,1]),!e&&!a.s&&rn()<.3){let It=(Nt+Ot)/2,Ut=k+(kt-k)*.35,$t=G+.75,St=.42,Tt=[[It-St,Ut-St],[It+St,Ut-St],[It+St,Ut+St],[It-St,Ut+St]].map(Bt=>{let te=R(Bt[0],Bt[1],0);return[te[0],te[2]]});r.ring(Tt,G,$t,[.86,.84,.8]),r.cap(Tt,$t,[.62,.6,.57])}for(let[It,Ut]of[[Nt,-1],[Ot,1]]){if(!(Ut<0&&K===0)&&!(Ut>0&&K+it>=wt))continue;let $t=[b*Ut,0,_*Ut],St=R(It,I,.1),Tt=R(It,k,.1),Bt=R(It,I,Ht),te=R(It,k,Ht),C=R(It,kt,G),T=R(It,k,G),et=V*Ut>0;c(...et?[St,Tt,te,Bt]:[Tt,St,Bt,te],$t,"E",0,.5,0,1,be,.72),G>Ht&&c(...et?[Bt,te,T,C]:[te,Bt,C,T],$t,"E",0,.1,.9,1,[.5,.5,.52].map((Rt,xt)=>a.m==="N"?[.56,.4,.33][xt]:Rt))}}}else{let ut=nt===2,wt=Math.max(1,Math.round($/(ut?4.9:6.2))),Y=$/wt,O=Math.min(ut?3.9:5.3,Y-.75),K=Math.min(ut?3.6:3.3,Math.abs(I-k)-.6);for(let it=0;it<wt;it++){let Nt=J+(it+.5)*Y,Ot=I-V*.25,Ht=Ot-V*K,oe=(ut?4.3:4.15)+rn()*.25;X(Nt,Ot,Ht,O,oe,V,ut)}}});function X(nt,ot,$,J,ut,wt,Y){let O=l[rn()*l.length|0].map(et=>et*(.95+rn()*.05)),K=o[rn()*o.length|0].map(et=>et*(.9+rn()*.2)),it=nt-J/2,Nt=nt+J/2,Ot=(rn()*4|0)/4,Ht=[b,0,_],oe=[-b,0,-_];c(...Z(it,Nt,ot,.1,ut),D,"V",Ot,Ot+.25,0,1,O,.74),c(...Z(Nt,it,$,.1,ut),U,"E",Ot,Ot+.25,0,1,O,.7);for(let[et,Rt,xt]of[[it,-1,oe],[Nt,1,Ht]])c(...wt*Rt>0?[R(et,ot,.1),R(et,$,.1),R(et,$,ut),R(et,ot,ut)]:[R(et,$,.1),R(et,ot,.1),R(et,ot,ut),R(et,$,ut)],xt,"E",.3,.5,0,1,O,.7);let Me=.22,be=ut+(Y?1.7:1.55),xe=Math.abs(ot-$)/2,At=(ot+$)/2,kt=Math.max(.25,J/2-xe*.8),G=R(it-Me,ot+wt*Me,ut),It=R(Nt+Me,ot+wt*Me,ut),Ut=R(Nt+Me,$-wt*Me,ut),$t=R(it-Me,$-wt*Me,ut),St=R(nt-kt,At,be),Tt=R(nt+kt,At,be),Bt=xe/Math.hypot(xe,be-ut),te=[v*wt*.75,.66,L*wt*.75],C=[-v*wt*.75,.66,-L*wt*.75],T=(et,Rt,xt,Et,Pt)=>r.quad(...wt>0?[et,Rt,xt,Et]:[Rt,et,Et,xt],Pt,[0,0,0,0,0,0,0,0],K);if(T(G,It,Tt,St,te),T(Ut,$t,St,Tt,C),wt>0?(m(It,Ut,Tt,[b*.75,.66,_*.75],K),m($t,G,St,[-b*.75,.66,-_*.75],K)):(m(Ut,It,Tt,[b*.75,.66,_*.75],K),m(G,$t,St,[-b*.75,.66,-_*.75],K)),!e){let Rt=ot+wt*.32,xt=ut+.25,Et=O.map(vt=>Math.min(1,vt*1.03));c(...Z(nt-.75,nt+.75,Rt,.1,xt),D,"V",Ot+.0977,Ot+.1523,0,1,Et,.8);for(let vt of[-1,1]){let Dt=nt+vt*.75;c(...wt*vt>0?[R(Dt,Rt,.1),R(Dt,ot,.1),R(Dt,ot,xt),R(Dt,Rt,xt)]:[R(Dt,ot,.1),R(Dt,Rt,.1),R(Dt,Rt,xt),R(Dt,ot,xt)],vt>0?Ht:oe,"E",.02,.08,.5,.8,Et)}let Pt=R(nt-.75-.1,Rt,xt),pt=R(nt+.75+.1,Rt,xt),yt=R(nt,Rt,xt+.75),Vt=R(nt,At,xt+.75),Wt=R(nt-.75-.1,ot-wt*.5,xt),H=R(nt+.75+.1,ot-wt*.5,xt);wt>0?m(Pt,pt,yt,D,Et):m(pt,Pt,yt,D,Et),T(pt,H,Vt,yt,[b*.6,.8,_*.6]),T(Wt,Pt,yt,Vt,[-b*.6,.8,-_*.6])}}})};for(let p of t)f(p),Se()&&await Zt();let u=([p,M,g])=>{let d=g*Math.PI/180,x=Math.cos(d),S=Math.sin(d),y=-S,E=x,b=p-je,_=M-Qe,v=a.lw||4.3,L=a.ld||3.7,P=4.2+rn()*.3,Q=l[rn()*l.length|0],j=o[rn()*o.length|0].map(X=>X*(.9+rn()*.2)),R=(X,nt,ot)=>[b+x*X+y*nt,ot,_+S*X+E*nt],F=(rn()*4|0)/4,V=[[-v/2,L/2],[v/2,L/2],[v/2,-L/2],[-v/2,-L/2]],N=[[y,0,E],[x,0,S],[-y,0,-E],[-x,0,-S]];for(let X=0;X<4;X++){let nt=V[X],ot=V[(X+1)%4];c(R(...nt,.1),R(...ot,.1),R(...ot,P),R(...nt,P),N[X],X%2?"E":"V",F,F+.25,0,1,Q,.74)}let I=.25,k=P+1.8,D=.5,U=V.map(([X,nt])=>R(X+Math.sign(X)*I,nt+Math.sign(nt)*I,P)),W=R(-D,0,k),Z=R(D,0,k),ft=[0,0,0,0,0,0,0,0];if(r.quad(U[0],U[1],Z,W,[y*.7,.7,E*.7],ft,j),r.quad(U[2],U[3],W,Z,[-y*.7,.7,-E*.7],ft,j),m(U[1],U[2],Z,[x*.7,.7,S*.7],j),m(U[3],U[0],W,[-x*.7,.7,-S*.7],j),!e&&!a.lw){let X=(ot,$,J,ut)=>[[ot,ut],[$,ut],[$,J],[ot,J]].map(wt=>{let Y=R(wt[0],wt[1],0);return[Y[0],Y[2]]}),nt=X(v/2,v/2+1.1,-L/2+.3,L/2-.6);r.ring(nt,.1,1.9,Q),r.cap(nt,1.9,[.8,.78,.73])}};for(let p of n||[])u(p),Se()&&await Zt();return[s.build(),r.build()]}function Ld(i){let t=i.map(r=>[r[0]-je,r[1]-Qe]),e=new $e,n=new $e,s=t.reduce((r,a,l)=>{let o=t[(l+1)%t.length];return r+a[0]*o[1]-o[0]*a[1]},0);e.ring(t,0,5);{let r=e.p.length/3;t.forEach(a=>{e.p.push(a[0],5,a[1]),e.n.push(0,1,0),e.c.push(1,1,1),e.u.push(0,0)}),Si.triangulateShape(t.map(a=>new Qt(...a)),[]).forEach(a=>{let[l,o,h]=a.map(m=>t[m]),c=(o[1]-l[1])*(h[0]-l[0])-(o[0]-l[0])*(h[1]-l[1])>0;e.i.push(...(c?a:[a[0],a[2],a[1]]).map(m=>r+m))})}return t.forEach((r,a)=>{let l=t[(a+1)%t.length],o=l[0]-r[0],h=l[1]-r[1],c=Math.hypot(o,h),m=-h/c,f=o/c,u=s>0?1.5:-1.5;n.quad([r[0],.55,r[1]],[l[0],.55,l[1]],[l[0]+m*u,.55,l[1]+f*u],[r[0]+m*u,.55,r[1]+f*u],[0,1,0],[0,0,0,0,0,0,0,0],[1,1,1]),n.quad([r[0],.1,r[1]],[l[0],.1,l[1]],[l[0],2.2,l[1]],[r[0],2.2,r[1]],[m,0,f],[0,0,0,0,0,0,0,0],[1,1,1])}),[e.build(),n.build()]}function Dd({S:i,low:t,night:e,mat:n,box:s},[r,a]){let l=a[0]-r[0],o=a[1]-r[1],h=Math.hypot(l,o),c=Math.atan2(o,l),m=l/h,f=o/h,u=3.5,p=2.9,M=3.85,g=new $e,d={},x="#f0e8d8",S="#b5382f",y="#d3cab9",E=I=>d[I]||(d[I]=$h(I)),b=(I,k)=>[r[0]+m*I-f*k-je,r[1]+f*I+m*k-Qe],_=I=>p+.7*Math.sin(Math.PI*Math.max(0,Math.min(1,I/h))),v=(I,k,D,U,W,Z,ft,X)=>s(g,g,...b(I,k),c,D,U,W,Z,E(ft),E(X||ft)),L=(I,k,D,U,W)=>{let Z=I.map(ft=>b(...ft));g.ring(Z,k,D,E(U)),g.cap(Z,D,E(W||U))},P=(I,k,D,U=8)=>Array.from({length:U},(W,Z)=>[I+D*Math.cos((Z+.5)/U*6.2832),k+D*Math.sin((Z+.5)/U*6.2832)]),Q=t?7:12,j=I=>_(h/2)+.9+(p+4.9-_(h/2)-.9)*(2*I/h-1)**2;for(let I=0;I<Q;I++){let k=(I+.5)/Q*h,D=_(k),U=h/Q+.06;v(k,0,U,u*2,D-.7,D,S,y);for(let W of[-1,1])v(k,W*(u-.12),U,.24,D,D+.6,x),v(k,W*(u+.05),U,.14,D-.5,D-.08,["#d8463a","#efb73a","#3d8cc0","#5aa75c","#e0793a"][I%5]),k>2&&k<h-2&&v(k,W*(u+.22),.1,.1,D,j(k),S);I&&I<Q-1&&v(k,0,U*.72,1.7,D,D+.5,x,"#6f8f45")}v(h/2,0,1.5,3.2,0,p,y);let R=[],F=[];for(let I of[0,h]){for(let ft of[-1,1]){let X=ft*(M+1.4);v(I,X,3.5,3.5,0,p,x),v(I,X,2.8,2.8,p,p+5,S);for(let $ of[-1,1])for(let J of[-1,1])v(I+$*1.25,X+J*1.25,.8,.8,p,p+5,x);for(let $ of[-1,1])for(let[J,ut,wt,Y]of[[I+$*1.42,X,.1,1],[I,X+$*1.42,1,.1]])v(J,ut,wt,Y,p+.2,p+2.1,x),v(J+(wt<Y?$*.05:0),ut+(wt<Y?0:$*.05),wt*.64,Y*.64,p+.2,p+1.9,"#3a4a52"),v(J,ut,wt,Y*.9+.01,p+3.35,p+4.45,x);if(v(I,X,3.5,3.5,p+2.5,p+2.9,x),v(I,X,3.8,3.8,p+5,p+5.4,x),v(I,X,3.5,3.5,p+5.4,p+5.9,x,y),L(P(I,X,1.25),p+5.9,p+6.3,x),L(P(I,X,.98),p+6.3,p+7.7,S),L(P(I,X,1.22),p+7.7,p+8,x),L(P(I,X,.82),p+8,p+9.1,x),L(P(I,X,1.02),p+9.1,p+9.35,x),!t)for(let[$,J]of P(I,X,1.02))L(P($,J,.16,4),p+6.3,p+7.7,x);let[nt,ot]=b(I,X);R.push(new Ii(.92,t?8:14,t?4:7,0,6.2832,0,1.5708).scale(1,1.3,1).translate(nt,p+9.35,ot)),F.push(new xn(.13,1.9,5).translate(nt,p+11.4,ot))}let k=t?8:16,D=Array.from({length:k+1},(ft,X)=>[M*Math.cos(Math.PI*X/k),p+.9+3.4*Math.sin(Math.PI*X/k)]),U=1.1,W=[0,0,0,0,0,0,0,0],Z=(ft,X,nt)=>{let[ot,$]=b(ft,X);return[ot,nt,$]};for(let ft=0;ft<k;ft++){let[X,nt]=D[ft],[ot,$]=D[ft+1];for(let ut of[-1,1])g.quad(Z(I+ut*U,X,nt),Z(I+ut*U,ot,$),Z(I+ut*U,ot,p+5),Z(I+ut*U,X,p+5),[m*ut,0,f*ut],W,E(S));let J=Math.hypot(X+ot,nt+$-2*p-1.8)||1;g.quad(Z(I-U,X,nt),Z(I-U,ot,$),Z(I+U,ot,$),Z(I+U,X,nt),[f*(X+ot)/J,-(nt+$-2*p-1.8)/J,-m*(X+ot)/J],W,E("#8f2822"))}v(I,0,2.5,M*2,p+5,p+5.4,x);for(let ft of[-1,1])v(I+ft*1.1,0,.2,M*2,p+5.4,p+5.9,x)}let V=I=>Array.from({length:15},(k,D)=>[h+1+I*Math.cos((D/14-.5)*Math.PI),I*Math.sin((D/14-.5)*Math.PI)]);L(V(5.2),0,p-.5,S),L(V(6.9),p-.5,p,x,y),g.ring(V(6.8).map(I=>b(...I)),p,p+.6,E(x)),V(6.4).forEach((I,k)=>k%2||L(P(...I,.3,6),0,p-.5,x)),v(-2.7,0,2.6,12.6,0,p,S,y),v(-3.9,0,.2,12.6,p,p+.6,x);for(let[I,k]of[[-2.7,6.3],[h+2.2,6.9]])for(let D of[-1,1])for(let U=0;U<5;U++)v(I,D*(k+.35+U*.7),2,.74,0,p*(1-(U+1)/6),x);let N=(I,k,D)=>{let U=n(t,{roughness:.7,emissive:16758903,emissiveIntensity:0,...k}),W=new le(I,U);e.push([U,"emissiveIntensity",0,D]),W.castShadow=W.receiveShadow=!0,i.add(W)};N(g.build(),{vertexColors:!0,side:He},.11),N(ii(R),{color:2574187,roughness:.4},.03),N(ii(F),{color:14727258},.3);for(let I of[-1,1])N(new Ns(new ps(Array.from({length:13},(k,D)=>{let U=D/12*h,[W,Z]=b(U,I*(u+.22));return new tt(W,j(U),Z)})),t?16:30,.15,5),{color:12595243},.1)}var Xa=[[455.6,-38.7,52.4,12.7,156],[511.9,-45.4,42.8,12.3,156],[385.7,-25.5,72.9,12.4,155],[393.6,-10.4,71.4,12.7,155],[541.6,-41.2,93.2,10.8,156],[462.7,-23.3,52.8,12.2,156],[401,4.6,70.3,12.3,156],[469.1,-8.2,53.3,11.8,156],[407.8,19.7,69.5,12.1,156],[383.6,-41.6,57.3,6.2,-25],[432.4,-65.2,34,6.2,-20],[511,-62.4,31.6,6.2,-22],[442.4,15.7,125,8.2,-22],[552,-33,105,8.2,-25],[319.4,-50.2,69.3,8.6,60],[354.8,14.2,59.7,8.6,62],[331.7,-52.2,65,6.4,61],[601.6,-79.2,32.7,8.6,68],[609.4,-87.6,22.4,8,63],[622.4,-96.6,31,7.6,105],[328.3,-4.5,113.4,8.6,61],[178.6,94.8,96.1,7.8,-4],[263.3,87.4,58.8,7.8,-4],[324.4,70.6,58.7,7.8,-23],[281.8,-60.3,27.6,7.8,-25],[332.5,86,56.9,12.5,156],[183.3,110.2,93.4,12.3,175],[269.5,102.2,67.2,12.3,174],[199.2,124.7,64,10.2,175],[200.1,139.2,63.4,10.1,175],[363.2,155,57.2,10.7,156],[368.9,168,57.1,9,156],[374.6,180.7,57.2,10.4,156],[401.2,144.6,52.8,10,66],[277.5,184.1,82.3,10.5,66],[264.9,189.8,82.8,10.7,66],[376.7,90,54,8.8,66],[339.1,100.8,56.9,10.9,156],[356.9,140.9,57.1,11.8,156],[381.1,195.1,57.3,12,156],[387.4,209.1,57.6,11.1,157],[393,221.5,57.5,9.8,157],[399,234.4,57.1,10.5,156],[405.1,248.2,57.1,11.9,156],[411.3,261.7,57.2,9.1,156],[417,274.4,57.2,9.6,156],[422.9,287.4,57.1,11.6,156],[429.1,301,57.1,9.3,156],[459.7,368.6,57,10.7,156],[465.6,381.6,57.1,9.5,156],[431.5,211.8,81.8,10,66],[467.6,291.8,80.9,9.9,66],[494.8,352,38.1,9.8,66],[350.1,344.6,81.2,10.4,66],[435,314.1,57,10.5,156],[453.4,354.8,57,11.4,156],[329.7,352.7,78.7,9,73],[349.5,370.3,32.5,6,70],[319.3,360,83.8,6.2,71],[299.2,301.2,23.8,6.2,70],[363.2,391.1,23.7,5.8,-19],[394.7,376.6,38.4,5.8,-23],[425.2,387.4,40.4,6.2,64],[455.7,401.2,27.2,10,-21],[460.7,415,24.4,7.4,-16],[440,423.6,14,6.4,-13],[498.8,39.1,46.5,9.9,66],[512.1,33.2,46.5,10.4,66],[526.4,30.9,38.9,8.8,66],[539.1,25.5,38.2,10,66],[540.9,-8.1,65.6,11.5,157],[445.3,63.2,46.6,9.9,66],[458.5,57.2,46.5,10.9,66],[471.9,51.2,46.5,9.6,66],[485.5,45.1,46.5,11.4,66],[420.8,74.1,46.6,8.4,66],[432.8,68.8,46.5,9.1,66],[419.8,136.3,53,10.1,66],[432.3,130.7,53,8.4,66],[443.8,125.5,53.1,8.1,66],[455.8,120.1,53,10,66],[547.9,78.7,53,8.6,66],[565.9,46.2,40,10.4,156],[571.8,59.2,40.2,9.5,156],[577.7,72.1,40.4,10.1,156],[584.2,86,40.8,12.1,156],[602.8,54,53.3,9.8,65],[613.9,48.9,53.4,6.9,66],[468.3,114.5,53.2,9.6,65],[481.5,108.6,53,10.9,66],[494.8,102.5,53.2,10.2,66],[508,96.7,53.2,10.6,66],[521.3,90.7,53.1,10.3,66],[535,84.5,53,10.9,66],[397.3,82.4,49.3,7.4,67],[587,-34.2,26.8,7.6,-20],[585.6,-15,12.9,9,68],[606.4,-24.2,58.3,7.4,108],[486,187.3,81.4,10,66],[450.2,203.3,82,9.9,66],[462.5,197.9,81.5,8.1,66],[474.1,192.7,81.5,8.4,66],[486.5,283.1,81.1,9.9,66],[498.7,277.8,80.8,8.1,66],[510.3,272.5,80.8,8.4,66],[522.4,267,80.8,9.2,66],[566.2,303.1,125.2,10.3,156],[572.3,316.3,125,10.4,156],[578.7,330.4,125.1,11.7,156],[597.6,113.1,37.6,10.2,66],[611,107.2,37.6,11,66],[623.9,101.4,37.7,8.6,66],[635.1,96.3,37.4,7.2,66],[608.6,140.3,40.1,10,156],[652.8,136.1,36.8,7.6,66],[614.6,153.6,40.2,10.2,156],[641.7,141.2,36.9,8.6,66],[587.4,165.8,37.1,8.6,66],[620.5,166.7,40.2,10,156],[626.6,180.2,40.3,10.7,156],[659.6,181,37.4,8.3,66],[670.8,175.8,37.3,7.6,66],[605.5,205.4,37.2,8.3,65],[632.6,193.5,40.2,10.2,156],[638.5,206.3,40.2,10.4,156],[644.6,219.7,40,10,156],[650.7,233.4,40,11.1,156],[677.5,220.8,37.2,8.3,66],[688.6,215.8,37.3,7.9,66],[623.6,244.9,37.3,8.4,66],[656.6,246.4,39.9,9.7,156],[662.7,259.7,39.8,11,156],[695.6,261.1,38.2,8.2,66],[707.2,255.9,38.2,8.5,65],[642.2,285.1,38.5,9.3,66],[669,273.1,39.4,10.1,155],[675.3,286.6,39.1,10.9,155],[773.1,209.7,42.5,10.8,155],[728.7,229.6,42.6,10.2,156],[779.3,222.8,42.4,9.8,156],[785.6,237.2,43.1,12.5,156],[740.2,259.3,42.5,6.2,-21],[673.4,-293,76.3,6.4,109],[687.8,-290.8,78.6,12,107],[703.1,-285.1,78.1,8.6,109],[715.4,-361,43.5,12,105],[727.8,-357.4,45,11,106],[636.5,-328.9,90.3,10,143],[646.2,-316.1,86.1,10,144],[581.5,-243.9,68.1,6.4,46],[592.1,-254.5,64.5,9.4,44],[605.2,-265.1,64.8,10,40],[599.6,-287,24,8.4,39],[617.4,-266.8,21.1,9,47],[744.4,-484.5,74.6,11,110],[721.1,-419.2,41.7,11,108],[758.4,-486.4,78.3,11,110],[734.4,-417,46,11,107],[778,-485.1,80.9,11.5,110],[751.1,-411.8,48.1,11.5,112],[796,-478,76.6,11.5,110],[769.4,-408.5,50.9,11.5,115],[809.9,-471.8,74.1,10.6,110],[784.2,-406,45.4,10.6,115],[183.5,-43.1,4.2,3.6,251],[185.4,-38.5,4.2,3.6,245],[187.9,-34,4.2,3.6,238],[190.7,-29.7,4.2,3.6,226],[194.3,-26,4.2,3.6,226],[197.9,-22.6,4.2,3.6,212],[202.3,-19.8,4.2,3.6,212],[206.6,-17.3,4.2,3.6,207],[211.3,-14.9,4.2,3.6,207],[216,-13.2,4.2,3.6,198],[220.8,-11.7,4.2,3.6,192],[172,-39.2,4.2,3.6,71],[173.8,-34.5,4.2,3.6,65],[176.3,-29.5,4.2,3.6,58],[179,-25.1,4.2,3.6,58],[182.2,-20.9,4.2,3.6,46],[185.8,-17.2,4.2,3.6,46],[189.5,-13.5,4.2,3.6,39],[193.8,-10.8,4.2,3.6,32],[198.2,-8,4.2,3.6,32],[202.5,-5.7,4.2,3.6,27],[207.5,-3.2,4.2,3.6,23],[212.2,-1.6,4.2,3.6,18],[217.3,0,4.2,3.6,13],[169.2,-7.5,4.2,3.6,229],[172.6,-3.5,4.2,3.6,229],[176.6,-.2,4.2,3.6,214],[180.9,2.7,4.2,3.6,214],[185.2,5.6,4.2,3.6,214],[189.5,8.5,4.2,3.6,214],[194.2,10.3,4.2,3.6,201],[199,12.1,4.2,3.6,201],[204,12.9,4.2,3.6,188],[209.2,13.7,4.2,3.6,188],[214.3,14.4,4.2,3.6,188],[228.9,13.9,4.2,3.6,168],[234,12.9,4.2,3.6,168],[239,11.6,4.2,3.6,161],[243.6,9.8,4.2,3.6,155],[248.3,7.6,4.2,3.6,155],[253,5.4,4.2,3.6,155],[257.2,2.6,4.2,3.6,142],[261.3,-.6,4.2,3.6,142],[265.4,-3.8,4.2,3.6,142],[268.8,-7.6,4.2,3.6,130],[272.2,-11.6,4.2,3.6,130],[275.1,-15.6,4.2,3.6,121],[277.8,-20.1,4.2,3.6,121],[280,-24.6,4.2,3.6,108],[160,.5,4.2,3.6,49],[163.4,4.5,4.2,3.6,49],[167.1,8.1,4.2,3.6,34],[171.4,11,4.2,3.6,34],[175.7,13.9,4.2,3.6,34],[180,16.8,4.2,3.6,34],[184.2,19.5,4.2,3.6,25],[189.1,21.4,4.2,3.6,21],[193.9,23.2,4.2,3.6,21],[198.7,24.4,4.2,3.6,8],[203.8,25.2,4.2,3.6,8],[209,26,4.2,3.6,8],[214.1,26.7,4.2,3.6,8],[229.4,26.3,4.2,3.6,-12],[234.5,25.2,4.2,3.6,-12],[239.9,24.1,4.2,3.6,-15],[244.8,22.5,4.2,3.6,-19],[249.5,20.5,4.2,3.6,-25],[254.2,18.3,4.2,3.6,-25],[258.9,16.1,4.2,3.6,-25],[263.1,13.5,4.2,3.6,-38],[267.2,10.3,4.2,3.6,-38],[271.3,7.1,4.2,3.6,-38],[275.3,3.6,4.2,3.6,-50],[278.6,-.3,4.2,3.6,-50],[282,-4.3,4.2,3.6,-50],[284.9,-8.3,4.2,3.6,-59],[287.6,-12.8,4.2,3.6,-59],[290.5,-17.7,4.2,3.6,-64],[292.2,-22.6,4.2,3.6,-72],[231,38.5,4.2,3.6,171],[236.2,37.7,4.2,3.6,171],[241.3,36.9,4.2,3.6,171],[246.2,36.2,4.2,3.6,165],[250.9,34.7,4.2,3.6,163],[255.9,33.2,4.2,3.6,163],[260.8,31.6,4.2,3.6,163],[265.8,30.1,4.2,3.6,163],[270.8,28.5,4.2,3.6,163],[275.5,26.1,4.2,3.6,153],[280.1,23.7,4.2,3.6,153],[284.8,21.3,4.2,3.6,153],[289.4,19,4.2,3.6,153],[293.8,16.5,4.2,3.6,144],[298.1,13.5,4.2,3.6,144],[302.3,10.5,4.2,3.6,144],[232.1,50.7,4.2,3.6,-9],[237.2,49.9,4.2,3.6,-9],[242.3,49.1,4.2,3.6,-9],[247.5,48.3,4.2,3.6,-9],[252.6,47,4.2,3.6,-17],[257.6,45.4,4.2,3.6,-17],[262.5,43.9,4.2,3.6,-17],[267.5,42.3,4.2,3.6,-17],[272.5,40.8,4.2,3.6,-17],[277.2,39,4.2,3.6,-27],[281.8,36.6,4.2,3.6,-27],[286.4,34.2,4.2,3.6,-27],[291,31.8,4.2,3.6,-27],[295.7,29.5,4.2,3.6,-27],[300.3,26.9,4.2,3.6,-36],[304.5,23.9,4.2,3.6,-36],[308.8,20.8,4.2,3.6,-36],[221.4,51.3,4.2,3.6,2],[216.2,51.1,4.2,3.6,2],[211,51,4.2,3.6,2],[205.8,50.8,4.2,3.6,2],[200.7,50.1,4.2,3.6,9],[195.6,49.3,4.2,3.6,9],[190.4,48.5,4.2,3.6,9],[185.3,47.7,4.2,3.6,9],[180.3,46.5,4.2,3.6,16],[175.3,45.1,4.2,3.6,16],[170.3,43.7,4.2,3.6,16],[165.3,42.2,4.2,3.6,16],[160.3,40.8,4.2,3.6,16],[220.2,39.1,4.2,3.6,-178],[215,38.9,4.2,3.6,-178],[209.8,38.7,4.2,3.6,-178],[204.6,38.4,4.2,3.6,-171],[199.5,37.6,4.2,3.6,-171],[194.3,36.7,4.2,3.6,-171],[189.2,35.9,4.2,3.6,-171],[184,34.9,4.2,3.6,-164],[179,33.5,4.2,3.6,-164],[174,32,4.2,3.6,-164],[169,30.6,4.2,3.6,-164],[164,29.2,4.2,3.6,-164],[161.1,60.4,4.2,3.6,193],[165.9,61.4,4.2,3.6,190],[171,62.3,4.2,3.6,190],[176.1,63.2,4.2,3.6,190],[181.3,63.9,4.2,3.6,186],[186.5,64.4,4.2,3.6,186],[191.6,65,4.2,3.6,186],[196.7,65.4,4.2,3.6,181],[201.9,65.5,4.2,3.6,181],[207.1,65.6,4.2,3.6,181],[212.3,65.7,4.2,3.6,181],[217.5,65.8,4.2,3.6,181],[222.7,65.6,4.2,3.6,177],[233.7,64.7,4.2,3.6,172],[238.8,64,4.2,3.6,172],[244,63.3,4.2,3.6,172],[249.1,62.6,4.2,3.6,172],[254.2,61.8,4.2,3.6,171],[259.3,61,4.2,3.6,171],[264.5,60.1,4.2,3.6,168],[269.6,59,4.2,3.6,168],[274.6,57.9,4.2,3.6,164],[279.6,56.4,4.2,3.6,164],[284.6,55,4.2,3.6,164],[289.5,53.3,4.2,3.6,160],[294.4,51.5,4.2,3.6,160],[299.3,49.8,4.2,3.6,160],[304.2,48,4.2,3.6,160],[309.1,46.1,4.2,3.6,157],[313.9,44.1,4.2,3.6,157],[318.7,42.1,4.2,3.6,157],[323.5,40,4.2,3.6,157],[158.4,72.3,4.2,3.6,13],[163.4,73.4,4.2,3.6,10],[168.6,74.3,4.2,3.6,10],[173.7,75.1,4.2,3.6,10],[178.8,75.9,4.2,3.6,6],[184,76.4,4.2,3.6,6],[189.2,77,4.2,3.6,6],[194.2,77.5,4.2,3.6,4],[199.2,77.6,4.2,3.6,1],[204.4,77.7,4.2,3.6,1],[209.6,77.9,4.2,3.6,1],[214.8,78,4.2,3.6,1],[220.1,78,4.2,3.6,-3],[235.3,76.7,4.2,3.6,-8],[240.5,76,4.2,3.6,-8],[245.6,75.4,4.2,3.6,-8],[250.9,74.6,4.2,3.6,-8],[256,73.8,4.2,3.6,-9],[261.2,73,4.2,3.6,-9],[266.3,72.2,4.2,3.6,-12],[271.3,71.1,4.2,3.6,-12],[276.6,70,4.2,3.6,-13],[281.5,68.6,4.2,3.6,-16],[286.4,67.1,4.2,3.6,-16],[291.4,65.6,4.2,3.6,-20],[296.3,63.8,4.2,3.6,-20],[301.2,62.1,4.2,3.6,-20],[306.1,60.3,4.2,3.6,-20],[311.1,58.5,4.2,3.6,-22],[315.7,56.6,4.2,3.6,-23],[320.5,54.5,4.2,3.6,-23],[325.3,52.5,4.2,3.6,-23],[168.1,-42.7,4.2,3.6,-289],[168,-48.1,4.2,3.6,-253],[171.1,-52.4,4.2,3.6,-217],[176.1,-54.1,4.2,3.6,-181],[181.2,-52.6,4.2,3.6,-145],[184.4,-48.3,4.2,3.6,-109],[155.1,-1.3,4.2,3.6,-311],[153,-6.2,4.2,3.6,-275],[154.2,-11.4,4.2,3.6,-239],[158.2,-14.9,4.2,3.6,-203],[163.5,-15.3,4.2,3.6,-167],[305,5.7,4.2,3.6,-228],[309.6,3.1,4.2,3.6,-192],[314.9,3.7,4.2,3.6,-156],[318.8,7.2,4.2,3.6,-120],[319.9,12.4,4.2,3.6,-84],[317.7,17.3,4.2,3.6,-48],[154.9,41.5,4.2,3.6,-360],[149.9,39.8,4.2,3.6,-324],[146.8,35.5,4.2,3.6,-288],[146.8,30.2,4.2,3.6,-252],[149.9,25.9,4.2,3.6,-216],[155,24.3,4.2,3.6,-180],[153.4,73.8,4.2,3.6,-347],[148.8,71.1,4.2,3.6,-311],[146.7,66.2,4.2,3.6,-275],[147.9,61,4.2,3.6,-239],[151.9,57.5,4.2,3.6,-203],[157.2,57,4.2,3.6,-167],[327.1,35.8,4.2,3.6,-203],[332.4,35.4,4.2,3.6,-167],[336.9,38.1,4.2,3.6,-131],[339,43,4.2,3.6,-95],[337.8,48.2,4.2,3.6,-59],[333.7,51.7,4.2,3.6,-23],[738.8,-521.7,4.2,3.6,110],[745.6,-519.1,4.2,3.6,290],[735.4,-512.7,4.2,3.6,110],[742.2,-510.1,4.2,3.6,290],[732.1,-503.7,4.2,3.6,110],[738.9,-501.1,4.2,3.6,290],[728.7,-494.7,4.2,3.6,110],[735.5,-492.1,4.2,3.6,290],[725.4,-485.7,4.2,3.6,110],[732.2,-483.1,4.2,3.6,290],[722,-476.7,4.2,3.6,110],[728.8,-474.1,4.2,3.6,290],[718.7,-467.7,4.2,3.6,110],[725.5,-465.1,4.2,3.6,290],[715.3,-458.7,4.2,3.6,110],[722.1,-456.1,4.2,3.6,290]],Nd=[[295.7,143.6,41,2.72],[284.9,144.6,41,2.72],[318.6,159.7,41,1.15],[319.7,171.1,41,1.15],[319.9,197,41,2.71],[312.1,204.5,41,2.71],[301.4,232.1,41,2.72],[292.6,240.8,41,2.72],[342.1,217.2,41,1.15],[349.7,225.7,41,1.15],[366.9,263.9,41,1.15],[368.1,275.5,41,1.15],[330.1,296.1,41,2.72],[318.1,297,41,2.72],[368.1,305.3,41,2.72],[356.8,306.3,41,2.72],[390.1,320.9,41,1.14],[391.4,332.9,41,1.14],[391.6,357,41,2.71],[383.4,365,41,2.71],[674.7,111.6,51,-.42],[705.3,95.8,51,-.42],[735.6,100.6,51,1.15],[702,124.6,51,-.42]],Ud=[[[140.7,68.8],[134.8,94.3],[226.4,87.2],[225.5,82.5],[152.7,78.3],[146,74.7],[142.3,68],[145.1,57],[154,52.2],[179.1,58.8],[223.4,60.4],[222.5,56.2],[203.3,55.4],[151.1,45.5],[142,35.5],[144.7,24.5],[154.9,19.7],[186.7,30.7],[220.3,33.9],[181.6,23.6],[153.2,3.3],[148.9,-3.1],[151.4,-15.3],[164.1,-19.9],[170.9,-16.3],[177.2,-5.6],[191.7,4.1],[219.4,9.8],[219.8,5.5],[205.1,1],[185.5,-10.7],[163.6,-41.7],[166.9,-54.9],[173.7,-58.5],[181.3,-57.7],[187.2,-52.8],[190.8,-38.4],[200.1,-26.9],[227.1,-15.5],[238.1,-29.8],[233.9,-33.7],[210.7,-39.5],[197.2,-57.8],[163.5,-64],[155.7,-52],[139,24.7]],[[229.5,6.2],[229.3,8.9],[235.4,7.7],[252.2,.4],[269.8,-16.1],[279.4,-33.8],[290.3,-36.3],[296.1,-31.7],[297.5,-23.5],[288,-4.2],[278.5,7.3],[262.5,19.7],[229.3,33.4],[268.9,24.1],[290.5,13],[308.8,-1.5],[316.4,-.7],[322.3,4.1],[324.5,11.5],[322.3,18.8],[277.2,44.3],[232.3,55.5],[232.3,59.6],[284.7,50],[327.8,30.8],[338.8,33.5],[343.5,42.5],[341.4,51.1],[335.4,55.9],[278.4,74.5],[235.3,81.6],[235.6,85.9],[290.6,83],[350.7,56.9],[353.1,47],[295.6,-51.8],[262.1,-34],[259.8,-17],[251.5,-6.2],[240.7,3]],[[449.7,-85.5],[462.4,-78.2],[465.4,-67.9],[459.9,-64.6],[474.1,-66.4],[484.2,-62.3],[492.7,-52.7],[493.7,-61.3],[515.9,-71.4],[530.2,-72.4],[542,-58.7],[545.8,-64.4],[581.9,-80],[592.3,-75.3],[600.2,-59.5],[605.5,-62.2],[589.8,-96.5],[550,-82.6],[504,-81.2]],[[534.2,140.5],[512.2,157.8],[519.8,169.7],[536.4,214.4],[546.5,222.7],[556.8,224.1],[562.3,221.5],[571,226.4],[576.3,225.8],[581,220.5],[575.4,205.8],[559,193.6],[553.9,186],[549.8,140.6],[544.3,137.4]]],Kh=[[[292.4,-80],[363.4,48.7],[372.7,44.5],[383.4,48.8],[507.8,-1.2],[607.4,-49.3],[606.8,-57.7],[617.5,-63],[616.6,-72.7],[625.3,-75],[635.7,-113.9],[619.5,-118.2],[615,-106.6],[585.7,-95.4],[592.4,-77.9],[590.4,-72.2],[543,-52.8],[536.2,-55],[526.9,-77.3],[429.3,-39.1],[423.3,-42],[421.4,-51.2],[455.3,-65.3],[450.1,-79.8],[409.6,-65.1],[353,-36.5],[320.7,-88.5],[313.4,-85.3],[307.8,-88.7]],[[157.3,-63.7],[210.7,-64.5],[265.7,-48.7],[297.3,-70.3],[360.7,46.3],[356.5,59.7],[292.3,89.7],[130.7,102.7],[139.8,68],[139,21.3]],[[131.4,103.7],[133.1,125.1],[161.9,125.9],[164.7,151.7],[235.4,148.1],[274.5,235.9],[305.4,221.7],[267.6,138.4],[244.1,148.6],[237.8,146],[235.7,121.9],[239.4,116.4],[306.6,110.8],[348.3,203.2],[422.7,168.9],[371.9,57.5],[291.9,90.3]],[[286.5,288.2],[327.2,406.4],[344.1,400.6],[350.3,403.5],[410.2,379.4],[428.6,412.1],[430.6,433.8],[479.1,418.3],[473.6,389.1],[513.2,369.6],[422.9,169.5],[348.6,203.8],[408.9,336.7],[420.9,351.7],[419.4,358.8],[375.6,374.1],[340.4,299.4],[313.8,310.8],[300.9,283.1]],[[378.4,58.6],[423.8,168.6],[611.2,85.6],[634.1,74.1],[604.2,11.9],[624.5,-53.9],[609.7,-58.5],[603.8,-47],[511.2,-3.7],[500.7,7.8],[399.9,53.1]],[[424.1,169.1],[496.4,328.1],[504.7,330.3],[521.7,367.3],[644.3,312.5],[623.3,266.4],[553.3,298.3],[546.7,297.2],[477.6,145.4]],[[569.9,148.3],[644,310.5],[813.9,236.5],[792.4,189.9],[709.9,227.5],[703.3,226.4],[634.3,74.7],[580.8,99.7],[594.8,133.6]],[[549,-266.2],[602.9,-210.8],[639.8,-249],[619.6,-278],[619.6,-284.2],[665.8,-316.3],[670.7,-309],[651.9,-255.2],[697.1,-241],[745,-380.6],[712,-389.2],[694.7,-336.8],[688.8,-338.6],[670.7,-366.3],[590.9,-307],[587,-297.8]],[[703.5,-398.4],[765.9,-376.9],[771.4,-381.1],[781.4,-377.1],[804.8,-426.3],[833.6,-507.4],[783.3,-531],[777.1,-526.4],[763.6,-531],[757.4,-524.9],[740.5,-531.1],[732.7,-529.1],[705.9,-460.6],[707.4,-453.2],[718.2,-443.3]]];var Hs=[[535.3,501.8],[530.8,492.7],[529.3,491.2],[527.1,490],[525.2,489.4],[489.9,477.5],[485.2,476.9],[475.4,481.2],[474.7,481.2],[462.4,453.8],[462.5,453.2],[479,446],[480.6,447.7],[489.2,445.5],[496.3,444.7],[500.4,444.6],[505.5,445],[508.7,442.9],[511.4,441.9],[514.2,441.3],[517.1,441.3],[519.5,441.9],[521.4,442.6],[523.9,444],[526.6,446.7],[528.3,449.2],[529.8,452.9],[531.5,455.3],[535,458.1],[540.2,463.2],[542.9,467],[548.5,478.5],[553.3,487.7],[554.6,491.2],[554.3,492.6],[553.4,493.6]],Or=[16,26],tu=[[473.2,483.2],[460.6,454],[458.8,452],[457,447],[457.3,445],[459.4,443.2],[461.9,442.6],[463.8,443.3],[476.8,440.3],[495.4,435.9],[512.9,431.8],[517.1,430.2],[526.2,428.1],[528.8,428.5],[530.9,430.9],[537.8,446.6],[545.7,464.5],[556.8,488.5],[557.1,492.1],[555.8,494.3],[539,501.8],[525.6,507.8],[522.4,499.9],[495.9,512.1],[484.6,487.6],[476.9,490.9]],Qx=[[474.6,483],[487,478.4],[526,490.6],[534.4,502.8],[525.6,507.4],[521.6,498.6],[514,493.6],[506,489.6],[496,489.6],[486,484.6],[477,489.6]],Od=[[486.6,485],[496,490.2],[506,490.2],[514,494.2],[520.8,499],[520,502.3],[498,512]],Bd=[[[497.3,435.6],[503,433.8],[509,432.2],[514,431.4],[515,432.6],[512,435],[505,437],[499.5,437.4]],[[479.3,439.4],[485,437.8],[491,436.4],[494.6,436.6],[495.4,439],[492,440.5],[485,441.8],[479.5,441.6]],[[457.9,446],[460,444],[467,442.4],[474,441.4],[474.2,443.4],[468,445.6],[464.5,444.8],[461,446],[460.5,449.5],[458.4,449.6]],[[530.6,439.6],[533,439.2],[534.6,443.6],[532.4,444.2]],[[534.6,447.4],[537,448],[539.6,453],[536.4,453.4]]],ac=[[450.4,434.6],[523.4,418.4],[559.9,409.4],[601.3,396.8]],kd=[[[543.4,435.5],[561.5,477.5],7.6],[[529,402.3],[518.4,379.5],9.4]],zd=[[517.1,410.9],[521,427.2],[527,427.4],[531.6,430],[552.6,423.6],[556.4,418.9],[552.2,402],[542.8,405.4],[521.3,411.5]],Fd=[[[459.5,457.1],[473.1,451.1],[483.4,473.2],[470.4,479.3]],[[528.4,485.1],[542.6,479.1],[547.7,491.8],[534,497.9]]],jh=[[481.4,460.7],[482.7,456.6],[492.7,453.4],[501.3,453.6],[520.9,462.1],[525.6,465],[532.7,472.9],[530.6,478.6],[525.9,481.4],[486.3,468.6]],Qh=[[501.3,454.4],[503.1,449.4],[506.3,448.6],[511,448.4],[516.3,449.6],[520,452.2],[522.4,455],[520.9,462.1],[507,458.6]],ty=[[486.8,461.8,11],[494,462.1,14.6],[502.2,465,14.6],[513.2,469.8,14.2],[521.6,471.8,14.2],[527.9,475.2,9.4]],Gd=[[486.4,502,29,5.2,64,[[0,29]],0],[508.6,509.8,26.4,5,-24,[[0,26.4]],0]],oc=[[506.5,402],[481,410],[472,395.3],[491,385.6]],Vd=[[509,411.6],[482,417],[469.8,396],[490.8,382.6],[513.5,401]],Hd=(i,t,e)=>i.map(n=>[n[0]+t,n[1]+e]),Wd=(i,t)=>i.map((e,n)=>{let s=i[Math.max(0,n-1)],r=i[Math.min(i.length-1,n+1)],a=Math.hypot(r[0]-s[0],r[1]-s[1]);return[e[0]-(r[1]-s[1])/a*t,e[1]+(r[0]-s[0])/a*t]});function Xd({g:i,k:t,X:e,Y:n,path:s,fill:r,spline:a},l=0,o=0){let h=M=>Hd(M,l,o),c=(M,g,d,x)=>{s(i,M),i.strokeStyle=d,i.lineWidth=g*t,i.lineCap=x?"butt":"round",x&&i.setLineDash(x.map(S=>S*t)),i.stroke(),i.setLineDash([]),i.lineCap="round"},m=h(tu),[f,u]=[e(517+l),n(452+o)];r(m,"#dfd5c4"),i.save(),s(i,m,1),i.clip(),i.strokeStyle="rgba(176,156,126,.5)",i.lineWidth=.5*t;for(let M of[15,18.5,22,25.5])i.beginPath(),i.arc(f,u,M*t,0,7),i.stroke();i.restore(),s(i,m,1),i.strokeStyle="#c9bea9",i.lineWidth=.7*t,i.stroke(),r(h(Qx),"#7d8184"),r(h(Od),"#83a860"),r(h([[494.5,497],[501,495.5],[505.4,499.6],[502,504.5],[496,504]]),"#dccfae"),c(h([[488.6,487.4],[493,499],[498.4,509.6]]),1,"#e9e1cf"),c(h([[518,501],[505,499.6]]),1,"#e9e1cf"),r(h(Vd),"#c8bb9f"),r(h(oc),"#a9a498"),Bd.forEach(M=>{r(h(M),"#79a154"),s(i,h(M),1),i.strokeStyle="#efe8da",i.lineWidth=.6*t,i.stroke()}),s(i,h(Hs),1),i.strokeStyle="rgba(60,62,58,.4)",i.lineWidth=2.4*t,i.stroke();let p=a(h(ac),!1);for(let M of[-2.85,2.85])c(Wd(p,M),.3,"#eceae2",[2.4,2.8]);for(let[M,g,d]of kd){let x=h([M,g]),S=[(M[0]+g[0])/2+1.6+l,(M[1]+g[1])/2-.7+o];c(x,d+1,"#d3ccbc"),c(x,d,"#7ba457"),c(a([x[0],S,x[1]],!1),1.5,"#ead9bd")}r(h(zd),"#62676b"),i.fillStyle="#e9e7df";for(let[M,g,d,x,S]of[[520.3,419.1,.217,.976,8.6],[553.6,411,.239,.971,8.6],[532.1,408.9,.906,-.423,9.6],[540.7,428.4,.919,-.395,8.4]]){i.save(),i.translate(e(M+l),n(g+o)),i.rotate(Math.atan2(x,d));for(let y=-S;y<=S;y+=1.25)i.fillRect((y-.32)*t,-1.25*t,.64*t,2.5*t);i.restore()}}function qd({n:i,nk:t,RX:e,RY:n},s=0,r=0){i.beginPath(),tu.forEach((a,l)=>i[l?"lineTo":"moveTo"]((a[0]+s-e)*t,(a[1]+r-n)*t)),i.closePath(),i.fillStyle="#7d5526",i.fill()}function Yd({op:i,o:t},e=0,n=0){for(let s of[tu,zd,Vd])i(Hd(s,e,n),1),t.fill(),t.lineWidth=2,t.stroke()}function $d({tp:i,low:t,rnd:e,along:n},s=0,r=0){let a=t?1.7:1,l=(o,h,c)=>{let m=o.map(d=>d[0]),f=o.map(d=>d[1]),u=Math.min(...m),p=Math.max(...m),M=Math.min(...f),g=Math.max(...f);for(let d=0;d<h/a;d++){let x=u+e()*(p-u),S=M+e()*(g-M);wn(o,x,S)&&i.push([x+s,S+r,c+e()*.3])}};n([ac[0],[517,419.8]],0,4.4*a,(o,h)=>i.push([o+s,h+r,.5+e()*.3])),n([[555,410.6],ac[2],ac[3]],0,3*a,(o,h)=>i.push([o+s,h+r,.3+e()*.12])),Bd.forEach((o,h)=>l(o,h<3?22:6,.6)),l(Od,46,.65);for(let[o,h,c]of kd)for(let m of[-1,1])n([o,h],m*c*.36,4*a,(f,u)=>i.push([f+s+e()-.5,u+r+e()-.5,.75+e()*.35]))}function Zd({S:i,mat:t,low:e,night:n,col:s,tex:r,mkc:a,box:l,spline:o,rnd:h},c=0,m=0){let f=$=>$.map(J=>[J[0]+c-je,J[1]+m-Qe]),u=new $e,p=new $e,M=new Array(8).fill(0),g=8.3,d=($,J,ut,wt,Y,O,K,it,Nt)=>l(u,u,$+c-je,J+m-Qe,ut,wt,Y,O,K,s(it),s(Nt||it)),x=($,J,ut)=>{let wt=f($),Y=u.p.length/3;wt.forEach(O=>{u.p.push(O[0],J,O[1]),u.n.push(0,1,0),u.c.push(...ut),u.u.push(0,0)}),Si.triangulateShape(wt.map(O=>new Qt(...O)),[]).forEach(O=>{let[K,it,Nt]=O.map(Ht=>wt[Ht]),Ot=(it[1]-K[1])*(Nt[0]-K[0])-(it[0]-K[0])*(Nt[1]-K[1])>0;u.i.push(...(Ot?O:[O[0],O[2],O[1]]).map(Ht=>Y+Ht))})},S=($,J,ut,wt,Y,O,K,it,Nt,Ot,Ht,oe)=>{let Me=ut[0]-J[0],be=ut[1]-J[1],xe=Math.hypot(Me,be)||1;$.quad([ut[0],O,ut[1]],[J[0],O,J[1]],[wt[0],K,wt[1]],[Y[0],K,Y[1]],[be/xe,0,-Me/xe],$===p?[Nt,Ot,it,Ot,it,Ht,Nt,Ht]:M,oe||[1,1,1])},y=Hs.length,E=f(Hs),b=s("#eceae4"),_=0;Hs.forEach(($,J)=>{let ut=E[J],wt=E[(J+1)%y],Y=Math.hypot(wt[0]-ut[0],wt[1]-ut[1])/12.8,O=_+Y;J<8?(S(u,ut,wt,ut,wt,0,2.3,0,0,0,0,s("#a5a7a6")),S(u,ut,wt,ut,wt,2.3,g,0,0,0,0,s("#d9d5cb"))):(J<Or[0]||J>=Or[1])&&(S(p,ut,wt,ut,wt,0,3.1,_,O,.5,.68),S(p,ut,wt,ut,wt,3.1,g,_,O,0,.5)),_=O,(J<Or[0]||J>=Or[1])&&S(u,ut,wt,ut,wt,g,g+.5,0,0,0,0,b)}),x(Hs,g,s("#b5aba4"));let v=o(f(Hs.slice(Or[0],Or[1]+1)),!1,e?1:2),L=$=>Wd(v,-$),P=[0];v.forEach(($,J)=>{J&&P.push(P[J-1]+Math.hypot($[0]-v[J-1][0],$[1]-v[J-1][1]))});let Q=P[P.length-1],j=8.9,R=L(1.7),F=L(2.1),V=L(1.2),N=$=>2.6+2*Math.sin(Math.PI*P[$]/Q)**1.5,I=s("#e2a93f"),k=$=>L(1.7*N($)/j)[$],D=$=>L(1.7*N($)/j+.5)[$];for(let $=0;$+1<v.length;$++){let J=P[$]/12.8,ut=P[$+1]/12.8;S(p,v[$],v[$+1],R[$],R[$+1],0,j,J,ut,.5,1),S(u,F[$],F[$+1],F[$],F[$+1],j-.1,j+.45,0,0,0,0,b);let wt=D($),Y=D($+1),O=k($),K=k($+1),it=N($),Nt=N($+1),Ot=[Y[1]-wt[1],0,wt[0]-Y[0]],Ht=Math.hypot(...Ot);u.quad([Y[0],Nt-.3,Y[1]],[wt[0],it-.3,wt[1]],[wt[0],it+.3,wt[1]],[Y[0],Nt+.3,Y[1]],Ot.map(oe=>oe/Ht),M,I),u.quad([Y[0],Nt+.3,Y[1]],[wt[0],it+.3,wt[1]],[O[0],it+.3,O[1]],[K[0],Nt+.3,K[1]],[0,1,0],M,I)}{let $=[...F,...[...v].reverse()].map(J=>[J[0]+je-c,J[1]+Qe-m]);x($,j+.45,b);for(let J=v.length-1;J>0;J--)S(u,v[J],v[J-1],v[J],v[J-1],g,j+.45,0,0,0,0,b)}{let $=new $e,J=.2,ut=.8,wt=[];v.forEach((it,Nt)=>{let Ot=(P[Nt]/Q-J)/(ut-J);Ot>-.06&&Ot<1.06&&wt.push([V[Nt],Ot])});for(let it=0;it+1<wt.length;it++){let[Nt,Ot]=wt[it],[Ht,oe]=wt[it+1];$.quad([Nt[0],j+.55,Nt[1]],[Ht[0],j+.55,Ht[1]],[Ht[0],j+2.55,Ht[1]],[Nt[0],j+2.55,Nt[1]],[0,0,1],[1-Ot,0,1-oe,0,1-oe,1,1-Ot,1],[1,1,1])}let[Y,O]=a(1024,112);O.font='700 104px "Times New Roman", "Noto Serif", Georgia, serif',O.textAlign="center",O.textBaseline="middle",O.fillStyle="#d3203c",O.fillText("VINCOM MEGA MALL",512,60,1012);let K=new Sn({map:r(Y),transparent:!0,side:He,toneMapped:!1,depthWrite:!1});i.add(new le($.build(),K))}{let $=v.length>>1,J=v[$],ut=v[$-1],wt=v[$+1],Y=Math.atan2(wt[1]-ut[1],wt[0]-ut[0]),O=L(.4)[$];l(u,u,O[0],O[1],Y,4.4,1.6,0,2.3,s("#c3c6c7"));let K=L(1.25)[$];l(u,u,K[0],K[1],Y,3.4,.1,0,1.9,s("#33474d"))}for(let $ of Fd)u.ring(f($),g,10,s("#dedad1")),u.cap(f($),10,s("#f2f0e9"));u.ring(f(jh),g,9.7,s("#dcd8cf")),x(jh,9.7,s("#eeece5")),u.ring(f(Qh),g,10.4,s("#dcd8cf")),x(Qh,10.4,s("#f4f2ec"));{let $=17.5*Math.PI/180,J=Math.cos($),ut=Math.sin($);for(let[wt,Y,O]of ty)for(let K of[-1,0,1])d(wt-ut*K*O/3,Y+J*K*O/3,$,6.9,O/3-.45,9.7,9.95,"#55617a",K?"#26344f":"#2c3b58")}for(let $=0,J=0;$<500&&J<(e?16:44);$++){let ut=460+h()*94,wt=444+h()*56;[[2.2,0],[-2.2,0],[0,2.2],[0,-2.2]].every(([Y,O])=>wn(Hs,ut+Y,wt+O)&&![...Fd,jh,Qh].some(K=>wn(K,ut+Y,wt+O)))&&(J++,d(ut,wt,J%3?.3:1.15,1.8+h()*1.2,1.3,g,g+.7+h()*.6,"#bfc2c3",J%2?"#d6d8d8":"#a3a8aa"))}for(let $=0;$<5;$++){let J=.14+$*.18,ut=525.2+(489.9-525.2)*J,wt=489.4+(477.5-489.4)*J;d(ut-.05,wt+.15,.325,3.2,.3,0,1.9,"#6f7679")}{let $=oc.reduce((K,it)=>[K[0]+it[0]/4,K[1]+it[1]/4],[0,0]),J=K=>f(oc.map(it=>{let Nt=Math.hypot(it[0]-$[0],it[1]-$[1]);return[it[0]+(it[0]-$[0])/Nt*K,it[1]+(it[1]-$[1])/Nt*K]})),ut=J(-.5),wt=J(0),Y=J(.5),O=(K,it,Nt,Ot,Ht)=>S(u,K[it],K[(it+1)%4],K[it],K[(it+1)%4],Nt,Ot,0,0,0,0,s(Ht));for(let K=0;K<4;K++){for(let it=0;it<5;it++)O(ut,K,it*1.36,it*1.36+1,"#6f6d67"),O(wt,K,it*1.36+1,it*1.36+1.36,"#cbc7bd");O(Y,K,3.9,7.7,"#5d9c84")}x(oc,6.8,s("#bfbab0")),d(489.5,398,-.47,8.6,6.2,6.8,9.4,"#a7a39a","#b9b5ac");for(let K=-2;K<3;K++)for(let it=-1;it<2;it++)(K||it)&&d(489.3+K*5.1+it*2.9,398.2-K*1.7+it*5.2,-.3,.5,.5,6.8,8,"#a8a095")}let U=e?1:2,[W,Z]=a(512*U,256*U),[ft,X]=a(256,128);Z.scale(U,U),X.scale(.5,.5),X.fillStyle="#05080c",X.fillRect(0,0,512,256);for(let $=0;$<16;$++)for(let[J,ut]of[[0,42],[42,42],[84,44]])Z.fillStyle=["#28626d","#2f6f79","#235863","#37808a"][h()*4|0],Z.fillRect($*32,J,32,ut),Z.fillStyle="rgba(190,225,230,.16)",Z.beginPath(),Z.moveTo($*32,J+ut),Z.lineTo($*32+20,J),Z.lineTo($*32+30,J),Z.lineTo($*32+10,J+ut),Z.fill(),Z.fillStyle="#16434c",Z.fillRect($*32,J,1.6,ut),Z.fillRect($*32,J,32,1.4),X.fillStyle=J>80?["#ffe2ad","#ffd28a","#fff0d0"][h()*3|0]:h()<.6?["#2b6f86","#3f8ba0","#d9a860"][h()*3|0]:"#10323d",X.fillRect($*32+1,J+1,30,ut-2);Z.fillStyle="#878e91",Z.fillRect(0,128,512,128);for(let $=-1;$<5;$++)for(let J=-1;J<17;J++)for(let[ut,wt]of[[0,0],[16,16]]){let Y=J*32+ut,O=128+$*32+wt;if(!(O+32<128))for(let[K,it]of[[1.5,"#d9dcdc"],[30.5,"#b3b8ba"]])Z.fillStyle=it,Z.beginPath(),Z.moveTo(Y+16,Math.max(128,O+1.5)),Z.lineTo(Y+K,Math.max(128,O+16)),Z.lineTo(Y+16,Math.max(128,O+30.5)),Z.fill()}let nt=t(e,{map:r(W,1),roughness:.3,metalness:.2,side:He,emissive:16777215,emissiveMap:r(ft,1),emissiveIntensity:0}),ot=t(e,{vertexColors:!0,roughness:.75,side:He,emissive:16758903,emissiveIntensity:0});n.push([nt,"emissiveIntensity",0,.9],[ot,"emissiveIntensity",0,.02]);for(let[$,J]of[[p,nt],[u,ot]]){let ut=new le($.build(),J);ut.castShadow=ut.receiveShadow=!0,i.add(ut)}}var[Kn,jn]=[600,700],eu=[-940,50],Jd=(i,t,e,n,s)=>{let r=Math.cos(e),a=Math.sin(e);return[[-n/2,s/2],[n/2,s/2],[n/2,-s/2],[-n/2,-s/2]].map(([l,o])=>[i+l*r-o*a,t+l*a+o*r])},ny=(i,t,e)=>{let n=!1;for(let s=0,r=i.length-1;s<i.length;r=s++)i[s][1]>e!=i[r][1]>e&&t<(i[r][0]-i[s][0])*(e-i[s][1])/(i[r][1]-i[s][1])+i[s][0]&&(n=!n);return n},iy=-23*Math.PI/180,qa=(i,t)=>{let e=i.reduce((n,s)=>[n[0]+s[0]/i.length,n[1]+s[1]/i.length],[0,0]);return i.map(n=>{let s=Math.hypot(n[0]-e[0],n[1]-e[1]);return[e[0]+(n[0]-e[0])*(1+t/s),e[1]+(n[1]-e[1])*(1+t/s)]})},Kd=i=>{let[t,e]=i.kd,n=Math.hypot(e[0]-t[0],e[1]-t[1]),s=[(e[0]-t[0])/n*25,(e[1]-t[1])/n*25],r=i.cot;return[[t,[r[0]-s[0],r[1]-s[1]]],[[r[0]+s[0],r[1]+s[1]],e]]},Te={O:[Kn,jn],R:[20,225,1150,870],eco:eu,STYLE:{sb:["#ece6da","#48544c","#4b5a5f","#f4efe4","#3f5347"],gc:["#b9b0a7","#4f4845","#3c4a55","#d9d1c7","#8a5f45"],tr:["#c0ae9f","#5f4a40","#3f4b55","#dfd3c6","#7a5a48"],oc:["#dcd3c6","#5d4c42","#44525c","#f0e9dd","#6b5244"],pl:["#b3967a","#4b433d","#3b4850","#d2bda5","#b5793f"],"san-ho":["","","","#fff","#3f8f9b"],"ngoc-trai":["","","","#fff","#2f6f9f"],"kinh-do":["","","","#fff","#c39a3c"],"sao-bien":["","","","#fff","#d98a4a"],"co-xanh":["","","","#fff","#6b9a4b"],"hai-au":["","","","#fff","#7c6bb0"],"dao-dua":["","","","#fff","#3f9a72"],"cha-la":["","","","#fff","#a8553f"],kt:["","","","#fff","#c2387a"]},FIN:{sb:2,gc:2,tr:2,oc:2,pl:1},SITE:[[14,500],[140,476],[330,440],[452,413],[496,401],[502,365],[528,352],[620,322],[735,268],[822,238],[846,262],[880,352],[918,372],[962,470],[998,620],[1040,742],[1072,872],[1160,964],[1108,1012],[990,1060],[880,1098],[600,1092],[345,1090],[262,1e3],[118,690],[36,540]],cl:[["SB-L1","SB-Z1","SB-Z2","SB-L2"],["GC-L1","GC-Z1","GC-L2"],["GC-Z2","GC-L3","GC-Z3","GC-L4"],["OC-1","OC-2","OC-3","OC-4"],["TR-N1","TR-N2","TR-N3"],["TR-C1","TR-C2","TR-C3"],["TR-S1","TR-S2","TR-S3"],["PL-P1","PL-P2","PL-P3","PL-P5"]],thuyen:[[755,520],[748,545],[768,580],[781,612],[852,560],[842,528],[860,610],[826,778],[888,792],[1002,800],[985,745],[900,884],[955,862],[636,334],[744,296]],nen({g:i,k:t,X:e,Y:n,path:s,fill:r,spline:a,rect:l,E:o,D:h,rnd:c}){let m=(f,u,p)=>{s(i,f),i.strokeStyle=p,i.lineWidth=u*t,i.stroke()};r(o.rw,"#e6dcc2"),s(i,o.rw,1),i.strokeStyle="#cfc4a8",i.lineWidth=2*t,i.stroke(),(o.lang||[]).forEach(f=>r(f,"#8a9168")),o.bl.forEach(([,f,,u])=>{f!=="rieng"&&(r(qa(u,f==="med"?19:6),"#cfc9bb"),f==="med"&&(r(qa(u,15),"#86a866"),r(qa(u,7),"#d9d3c5")),f==="school"&&r(qa(u,-8),"#9dba74"))}),Object.entries(o.ranh).forEach(([f,u])=>{r(u,{ven:"#d9cdb6",kt:"#b9b2a6",lhk:"#b7a795"}[f]||"#8dac69"),s(i,u,1),i.strokeStyle="#d3ccbc",i.lineWidth=2*t,i.stroke()}),o.dnt.forEach(f=>{m(a(f,!1),6.4,"#d3ccbc"),m(a(f,!1),3.4,"#83878a")});for(let[f,u]of Object.entries(o.kn)){let p=f==="kt"||f==="ven"||f==="lhk";p||(u.forEach(M=>r(l(M[0],M[1],M[4]*Math.PI/180,M[2]+9,M[3]+8.4),"#83878a")),u.forEach(M=>r(l(M[0],M[1],M[4]*Math.PI/180,M[2]+2.6,M[3]+2.4),"#cdc7b9"))),u.forEach(M=>r(l(M[0],M[1],M[4]*Math.PI/180,M[2]+.8,M[3]+.6),p?"#c8bfae":"#86a065"))}o.nt.forEach(([f,u,p])=>r(l(f,u,p*Math.PI/180,6.6,6.6),"#86a86a")),o.cv.forEach(f=>{r(f,"#7fa65a"),s(i,f,1),i.strokeStyle="#e6dfcf",i.lineWidth=1.5*t,i.stroke();let u=(M,g,d)=>[f[M][0]+(f[g][0]-f[M][0])*d,f[M][1]+(f[g][1]-f[M][1])*d],p=[(f[0][0]+f[2][0])/2,(f[0][1]+f[2][1])/2];for(let[M,g]of[[u(0,1,.25),u(3,2,.7)],[u(0,1,.75),u(3,2,.3)],[u(0,3,.5),u(1,2,.5)]])i.beginPath(),i.moveTo(e(M[0]),n(M[1])),i.quadraticCurveTo(e(p[0])+4*t,n(p[1])-3*t,e(g[0]),n(g[1])),i.strokeStyle="#ece5d4",i.lineWidth=1.3*t,i.stroke()}),o.ep.forEach(f=>{r(f,"#84ad5c"),s(i,f,1),i.strokeStyle="#ece5d4",i.lineWidth=2.4*t,i.stroke()}),s(i,a(o.epl,!1,8)),i.strokeStyle="#ece5d4",i.lineWidth=2.6*t,i.stroke(),r(o.qt,"#e6dac4"),s(i,o.qt,1),i.strokeStyle="#cdbf9f",i.lineWidth=1.2*t,i.stroke();{let f=(u,p,M,g,d,x=0)=>{i.beginPath(),i.ellipse(u,p,M,g,x,0,7),i.fillStyle=d,i.fill()};i.save(),i.translate(e(o.cot[0]),n(o.cot[1])),i.rotate(iy),i.scale(t,t);for(let u of[-1,1]){for(let p of[-12,12])f(u*24,p,9.4,9.4,"#7fa658"),f(u*24,p,6.8,6.8,"#efe5d2"),f(u*24,p,5.2,5.2,"#86ad5e"),f(u*24,p,2.2,2.2,"#dc8fb0");f(u*13,19,5,2.6,"#7fa658",u*.5),f(u*13,-19,5,2.6,"#7fa658",-u*.5),f(u*32.4,0,1.9,5,"#dc8fb0")}f(0,0,17,17,"#f0e6d4"),i.lineWidth=.8,i.strokeStyle="#d2a9a4";for(let u of[16.2,12.4])i.beginPath(),i.arc(0,0,u,0,7),i.stroke();for(let u=0;u<24;u++)i.save(),i.rotate(u/24*6.283),i.fillStyle=u%2?"#e2c9b4":"#e8a9b8",i.beginPath(),i.ellipse(0,-14.3,1,1.7,0,0,7),i.fill(),i.restore();f(0,0,9.6,9.6,"#d8c8aa"),f(0,0,8.4,8.4,"#7cc4d2"),f(0,0,6,6,"#efe7d6"),f(0,0,4.2,4.2,"#d2b98a"),i.restore()}m(o.hl,15,"#929a6d")},nen2(i){let{g:t,k:e,X:n,Y:s,path:r,E:a,spline:l}=i,o=(m,f,u,p)=>{r(t,m),t.strokeStyle=u,t.lineWidth=f*e,t.lineCap="butt",p&&t.setLineDash(p.map(M=>M*e)),t.stroke(),t.setLineDash([]),t.lineCap="round"},h=l(a.sanho,!1);o(h,5.6,"#7ba457"),o(h,1.3,"#e9e1cf"),Kd(a).forEach(m=>{o(m,12,"#ddd2bd"),o(m,5,"#86ad5e"),o(m,1.2,"#f0e9da"),[-4.3,4.3].forEach(f=>{let[u,p]=m,M=Math.hypot(p[0]-u[0],p[1]-u[1]),g=[-(p[1]-u[1])/M*f,(p[0]-u[0])/M*f];o([[u[0]+g[0],u[1]+g[1]],[p[0]+g[0],p[1]+g[1]]],.5,"#b59a6a",[2.4,1.6])})}),Xd(i);let c=(m,f,u,p,M,g,d)=>{t.save(),t.translate(n(m),s(f)),t.beginPath(),t.arc(0,0,u*e,0,7),t.fillStyle=M,t.fill();for(let x=0;x<p;x++)t.save(),t.rotate(x/p*6.283),t.beginPath(),t.ellipse(0,-u*.55*e,u*.2*e,u*.42*e,0,0,7),t.fillStyle=x%2?g:d,t.fill(),t.restore();t.beginPath(),t.arc(0,0,u*.3*e,0,7),t.fillStyle="#9fd6de",t.fill(),t.restore()};c(...a.ktq,13,10,"#f1e6d6","#e39a5c","#c9d7da"),c(...a.hoa,11,12,"#efe6d2","#b9a27e","#d7c6a4");{let m=a.nk.find(f=>f[0]==="nhan");if(m){t.save(),t.translate(n(m[1]),s(m[2])),t.rotate(m[5]*Math.PI/180);let f=m[3]*e,u=m[4]*e;for(let p=0;p<10;p++)t.fillStyle=p%2?"#8fbb62":"#79a54f",t.fillRect(-f/2+f*p/10,-u/2,f/10+1,u);t.restore()}}},dem({n:i,nk:t,RX:e,RY:n,E:s}){i.shadowBlur=0;let r=(a,l)=>{i.beginPath(),a.forEach((o,h)=>i[h?"lineTo":"moveTo"]((o[0]-e)*t,(o[1]-n)*t)),i.closePath(),i.fillStyle=l,i.fill()};Object.entries(s.ranh).forEach(([a,l])=>r(l,a==="kt"||a==="ven"||a==="lhk"?"#9a5f26":"#1f2410"));for(let[a,l]of Object.entries(s.kn))["kt","ven","lhk"].includes(a)||l.forEach(o=>r(Jd(o[0],o[1],o[4]*Math.PI/180,o[2]+7,o[3]+7),"#74461b"));for(let a of Object.values(s.kn))a.forEach(l=>r(Jd(l[0],l[1],l[4]*Math.PI/180,l[2],l[3]),"#1c1108"));qd({n:i,nk:t,RX:e,RY:n}),s.cv.forEach(a=>r(a,"#3c2c12")),s.ep.forEach(a=>r(a,"#2e2610")),r(s.qt,"#8a5a24"),i.lineWidth=12*t,i.strokeStyle="#8f5c26",i.beginPath(),s.kd.forEach((a,l)=>i[l?"lineTo":"moveTo"]((a[0]-e)*t,(a[1]-n)*t)),i.stroke()},chiem({op:i,o:t,rect:e,E:n}){Object.values(n.ranh).forEach(s=>{i(s,1),t.fill()}),n.nt.forEach(([s,r,a])=>{i(e(s,r,a*Math.PI/180,7,7),1),t.fill()}),n.dnt.forEach(s=>{i(s),t.lineWidth=6,t.stroke()}),i(n.qt,1),t.fill(),i(n.kd),t.lineWidth=12,t.stroke(),Yd({op:i,o:t}),Xa.forEach(s=>{i(e(s[0],s[1],s[4]*Math.PI/180,s[2]+2,s[3]+2),1),t.fill()});{let[s,r]=n.cauDT,a=Math.hypot(r[0]-s[0],r[1]-s[1]);i(e((s[0]+r[0])/2,(s[1]+r[1])/2,Math.atan2(r[1]-s[1],r[0]-s[0]),a+17,17),1),t.fill()}},cay({add:i,scat:t,inP:e,rnd:n,low:s,tp:r,pp:a,free:l,along:o,E:h}){let c=s?.55:1,m=(f,u,p=r,M=.7)=>{let g=f.map(_=>_[0]),d=f.map(_=>_[1]),x=Math.min(...g),S=Math.max(...g),y=Math.min(...d),E=Math.max(...d),b=(S-x)*(E-y)*u*c;for(let _=0;_<b;_++){let v=x+n()*(S-x),L=y+n()*(E-y);e(f,v,L)&&p.push([v,L,M+n()*.55])}};h.cv.forEach(f=>m(f,.035)),h.ep.forEach(f=>{m(f,.012),o([...f,f[0]],-2.4,s?9:5,(u,p)=>r.push([u,p,.85+n()*.4]))}),$d({tp:r,low:s,rnd:n,along:o}),h.bl.forEach(([,f,,u])=>{if(f==="rieng")return;let p=qa(u,f==="med"?11:3);o([...p,p[0]],0,s?10:6,(M,g)=>r.push([M,g,.8+n()*.4]))}),h.xanh.forEach(([f,u])=>t(f,u)),h.lots.forEach(f=>{let u=f.reduce((g,d)=>g+d[0],0)/f.length,p=f.reduce((g,d)=>g+d[1],0)/f.length,M=f.map(g=>{let d=Math.hypot(g[0]-u,g[1]-p),x=Math.max(.2,1-3.4/d);return[u+(g[0]-u)*x,p+(g[1]-p)*x]});o([...M,M[0]],0,s?11:6,(g,d)=>n()<.8&&r.push([g,d,.8+n()*.45]))}),(h.lang||[]).forEach(f=>t(f,.03)),t(h.rw,.004);{let f=[...h.rw,h.rw[0]];o(f,3,s?9:5.5,(u,p)=>l(u,p)&&a.push([u,p,1+n()*.5])),o(f,-3,s?9:5.5,(u,p)=>l(u,p)&&a.push([u,p,1+n()*.5]))}o(h.sanho,0,s?11:6,(f,u)=>a.push([f+n()*2-1,u,1+n()*.35])),Kd(h).forEach(f=>{o(f,0,s?12:7,(u,p)=>a.push([u,p,1.05+n()*.25]));for(let u of[-5.4,5.4])o(f,u,s?12:7,(p,M)=>r.push([p,M,.62+n()*.2]))}),h.dnt.forEach(f=>[-2.6,2.6].forEach(u=>o(f,u,s?9:5,(p,M)=>a.push([p,M,.7+n()*.3]))))},async rieng({S:i,mat:t,low:e,night:n,Geo:s,col:r,box:a,rect:l,tex:o,mkc:h,rnd:c,E:m,along:f,inst:u,instA:p,spline:M,vm:g,o3:d,cT:x,tree:S}){let y=(R,F,V,N,I=0)=>(R.position.set(F-Kn,V,N-jn),R.rotation.y=I,R.castShadow=!0,R.receiveShadow=!0,i.add(R),R),E=new s,b=R=>R.map(F=>[F[0]-Kn,F[1]-jn]),_=(R,F,V,N,I,k,D,U,W)=>a(E,E,R-Kn,F-jn,V,N,I,k,D,r(U),r(W||U));Se()&&await Zt();for(let[R,F]of[["ven",m.kn.ven],["lhk",m.kn.lhk],["kinh-do",Gd]]){let V=Zh(e),[N,I]=await Jh(R,F,e),k=t(e,{map:V.map,roughnessMap:V.rough,roughness:1,metalness:.05,vertexColors:!0,emissive:16777215,emissiveMap:V.lit,emissiveIntensity:0});n.push([k,"emissiveIntensity",0,.95]);for(let[D,U]of[[N,k],[I,t(e,{vertexColors:!0,roughness:.85})]]){let W=new le(D,U);W.castShadow=W.receiveShadow=!0,i.add(W)}}Se()&&await Zt();{let R=[];for(let[I,k]of Object.entries(m.kn)){let D=e?13:I==="kt"||I==="ven"?6.4:4.9;k.forEach(U=>{let W=U[4]*Math.PI/180,Z=Math.cos(W),ft=Math.sin(W);[[U[5],1],[U[6],-1]].forEach(([X,nt])=>{if(!X)return;let ot=nt*(U[3]/2+.55);for(let $=-U[2]/2+1.2+c()*2;$<U[2]/2-.6;$+=D*(.8+c()*.4))R.push([U[0]+$*Z-ot*ft,U[1]+$*ft+ot*Z,.55+c()*.35,I==="kt"&&c()<.7])})})}m.qt.forEach((I,k)=>{let D=m.qt[(k+1)%4],U=m.cot,W=Math.hypot(D[0]-I[0],D[1]-I[1]);for(let Z of[.93,.84])for(let ft=2;ft<W;ft+=e?9:5){let X=I[0]+(D[0]-I[0])*ft/W,nt=I[1]+(D[1]-I[1])*ft/W;Math.abs(ft-W/2)>5&&R.push([U[0]+(X-U[0])*Z,U[1]+(nt-U[1])*Z,.7+c()*.3,k%2===0&&Z<.9])}});let F=new Ci(1.15,0),V=F.attributes.position,N=[];for(let I=0;I<V.count;I++){let k=(V.getY(I)+1.15)/2.3,D=.13+k*.24,U=.24+k*.27,W=.1+k*.1;N.push(D,U,W)}F.setAttribute("color",new we(N,3)),await p(F,g,R,(I,k,D)=>{d.position.set(I[0]-Kn,I[2]*1.9,I[1]-jn),d.rotation.set(0,c()*6.28,0),d.scale.set(I[2],I[2]*1.25,I[2]),I[3]?D.setColorAt(k,x.setRGB(3.2+c()*.7,1.35+c()*.35,3.9+c()*.9)):D.setColorAt(k,x.setHSL(.19+c()*.11,.2+c()*.25,.66+c()*.3))})}if(Se()&&await Zt(),!e){let R=[];for(let[F,V]of Object.entries(m.kn))F!=="lhk"&&F!=="ven"&&V.forEach(N=>{let I=N[4]*Math.PI/180,k=Math.cos(I),D=Math.sin(I);[[N[5],1],[N[6],-1]].forEach(([U,W])=>{if(!U)return;let Z=W*(N[3]/2+1.75);for(let ft=-N[2]/2+2;ft<N[2]/2-2;ft+=2.1)c()<.13&&R.push([N[0]+ft*k-Z*D,N[1]+ft*D+Z*k,I])})});await p(ii([new _n(1.55,.42,.72).translate(0,.36,0),new _n(.85,.32,.64).translate(-.08,.72,0)]),t(e,{roughness:.4}),R,(F,V,N)=>{d.position.set(F[0]-Kn,0,F[1]-jn),d.rotation.set(0,-F[2],0),d.scale.setScalar(1),N.setColorAt(V,x.set(["#f4f4f2","#2b2f33","#a8adb0","#b23a32","#2f5f93","#e8e6df"][c()*6|0]))})}Se()&&await Zt();let v=t(e,{color:11571046,roughness:.95,flatShading:!0}),L=t(e,{color:14724450,roughness:.7,emissive:16747050,emissiveIntensity:0});n.push([L,"emissiveIntensity",0,.5]),Se()&&await Zt();{let[R,F]=m.nui,V=(U,W,Z,ft)=>{let X=new le(new Ci(Z,e?0:1),v);y(X,U,ft,W,c()*6),X.scale.set(1,.75+c()*.6,.8+c()*.4)};for(let U=0;U<(e?26:54);U++){let W=c()*6.283,Z=Math.sqrt(c());V(R+Math.cos(W)*Z*11.5,F+Math.sin(W)*Z*11,1.9+(1-Z)*3+c()*1.5,(1-Z)*3.6)}m.suon.forEach(([U,W])=>{let Z=e?4:7;for(let ft=0;ft<Z;ft++){let X=ft/(Z-1);V(U[0]+(W[0]-U[0])*X,U[1]+(W[1]-U[1])*X,2.1-X*1.1+c()*.5,.5-X*.3)}});let N=(U,W,Z,ft,X,nt)=>{for(let $=0;$<ft;$++){let J=$/ft*6.283+.5;y(new le(new Ke(.48,.62,X,7),L),U+Math.cos(J)*Z,nt+X/2,W+Math.sin(J)*Z)}let ot=new le(new Tr(Z,.55,4,ft).rotateX(Math.PI/2),L);y(ot,U,nt+X,W,-.5)};N(R+2.2,F+1.5,2.9,5,8.2,5.2),N(R-4.6,F+3,2.2,4,5.2,4.4),y(new le(new Ke(3.4,3.8,1,12),L),R+2.2,5.1,F+1.5);for(let[U,W]of[[-3,-6],[5,-5.4]])y(new le(new Ke(.5,.65,4.6,7),L),R+U,5.4,F+W),y(new le(new Ke(1.5,1.1,.6,9),L),R+U,7.9,F+W);let[I,k]=h(64,128);k.fillStyle="#bfe9f2",k.fillRect(0,0,64,128);for(let U=0;U<60;U++)k.fillStyle=`rgba(255,255,255,${.25+c()*.5})`,k.fillRect(c()*64,c()*60,1+c()*2,30+c()*90);let D=new le(new In(6.4,6),t(e,{map:o(I),roughness:.3,side:He,emissive:6738175,emissiveIntensity:0}));n.push([D.material,"emissiveIntensity",0,.35]),D.position.set(m.thac[0]-Kn,2.9,m.thac[1]-jn),D.rotation.set(-.25,Math.PI+m.thac[2],0,"YXZ"),i.add(D)}Se()&&await Zt();{let R=t(e,{color:11102524,roughness:.95}),F=t(e,{color:12883290,roughness:.95}),V=t(e,{color:15324072,emissive:16756810,emissiveIntensity:0});n.push([V,"emissiveIntensity",0,1]),m.la.forEach(([N,I,k,D],U)=>{if(y(new le(new Ke(k*.8,k*.8,k*.42,14),V),N,k*.21,I),D){let W=y(new le(new Ii(k*1.15,18,8,0,6.3,0,1.571),F),N,k*.34,I);W.scale.y=.78}else y(new le(new xn(k*1.15,k*.95,14),U%3===1?F:R),N,k*.42+k*.47,I)})}Se()&&await Zt();let P=["#e2493c","#f08a2c","#f5cf3a","#4fae63","#2f95d3","#6a5bc0"],Q=(R,F,V,N,I,k,D,U)=>{let W=F[0]-R[0],Z=F[1]-R[1],ft=Math.hypot(W,Z),X=Math.atan2(Z,W),nt=8;for(let $=0;$<nt;$++){let J=($+.5)/nt,ut=V*Math.sin(Math.PI*J)+.9;_(R[0]+W*J,R[1]+Z*J,X,ft/nt+.25,N,ut-.5,ut,I,"#efe9dc")}let ot=[];for(let $=0;$<k;$++){let J=($+.5)/k,ut=V*Math.sin(Math.PI*J)+.7,wt=D*(.62+.38*Math.abs(Math.sin(J*Math.PI*2.5))),Y=new Tr(wt,.16,e?4:6,e?10:18,Math.PI).rotateY(Math.PI/2-X).translate(R[0]+W*J-Kn,ut,R[1]+Z*J-jn),O=r(U[$%U.length]),K=[];for(let it=0;it<Y.attributes.position.count;it++)K.push(...O);Y.setAttribute("color",new we(K,3)),ot.push(Y)}if(ot.length){let $=t(e,{vertexColors:!0,roughness:.45,emissive:16777215,emissiveIntensity:0});$.emissive.set(16754250),n.push([$,"emissiveIntensity",0,.28]);let J=new le(ii(ot),$);J.castShadow=!0,i.add(J)}};m.cau.forEach(([R,F],V)=>Q(R,F,2.2,3.2,"#d8cfbd",V?9:20,V?2.3:3.6,V===1?["#f4efe2","#e7d7b4"]:V?["#f4f6f6","#9fd6de"]:P)),Dd({S:i,low:e,night:n,mat:t,box:a},m.cauDT),Q(...m.cauS,4,3.4,"#d6c7ae",16,3,P),m.cauV.forEach(([R,F])=>Q(R,F,1.5,2,"#e8dcc4",0,0,P)),Se()&&await Zt();{let[R,F,V]=m.cong,N=Math.cos(V),I=Math.sin(V);for(let k of[-3.4,3.4])_(R+N*k,F+I*k,V,1.5,1.5,0,6,"#c9a26a","#a67f4c"),_(R+N*k,F+I*k,V,2.2,2.2,0,1.2,"#a67f4c");_(R,F,V,9,1,5.6,6.6,"#8a5f38","#a9763f")}Se()&&await Zt();{let R=t(e,{color:10119999,roughness:.9});m.truot.forEach(([F,V,N,I,k],D)=>{let U=[N-F,I-V],W=[-U[1]*.2,U[0]*.2],Z=[0,.1,.25,.4,.55,.7,.85,1].map(X=>{let nt=Math.sin(X*6.283*(D%2?1:.5))*(D%3?1:-1);return new tt(F+U[0]*X+W[0]*nt-Kn,k*(1-X)**1.2+.6,V+U[1]*X+W[1]*nt-jn)}),ft=new le(new Ns(new ps(Z),e?12:26,.62,5),t(e,{color:["#2f74c9","#e23b34","#f2c32f","#2aa57a","#e8772e","#2f9ccf"][D%6],roughness:.35}));ft.castShadow=!0,i.add(ft),D%2===0&&(y(new le(new _n(2.4,k,2.4),R),F,k/2,V,.4),y(new le(new xn(2.4,2,4),t(e,{color:11102524})),F,k+1.4,V,.4+Math.PI/4))})}Se()&&await Zt();{let R=[];m.o.forEach(([F,V,N])=>{for(let I=0;I<(e?7:16);I++)R.push([F+(c()-.5)*N*2,V+(c()-.5)*N*1.4])}),u(new xn(1.15,.6,8).translate(0,1.5,0),t(e,{roughness:.8}),R,(F,V,N)=>{d.position.set(F[0]-Kn,0,F[1]-jn),d.rotation.set(0,c()*6,0),d.scale.setScalar(.9+c()*.4),N.setColorAt(V,x.set(["#e8453c","#ffc42e","#2fa8d8","#ffffff","#f2792b","#3fae6a"][V%6]))})}Se()&&await Zt();{let R=t(e,{color:13120812,roughness:.7,emissive:16726560,emissiveIntensity:0}),F=[],V=new xn(2,1.3,8);n.push([R,"emissiveIntensity",0,.75]);let N=m.kn.lhk;for(let I=0;I+1<N.length;I+=2){let k=N[I],D=N[I+1],U=(k[4]+D[4])/2*Math.PI/180,W=Math.cos(U),Z=Math.sin(U),ft=(k[0]+D[0])/2,X=(k[1]+D[1])/2,nt=Math.hypot(k[0]-D[0],k[1]-D[1])/2-2.6;for(let ot of[-.3,.05,.36]){let $=ft+ot*k[2]*W,J=X+ot*k[2]*Z;y(new le(V,R),$,3.1,J),y(new le(new Ke(1.3,1.4,2.5,8),L),$,1.25,J)}for(let ot=-k[2]/2+3;ot<k[2]/2-2;ot+=4)for(let $=-nt;$<=nt;$+=1.3)F.push([ft+ot*W-$*Z,X+ot*Z+$*W,4.3+Math.abs($)/nt*.7])}u(new Ii(.34,6,5),R,F,(I,k,D)=>{d.position.set(I[0]-Kn,I[2],I[1]-jn),d.rotation.set(0,0,0),d.scale.set(1,1.2,1),D.setColorAt(k,x.set("#ffffff"))})}Se()&&await Zt();{let[R,F]=m.cot,V=t(e,{color:15326400,roughness:.5,emissive:16757575,emissiveIntensity:0}),N=t(e,{color:14066492,roughness:.35,metalness:.5,emissive:16757575,emissiveIntensity:0});n.push([V,"emissiveIntensity",0,.55],[N,"emissiveIntensity",0,1]),y(new le(new Ke(3.6,4.4,1.6,8),V),R,.8,F),y(new le(new Ke(.85,1.5,13.4,8),V),R,8.2,F);for(let I of[4,8,12])y(new le(new Ke(1.75,1.75,.35,8),N),R,I,F);y(new le(new Ke(1.9,.8,1.5,8),N),R,15.4,F),y(new le(new xn(.5,2.6,6),N),R,17.4,F)}Se()&&await Zt();{let[R,F]=m.ktq,V=t(e,{color:9425884,roughness:.15,metalness:.3,emissive:5883864,emissiveIntensity:0}),N=t(e,{color:14707260,roughness:.6,side:He,emissive:16742970,emissiveIntensity:0});n.push([V,"emissiveIntensity",0,.7],[N,"emissiveIntensity",0,.5]),y(new le(new Ke(3.4,3.4,2,12),V),R,1,F),y(new le(new xn(4.4,1.6,12,1,!0),N),R,2.9,F);let[I,k]=m.dong,D=t(e,{color:11818298,roughness:.8,emissive:16751178,emissiveIntensity:0}),U=t(e,{color:15918799,roughness:.7,emissive:16760938,emissiveIntensity:0});n.push([D,"emissiveIntensity",0,.28],[U,"emissiveIntensity",0,.6]),y(new le(new _n(3.6,17,3.6),D),I,8.5,k,.4),y(new le(new _n(4.2,4,4.2),U),I,19,k,.4),y(new le(new _n(4.8,.6,4.8),U),I,21.2,k,.4),y(new le(new xn(3,6,4),t(e,{color:4161394,roughness:.7})),I,24.5,k,.4+Math.PI/4)}Se()&&await Zt(),Zd({S:i,mat:t,low:e,night:n,col:r,tex:o,mkc:h,box:a,spline:M,rnd:c}),Se()&&await Zt();{let[R,F]=m.kd,V=Math.atan2(F[1]-R[1],F[0]-R[0]);for(let N of[R,F])for(let I of[-6.4,6.4])_(N[0]-Math.sin(V)*I,N[1]+Math.cos(V)*I,V,1.6,1.6,0,6.4,"#eadfc8","#c9a24a")}Se()&&await Zt();{let R=[];(m.lang||[]).forEach(V=>{let N=V.map(ft=>ft[0]),I=V.map(ft=>ft[1]),k=Math.min(...N),D=Math.max(...N),U=Math.min(...I),W=Math.max(...I),Z=(D-k)*(W-U)/(e?90:42);for(let ft=0;ft<Z;ft++){let X=k+c()*(D-k),nt=U+c()*(W-U),ot=V,$=!1;for(let J=0,ut=ot.length-1;J<ot.length;ut=J++)ot[J][1]>nt!=ot[ut][1]>nt&&X<(ot[ut][0]-ot[J][0])*(nt-ot[J][1])/(ot[ut][1]-ot[J][1])+ot[J][0]&&($=!$);$&&R.push([X,nt,c()<.6?.25:1.8])}});let F=new gn(new _n(1,1,1).translate(0,.5,0),new ln,R.length);R.forEach((V,N)=>{d.position.set(V[0]-Kn,0,V[1]-jn),d.rotation.set(0,V[2]+c()*.3,0),d.scale.set(2.6+c()*2.2,2+c()*2.6,2+c()*1.4),d.updateMatrix(),F.setMatrixAt(N,d.matrix),F.setColorAt(N,x.set(["#c6bda9","#b5ab98","#a5695a","#cfc6b6","#98a0a4","#b08a74","#8b5d50"][c()*7|0]))}),F.castShadow=F.receiveShadow=!0,i.add(F)}let j=new le(E.build(),t(e,{vertexColors:!0,roughness:.8}));j.castShadow=j.receiveShadow=!0,i.add(j)},xq:{tam:[600,660],vanh:[640,470],mep:()=>!1,out:i=>{let t=[[-1448,804],[-696,711],[18,520]],e=[[832,269],[900,218],[975,145],[1093,39],[1196,-54]];return[[14,[[-3266,-3622],[-1295,-2382],[-752,-2152],[358,-1302],[700,-777],[924,-601],[957,-559],[1017,-428],[1207,-31],[1287,122],[1634,498],[2145,828],[3160,1274],[4634,1978]]],[16,i(t,2600)],[16,e],[11,[[534.5,414],[505,350],[452,222],[330,-72],[300,-160]]],[8,[[1156,960],[1320,1010],[1900,1180],[3600,1500]]]]},river:[[-4700,-4300],[-3568,-3041],[-2939,-1873],[-2222,-1335],[-1640,-796],[-2313,372],[-2582,998],[-2300,2200],[-2041,3779],[-1900,5200]],canal:[[-1916,-292],[-1420,-295],[-1302,-276],[-1176,-212],[-1053,-155],[-917,-136],[-848,-130],[-715,-151],[-574,-178],[-444,-202],[-320,-242],[-255,-270],[-181,-262],[-159,-194],[-130,-148],[7,-167],[80,-152],[216,-149],[285,-146],[354,-132],[425,-116],[493,-105],[558,-107],[615,-141],[680,-167],[747,-142],[805,-97],[855,-48],[905,-3],[960,47],[1007,98],[1044,157],[1138,258],[1239,354],[1322,470],[1353,606],[1389,735],[1456,851],[1529,962],[1684,1228],[2100,1900],[3e3,3400]],lanes:[[[-775,443],[-696,711],[-563,1053],[-300,1900],[-200,3600]],[[-1260,-418],[-1100,300],[-900,760]],[[1040,742],[1300,700],[1574,508]],[[345,1090],[420,1500],[380,2300],[700,3600]],[[880,1098],[1050,1400],[1600,1900]]],lang:[[-110,640,120],[-60,860,125],[40,1010,120],[-250,760,130],[180,1180,120],[420,1230,120],[700,1230,125],[960,1190,120],[1180,1110,105],[1130,760,110],[1160,560,110],[1080,420,95],[1030,300,90],[1300,880,120],[-130,380,110],[-260,520,110],[1290,640,100],[1180,180,100]],thua:(i,t)=>i>-300&&i<1100&&t>-500&&t<480,ecoCum:[[-250,-170,6],[-120,-250,5],[40,-190,6],[170,-80,6],[250,60,5],[120,110,5],[-40,20,5],[-190,60,5],[60,230,5],[200,240,4],[-120,210,4]],den:[-260,900,90,380],quang:[[eu[0]-200,eu[1],1150,160],[-1900,-2200,3e3,460]],cum:Nd,tranh:(i,t)=>Kh.some(e=>ny(e,i,t)),ve({g:i,k:t,X:e,Y:n,P:s,det:r}){let a=(l,o)=>{s(l,1),i.fillStyle=o,i.fill()};Kh.forEach(l=>a(l,"#8f9484")),Ud.forEach(l=>a(l,"#4f97a5")),r&&Xa.forEach(([l,o,h,c,m])=>{i.save(),i.translate(e(l),n(o)),i.rotate(m*Math.PI/180),i.fillStyle="#c9c2b2",i.fillRect(-(h/2+1.2)*t,-(c/2+1.2)*t,(h+2.4)*t,(c+2.4)*t),i.restore()})},veDem({g:i,k:t,X:e,Y:n,rnd:s,pick:r}){Xa.forEach(([a,l,o,h,c])=>{let m=c*Math.PI/180,f=Math.cos(m),u=Math.sin(m);for(let p=-o/2;p<o/2;p+=5)for(let M of[-6,6])s()<.45||(i.globalAlpha=.4+s()*.5,i.fillStyle=r(["#ffca7a","#ffb65c","#ffe2b0"]),i.fillRect(e(a+p*f-M*u),n(l+p*u+M*f),Math.max(1,1.5*t),Math.max(1,1.5*t)))}),i.globalAlpha=1},them({S:i,night:t,low:e,rnd:n,o3:s,cT:r}){let a=Xa,l=new _n(1,1,1).translate(0,.5,0),o=l.attributes.normal,h=[];for(let f=0;f<o.count;f++){let u=o.getY(f)>.5?[.42,.44,.47]:[.95,.92,.86];h.push(...u)}l.setAttribute("color",new we(h,3));let c=new ln({vertexColors:!0,emissive:16754784,emissiveIntensity:0});t.push([c,"emissiveIntensity",0,.03]);let m=new gn(l,c,a.length);a.forEach(([f,u,p,M,g],d)=>{s.position.set(f-Kn,-.6,u-jn),s.rotation.set(0,-g*Math.PI/180,0),s.scale.set(p,5.6+n()*.8,M),s.updateMatrix(),m.setMatrixAt(d,s.matrix),m.setColorAt(d,r.set(["#ffffff","#fbf3e6","#f4eadc","#eef0f0"][n()*4|0]))}),m.castShadow=!e,i.add(m)}},TYPES:{a:"m\u1ECDi lo\u1EA1i",0:"Studio",1:"1PN v\xE0 1PN+1",2:"2PN v\xE0 2PN+1",3:"3PN tr\u1EDF l\xEAn",lk:"li\u1EC1n k\u1EC1",sh:"shophouse",bt:"bi\u1EC7t th\u1EF1"},HANG:[["a","M\u1ECDi lo\u1EA1i"],["0","Studio"],["1","1PN, 1PN+1"],["2","2PN, 2PN+1"],["3","3PN tr\u1EDF l\xEAn"]],HANGTT:[["lk","Li\u1EC1n k\u1EC1"],["sh","Shophouse"],["bt","Bi\u1EC7t th\u1EF1"]],gia:"gi\xE1 rao",dv:"n\u01A1i",khu2:!0,chung:()=>"c\u1EA3 d\u1EF1 \xE1n",ten:(i,t)=>i.replace("LUMI\xC8RE ","").replace(/^The /,"").replace("Masteri ","").replace(" Square",t?"":" Square"),bong:[640,500],gh:[590,460],toaEco:"TR-N3",nha:(i,t)=>i?[1500,[560,640],[.16,.62,.76]]:[t>1.6?930:990,[610,650],[-.16,.47,.86]],tam:{am:[[590,640],[620,650]],nk:[[600,640],[600,640]]},goc:{song:[[905,800,112],[806,566,6]],ngoc:[[1040,965,105],[890,790,2]],empire:[[552,905,92],[430,690,6]],kinhdo:[[662,842,30],[556,600,6]],venice:[[520,560,88],[660,345,4]]},land:["royal-wave","vincom","ho-ngoc-trai","the-venice","cau-dong-tay"],nkz:{ep:"tr"},marks:i=>[["Ecopark, c\xE1ch 4\u20135,5 km",i[0],i[1],74,2],["Royal Wave Park",821,600,22,1],["H\u1ED3 Ng\u1ECDc Trai",800,850,3,1],["Empire Park",441,690,3,1],["Silk Park",166,655,3],["The Venice",690,320,9,1],["Vincom Mega Mall",508,467,13,1],["T\xF2a v\u0103n ph\xF2ng, \u0111ang x\xE2y",489,398,11],["Vinschool",200,545,9],["Vinmec",1107,961,14],["C\u1EA7u \u0110\xF4ng T\xE2y",616,394,17,1],["\u0110\u1EA1i l\u1ED9 Kinh \u0110\xF4 \xC1nh S\xE1ng",560,612,3,1],["V\xE0nh \u0111ai 3.5",268,470,3,2],["Cao t\u1ED1c H\xE0 N\u1ED9i \u2013 H\u1EA3i Ph\xF2ng",150,676,3,2],["\u0110\u1EA1i l\u1ED9 San H\xF4",617,610],["\u0110\u01B0\u1EDDng \u0110\u1EA1i D\u01B0\u01A1ng",560,846],["\u0110\u01B0\u1EDDng Bi\u1EC3n Xanh",333,602],["Ocean Park 3",470,170,8,1]],matnha:(i,t)=>Zh(t),async khoinha(i,t,e){let n=t.env,s=i.z,[r,a]=await Jh(s,[...n.kn[s]||[],...s==="san-ho"?n.kn["pho-bien"]||[]:[]],e,s==="ngoc-trai"?n.nt:null),[l,o]=Ld(n.ranh[s]);return[r,a,7.5,[],l,o]}};var[Ki,ji]=Te.O,sy=1.45,an=Te.xq,Qn=Te.eco,ws=11,ve=()=>(ws=ws*16807%2147483647)/2147483647,bs=(i,t)=>{let e=document.createElement("canvas");return e.width=i,e.height=t,[e,e.getContext("2d")]},Ws=i=>{let t=new Ri(i);return t.colorSpace=cn,t.anisotropy=8,t},Oi=i=>i[ve()*i.length|0],ry=i=>{let t=16807n,e=BigInt(i),n=1n,s=2147483647n;for(;e;e>>=1n)e&1n&&(n=n*t%s),t=t*t%s;ws=Number(BigInt(ws)*n%s)},ay=[.3,1.2].map(i=>[Math.cos(i),Math.sin(i)]);async function jd(i,t,e,n,s,r,a,l){let c=an.tam,m=(At,kt)=>{let G=At.length,It=At[0],Ut=At[Math.min(3,G-1)],$t=At[G-1],St=At[Math.max(0,G-4)],Tt=(Bt,te)=>{let C=Bt[0]-te[0],T=Bt[1]-te[1],et=Math.hypot(C,T);return[Bt[0]+C/et*kt,Bt[1]+T/et*kt]};return[Tt(It,Ut),...At,Tt($t,St)]},f=m(s,5200),u=an.mep,p=an.out?an.out(m):r.filter(At=>At[0]>=6&&(u(At[1][0])||u(At[1][At[1].length-1]))).map(([At,kt])=>[At,m(kt,2600)]),{river:M,canal:g,lanes:d,thua:x=(At,kt)=>At>c[0]+200&&kt>c[1]}=an,S=[],y=(At,kt,G)=>{a(l,At,kt)||Math.hypot(At-Qn[0],(kt-Qn[1])*1.3)<430||S.push([At,kt,G,ve()*3])};an.lang.forEach(At=>y(...At));for(let At=0;At<260;At++){let kt=ve()*6.283,G=900+ve()*3500,It=c[0]+Math.cos(kt)*G,Ut=c[1]+Math.sin(kt)*G;x(It,Ut)&&ve()<.45||y(It,Ut,90+ve()*190*(It<c[0]?1.35:1))}let E=["#97917f","#8a6354","#7f8280","#a39d8d","#737d82","#956f60","#aaa493"],b=async(At,kt,G)=>{let It=At/(kt*2),Ut=c[0]-kt,$t=c[1]-kt,[St,Tt]=bs(At,At),Bt=Et=>(Et-Ut)*It,te=Et=>(Et-$t)*It,C=(Et,Pt)=>{Tt.beginPath(),Et.forEach((pt,yt)=>Tt[yt?"lineTo":"moveTo"](Bt(pt[0]),te(pt[1]))),Pt&&Tt.closePath()},T=(Et,Pt,pt)=>Et+pt>Ut&&Et-pt<Ut+2*kt&&Pt+pt>$t&&Pt-pt<$t+2*kt;Tt.fillStyle="#73834f",Tt.fillRect(0,0,At,At),Tt.lineCap=Tt.lineJoin="round",ws=23;let et=G?62:190,Rt=["#7f8d56","#8d9560","#6c7f49","#9a9a69","#5f7443","#87935a","#a19c72"];for(let Et=$t-et;Et<$t+2*kt+et;Et+=et){Se()&&await Zt();for(let Pt=Ut-et;Pt<Ut+2*kt+et;Pt+=et*1.25){let pt=Pt+ve()*et*.4,yt=Et+ve()*et*.4,Vt=Math.sin(pt*.0017+yt*.0011)*1.2+(ve()-.5)*.25,Wt=Math.cos(Vt),H=Math.sin(Vt);Tt.setTransform(Wt,H,-H,Wt,Bt(pt),te(yt));let vt=et*(1+ve()*.5)*It,Dt=et*(.8+ve()*.4)*It,Xt=2+(ve()*4|0),ee=Oi(Rt);for(let Kt=0;Kt<Xt;Kt++)Tt.globalAlpha=.55+ve()*.35,Tt.fillStyle=ve()<.55?ee:Oi(Rt),Tt.fillRect(-vt/2,-Dt/2+Dt*Kt/Xt,vt,Dt/Xt-(G?.8:.4))}}Tt.setTransform(1,0,0,1,0,0),Tt.globalAlpha=1,[[M,270,"#8f8b72"],[M,225,"#8a7f66"],[g,34,"#71805a"],[g,22,"#5f7a74"]].forEach(([Et,Pt,pt])=>{C(Et),Tt.strokeStyle=pt,Tt.lineWidth=Pt*It,Tt.stroke()});{let[Et,Pt]=Qn;Tt.save(),Tt.translate(Bt(Et),te(Pt)),Tt.scale(1,.8);let pt=Tt.createRadialGradient(0,0,60*It,0,0,420*It);pt.addColorStop(0,"#5a7646"),pt.addColorStop(.75,"rgba(96,122,74,.85)"),pt.addColorStop(1,"rgba(96,122,74,0)"),Tt.fillStyle=pt,Tt.beginPath(),Tt.arc(0,0,420*It,0,7),Tt.fill(),Tt.restore(),[[-120,30,90,34],[90,-60,70,26],[140,110,100,30]].forEach(([yt,Vt,Wt,H])=>{Tt.fillStyle="#50828a",Tt.beginPath(),Tt.ellipse(Bt(Et+yt),te(Pt+Vt),Wt*It,H*It,.3,0,7),Tt.fill()})}for(let[Et,Pt,pt]of S){if(!T(Et,Pt,pt*1.4))continue;for(let Wt=0;Wt<5;Wt++)Tt.globalAlpha=.5,Tt.fillStyle=Oi(["#5b6d43","#66754b","#7c7f60"]),Tt.beginPath(),Tt.ellipse(Bt(Et+(ve()-.5)*pt),te(Pt+(ve()-.5)*pt*.8),pt*(.5+ve()*.3)*It,pt*(.4+ve()*.3)*It,ve()*3,0,7),Tt.fill();Tt.globalAlpha=1;let yt=pt*pt/(G?40:420),Vt=G?1:2.8;for(let Wt=0;Wt<yt;Wt++){Wt%48===0&&Se()&&await Zt();let H=ve()*6.283,vt=Math.sqrt(ve())*pt*(.8+.25*Math.sin(H*3+Et)),[Dt,Xt]=ay[Math.sin(H)>0?0:1];Tt.setTransform(Dt,Xt,-Xt,Dt,Bt(Et+Math.cos(H)*vt),te(Pt+Math.sin(H)*vt*.82)),Tt.fillStyle=Oi(E),Tt.fillRect(-2.4*Vt*It,-1.5*Vt*It,4.8*Vt*It,3*Vt*It),Wt%3===0&&(Tt.setTransform(1,0,0,1,0,0),Tt.fillStyle="#4c613a",Tt.beginPath(),Tt.arc(Bt(Et+Math.cos(H+.4)*vt),te(Pt+Math.sin(H+.4)*vt*.8),2.2*Vt*It,0,7),Tt.fill())}Tt.setTransform(1,0,0,1,0,0)}Se()&&await Zt();let xt=(Et,Pt,pt)=>{C(Et),Tt.strokeStyle=pt,Tt.lineWidth=Math.max(G?.8:.9,Pt*It),Tt.stroke()};return d.forEach(Et=>{xt(Et,11,"#8f8f7c"),xt(Et,7,"#85857f")}),p.forEach(([Et,Pt])=>{xt(Pt,Et+4,"#a5a290"),xt(Pt,Et,"#75787a")}),an.ve&&(await Zt(),an.ve({g:Tt,k:It,X:Bt,Y:te,P:C,ln:xt,det:G,rnd:ve,pick:Oi})),xt(f,24,"#8a8f72"),xt(f,17,"#74787a"),xt(f,1.6,"#a9ada6"),St},_=async(At,kt)=>{let G=At/(kt*2),It=c[0]-kt,Ut=c[1]-kt,[$t,St]=bs(At,At),Tt=C=>(C-It)*G,Bt=C=>(C-Ut)*G;ws=41,St.fillStyle="#000",St.fillRect(0,0,At,At),St.lineCap="round";let te=(C,T,et)=>{St.beginPath(),C.forEach(Rt=>Rt.forEach((xt,Et)=>St[Et?"lineTo":"moveTo"](Tt(xt[0]),Bt(xt[1])))),St.strokeStyle=et,St.lineWidth=Math.max(1,T*G),St.shadowColor="#ff9a3c",St.shadowBlur=16*G,St.stroke()};te(d,5,"#6e4a22"),new Set(p.map(C=>C[0])).forEach(C=>te(p.filter(T=>T[0]===C).map(T=>T[1]),C*.7,"#8f5e28")),te([f],13,"#a96a2c"),St.shadowBlur=0,an.veDem&&(await Zt(),an.veDem({g:St,k:G,X:Tt,Y:Bt,rnd:ve,pick:Oi}));for(let[C,T,et]of S){let Rt=Math.ceil(et*et/150);if(C+et<It-9||C-et>It+2*kt+9||T+et<Ut-9||T-et>Ut+2*kt+9){ry(Rt*5);continue}for(let xt=0;xt<Rt;xt++){xt%48===0&&Se()&&await Zt();let Et=ve()*6.283,Pt=Math.sqrt(ve())*et;St.globalAlpha=.35+ve()*.65,St.fillStyle=Oi(["#ffca7a","#ffb65c","#fff0cf","#cfe0ff"]);let pt=Math.max(1,(1+ve()*1.6)*G);St.fillRect(Tt(C+Math.cos(Et)*Pt),Bt(T+Math.sin(Et)*Pt*.82),pt,pt)}}return St.globalAlpha=1,$t},v=async(At,kt,G,It,Ut)=>{let $t=await b(At,kt,G);await Zt();let St=await _(Ut,kt);await Zt();let Tt=new ln({map:Ws($t),emissive:16777215,emissiveMap:Ws(St),emissiveIntensity:0});n.push([Tt,"emissiveIntensity",0,.85]);let Bt=new le(new In(kt*2,kt*2),Tt);return Bt.rotation.x=-Math.PI/2,Bt.position.set(c[0]-Ki,It,c[1]-ji),Bt.renderOrder=G?-.5:-1,i.add(Bt),Tt};await v(e?1024:2048,4600,0,-2.2,e?1024:2048);{let At=await v(e?2048:3072,1350,1,-.7,e?1024:2048),[kt,G]=bs(128,128),It=G.createImageData(128,128),Ut=Array.from({length:128},($t,St)=>{let Tt=0;for(let Bt=16;Bt<112;Bt++)Tt+=Math.exp(-((St-Bt)**2)/98);return Tt/17.546});for(let $t=0;$t<16384;$t++){let St=255*Ut[$t&127]*Ut[$t>>7];It.data.set([St,St,St,255],$t*4)}G.putImageData(It,0,0),At.alphaMap=new Ri(kt),At.transparent=!0,At.depthWrite=!1}let L=new sn,P=new pe,Q=(At,kt)=>!a(l,At,kt)&&!(an.tranh&&an.tranh(At,kt)),j=(At,kt,G)=>f.some((It,Ut)=>{let $t=f[Ut+1];if(!$t)return!1;let St=$t[0]-It[0],Tt=$t[1]-It[1],Bt=Math.max(0,Math.min(1,((At-It[0])*St+(kt-It[1])*Tt)/(St*St+Tt*Tt)));return Math.hypot(It[0]+St*Bt-At,It[1]+Tt*Bt-kt)<G})||p.some(([It,Ut])=>Ut.some(($t,St)=>{let Tt=Ut[St+1];if(!Tt)return!1;let Bt=Tt[0]-$t[0],te=Tt[1]-$t[1],C=Math.max(0,Math.min(1,((At-$t[0])*Bt+(kt-$t[1])*te)/(Bt*Bt+te*te)));return Math.hypot($t[0]+Bt*C-At,$t[1]+te*C-kt)<G}));ws=77;let R=[],F=[];for(let[At,kt,G]of S.slice(0,an.lang.length)){let It=G*G/(e?260:95);for(let Ut=0;Ut<It;Ut++){Ut%16===0&&Se()&&await Zt();let $t=ve()*6.283,St=Math.sqrt(ve())*G*(.8+.25*Math.sin($t*3+At)),Tt=At+Math.cos($t)*St,Bt=kt+Math.sin($t)*St*.82;Q(Tt,Bt)&&!j(Tt,Bt,19)&&(Ut%3?R:F).push([Tt,Bt,Math.sin($t)>0?.3:1.2])}}for(let At=0;At<(e?420:1700);At++){At%16===0&&Se()&&await Zt();let kt=ve()*6.283,G=1+ve()*.5,It=c[0]+Math.cos(kt)*an.vanh[0]*G,Ut=c[1]+Math.sin(kt)*an.vanh[1]*G;if(Q(It,Ut)&&!j(It,Ut,14))for(let $t=0;$t<3;$t++)F.push([It+(ve()-.5)*26,Ut+(ve()-.5)*20,0])}let V=new _n(1,1,1).translate(0,.5,0),N=new gn(V,new ln,R.length);R.forEach(([At,kt,G],It)=>{L.position.set(At-Ki,-.7,kt-ji),L.rotation.set(0,-G,0),L.scale.set(4+ve()*3,2.4+ve()*3.6,3+ve()*1.6),L.updateMatrix(),N.setMatrixAt(It,L.matrix),N.setColorAt(It,P.set(Oi(["#bdb5a5","#aea797","#9c7463","#c6bfb0","#94979a","#ab9a81"])))}),i.add(N),Se()&&await Zt();let I=new gn(new Ci(1,0),new ln,F.length);F.forEach(([At,kt],G)=>{let It=1.7+ve()*1.9;L.position.set(At-Ki,It*.35,kt-ji),L.rotation.set(0,ve()*6,0),L.scale.set(It,It*.85,It),L.updateMatrix(),I.setMatrixAt(G,L.matrix),I.setColorAt(G,P.setHSL(.2+ve()*.08,.24+ve()*.12,.2+ve()*.1))}),i.add(I),await Zt(),ws=5;let k=[];(an.ecoCum||[[-210,-70,6],[-120,60,5],[-30,-90,6],[40,40,5],[130,-50,5],[200,70,5],[-10,150,4],[-190,160,3]]).forEach(([At,kt,G])=>{let It=20+ve()*17,Ut=ve()*1.5;for(let $t=0;$t<G;$t++)k.push([Qn[0]+At+Math.cos(Ut)*($t-G/2)*21+(ve()-.5)*12,Qn[1]+kt+Math.sin(Ut)*($t-G/2)*21+(ve()-.5)*12,Math.max(16,Math.min(41,It+(ve()-.5)*13))*sy,Ut+(ve()<.4?1.57:0)])}),(an.cum||[]).forEach(At=>k.push(At));let[U,W]=bs(64,128),[Z,ft]=bs(64,128);W.fillStyle="#bdb6aa",W.fillRect(0,0,64,128),ft.fillStyle="#3d2a17",ft.fillRect(0,0,64,128);for(let At=0;At<32;At++)for(let kt=0;kt<10;kt++)W.fillStyle=kt%5===2?"#a39a8c":"#6f7d86",W.fillRect(kt*6.4+1,At*4+1,4,2.2),ve()<.5&&(ft.fillStyle=Oi(["#ffb14a","#ff9e35","#ffc56e","#d98428","#ffd9a0"]),ft.fillRect(kt*6.4+1,At*4+1,4,2));let X=new ln({map:Ws(U),emissive:16777215,emissiveMap:Ws(Z),emissiveIntensity:0}),nt=new gn(V,X,k.length);n.push([X,"emissiveIntensity",0,1.1]),n.push([X.color,"r",1,.62],[X.color,"g",1,.6],[X.color,"b",1,.74]),k.forEach(([At,kt,G,It],Ut)=>{L.position.set(At-Ki,-2,kt-ji),L.rotation.set(0,-It,0),L.scale.set(17,G,9.5),L.updateMatrix(),nt.setMatrixAt(Ut,L.matrix)}),i.add(nt);let[ot,$]=bs(128,64),J=$.createRadialGradient(64,64,0,64,64,64);[[0,"rgba(255,190,110,.8)"],[.5,"rgba(255,150,80,.25)"],[1,"rgba(255,130,70,0)"]].forEach(At=>J.addColorStop(...At)),$.fillStyle=J,$.fillRect(0,0,128,64);let ut=new Sn({map:Ws(ot),transparent:!0,opacity:0,depthWrite:!1,blending:ui,fog:!1});n.push([ut,"opacity",0,.5]),(an.quang||[[Qn[0],Qn[1]+260,1e3,150],[-2300,-500,2600,420]]).forEach(([At,kt,G,It])=>{let Ut=new le(new In(G,It),ut);Ut.position.set(At-Ki,It/2-12,kt-ji),Ut.lookAt(0,It/2-12,0),Ut.renderOrder=1,i.add(Ut)}),await Zt();let wt=[],[Y,O,K,it]=an.den||[Qn[0]-520,1040,1010,560],Nt=(At,kt,G)=>{let It=0;for(let Ut=1;Ut<At.length;Ut++){let $t=At[Ut-1],St=At[Ut],Tt=Math.hypot(St[0]-$t[0],St[1]-$t[1]);for(It+=Tt;It>=kt;It-=kt){let Bt=1-(It-kt)/Tt,te=$t[0]+(St[0]-$t[0])*Bt,C=$t[1]+(St[1]-$t[1])*Bt;Math.hypot(te-c[0],C-c[1])<3300&&!a(l,te,C)&&wt.push(te-Ki,G,C-ji)}}};Nt(f,e?34:20,4),d.forEach(At=>Nt(At,e?60:34,3)),S.forEach(([At,kt,G])=>{for(let It=0;It<(e?5:12);It++){let Ut=ve()*6.283,$t=ve()*G;wt.push(At+Math.cos(Ut)*$t-Ki,3,kt+Math.sin(Ut)*$t-ji)}});for(let At=0;At<170;At++)wt.push(Qn[0]+(ve()-.5)*640-Ki,2+ve()*3,Qn[1]-190+ve()*380-ji);for(let At=0;At<(e?90:170);At++)wt.push(Y+ve()*O-Ki,2.5,K+ve()*it-ji);let[Ot,Ht]=bs(32,32),oe=Ht.createRadialGradient(16,16,0,16,16,16);[[0,"rgba(255,236,196,1)"],[.25,"rgba(255,200,120,.7)"],[1,"rgba(255,150,60,0)"]].forEach(At=>oe.addColorStop(...At)),Ht.fillStyle=oe,Ht.fillRect(0,0,32,32);let Me=new Ye;Me.setAttribute("position",new we(wt,3));let be=new Ai({map:Ws(Ot),size:e?30:24,transparent:!0,opacity:0,depthWrite:!1,blending:ui,fog:!0});n.push([be,"opacity",0,.8]);let xe=new Yi(Me,be);xe.renderOrder=6,xe.frustumCulled=!1,i.add(xe),await Zt(),an.them&&an.them({S:i,night:n,low:e,rnd:ve,o3:L,cT:P,box:V,em:X,tex:Ws,mkc:bs,pick:Oi})}var[je,Qe]=Te.O,es=1.45,lc=8.2,[Qi,ts,On,si]=Te.R,Qd=7,ye=()=>(Qd=Qd*16807%2147483647)/2147483647,Bn=(i,t)=>{let e=document.createElement("canvas");return e.width=i,e.height=t,[e,e.getContext("2d")]},Ln=(i,t,e=!0)=>{let n=new Ri(i);return t&&(n.wrapS=n.wrapT=Xi),e&&(n.colorSpace=cn),n.anisotropy=8,n},Br=Te.STYLE,Xs=Te.SITE,$e=class{constructor(){this.p=[],this.n=[],this.u=[],this.c=[],this.i=[]}quad(t,e,n,s,r,a,l){let o=this.p.length/3;for(let h of[t,e,n,s])this.p.push(...h);for(let h=0;h<4;h++)this.n.push(...r),this.c.push(...l);this.u.push(...a),this.i.push(o,o+1,o+2,o,o+2,o+3)}ring(t,e,n,s=[1,1,1],r=12.8,a=8*es,l){let o=0;t.forEach((h,c)=>{let m=t[(c+1)%t.length];o+=h[0]*m[1]-m[0]*h[1]}),o>0&&(t=[...t].reverse()),t.forEach((h,c)=>{let m=t[(c+1)%t.length],f=m[0]-h[0],u=m[1]-h[1],p=Math.hypot(f,u);if(p<.01)return;let M=Math.max(.25,Math.round(p/r*4)/4);if(this.quad([h[0],e,h[1]],[m[0],e,m[1]],[m[0],n,m[1]],[h[0],n,h[1]],[-u/p,0,f/p],[0,e/a,M,e/a,M,n/a,0,n/a],s),l){let g=this.c.length,d=x=>.5+.5*Math.min(1,x/22);[e,e,n,n].forEach((x,S)=>{for(let y=0;y<3;y++)this.c[g-12+S*3+y]*=d(x)})}})}cap(t,e,n=[1,1,1]){let s=0;t.forEach((a,l)=>{let o=t[(l+1)%t.length];s+=a[0]*o[1]-o[0]*a[1]}),s>0&&(t=[...t].reverse());let r=this.p.length/3;t.forEach(a=>{this.p.push(a[0],e,a[1]),this.n.push(0,1,0),this.c.push(...n),this.u.push(0,0)});for(let a=1;a<t.length-1;a++)this.i.push(r,r+a,r+a+1)}build(){let t=new Ye;return t.setAttribute("position",new we(this.p,3)),t.setAttribute("normal",new we(this.n,3)),t.setAttribute("uv",new we(this.u,2)),t.setAttribute("color",new we(this.c,3)),t.setIndex(this.i),t}},wn=(i,t,e)=>{let n=!1;for(let s=0,r=i.length-1;s<i.length;r=s++)i[s][1]>e!=i[r][1]>e&&t<(i[r][0]-i[s][0])*(e-i[s][1])/(i[r][1]-i[s][1])+i[s][0]&&(n=!n);return n};CanvasRenderingContext2D.prototype.roundRect||=function(i,t,e,n,s){s=Math.min(s,e/2,n/2),this.moveTo(i+s,t),this.arcTo(i+e,t,i+e,t+n,s),this.arcTo(i+e,t+n,i,t+n,s),this.arcTo(i,t+n,i,t,s),this.arcTo(i,t,i+e,t,s),this.closePath()};var Tn=(i,t,e,n,s)=>{let r=Math.cos(e),a=Math.sin(e),l=n/2,o=s/2;return[[-l,o],[l,o],[l,-o],[-l,-o]].map(([h,c])=>[i+h*r-c*a,t+h*a+c*r])},Le=i=>{let t=new pe(i);return[t.r,t.g,t.b]},En=(i,t,e,n,s,r,a,l,o,h,c)=>{let m=Tn(e,n,s,r,a);i!==t&&o>24?(i.ring(m,l,23.2,h,void 0,void 0,1),i.ring(m,23.2,o,h)):i.ring(m,l,o,h),t.cap(m,o,c||h)},tp=()=>{let i=new $e,t=[1,1,1],e=[.8,.8,.8];return i.quad([-.5,0,1],[.5,0,1],[.5,.42,1],[-.5,.42,1],[0,0,1],new Array(8).fill(0),t),i.quad([-.5,.42,1],[.5,.42,1],[.5,.42,0],[-.5,.42,0],[0,1,0],new Array(8).fill(0),e),i.quad([-.5,0,0],[-.5,0,1],[-.5,.42,1],[-.5,.42,0],[-1,0,0],new Array(8).fill(0),e),i.quad([.5,0,1],[.5,0,0],[.5,.42,0],[.5,.42,1],[1,0,0],new Array(8).fill(0),e),i.build()};async function su([i,t,e,n],s,r){let h=y=>{let E=Bn(512*y,512*y);return E[1].scale(y,y),E},c=r?1:2,[m,f]=h(2),[u,p]=r?Bn(1,1):h(c),[M,g]=h(c),[d,x]=h(c);f.fillStyle=i,f.fillRect(0,0,512,512),p.fillStyle="#00e800",p.fillRect(0,0,512,512),g.fillStyle="#2b1905",g.fillRect(0,0,512,512),x.fillStyle="#05070d",x.fillRect(0,0,512,512);let S=(y,E,b,_)=>{let v=f.createLinearGradient(y,E,y+b,E+_);v.addColorStop(0,e),v.addColorStop(.45,"#86a3b5"),v.addColorStop(.52,e),v.addColorStop(1,"#222d35"),f.fillStyle=v,f.fillRect(y,E,b,_),f.fillStyle="rgba(255,255,255,.65)",f.fillRect(y+b/2-.7,E,1.4,_),p.fillStyle="#002400",p.fillRect(y,E,b,_);let L=ye();g.fillStyle=L<.78?["#ffd98c","#ffc25a","#ffeec4","#ffcf78"][L*40%4|0]:"#2a1a08",g.fillRect(y,E,b,_),ye()<.4&&(x.fillStyle=["#d9a65c","#ffd592","#a87a3c","#c7d3dc"][ye()*4|0],x.fillRect(y,E,b,_))};for(let y=0;y<8;y++)for(let E=0;E<4;E++){!E&&Se()&&await Zt();let b=E*128,_=y*64;if(E===1&&(f.fillStyle=t,f.fillRect(b,_,60,64)),E===3&&(f.fillStyle=t,f.fillRect(b+116,_,12,64)),s&&E%2?S(b+4,_+6,54,56):S(b+14,_+15,34,36),f.fillStyle="rgba(22,28,34,.72)",f.fillRect(b+60,_+9,56,55),S(b+64,_+13,48,42),f.fillStyle=s?"rgba(190,220,235,.75)":n,f.fillRect(b+57,_+44,62,14),!s){f.fillStyle="rgba(60,70,78,.4)";for(let v=0;v<14;v++)f.fillRect(b+59+v*4.4,_+47,1.3,9)}g.fillStyle="rgba(96,56,14,.75)",g.fillRect(b+57,_+44,62,14),x.fillStyle="rgba(8,10,16,.8)",x.fillRect(b+57,_+44,62,14),E%2===0&&(f.fillStyle=t,f.fillRect(b,_,5,64)),f.fillStyle="rgba(255,255,255,.6)",f.fillRect(b,_,128,3),f.fillStyle="rgba(0,0,0,.26)",f.fillRect(b,_+3,128,3)}return{map:Ln(m,1),rough:Ln(u,1,!1),lit:Ln(M,1),dim:Ln(d,1)}}var nu=Te.FIN;function ep(i){let t=new $e,e=new $e,n=[],s=i.f*es,r=Br[i.z],a=Le(r[0]),l=Le(r[1]),o=Le(i.z==="zen"?"#dcd9d2":r[4]),h=Le(r[4]),c=Le("#b9b6ae"),m=Le("#d8cdba"),f=[1,1,1],u=i.b.length>1;return i.b.forEach((p,M)=>{let g=(p[0]+p[2])/2-je,d=(p[1]+p[3])/2-Qe,x=p[2]-p[0],S=p[3]-p[1],y=Math.atan2(S,x),E=p[4]||lc+1.5,b=Math.hypot(x,S)+(p[4]?-.1*M:u?lc*.8:0),_=Math.cos(y),v=Math.sin(y),L=s-(M%2?2*es:0);En(t,e,g,d,y,b,E-2.9*Math.min(1,E/9.7),0,L,f,c),En(e,e,g,d,y,b+.1,E-2.8*Math.min(1,E/9.7),L,L+.9,o,c);let P=Math.max(2,Math.round(b/8.5)),Q=b/P;for(let j=0;j<P;j++){let R=(j+.5)*Q-b/2,F=L+((j+M)%2?1.2:3.4),V=g+_*R,N=d+v*R,I=Q*.62;En(t,e,V,N,y,I,E,0,F-1.1,f,c);{let k=Math.max(1,Math.round(I/12.8*4));for(let D of[-1,1])for(let U=0;U<k;U++){let W=((U+.6875)/k-.5)*I*D,Z=D*E/2,ft=V+_*W-v*Z,X=N+v*W+_*Z;for(let nt=4*es;nt<F-2;nt+=es)n.push(ft,nt+es*.2,X,y,D,I/k*.5)}}if(En(e,e,V,N,y,I+.5,E+.5,F-1.1,F,o,c),j%2===0&&En(e,e,V,N,y,I*.45,3,F,F+2.6,a,c),nu[i.z]&&j%2===0)for(let k of[-1,1])En(e,e,V+_*k*I/2,N+v*k*I/2,y,.55,E+1.2,3,F+(nu[i.z]>1?3:.6),i.z==="zen"&&j%4===0?h:l,c);nu[i.z]>1&&En(e,e,V,N,y,I+.6,E+1.2,F+3,F+3.6,o,Le("#8b8680"))}for(let j of[-1,1])En(e,e,g+_*j*b/2,d+v*j*b/2,y,.7,2.6,0,L+1.6,i.z==="zen"?h:l,c);En(e,e,g,d,y,b+2.4,E+2.5,0,2.7,m,Le("#a9b48f")),En(e,e,g,d,y,b+3,E+3.1,2.7,3.1,o,Le("#9aa87f"))}),[t.build(),e.build(),s,n]}var iu={river:1,silk:1},qs=(i,t=!0,e=6)=>{let n=[],s=i.length;for(let r=0;r<(t?s:s-1);r++){let a=f=>t?i[(f+s)%s]:i[Math.max(0,Math.min(s-1,f))],l=a(r-1),o=a(r),h=a(r+1),c=a(r+2),m=.32;for(let f=0;f<e;f++){let u=f/e,p=u*u,M=p*u;n.push([0,1].map(g=>(2*M-3*p+1)*o[g]+(M-2*p+u)*(h[g]-l[g])*m+(-2*M+3*p)*h[g]+(M-p)*(c[g]-o[g])*m))}}return t||n.push(i[s-1]),n},oy=["roughness","metalness","roughnessMap","normalMap","envMapIntensity"],yn=(i,t)=>{if(!i)return new ba(t);let e={...t};return oy.forEach(n=>delete e[n]),new ln(e)};function ly(i){let t=new $e,e=new $e,n=new $e,s=new $e,r=Le("#f4f2ea"),a=1.75,l=5,o=a*l,h=["#f4f4f2","#2b2f33","#a8adb0","#b23a32","#2f5f93","#e8e6df"].map(Le),c=(u,p)=>{let M=p.includes("H\u1EA3i \xC2u"),g=M||p.includes("S1")||p.includes("CCTP"),d=Math.atan2(u[1][1]-u[0][1],u[1][0]-u[0][0]),x=Math.hypot(u[1][0]-u[0][0],u[1][1]-u[0][1]),S=Math.hypot(u[3][0]-u[0][0],u[3][1]-u[0][1]),y=(u[0][0]+u[2][0])/2,E=(u[0][1]+u[2][1])/2,b=Math.cos(d),_=Math.sin(d),v=(D,U)=>[y+D*b-U*_,E+D*_+U*b],L=["#1f5f4c","#2f9a5b","#54b04f","#a4cf3f","#f4b62c"],P=(D,U)=>{let W=x/2-D,Z=S/2-D,ft=[],X=i?3:5;return[[1,1,0],[-1,1,1],[-1,-1,2],[1,-1,3]].forEach(([nt,ot,$])=>{for(let J=0;J<=X;J++){let ut=($+J/X)*Math.PI/2;ft.push(v(nt*(W-U)+Math.cos(ut)*U,ot*(Z-U)+Math.sin(ut)*U))}}),ft},Q=P(0,3),j=P(1.1,2.2),R=(D,U,W,Z,ft,X,nt,ot,$)=>En(D,D,v(U,W)[0],v(U,W)[1],d,Z,ft,X,nt,ot,$||ot),F=(D,U,W,Z,ft,X,nt)=>D.cap(Tn(...v(U,W),d,Z,ft),X,nt);for(let D=0;D<l;D++){let U=D*a;D&&t.cap(Q,U+.1,r),e.ring(j,U,U+a,[1,1,1]),t.ring(Q,U+(D?.05:0),U+.9,Le(L[D])),t.ring(Q,U+.9,U+1.02,r)}let V=(D,U)=>{for(let Z=0;Z<D;Z++){let ft=(Z+.5)/D-.5;U(ft*(x-6),S/2,0),U(ft*(x-6),-S/2,0)}let W=Math.max(2,Math.round(D*S/x));for(let Z=0;Z<W;Z++){let ft=(Z+.5)/W-.5;U(x/2,ft*(S-6),1),U(-x/2,ft*(S-6),1)}};V(Math.round(x/4.2),(D,U)=>{let W=(Z,ft)=>Z-Math.sign(Z)*(Math.abs(Math.abs(Z)-ft)<.01?.35:0);R(t,W(D,x/2),W(U,S/2),.5,.5,0,o,r)});for(let D=1;D<l;D++)V(Math.round(x/(i?4.4:2.3)),(U,W,Z)=>{if(ye()<.3)return;let ft=Z?[U-Math.sign(U)*.95,W]:[U,W-Math.sign(W)*.95];R(s,ft[0],ft[1],Z?1:1.7,Z?1.7:1,D*a+.55,D*a+1.45,h[ye()*6|0])});t.ring(Q,o,o+.55,Le(L[4])),t.cap(P(.25,2.8),o+.3,Le(g?"#8fcf78":"#d9d5ca"));let N=(D,U,W)=>Array.from({length:i?14:22},(Z,ft)=>v(D+Math.cos(ft/(i?14:22)*6.283)*W,U+Math.sin(ft/(i?14:22)*6.283)*W)),I=(D,U)=>{for(let W=0;W<l;W++){let Z=N(D,U,4.6),ft=W*a;t.ring(Z,ft,ft+.95,Le(L[W])),e.ring(N(D,U,3.9),ft+.95,ft+a,[1,1,1]),t.cap(Z,ft+.5,r)}t.ring(N(D,U,4.6),o,o+.7,Le(L[4])),t.cap(N(D,U,4.6),o+.35,Le("#cfc9bb")),t.ring(N(D,U,1.5),o+.35,o+.9,r),t.cap(N(D,U,1.5),o+.9,Le("#8f958f"))};if(g?M&&[-1,1].forEach(D=>I(D*(x/2-1.5),-S/2+1.5)):I(x/2-1.5,-S/2+1.5),g){let D=(W,Z,ft)=>{F(t,-1,W,ft,3.3,o+.36,Le("#5fae4b"));for(let X=0;X<=Z;X++)F(t,-1-ft/2+X*ft/Z,W,.2,3.1,o+.42,r);for(let X=0;X<Z;X++)!M&&ye()<.55&&R(s,-1-ft/2+(X+.5)*ft/Z,W,.95,1.9,o+.42,o+1.2,h[ye()*6|0])},U=Math.round((x-7)/1.5);[-S/2+2.4,-S*.14,S*.14,S/2-2.4].forEach((W,Z)=>D(W,Z%3?U-3:U,(Z%3?U-3:U)*1.5)),R(t,x/2-2.2,1,2.6,S*.42,o+.3,o+2.6,r,Le("#7fa7cf"))}else{let D=x*.62,U=S*.46,W=-x*.06,Z=-S*.1,ft=i?8:14,X=U/2;R(t,W,Z,D,U,o+.3,o+1.9,r),n.cap(Tn(...v(W,Z),d,D*.86,U*.6),o+1.95,[.35,.85,.95]);for(let nt=0;nt<ft;nt++){let ot=Math.PI*nt/ft,$=Math.PI*(nt+1)/ft,J=(Y,O)=>{let K=v(W+O*D/2,Z+Math.cos(Y)*X);return[K[0],o+1.9+Math.sin(Y)*X*.62,K[1]]},ut=(ot+$)/2,wt=[-_*Math.cos(ut),Math.sin(ut),b*Math.cos(ut)];n.quad(J(ot,-1),J(ot,1),J($,1),J($,-1),wt,new Array(8).fill(0),nt%2?[.42,.8,.84]:[.33,.7,.76])}for(let nt of[-1,1]){let ot=[];for(let J=0;J<=ft;J++){let ut=Math.PI*J/ft,wt=v(W+nt*D/2,Z+Math.cos(ut)*X);ot.push([wt[0],o+1.9+Math.sin(ut)*X*.62,wt[1]])}let $=v(W+nt*D/2,Z);for(let J=0;J<ft;J++)n.quad([$[0],o+1.9,$[1]],ot[J],ot[J+1],ot[J+1],[nt*b,0,nt*_],new Array(8).fill(0),[.5,.8,.84])}for(let nt=0;nt<=7;nt++){let ot=W+(nt/7-.5)*D;for(let $=0;$<ft;$++){let J=Math.PI*$/ft,ut=Math.PI*($+1)/ft,wt=(Y,O)=>{let K=v(ot+O,Z+Math.cos(Y)*(X+.12));return[K[0],o+1.95+Math.sin(Y)*(X+.12)*.62,K[1]]};t.quad(wt(J,-.16),wt(J,.16),wt(ut,.16),wt(ut,-.16),[0,1,0],new Array(8).fill(0),r)}}F(t,W-1,S*.32,x*.72,S*.24,o+.36,Le("#62a84a")),[["#e8503a",-.3],["#ffd23f",-.12],["#3fa3d8",.08],["#f58fae",.24]].forEach(([nt,ot])=>{R(t,ot*x,S*.32,1.5,1.5,o+.4,o+1.5,Le(nt))}),R(t,x*.36,S*.28,x*.14,S*.26,o+.3,o+2,r)}let k=g?[-x/2+2,S/2-.4]:[-x/2+3.2,S/2-.2];R(t,k[0],k[1],.5,.5,o,o+2,Le("#d8dbe0")),m.push([...v(...k),o+4.4,d])},m=[],f=[];return{add:c,night:f,build(){let u=yn(i,{vertexColors:!0,roughness:.75,side:He}),p=yn(i,{color:3095101,roughness:.9,side:He,emissive:16768926,emissiveIntensity:0}),M=yn(i,{vertexColors:!0,roughness:.12,metalness:.25,side:He,emissive:3126985,emissiveIntensity:0}),g=yn(i,{vertexColors:!0,roughness:.35}),[d,x]=Bn(128,128);x.fillStyle="#1463c8",x.beginPath(),x.roundRect(2,2,124,124,22),x.fill(),x.lineWidth=7,x.strokeStyle="#fff",x.stroke(),x.fillStyle="#fff",x.font="800 92px Arial, sans-serif",x.textAlign="center",x.textBaseline="middle",x.fillText("P",66,69);let S=new Sn({map:Ln(d),transparent:!0,side:He,toneMapped:!1});f.push([p,"emissiveIntensity",0,.8],[M,"emissiveIntensity",0,.55]);let y=[[t,u],[e,p],[n,M],[s,g]].map(([E,b])=>{let _=new le(E.build(),b);return _.castShadow=E!==e,_.receiveShadow=!0,_});for(let[E,b,_,v]of m)for(let L of[0,Math.PI]){let P=new le(new In(5,5),S);S.side=0,P.position.set(E,_,b),P.rotation.y=-v+L,y.push(P)}return y}}}async function np(i,t,e,n){let s=e.env,r=s.water.map(([A,z,lt])=>[A,qs(z),(lt||[]).map(_t=>qs(_t))]),a=s.roads.map(([A,z,lt])=>[A,qs(z,!1),lt]).sort((A,z)=>A[0]-z[0]),l=qs(s.hw,!1),o=[],h=Math.round(Math.min(n?2048:4096,Math.sqrt((n?338e4:135e5)*On/si))),c=h/On,m=Math.round(si*c),[f,u]=Bn(h,m),p=A=>(A-Qi)*c,M=A=>(A-ts)*c,g=(A,z,lt)=>{A.beginPath(),z.forEach((_t,mt)=>A[mt?"lineTo":"moveTo"](p(_t[0]),M(_t[1]))),lt&&A.closePath()},d=async(A,z,lt,_t,mt,rt)=>{for(let Jt=0;Jt<z;Jt++)Jt%64===0&&Se()&&await Zt(),A.globalAlpha=_t*(.4+ye()*.6),A.fillStyle=lt[ye()*lt.length|0],A.beginPath(),A.ellipse(ye()*h,ye()*m,(mt+ye()*(rt-mt))*c,(mt+ye()*(rt-mt))*c*.6,ye()*3,0,7),A.fill();A.globalAlpha=1};u.fillStyle="#71864f",u.fillRect(0,0,h,m),await d(u,900,["#5f7745","#84925f","#9c9a70","#53703f","#8b9163"],.16,5,26),await d(u,7e3,["#4c6638","#8b9a64","#5c7642"],.28,.4,1.6),u.lineJoin=u.lineCap="round";let x=(A,z)=>{g(u,A,1),u.fillStyle=z,u.fill()};s.lots.forEach(A=>{x(A,"#8f9c70"),g(u,A,1),u.strokeStyle="#d6cfbf",u.lineWidth=2.2*c,u.stroke()});let S={g:u,k:c,X:p,Y:M,path:g,fill:x,spline:qs,rect:Tn,E:s,D:e,rnd:ye,low:n};await Zt(),Te.nen&&Te.nen(S),await Zt();let y={river:["#8c9a68",5,"#7c8f58"],lagoon:["#f6ead0",24,"#c9c08f"],canal:["#f6ead0",6,"#c9c08f"],pearl:["#d9dcc4",2.4,"#8fa46a"],silk:["#93a873",3,"#7d9460"],wave:["#f3e2bd",3.5,"#e8d6ae"]};r.forEach(([A,z,lt])=>[z,...lt].forEach((_t,mt)=>{g(u,_t,1);let rt=y[A]||["#f6ead0",11,"#c9c08f"];mt&&(u.fillStyle=A==="lagoon"?"#efe3c6":"#7d9a58",u.fill()),u.strokeStyle=rt[2],u.lineWidth=(rt[1]+3)*c,u.stroke(),u.strokeStyle=rt[0],u.lineWidth=rt[1]*c,u.stroke(),u.strokeStyle="rgba(120,150,130,.55)",u.lineWidth=2*c,u.stroke()})),Se()&&await Zt(),s.house.forEach(A=>{g(u,Tn(A[0],A[1],A[4]*Math.PI/180,A[2]+2.6,A[3]+3.4),1),u.fillStyle="#c4bdab",u.fill()}),s.house.forEach(A=>{g(u,Tn(A[0],A[1],A[4]*Math.PI/180,A[2]+1.2,A[3]+1.8),1),u.fillStyle="#7d9460",u.fill()});let E=Object.fromEntries(e.t.map(A=>[A.k,A.c])),b=A=>A.reduce((z,lt)=>[z[0]+E[lt][0]/A.length,z[1]+E[lt][1]/A.length],[0,0]);Te.cl.forEach((A,z)=>{let[lt,_t]=b(A),mt=z%2?-.6:.55;g(u,Tn(lt,_t,mt,26,20),1),u.fillStyle="#789c57",u.fill()}),Se()&&await Zt();let v=s.nk;v.forEach(A=>{g(u,Tn(A[1],A[2],A[5]*Math.PI/180,A[3]+6,A[4]+6),1),u.strokeStyle=u.fillStyle="#789c57",u.lineWidth=3*c,u.stroke(),u.fill()}),u.strokeStyle="#ece3d0",u.lineWidth=1.5*c,v.forEach((A,z)=>v.map((lt,_t)=>[Math.hypot(lt[1]-A[1],lt[2]-A[2]),_t]).filter(lt=>lt[1]!==z&&v[lt[1]][7]===A[7]&&lt[0]<34).sort((lt,_t)=>lt[0]-_t[0]).slice(0,2).forEach(([lt,_t])=>{let mt=v[_t],rt=z%2?.16:-.16;u.beginPath(),u.moveTo(p(A[1]),M(A[2])),u.quadraticCurveTo(p((A[1]+mt[1])/2+(mt[2]-A[2])*rt),M((A[2]+mt[2])/2-(mt[1]-A[1])*rt),p(mt[1]),M(mt[2])),u.stroke()})),await Zt();let L=(A,z,lt,_t)=>{g(u,A),u.strokeStyle=lt,u.lineWidth=z*c,u.setLineDash(_t?_t.map(mt=>mt*c):[]),u.lineCap=_t?"butt":"round",u.stroke(),u.setLineDash([])};a.forEach(([A,z])=>L(z,A+3.6,"#d3ccbc")),L(l,21,"#9aa07f"),a.forEach(([A,z])=>L(z,A,"#62676b")),a.forEach(([A,z])=>{A>=7?(L(z,1.5,"#6b8449"),L(z,A*.55,"rgba(0,0,0,0)")):A>=4&&L(z,.35,"#eceae2",[2.4,2.8])}),Se()&&await Zt(),L(l,17,"#74797c"),L(l,15.6,"#63686c"),L(l,1.4,"#b9bdb8"),[-3.9,3.9,-7,7].forEach(A=>{let z=l.map((lt,_t)=>{let mt=l[Math.max(0,_t-1)],rt=l[Math.min(l.length-1,_t+1)],Jt=Math.hypot(rt[0]-mt[0],rt[1]-mt[1]);return[lt[0]-(rt[1]-mt[1])/Jt*A,lt[1]+(rt[0]-mt[0])/Jt*A]});L(z,.35,"#eceae2",Math.abs(A)<5?[4,5]:null)}),await Zt(),Te.nen2&&Te.nen2(S),await Zt(),u.shadowColor="rgba(20,28,24,.75)",u.shadowBlur=5*c,u.fillStyle="#8d8877",u.beginPath();for(let A of e.t)A.b.forEach(z=>{Tn((z[0]+z[2])/2,(z[1]+z[3])/2,Math.atan2(z[3]-z[1],z[2]-z[0]),Math.hypot(z[2]-z[0],z[3]-z[1])+(z[4]?4:9),z[4]?z[4]+4:lc+5).forEach((lt,_t)=>u[_t?"lineTo":"moveTo"](p(lt[0]),M(lt[1]))),u.closePath()});u.fill(),u.shadowBlur=0,u.shadowColor="transparent",await Zt();let P=qs(Xs,!0,5);u.globalCompositeOperation="destination-in",u.shadowColor="#000",u.shadowBlur=16*c,g(u,P,1),u.fillStyle="#000",u.fill(),u.shadowBlur=0,u.shadowColor="transparent",u.globalCompositeOperation="source-over",await Zt();let Q=1024,j=Q/On,[R,F]=Bn(Q,Math.round(si*j)),V=(A,z,lt,_t)=>{F.beginPath(),A.forEach(mt=>mt.forEach((rt,Jt)=>F[Jt?"lineTo":"moveTo"]((rt[0]-Qi)*j,(rt[1]-ts)*j))),F.strokeStyle=lt,F.lineWidth=z*j,F.shadowColor="#ff9a3c",F.shadowBlur=_t*j,F.stroke()};F.fillStyle="#000",F.fillRect(0,0,Q,R.height),F.lineCap="round";for(let A of new Set(a.map(z=>z[0])))Se()&&await Zt(),V(a.filter(z=>z[0]===A).map(z=>z[1]),A*.7,A>6?"#b8732c":"#6e4218",14);V([l],12,"#b0702f",18);for(let A of[!1,!0])F.fillStyle=F.shadowColor=A?"#1f8fa8":"#7a5a2a",F.shadowBlur=5*j,F.beginPath(),v.forEach(z=>{if(/pool|pond|yoga|splash|jap/.test(z[0])!==A)return;let lt=Math.min(z[3],z[4])*.5*j,_t=(z[1]-Qi)*j,mt=(z[2]-ts)*j;F.moveTo(_t+lt,mt),F.arc(_t,mt,lt,0,7)}),F.fill();await Zt(),Te.dem&&Te.dem({n:F,nk:j,RX:Qi,RY:ts,E:s}),await Zt();let N=yn(n,{map:Ln(f),roughness:.95,transparent:!0,emissive:16777215,emissiveMap:Ln(R),emissiveIntensity:0});o.push([N,"emissiveIntensity",0,.62]);let I=new le(new In(On,si),N);I.rotation.x=-Math.PI/2,I.position.set(Qi+On/2-je,0,ts+si/2-Qe),I.receiveShadow=!0,i.add(I),await Zt(),await jd(i,e,n,o,l,a,wn,Xs),await Zt();let[k,D]=Bn(256,256),U=D.createImageData(256,256),W=new Float64Array(65536),Z=(A,z)=>W[(z&255)*256+(A&255)];for(let[A,z,lt,_t]of[[2,3,1,0],[5,-2,.7,1],[-3,7,.5,2],[9,5,.35,3],[-11,8,.25,4],[6,-14,.2,5]]){let mt=Math.PI/128,rt=se=>Float64Array.from({length:256},(_e,De)=>se(De)),Jt=rt(se=>Math.sin(A*se*mt+_t)),jt=rt(se=>Math.cos(A*se*mt+_t)),de=rt(se=>Math.sin(z*se*mt)),he=rt(se=>Math.cos(z*se*mt));Se()&&await Zt();for(let se=0,_e=0;se<256;se++)for(let De=0;De<256;De++,_e++)W[_e]+=lt*(Jt[De]*he[se]+jt[De]*de[se])}for(let A=0;A<256;A++)for(let z=0;z<256;z++){!z&&Se()&&await Zt();let lt=Z(z-1,A)-Z(z+1,A),_t=Z(z,A-1)-Z(z,A+1),mt=(A*256+z)*4;U.data[mt]=128+lt*150,U.data[mt+1]=128+_t*150,U.data[mt+2]=235,U.data[mt+3]=255}D.putImageData(U,0,0);let ft=Ln(k,1,!1);ft.repeat.set(1/75,1/75);let[X,nt]=Bn(1024,Math.round(1024*si/On)),ot=1024/On,$={lake:["#1d6480","#2f8696","#8fc4bd"],canal:["#246f83","#38909a","#8fc4bd"],sanho:["#25727a","#3b9190","#93c6b8"],river:["#3a6f66","#517f6f","#87a88d"],lagoon:["#1787a3","#2fadba","#a4ddd6"],pearl:["#237e97","#3f9fae","#9ad3cc"],silk:["#33808c","#4f9c9e","#a2cdbd"],wave:["#27b6cf","#5fd0dc","#d5f3f0"]};for(let[A,z]of r){Se()&&await Zt();let lt=()=>{nt.beginPath(),z.forEach((mt,rt)=>nt[rt?"lineTo":"moveTo"]((mt[0]-Qi)*ot,(mt[1]-ts)*ot)),nt.closePath()};nt.save(),nt.lineJoin="round",lt(),nt.fillStyle=$[A][0],nt.lineWidth=4,nt.strokeStyle=$[A][2],nt.stroke(),nt.fill(),nt.clip();let _t=A==="lagoon"?34:18;for(let mt=0;mt<9;mt++)nt.globalAlpha=.16,nt.strokeStyle=$[A][mt<5?1:2],nt.lineWidth=_t*(1-mt/9.5)*2*ot,lt(),nt.stroke();nt.restore()}let J=Ln(X);J.repeat.set(1/On,1/si),J.offset.set((je-Qi)/On,1-(Qe-ts)/si);let ut=A=>{let z=yn(n,{color:A,map:J,roughness:.1,metalness:.1,normalMap:ft,envMapIntensity:1});return n||z.normalScale.set(.13,.13),z},wt=ut(16777215);wt.emissive=new pe(11561612),o.push(...n?[]:[[wt,"envMapIntensity",.9,2.4]],[wt,"emissiveIntensity",0,.05]);for(let[,A,z]of r){Se()&&await Zt();let lt=(rt,Jt)=>(Jt.forEach((jt,de)=>rt[de?"lineTo":"moveTo"](jt[0]-je,-(jt[1]-Qe))),rt),_t=lt(new br,A);_t.holes=z.map(rt=>lt(new Ls,rt));let mt=new le(new Sa(_t),wt);mt.rotation.x=-Math.PI/2,mt.position.y=.22,mt.receiveShadow=!0,i.add(mt)}await Zt();let[Y,O]=Bn(On,si);O.fillStyle="#fff",O.strokeStyle="#fff";let K=(A,z)=>{O.beginPath(),A.forEach((lt,_t)=>O[_t?"lineTo":"moveTo"](lt[0]-Qi,lt[1]-ts)),z&&O.closePath()};O.fillRect(0,0,On,si),O.globalCompositeOperation="destination-out",K(P,1),O.fill(),O.globalCompositeOperation="source-over",O.lineWidth=8,O.stroke(),r.forEach(([,A,z])=>{K(A,1),O.fill(),z.forEach(lt=>{O.globalCompositeOperation="destination-out",K(lt,1),O.fill(),O.globalCompositeOperation="source-over",O.lineWidth=3,O.stroke()}),K(A,1),O.lineWidth=3,O.stroke()}),a.forEach(([A,z])=>{K(z),O.lineWidth=A+2.2,O.stroke()}),K(l),O.lineWidth=21,O.stroke(),e.t.forEach(A=>A.b.forEach(z=>{K(Tn((z[0]+z[2])/2,(z[1]+z[3])/2,Math.atan2(z[3]-z[1],z[2]-z[0]),Math.hypot(z[2]-z[0],z[3]-z[1])+(z[4]?7:14),z[4]?z[4]+7:lc+8),1),O.fill()})),s.bl.forEach(A=>{K(A[3],1),O.fill(),O.lineWidth=4,O.stroke()}),s.house.forEach(A=>{K(Tn(A[0],A[1],A[4]*Math.PI/180,A[2]+1.6,A[3]+1.6),1),O.fill()}),v.forEach(A=>{K(Tn(A[1],A[2],A[5]*Math.PI/180,A[3]+4.5,A[4]+4.5),1),O.fill()}),Te.chiem&&Te.chiem({op:K,o:O,rect:Tn,E:s});let it=O.getImageData(0,0,On,si).data,Nt=(A,z)=>{if(!wn(Xs,A,z))return!1;let lt=Math.round(A-Qi),_t=Math.round(z-ts);return lt<0||_t<0||lt>=On||_t>=si||it[(_t*On+lt)*4+3]<60};await Zt();let Ot=(A,z,lt)=>{let _t=A.attributes.position,mt=new pe(z),rt=new pe(lt||z),Jt=[];A.computeBoundingBox();let jt=A.boundingBox.min.y,de=A.boundingBox.max.y;for(let he=0;he<_t.count;he++){let se=mt.clone().lerp(rt,(_t.getY(he)-jt)/(de-jt||1));Jt.push(se.r,se.g,se.b)}return A.setAttribute("color",new we(Jt,3)),A.index?A.toNonIndexed():A},Ht=n?0:1,oe=(A,z,lt,_t)=>{let mt=new Ci(A,Ht),rt=mt.attributes.position;for(let Jt=0;Jt<rt.count;Jt++){let jt=Math.sin(rt.getX(Jt)*9+rt.getZ(Jt)*7)*.09+1;rt.setXYZ(Jt,rt.getX(Jt)*jt+z,rt.getY(Jt)*.85*jt+lt,rt.getZ(Jt)*jt+_t)}return Ot(mt,"#1d351c","#6c8a45")},Me=ii(n?[Ot(new Ke(.12,.2,1.3,3,1,!0).translate(0,.6,0),"#6b5540"),oe(1.5,0,2,0)]:[Ot(new Ke(.12,.2,1.3,5).translate(0,.6,0),"#6b5540"),oe(1.15,0,2.2,0),oe(.85,.7,1.75,.35),oe(.8,-.55,1.8,-.5)]);Me.computeVertexNormals();let be=[];for(let A=0;A<7;A++){let z=A/7*6.283,lt=Math.cos(z),_t=Math.sin(z),mt=new Ye,rt=.28;mt.setAttribute("position",new we([0,3.9,0,lt*1.1-_t*rt,4.15,_t*1.1+lt*rt,lt*1.1+_t*rt,4.15,_t*1.1-lt*rt,lt*1.1-_t*rt,4.15,_t*1.1+lt*rt,lt*2,3.3,_t*2,lt*1.1+_t*rt,4.15,_t*1.1-lt*rt],3)),mt.setAttribute("uv",new we(new Array(12).fill(0),2)),mt.computeVertexNormals(),be.push(Ot(mt,"#3a6330","#7f9d50"))}let xe=ii([Ot(new Ke(.11,.19,4,5).translate(0,2,0),"#8a745a"),...be]),At=[],kt=[],G=(A,z,lt)=>{Nt(A,z)&&At.push([A,z,lt])},It=(A,z,lt,_t)=>{let mt=0;for(let rt=1;rt<A.length;rt++){let Jt=A[rt-1],jt=A[rt],de=Math.hypot(jt[0]-Jt[0],jt[1]-Jt[1]);if(de)for(mt+=de;mt>=lt;mt-=lt){let he=1-(mt-lt)/de,se=-(jt[1]-Jt[1])/de,_e=(jt[0]-Jt[0])/de;_t(Jt[0]+(jt[0]-Jt[0])*he+se*z,Jt[1]+(jt[1]-Jt[1])*he+_e*z,Math.atan2(jt[1]-Jt[1],jt[0]-Jt[0]))}}},Ut=n?1.7:1;for(let[A,z]of a)Se()&&await Zt(),[-1,1].forEach(lt=>It(z,lt*(A/2+2.7),5.4*Ut,(_t,mt)=>G(_t+ye()-.5,mt+ye()-.5,.95+ye()*.55)));It(l,13,6*Ut,(A,z)=>G(A,z,1.1+ye()*.5)),It(l,-13,6*Ut,(A,z)=>G(A,z,1.1+ye()*.5));for(let[A,z]of r){Se()&&await Zt();let lt=[...z,z[0]];[-1,1].forEach(_t=>It(lt,_t*(A==="canal"?5:A==="lagoon"?9:6),8.5*Ut,(mt,rt)=>{Nt(mt,rt)&&(iu[A]?At:kt).push([mt,rt,.95+ye()*.5])}))}let $t=(A,z)=>{let lt=A.map(he=>he[0]),_t=A.map(he=>he[1]),mt=Math.min(...lt),rt=Math.max(...lt),Jt=Math.min(..._t),jt=Math.max(..._t),de=(rt-mt)*(jt-Jt)*z/Ut;for(let he=0;he<de;he++){let se=mt+ye()*(rt-mt),_e=Jt+ye()*(jt-Jt);wn(A,se,_e)&&G(se,_e,.8+ye()*.7)}};for(let A of s.lots)Se()&&await Zt(),$t(A,.017);s.uni&&$t(s.uni,.03),s.house.forEach(A=>{ye()<.7/Ut&&G(A[0]+(ye()-.5)*7,A[1]+(ye()-.5)*7,.5+ye()*.35)});let St=[];await Zt(),Te.cay({add:G,scat:$t,inP:wn,rnd:ye,low:n,tp:At,pp:kt,free:Nt,along:It,roads:a,E:s});let Tt=new sn,Bt=new pe,te=(A,z,lt,_t)=>{let mt=new gn(A,z,lt.length);return lt.forEach((rt,Jt)=>{_t(rt,Jt,mt),Tt.updateMatrix(),mt.setMatrixAt(Jt,Tt.matrix)}),mt.castShadow=!0,mt.receiveShadow=!n,i.add(mt),mt},C=async(A,z,lt,_t)=>{let mt=new gn(A,z,lt.length);for(let rt=0;rt<lt.length;rt++)rt%64===0&&Se()&&await Zt(),_t(lt[rt],rt,mt),Tt.updateMatrix(),mt.setMatrixAt(rt,Tt.matrix);return mt.castShadow=!0,mt.receiveShadow=!n,i.add(mt),mt},T=new ln({vertexColors:!0,side:He}),et=new ln({vertexColors:!0}),Rt=(A,z,lt)=>{Tt.position.set(A[0]-je,0,A[1]-Qe),Tt.rotation.set(0,ye()*6.28,0),Tt.scale.setScalar(A[2]*1.25),lt.setColorAt(z,Bt.setHSL(.17+ye()*.13,.16+ye()*.26,.62+ye()*.32))};await Zt();let xt=await Id(v,$e,je,Qe,n);xt.meshes.forEach(A=>i.add(A)),o.push(...xt.night),xt.palms.forEach(([A,z,lt])=>{(!n||ye()<.6)&&kt.push([A+je,z+Qe,lt])}),await C(Me,et,At,Rt),await C(xe,T,kt,Rt),await Zt();let Et=new $e,Pt=Tn(0,0,0,1,1),pt=Le("#f1e9dc");Et.ring(Pt,0,.62,pt);let yt=Tn(0,0,0,1.12,1.16),Vt=Le("#ffffff");[[0,1],[1,2],[2,3],[3,0]].forEach(([A,z])=>{let lt=yt[A],_t=yt[z],mt=[[-.22,0],[.22,0],[.22,0],[-.22,0]],rt=mt[z],Jt=mt[A],jt=_t[0]-lt[0],de=_t[1]-lt[1],he=Math.hypot(jt,de),se=[-de/he*.6,.8,jt/he*.6];Et.quad([lt[0],.6,lt[1]],[_t[0],.6,_t[1]],[rt[0],1,rt[1]],[Jt[0],1,Jt[1]],se,[0,0,0,0,0,0,0,0],[.999,.999,.999])});let Wt=Et.build(),H=["#9aa3aa","#8b949c","#a9a59d","#b98a72","#7f8a94"],vt=new $e;vt.ring(Pt,0,.62,pt);let Dt=Wt.clone();Dt.setIndex([...Wt.index.array].slice(24));let Xt=new ln({vertexColors:!0,side:He}),ee=(A,z,lt)=>{Tt.position.set(A[0]-je,0,A[1]-Qe),Tt.rotation.set(0,-A[4]*Math.PI/180,0),Tt.scale.set(A[2],5.4*(A[5]||1),A[3]),lt.setColorAt(z,Bt.set(lt.userData.r?A[5]?["#b0674c","#a35a44","#8b949c","#c0b7a8"][ye()*4|0]:H[(A[0]/90+A[1]/120|0)%5]:"#ffffff").multiplyScalar(.92+ye()*.14))};if(s.house.length){let A=[...s.house,...St],z=new gn(vt.build(),Xt,A.length),lt=new gn(Dt,Xt,A.length);lt.userData.r=1;for(let _t of[z,lt]){for(let mt=0;mt<A.length;mt++)mt%64===0&&Se()&&await Zt(),ee(A[mt],mt,_t),Tt.updateMatrix(),_t.setMatrixAt(mt,Tt.matrix);_t.castShadow=!0,_t.receiveShadow=!n,i.add(_t)}}await Zt();let Kt=await su(["#f3efe6","#cfc8ba","#4f6473","#f3efe6"],!1,n),ge=new $e,Lt=new $e,me=new $e,ce=[1,1,1],re=A=>A.map(z=>[z[0]-je,z[1]-Qe]),Ce=(A,z)=>{let lt=A.reduce((_t,mt)=>[_t[0]+mt[0]/A.length,_t[1]+mt[1]/A.length],[0,0]);return A.map(_t=>{let mt=Math.hypot(_t[0]-lt[0],_t[1]-lt[1]);return[lt[0]+(_t[0]-lt[0])*(1-z/mt),lt[1]+(_t[1]-lt[1])*(1-z/mt)]})},qe=[],pn=ly(n),Zs=([A,z,lt,_t,mt=-.72])=>{if(z==="rieng")return;let rt=re(_t),Jt=lt*es*1.15;if(z==="school"||z==="uni"){let jt=z==="uni"?Le("#b9bcbb"):[Le("#e07b3a"),Le("#4a7fb5"),Le("#d9d4c8")][A.length%3],de=rt.reduce((he,se)=>[he[0]+se[0]/4,he[1]+se[1]/4],[0,0]);if(rt.forEach((he,se)=>{if(se===3&&z==="school")return;let _e=rt[(se+1)%4],De=_e[0]-he[0],Re=_e[1]-he[1],Ze=Math.hypot(De,Re),mn=Math.atan2(Re,De),We=(he[0]+_e[0])/2,tn=(he[1]+_e[1])/2,Vn=Math.hypot(de[0]-We,de[1]-tn),Za=Math.min(6.5,Ze*.3);En(ge,Lt,We+(de[0]-We)/Vn*3.6,tn+(de[1]-tn)/Vn*3.6,mn,Ze-5,Za,0,Jt,ce,jt)}),A==="VinUni"){let he=Le("#f7f3ea"),se=Le("#cfd0cb");[[17,0,11],[13,11,15],[9.5,15,23],[7,23,29],[4.6,29,34]].forEach(([_e,De,Re])=>{En(_e>9?ge:Lt,Lt,de[0],de[1],.5,_e,_e,De,Re,_e>9?ce:he,se),En(Lt,Lt,de[0],de[1],.5,_e+.8,_e+.8,Re-.5,Re,he,se)}),qe.push(["cone",de[0],39,de[1],2.2,10,"#f3ead6"],["cone",de[0],45.5,de[1],.7,5,"#e0b04a"])}}else if(z==="park")pn.add(rt,A);else if(z==="office"){let jt=(se,_e,De)=>[se[0]+(_e[0]-se[0])*De,se[1]+(_e[1]-se[1])*De],de=[rt[0],jt(rt[0],rt[1],.5),jt(rt[3],rt[2],.5),rt[3]],he=[jt(rt[0],rt[1],.56),rt[1],rt[2],jt(rt[3],rt[2],.56)];[[de,Jt],[he,Jt*.8]].forEach(([se,_e])=>{me.ring(se,0,_e,ce,12,12),Lt.cap(se,_e,Le("#8fa6b5")),me.ring(Ce(se,1.6),_e,_e+3.5,ce,12,12),Lt.cap(Ce(se,1.6),_e+3.5,Le("#b9cbd6"))})}else if(z==="mall")Lt.ring(rt,0,Jt*.72,Le("#f6f3ec")),me.ring(Ce(rt,2.5),Jt*.72,Jt,ce),Lt.cap(rt,Jt*.72,Le("#dcd8cd")),Lt.cap(Ce(rt,2.5),Jt,Le("#e9ecec")),qe.push(["vault",(rt[0][0]+rt[2][0])/2,Jt,(rt[0][1]+rt[2][1])/2,50,12,mt]);else{if(z==="shop"||z==="med"){let jt=rt,de=(se,_e)=>[0,1].map(De=>(jt[0][De]*(1-se)+jt[1][De]*se)*(1-_e)+(jt[3][De]*(1-se)+jt[2][De]*se)*_e),he=Math.atan2(jt[1][1]-jt[0][1],jt[1][0]-jt[0][0]);for(let se=0;se<9;se++){let _e=de(.16+se%3*.34,.18+(se/3|0)*.32),De=se%4===1;En(Lt,Lt,_e[0],_e[1],he,6+ye()*5,4+ye()*3,Jt,Jt+(De?.5:1.8),Le(De?"#7fb35a":"#e9e6de"),Le(De?"#7fb35a":se%3?"#4f86ad":"#f3f1ea"))}}ge.ring(rt,0,Jt),Lt.cap(rt,Jt,Le(z==="shop"?"#a9b0b3":"#d9d4c8"))}};for(let A of s.bl)Se()&&await Zt(),Zs(A);await Zt();let ss=yn(n,{map:Kt.map,roughnessMap:Kt.rough,roughness:1,vertexColors:!0,emissive:16777215,emissiveMap:Kt.dim,emissiveIntensity:0}),Js=yn(n,{vertexColors:!0,roughness:.8}),[Ts,Dn]=Bn(128,128),Nn=yn(n,{map:(()=>{for(let A=0;A<8;A++)for(let z=0;z<8;z++)Dn.fillStyle=["#3f78a6","#2f6592","#5590bb","#285a86"][ye()*4|0],Dn.fillRect(A*16,z*16,16,16),Dn.fillStyle="rgba(205,225,238,.5)",Dn.fillRect(A*16,z*16,16,2),Dn.fillRect(A*16,z*16,1.5,16);return Ln(Ts,1)})(),roughness:.1,metalness:.5,emissive:16777215,emissiveMap:(()=>{let[A,z]=Bn(128,128);z.fillStyle="#0b1626",z.fillRect(0,0,128,128);for(let lt=0;lt<64;lt++)ye()<.3&&(z.fillStyle=ye()<.7?"#ffcf86":"#cfe3ff",z.fillRect(lt%8*16+2,(lt>>3)*16+4,12,8));return Ln(A,1)})(),emissiveIntensity:0});o.push([ss,"emissiveIntensity",0,1.2],[Nn,"emissiveIntensity",0,.8]);for(let[A,z]of[[ge,ss],[Lt,Js],[me,Nn]]){Se()&&await Zt();let lt=new le(A.build(),z);lt.castShadow=lt.receiveShadow=!0,i.add(lt)}Se()&&await Zt(),pn.build().forEach(A=>i.add(A)),o.push(...pn.night);let rs=yn(n,{color:6737872,roughness:.12,metalness:.3,side:He});qe.forEach(A=>{let z;A[0]==="cone"?(z=new le(new xn(A[4],A[5],4),new ln({color:A[6]})),z.position.set(A[1],A[2],A[3]),z.rotation.y=.5+Math.PI/4):(z=new le(new Ke(1,1,1,18,1,!1,0,Math.PI),rs),z.scale.set(A[5]*.35,A[4],A[5]/2),z.rotation.set(0,A[6],Math.PI/2,"YXZ"),z.position.set(A[1],A[2],A[3])),z.castShadow=!0,i.add(z)}),await Zt();let as=[];[...a.filter(A=>A[0]>=5),[16,l],[16,l]].forEach(([A,z])=>[-1,1].forEach(lt=>It(z,lt*A*.27,13,(_t,mt,rt)=>{ye()<.55&&wn(Xs,_t,mt)&&as.push([_t,mt,rt])})));let gi=ii([new Ke(.71,.71,.5,4,1).rotateY(Math.PI/4).scale(1.6,1,.75).translate(0,.45,0),new Ke(.5,.66,.42,4,1).rotateY(Math.PI/4).scale(1,1,.75).translate(-.1,.9,0)]);te(gi,yn(n,{roughness:.4}),as,(A,z,lt)=>{Tt.position.set(A[0]-je,0,A[1]-Qe),Tt.rotation.set(0,-A[2],0),Tt.scale.setScalar(1),lt.setColorAt(z,Bt.set(["#f4f4f2","#2b2f33","#a8adb0","#b23a32","#2f5f93","#e8e6df"][ye()*6|0]))}),await Zt();{let A=Te.thuyen.map((z,lt)=>[...z,lt*1.7]);te(ii([new Ke(.9,.5,.8,6).scale(2.2,1,1),new xn(1.5,5,3).scale(1,1,.12).translate(0,3,0)]),yn(n,{roughness:.5}),A,(z,lt,_t)=>{Tt.position.set(z[0]-je,.5,z[1]-Qe),Tt.rotation.set(0,z[2],0),Tt.scale.setScalar(1.15),_t.setColorAt(lt,Bt.set(["#ffffff","#ffd23f","#ff7f50","#ffffff"][lt%4]))})}let Gn=[];r.forEach(([A,z])=>{iu[A]||A==="pearl"||(It([...z,z[0]],A==="lagoon"?5.5:3,A==="lagoon"?8:16,(lt,_t)=>{!wn(z,lt,_t)&&wn(Xs,lt,_t)&&Gn.push([lt,_t])}),It([...z,z[0]],A==="lagoon"?-5.5:-3,A==="lagoon"?8:16,(lt,_t)=>{!wn(z,lt,_t)&&wn(Xs,lt,_t)&&Gn.push([lt,_t])}))}),te(ii([Ot(new xn(1.35,.9,8).translate(0,1.9,0),"#8a6a40","#c79f62"),Ot(new Ke(.09,.09,1.6,4).translate(0,.8,0),"#7a5f40")]),et,Gn,(A,z,lt)=>{Tt.position.set(A[0]-je,.15,A[1]-Qe),Tt.rotation.set(0,ye()*6,0),Tt.scale.setScalar(.9+ye()*.35),lt.setColorAt(z,Bt.set("#ffffff"))}),await Zt(),Te.rieng&&await Te.rieng({S:i,water:r,instA:C,mat:yn,low:n,night:o,Geo:$e,col:Le,box:En,rect:Tn,tex:Ln,mkc:Bn,rnd:ye,E:s,along:It,inst:te,spline:qs,vm:et,o3:Tt,cT:Bt,free:Nt,tree:Me}),await Zt();let ti=[],Bi=(A,z,lt)=>wn(Xs,A,z)&&ti.push(A-je,lt,z-Qe);a.forEach(([A,z,lt])=>lt||It(z,A/2+1.4,n?13:8.5,(_t,mt)=>Bi(_t,mt,3.2))),[-10,10].forEach(A=>It(l,A,13,(z,lt)=>Bi(z,lt,4))),r.forEach(([A,z])=>{iu[A]||[-7,7].forEach(lt=>It([...z,z[0]],lt,A==="lagoon"?7:10,(_t,mt)=>{wn(z,_t,mt)||Bi(_t,mt,1.6)}))}),xt.lamps.forEach(([A,z,lt])=>ti.push(A,lt,z));let[_i,B]=Bn(64,64),st=B.createRadialGradient(32,32,0,32,32,32);[[0,"rgba(255,244,214,1)"],[.14,"rgba(255,214,140,.9)"],[.4,"rgba(255,160,60,.28)"],[1,"rgba(255,140,40,0)"]].forEach(A=>st.addColorStop(...A)),B.fillStyle=st,B.fillRect(0,0,64,64);let gt=new Ye;gt.setAttribute("position",new we(ti,3));let Ft=new Ai({map:Ln(_i),size:n?40:30,transparent:!0,opacity:0,depthWrite:!1,blending:ui,fog:!1}),zt=new Yi(gt,Ft);zt.renderOrder=6,zt.frustumCulled=!1,i.add(zt),o.push([Ft,"opacity",0,.85]),await Zt();let fe=async(A,z)=>{let[lt,_t]=Bn(2048,1024),mt=_t.createLinearGradient(0,0,0,1024);A.forEach(([de,he])=>mt.addColorStop(de,he)),_t.fillStyle=mt,_t.fillRect(0,0,2048,1024);let rt=(de,he,se,_e,De,Re)=>{for(let Ze of[de,de-2048,de+2048]){if(Ze+se<0||Ze-se>2048)continue;_t.save(),_t.translate(Ze,he),_t.scale(1,_e);let mn=_t.createRadialGradient(0,0,0,0,0,se);mn.addColorStop(0,`rgba(${De},${Re})`),mn.addColorStop(1,`rgba(${De},0)`),_t.fillStyle=mn,_t.fillRect(-se,-se,2*se,2*se),_t.restore()}};if(((de,he,se,_e)=>rt(de,he,se,.7,z?"255,244,214":"255,170,90",_e))(600,z?380:505,420,z?.5:.45),z)for(let de=0;de<44;de++){Se()&&await Zt();let he=ye()*2048,se=395+ye()*88,_e=.35+(490-se)/130;for(let De=0;De<16;De++){let Re=ye()-.5;rt(he+Re*150*_e,se-(1-Re*Re*4)*ye()*26*_e,(9+ye()*17)*_e,.75,"255,255,255",.3)}rt(he,se+5*_e,62*_e,.16,"150,172,196",.22)}else for(let de=0;de<70;de++){Se()&&await Zt();let he=ye()*2048,se=300+ye()*190;for(let _e=0;_e<7;_e++)rt(he+(ye()-.5)*260,se+(ye()-.5)*16,60+ye()*90,.13,["120,130,175","170,140,160","90,105,155","210,160,140"][ye()*4|0],.1)}let jt=Ln(lt);return jt.wrapS=Xi,jt},Fe=await fe([[0,"#1f66b4"],[.34,"#3f8fd6"],[.43,"#7fbbea"],[.485,"#d6e8f2"],[.5,"#f3ead8"],[1,"#b9c7a6"]],1),w=await fe([[0,"#0a1230"],[.25,"#14234c"],[.4,"#16254e"],[.455,"#243566"],[.482,"#4d5682"],[.499,"#bd8870"],[.506,"#46506f"],[1,"#141d38"]]);await Zt();let q=new Ii(4200,32,24),dt=new le(q,new Sn({map:Fe,side:hn,fog:!1,toneMapped:!1,depthWrite:!1})),ht=new le(q,new Sn({map:w,side:hn,fog:!1,toneMapped:!1,transparent:!0,opacity:0,depthWrite:!1}));dt.renderOrder=-2,ht.renderOrder=-1,i.add(dt,ht),o.push([ht.material,"opacity",0,1]);for(let A of[dt,ht])await Zt(),t.initTexture(A.material.map);await Zt();let ct=new us;ct.add(new le(q,dt.material));let Gt=new Dr(t),ne=Gt.fromScene(ct,0,1,9e3).texture;await Zt();let at=new us,Mt=new Sn({map:ht.material.map,side:hn});at.add(new le(q,Mt));let Ct=Gt.fromScene(at,0,1,9e3).texture;Gt.dispose(),i.environment=ne;let[qt,ie]=Bn(128,128),Yt=ie.createRadialGradient(64,64,0,64,64,64);return[[0,"rgba(255,190,80,.95)"],[.45,"rgba(255,170,60,.5)"],[1,"rgba(255,150,40,0)"]].forEach(A=>Yt.addColorStop(...A)),ie.fillStyle=Yt,ie.fillRect(0,0,128,128),{night:o,halo:Ln(qt),e1:ne,e2:Ct,water:ft,trees:At.length+kt.length}}var ue=i=>document.querySelector(i),Vr=i=>[...document.querySelectorAll(i)],zn=(i,t=1)=>i.toFixed(t).replace(".",","),ze=i=>String(i).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),kr=Te.TYPES,cy=Object.keys(kr).filter(i=>i!=="a"),ip=i=>{let t=i.filter(n=>n.th).length,e=i.length-t;return[e||!t?e+" t\xF2a":"",t?t+" khu th\u1EA5p t\u1EA7ng":""].filter(Boolean).join(" v\xE0 ")},ri=matchMedia("(prefers-reduced-motion: reduce)").matches,bt={type:"a",lo:null,hi:null,view:!1,vc:[],sel:null,dusk:null},Be,Ue=null;fetch("data.json").then(i=>{if(!i.ok)throw 0;return i.json()}).then(async i=>{Be=i,Be.by=Object.fromEntries(Be.t.map(s=>[s.k,s])),_y(),ns();try{Ue=await vy(),ue("#stage").classList.add("ready"),Ue.sync()}catch{ue("#stage").classList.add("nogl"),ue("#stage-msg").textContent="Tr\xECnh duy\u1EC7t n\xE0y kh\xF4ng m\u1EDF \u0111\u01B0\u1EE3c b\u1EA3n \u0111\u1ED3 3D. B\u1ED9 l\u1ECDc v\xE0 danh s\xE1ch t\xF2a b\xEAn d\u01B0\u1EDBi v\u1EABn d\xF9ng b\xECnh th\u01B0\u1EDDng."}let t=new URLSearchParams(location.search),e=t.get("toa"),n=t.get("goc");e&&Be.by[e]&&$a(e,!0),n&&Ue?Ue.view(n):e&&Be.by[e]&&Ue&&Ue.canh(e,t.get("canh"))}).catch(()=>{ue("#stage-msg").textContent="Ch\u01B0a t\u1EA3i \u0111\u01B0\u1EE3c d\u1EEF li\u1EC7u b\u1EA3n \u0111\u1ED3. Anh/Ch\u1ECB th\u1EED t\u1EA3i l\u1EA1i trang, ho\u1EB7c xem b\u1EA3ng gi\xE1 theo t\xF2a b\xEAn d\u01B0\u1EDBi."});var $s=i=>i.p[bt.type],kn=()=>bt.lo!=null||bt.hi!=null||bt.view,Ys=()=>bt.dusk??kn(),rp=i=>(bt.lo==null||i>=bt.lo)&&(bt.hi==null||i<=bt.hi),ap=i=>i[1]==="k"?(bt.lo==null||i[4]>=bt.lo)&&(bt.hi==null||i[3]<=bt.hi):rp(i[0]),Wr=["b\u1EAFc","\u0111\xF4ng b\u1EAFc","\u0111\xF4ng","\u0111\xF4ng nam","nam","t\xE2y nam","t\xE2y","t\xE2y b\u1EAFc"],hy=["","nh\xECn xa","nh\xECn r\xF5","nh\xECn g\u1EA7n"],op=["eco","boi","cv"],Hr=(i,t)=>i.vl.find(e=>e[0]===t),Ya=i=>Be.vc.find(t=>t[0]===i),hc=i=>i.length>1?i.slice(0,-1).join(", ")+" v\xE0 "+i[i.length-1]:i[0]||"",uy=i=>/^(Hồ|Công|Pháo|Bể|Nhánh|Biển|Kênh|Sông|Vườn|Khuôn|Điểm) /.test(i)?i[0].toLowerCase()+i.slice(1):i,lp=i=>i[0].toUpperCase()+i.slice(1),lu=i=>uy(Ya(i)[2]||Ya(i)[1]),cu=i=>i<5?"g\u1EA7n nh\u01B0 m\u1ECDi t\u1EA7ng":"t\u1EEB kho\u1EA3ng t\u1EA7ng "+i,cp=i=>i?i<15?", ngay s\xE1t":`, c\xE1ch kho\u1EA3ng ${i<995?Math.round(i/10)*10+" m":zn(i/1e3)+" km"}`:"",fy=i=>i?". T\u1EEB xa th\u1EA5y th\xE1p tr\u01B0\u1EE3t, m\xE1i v\xF2m tr\u01B0\u1EDBc; m\u1EB7t h\u1ED3 "+(i>90?"g\u1EA7n nh\u01B0 b\u1ECB m\xE1i nh\xE0 ph\xEDa tr\u01B0\u1EDBc che":"ch\u1EC9 l\u1ED9 m\u1ED9t ph\u1EA7n, t\u1EEB kho\u1EA3ng t\u1EA7ng "+i):"",hp=i=>(typeof i[3]=="string"?i[3]:i[3].map(([t,e])=>`m\u1EB7t ${hc(t.map(n=>Wr[n]))} ${cu(e)}`).join("; "))+cp(i[2])+fy(i[5]),ru=" L\u1ECBch b\u1EAFn ph\xE1o hoa \u0111\u1ED5i theo t\u1EEBng \u0111\u1EE3t, n\xEAn h\u1ECFi l\u1EA1i tr\u01B0\u1EDBc khi \u0111i xem.",dy={eco:" \u0110\u1EB9p nh\u1EA5t l\xFAc l\xEAn \u0111\xE8n, tr\u1EDDi m\xF9 th\xEC kh\xF3 th\u1EA5y.",phao:ru,phao2:ru,phao3:ru},cc=i=>/^phao\d?$/.test(i),py={phao2:10},up={1:["qua khe"," Ch\u1EC9 th\u1EA5y qua khe gi\u1EEFa c\xE1c t\xF2a, ch\u1ED7 b\u1EAFn l\u1EC7ch v\xE0i ch\u1EE5c m\xE9t l\xE0 khu\u1EA5t."],2:["s\u1EAFp b\u1ECB che"," T\xF2a v\u0103n ph\xF2ng \u0111ang x\xE2y s\xE1t \u0111i\u1EC3m b\u1EAFn, l\xEAn cao l\xE0 che m\u1EA5t h\u01B0\u1EDBng n\xE0y."],3:[""," T\xF2a v\u0103n ph\xF2ng \u0111ang x\xE2y s\xE1t \u0111i\u1EC3m b\u1EAFn, l\xEAn cao l\xE0 che m\u1EB7t \u0111\xF4ng b\u1EAFc."]},fp=i=>i[6]&&up[i[6]][0]||hy[i[1]],au=(i,t,e)=>{let n=Hr(i,t),s=n&&typeof n[3]!="string"&&n[3].find(r=>r[0].includes(e));return s?s[1]:99},dp=(i,t)=>Wr.map((e,n)=>[n,Math.max(...t.map(s=>au(i,s,n)))]).sort((e,n)=>e[1]-n[1]).find(e=>e[1]<99),my=i=>{let t=i.vl.map(e=>e[0]).filter(e=>!op.includes(e));return Wr.map((e,n)=>{let s=t.filter(r=>au(i,r,n)<99);return{i:n,L:s,n:Math.max(0,...s.map(r=>au(i,r,n)))}}).sort((e,n)=>n.L.length-e.L.length||e.n-n.n)[0]},pp=i=>!bt.view||(bt.vc.length?bt.vc.every(t=>Hr(i,t)):i.vr===2),mp=i=>{let t=$s(i);return t?ap(t):bt.lo==null&&bt.hi==null&&(!i.th||bt.type==="a")},gp=i=>mp(i)&&pp(i),gy=i=>i.l.filter(([t,e])=>(bt.type==="a"||String(e)===bt.type)&&rp(t)).length,sp=i=>zn(i,i%1?1:0),is=i=>i?i[1]==="k"?(i[3]===i[4]?"":sp(i[3])+"\u2013")+sp(i[4])+" t\u1EF7":(i[1]==="o"?"":"\u2248")+zn(i[0])+" t\u1EF7":"ch\u01B0a c\xF3 gi\xE1";function ou(){let i=bt.lo,t=bt.hi,e=n=>zn(n,n%1?1:0);return i==null&&t==null?"":i==null?`d\u01B0\u1EDBi ${e(t)} t\u1EF7`:t==null?`t\u1EEB ${e(i)} t\u1EF7`:`${e(i)}\u2013${e(t)} t\u1EF7`}function _y(){let i=ue("#amdlg");ue("#amx").onclick=()=>i.close(),i.addEventListener("click",s=>{s.target===i&&i.close()}),i.addEventListener("click",s=>{performance.now()-xp<450&&(s.stopPropagation(),s.preventDefault())},!0),ue("#amprev").onclick=()=>Gr(zr-1),ue("#amnext").onclick=()=>Gr(zr+1),ue("#amsee").onclick=()=>{i.close(),ue("#stage").scrollIntoView({block:"center",behavior:ri?"auto":"smooth"}),bt.amk=zr,Ue.mode("am"),Ue.see(zr)},Vr("[data-type]").forEach(s=>s.onclick=()=>{bt.type=s.dataset.type,ns()}),Vr("[data-r]").forEach(s=>s.onclick=()=>{let r=s.getAttribute("aria-pressed")==="true",[a,l]=s.dataset.r.split("-");bt.lo=r||!a?null:+a,bt.hi=r||!l?null:+l,ue("#lo").value=bt.lo??"",ue("#hi").value=bt.hi??"",ns()});let t=s=>{let r=parseFloat(String(s).replace(",","."));return r>0?r:null},e=()=>{bt.lo=t(ue("#lo").value),bt.hi=t(ue("#hi").value),bt.lo!=null&&bt.hi!=null&&bt.lo>bt.hi&&([bt.lo,bt.hi]=[bt.hi,bt.lo]),ns()},n;["lo","hi"].forEach(s=>ue("#"+s).oninput=()=>{clearTimeout(n),n=setTimeout(e,350)}),ue("#fview").onchange=s=>{bt.view=s.target.checked,bt.vc=[],ns()},ue("#vcs").innerHTML=Be.vc.map(([s,r,a])=>`<button type="button" class="fc" data-vc="${s}">${ze(a||r)} <small></small></button>`).join(""),Vr("[data-vc]").forEach(s=>s.onclick=()=>{let r=s.dataset.vc;bt.vc=bt.vc.includes(r)?bt.vc.filter(a=>a!==r):[...bt.vc,r],ns()}),ue("#reset").onclick=()=>{bt.type="a",bt.lo=bt.hi=bt.dusk=null,bt.view=!1,bt.vc=[],ue("#lo").value=ue("#hi").value="",ue("#fview").checked=!1,ns(),Ue&&Ue.home()},document.addEventListener("click",s=>{let r=s.target.closest("[data-am]");if(r){Gr(+r.dataset.am);return}let a=s.target.closest("[data-toa]");if(a){ue("#amdlg").open&&ue("#amdlg").close(),s.preventDefault(),$a(a.dataset.toa,!0),a.closest(".belowmap")&&ue("#ban-do").scrollIntoView({behavior:ri?"auto":"smooth"});return}let l=s.target.closest("[data-goc]");if(l&&Ue){Ue.view(l.dataset.goc);let u=ue("#stage").getBoundingClientRect();(u.top<0||u.bottom>innerHeight)&&ue("#stage").scrollIntoView({block:"center",behavior:ri?"auto":"smooth"});return}let o=s.target.closest("[data-canh]");if(o&&Ue){o.dataset.tu!==bt.sel&&$a(o.dataset.tu,!1),Ue.canh(o.dataset.tu,o.dataset.canh);let u=ue("#stage").getBoundingClientRect();(u.top<0||u.bottom>innerHeight)&&ue("#stage").scrollIntoView({block:"center",behavior:ri?"auto":"smooth"});return}let h=s.target.closest("[data-loc]");if(h){bt.view=!0,bt.vc=[h.dataset.loc],ue("#fview").checked=!0,bt.sel&&(bt.sel=null),ns(),Ue&&Ue.home(),ue("#ban-do").scrollIntoView({behavior:ri?"auto":"smooth"});return}let c=s.target.closest("[data-settype]");if(c){bt.type=c.dataset.settype,ns();return}let m=s.target.closest("[data-xe]");if(m){Gr(+m.dataset.xe);return}let f=s.target.closest("[data-ask]");if(f){let u=document.querySelector('[name="ghi-chu"]');u&&(u.value="Quan t\xE2m "+(Be.by[f.dataset.ask].th?"":"t\xF2a ")+Be.by[f.dataset.ask].n+(ou()?", t\u1EA7m ti\u1EC1n "+ou():"")+(bt.type!=="a"?", "+kr[bt.type]:""))}s.target.closest("#pclose")&&(bt.sel=null,hu(),Ue&&Ue.sync(),matchMedia("(max-width: 1000px)").matches&&ue("#stage").scrollIntoView({block:"center",behavior:ri?"auto":"smooth"}))}),ue("#mini").onclick=()=>ue("#panel").scrollIntoView({behavior:ri?"auto":"smooth",block:"start"})}function ns(){Vr("[data-type]").forEach(l=>l.setAttribute("aria-pressed",l.dataset.type===bt.type)),Vr("[data-r]").forEach(l=>{let[o,h]=l.dataset.r.split("-");l.setAttribute("aria-pressed",(o?+o:null)===bt.lo&&(h?+h:null)===bt.hi)});let i=l=>{let o=$s(l);return o?o[1]==="k"?o[3]:o[0]:99},t=l=>Math.min(...bt.vc.map(o=>Hr(l,o)[1]))+(bt.vc.length>1&&dp(l,bt.vc)?9:0),e=Be.t.filter(gp).sort((l,o)=>(bt.vc.length?t(o)-t(l):0)||i(l)-i(o));ue("#fvc").hidden=!bt.view,bt.view&&Vr("[data-vc]").forEach(l=>{let o=l.dataset.vc,h=bt.vc.includes(o),c=h?bt.vc:[...bt.vc,o],m=Be.t.filter(f=>mp(f)&&c.every(u=>Hr(f,u))).length;l.setAttribute("aria-pressed",h),l.disabled=!m&&!h,l.lastElementChild.textContent=m});let n=kn(),s=ou();n&&(bt.nk||bt.am)&&Ue&&Ue.mode("apt");let r=Be.t.filter(l=>l.p[bt.type]||bt.type==="a");ue("#count").innerHTML=n?`<b>${Te.khu2?ip(e):e.length+"/"+Be.t.length+" t\xF2a"}</b> ph\xF9 h\u1EE3p: ${[s&&Te.gia+" "+kr[bt.type]+" "+s,bt.vc.length?"nh\xECn ra "+hc(bt.vc.map(lu)):bt.view&&"c\xF3 m\u1EB7t nh\xECn g\u1EA7n ho\u1EB7c nh\xECn r\xF5 c\u1EA3nh \u0111\u1EB9p"].filter(Boolean).join(", ")}${bt.view&&!bt.vc.length?". Ch\u1ECDn c\u1EA3nh \u1EDF tr\xEAn \u0111\u1EC3 l\u1ECDc k\u1EF9 h\u01A1n, t\xEDnh c\u1EA3 n\u01A1i nh\xECn xa.":""}`:`<b>${ip(Te.khu2?r:Be.t)}</b>, \u0111ang xem ${Te.gia} ${kr[bt.type]}`;let a="";if(s&&e.length<8){let l=cy.filter(o=>o!==bt.type).map(o=>[o,Be.t.filter(h=>h.p[o]&&ap(h.p[o])&&pp(h)).length]).filter(o=>o[1]);l.length?a=(e.length?"Mu\u1ED1n th\xEAm l\u1EF1a ch\u1ECDn? ":`Kh\xF4ng ${Te.dv} n\xE0o c\xF3 ${Te.gia} ${kr[bt.type]} ${s}. `)+`V\u1EDBi t\u1EA7m n\xE0y, th\u1EED xem: ${l.map(([o,h])=>`<button type="button" class="lk" data-settype="${o}">${kr[o]} (${h} ${Te.dv})</button>`).join(" ")}`:e.length||(a="Ch\u01B0a c\xF3 t\xF2a n\xE0o kh\u1EDBp. Anh/Ch\u1ECB n\u1EDBi kho\u1EA3ng gi\xE1 ho\u1EB7c b\u1ECF l\u1ECDc h\u01B0\u1EDBng nh\xECn.")}ue("#hint").innerHTML=a,ue("#hint").hidden=!a,ue("#list").innerHTML=n?e.map(l=>{let o=$s(l),h=s?gy(l):0;return`<li><button type="button" data-toa="${l.k}"><b>${ze(l.n)}</b><span class="lp">${is(o)}</span><small>${ze(Be.z[l.z].e||Be.z[l.z].n)}${s?` \xB7 ${l.l.length?h+" tin rao trong t\u1EA7m":o&&o[1]==="k"?"kho\u1EA3ng tham kh\u1EA3o":"ch\u01B0a c\xF3 tin ri\xEAng"}`:""}</small>${bt.view?`<small class="lv">${ze(xy(l))}</small>`:""}</button></li>`}).join(""):"",ue("#listbox h2").textContent=`${Te.khu2?"N\u01A1i":"T\xF2a"} ph\xF9 h\u1EE3p, ${bt.vc.length?"nh\xECn g\u1EA7n x\u1EBFp tr\u01B0\u1EDBc":"gi\xE1 t\u1EEB th\u1EA5p \u0111\u1EBFn cao"}`,ue("#listbox").hidden=!n||!e.length,hu(),Ue&&Ue.sync()}function xy(i){if(bt.vc.length>1){let e=dp(i,bt.vc);return e?`M\u1EB7t ${Wr[e[0]]} th\u1EA5y c\u1EA3 ${bt.vc.length} c\u1EA3nh, ${cu(e[1])}`:i.th?"M\u1ED7i c\u1EA3nh \u1EDF m\u1ED9t d\xE3y kh\xE1c nhau":"M\u1ED7i c\u1EA3nh \u1EDF m\u1ED9t m\u1EB7t kh\xE1c nhau c\u1EE7a t\xF2a"}let t=bt.vc.length&&Hr(i,bt.vc[0]);return t?lp((t[1]?fp(t)+", ":"")+hp(t)):"Th\u1EA5y "+hc(i.vl.filter(e=>e[1]>1&&!op.includes(e[0])).map(e=>lu(e[0])))}function $a(i,t){bt.sel=i,hu(),Ue&&(Ue.sync(),t&&Ue.fly(i))}function hu(){let i=ue("#panel"),t=Be.by[bt.sel],e=ue("#mini");if(e.hidden=!t,i.parentNode.classList.toggle("co-toa",!!t),!t){i.innerHTML=ue("#ptpl").innerHTML;return}let n=Be.z[t.z],s=$s(t);e.innerHTML=`<b>${ze(t.n)}</b> ${is(s)} <span>Xem \u01B0u, nh\u01B0\u1EE3c \u0111i\u1EC3m \u2193</span>`;let r=Te.chung(n),a=(M,g)=>{let d=t.p[M];return d?d[1]==="k"?`<tr${M===bt.type?' class="on"':""}><th>${g}</th><td><b>${is(d)}</b></td><td><small>${ze(d[5]||"kho\u1EA3ng tham kh\u1EA3o")}</small></td></tr>`:`<tr${M===bt.type?' class="on"':""}><th>${g}</th><td><b>${is(d)}</b></td><td>${zn(d[3])===zn(d[4])?zn(d[3]):zn(d[3])+"\u2013"+zn(d[4])} t\u1EF7<small>${d[1]==="o"?d[2]+" tin c\u1EE7a t\xF2a":d[2]+" tin "+r}</small></td></tr>`:`<tr><th>${g}</th><td colspan="2">Ch\u01B0a c\xF3 d\u1EEF li\u1EC7u</td></tr>`},l=(M,g)=>{let d=t.p[M];return d?`<tr${M===bt.type?' class="on"':""}><th>${g}</th><td colspan="2"><b>${is(d)}</b><small>${ze(d[5]||"")}</small></td></tr>`:""},o=M=>"<ul>"+M.map(g=>`<li>${ze(g)}</li>`).join("")+"</ul>",h=M=>Math.max(1,Math.round(M*75/1e3/20*60)),c=Object.entries(t.w).sort((M,g)=>M[1]-g[1]).map(([M,g])=>`<li><span>${M}</span><b>${g<=15?`${g} ph\xFAt \u0111i b\u1ED9`:`${h(g)} ph\xFAt \u0111i xe`}</b></li>`).join(""),m=t.th?null:my(t),f=m&&m.L.length>1?`M\u1EB7t ${Wr[m.i]}, ${cu(m.n)}, th\u1EA5y c\xF9ng l\xFAc ${ze(hc(m.L.map(lu)))}.`:"",u=t.p.a&&t.p.a[1]==="o",p=Be.am.map((M,g)=>[g,M.xe&&!M.cho?_p(t,M):1e9]).sort((M,g)=>M[1]-g[1])[0];i.innerHTML=`<div class="ph1"><div><p class="eyebrow">${ze(n.e||n.n)}</p><h2>${ze(t.n)}</h2></div><button type="button" id="pclose" aria-label="\u0110\xF3ng">\xD7</button></div>
  <p class="pmeta">${t.mo?ze(t.mo):`${t.f} t\u1EA7ng${t.u?` \xB7 ${t.u.toLocaleString("vi-VN")} c\u0103n`:""}`} \xB7 ${ze(n.h)}</p>
  ${t.ap?`<p class="warn">${ze(typeof t.ap=="string"?t.ap:"V\u1ECB tr\xED t\xF2a n\xE0y tr\xEAn b\u1EA3n \u0111\u1ED3 l\xE0 g\u1EA7n \u0111\xFAng: t\xE0i li\u1EC7u em c\xF3 ch\u1EC9 r\xF5 l\xF4 \u0111\u1EA5t, ch\u01B0a r\xF5 t\xF2a n\xE0o \u0111\u1EE9ng tr\u01B0\u1EDBc, t\xF2a n\xE0o \u0111\u1EE9ng sau.")}</p>`:""}
  ${t.th?`<table class="ptab ptk"><caption>Kho\u1EA3ng ${Te.gia}</caption><tbody>${Te.HANGTT.map(M=>l(...M)).join("")}</tbody></table>`:`<table class="ptab"><caption>${t.p.a&&t.p.a[1]==="k"?"M\u1EE9c gi\xE1 d\u1EF1 ki\u1EBFn":"Gi\xE1 rao trung b\xECnh"}</caption><tbody>${Te.HANG.map(M=>a(...M)).join("")}</tbody></table>`}
  ${n.gia?`<p class="warn">${ze(n.gia)}</p>`:u||t.th?"":t.p.a?`<p class="warn">D\u1EA5u \u2248: t\xF2a n\xE0y qu\xE1 \xEDt tin rao n\xEAn d\xF9ng s\u1ED1 c\u1EE7a ${r}.</p>`:'<p class="warn">Ch\u1EE7 \u0111\u1EA7u t\u01B0 ch\u01B0a c\xF4ng b\u1ED1 t\xEAn t\xF2a n\xE0y n\xEAn em ch\u01B0a g\u1EAFn gi\xE1.</p>'}
  <h3>${t.th?"V\u1ECB tr\xED":"H\u01B0\u1EDBng nh\xECn"} ${t.vr===2?'<span class="tag2">H\u01B0\u1EDBng \u0111\u1EB9p</span>':""}</h3><p>${ze(t.v)}${t.th?"":` <small>${t.vs==="r"?"Theo ghi ch\xFA trong tin rao.":"Suy t\u1EEB v\u1ECB tr\xED tr\xEAn b\u1EA3n \u0111\u1ED3, ch\u01B0a ki\u1EC3m t\u1EA1i c\u0103n."}</small>`}</p>
  ${t.vl.length?`<h3>C\u1EA3nh nh\xECn th\u1EA5y${t.th?"":", theo m\u1EB7t v\xE0 t\u1EA7ng"}</h3>${f?`<p class="nc">${f}</p>`:""}<ul class="vls">${t.vl.map((M,g)=>`<li><b>${ze(Ya(M[0])[1])}</b>${M[1]?` <span class="muc m${M[1]}">${fp(M)}</span>`:""}<span class="vx">${ze(lp(hp(M)))}.${M[6]?up[M[6]][1]:""}${cc(M[0])&&t.vl.slice(0,g).some(d=>cc(d[0]))?"":dy[M[0]]||""}${M[4]?` <button type="button" class="lk" data-canh="${M[0]}" data-tu="${t.k}" aria-label="Xem th\u1EED t\u1EEB ban c\xF4ng: ${ze(Ya(M[0])[1])}">Xem th\u1EED</button>`:""}</span></li>`).join("")}</ul><p class="tiny">Em t\xEDnh t\u1EEB v\u1ECB tr\xED v\xE0 chi\u1EC1u cao nh\xE0 tr\xEAn b\u1EA3n \u0111\u1ED3, c\xF3 th\u1EC3 l\u1EC7ch v\xE0i t\u1EA7ng. C\xE2y l\u1EDBn ho\u1EB7c nh\xE0 x\xE2y sau c\xF3 th\u1EC3 che b\u1EDBt, n\xEAn l\xEAn \u0111\xFAng c\u0103n \u0111\u1EC3 xem.</p>`:""}
  <h3>V\xEC sao c\xF3 gi\xE1 n\xE0y</h3><p>${ze(n.why)}</p>
  <div class="pc"><div class="pro"><h3>\u01AFu \u0111i\u1EC3m</h3>${o(n.pro)}</div><div class="con"><h3>Nh\u01B0\u1EE3c \u0111i\u1EC3m</h3>${o(n.con)}</div></div>
  <h3>Ch\u1ED7 \u0111\u1EC3 \xF4 t\xF4</h3><p class="oto">${n.xe?ze(n.xe):`${n.ham?`<b>${n.ham} t\u1EA7ng h\u1EA7m.</b>`:"<b>Em ch\u01B0a c\xF3 t\xE0i li\u1EC7u ghi s\u1ED1 t\u1EA7ng h\u1EA7m.</b>"} Nh\xE0 \u0111\u1EC3 xe nhi\u1EC1u t\u1EA7ng g\u1EA7n nh\u1EA5t: <button type="button" class="lk" data-xe="${p[0]}">${ze(Be.am[p[0]].n)}</button>, kho\u1EA3ng ${p[1]} ph\xFAt \u0111i b\u1ED9. ${n.ham===1?"Nh\xE0 c\xF3 \xF4 t\xF4 n\xEAn h\u1ECFi ban qu\u1EA3n l\xFD c\xF2n su\u1EA5t g\u1EEDi th\xE1ng kh\xF4ng, r\u1ED3i m\u1EDBi \u0111\u1EB7t c\u1ECDc.":"Su\u1EA5t g\u1EEDi th\xE1ng v\xE0 m\u1EE9c ph\xED c\u1EA7n h\u1ECFi ban qu\u1EA3n l\xFD t\u1EA1i th\u1EDDi \u0111i\u1EC3m mua."}${n.xeq?" "+ze(n.xeq):""}`}</p>
  <h3>C\u01B0 d\xE2n \u0111\u01B0\u1EE3c d\xF9ng</h3>${o(n.am)}
  <h3>\u0110i l\u1EA1i trong khu</h3><ul class="walk">${c}</ul><p class="tiny">\u01AF\u1EDBc t\xEDnh t\u1EEB b\u1EA3n \u0111\u1ED3: \u0111i b\u1ED9 4,5 km/gi\u1EDD, xe 20 km/gi\u1EDD, ch\u01B0a t\xEDnh th\u1EDDi gian ch\u1EDD thang m\xE1y v\xE0 g\u1EEDi xe.</p>
  <div class="pcta"><a class="btn btn-primary" href="#lien-he" data-ask="${t.k}">H\u1ECFi c\u0103n ${t.th?"":"t\xF2a "}${ze(t.n)}</a>${n.u?`<a class="btn btn-ghost" href="${n.u}">Trang ${ze(n.n)}</a>`:""}</div>`,i.scrollTop=0}var _p=(i,t)=>Math.max(1,Math.round(Math.hypot(i.c[0]-t.x,i.c[1]-t.y)*2.95*1.35/75)),yy=i=>Be.t.map(t=>[t,_p(t,i)]).sort((t,e)=>t[1]-e[1]).slice(0,4),zr=0,xp=-999,yp=".webp?v=2";function Gr(i){zr=(i+Be.am.length)%Be.am.length;let t=Be.am[zr],e=ue("#amdlg");ue("#amimg").src=`ti/${t.k}${yp}`,ue("#amimg").alt=t.n,ue("#amname").textContent=t.n,ue("#amkind").textContent={c:"\u1EA2nh ch\u1EE5p",p:"\u1EA2nh ph\u1ED1i c\u1EA3nh",m:"\u1EA2nh minh h\u1ECDa",b:"H\xECnh d\u1EF1ng tr\xEAn b\u1EA3n \u0111\u1ED3 n\xE0y"}[t.l]+(t.ng?" \xB7 "+t.ng:""),ue("#amtext").textContent=t.d,ue("#amnear").innerHTML=yy(t).map(([n,s])=>`<button type="button" class="fc" data-toa="${n.k}">${ze(n.s||n.n)} <small>${s} ph\xFAt</small></button>`).join(""),ue("#amsee").hidden=!Ue,e.open||e.showModal(),e.scrollTop=0}async function vy(){let i=ue("#stage"),t=ue("#gl"),e=ue("#labels"),n=ue("#lines"),s=i.clientWidth<700||matchMedia("(pointer: coarse)").matches,r=new Ql({canvas:t,antialias:!0,powerPreference:"high-performance"}),a=Math.min(devicePixelRatio||1,s?1.75:2);r.setPixelRatio(a),r.toneMapping=Pa,r.toneMappingExposure=1.06,r.shadowMap.enabled=!0,r.shadowMap.type=Us,r.shadowMap.autoUpdate=!1,r.shadowMap.needsUpdate=!0;let l=new us,o=new An(34,1,6,9500);l.fog=new oa(14674150,1100,4700);let h=new Ea(13624309,9212528,1),c=new Ca(16770751,3.6);c.position.set(-560,470,330),c.castShadow=!0;{let B=c.shadow.camera;[B.right,B.top]=Te.bong,B.left=-B.right,B.bottom=-B.top,B.near=50,B.far=1700,c.shadow.mapSize.setScalar(s?2048:4096),c.shadow.bias=-6e-4,c.shadow.normalBias=.9}l.add(h,c);let m=(B,st,gt=0)=>new tt(B-je,gt,st-Qe);await Zt();let f=await np(l,r,Be,s),u={},p=[],M=[],g={},d=tp(),x=new In(1,1).rotateX(-Math.PI/2),S=new sn,y=new Sn({color:14042437,side:2,transparent:!0,opacity:.9});for(let B of Be.t){(!g[B.z]||B.th||Se())&&await Zt();let st=g[B.z]||(g[B.z]=B.th?Te.matnha(B,s):await su(Br[B.z],B.z==="lop",s)),[gt,Ft,zt,fe,Fe,w]=B.th?await Te.khoinha(B,Be,s):ep(B),q=yn(s,{map:st.map,roughnessMap:st.rough,roughness:1,metalness:.05,vertexColors:!0,emissive:16777215,emissiveMap:st.dim,emissiveIntensity:0}),dt=yn(s,{vertexColors:!0,roughness:.85,emissive:16755002,emissiveIntensity:0});[[gt,q],[Ft,dt]].forEach(([at,Mt])=>{let Ct=new le(at,Mt);Ct.castShadow=Ct.receiveShadow=!0,Ct.userData.k=B.k,l.add(Ct),B.th||(p.push(Ct),M.push(Ct))});let ht=null;if(B.th){let at=new le(Fe,y);at.visible=!1,at.userData.k=B.k,l.add(at),p.push(at),ht=new le(w,y),ht.visible=!1,l.add(ht)}let ct=yn(s,{color:Br[B.z][3],vertexColors:!0,roughness:.8,emissive:16755002,emissiveIntensity:0});if(!s&&!B.th){let at=new gn(d,ct,fe.length/6);for(let Mt=0;Mt<fe.length;Mt+=6)S.position.set(fe[Mt],fe[Mt+1],fe[Mt+2]),S.rotation.y=-fe[Mt+3]+(fe[Mt+4]<0?Math.PI:0),S.scale.set(fe[Mt+5],es,.95),S.updateMatrix(),at.setMatrixAt(Mt/6,S.matrix);at.receiveShadow=!0,l.add(at),M.push(at)}let Gt=new le(x,new Sn({map:f.halo,transparent:!0,opacity:0,depthWrite:!1,blending:ui,fog:!1}));Gt.position.set(B.c[0]-je,.9,B.c[1]-Qe),Gt.scale.set(78,1,78),Gt.renderOrder=5,Gt.visible=!1,l.add(Gt);let ne=document.createElement("button");ne.type="button",ne.className="gtag",ne.tabIndex=-1,ne.dataset.toa=B.k,e.appendChild(ne),u[B.k]={t:B,m:q,top:dt,bm:ct,bc:new pe(Br[B.z][3]),halo:Gt,fx:st,e:ne,vien:ht,a:m(B.c[0],B.c[1],zt+7),hy:zt,cur:0,dim:0,w:0}}await Zt();let E=new le(new Ma(24,28,48),y);E.rotation.x=-Math.PI/2,E.visible=!1,l.add(E);let b=!1,_=Te.marks(Qn).map(([B,st,gt,Ft=3,zt=0])=>{let fe=document.createElement("span");return fe.className="mk",fe.textContent=B,e.appendChild(fe),{e:fe,n:B,k:zt,a:m(st,gt,Ft)}}),v={e:document.createElement("span"),n:"",k:3,a:new tt};v.e.className="mk mkc",e.appendChild(v.e),_.push(v);let L=ue("#cap"),P=null,Q=null,j=(()=>{let B=[],st=[],gt=new pe,Ft=52;[[-27,27,4,16761946],[-10,39,-6,16738908],[8,30,6,7326719],[25,37,-3,16770976],[0,21,9,13208575]].forEach(([Fe,w,q,dt],ht)=>{let ct=9+ht%3*2.4;for(let Gt=0;Gt<Ft;Gt++){let ne=1-2*(Gt+.5)/Ft,at=Gt*2.39996,Mt=Math.sqrt(1-ne*ne);for(let Ct=3;Ct<10;Ct++){let qt=Ct/9;B.push(Fe+Math.cos(at)*Mt*ct*qt,w+ne*ct*qt-qt*qt*2,q+Math.sin(at)*Mt*ct*qt),gt.set(dt).multiplyScalar(.2+qt*.8),st.push(gt.r,gt.g,gt.b)}}});let zt=new Ye;zt.setAttribute("position",new we(B,3)),zt.setAttribute("color",new we(st,3));let fe=new Yi(zt,new Ai({size:2.1,map:f.halo,vertexColors:!0,transparent:!0,depthWrite:!1,blending:ui,fog:!1}));return fe.visible=!1,fe.frustumCulled=!1,fe.renderOrder=6,l.add(fe),fe})();await Zt();let R=Be.am.map((B,st)=>{let gt=document.createElement("button");return gt.type="button",gt.className="am",gt.tabIndex=-1,gt.innerHTML=`<img src="ti/${B.k}-nho${yp}" width="228" height="152" alt="" decoding="async"><span>${ze(B.n)}</span>`,gt.onclick=()=>Gr(st),e.appendChild(gt),{e:gt,q:B,a:m(B.x,B.y,B.h)}}),F=Be.env.nk.filter(B=>B[6]).map(B=>{let st=document.createElement("span");return st.className="nk nk-"+({ten:"s",bad:"s",bas:"s",foot:"s",gym:"s",pool:"w",poolr:"w",pond:"w",splash:"w",jap:"g",yoga:"g",play:"k",gard:"g",lawn:"g",gazebo:"g",petal:"g",bbq:"k"}[B[0]]||"p"),st.textContent=B[6],e.appendChild(st),{e:st,z:Te.nkz[B[7]]||B[7],a:m(B[1],B[2],{light:13,clock:15,eiffel:13}[B[0]]||3.5)}}),V=Be.am.map((B,st)=>({q:B,i:st})).filter(B=>B.q.xe).map(({q:B,i:st})=>{let gt=document.createElement("button");return gt.type="button",gt.className=B.cho?"xe cho":"xe",gt.tabIndex=-1,gt.innerHTML=`<b>P</b><span>${ze(B.n)}</span>`,gt.setAttribute("aria-label",B.n),gt.title=B.n,gt.onclick=()=>Gr(st),e.appendChild(gt),{e:gt,q:B,a:m(B.x,B.y,B.h)}});await Zt();let N=new ic(o,t);t.style.touchAction="pan-y";let I=0;t.addEventListener("touchend",()=>{I=0}),t.addEventListener("touchmove",B=>{if(B.touches.length<2||(B.cancelable&&B.preventDefault(),!P))return;let[st,gt]=B.touches,Ft=Math.hypot(st.clientX-gt.clientX,st.clientY-gt.clientY);I&&Nt(I/Ft),I=Ft},{passive:!1}),t.addEventListener("pointercancel",()=>{Ut=null,N.enableDamping=!1,N.update(),N.enableDamping=!ri}),N.enableDamping=!ri,N.dampingFactor=s?.09:.12;let k=N.rotateSpeed=s?.75:1;N.maxPolarAngle=1.5,N.minPolarAngle=.12,N.minDistance=130,N.maxDistance=1900,N.enableZoom=!0,N.zoomSpeed=.9;let D=!1;t.addEventListener("pointerdown",()=>{D=!0}),i.addEventListener("pointerleave",B=>{B.pointerType==="mouse"&&(D=!1)}),t.addEventListener("wheel",B=>{let st=D||B.ctrlKey;P&&st&&(B.preventDefault(),Nt(B.deltaY>0?1.07:.93)),(P||!st)&&B.stopImmediatePropagation()},{capture:!0,passive:!1});let U=0,W=0,Z=0,ft=0,X=!0,nt=0,ot=null,$=0,J=()=>{let[B,st,gt]=Te.nha(W<700,W/Z),Ft=m(...st);return[Ft.clone().add(new tt(...gt).multiplyScalar(B)),Ft]},ut=[130,1.5],wt=B=>{[N.minDistance,N.maxPolarAngle]=B},Y=B=>{B!==o.fov&&(o.fov=B,o.updateProjectionMatrix())},O=[0,0],K=-1,it=()=>{N.rotateSpeed=-o.fov/250},Nt=B=>{Y(Math.max(16,Math.min(72,o.fov*B))),it(),X=!0},Ot=B=>{o.near=B,o.updateProjectionMatrix()},Ht=()=>{let B=N.target.clone().sub(o.position).setLength(.1);N.target.copy(o.position).add(B),N.minDistance=.09,N.maxDistance=.11,N.minPolarAngle=.5,N.maxPolarAngle=2.1,[N.minAzimuthAngle,N.maxAzimuthAngle]=O,N.enablePan=!1,it(),Ot(1.5),X=!0},oe=()=>{if(N.maxDistance>1)return;let B=N.target.clone().sub(o.position).setLength(150);N.target.copy(o.position).add(B),N.maxDistance=1900,N.minPolarAngle=.12,N.minAzimuthAngle=-1/0,N.maxAzimuthAngle=1/0,N.enablePan=!0,N.rotateSpeed=k,Ot(6)},Me=()=>{let B=N.target.clone().sub(o.position).normalize(),[st,gt]=O,Ft=(st+gt)/2,zt=Math.atan2(-B.x,-B.z)-Ft,fe=Ft+Math.atan2(Math.sin(zt),Math.cos(zt)),Fe=Math.hypot(B.x,B.z);(fe+K*.2<st||fe+K*.2>gt)&&(K=-K);let w=Math.max(st,Math.min(gt,fe+K*Math.PI/4));xe(o.position.clone(),o.position.clone().add(new tt(-Math.sin(w)*Fe,B.y,-Math.cos(w)*Fe).multiplyScalar(150)),o.fov,be)},be=[20,2.1],xe=(B,st,gt=34,Ft)=>{if(oe(),Ft||(P=null),Ft=Ft||ut,ri){wt(Ft),Y(gt),o.position.copy(B),N.target.copy(st),N.update(),Ft===be&&Ht(),X=!0;return}Ft[0]<N.minDistance&&wt(Ft),ot={t0:performance.now(),a:o.position.clone(),b:B,c:N.target.clone(),d:st,f:[o.fov,gt],l:Ft},X=!0},At=()=>{let B=i.getBoundingClientRect();if(!B.width)return;let st=!W;W=B.width,Z=B.height;let gt=innerWidth>1e3&&ue(".qc-dock")?.getBoundingClientRect();if(ft=gt&&gt.width?Math.max(0,B.right-gt.left+8):0,r.setSize(W,Z,!1),o.aspect=W/Z,o.updateProjectionMatrix(),st){let[Ft,zt]=J();o.position.copy(Ft),N.target.copy(zt),N.update()}X=!0};new ResizeObserver(At).observe(i),At(),N.addEventListener("change",()=>{X=!0;let B=N.target,[st,gt]=Te.gh;B.x=Math.max(-st,Math.min(st,B.x)),B.z=Math.max(-gt,Math.min(gt,B.z))}),N.addEventListener("start",()=>{if(P){ot&&(o.position.copy(ot.b),N.target.copy(ot.d),Y(ot.f[1]),ot=null,Ht());return}ot=null,H=!1}),N.addEventListener("end",()=>{let B=Pt[Wt];B&&(Math.hypot(N.target.x-B.a.x,N.target.z-B.a.z)>B.r*1.7+20||o.position.distanceTo(N.target)>760)&&(Wt=null,X=!0)}),s&&e.classList.add("touch");let kt=B=>{if(!s)return null;let st=t.getBoundingClientRect(),gt=B.clientX-st.left,Ft=B.clientY-st.top,zt=null;for(let fe of ge)if(fe.e.onclick||fe.e.dataset.toa){let Fe=fe.x-5,w=fe.y-5;if(gt>=Fe&&gt<=Fe+fe.w+10&&Ft>=w&&Ft<=w+fe.h+10){let q=Math.hypot(gt-fe.x-fe.w/2,Ft-fe.y-fe.h/2);(!zt||q<zt.d)&&(zt={e:fe.e,d:q})}}return zt&&zt.e},G=new Ar,It=new Qt,Ut=null,$t=B=>{let st=t.getBoundingClientRect();It.set((B.clientX-st.left)/st.width*2-1,-(B.clientY-st.top)/st.height*2+1),G.setFromCamera(It,o);let gt=G.intersectObjects(p)[0];return gt&&gt.object.userData.k};t.addEventListener("pointerdown",B=>Ut=[B.clientX,B.clientY]),t.addEventListener("pointerup",B=>{if(Ut&&Math.hypot(B.clientX-Ut[0],B.clientY-Ut[1])<(s?10:6)){let st=kt(B);if(st){xp=performance.now(),st.click(),Ut=null;return}let gt=$t(B);gt&&$a(gt,!1)}Ut=null}),t.addEventListener("pointermove",B=>{B.pointerType==="mouse"&&!B.buttons&&(t.style.cursor=$t(B)?"pointer":"grab")});let St=B=>{if(P){Nt(B);return}let st=o.position.clone().sub(N.target).multiplyScalar(B),gt=st.length();st.setLength(Math.max(N.minDistance,Math.min(N.maxDistance,gt))),H=!1,xe(N.target.clone().add(st),N.target.clone())};ue("#zin").onclick=()=>St(.7),ue("#zout").onclick=()=>St(1.4),ue("#rot").onclick=()=>{if(P){ot||Me();return}let B=o.position.clone().sub(N.target).applyAxisAngle(new tt(0,1,0),Math.PI/4);H=!1,xe(N.target.clone().add(B),N.target.clone())},ue("#capx").onclick=()=>Ue.fly(Q),ue("#sun").onclick=()=>{let B=!Ys();yt=!1,bt.dusk=B===kn()?null:B,Ue&&Ue.sync()},ue("#apt").onclick=()=>Ue.mode("apt"),ue("#amb").onclick=()=>{bt.amk=null,Ue.mode("am")},ue("#nkb").onclick=()=>Ue.mode("nk"),ue("#home").onclick=()=>{Wt=null,H=!1,Vt();let[B,st]=J();xe(B,st)},await Zt();let Tt=new pe(14411240),Bt=new pe(1780560),te=new pe(16768948),C=new pe(10335487),T=new pe(14083829),et=new pe(7637172),Rt=new pe(16777215),xt=new pe(5988224),Et=new pe(16767428),Pt={};Object.values(u).forEach(B=>{(Pt[B.t.z]||(Pt[B.t.z]={z:B.t.z,L:[],a:new tt})).L.push(B)}),Object.values(Pt).forEach(B=>{B.L.forEach(gt=>B.a.add(gt.a)),B.a.divideScalar(B.L.length),B.r=Math.max(26,...B.L.map(gt=>Math.hypot(gt.a.x-B.a.x,gt.a.z-B.a.z)+(gt.t.r||12))),B.hy=Math.max(...B.L.map(gt=>gt.hy)),B.a.y=B.hy+7;let st=B.e=document.createElement("button");st.type="button",st.className="gz",st.tabIndex=-1,e.appendChild(st),st.onclick=()=>{if(B.L[0].t.th&&!bt.nk){Wt=B.z,$a(B.L[0].t.k,!0);return}Wt=B.z;let gt=pt(bt.nk||bt.am?1.15:.8).setLength(bt.nk?Math.min(W<700?480:340,Math.max(150,B.r*(W<700?5.4:3.9))):W<700?600:500),Ft=B.a.clone();Ft.y=bt.nk?0:20,xe(Ft.clone().add(gt),Ft)}});let pt=B=>{let st=o.position.clone().sub(N.target),gt=Math.hypot(st.x,st.z)||1;return st.y=Math.max(st.y,gt*B),st},yt=!1,Vt=()=>{yt&&(yt=!1,bt.dusk=null,Ue.sync())},Wt=null,H=!1,vt=(B,st)=>B.flatMap(gt=>st.map(Ft=>[Ft,gt])).sort((gt,Ft)=>Math.hypot(gt[0],gt[1]*1.2)-Math.hypot(Ft[0],Ft[1]*1.2)),Dt=[[0,6],[0,24],[0,42],[0,60]],Xt=vt([-26,-14,-5,4,14,24,34],[0,-14,14,-26,26,-38,38]),ee=vt([6,28,50,72,94,116],[0,-40,40,-80,80]),Kt=[];for(let B of[6,24,42,60,80,105,130])for(let st of[0,-35,35,-65,65,-95,95])Kt.push([st,B]);for(let B of[-14,-36])for(let st of[-60,60,-95,95])Kt.push([st,B]);Kt.sort((B,st)=>Math.hypot(B[0],B[1])-Math.hypot(st[0],st[1]));for(let B of[-140,140,-185,185])for(let st of[0,30,60,-30])Kt.push([B,st]);for(let B of[-16,-38,-60])for(let st of[0,30,-30,55,-55,80,-80,110,-110])Kt.push([st,B]);let ge=[],Lt=(B,st,gt,Ft,zt,fe,Fe,w)=>{B.style.transform=`translate3d(${st.toFixed(1)}px,${gt.toFixed(1)}px,0)`,ge.push({e:B,x:st,y:gt,a:Ft,dx:st-zt,dy:gt-fe,w:Fe,h:w})},me=(B,st)=>{B._v!==st&&(B._v=st,B.style.visibility=st?"visible":"hidden")},ce=new tt;function re(){for(let B of ge){ce.copy(B.a).project(o),B.x=(ce.x+1)/2*W+B.dx,B.y=(1-ce.y)/2*Z+B.dy;let st=ce.z<1&&B.x>-B.w*.5&&B.x<W-B.w*.5&&B.y>(W<700?58:0)&&B.y<Z-8;me(B.e,st),st&&(B.e.style.transform=`translate3d(${B.x.toFixed(1)}px,${B.y.toFixed(1)}px,0)`)}}let Ce=Te.land,qe=ue(".mctl").offsetWidth+22;function pn(){ge.length=0;let B="",st=new tt,gt=[[0,0,W<=700?W:qe,62]],Ft=(at,Mt,Ct,qt)=>gt.some(ie=>at<ie[2]&&Ct>ie[0]&&Mt<ie[3]&&qt>ie[1])?!1:(gt.push([at,Mt,Ct,qt]),!0),zt=()=>{let at=W<700,Mt=at?40:58,Ct=at?26:34,qt=at?76:96,ie=at?23:27,Yt=bt.amk==null?R:[R[bt.amk],...R.filter((mt,rt)=>rt!==bt.amk)],A=[];for(let mt of Yt){if(mt.on=!1,!bt.am){me(mt.e,!1);continue}st.copy(mt.a).project(o);let rt=(st.x+1)/2*W,Jt=(1-st.y)/2*Z;if(st.z>1||rt<14||rt>W-14||Jt<60||Jt>Z-6){me(mt.e,!1);continue}A.push([mt,rt,Jt])}let z=(mt,rt,Jt,jt)=>{let de=jt===1?qt:jt===2?Ct:14,he=jt===1?Mt+7:jt===2?Ct+6:7,se=jt===1?he+ie:jt===2?he:14;return jt===1&&(rt<de/2||rt>W-de/2||Jt+ie>Z)||jt<3&&!Ce.includes(mt.q.k)&&A.some(([_e,De,Re])=>_e!==mt&&De>rt-de/2-6&&De<rt+de/2+6&&Re>Jt-he-6&&Re<Jt-he+se+6)||!Ft(rt-de/2-2,Jt-he-2,rt+de/2+2,Jt-he+se+1)?!1:(mt.on=!0,mt.lv=jt,mt.e.dataset.lv=jt,Lt(mt.e,rt-de/2,Jt-he,mt.a,rt,Jt,de,se),me(mt.e,!0),!0)};A.filter(([mt,rt,Jt])=>!z(mt,rt,Jt,1)).filter(([mt,rt,Jt])=>!z(mt,rt,Jt,2)).forEach(([mt,rt,Jt])=>[[0,0],[18,0],[-18,0],[0,18],[0,-18],[30,14],[-30,14]].some(([jt,de])=>z(mt,rt+jt,Jt+de,3))||me(mt.e,!1))},fe=[];for(let at of V){if(H||bt.am){me(at.e,!1);continue}at.ws||(at.ws=[0,1].map(Yt=>(at.e.classList.toggle("gon",!Yt),at.e.offsetWidth)),at.k=1),st.copy(at.a).project(o);let Mt=(st.x+1)/2*W,Ct=(1-st.y)/2*Z,qt=at.ws[0]/2+1,ie=st.z<1&&Mt>qt&&Mt<W-qt&&Ct>84&&Ct<Z+4?[4,16,30].find(Yt=>Ft(Mt-qt,Ct-Yt-22,Mt+qt,Ct-Yt)):0;ie?fe.push([at,Mt,Ct,ie,gt[gt.length-1]]):me(at.e,!1)}let Fe=W>=700||o.position.distanceTo(N.target)<620;for(let[at,Mt,Ct,qt,ie]of fe){let Yt=at.ws[1]/2+1,A=Fe&&Mt>Yt&&Mt<W-Yt&&!gt.some(z=>z!==ie&&Mt-Yt<z[2]&&Mt+Yt>z[0]&&Ct-qt-22<z[3]&&Ct-qt>z[1])?1:0;A&&(ie[0]=Mt-Yt,ie[2]=Mt+Yt),at.k!==A&&(at.k=A,at.e.classList.toggle("gon",!A)),Lt(at.e,Mt-at.ws[A]/2,Ct-qt-22,at.a,Mt,Ct,at.ws[A],22),me(at.e,!0)}bt.am&&zt();let w=o.position.distanceTo(N.target)>(W<700?760:660),q=Object.values(u).filter(at=>at.on).length,dt=Object.values(Pt);for(let at of dt)at.on=!1;let ht=()=>{if(w)for(let at of dt.filter(Mt=>!kn()||Mt.n).map(Mt=>(st.copy(Mt.a).project(o),Mt.sy=-st.y,Mt)).sort((Mt,Ct)=>Mt.sy-Ct.sy)){st.copy(at.a).project(o);let Mt=(st.x+1)/2*W,Ct=(1-st.y)/2*Z;if(st.z>1||Mt<0||Mt>W||Ct<0||Ct>Z)continue;let qt=!1;for(let[ie,Yt]of Kt){if(W<700&&Math.abs(ie)>130)continue;let A=Math.max(at.w/2+3,Math.min(W-at.w/2-3-ft,Mt+ie));if(Ct-Yt-at.h>1&&Ft(A-at.w/2-3,Ct-Yt-at.h-1,A+at.w/2+3,Ct-Yt+1)&&(qt=!0,at.on=!0,Lt(at.e,A-at.w/2,Ct-Yt-at.h,at.a,Mt,Ct,at.w,at.h),Yt>0&&(B+=`M${A.toFixed(1)} ${(Ct-Yt).toFixed(1)}L${Mt.toFixed(1)} ${(Ct+6).toFixed(1)}`)),qt)break}}},ct=()=>{let at=F.filter(Ct=>{let qt=!Wt||Ct.z===Wt;return qt||me(Ct.e,!1),qt}),Mt=o.position.distanceTo(N.target);for(let Ct of at){let qt=!1;if(bt.nk&&Mt<(W<700?560:640)){let ie=Ct.w||(Ct.w=Ct.e.offsetWidth),Yt=19;st.copy(Ct.a).project(o);let A=(st.x+1)/2*W,z=(1-st.y)/2*Z;if(st.z<1&&A>ie/2&&A<W-ie/2&&z>60&&z<Z-4){for(let lt of[4,16,28])if(Ft(A-ie/2-1,z-lt-Yt,A+ie/2+1,z-lt)){qt=!0,Lt(Ct.e,A-ie/2,z-lt-Yt,Ct.a,A,z,ie,Yt);break}}}me(Ct.e,qt)}},Gt=!0;W<700&&Gt&&ht(),bt.nk&&ct();let ne=Object.values(u).map(at=>(st.copy(at.a).project(o),{o:at,x:(st.x+1)/2*W,y:(1-st.y)/2*Z,z:st.z,pr:(at.t.k===bt.sel?100:0)+(at.on&&kn()?10:0)+(at.t.z===Wt?5:0)+(at.t.vr===2?.3:0)-st.z})).sort((at,Mt)=>Mt.pr-at.pr);for(let at of ne){let{o:Mt}=at,Ct=Mt.t.k===bt.sel,qt=(w||bt.nk||Wt&&Mt.t.z!==Wt&&!kn())&&!Ct,ie=(qt?Mt.wm:Mt.w)||60,Yt=Ct?32:qt?16:21,A=!1,z=0,lt=0,_t=!H&&!(w&&!Ct&&(!kn()||q>12))&&!(bt.am&&!Ct)&&!(bt.nk&&!Ct&&(w||Wt&&Mt.t.z!==Wt))&&at.z<1&&at.x>ie/2&&at.x<W-ie/2&&at.y>40&&at.y<Z+10;if(Mt.e.classList.toggle("nm",qt),Mt.e.classList.toggle("gt-cur",!w&&!bt.nk&&Mt.t.z===Wt),_t&&!(kn()&&!Mt.on&&!Ct))for([lt,z]of qt?Xt:Mt.t.z===Wt?ee:Dt){let mt=at.x+lt;if(mt>ie/2&&mt<W-ie/2&&at.y-z-Yt>1&&Ft(mt-ie/2-1,at.y-z-Yt,mt+ie/2+1,at.y-z)){A=!0;break}}me(Mt.e,A),A&&(Lt(Mt.e,at.x+lt-ie/2,at.y-z-Yt,Mt.a,at.x,at.y,ie,Yt),z>0&&(B+=`M${(at.x+lt).toFixed(1)} ${(at.y-z-2).toFixed(1)}L${at.x.toFixed(1)} ${at.y.toFixed(1)}`))}W>=700&&Gt&&ht(),bt.nk||ct(),bt.am||zt();for(let at of dt)me(at.e,at.on);n.setAttribute("d",B),L.hidden=!H||!P;for(let at of _){if(H?at.k!==H:at.k===3||w&&!at.k||R.some(Yt=>Yt.on&&Yt.q.n.includes(at.n))){me(at.e,!1);continue}st.copy(at.a).project(o);let Mt=(st.x+1)/2*W,Ct=(1-st.y)/2*Z,qt=at.w||(at.w=at.e.offsetWidth),ie=st.z<1&&Mt>qt/2&&Mt<W-qt/2&&Ct>20&&Ct<Z-10&&Ft(Mt-qt/2,Ct-9,Mt+qt/2,Ct+9);me(at.e,ie),ie&&Lt(at.e,Mt-qt/2,Ct-9,at.a,Mt,Ct,qt,18)}}function Zs(){let B=nt;l.fog.color.copy(Tt).lerp(Bt,B),c.color.copy(te).lerp(C,B),c.intensity=4.1-B*3.2,h.color.copy(T).lerp(et,B),h.intensity=s?1.75-B*.75:.8+B*.05,l.environmentIntensity=.55-B*.3,l.environment=B>.5?f.e2:f.e1;let st=!kn();f.night.forEach(([gt,Ft,zt,fe])=>{gt[Ft]=zt+(fe-zt)*B});for(let gt of Object.values(u)){let Ft=gt.cur>.02,zt=gt.t.k===bt.sel;gt.m.emissiveMap=Ft||st?gt.fx.lit:gt.fx.dim,gt.m.emissiveIntensity=Ft?Math.max(B*.8,gt.cur*(.5+B*1.5)):B*(st?.8:.4),gt.top.emissiveIntensity=gt.cur*.3,gt.m.color.copy(Rt).lerp(xt,gt.dim),zt&&!Ft&&gt.m.color.copy(Et),gt.top.color.copy(gt.m.color),gt.bm.color.copy(gt.bc).multiply(gt.m.color),gt.bm.emissiveIntensity=Ft?gt.cur*.3:0,gt.halo.visible=Ft&&!gt.t.th,gt.halo.material.opacity=gt.cur*.85}}let ss=!s&&!ri,Js=0,Ts=!0,Dn=!1,Nn=0,rs=0,as=0,gi=0,Gn=0,ti=null,Bi=!1;new IntersectionObserver(B=>{let st=B[B.length-1];Ts=st.isIntersecting,document.body.classList.toggle("xem-bd",st.intersectionRatio>.5)},{threshold:[0,.02,.5,.55]}).observe(i);function _i(B){if(requestAnimationFrame(_i),!Ts)return;let st=Math.min(.05,(B-$)/1e3||.016);if($=B,ot){let w=Math.min(1,(B-ot.t0)/700),q=1-Math.pow(1-w,3);if(o.position.lerpVectors(ot.a,ot.b,q),N.target.lerpVectors(ot.c,ot.d,q),Y(ot.f[0]+(ot.f[1]-ot.f[0])*q),w>=1){let dt=ot.l;wt(dt),ot=null,dt===be&&Ht()}X=!0}N.update();let gt=kn()?1:0,Ft=(w,q)=>ri||Math.abs(w-q)<.01?q:w+(q-w)*Math.min(1,st*7),zt=Ft(nt,Ys()?1:0);zt!==nt&&(nt=zt,X=!0);let fe=Ft(U,bt.nk?1:0);if(fe!==U){U=fe;let w=1-U*.93;M.forEach(q=>q.scale.y=w);for(let q of Object.values(u))q.a.y=q.hy*w+7-U*4;for(let q of Object.values(Pt))q.a.y=q.hy*w+7;(!s||U===0||U===1)&&(r.shadowMap.needsUpdate=!0),X=!0}for(let w of Object.values(u)){let q=Ft(w.cur,gt&&w.on?1:0),dt=Ft(w.dim,gt&&!w.on?1:0);(q!==w.cur||dt!==w.dim)&&(w.cur=q,w.dim=dt,X=!0)}if(!X&&Dn&&B-Nn>140&&(Dn=!1,e.classList.remove("mv"),pn()),!X){Gn=0,gi=0,ss&&B-Js>50&&!qh()&&(Js=B,f.water.offset.set(B*6e-6,B*4e-6),r.render(l,o));return}X=!1;let Fe=B-Nn<500;if(Nn=B,Zs(),j.visible=cc(P)&&Ys(),E.visible=b&&!P,r.render(l,o),Fe&&(gi++,Gn+=Math.min(120,B-as),gi>=14)){let w=Gn/gi,q=dt=>{a=dt,r.setPixelRatio(dt),r.setSize(W,Z,!1),r.render(l,o)};gi=Gn=0,ti&&w>ti[0]*.88?(q(ti[1]),Bi=!0):!Bi&&w>23&&a>1?(ti=[w,a],q(Math.max(1,a-(w>40?.5:.25)))):ti=null}as=B,Fe&&!Dn&&(Dn=!0,e.classList.add("mv")),Dn&&B-rs<330?re():(rs=B,pn())}{let B=new Set;l.traverse(st=>{let gt=st.material;if(gt)for(let Ft of["map","emissiveMap"])gt[Ft]&&B.add(gt[Ft])}),Object.values(g).forEach(st=>B.add(st.lit));for(let st of B)r.initTexture(st),await Zt()}t.addEventListener("webglcontextrestored",()=>{r.shadowMap.needsUpdate=!0,X=!0});{let B=Object.values(u);B.forEach(st=>st.halo.visible=!st.t.th),E.visible=!0;{let st=new Set,gt=[];l.traverse(Ft=>{Ft.material&&!st.has(Ft.material)&&(st.add(Ft.material),gt.push(Ft))});for(let Ft of gt)r.compile(Ft,o,l),Se()&&await Zt()}await Promise.race([r.compileAsync(l,o),new Promise(st=>setTimeout(st,5e3))]);{let st=o.clone(),gt=[];st.layers.set(1);for(let Ft of[h,c])Ft.layers.enable(1);for(l.traverseVisible(Ft=>{Ft.geometry&&gt.push(Ft)}),await Zt(),r.setScissorTest(!0),r.setScissor(0,0,1,1);gt.length;){let Ft=gt.splice(0,5).map(zt=>[zt,zt.frustumCulled]);for(let[zt]of Ft)zt.layers.enable(1),zt.frustumCulled=!1;r.shadowMap.needsUpdate=!0,r.render(l,st);for(let[zt,fe]of Ft)zt.layers.disable(1),zt.frustumCulled=fe;Se()&&await Zt()}r.setScissorTest(!1),r.shadowMap.needsUpdate=!0}B.forEach(st=>st.halo.visible=!1),E.visible=!1}return requestAnimationFrame(_i),typeof THU<"u"&&THU&&(window.__m={cam(B,st,gt,Ft,zt,fe){bt.dusk=fe,Ue.sync();let Fe=m(B,st);xe(Fe.clone().add(new tt(Math.sin(zt)*Math.cos(Ft),Math.sin(Ft),Math.cos(zt)*Math.cos(Ft)).multiplyScalar(gt)),Fe)}}),{sync(){let B=Ys(),st=ue("#sun");i.classList.toggle("dusk",B),st.setAttribute("aria-pressed",B),st.setAttribute("aria-label",B?"T\u1EAFt \u0111\xE8n, v\u1EC1 c\u1EA3nh ban ng\xE0y":"L\xEAn \u0111\xE8n, xem c\u1EA3nh ban \u0111\xEAm"),st.querySelector("span").textContent=B?"T\u1EAFt \u0111\xE8n":"L\xEAn \u0111\xE8n";for(let zt of Object.values(u)){zt.on=gp(zt.t);let fe=$s(zt.t);zt.e.innerHTML=`<b>${ze(zt.t.s||zt.t.n)}</b><s>${ze(zt.t.s||zt.t.k)}</s> <i>${fe?is(fe):"ch\u01B0a c\xF3 gi\xE1"}</i>`,zt.e.className="gtag"+(kn()&&zt.on?" lit":"")+(zt.t.k===bt.sel?" sel":""),zt.e.setAttribute("aria-label",`${zt.t.n}, ${is(fe)}`)}let gt=Object.values(u);gt.forEach(zt=>{zt.w=zt.e.offsetWidth}),gt.forEach(zt=>zt.e.classList.add("nm")),gt.forEach(zt=>{zt.wm=zt.e.offsetWidth}),gt.forEach(zt=>zt.e.classList.remove("nm"));for(let zt of Object.values(Pt)){let fe=kn()?zt.L.filter(ct=>ct.on):zt.L,Fe=fe.map(ct=>$s(ct.t)).filter(Boolean),w=Fe.map(ct=>ct[0]),q=Math.min(...w),dt=Math.max(...w),ht=Fe.length&&Fe.every(ct=>ct[1]!=="o")?"\u2248":"";zt.n=fe.length,zt.e.className="gz"+(kn()?" lit":""),zt.e.innerHTML=`<u style="background:${Br[zt.z][4]}"></u><i>${ze(Te.ten(Be.z[zt.z].n,W<700))}</i><b>${zt.L[0].t.th?is($s(zt.L[0].t)):Fe.length&&Fe.every(ct=>ct[1]==="k")?is(["","k",0,Math.min(...Fe.map(ct=>ct[3])),Math.max(...Fe.map(ct=>ct[4]))]):Fe.length?ht+(zn(q)===zn(dt)?zn(q):zn(q)+"\u2013"+zn(dt))+" t\u1EF7":"ch\u01B0a c\xF3 gi\xE1"}</b>${kn()&&!zt.L[0].t.th?`<small>${fe.length} t\xF2a</small>`:""}`}for(let zt of Object.values(Pt))zt.w=zt.e.offsetWidth,zt.h=zt.e.offsetHeight;let Ft=u[bt.sel];b=!!Ft&&!Ft.t.th,Ft&&E.position.set(Ft.a.x,2,Ft.a.z);for(let zt of Object.values(u))zt.vien&&(zt.vien.visible=zt===Ft);X=!0},view(B){if((bt.am||bt.nk)&&Ue.mode("apt"),Wt=null,H=!1,B==="ecopark"){let zt=u[Te.toaEco],fe=m(...Qn),Fe=fe.sub(zt.a).setY(0).normalize(),w=new tt(zt.a.x,zt.hy*.86,zt.a.z).addScaledVector(Fe,30),q=w.clone().addScaledVector(Fe,150);q.y-=13,Ys()||(bt.dusk=yt=!0,Ue.sync()),xe(w,q),H=2;return}Vt();let st=Te.goc[B];if(!st){Ue.home();return}let[gt,Ft]=st.map(zt=>m(...zt));W<700&&(gt=Ft.clone().add(gt.sub(Ft).multiplyScalar(1.25))),xe(gt,Ft),H=1,X=!0},canh(B,st){let gt=Be.by[B],Ft=gt&&Hr(gt,st),zt=Ft&&Ft[4];if(!zt)return;let[fe,Fe,w,q,dt,ht]=zt,ct=cc(st),Gt=py[st]||0,ne=ct||st==="eco",[,at,Mt]=Ya(st);(bt.am||bt.nk)&&Ue.mode("apt"),Wt=null,(ne?!Ys():Ys()&&(yt||bt.dusk===null))&&(bt.dusk=ne,yt=!0,Ue.sync());let Ct=m(fe,Fe,(6+(w-2)*3.25)/2.95),qt=m(dt,ht,ct?38+Gt:2),ie=qt.clone().sub(Ct).setY(0).normalize();Ct.addScaledVector(ie,1.5);let Yt=Math.atan2(-ie.x,-ie.z),A=p.filter(_t=>_t.userData.k===B).map(_t=>new le(_t.geometry,_t.material)),z=new Ar;z.far=9;let lt=_t=>(z.set(Ct,new tt(-Math.sin(_t),0,-Math.cos(_t))),!z.intersectObjects(A).length);if(O=[-1,1].map(_t=>{let mt=.12;for(;mt<2.6&&lt(Yt+_t*mt);)mt+=.12;return Yt+_t*(mt-.12)}),st==="eco"){let[_t,mt]=Te.gh,rt=150;do qt.copy(Ct).addScaledVector(ie,rt);while((Math.abs(qt.x)>_t||Math.abs(qt.z)>mt)&&(rt-=15)>30);qt.y=Ct.y-rt*.07}K=-1,Q=B,xe(Ct,qt,W<Z*1.1?62:50,be),P=st,H=st==="eco"?2:3,v.e.textContent=(Mt||at)+cp(Ft[2]),v.w=0,v.a.copy(m(dt,ht,ct?51+Gt+Math.hypot(qt.x-Ct.x,qt.z-Ct.z)*.036:st==="song"?17:8)),j.position.copy(m(dt,ht,Gt)),L.firstChild.textContent=`\u0110\u1EE9ng \u1EDF t\u1EA7ng ${w}, m\u1EB7t ${Wr[q]}, t\xF2a ${gt.s||gt.n}.${ct?" Ph\xE1o hoa v\u1EBD minh h\u1ECDa.":""} K\xE9o \u0111\u1EC3 nh\xECn quanh.`},fly(B){H=!1,Vt();let st=u[B],gt=(P?pt(.62):o.position.clone().sub(N.target)).setLength(st.t.r?Math.max(W<700?420:330,st.t.r*(W<700?4.6:3.1)):W<700?420:380);st.t.r&&gt.copy(pt(.75).setLength(gt.length()));let Ft=st.a.clone();Ft.y=bt.nk?0:st.a.y*.5,xe(Ft.clone().add(gt),Ft)},mode(B){bt.am=B==="am",bt.nk=B==="nk",[["#apt",B==="apt"],["#amb",bt.am],["#nkb",bt.nk]].forEach(([st,gt])=>ue(st).setAttribute("aria-pressed",gt)),e.classList.toggle("noi",bt.nk),e.classList.toggle("amon",bt.am);for(let st of Object.values(u).filter(gt=>!gt.t.th))for(let[gt,Ft]of[[st.m,.34],[st.top,.5],[st.bm,.12]])gt.transparent=bt.am,gt.opacity=bt.am?Ft:1,gt.needsUpdate=!0;if(r.shadowMap.needsUpdate=!0,Ue.sync(),bt.am&&!Wt&&bt.amk==null&&o.position.distanceTo(N.target)>700){let st=m(...Te.tam.am[W<700?0:1]);xe(st.clone().add(pt(1.05).setLength(W<700?1640:1180)),st)}if(bt.nk){H=!1;let st=o.position.distanceTo(N.target)>700,gt=st?m(...Te.tam.nk[W<700?0:1]):N.target.clone();gt.y=0;let Ft=pt(1.15);st?Ft.setLength(W<700?900:700):P&&Ft.setLength(W<700?480:340),xe(gt.clone().add(Ft),gt)}},home(){Wt=null,H=!1,yt=!1;let[B,st]=J();xe(B,st)},see(B){H=!1;let st=R[B],gt=o.position.clone().sub(N.target);gt.y=Math.max(gt.y,gt.length()*.55),gt.setLength(W<700?470:430),xe(st.a.clone().add(gt),st.a.clone())}}}})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
