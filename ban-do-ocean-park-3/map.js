(()=>{var xs={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},ys={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Bu=0,Hc=1,zu=2;var Fs=1,ku=2,Rr=3,vs=0,hn=1,je=2,Os=0,Cr=1,ci=2,Wc=3,Xc=4,Gu=5;var Bs=100,Vu=101,Hu=102,Wu=103,Xu=104,qu=200,Yu=201,$u=202,Zu=203,qc=204,Yc=205,Ju=206,Ku=207,ju=208,Qu=209,tf=210,ef=211,nf=212,sf=213,rf=214,To=0,Eo=1,Ao=2,fr=3,Ro=4,Co=5,Io=6,Po=7,rl=0,af=1,of=2,Ri=0,$c=1,Zc=2,Jc=3,Ca=4,Kc=5,jc=6,Qc=7;var th=300,qi=301,Ms=302,Ia=303,Pa=304,Gi=1e3,yi=1001,Lo=1002,Ke=1003,al=1004;var eh=1005;var En=1006,lf=1007;var zs=1008;var Nn=1009,nh=1010,ih=1011,Ir=1012,ol=1013,hi=1014,Rn=1015,ui=1016,ll=1017,cl=1018,ks=1020,sh=35902,rh=35899,ah=1021,oh=1022,fi=1023,Mi=1026,Ci=1027,hl=1028,ul=1029,Ss=1030,fl=1031;var dl=1033,La=33776,Da=33777,Na=33778,Ua=33779,pl=35840,ml=35841,gl=35842,_l=35843,xl=36196,yl=37492,vl=37496,Ml=37488,Sl=37489,Fa=37490,bl=37491,wl=37808,Tl=37809,El=37810,Al=37811,Rl=37812,Cl=37813,Il=37814,Pl=37815,Ll=37816,Dl=37817,Nl=37818,Ul=37819,Fl=37820,Ol=37821,Bl=36492,zl=36494,kl=36495,Gl=36283,Vl=36284,Oa=36285,Hl=36286;var ta=2300,Do=2301,bo=2302,Ic=2303,Pc=2400,Lc=2401,Dc=2402;var cf=3200;var Ba=0,hf=1,Yi="",ln="srgb",ea="srgb-linear",na="linear",Ge="srgb";var wo=7680;var uf=519,ff=512,df=513,pf=514,lh=515,mf=516,gf=517,ch=518,hh=519,_f=35044;var uh="300 es",ti=2e3,dr=2001;function Kd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var jd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(jd.Float16Array=Float16Array);function Qd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ia(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function xf(){let i=ia("canvas");return i.style.display="block",i}var Qh={},pr=null;function fh(...i){let t="THREE."+i.shift();pr?pr("log",t,...i):console.log(t,...i)}function yf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Te(...i){i=yf(i);let t="THREE."+i.shift();if(pr)pr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function we(...i){i=yf(i);let t="THREE."+i.shift();if(pr)pr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function vi(...i){let t=i.join(" ");t in Qh||(Qh[t]=!0,Te(...i))}function vf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Mf={[To]:To,[Ao]:Io,[Ro]:Ro,[fr]:Co,[Eo]:Eo,[Io]:Ao,[Po]:Po,[Co]:fr},li=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],tu=1234567,Jr=Math.PI/180,mr=180/Math.PI;function Gs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(vn[i&255]+vn[i>>8&255]+vn[i>>16&255]+vn[i>>24&255]+"-"+vn[t&255]+vn[t>>8&255]+"-"+vn[t>>16&15|64]+vn[t>>24&255]+"-"+vn[e&63|128]+vn[e>>8&255]+"-"+vn[e>>16&255]+vn[e>>24&255]+vn[n&255]+vn[n>>8&255]+vn[n>>16&255]+vn[n>>24&255]).toLowerCase()}function Pe(i,t,e){return Math.max(t,Math.min(e,i))}function dh(i,t){return(i%t+t)%t}function tp(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function ep(i,t,e){return i!==t?(e-i)/(t-i):0}function Kr(i,t,e){return(1-e)*i+e*t}function np(i,t,e,n){return Kr(i,t,1-Math.exp(-e*n))}function ip(i,t=1){return t-Math.abs(dh(i,t*2)-t)}function sp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function rp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function ap(i,t){return i+Math.floor(Math.random()*(t-i+1))}function op(i,t){return i+Math.random()*(t-i)}function lp(i){return i*(.5-Math.random())}function cp(i){i!==void 0&&(tu=i);let t=tu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function hp(i){return i*Jr}function up(i){return i*mr}function fp(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function dp(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function za(i){return Math.pow(2,Math.floor(Math.log2(i)))}function pp(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),h=r((t+n)/2),c=a((t+n)/2),m=r((t-n)/2),f=a((t-n)/2),u=r((n-t)/2),_=a((n-t)/2);switch(s){case"XYX":i.set(o*c,l*m,l*f,o*h);break;case"YZY":i.set(l*f,o*c,l*m,o*h);break;case"ZXZ":i.set(l*m,l*f,o*c,o*h);break;case"XZX":i.set(o*c,l*_,l*u,o*h);break;case"YXY":i.set(l*u,o*c,l*_,o*h);break;case"ZYZ":i.set(l*_,l*u,o*c,o*h);break;default:Te("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ph(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Sf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=ph(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function bf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=ph(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Wl={DEG2RAD:Jr,RAD2DEG:mr,generateUUID:Gs,clamp:Pe,euclideanModulo:dh,mapLinear:tp,inverseLerp:ep,lerp:Kr,damp:np,pingpong:ip,smoothstep:sp,smootherstep:rp,randInt:ap,randFloat:op,randFloatSpread:lp,seededRandom:cp,degToRad:hp,radToDeg:up,isPowerOfTwo:fp,ceilPowerOfTwo:dp,floorPowerOfTwo:za,setQuaternionFromProperEuler:pp,normalize:bf,denormalize:Sf},vh=class vh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Pe(this.x,t.x,e.x),this.y=Pe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Pe(this.x,t,e),this.y=Pe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Pe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Pe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};vh.prototype.isVector2=!0;var Kt=vh,qn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],h=n[s+1],c=n[s+2],m=n[s+3],f=r[a+0],u=r[a+1],_=r[a+2],b=r[a+3];if(m!==b||l!==f||h!==u||c!==_){let g=l*f+h*u+c*_+m*b;g<0&&(f=-f,u=-u,_=-_,b=-b,g=-g);let p=1-o;if(g<.9995){let M=Math.acos(g),v=Math.sin(M);p=Math.sin(p*M)/v,o=Math.sin(o*M)/v,l=l*p+f*o,h=h*p+u*o,c=c*p+_*o,m=m*p+b*o}else{l=l*p+f*o,h=h*p+u*o,c=c*p+_*o,m=m*p+b*o;let M=1/Math.sqrt(l*l+h*h+c*c+m*m);l*=M,h*=M,c*=M,m*=M}}t[e]=l,t[e+1]=h,t[e+2]=c,t[e+3]=m}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],h=n[s+2],c=n[s+3],m=r[a],f=r[a+1],u=r[a+2],_=r[a+3];return t[e]=o*_+c*m+l*u-h*f,t[e+1]=l*_+c*f+h*m-o*u,t[e+2]=h*_+c*u+o*f-l*m,t[e+3]=c*_-o*m-l*f-h*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,h=o(n/2),c=o(s/2),m=o(r/2),f=l(n/2),u=l(s/2),_=l(r/2);switch(a){case"XYZ":this._x=f*c*m+h*u*_,this._y=h*u*m-f*c*_,this._z=h*c*_+f*u*m,this._w=h*c*m-f*u*_;break;case"YXZ":this._x=f*c*m+h*u*_,this._y=h*u*m-f*c*_,this._z=h*c*_-f*u*m,this._w=h*c*m+f*u*_;break;case"ZXY":this._x=f*c*m-h*u*_,this._y=h*u*m+f*c*_,this._z=h*c*_+f*u*m,this._w=h*c*m-f*u*_;break;case"ZYX":this._x=f*c*m-h*u*_,this._y=h*u*m+f*c*_,this._z=h*c*_-f*u*m,this._w=h*c*m+f*u*_;break;case"YZX":this._x=f*c*m+h*u*_,this._y=h*u*m+f*c*_,this._z=h*c*_-f*u*m,this._w=h*c*m-f*u*_;break;case"XZY":this._x=f*c*m-h*u*_,this._y=h*u*m-f*c*_,this._z=h*c*_+f*u*m,this._w=h*c*m+f*u*_;break;default:Te("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],h=e[2],c=e[6],m=e[10],f=n+o+m;if(f>0){let u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(c-l)*u,this._y=(r-h)*u,this._z=(a-s)*u}else if(n>o&&n>m){let u=2*Math.sqrt(1+n-o-m);this._w=(c-l)/u,this._x=.25*u,this._y=(s+a)/u,this._z=(r+h)/u}else if(o>m){let u=2*Math.sqrt(1+o-n-m);this._w=(r-h)/u,this._x=(s+a)/u,this._y=.25*u,this._z=(l+c)/u}else{let u=2*Math.sqrt(1+m-n-o);this._w=(a-s)/u,this._x=(r+h)/u,this._y=(l+c)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Pe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,h=e._z,c=e._w;return this._x=n*c+a*o+s*h-r*l,this._y=s*c+a*l+r*o-n*h,this._z=r*c+a*h+n*l-s*o,this._w=a*c-n*o-s*l-r*h,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let h=Math.acos(o),c=Math.sin(h);l=Math.sin(l*h)/c,e=Math.sin(e*h)/c,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Mh=class Mh{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(eu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(eu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,h=2*(a*s-o*n),c=2*(o*e-r*s),m=2*(r*n-a*e);return this.x=e+l*h+a*m-o*c,this.y=n+l*c+o*h-r*m,this.z=s+l*m+r*c-a*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Pe(this.x,t.x,e.x),this.y=Pe(this.y,t.y,e.y),this.z=Pe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Pe(this.x,t,e),this.y=Pe(this.y,t,e),this.z=Pe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Pe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return rc.copy(this).projectOnVector(t),this.sub(rc)}reflect(t){return this.sub(rc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Pe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Mh.prototype.isVector3=!0;var Y=Mh,rc=new Y,eu=new qn,Sh=class Sh{constructor(t,e,n,s,r,a,o,l,h){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,h)}set(t,e,n,s,r,a,o,l,h){let c=this.elements;return c[0]=t,c[1]=s,c[2]=o,c[3]=e,c[4]=r,c[5]=l,c[6]=n,c[7]=a,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],h=n[1],c=n[4],m=n[7],f=n[2],u=n[5],_=n[8],b=s[0],g=s[3],p=s[6],M=s[1],v=s[4],x=s[7],E=s[2],S=s[5],d=s[8];return r[0]=a*b+o*M+l*E,r[3]=a*g+o*v+l*S,r[6]=a*p+o*x+l*d,r[1]=h*b+c*M+m*E,r[4]=h*g+c*v+m*S,r[7]=h*p+c*x+m*d,r[2]=f*b+u*M+_*E,r[5]=f*g+u*v+_*S,r[8]=f*p+u*x+_*d,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8];return e*a*c-e*o*h-n*r*c+n*o*l+s*r*h-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8],m=c*a-o*h,f=o*l-c*r,u=h*r-a*l,_=e*m+n*f+s*u;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/_;return t[0]=m*b,t[1]=(s*h-c*n)*b,t[2]=(o*n-s*a)*b,t[3]=f*b,t[4]=(c*e-s*l)*b,t[5]=(s*r-o*e)*b,t[6]=u*b,t[7]=(n*l-h*e)*b,t[8]=(a*e-n*r)*b,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),h=Math.sin(r);return this.set(n*l,n*h,-n*(l*a+h*o)+a+t,-s*h,s*l,-s*(-h*a+l*o)+o+e,0,0,1),this}scale(t,e){return vi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ac.makeScale(t,e)),this}rotate(t){return vi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ac.makeRotation(-t)),this}translate(t,e){return vi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ac.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Sh.prototype.isMatrix3=!0;var Ie=Sh,ac=new Ie,nu=new Ie().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),iu=new Ie().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function mp(){let i={enabled:!0,workingColorSpace:ea,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ge&&(s.r=ki(s.r),s.g=ki(s.g),s.b=ki(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ge&&(s.r=ur(s.r),s.g=ur(s.g),s.b=ur(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Yi?na:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ea]:{primaries:t,whitePoint:n,transfer:na,toXYZ:nu,fromXYZ:iu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ln},outputColorSpaceConfig:{drawingBufferColorSpace:ln}},[ln]:{primaries:t,whitePoint:n,transfer:Ge,toXYZ:nu,fromXYZ:iu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ln}}}),i}var Oe=mp();function ki(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ur(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ks,No=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ks===void 0&&(Ks=ia("canvas")),Ks.width=t.width,Ks.height=t.height;let s=Ks.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ks}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ia("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ki(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ki(e[n]/255)*255):e[n]=ki(e[n]);return{data:e,width:t.width,height:t.height}}else return Te("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},gp=0,gr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:gp++}),this.uuid=Gs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(oc(s[a].image)):r.push(oc(s[a]))}else r=oc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function oc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?No.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Te("Texture: Unable to serialize Texture."),{})}var _p=0,lc=new Y,An=class i extends li{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=yi,s=yi,r=En,a=zs,o=fi,l=Nn,h=i.DEFAULT_ANISOTROPY,c=Yi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_p++}),this.uuid=Gs(),this.name="",this.source=new gr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Kt(0,0),this.repeat=new Kt(1,1),this.center=new Kt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ie,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(lc).x}get height(){return this.source.getSize(lc).y}get depth(){return this.source.getSize(lc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Te(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Te(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==th)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Gi:t.x=t.x-Math.floor(t.x);break;case yi:t.x=t.x<0?0:1;break;case Lo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Gi:t.y=t.y-Math.floor(t.y);break;case yi:t.y=t.y<0?0:1;break;case Lo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};An.DEFAULT_IMAGE=null;An.DEFAULT_MAPPING=th;An.DEFAULT_ANISOTROPY=1;var bh=class bh{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Pe(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,h=l[0],c=l[4],m=l[8],f=l[1],u=l[5],_=l[9],b=l[2],g=l[6],p=l[10];if(Math.abs(c-f)<.01&&Math.abs(m-b)<.01&&Math.abs(_-g)<.01){if(Math.abs(c+f)<.1&&Math.abs(m+b)<.1&&Math.abs(_+g)<.1&&Math.abs(h+u+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(h+1)/2,x=(u+1)/2,E=(p+1)/2,S=(c+f)/4,d=(m+b)/4,y=(_+g)/4;return v>x&&v>E?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=S/n,r=d/n):x>E?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=S/s,r=y/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=d/r,s=y/r),this.set(n,s,r,e),this}let M=Math.sqrt((g-_)*(g-_)+(m-b)*(m-b)+(f-c)*(f-c));return Math.abs(M)<.001&&(M=1),this.x=(g-_)/M,this.y=(m-b)/M,this.z=(f-c)/M,this.w=Math.acos((h+u+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Pe(this.x,t.x,e.x),this.y=Pe(this.y,t.y,e.y),this.z=Pe(this.z,t.z,e.z),this.w=Pe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Pe(this.x,t,e),this.y=Pe(this.y,t,e),this.z=Pe(this.z,t,e),this.w=Pe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Pe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};bh.prototype.isVector4=!0;var We=bh,Uo=class extends li{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:En,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new We(0,0,t,e),this.scissorTest=!1,this.viewport=new We(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new An({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:En,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new gr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Yn=class extends Uo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},sa=class extends An{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ke,this.minFilter=Ke,this.wrapR=yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Fo=class extends An{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ke,this.minFilter=Ke,this.wrapR=yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var sl=class sl{constructor(t,e,n,s,r,a,o,l,h,c,m,f,u,_,b,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,h,c,m,f,u,_,b,g)}set(t,e,n,s,r,a,o,l,h,c,m,f,u,_,b,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=h,p[6]=c,p[10]=m,p[14]=f,p[3]=u,p[7]=_,p[11]=b,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new sl().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/js.setFromMatrixColumn(t,0).length(),r=1/js.setFromMatrixColumn(t,1).length(),a=1/js.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),h=Math.sin(s),c=Math.cos(r),m=Math.sin(r);if(t.order==="XYZ"){let f=a*c,u=a*m,_=o*c,b=o*m;e[0]=l*c,e[4]=-l*m,e[8]=h,e[1]=u+_*h,e[5]=f-b*h,e[9]=-o*l,e[2]=b-f*h,e[6]=_+u*h,e[10]=a*l}else if(t.order==="YXZ"){let f=l*c,u=l*m,_=h*c,b=h*m;e[0]=f+b*o,e[4]=_*o-u,e[8]=a*h,e[1]=a*m,e[5]=a*c,e[9]=-o,e[2]=u*o-_,e[6]=b+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*c,u=l*m,_=h*c,b=h*m;e[0]=f-b*o,e[4]=-a*m,e[8]=_+u*o,e[1]=u+_*o,e[5]=a*c,e[9]=b-f*o,e[2]=-a*h,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*c,u=a*m,_=o*c,b=o*m;e[0]=l*c,e[4]=_*h-u,e[8]=f*h+b,e[1]=l*m,e[5]=b*h+f,e[9]=u*h-_,e[2]=-h,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,u=a*h,_=o*l,b=o*h;e[0]=l*c,e[4]=b-f*m,e[8]=_*m+u,e[1]=m,e[5]=a*c,e[9]=-o*c,e[2]=-h*c,e[6]=u*m+_,e[10]=f-b*m}else if(t.order==="XZY"){let f=a*l,u=a*h,_=o*l,b=o*h;e[0]=l*c,e[4]=-m,e[8]=h*c,e[1]=f*m+b,e[5]=a*c,e[9]=u*m-_,e[2]=_*m-u,e[6]=o*c,e[10]=b*m+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(xp,t,yp)}lookAt(t,e,n){let s=this.elements;return Vn.subVectors(t,e),Vn.lengthSq()===0&&(Vn.z=1),Vn.normalize(),as.crossVectors(n,Vn),as.lengthSq()===0&&(Math.abs(n.z)===1?Vn.x+=1e-4:Vn.z+=1e-4,Vn.normalize(),as.crossVectors(n,Vn)),as.normalize(),qa.crossVectors(Vn,as),s[0]=as.x,s[4]=qa.x,s[8]=Vn.x,s[1]=as.y,s[5]=qa.y,s[9]=Vn.y,s[2]=as.z,s[6]=qa.z,s[10]=Vn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],h=n[12],c=n[1],m=n[5],f=n[9],u=n[13],_=n[2],b=n[6],g=n[10],p=n[14],M=n[3],v=n[7],x=n[11],E=n[15],S=s[0],d=s[4],y=s[8],P=s[12],C=s[1],k=s[5],X=s[9],I=s[13],H=s[2],q=s[6],z=s[10],U=s[14],$=s[3],O=s[7],V=s[11],Z=s[15];return r[0]=a*S+o*C+l*H+h*$,r[4]=a*d+o*k+l*q+h*O,r[8]=a*y+o*X+l*z+h*V,r[12]=a*P+o*I+l*U+h*Z,r[1]=c*S+m*C+f*H+u*$,r[5]=c*d+m*k+f*q+u*O,r[9]=c*y+m*X+f*z+u*V,r[13]=c*P+m*I+f*U+u*Z,r[2]=_*S+b*C+g*H+p*$,r[6]=_*d+b*k+g*q+p*O,r[10]=_*y+b*X+g*z+p*V,r[14]=_*P+b*I+g*U+p*Z,r[3]=M*S+v*C+x*H+E*$,r[7]=M*d+v*k+x*q+E*O,r[11]=M*y+v*X+x*z+E*V,r[15]=M*P+v*I+x*U+E*Z,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],h=t[13],c=t[2],m=t[6],f=t[10],u=t[14],_=t[3],b=t[7],g=t[11],p=t[15],M=l*u-h*f,v=o*u-h*m,x=o*f-l*m,E=a*u-h*c,S=a*f-l*c,d=a*m-o*c;return e*(b*M-g*v+p*x)-n*(_*M-g*E+p*S)+s*(_*v-b*E+p*d)-r*(_*x-b*S+g*d)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],h=t[6],c=t[10];return e*(a*c-o*h)-n*(r*c-o*l)+s*(r*h-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8],m=t[9],f=t[10],u=t[11],_=t[12],b=t[13],g=t[14],p=t[15],M=e*o-n*a,v=e*l-s*a,x=e*h-r*a,E=n*l-s*o,S=n*h-r*o,d=s*h-r*l,y=c*b-m*_,P=c*g-f*_,C=c*p-u*_,k=m*g-f*b,X=m*p-u*b,I=f*p-u*g,H=M*I-v*X+x*k+E*C-S*P+d*y;if(H===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let q=1/H;return t[0]=(o*I-l*X+h*k)*q,t[1]=(s*X-n*I-r*k)*q,t[2]=(b*d-g*S+p*E)*q,t[3]=(f*S-m*d-u*E)*q,t[4]=(l*C-a*I-h*P)*q,t[5]=(e*I-s*C+r*P)*q,t[6]=(g*x-_*d-p*v)*q,t[7]=(c*d-f*x+u*v)*q,t[8]=(a*X-o*C+h*y)*q,t[9]=(n*C-e*X-r*y)*q,t[10]=(_*S-b*x+p*M)*q,t[11]=(m*x-c*S-u*M)*q,t[12]=(o*P-a*k-l*y)*q,t[13]=(e*k-n*P+s*y)*q,t[14]=(b*v-_*E-g*M)*q,t[15]=(c*E-m*v+f*M)*q,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,h=r*a,c=r*o;return this.set(h*a+n,h*o-s*l,h*l+s*o,0,h*o+s*l,c*o+n,c*l-s*a,0,h*l-s*o,c*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,h=r+r,c=a+a,m=o+o,f=r*h,u=r*c,_=r*m,b=a*c,g=a*m,p=o*m,M=l*h,v=l*c,x=l*m,E=n.x,S=n.y,d=n.z;return s[0]=(1-(b+p))*E,s[1]=(u+x)*E,s[2]=(_-v)*E,s[3]=0,s[4]=(u-x)*S,s[5]=(1-(f+p))*S,s[6]=(g+M)*S,s[7]=0,s[8]=(_+v)*d,s[9]=(g-M)*d,s[10]=(1-(f+b))*d,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=js.set(s[0],s[1],s[2]).length(),o=js.set(s[4],s[5],s[6]).length(),l=js.set(s[8],s[9],s[10]).length();r<0&&(a=-a),si.copy(this);let h=1/a,c=1/o,m=1/l;return si.elements[0]*=h,si.elements[1]*=h,si.elements[2]*=h,si.elements[4]*=c,si.elements[5]*=c,si.elements[6]*=c,si.elements[8]*=m,si.elements[9]*=m,si.elements[10]*=m,e.setFromRotationMatrix(si),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=ti,l=!1){let h=this.elements,c=2*r/(e-t),m=2*r/(n-s),f=(e+t)/(e-t),u=(n+s)/(n-s),_,b;if(l)_=r/(a-r),b=a*r/(a-r);else if(o===ti)_=-(a+r)/(a-r),b=-2*a*r/(a-r);else if(o===dr)_=-a/(a-r),b=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=c,h[4]=0,h[8]=f,h[12]=0,h[1]=0,h[5]=m,h[9]=u,h[13]=0,h[2]=0,h[6]=0,h[10]=_,h[14]=b,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=ti,l=!1){let h=this.elements,c=2/(e-t),m=2/(n-s),f=-(e+t)/(e-t),u=-(n+s)/(n-s),_,b;if(l)_=1/(a-r),b=a/(a-r);else if(o===ti)_=-2/(a-r),b=-(a+r)/(a-r);else if(o===dr)_=-1/(a-r),b=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=c,h[4]=0,h[8]=0,h[12]=f,h[1]=0,h[5]=m,h[9]=0,h[13]=u,h[2]=0,h[6]=0,h[10]=_,h[14]=b,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};sl.prototype.isMatrix4=!0;var Ve=sl,js=new Y,si=new Ve,xp=new Y(0,0,0),yp=new Y(1,1,1),as=new Y,qa=new Y,Vn=new Y,su=new Ve,ru=new qn,Si=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],h=s[5],c=s[9],m=s[2],f=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(Pe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Pe(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-m,r),this._z=0);break;case"ZXY":this._x=Math.asin(Pe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-m,u),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Pe(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(Pe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-m,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-Pe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-c,u),this._y=0);break;default:Te("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return su.makeRotationFromQuaternion(t),this.setFromRotationMatrix(su,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ru.setFromEuler(this),this.setFromQuaternion(ru,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Si.DEFAULT_ORDER="XYZ";var _r=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},vp=0,au=new Y,Qs=new qn,Ui=new Ve,Ya=new Y,Hr=new Y,Mp=new Y,Sp=new qn,ou=new Y(1,0,0),lu=new Y(0,1,0),cu=new Y(0,0,1),hu={type:"added"},bp={type:"removed"},tr={type:"childadded",child:null},cc={type:"childremoved",child:null},hc=!0,uc=!0,tn=class i extends li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:vp++}),this.uuid=Gs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new Y,e=new Si,n=new qn,s=new Y(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ve},normalMatrix:{value:new Ie}}),this.matrix=new Ve,this.matrixWorld=new Ve,this.matrixAutoUpdate=hc,this.matrixWorldAutoUpdate=uc,this.matrixWorldNeedsUpdate=!1,this.layers=new _r,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Qs.setFromAxisAngle(t,e),this.quaternion.multiply(Qs),this}rotateOnWorldAxis(t,e){return Qs.setFromAxisAngle(t,e),this.quaternion.premultiply(Qs),this}rotateX(t){return this.rotateOnAxis(ou,t)}rotateY(t){return this.rotateOnAxis(lu,t)}rotateZ(t){return this.rotateOnAxis(cu,t)}translateOnAxis(t,e){return au.copy(t).applyQuaternion(this.quaternion),this.position.add(au.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ou,t)}translateY(t){return this.translateOnAxis(lu,t)}translateZ(t){return this.translateOnAxis(cu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ui.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ya.copy(t):Ya.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Hr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ui.lookAt(Hr,Ya,this.up):Ui.lookAt(Ya,Hr,this.up),this.quaternion.setFromRotationMatrix(Ui),s&&(Ui.extractRotation(s.matrixWorld),Qs.setFromRotationMatrix(Ui),this.quaternion.premultiply(Qs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(we("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(hu),tr.child=t,this.dispatchEvent(tr),tr.child=null):we("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(bp),cc.child=t,this.dispatchEvent(cc),cc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ui.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ui.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ui),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(hu),tr.child=t,this.dispatchEvent(tr),tr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hr,t,Mp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hr,Sp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){let m=l[h];r(t.shapes,m)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),h=a(t.textures),c=a(t.images),m=a(t.shapes),f=a(t.skeletons),u=a(t.animations),_=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),h.length>0&&(n.textures=h),c.length>0&&(n.images=c),m.length>0&&(n.shapes=m),f.length>0&&(n.skeletons=f),u.length>0&&(n.animations=u),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(o){let l=[];for(let h in o){let c=o[h];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return vi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),hc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){vi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),hc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return vi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),uc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){vi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),uc=t}};tn.DEFAULT_UP=new Y(0,1,0);var Ps=class extends tn{constructor(){super(),this.isGroup=!0,this.type="Group"}},wp={type:"move"},xr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ps,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ps,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ps,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Y,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){a=!0;for(let b of t.hand.values()){let g=e.getJointPose(b,n),p=this._getHandJoint(h,b);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let c=h.joints["index-finger-tip"],m=h.joints["thumb-tip"],f=c.position.distanceTo(m.position),u=.02,_=.005;h.inputState.pinching&&f>u+_?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&f<=u-_&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(wp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ps;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},wf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ri={h:0,s:0,l:0},Es={h:0,s:0,l:0};function fc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var de=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ln){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Oe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Oe.workingColorSpace){return this.r=t,this.g=e,this.b=n,Oe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Oe.workingColorSpace){if(t=dh(t,1),e=Pe(e,0,1),n=Pe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=fc(a,r,t+1/3),this.g=fc(a,r,t),this.b=fc(a,r,t-1/3)}return Oe.colorSpaceToWorking(this,s),this}setStyle(t,e=ln){function n(r){r!==void 0&&parseFloat(r)<1&&Te("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Te("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Te("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ln){let n=wf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Te("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ki(t.r),this.g=ki(t.g),this.b=ki(t.b),this}copyLinearToSRGB(t){return this.r=ur(t.r),this.g=ur(t.g),this.b=ur(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ln){return Oe.workingToColorSpace(Mn.copy(this),t),Math.round(Pe(Mn.r*255,0,255))*65536+Math.round(Pe(Mn.g*255,0,255))*256+Math.round(Pe(Mn.b*255,0,255))}getHexString(t=ln){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Oe.workingColorSpace){Oe.workingToColorSpace(Mn.copy(this),e);let n=Mn.r,s=Mn.g,r=Mn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,h,c=(o+a)/2;if(o===a)l=0,h=0;else{let m=a-o;switch(h=c<=.5?m/(a+o):m/(2-a-o),a){case n:l=(s-r)/m+(s<r?6:0);break;case s:l=(r-n)/m+2;break;case r:l=(n-s)/m+4;break}l/=6}return t.h=l,t.s=h,t.l=c,t}getRGB(t,e=Oe.workingColorSpace){return Oe.workingToColorSpace(Mn.copy(this),e),t.r=Mn.r,t.g=Mn.g,t.b=Mn.b,t}getStyle(t=ln){Oe.workingToColorSpace(Mn.copy(this),t);let e=Mn.r,n=Mn.g,s=Mn.b;return t!==ln?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ri),this.setHSL(ri.h+t,ri.s+e,ri.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ri),t.getHSL(Es),ri.s===0&&(ri.h=Es.h),Es.s===0&&(Es.h=ri.h);let n=Kr(ri.h,Es.h,e),s=Kr(ri.s,Es.s,e),r=Kr(ri.l,Es.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Mn=new de;de.NAMES=wf;var ra=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new de(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},us=class extends tn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Si,this.environmentIntensity=1,this.environmentRotation=new Si,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ai=new Y,Fi=new Y,dc=new Y,Oi=new Y,er=new Y,nr=new Y,uu=new Y,pc=new Y,mc=new Y,gc=new Y,_c=new We,xc=new We,yc=new We,aa=class i{constructor(t=new Y,e=new Y,n=new Y){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ai.subVectors(t,e),s.cross(ai);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ai.subVectors(s,e),Fi.subVectors(n,e),dc.subVectors(t,e);let a=ai.dot(ai),o=ai.dot(Fi),l=ai.dot(dc),h=Fi.dot(Fi),c=Fi.dot(dc),m=a*h-o*o;if(m===0)return r.set(0,0,0),null;let f=1/m,u=(h*l-o*c)*f,_=(a*c-o*l)*f;return r.set(1-u-_,_,u)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Oi)===null?!1:Oi.x>=0&&Oi.y>=0&&Oi.x+Oi.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Oi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Oi.x),l.addScaledVector(a,Oi.y),l.addScaledVector(o,Oi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return _c.setScalar(0),xc.setScalar(0),yc.setScalar(0),_c.fromBufferAttribute(t,e),xc.fromBufferAttribute(t,n),yc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(_c,r.x),a.addScaledVector(xc,r.y),a.addScaledVector(yc,r.z),a}static isFrontFacing(t,e,n,s){return ai.subVectors(n,e),Fi.subVectors(t,e),ai.cross(Fi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ai.subVectors(this.c,this.b),Fi.subVectors(this.a,this.b),ai.cross(Fi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;er.subVectors(s,n),nr.subVectors(r,n),pc.subVectors(t,n);let l=er.dot(pc),h=nr.dot(pc);if(l<=0&&h<=0)return e.copy(n);mc.subVectors(t,s);let c=er.dot(mc),m=nr.dot(mc);if(c>=0&&m<=c)return e.copy(s);let f=l*m-c*h;if(f<=0&&l>=0&&c<=0&&l-c>0)return a=l/(l-c),e.copy(n).addScaledVector(er,a);gc.subVectors(t,r);let u=er.dot(gc),_=nr.dot(gc);if(_>=0&&u<=_)return e.copy(r);let b=u*h-l*_;if(b<=0&&h>=0&&_<=0)return o=h/(h-_),e.copy(n).addScaledVector(nr,o);let g=c*_-u*m;if(g<=0&&m-c>=0&&u-_>=0)return uu.subVectors(r,s),o=(m-c)/(m-c+(u-_)),e.copy(s).addScaledVector(uu,o);let p=1/(g+b+f);return a=b*p,o=f*p,e.copy(n).addScaledVector(er,a).addScaledVector(nr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},bi=class{constructor(t=new Y(1/0,1/0,1/0),e=new Y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(oi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(oi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=oi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,oi):oi.fromBufferAttribute(r,a),oi.applyMatrix4(t.matrixWorld),this.expandByPoint(oi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),$a.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),$a.copy(n.boundingBox)),$a.applyMatrix4(t.matrixWorld),this.union($a)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,oi),oi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Wr),Za.subVectors(this.max,Wr),ir.subVectors(t.a,Wr),sr.subVectors(t.b,Wr),rr.subVectors(t.c,Wr),!vc(Tp,ir,sr,rr,Za)))return!1;os.subVectors(sr,ir),ls.subVectors(rr,sr),As.subVectors(ir,rr);let e=[0,-os.z,os.y,0,-ls.z,ls.y,0,-As.z,As.y,os.z,0,-os.x,ls.z,0,-ls.x,As.z,0,-As.x,-os.y,os.x,0,-ls.y,ls.x,0,-As.y,As.x,0];return vc(e,ir,sr,rr,Za)?(Ja.crossVectors(os,ls),e=[Ja.x,Ja.y,Ja.z],vc(e,ir,sr,rr,Za)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,oi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(oi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Bi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Bi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Bi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Bi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Bi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Bi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Bi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Bi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Bi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Bi=[new Y,new Y,new Y,new Y,new Y,new Y,new Y,new Y],oi=new Y,$a=new bi,ir=new Y,sr=new Y,rr=new Y,os=new Y,ls=new Y,As=new Y,Wr=new Y,Za=new Y,Ja=new Y,Rs=new Y,Tp=[1,0,0,0,1,0,0,0,1];function vc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Rs.fromArray(i,r);let o=s.x*Math.abs(Rs.x)+s.y*Math.abs(Rs.y)+s.z*Math.abs(Rs.z),l=t.dot(Rs),h=e.dot(Rs),c=n.dot(Rs);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>o)return!1}return!0}var an=new Y,Ka=new Kt,Ep=0,Xn=class extends li{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ep++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=_f,this.updateRanges=[],this.gpuType=Rn,this.version=0,this._normalizationScale=t!==void 0?ph(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ka.fromBufferAttribute(this,e),Ka.applyMatrix3(t),this.setXY(e,Ka.x,Ka.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)an.fromBufferAttribute(this,e),an.applyMatrix3(t),this.setXYZ(e,an.x,an.y,an.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)an.fromBufferAttribute(this,e),an.applyMatrix4(t),this.setXYZ(e,an.x,an.y,an.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)an.fromBufferAttribute(this,e),an.applyNormalMatrix(t),this.setXYZ(e,an.x,an.y,an.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)an.fromBufferAttribute(this,e),an.transformDirection(t),this.setXYZ(e,an.x,an.y,an.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Sf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):bf(t,this.array)}};var yr=class extends Xn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var vr=class extends Xn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ae=class extends Xn{constructor(t,e,n){super(new Float32Array(t),e,n)}},Ap=new bi,Xr=new Y,Mc=new Y,Vi=class{constructor(t=new Y,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Ap.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Xr.subVectors(t,this.center);let e=Xr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Xr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Mc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Xr.copy(t.center).add(Mc)),this.expandByPoint(Xr.copy(t.center).sub(Mc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Rp=0,Qn=new Ve,Sc=new tn,ar=new Y,Hn=new bi,qr=new bi,_i=new Y,ja=new Y,Qa=new Y,$e=class i extends li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Rp++}),this.uuid=Gs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Kd(t)?vr:yr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ie().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Qn.makeRotationFromQuaternion(t),this.applyMatrix4(Qn),this}rotateX(t){return Qn.makeRotationX(t),this.applyMatrix4(Qn),this}rotateY(t){return Qn.makeRotationY(t),this.applyMatrix4(Qn),this}rotateZ(t){return Qn.makeRotationZ(t),this.applyMatrix4(Qn),this}translate(t,e,n){return Qn.makeTranslation(t,e,n),this.applyMatrix4(Qn),this}scale(t,e,n){return Qn.makeScale(t,e,n),this.applyMatrix4(Qn),this}lookAt(t){return Sc.lookAt(t),Sc.updateMatrix(),this.applyMatrix4(Sc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ar).negate(),this.translate(ar.x,ar.y,ar.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ae(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Te("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new bi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){we("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Y(-1/0,-1/0,-1/0),new Y(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Hn.setFromBufferAttribute(r),this.morphTargetsRelative?(ja.addVectors(this.boundingBox.min,Hn.min),Qa.addVectors(this.boundingBox.max,Hn.max),this.boundingBox.expandByPoint(ja),this.boundingBox.expandByPoint(Qa)):(this.boundingBox.expandByPoint(Hn.min),this.boundingBox.expandByPoint(Hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&we('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Vi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){we("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Y,1/0);return}if(t){let n=this.boundingSphere.center;if(Hn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];qr.setFromBufferAttribute(o),this.morphTargetsRelative?(ja.addVectors(Hn.min,qr.min),Qa.addVectors(Hn.max,qr.max),Hn.expandByPoint(ja),Hn.expandByPoint(Qa)):(Hn.expandByPoint(qr.min),Hn.expandByPoint(qr.max))}Hn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)_i.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(_i));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let h=0,c=o.count;h<c;h++)_i.fromBufferAttribute(o,h),l&&(ar.fromBufferAttribute(t,h),_i.add(ar)),s=Math.max(s,n.distanceToSquared(_i))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&we('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){we("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Xn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],h=new Uint8Array(n.count);for(let P=0;P<n.count;P++)o[P]=new Y,l[P]=new Y;let c=new Y,m=new Y,f=new Y,u=new Kt,_=new Kt,b=new Kt,g=new Y,p=new Y;function M(P,C,k){h[P]=h[C]=h[k]=1,c.fromBufferAttribute(n,P),m.fromBufferAttribute(n,C),f.fromBufferAttribute(n,k),u.fromBufferAttribute(r,P),_.fromBufferAttribute(r,C),b.fromBufferAttribute(r,k),m.sub(c),f.sub(c),_.sub(u),b.sub(u);let X=1/(_.x*b.y-b.x*_.y);isFinite(X)&&(g.copy(m).multiplyScalar(b.y).addScaledVector(f,-_.y).multiplyScalar(X),p.copy(f).multiplyScalar(_.x).addScaledVector(m,-b.x).multiplyScalar(X),o[P].add(g),o[C].add(g),o[k].add(g),l[P].add(p),l[C].add(p),l[k].add(p))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let P=0,C=v.length;P<C;++P){let k=v[P],X=k.start,I=k.count;for(let H=X,q=Math.min(t.count,X+I);H<q;H+=3)M(t.getX(H+0),t.getX(H+1),t.getX(H+2))}let x=new Y,E=new Y,S=new Y,d=new Y;function y(P){S.fromBufferAttribute(s,P),d.copy(S);let C=o[P];x.copy(C),x.sub(S.multiplyScalar(S.dot(C))).normalize(),x.lengthSq()===0&&(Math.abs(d.x)<.9?x.set(1,0,0):x.set(0,1,0),x.crossVectors(d,x).normalize()),E.crossVectors(d,C);let X=E.dot(l[P])<0?-1:1;a.setXYZW(P,x.x,x.y,x.z,X)}for(let P=0,C=n.count;P<C;++P)h[P]&&y(P);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Xn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,u=n.count;f<u;f++)n.setXYZ(f,0,0,0);let s=new Y,r=new Y,a=new Y,o=new Y,l=new Y,h=new Y,c=new Y,m=new Y;if(t)for(let f=0,u=t.count;f<u;f+=3){let _=t.getX(f+0),b=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,b),a.fromBufferAttribute(e,g),c.subVectors(a,r),m.subVectors(s,r),c.cross(m),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,b),h.fromBufferAttribute(n,g),o.add(c),l.add(c),h.add(c),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(b,l.x,l.y,l.z),n.setXYZ(g,h.x,h.y,h.z)}else for(let f=0,u=e.count;f<u;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),c.subVectors(a,r),m.subVectors(s,r),c.cross(m),n.setXYZ(f+0,c.x,c.y,c.z),n.setXYZ(f+1,c.x,c.y,c.z),n.setXYZ(f+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)_i.fromBufferAttribute(t,e),_i.normalize(),t.setXYZ(e,_i.x,_i.y,_i.z)}toNonIndexed(){function t(o,l){let h=o.array,c=o.itemSize,m=o.normalized,f=new h.constructor(l.length*c),u=0,_=0;for(let b=0,g=l.length;b<g;b++){o.isInterleavedBufferAttribute?u=l[b]*o.data.stride+o.offset:u=l[b]*c;for(let p=0;p<c;p++)f[_++]=h[u++]}return new Xn(f,c,m)}if(this.index===null)return Te("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],h=t(l,n);e.setAttribute(o,h)}let r=this.morphAttributes;for(let o in r){let l=[],h=r[o];for(let c=0,m=h.length;c<m;c++){let f=h[c],u=t(f,n);l.push(u)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let h=a[o];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let h=n[l];t.data.attributes[l]=h.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],c=[];for(let m=0,f=h.length;m<f;m++){let u=h[m];c.push(u.toJSON(t.data))}c.length>0&&(s[l]=c,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let h in s){let c=s[h];this.setAttribute(h,c.clone(e))}let r=t.morphAttributes;for(let h in r){let c=[],m=r[h];for(let f=0,u=m.length;f<u;f++)c.push(m[f].clone(e));this.morphAttributes[h]=c}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let h=0,c=a.length;h<c;h++){let m=a[h];this.addGroup(m.start,m.count,m.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var bc=new Y,Cp=new Y,Ip=new Ie,Wn=class{constructor(t=new Y(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=bc.subVectors(n,e).cross(Cp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(bc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Ip.getNormalMatrix(t),s=this.coplanarPoint(bc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Pp=0,wi=class extends li{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Pp++}),this.uuid=Gs(),this.name="",this.type="Material",this.blending=Cr,this.side=vs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=qc,this.blendDst=Yc,this.blendEquation=Bs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new de(0,0,0),this.blendAlpha=0,this.depthFunc=fr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=uf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=wo,this.stencilZFail=wo,this.stencilZPass=wo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Te(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Te(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new de().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Wn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Kt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Kt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var zi=new Y,wc=new Y,to=new Y,eo=new Y,fs=class{constructor(t=new Y,e=new Y(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,zi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=zi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(zi.copy(this.origin).addScaledVector(this.direction,e),zi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){wc.copy(t).add(e).multiplyScalar(.5),to.copy(e).sub(t).normalize(),eo.copy(this.origin).sub(wc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(to),o=eo.dot(this.direction),l=-eo.dot(to),h=eo.lengthSq(),c=Math.abs(1-a*a),m,f,u,_;if(c>0)if(m=a*l-o,f=a*o-l,_=r*c,m>=0)if(f>=-_)if(f<=_){let b=1/c;m*=b,f*=b,u=m*(m+a*f+2*o)+f*(a*m+f+2*l)+h}else f=r,m=Math.max(0,-(a*f+o)),u=-m*m+f*(f+2*l)+h;else f=-r,m=Math.max(0,-(a*f+o)),u=-m*m+f*(f+2*l)+h;else f<=-_?(m=Math.max(0,-(-a*r+o)),f=m>0?-r:Math.min(Math.max(-r,-l),r),u=-m*m+f*(f+2*l)+h):f<=_?(m=0,f=Math.min(Math.max(-r,-l),r),u=f*(f+2*l)+h):(m=Math.max(0,-(a*r+o)),f=m>0?r:Math.min(Math.max(-r,-l),r),u=-m*m+f*(f+2*l)+h);else f=a>0?-r:r,m=Math.max(0,-(a*f+o)),u=-m*m+f*(f+2*l)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,m),s&&s.copy(wc).addScaledVector(to,f),u}intersectSphere(t,e){if(t.radius<0)return null;zi.subVectors(t.center,this.origin);let n=zi.dot(this.direction),s=zi.dot(zi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,h=1/this.direction.x,c=1/this.direction.y,m=1/this.direction.z,f=this.origin;return h>=0?(n=(t.min.x-f.x)*h,s=(t.max.x-f.x)*h):(n=(t.max.x-f.x)*h,s=(t.min.x-f.x)*h),c>=0?(r=(t.min.y-f.y)*c,a=(t.max.y-f.y)*c):(r=(t.max.y-f.y)*c,a=(t.min.y-f.y)*c),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),m>=0?(o=(t.min.z-f.z)*m,l=(t.max.z-f.z)*m):(o=(t.max.z-f.z)*m,l=(t.min.z-f.z)*m),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,zi)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,h=o.y,c=o.z,m=t.x-a.x,f=t.y-a.y,u=t.z-a.z,_=e.x-a.x,b=e.y-a.y,g=e.z-a.z,p=n.x-a.x,M=n.y-a.y,v=n.z-a.z,x=Math.abs(l),E=Math.abs(h),S=Math.abs(c),d,y,P,C,k,X,I,H,q,z,U,$;if(x>=E&&x>=S?(P=l,X=m,q=_,$=p,l>=0?(d=h,y=c,C=f,k=u,I=b,H=g,z=M,U=v):(d=c,y=h,C=u,k=f,I=g,H=b,z=v,U=M)):E>=S?(P=h,X=f,q=b,$=M,h>=0?(d=c,y=l,C=u,k=m,I=g,H=_,z=v,U=p):(d=l,y=c,C=m,k=u,I=_,H=g,z=p,U=v)):(P=c,X=u,q=g,$=v,c>=0?(d=l,y=h,C=m,k=f,I=_,H=b,z=p,U=M):(d=h,y=l,C=f,k=m,I=b,H=_,z=M,U=p)),P===0)return null;let O=d/P,V=y/P,Z=1/P,st=C-O*X,vt=k-V*X,W=I-O*q,at=H-V*q,ft=z-O*$,Ct=U-V*$,Mt=ft*at-Ct*W,Lt=st*Ct-vt*ft,Zt=W*vt-at*st;if(s){if(Mt<0||Lt<0||Zt<0)return null}else if((Mt<0||Lt<0||Zt<0)&&(Mt>0||Lt>0||Zt>0))return null;let K=Mt+Lt+Zt;if(K===0)return null;let G=Z*(Mt*X+Lt*q+Zt*$);return(K>0?G<0:G>0)?null:this.at(G/K,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ln=class extends wi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new de(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Si,this.combine=rl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},fu=new Ve,Cs=new fs,no=new Vi,du=new Y,io=new Y,so=new Y,ro=new Y,pu=new Y,mu=new Y,gu=new Y,ao=new Kt,oo=new Kt,lo=new Kt,Tc=new We,co=new We,_u=new Y,ho=new Y,ve=class extends tn{constructor(t=new $e,e=new Ln){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){co.setScalar(0);for(let h=0,c=a.length;h<c;h++){let m=l[h];m!==0&&(Tc.fromBufferAttribute(a[h],e),o?co.addScaledVector(Tc,m):co.addScaledVector(Tc.sub(n),m))}n.add(co)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),no.copy(n.boundingSphere),no.applyMatrix4(r),Cs.copy(t.ray).recast(t.near),!(no.containsPoint(Cs.origin)===!1&&(Cs.intersectSphere(no,du)===null||Cs.origin.distanceToSquared(du)>(t.far-t.near)**2))&&(fu.copy(r).invert(),Cs.copy(t.ray).applyMatrix4(fu),!(n.boundingBox!==null&&Cs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Cs)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,h=r.attributes.uv,c=r.attributes.uv1,m=r.attributes.normal,f=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,b=f.length;_<b;_++){let g=f[_],p=a[g.materialIndex],M=Math.max(g.start,u.start),v=Math.min(o.count,Math.min(g.start+g.count,u.start+u.count));for(let x=M,E=v;x<E;x+=3){let S=o.getX(x),d=o.getX(x+1),y=o.getX(x+2);s=uo(this,p,t,n,h,c,m,S,d,y),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let _=Math.max(0,u.start),b=Math.min(o.count,u.start+u.count);for(let g=_,p=b;g<p;g+=3){let M=o.getX(g),v=o.getX(g+1),x=o.getX(g+2);s=uo(this,a,t,n,h,c,m,M,v,x),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,b=f.length;_<b;_++){let g=f[_],p=a[g.materialIndex],M=Math.max(g.start,u.start),v=Math.min(l.count,Math.min(g.start+g.count,u.start+u.count));for(let x=M,E=v;x<E;x+=3){let S=x,d=x+1,y=x+2;s=uo(this,p,t,n,h,c,m,S,d,y),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let _=Math.max(0,u.start),b=Math.min(l.count,u.start+u.count);for(let g=_,p=b;g<p;g+=3){let M=g,v=g+1,x=g+2;s=uo(this,a,t,n,h,c,m,M,v,x),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Lp(i,t,e,n,s,r,a,o){let l;if(t.side===hn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===vs,o),l===null)return null;ho.copy(o),ho.applyMatrix4(i.matrixWorld);let h=e.ray.origin.distanceTo(ho);return h<e.near||h>e.far?null:{distance:h,point:ho.clone(),object:i}}function uo(i,t,e,n,s,r,a,o,l,h){i.getVertexAttribute("position",o,io),i.getVertexAttribute("position",l,so),i.getVertexAttribute("position",h,ro);let c=Lp(i,t,e,n,io,so,ro,_u);if(c){let m=new Y;aa.getBarycoord(_u,io,so,ro,m),s&&(i.getVertexAttribute("uv",o,ao),i.getVertexAttribute("uv",l,oo),i.getVertexAttribute("uv",h,lo),c.uv=new Kt().addScaledVector(ao,m.x).addScaledVector(oo,m.y).addScaledVector(lo,m.z)),r&&(i.getVertexAttribute("uv1",o,ao),i.getVertexAttribute("uv1",l,oo),i.getVertexAttribute("uv1",h,lo),c.uv1=new Kt().addScaledVector(ao,m.x).addScaledVector(oo,m.y).addScaledVector(lo,m.z)),a&&(i.getVertexAttribute("normal",o,pu),i.getVertexAttribute("normal",l,mu),i.getVertexAttribute("normal",h,gu),c.normal=new Y().addScaledVector(pu,m.x).addScaledVector(mu,m.y).addScaledVector(gu,m.z),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));let f={a:o,b:l,c:h,normal:new Y,materialIndex:0};aa.getNormal(io,so,ro,f.normal),c.face=f,c.barycoord=m}return c}var oa=class extends An{constructor(t=null,e=1,n=1,s,r,a,o,l,h=Ke,c=Ke,m,f){super(null,a,o,l,h,c,s,r,m,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Mr=class extends Xn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},or=new Ve,xu=new Ve,fo=[],yu=new bi,Dp=new Ve,Yr=new ve,$r=new Vi,gn=class extends ve{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Mr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Dp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new bi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,or),yu.copy(t.boundingBox).applyMatrix4(or),this.boundingBox.union(yu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Vi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,or),$r.copy(t.boundingSphere).applyMatrix4(or),this.boundingSphere.union($r)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Yr.geometry=this.geometry,Yr.material=this.material,Yr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),$r.copy(this.boundingSphere),$r.applyMatrix4(n),t.ray.intersectsSphere($r)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,or),xu.multiplyMatrices(n,or),Yr.matrixWorld=xu,Yr.raycast(t,fo);for(let a=0,o=fo.length;a<o;a++){let l=fo[a];l.instanceId=r,l.object=this,e.push(l)}fo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Mr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new oa(new Float32Array(s*this.count),s,this.count,hl,Rn));let r=this.morphTexture.source.data.data,a=0;for(let h=0;h<n.length;h++)a+=n[h];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Is=new Vi,Np=new Kt(.5,.5),po=new Y,ds=class{constructor(t=new Wn,e=new Wn,n=new Wn,s=new Wn,r=new Wn,a=new Wn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ti,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],h=r[3],c=r[4],m=r[5],f=r[6],u=r[7],_=r[8],b=r[9],g=r[10],p=r[11],M=r[12],v=r[13],x=r[14],E=r[15];if(s[0].setComponents(h-a,u-c,p-_,E-M).normalize(),s[1].setComponents(h+a,u+c,p+_,E+M).normalize(),s[2].setComponents(h+o,u+m,p+b,E+v).normalize(),s[3].setComponents(h-o,u-m,p-b,E-v).normalize(),n)s[4].setComponents(l,f,g,x).normalize(),s[5].setComponents(h-l,u-f,p-g,E-x).normalize();else if(s[4].setComponents(h-l,u-f,p-g,E-x).normalize(),e===ti)s[5].setComponents(h+l,u+f,p+g,E+x).normalize();else if(e===dr)s[5].setComponents(l,f,g,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Is.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Is.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Is)}intersectsSprite(t){Is.center.set(0,0,0);let e=Np.distanceTo(t.center);return Is.radius=.7071067811865476+e,Is.applyMatrix4(t.matrixWorld),this.intersectsSphere(Is)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(po.x=s.normal.x>0?t.max.x:t.min.x,po.y=s.normal.y>0?t.max.y:t.min.y,po.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(po)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},vu=new Ve,Oo=class i{constructor(){this.coordinateSystem=ti,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];vu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ds),n[s].setFromProjectionMatrix(vu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ds),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Ti=class extends wi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new de(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Mu=new Ve,Nc=new fs,mo=new Vi,go=new Y,Hi=class extends tn{constructor(t=new $e,e=new Ti){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),mo.copy(n.boundingSphere),mo.applyMatrix4(s),mo.radius+=r,t.ray.intersectsSphere(mo)===!1)return;Mu.copy(s).invert(),Nc.copy(t.ray).applyMatrix4(Mu);let o=r/s.getMaxScaleOnAxis(),l=o*o,h=n.index,m=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),u=Math.min(h.count,a.start+a.count);for(let _=f,b=u;_<b;_++){let g=h.getX(_);go.fromBufferAttribute(m,g),Su(go,g,l,s,t,e,this)}}else{let f=Math.max(0,a.start),u=Math.min(m.count,a.start+a.count);for(let _=f,b=u;_<b;_++)go.fromBufferAttribute(m,_),Su(go,_,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Su(i,t,e,n,s,r,a){let o=Nc.distanceSqToPoint(i);if(o<e){let l=new Y;Nc.closestPointToPoint(i,l),l.applyMatrix4(n);let h=s.ray.origin.distanceTo(l);if(h<s.near||h>s.far)return;r.push({distance:h,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var la=class extends An{constructor(t=[],e=qi,n,s,r,a,o,l,h,c){super(t,e,n,s,r,a,o,l,h,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ei=class extends An{constructor(t,e,n,s,r,a,o,l,h){super(t,e,n,s,r,a,o,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Wi=class extends An{constructor(t,e,n=hi,s,r,a,o=Ke,l=Ke,h,c=Mi,m=1){if(c!==Mi&&c!==Ci)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:m};super(f,s,r,a,o,l,c,n,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new gr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ca=class extends Wi{constructor(t,e=hi,n=qi,s,r,a=Ke,o=Ke,l,h=Mi){let c={width:t,height:t,depth:1},m=[c,c,c,c,c,c];super(t,t,e,n,s,r,a,o,l,h),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ha=class extends An{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},_n=class i extends $e{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],h=[],c=[],m=[],f=0,u=0;_("z","y","x",-1,-1,n,e,t,a,r,0),_("z","y","x",1,-1,n,e,-t,a,r,1),_("x","z","y",1,1,t,n,e,s,a,2),_("x","z","y",1,-1,t,n,-e,s,a,3),_("x","y","z",1,-1,t,e,n,s,r,4),_("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ae(h,3)),this.setAttribute("normal",new Ae(c,3)),this.setAttribute("uv",new Ae(m,2));function _(b,g,p,M,v,x,E,S,d,y,P){let C=x/d,k=E/y,X=x/2,I=E/2,H=S/2,q=d+1,z=y+1,U=0,$=0,O=new Y;for(let V=0;V<z;V++){let Z=V*k-I;for(let st=0;st<q;st++){let vt=st*C-X;O[b]=vt*M,O[g]=Z*v,O[p]=H,h.push(O.x,O.y,O.z),O[b]=0,O[g]=0,O[p]=S>0?1:-1,c.push(O.x,O.y,O.z),m.push(st/d),m.push(1-V/y),U+=1}}for(let V=0;V<y;V++)for(let Z=0;Z<d;Z++){let st=f+Z+q*V,vt=f+Z+q*(V+1),W=f+(Z+1)+q*(V+1),at=f+(Z+1)+q*V;l.push(st,vt,at),l.push(vt,W,at),$+=6}o.addGroup(u,$,P),u+=$,f+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var cn=class i extends $e{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let h=this;s=Math.floor(s),r=Math.floor(r);let c=[],m=[],f=[],u=[],_=0,b=[],g=n/2,p=0;M(),a===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(c),this.setAttribute("position",new Ae(m,3)),this.setAttribute("normal",new Ae(f,3)),this.setAttribute("uv",new Ae(u,2));function M(){let x=new Y,E=new Y,S=0,d=(e-t)/n;for(let y=0;y<=r;y++){let P=[],C=y/r,k=C*(e-t)+t;for(let X=0;X<=s;X++){let I=X/s,H=I*l+o,q=Math.sin(H),z=Math.cos(H);E.x=k*q,E.y=-C*n+g,E.z=k*z,m.push(E.x,E.y,E.z),x.set(q,d,z).normalize(),f.push(x.x,x.y,x.z),u.push(I,1-C),P.push(_++)}b.push(P)}for(let y=0;y<s;y++)for(let P=0;P<r;P++){let C=b[P][y],k=b[P+1][y],X=b[P+1][y+1],I=b[P][y+1];(t>0||P!==0)&&(c.push(C,k,I),S+=3),(e>0||P!==r-1)&&(c.push(k,X,I),S+=3)}h.addGroup(p,S,0),p+=S}function v(x){let E=_,S=new Kt,d=new Y,y=0,P=x===!0?t:e,C=x===!0?1:-1;for(let X=1;X<=s;X++)m.push(0,g*C,0),f.push(0,C,0),u.push(.5,.5),_++;let k=_;for(let X=0;X<=s;X++){let H=X/s*l+o,q=Math.cos(H),z=Math.sin(H);d.x=P*z,d.y=g*C,d.z=P*q,m.push(d.x,d.y,d.z),f.push(0,C,0),S.x=q*.5+.5,S.y=z*.5*C+.5,u.push(S.x,S.y),_++}for(let X=0;X<s;X++){let I=E+X,H=k+X;x===!0?c.push(H,H+1,I):c.push(H+1,H,I),y+=3}h.addGroup(p,y,x===!0?1:2),p+=y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Dn=class i extends cn{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Bo=class i extends $e{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),h(n),c(),this.setAttribute("position",new Ae(r,3)),this.setAttribute("normal",new Ae(r.slice(),3)),this.setAttribute("uv",new Ae(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(M){let v=new Y,x=new Y,E=new Y;for(let S=0;S<e.length;S+=3)u(e[S+0],v),u(e[S+1],x),u(e[S+2],E),l(v,x,E,M)}function l(M,v,x,E){let S=E+1,d=[];for(let y=0;y<=S;y++){d[y]=[];let P=M.clone().lerp(x,y/S),C=v.clone().lerp(x,y/S),k=S-y;for(let X=0;X<=k;X++)X===0&&y===S?d[y][X]=P:d[y][X]=P.clone().lerp(C,X/k)}for(let y=0;y<S;y++)for(let P=0;P<2*(S-y)-1;P++){let C=Math.floor(P/2);P%2===0?(f(d[y][C+1]),f(d[y+1][C]),f(d[y][C])):(f(d[y][C+1]),f(d[y+1][C+1]),f(d[y+1][C]))}}function h(M){let v=new Y;for(let x=0;x<r.length;x+=3)v.x=r[x+0],v.y=r[x+1],v.z=r[x+2],v.normalize().multiplyScalar(M),r[x+0]=v.x,r[x+1]=v.y,r[x+2]=v.z}function c(){let M=new Y;for(let v=0;v<r.length;v+=3){M.x=r[v+0],M.y=r[v+1],M.z=r[v+2];let x=g(M)/2/Math.PI+.5,E=p(M)/Math.PI+.5;a.push(x,1-E)}_(),m()}function m(){for(let M=0;M<a.length;M+=6){let v=a[M+0],x=a[M+2],E=a[M+4],S=Math.max(v,x,E),d=Math.min(v,x,E);S>.9&&d<.1&&(v<.2&&(a[M+0]+=1),x<.2&&(a[M+2]+=1),E<.2&&(a[M+4]+=1))}}function f(M){r.push(M.x,M.y,M.z)}function u(M,v){let x=M*3;v.x=t[x+0],v.y=t[x+1],v.z=t[x+2]}function _(){let M=new Y,v=new Y,x=new Y,E=new Y,S=new Kt,d=new Kt,y=new Kt;for(let P=0,C=0;P<r.length;P+=9,C+=6){M.set(r[P+0],r[P+1],r[P+2]),v.set(r[P+3],r[P+4],r[P+5]),x.set(r[P+6],r[P+7],r[P+8]),S.set(a[C+0],a[C+1]),d.set(a[C+2],a[C+3]),y.set(a[C+4],a[C+5]),E.copy(M).add(v).add(x).divideScalar(3);let k=g(E);b(S,C+0,M,k),b(d,C+2,v,k),b(y,C+4,x,k)}}function b(M,v,x,E){E<0&&M.x===1&&(a[v]=M.x-1),x.x===0&&x.z===0&&(a[v]=E/2/Math.PI+.5)}function g(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var $n=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Te("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,h;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),h=n[s]-a,h<0)o=s+1;else if(h>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let c=n[s],f=n[s+1]-c,u=(a-c)/f;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new Kt:new Y);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new Y,s=[],r=[],a=[],o=new Y,l=new Ve;for(let u=0;u<=t;u++){let _=u/t;s[u]=this.getTangentAt(_,new Y)}r[0]=new Y,a[0]=new Y;let h=Number.MAX_VALUE,c=Math.abs(s[0].x),m=Math.abs(s[0].y),f=Math.abs(s[0].z);c<=h&&(h=c,n.set(1,0,0)),m<=h&&(h=m,n.set(0,1,0)),f<=h&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(s[u-1],s[u]),o.length()>Number.EPSILON){o.normalize();let _=Math.acos(Pe(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(o,_))}a[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(Pe(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(u=-u);for(let _=1;_<=t;_++)r[_].applyMatrix4(l.makeRotationAxis(s[_],u*_)),a[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Sr=class extends $n{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new Kt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),h=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let c=Math.cos(this.aRotation),m=Math.sin(this.aRotation),f=l-this.aX,u=h-this.aY;l=f*c-u*m+this.aX,h=f*m+u*c+this.aY}return n.set(l,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},zo=class extends Sr{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function mh(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,h){s(a,o,h*(o-r),h*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,h,c,m){let f=(a-r)/h-(o-r)/(h+c)+(o-a)/c,u=(o-a)/c-(l-a)/(c+m)+(l-o)/m;f*=c,u*=c,s(a,o,f,u)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var bu=new Y,wu=new Y,Ec=new mh,Ac=new mh,Rc=new mh,ps=class extends $n{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new Y){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let h,c;this.closed||o>0?h=s[(o-1)%r]:(wu.subVectors(s[0],s[1]).add(s[0]),h=wu);let m=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?c=s[(o+2)%r]:(bu.subVectors(s[r-1],s[r-2]).add(s[r-1]),c=bu),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,_=Math.pow(h.distanceToSquared(m),u),b=Math.pow(m.distanceToSquared(f),u),g=Math.pow(f.distanceToSquared(c),u);b<1e-4&&(b=1),_<1e-4&&(_=b),g<1e-4&&(g=b),Ec.initNonuniformCatmullRom(h.x,m.x,f.x,c.x,_,b,g),Ac.initNonuniformCatmullRom(h.y,m.y,f.y,c.y,_,b,g),Rc.initNonuniformCatmullRom(h.z,m.z,f.z,c.z,_,b,g)}else this.curveType==="catmullrom"&&(Ec.initCatmullRom(h.x,m.x,f.x,c.x,this.tension),Ac.initCatmullRom(h.y,m.y,f.y,c.y,this.tension),Rc.initCatmullRom(h.z,m.z,f.z,c.z,this.tension));return n.set(Ec.calc(l),Ac.calc(l),Rc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Y().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Tu(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function Up(i,t){let e=1-i;return e*e*t}function Fp(i,t){return 2*(1-i)*i*t}function Op(i,t){return i*i*t}function jr(i,t,e,n){return Up(i,t)+Fp(i,e)+Op(i,n)}function Bp(i,t){let e=1-i;return e*e*e*t}function zp(i,t){let e=1-i;return 3*e*e*i*t}function kp(i,t){return 3*(1-i)*i*i*t}function Gp(i,t){return i*i*i*t}function Qr(i,t,e,n,s){return Bp(i,t)+zp(i,e)+kp(i,n)+Gp(i,s)}var ua=class extends $n{constructor(t=new Kt,e=new Kt,n=new Kt,s=new Kt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Kt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Qr(t,s.x,r.x,a.x,o.x),Qr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ko=class extends $n{constructor(t=new Y,e=new Y,n=new Y,s=new Y){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Y){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Qr(t,s.x,r.x,a.x,o.x),Qr(t,s.y,r.y,a.y,o.y),Qr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},fa=class extends $n{constructor(t=new Kt,e=new Kt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Kt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Kt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Go=class extends $n{constructor(t=new Y,e=new Y){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new Y){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Y){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},da=class extends $n{constructor(t=new Kt,e=new Kt,n=new Kt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Kt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(jr(t,s.x,r.x,a.x),jr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},pa=class extends $n{constructor(t=new Y,e=new Y,n=new Y){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Y){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(jr(t,s.x,r.x,a.x),jr(t,s.y,r.y,a.y),jr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ma=class extends $n{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Kt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],h=s[a],c=s[a>s.length-2?s.length-1:a+1],m=s[a>s.length-3?s.length-1:a+2];return n.set(Tu(o,l.x,h.x,c.x,m.x),Tu(o,l.y,h.y,c.y,m.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Kt().fromArray(s))}return this}},Uc=Object.freeze({__proto__:null,ArcCurve:zo,CatmullRomCurve3:ps,CubicBezierCurve:ua,CubicBezierCurve3:ko,EllipseCurve:Sr,LineCurve:fa,LineCurve3:Go,QuadraticBezierCurve:da,QuadraticBezierCurve3:pa,SplineCurve:ma}),Vo=class extends $n{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Uc[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),h=l===0?0:1-a/l;return o.getPointAt(h,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let h=0;h<l.length;h++){let c=l[h];n&&n.equals(c)||(e.push(c),n=c)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Uc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Ls=class extends Vo{constructor(t){super(),this.type="Path",this.currentPoint=new Kt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new fa(this.currentPoint.clone(),new Kt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new da(this.currentPoint.clone(),new Kt(t,e),new Kt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new ua(this.currentPoint.clone(),new Kt(t,e),new Kt(n,s),new Kt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new ma(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let h=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(t+h,e+c,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let h=new Sr(t,e,n,s,r,a,o,l);if(this.curves.length>0){let m=h.getPoint(0);m.equals(this.currentPoint)||this.lineTo(m.x,m.y)}this.curves.push(h);let c=h.getPoint(1);return this.currentPoint.copy(c),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},br=class extends Ls{constructor(t){super(t),this.uuid=Gs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Ls().fromJSON(s))}return this}};function Vp(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Tf(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,h;if(n&&(r=Yp(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let c=o,m=l;for(let f=e;f<s;f+=e){let u=i[f],_=i[f+1];u<o&&(o=u),_<l&&(l=_),u>c&&(c=u),_>m&&(m=_)}h=Math.max(c-o,m-l),h=h!==0?32767/h:0}return ga(r,a,e,o,l,h,0),a}function Tf(i,t,e,n,s){let r;if(s===sm(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=Eu(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Eu(a/n|0,i[a],i[a+1],r);return r&&wr(r,r.next)&&(xa(r),r=r.next),r}function Ds(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(wr(e,e.next)||Je(e.prev,e,e.next)===0)){if(xa(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ga(i,t,e,n,s,r,a){if(!i)return;!a&&r&&jp(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,h=i.next;if(r?Wp(i,n,s,r):Hp(i)){t.push(l.i,i.i,h.i),xa(i),i=h.next,o=h.next;continue}if(i=h,i===o){a?a===1?(i=Xp(Ds(i),t),ga(i,t,e,n,s,r,2)):a===2&&qp(i,t,e,n,s,r):ga(Ds(i),t,e,n,s,r,1);break}}}function Hp(i){let t=i.prev,e=i,n=i.next;if(Je(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,h=n.y,c=Math.min(s,r,a),m=Math.min(o,l,h),f=Math.max(s,r,a),u=Math.max(o,l,h),_=n.next;for(;_!==t;){if(_.x>=c&&_.x<=f&&_.y>=m&&_.y<=u&&Zr(s,o,r,l,a,h,_.x,_.y)&&Je(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function Wp(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Je(s,r,a)>=0)return!1;let o=s.x,l=r.x,h=a.x,c=s.y,m=r.y,f=a.y,u=Math.min(o,l,h),_=Math.min(c,m,f),b=Math.max(o,l,h),g=Math.max(c,m,f),p=Fc(u,_,t,e,n),M=Fc(b,g,t,e,n),v=i.prevZ,x=i.nextZ;for(;v&&v.z>=p&&x&&x.z<=M;){if(v.x>=u&&v.x<=b&&v.y>=_&&v.y<=g&&v!==s&&v!==a&&Zr(o,c,l,m,h,f,v.x,v.y)&&Je(v.prev,v,v.next)>=0||(v=v.prevZ,x.x>=u&&x.x<=b&&x.y>=_&&x.y<=g&&x!==s&&x!==a&&Zr(o,c,l,m,h,f,x.x,x.y)&&Je(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;v&&v.z>=p;){if(v.x>=u&&v.x<=b&&v.y>=_&&v.y<=g&&v!==s&&v!==a&&Zr(o,c,l,m,h,f,v.x,v.y)&&Je(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;x&&x.z<=M;){if(x.x>=u&&x.x<=b&&x.y>=_&&x.y<=g&&x!==s&&x!==a&&Zr(o,c,l,m,h,f,x.x,x.y)&&Je(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Xp(i,t){let e=i;do{let n=e.prev,s=e.next.next;!wr(n,s)&&Af(n,e,e.next,s)&&_a(n,s)&&_a(s,n)&&(t.push(n.i,e.i,s.i),xa(e),xa(e.next),e=i=s),e=e.next}while(e!==i);return Ds(e)}function qp(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&em(a,o)){let l=Rf(a,o);a=Ds(a,a.next),l=Ds(l,l.next),ga(a,t,e,n,s,r,0),ga(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Yp(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,h=Tf(i,o,l,n,!1);h===h.next&&(h.steiner=!0),s.push(tm(h))}s.sort($p);for(let r=0;r<s.length;r++)e=Zp(s[r],e);return e}function $p(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Zp(i,t){let e=Jp(i,t);if(!e)return t;let n=Rf(e,i);return Ds(n,n.next),Ds(e,e.next)}function Jp(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(wr(i,e))return e;do{if(wr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let m=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(m<=n&&m>r&&(r=m,a=e.x<e.next.x?e:e.next,m===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,h=a.y,c=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Ef(s<h?n:r,s,l,h,s<h?r:n,s,e.x,e.y)){let m=Math.abs(s-e.y)/(n-e.x);_a(e,i)&&(m<c||m===c&&(e.x>a.x||e.x===a.x&&Kp(a,e)))&&(a=e,c=m)}e=e.next}while(e!==o);return a}function Kp(i,t){return Je(i.prev,i,t.prev)<0&&Je(t.next,i,i.next)<0}function jp(i,t,e,n){let s=i;do s.z===0&&(s.z=Fc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Qp(s)}function Qp(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let h=0;h<e&&(o++,a=a.nextZ,!!a);h++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Fc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function tm(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Ef(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Zr(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&Ef(i,t,e,n,s,r,a,o)}function em(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!nm(i,t)&&(_a(i,t)&&_a(t,i)&&im(i,t)&&(Je(i.prev,i,t.prev)||Je(i,t.prev,t))||wr(i,t)&&Je(i.prev,i,i.next)>0&&Je(t.prev,t,t.next)>0)}function Je(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function wr(i,t){return i.x===t.x&&i.y===t.y}function Af(i,t,e,n){let s=xo(Je(i,t,e)),r=xo(Je(i,t,n)),a=xo(Je(e,n,i)),o=xo(Je(e,n,t));return!!(s!==r&&a!==o||s===0&&_o(i,e,t)||r===0&&_o(i,n,t)||a===0&&_o(e,i,n)||o===0&&_o(e,t,n))}function _o(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function xo(i){return i>0?1:i<0?-1:0}function nm(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Af(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function _a(i,t){return Je(i.prev,i,i.next)<0?Je(i,t,i.next)>=0&&Je(i,i.prev,t)>=0:Je(i,t,i.prev)<0||Je(i,i.next,t)<0}function im(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Rf(i,t){let e=Oc(i.i,i.x,i.y),n=Oc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Eu(i,t,e,n){let s=Oc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function xa(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Oc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function sm(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Bc=class{static triangulate(t,e,n=2){return Vp(t,e,n)}},hs=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Au(t),Ru(n,t);let a=t.length;e.forEach(Au);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Ru(n,e[l]);let o=Bc.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Au(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Ru(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Xi=class i extends Bo{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Zn=class i extends $e{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),h=o+1,c=l+1,m=t/o,f=e/l,u=[],_=[],b=[],g=[];for(let p=0;p<c;p++){let M=p*f-a;for(let v=0;v<h;v++){let x=v*m-r;_.push(x,-M,0),b.push(0,0,1),g.push(v/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<o;M++){let v=M+h*p,x=M+h*(p+1),E=M+1+h*(p+1),S=M+1+h*p;u.push(v,x,S),u.push(x,E,S)}this.setIndex(u),this.setAttribute("position",new Ae(_,3)),this.setAttribute("normal",new Ae(b,3)),this.setAttribute("uv",new Ae(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},ya=class i extends $e{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],h=[],c=[],m=t,f=(e-t)/s,u=new Y,_=new Kt;for(let b=0;b<=s;b++){for(let g=0;g<=n;g++){let p=r+g/n*a;u.x=m*Math.cos(p),u.y=m*Math.sin(p),l.push(u.x,u.y,u.z),h.push(0,0,1),_.x=(u.x/e+1)/2,_.y=(u.y/e+1)/2,c.push(_.x,_.y)}m+=f}for(let b=0;b<s;b++){let g=b*(n+1);for(let p=0;p<n;p++){let M=p+g,v=M,x=M+n+1,E=M+n+2,S=M+1;o.push(v,x,S),o.push(x,E,S)}}this.setIndex(o),this.setAttribute("position",new Ae(l,3)),this.setAttribute("normal",new Ae(h,3)),this.setAttribute("uv",new Ae(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},va=class i extends $e{constructor(t=new br([new Kt(0,.5),new Kt(-.5,-.5),new Kt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)h(t);else for(let c=0;c<t.length;c++)h(t[c]),this.addGroup(o,l,c),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new Ae(s,3)),this.setAttribute("normal",new Ae(r,3)),this.setAttribute("uv",new Ae(a,2));function h(c){let m=s.length/3,f=c.extractPoints(e),u=f.shape,_=f.holes;hs.isClockWise(u)===!1&&(u=u.reverse());for(let g=0,p=_.length;g<p;g++){let M=_[g];hs.isClockWise(M)===!0&&(_[g]=M.reverse())}let b=hs.triangulateShape(u,_);for(let g=0,p=_.length;g<p;g++){let M=_[g];u=u.concat(M)}for(let g=0,p=u.length;g<p;g++){let M=u[g];s.push(M.x,M.y,0),r.push(0,0,1),a.push(M.x,M.y)}for(let g=0,p=b.length;g<p;g++){let M=b[g],v=M[0]+m,x=M[1]+m,E=M[2]+m;n.push(v,x,E),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return rm(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}return new i(n,t.curveSegments)}};function rm(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Ns=class i extends $e{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),h=0,c=[],m=new Y,f=new Y,u=[],_=[],b=[],g=[];for(let p=0;p<=n;p++){let M=[],v=p/n,x=a+v*o,E=t*Math.cos(x),S=Math.sqrt(t*t-E*E),d=0;p===0&&a===0?d=.5/e:p===n&&l===Math.PI&&(d=-.5/e);for(let y=0;y<=e;y++){let P=y/e,C=s+P*r;m.x=-S*Math.cos(C),m.y=E,m.z=S*Math.sin(C),_.push(m.x,m.y,m.z),f.copy(m).normalize(),b.push(f.x,f.y,f.z),g.push(P+d,1-v),M.push(h++)}c.push(M)}for(let p=0;p<n;p++)for(let M=0;M<e;M++){let v=c[p][M+1],x=c[p][M],E=c[p+1][M],S=c[p+1][M+1];(p!==0||a>0)&&u.push(v,x,S),(p!==n-1||l<Math.PI)&&u.push(x,E,S)}this.setIndex(u),this.setAttribute("position",new Ae(_,3)),this.setAttribute("normal",new Ae(b,3)),this.setAttribute("uv",new Ae(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Us=class i extends $e{constructor(t=new pa(new Y(-1,-1,0),new Y(-1,1,0),new Y(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new Y,l=new Y,h=new Kt,c=new Y,m=[],f=[],u=[],_=[];b(),this.setIndex(_),this.setAttribute("position",new Ae(m,3)),this.setAttribute("normal",new Ae(f,3)),this.setAttribute("uv",new Ae(u,2));function b(){for(let v=0;v<e;v++)g(v);g(r===!1?e:0),M(),p()}function g(v){c=t.getPointAt(v/e,c);let x=a.normals[v],E=a.binormals[v];for(let S=0;S<=s;S++){let d=S/s*Math.PI*2,y=Math.sin(d),P=-Math.cos(d);l.x=P*x.x+y*E.x,l.y=P*x.y+y*E.y,l.z=P*x.z+y*E.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=c.x+n*l.x,o.y=c.y+n*l.y,o.z=c.z+n*l.z,m.push(o.x,o.y,o.z)}}function p(){for(let v=1;v<=e;v++)for(let x=1;x<=s;x++){let E=(s+1)*(v-1)+(x-1),S=(s+1)*v+(x-1),d=(s+1)*v+x,y=(s+1)*(v-1)+x;_.push(E,S,y),_.push(S,d,y)}}function M(){for(let v=0;v<=e;v++)for(let x=0;x<=s;x++)h.x=v/e,h.y=x/s,u.push(h.x,h.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Uc[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Vs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Cu(s))s.isRenderTargetTexture?(Te("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Cu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Sn(i){let t={};for(let e=0;e<i.length;e++){let n=Vs(i[e]);for(let s in n)t[s]=n[s]}return t}function Cu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function am(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function gh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Oe.workingColorSpace}var Cf={clone:Vs,merge:Sn},om=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,lm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ai=class extends wi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=om,this.fragmentShader=lm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Vs(t.uniforms),this.uniformsGroups=am(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new de().setHex(s.value);break;case"v2":this.uniforms[n].value=new Kt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new Y().fromArray(s.value);break;case"v4":this.uniforms[n].value=new We().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ie().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ve().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ho=class extends Ai{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ma=class extends wi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new de(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new de(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ba,this.normalScale=new Kt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Si,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var on=class extends wi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new de(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new de(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ba,this.normalScale=new Kt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Si,this.combine=rl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Wo=class extends wi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=cf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Xo=class extends wi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function lr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function yo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ms=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},qo=class extends ms{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Pc,endingEnd:Pc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Lc:r=t,o=2*e-n;break;case Dc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Lc:a=t,l=2*n-e;break;case Dc:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let h=(n-e)*.5,c=this.valueSize;this._weightPrev=h/(e-o),this._weightNext=h/(l-n),this._offsetPrev=r*c,this._offsetNext=a*c}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,c=this._offsetPrev,m=this._offsetNext,f=this._weightPrev,u=this._weightNext,_=(n-e)/(s-e),b=_*_,g=b*_,p=-f*g+2*f*b-f*_,M=(1+f)*g+(-1.5-2*f)*b+(-.5+f)*_+1,v=(-1-u)*g+(1.5+u)*b+.5*_,x=u*g-u*b;for(let E=0;E!==o;++E)r[E]=p*a[c+E]+M*a[h+E]+v*a[l+E]+x*a[m+E];return r}},Yo=class extends ms{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,c=(n-e)/(s-e),m=1-c;for(let f=0;f!==o;++f)r[f]=a[h+f]*m+a[l+f]*c;return r}},$o=class extends ms{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Zo=class extends ms{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,c=this.inTangents,m=this.outTangents;if(!c||!m){let _=(n-e)/(s-e),b=1-_;for(let g=0;g!==o;++g)r[g]=a[h+g]*b+a[l+g]*_;return r}let f=o*2,u=t-1;for(let _=0;_!==o;++_){let b=a[h+_],g=a[l+_],p=u*f+_*2,M=m[p],v=m[p+1],x=t*f+_*2,E=c[x],S=c[x+1],d=hm(n,e,M,E,s);r[_]=If(d,b,v,S,g)}return r}};function If(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function cm(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function hm(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=If(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=cm(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Jn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=lr(e,this.TimeBufferType),this.values=lr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:lr(t.times,Array),values:lr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),yo(t.settings)&&(n.settings={inTangents:lr(t.settings.inTangents,Array),outTangents:lr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new $o(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Yo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new qo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Zo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ta:e=this.InterpolantFactoryMethodDiscrete;break;case Do:e=this.InterpolantFactoryMethodLinear;break;case bo:e=this.InterpolantFactoryMethodSmooth;break;case Ic:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Te("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ta;case this.InterpolantFactoryMethodLinear:return Do;case this.InterpolantFactoryMethodSmooth:return bo;case this.InterpolantFactoryMethodBezier:return Ic}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;yo(this.settings)&&(Iu(this.settings.inTangents,t),Iu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;yo(this.settings)&&(Pu(this.settings.inTangents,t),Pu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(we("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(we("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){we("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){we("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Qd(s))for(let o=0,l=s.length;o!==l;++o){let h=s[o];if(isNaN(h)){we("KeyframeTrack: Value is not a valid number.",this,o,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===bo,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,h=t[o],c=t[o+1];if(h!==c&&(o!==1||h!==t[0]))if(s)l=!0;else{let m=o*n,f=m-n,u=m+n;for(let _=0;_!==n;++_){let b=e[m+_];if(b!==e[f+_]||b!==e[u+_]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let m=o*n,f=a*n;for(let u=0;u!==n;++u)e[f+u]=e[m+u]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,h=0;h!==n;++h)e[l+h]=e[o+h];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,yo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Iu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Pu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Jn.prototype.ValueTypeName="";Jn.prototype.TimeBufferType=Float32Array;Jn.prototype.ValueBufferType=Float32Array;Jn.prototype.DefaultInterpolation=Do;var gs=class extends Jn{constructor(t,e,n){super(t,e,n)}};gs.prototype.ValueTypeName="bool";gs.prototype.ValueBufferType=Array;gs.prototype.DefaultInterpolation=ta;gs.prototype.InterpolantFactoryMethodLinear=void 0;gs.prototype.InterpolantFactoryMethodSmooth=void 0;var Jo=class extends Jn{constructor(t,e,n,s){super(t,e,n,s)}};Jo.prototype.ValueTypeName="color";var Ko=class extends Jn{constructor(t,e,n,s){super(t,e,n,s)}};Ko.prototype.ValueTypeName="number";var jo=class extends ms{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),h=t*o;for(let c=h+o;h!==c;h+=4)qn.slerpFlat(r,0,a,h-o,a,h,l);return r}},Sa=class extends Jn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new jo(this.times,this.values,this.getValueSize(),t)}};Sa.prototype.ValueTypeName="quaternion";Sa.prototype.InterpolantFactoryMethodSmooth=void 0;var _s=class extends Jn{constructor(t,e,n){super(t,e,n)}};_s.prototype.ValueTypeName="string";_s.prototype.ValueBufferType=Array;_s.prototype.DefaultInterpolation=ta;_s.prototype.InterpolantFactoryMethodLinear=void 0;_s.prototype.InterpolantFactoryMethodSmooth=void 0;var Qo=class extends Jn{constructor(t,e,n,s){super(t,e,n,s)}};Qo.prototype.ValueTypeName="vector";var tl=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(c){o++,r===!1&&s.onStart!==void 0&&s.onStart(c,a,o),r=!0},this.itemEnd=function(c){a++,s.onProgress!==void 0&&s.onProgress(c,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return c=c.normalize("NFC"),l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,m){return h.push(c,m),this},this.removeHandler=function(c){let m=h.indexOf(c);return m!==-1&&h.splice(m,2),this},this.getHandler=function(c){for(let m=0,f=h.length;m<f;m+=2){let u=h[m],_=h[m+1];if(u.global&&(u.lastIndex=0),u.test(c))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Pf=new tl,el=class{constructor(t){this.manager=t!==void 0?t:Pf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};el.DEFAULT_MATERIAL_NAME="__DEFAULT";var ba=class extends tn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new de(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},wa=class extends ba{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new de(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Cc=new Ve,Lu=new Y,Du=new Y,nl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Kt(512,512),this.mapType=Nn,this.map=null,this.mapPass=null,this.matrix=new Ve,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ds,this._frameExtents=new Kt(1,1),this._viewportCount=1,this._viewports=[new We(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Lu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Lu),Du.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Du),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Cc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Cc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,h=s?s.y/r.y:0;t.coordinateSystem===dr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+h,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+h,0,0,.5,.5,0,0,0,1),e.multiply(Cc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},vo=new Y,Mo=new qn,xi=new Y,Ta=class extends tn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ve,this.projectionMatrix=new Ve,this.projectionMatrixInverse=new Ve,this.coordinateSystem=ti,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(vo,Mo,xi),xi.x===1&&xi.y===1&&xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vo,Mo,xi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(vo,Mo,xi),xi.x===1&&xi.y===1&&xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vo,Mo,xi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},cs=new Y,Nu=new Kt,Uu=new Kt,Tn=class extends Ta{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=mr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Jr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return mr*2*Math.atan(Math.tan(Jr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){cs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(cs.x,cs.y).multiplyScalar(-t/cs.z),cs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(cs.x,cs.y).multiplyScalar(-t/cs.z)}getViewSize(t,e){return this.getViewBounds(t,Nu,Uu),e.subVectors(Uu,Nu)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Jr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,h=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/h,s*=a.width/l,n*=a.height/h}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ea=class extends Ta{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,o-=c*this.view.offsetY,l=o-c*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},zc=class extends nl{constructor(){super(new Ea(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Aa=class extends ba{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.target=new tn,this.shadow=new zc}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var cr=-90,hr=1,Tr=class extends tn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Tn(cr,hr,t,e);s.layers=this.layers,this.add(s);let r=new Tn(cr,hr,t,e);r.layers=this.layers,this.add(r);let a=new Tn(cr,hr,t,e);a.layers=this.layers,this.add(a);let o=new Tn(cr,hr,t,e);o.layers=this.layers,this.add(o);let l=new Tn(cr,hr,t,e);l.layers=this.layers,this.add(l);let h=new Tn(cr,hr,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let h of e)this.remove(h);if(t===ti)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===dr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,h,c]=this.children,m=t.getRenderTarget(),f=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let b=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),n.texture.mipmapsAutoUpdate=b,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(m,f,u),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},il=class extends Tn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var _h="\\[\\]\\.:\\/",um=new RegExp("["+_h+"]","g"),xh="[^"+_h+"]",fm="[^"+_h.replace("\\.","")+"]",dm=/((?:WC+[\/:])*)/.source.replace("WC",xh),pm=/(WCOD+)?/.source.replace("WCOD",fm),mm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",xh),gm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",xh),_m=new RegExp("^"+dm+pm+mm+gm+"$"),xm=["material","materials","bones","map"],So=["__proto__","constructor","prototype"],kc=class{constructor(t,e,n){let s=n||Ye.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ye=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(um,"")}static parseTrackName(t){let e=_m.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);xm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Te("PropertyBinding: No target node found for track: "+this.path+".");return}if(So.includes(n)||So.includes(e.objectIndex)||So.includes(s)||So.includes(r)){we("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let h=e.objectIndex;switch(n){case"materials":if(!t.material){we("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){we("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){we("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===h){h=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){we("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){we("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){we("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(h!==void 0){if(t[h]===void 0){we("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let a=t[s];if(a===void 0){let h=e.nodeName;we("PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){we("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){we("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){we("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ye.Composite=kc;Ye.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ye.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ye.prototype.GetterByBindingType=[Ye.prototype._getValue_direct,Ye.prototype._getValue_array,Ye.prototype._getValue_arrayElement,Ye.prototype._getValue_toArray];Ye.prototype.SetterByBindingTypeAndVersioning=[[Ye.prototype._setValue_direct,Ye.prototype._setValue_direct_setNeedsUpdate,Ye.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ye.prototype._setValue_array,Ye.prototype._setValue_array_setNeedsUpdate,Ye.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ye.prototype._setValue_arrayElement,Ye.prototype._setValue_arrayElement_setNeedsUpdate,Ye.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ye.prototype._setValue_fromArray,Ye.prototype._setValue_fromArray_setNeedsUpdate,Ye.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var $x=new Float32Array(1);var Fu=new Ve,Er=class{constructor(t,e,n=0,s=1/0){this.ray=new fs(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new _r,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):we("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Fu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Fu),this}intersectObject(t,e=!0,n=[]){return Gc(t,this,n,e),n.sort(Ou),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Gc(t[s],this,n,e);return n.sort(Ou),n}};function Ou(i,t){return i.distance-t.distance}function Gc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Gc(r[a],t,e,!0)}}var Ar=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Pe(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Pe(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var wh=class wh{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};wh.prototype.isMatrix2=!0;var Vc=wh;var Ra=class extends li{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function yh(i,t,e,n){let s=ym(n);switch(e){case ah:return i*t;case hl:return i*t/s.components*s.byteLength;case ul:return i*t/s.components*s.byteLength;case Ss:return i*t*2/s.components*s.byteLength;case fl:return i*t*2/s.components*s.byteLength;case oh:return i*t*3/s.components*s.byteLength;case fi:return i*t*4/s.components*s.byteLength;case dl:return i*t*4/s.components*s.byteLength;case La:case Da:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Na:case Ua:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ml:case _l:return Math.max(i,16)*Math.max(t,8)/4;case pl:case gl:return Math.max(i,8)*Math.max(t,8)/2;case xl:case yl:case Ml:case Sl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case vl:case Fa:case bl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case wl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Tl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case El:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Al:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Rl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Cl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Il:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Pl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ll:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Dl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Nl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ul:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Fl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ol:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Bl:case zl:case kl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Gl:case Vl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Oa:case Hl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ym(i){switch(i){case Nn:case nh:return{byteLength:1,components:1};case Ir:case ih:case ui:return{byteLength:2,components:1};case ll:case cl:return{byteLength:2,components:4};case hi:case ol:case Rn:return{byteLength:4,components:1};case sh:case rh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Te("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Qf(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Em(i){let t=new WeakMap;function e(l,h){let c=l.array,m=l.usage,f=c.byteLength,u=i.createBuffer();i.bindBuffer(h,u),i.bufferData(h,c,m),l.onUploadCallback();let _;if(c instanceof Float32Array)_=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)_=i.HALF_FLOAT;else if(c instanceof Uint16Array)_=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)_=i.SHORT;else if(c instanceof Uint32Array)_=i.UNSIGNED_INT;else if(c instanceof Int32Array)_=i.INT;else if(c instanceof Int8Array)_=i.BYTE;else if(c instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:_,bytesPerElement:c.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,h,c){let m=h.array,f=h.updateRanges;if(i.bindBuffer(c,l),f.length===0)i.bufferSubData(c,0,m);else{f.sort(s);let u=0;for(let _=1;_<f.length;_++){let b=f[u],g=f[_];g.start<=b.start+b.count+1?b.count=Math.max(b.count,g.start+g.count-b.start):(++u,f[u]=g)}f.length=u+1;for(let _=0,b=f.length;_<b;_++){let g=f[_];i.bufferSubData(c,g.start*m.BYTES_PER_ELEMENT,m,g.start,g.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(l,h){return l.start-h.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=t.get(l);h&&(i.deleteBuffer(h.buffer),t.delete(l))}function o(l,h){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let m=t.get(l);(!m||m.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let c=t.get(l);if(c===void 0)t.set(l,e(l,h));else if(c.version<l.version){if(c.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,l,h),c.version=l.version}}return{get:r,remove:a,update:o}}var Am=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Rm=`#ifdef USE_ALPHAHASH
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
#endif`,Cm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Im=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Pm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Lm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Dm=`#ifdef USE_AOMAP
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
#endif`,Nm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Um=`#ifdef USE_BATCHING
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
#endif`,Fm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Om=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Bm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,zm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,km=`#ifdef USE_IRIDESCENCE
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
#endif`,Gm=`#ifdef USE_BUMPMAP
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
#endif`,Vm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Hm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Wm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Xm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,qm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ym=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,$m=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Zm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Jm=`#define PI 3.141592653589793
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
} // validated`,Km=`vec3 transformedNormal = objectNormal;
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
#endif`,jm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Qm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,t0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,e0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,n0="gl_FragColor = linearToOutputTexel( gl_FragColor );",i0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,s0=`#ifdef USE_ENVMAP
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
#endif`,r0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,a0=`#ifdef USE_ENVMAP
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
#endif`,o0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,l0=`#ifdef USE_ENVMAP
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
#endif`,c0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,h0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,u0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,f0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,d0=`#ifdef USE_GRADIENTMAP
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
}`,p0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,m0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,g0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,_0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,x0=`#ifdef USE_ANISOTROPY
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
#endif`,y0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,v0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,M0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,S0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,b0=`PhysicalMaterial material;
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
#endif`,w0=`uniform sampler2D dfgLUT;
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
}`,T0=`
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
#endif`,E0=`#if defined( RE_IndirectDiffuse )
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
#endif`,A0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,R0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,C0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,I0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,P0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,L0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,D0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,N0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,U0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,F0=`#if defined( USE_POINTS_UV )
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
#endif`,O0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,B0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,z0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,k0=`#if defined( USE_MORPHCOLORS )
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
#endif`,G0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,V0=`#ifdef USE_MORPHTARGETS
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
#endif`,H0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,W0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,X0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,q0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Y0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Z0=`#ifdef USE_NORMALMAP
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
#endif`,J0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,K0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,j0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Q0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,tg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,eg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ng=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ig=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,sg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,rg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ag=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,og=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,lg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ug=`float getShadowMask() {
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
}`,fg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,dg=`#ifdef USE_SKINNING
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
#endif`,pg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,mg=`#ifdef USE_SKINNING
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
#endif`,gg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,_g=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,xg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,yg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,vg=`#ifdef USE_TRANSMISSION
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
#endif`,Mg=`#ifdef USE_TRANSMISSION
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
#endif`,Sg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Eg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ag=`uniform sampler2D t2D;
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
}`,Rg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cg=`uniform float backgroundBlurriness;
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
}`,Ig=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Pg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lg=`#include <common>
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
}`,Dg=`#if DEPTH_PACKING == 3200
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
}`,Ng=`#define DISTANCE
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
}`,Ug=`#define DISTANCE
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
}`,Fg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Og=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bg=`uniform float scale;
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
}`,zg=`uniform vec3 diffuse;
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
}`,kg=`#include <common>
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
}`,Gg=`uniform vec3 diffuse;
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
}`,Vg=`#define LAMBERT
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
}`,Hg=`#define LAMBERT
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
}`,Wg=`#define MATCAP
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
}`,Xg=`#define MATCAP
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
}`,qg=`#define NORMAL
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
}`,Yg=`#define NORMAL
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
}`,$g=`#define PHONG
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
}`,Zg=`#define PHONG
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
}`,Jg=`#define STANDARD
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
}`,Kg=`#define STANDARD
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
}`,jg=`#define TOON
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
}`,Qg=`#define TOON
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
}`,t_=`uniform float size;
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
}`,e_=`uniform vec3 diffuse;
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
}`,n_=`#include <common>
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
}`,i_=`uniform vec3 color;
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
}`,s_=`uniform float rotation;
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
}`,r_=`uniform vec3 diffuse;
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
}`,Ne={alphahash_fragment:Am,alphahash_pars_fragment:Rm,alphamap_fragment:Cm,alphamap_pars_fragment:Im,alphatest_fragment:Pm,alphatest_pars_fragment:Lm,aomap_fragment:Dm,aomap_pars_fragment:Nm,batching_pars_vertex:Um,batching_vertex:Fm,begin_vertex:Om,beginnormal_vertex:Bm,bsdfs:zm,iridescence_fragment:km,bumpmap_pars_fragment:Gm,clipping_planes_fragment:Vm,clipping_planes_pars_fragment:Hm,clipping_planes_pars_vertex:Wm,clipping_planes_vertex:Xm,color_fragment:qm,color_pars_fragment:Ym,color_pars_vertex:$m,color_vertex:Zm,common:Jm,defaultnormal_vertex:Km,displacementmap_pars_vertex:jm,displacementmap_vertex:Qm,emissivemap_fragment:t0,emissivemap_pars_fragment:e0,colorspace_fragment:n0,colorspace_pars_fragment:i0,envmap_fragment:s0,envmap_common_pars_fragment:r0,envmap_pars_fragment:a0,envmap_pars_vertex:o0,envmap_physical_pars_fragment:x0,envmap_vertex:l0,fog_vertex:c0,fog_pars_vertex:h0,fog_fragment:u0,fog_pars_fragment:f0,gradientmap_pars_fragment:d0,lightmap_pars_fragment:p0,lights_lambert_fragment:m0,lights_lambert_pars_fragment:g0,lights_pars_begin:_0,lights_toon_fragment:y0,lights_toon_pars_fragment:v0,lights_phong_fragment:M0,lights_phong_pars_fragment:S0,lights_physical_fragment:b0,lights_physical_pars_fragment:w0,lights_fragment_begin:T0,lights_fragment_maps:E0,lights_fragment_end:A0,lightprobes_pars_fragment:R0,logdepthbuf_fragment:C0,logdepthbuf_pars_fragment:I0,logdepthbuf_pars_vertex:P0,logdepthbuf_vertex:L0,map_fragment:D0,map_pars_fragment:N0,map_particle_fragment:U0,map_particle_pars_fragment:F0,metalnessmap_fragment:O0,metalnessmap_pars_fragment:B0,morphinstance_vertex:z0,morphcolor_vertex:k0,morphnormal_vertex:G0,morphtarget_pars_vertex:V0,morphtarget_vertex:H0,normal_fragment_begin:W0,normal_fragment_maps:X0,normal_pars_fragment:q0,normal_pars_vertex:Y0,normal_vertex:$0,normalmap_pars_fragment:Z0,clearcoat_normal_fragment_begin:J0,clearcoat_normal_fragment_maps:K0,clearcoat_pars_fragment:j0,iridescence_pars_fragment:Q0,opaque_fragment:tg,packing:eg,premultiplied_alpha_fragment:ng,project_vertex:ig,dithering_fragment:sg,dithering_pars_fragment:rg,roughnessmap_fragment:ag,roughnessmap_pars_fragment:og,shadowmap_pars_fragment:lg,shadowmap_pars_vertex:cg,shadowmap_vertex:hg,shadowmask_pars_fragment:ug,skinbase_vertex:fg,skinning_pars_vertex:dg,skinning_vertex:pg,skinnormal_vertex:mg,specularmap_fragment:gg,specularmap_pars_fragment:_g,tonemapping_fragment:xg,tonemapping_pars_fragment:yg,transmission_fragment:vg,transmission_pars_fragment:Mg,uv_pars_fragment:Sg,uv_pars_vertex:bg,uv_vertex:wg,worldpos_vertex:Tg,background_vert:Eg,background_frag:Ag,backgroundCube_vert:Rg,backgroundCube_frag:Cg,cube_vert:Ig,cube_frag:Pg,depth_vert:Lg,depth_frag:Dg,distance_vert:Ng,distance_frag:Ug,equirect_vert:Fg,equirect_frag:Og,linedashed_vert:Bg,linedashed_frag:zg,meshbasic_vert:kg,meshbasic_frag:Gg,meshlambert_vert:Vg,meshlambert_frag:Hg,meshmatcap_vert:Wg,meshmatcap_frag:Xg,meshnormal_vert:qg,meshnormal_frag:Yg,meshphong_vert:$g,meshphong_frag:Zg,meshphysical_vert:Jg,meshphysical_frag:Kg,meshtoon_vert:jg,meshtoon_frag:Qg,points_vert:t_,points_frag:e_,shadow_vert:n_,shadow_frag:i_,sprite_vert:s_,sprite_frag:r_},Va=class extends Yn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new la(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new _n(5,5,5),r=new Ai({name:"CubemapFromEquirect",uniforms:Vs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:hn,blending:Os});r.uniforms.tEquirect.value=e;let a=new ve(s,r),o=e.minFilter;return e.minFilter===zs&&(e.minFilter=En),new Tr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Yl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Tr(1,10,null),this._boxMesh=new ve(new _n(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===qi||t.mapping===Ms?(this._cubemapMaterial===null&&(this._cubemapMaterial=Df(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Lf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Df(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Lf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function $l(i,t,e){return new Va(i,{minFilter:zs,generateMipmaps:t,type:ui,colorSpace:ea,depthBuffer:e})}function Dr(i,t,e){return new Ai({name:i,uniforms:t,vertexShader:Ne.cube_vert,fragmentShader:e,side:hn,blending:Os,depthTest:!1,depthWrite:!1})}function Lf(i){return Dr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Df(i){return Dr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var a_=256,Nf=256,o_=512,Ah=class{constructor(t){this._cubeMapGenerator=new Yl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(za(6/r),16),a_),o=Math.min(2*a,Nf),l=2/o,h=2/a,c=Math.max(Math.sqrt(Math.max(r*r-h*h/3-l*l/6,0)),.25*h);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=$l(a,!1,!1),n.texture.minFilter=En);let m=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=l_());let f=this._blurMaterial.uniforms;return f.envMap.value=m.texture,f.falloff.value=-.5/(c*c),f.level.value=Math.log2(m.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*c/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===qi||t.mapping===Ms?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(za(s),Nf),o_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=$l(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function l_(){return Dr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var ae={common:{diffuse:{value:new de(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ie},alphaMap:{value:null},alphaMapTransform:{value:new Ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ie}},envmap:{envMap:{value:null},envMapRotation:{value:new Ie},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ie},normalScale:{value:new Kt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new de(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new de(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ie},alphaTest:{value:0},uvTransform:{value:new Ie}},sprite:{diffuse:{value:new de(16777215)},opacity:{value:1},center:{value:new Kt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ie},alphaMap:{value:null},alphaMapTransform:{value:new Ie},alphaTest:{value:0}}},Pi={basic:{uniforms:Sn([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.fog]),vertexShader:Ne.meshbasic_vert,fragmentShader:Ne.meshbasic_frag},lambert:{uniforms:Sn([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,ae.lights,{emissive:{value:new de(0)},envMapIntensity:{value:1}}]),vertexShader:Ne.meshlambert_vert,fragmentShader:Ne.meshlambert_frag},phong:{uniforms:Sn([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,ae.lights,{emissive:{value:new de(0)},specular:{value:new de(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ne.meshphong_vert,fragmentShader:Ne.meshphong_frag},standard:{uniforms:Sn([ae.common,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.roughnessmap,ae.metalnessmap,ae.fog,ae.lights,{emissive:{value:new de(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ne.meshphysical_vert,fragmentShader:Ne.meshphysical_frag},toon:{uniforms:Sn([ae.common,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.gradientmap,ae.fog,ae.lights,{emissive:{value:new de(0)}}]),vertexShader:Ne.meshtoon_vert,fragmentShader:Ne.meshtoon_frag},matcap:{uniforms:Sn([ae.common,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,{matcap:{value:null}}]),vertexShader:Ne.meshmatcap_vert,fragmentShader:Ne.meshmatcap_frag},points:{uniforms:Sn([ae.points,ae.fog]),vertexShader:Ne.points_vert,fragmentShader:Ne.points_frag},dashed:{uniforms:Sn([ae.common,ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ne.linedashed_vert,fragmentShader:Ne.linedashed_frag},depth:{uniforms:Sn([ae.common,ae.displacementmap]),vertexShader:Ne.depth_vert,fragmentShader:Ne.depth_frag},normal:{uniforms:Sn([ae.common,ae.bumpmap,ae.normalmap,ae.displacementmap,{opacity:{value:1}}]),vertexShader:Ne.meshnormal_vert,fragmentShader:Ne.meshnormal_frag},sprite:{uniforms:Sn([ae.sprite,ae.fog]),vertexShader:Ne.sprite_vert,fragmentShader:Ne.sprite_frag},background:{uniforms:{uvTransform:{value:new Ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ne.background_vert,fragmentShader:Ne.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ie}},vertexShader:Ne.backgroundCube_vert,fragmentShader:Ne.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ne.cube_vert,fragmentShader:Ne.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ne.equirect_vert,fragmentShader:Ne.equirect_frag},distance:{uniforms:Sn([ae.common,ae.displacementmap,{referencePosition:{value:new Y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ne.distance_vert,fragmentShader:Ne.distance_frag},shadow:{uniforms:Sn([ae.lights,ae.fog,{color:{value:new de(0)},opacity:{value:1}}]),vertexShader:Ne.shadow_vert,fragmentShader:Ne.shadow_frag}};Pi.physical={uniforms:Sn([Pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ie},clearcoatNormalScale:{value:new Kt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ie},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ie},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ie},sheen:{value:0},sheenColor:{value:new de(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ie},transmissionSamplerSize:{value:new Kt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ie},attenuationDistance:{value:0},attenuationColor:{value:new de(0)},specularColor:{value:new de(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ie},anisotropyVector:{value:new Kt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ie}}]),vertexShader:Ne.meshphysical_vert,fragmentShader:Ne.meshphysical_frag};var Xl={r:0,b:0,g:0},c_=new Ve,td=new Ie;td.set(-1,0,0,0,1,0,0,0,1);function h_(i,t,e,n,s,r){let a=new de(0),o=s===!0?0:1,l,h,c=null,m=0,f=null,u=new WeakMap,_=null;function b(E){let S=E.isScene===!0?E.background:null;if(S&&S.isTexture){let d=S.mapping;(d===qi||d===Ms||d===Ia||d===Pa)&&E.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=g(E):S=t.get(S)}return S}function g(E){let S=E.background,d=u.get(E);d===void 0&&(d={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){d.texture.removeEventListener("dispose",d.onTextureDispose),d.texture=null,d.renderTarget.dispose(),d.renderTarget=null}},u.set(E,d));let y=E.backgroundBlurriness;if(d.texture!==S||d.version!==S.pmremVersion||d.blurriness!==y){let P=S.image;if(!(P&&(S.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;_===null&&(_=new Ah(i)),d.renderTarget=_.fromTexture(S,y,d.renderTarget),d.texture!==S&&(d.texture!==null&&d.texture.removeEventListener("dispose",d.onTextureDispose),S.addEventListener("dispose",d.onTextureDispose),d.texture=S),d.version=S.pmremVersion,d.blurriness=y}return d.renderTarget.texture}function p(E){let S=!1,d=b(E);d===null?v(a,o):d&&d.isColor&&(v(d,1),S=!0);let y=i.xr.getEnvironmentBlendMode();y==="additive"?e.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(E,S){let d=b(S);d&&d.isCubeTexture?(h===void 0&&(h=new ve(new _n(1,1,1),new Ai({name:"BackgroundCubeMaterial",uniforms:Vs(Pi.backgroundCube.uniforms),vertexShader:Pi.backgroundCube.vertexShader,fragmentShader:Pi.backgroundCube.fragmentShader,side:hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(y,P,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),h.material.uniforms.envMap.value=d,h.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(c_.makeRotationFromEuler(S.backgroundRotation)).transpose(),d.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(td),h.material.toneMapped=Oe.getTransfer(d.colorSpace)!==Ge,(c!==d||m!==d.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,c=d,m=d.version,f=i.toneMapping),h.layers.enableAll(),E.unshift(h,h.geometry,h.material,0,0,null)):d&&d.isTexture&&(l===void 0&&(l=new ve(new Zn(2,2),new Ai({name:"BackgroundMaterial",uniforms:Vs(Pi.background.uniforms),vertexShader:Pi.background.vertexShader,fragmentShader:Pi.background.fragmentShader,side:vs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=d,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=Oe.getTransfer(d.colorSpace)!==Ge,d.matrixAutoUpdate===!0&&d.updateMatrix(),l.material.uniforms.uvTransform.value.copy(d.matrix),(c!==d||m!==d.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,c=d,m=d.version,f=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function v(E,S){E.getRGB(Xl,gh(i)),e.buffers.color.setClear(Xl.r,Xl.g,Xl.b,S,r)}function x(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),u=new WeakMap,_!==null&&(_.dispose(),_=null)}return{getClearColor:function(){return a},setClearColor:function(E,S=1){a.set(E),o=S,v(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,v(a,o)},render:p,addToRenderList:M,dispose:x}}function u_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(k,X,I,H,q){let z=!1,U=m(k,H,I,X);r!==U&&(r=U,h(r.object)),z=u(k,H,I,q),z&&_(k,H,I,q),q!==null&&t.update(q,i.ELEMENT_ARRAY_BUFFER),(z||a)&&(a=!1,x(k,X,I,H),q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(q).buffer))}function l(){return i.createVertexArray()}function h(k){return i.bindVertexArray(k)}function c(k){return i.deleteVertexArray(k)}function m(k,X,I,H){let q=H.wireframe===!0,z=n[X.id];z===void 0&&(z={},n[X.id]=z);let U=k.isInstancedMesh===!0?k.id:0,$=z[U];$===void 0&&($={},z[U]=$);let O=$[I.id];O===void 0&&(O={},$[I.id]=O);let V=O[q];return V===void 0&&(V=f(l()),O[q]=V),V}function f(k){let X=[],I=[],H=[];for(let q=0;q<e;q++)X[q]=0,I[q]=0,H[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:X,enabledAttributes:I,attributeDivisors:H,object:k,attributes:{},index:null}}function u(k,X,I,H){let q=r.attributes,z=X.attributes,U=0,$=I.getAttributes();for(let O in $)if($[O].location>=0){let Z=q[O],st=z[O];if(st===void 0&&(O==="instanceMatrix"&&k.instanceMatrix&&(st=k.instanceMatrix),O==="instanceColor"&&k.instanceColor&&(st=k.instanceColor)),Z===void 0||Z.attribute!==st||st&&Z.data!==st.data)return!0;U++}return r.attributesNum!==U||r.index!==H}function _(k,X,I,H){let q={},z=X.attributes,U=0,$=I.getAttributes();for(let O in $)if($[O].location>=0){let Z=z[O];Z===void 0&&(O==="instanceMatrix"&&k.instanceMatrix&&(Z=k.instanceMatrix),O==="instanceColor"&&k.instanceColor&&(Z=k.instanceColor));let st={};st.attribute=Z,Z&&Z.data&&(st.data=Z.data),q[O]=st,U++}r.attributes=q,r.attributesNum=U,r.index=H}function b(){let k=r.newAttributes;for(let X=0,I=k.length;X<I;X++)k[X]=0}function g(k){p(k,0)}function p(k,X){let I=r.newAttributes,H=r.enabledAttributes,q=r.attributeDivisors;I[k]=1,H[k]===0&&(i.enableVertexAttribArray(k),H[k]=1),q[k]!==X&&(i.vertexAttribDivisor(k,X),q[k]=X)}function M(){let k=r.newAttributes,X=r.enabledAttributes;for(let I=0,H=X.length;I<H;I++)X[I]!==k[I]&&(i.disableVertexAttribArray(I),X[I]=0)}function v(k,X,I,H,q,z,U){U===!0?i.vertexAttribIPointer(k,X,I,q,z):i.vertexAttribPointer(k,X,I,H,q,z)}function x(k,X,I,H){b();let q=H.attributes,z=I.getAttributes(),U=X.defaultAttributeValues;for(let $ in z){let O=z[$];if(O.location>=0){let V=q[$];if(V===void 0&&($==="instanceMatrix"&&k.instanceMatrix&&(V=k.instanceMatrix),$==="instanceColor"&&k.instanceColor&&(V=k.instanceColor)),V!==void 0){let Z=V.normalized,st=V.itemSize,vt=t.get(V);if(vt===void 0)continue;let W=vt.buffer,at=vt.type,ft=vt.bytesPerElement,Ct=at===i.INT||at===i.UNSIGNED_INT||V.gpuType===ol;if(V.isInterleavedBufferAttribute){let Mt=V.data,Lt=Mt.isInterleavedBuffer===!0?Mt.stride:Mt.itemSize,Zt=V.offset;if(Mt.isInstancedInterleavedBuffer||Mt.isInstancedBufferAttribute){for(let K=0;K<O.locationSize;K++)p(O.location+K,Mt.meshPerAttribute);k.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=Mt.meshPerAttribute*Mt.count)}else for(let K=0;K<O.locationSize;K++)g(O.location+K);i.bindBuffer(i.ARRAY_BUFFER,W);for(let K=0;K<O.locationSize;K++)v(O.location+K,st/O.locationSize,at,Z,Lt*ft,(Zt+st/O.locationSize*K)*ft,Ct)}else{if(V.isInstancedBufferAttribute){for(let Mt=0;Mt<O.locationSize;Mt++)p(O.location+Mt,V.meshPerAttribute);k.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let Mt=0;Mt<O.locationSize;Mt++)g(O.location+Mt);i.bindBuffer(i.ARRAY_BUFFER,W);for(let Mt=0;Mt<O.locationSize;Mt++)v(O.location+Mt,st/O.locationSize,at,Z,st*ft,st/O.locationSize*Mt*ft,Ct)}}else if(U!==void 0){let Z=U[$];if(Z!==void 0)switch(Z.length){case 2:i.vertexAttrib2fv(O.location,Z);break;case 3:i.vertexAttrib3fv(O.location,Z);break;case 4:i.vertexAttrib4fv(O.location,Z);break;default:i.vertexAttrib1fv(O.location,Z)}}}}M()}function E(){P();for(let k in n){let X=n[k];for(let I in X){let H=X[I];for(let q in H){let z=H[q];for(let U in z)c(z[U].object),delete z[U];delete H[q]}}delete n[k]}}function S(k){if(n[k.id]===void 0)return;let X=n[k.id];for(let I in X){let H=X[I];for(let q in H){let z=H[q];for(let U in z)c(z[U].object),delete z[U];delete H[q]}}delete n[k.id]}function d(k){for(let X in n){let I=n[X];for(let H in I){let q=I[H];if(q[k.id]===void 0)continue;let z=q[k.id];for(let U in z)c(z[U].object),delete z[U];delete q[k.id]}}}function y(k){for(let X in n){let I=n[X],H=k.isInstancedMesh===!0?k.id:0,q=I[H];if(q!==void 0){for(let z in q){let U=q[z];for(let $ in U)c(U[$].object),delete U[$];delete q[z]}delete I[H],Object.keys(I).length===0&&delete n[X]}}}function P(){C(),a=!0,r!==s&&(r=s,h(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:C,dispose:E,releaseStatesOfGeometry:S,releaseStatesOfObject:y,releaseStatesOfProgram:d,initAttributes:b,enableAttribute:g,disableUnusedAttributes:M}}function f_(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function a(l,h,c){c!==0&&(i.drawArraysInstanced(n,l,h,c),e.update(h,n,c))}function o(l,h,c){if(c===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,c);let f=0;for(let u=0;u<c;u++)f+=h[u];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function d_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let d=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(d){return!(d!==fi&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(d){let y=d===ui&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(d!==Nn&&d!==Rn&&!y&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(d){if(d==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",c=l(h);c!==h&&(Te("WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);let m=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&m===!1;e.reversedDepthBuffer===!0&&m===!1&&Te("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&m===!0&&Te("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:f,reversedDepthBuffer:m,maxTextures:u,maxVertexTextures:_,maxTextureSize:b,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:M,maxVaryings:v,maxFragmentUniforms:x,maxSamples:E,samples:S}}function p_(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Wn,o=new Ie,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(m,f){let u=m.length!==0||f||n!==0||s;return s=f,n=m.length,u},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(m,f){e=c(m,f,0)},this.setState=function(m,f,u){let _=m.clippingPlanes,b=m.clipIntersection,g=m.clipShadows,p=i.get(m);if(!s||_===null||_.length===0||r&&!g)r?c(null):h();else{let M=r?0:n,v=M*4,x=p.clippingState||null;l.value=x,x=c(_,f,v,u);for(let E=0;E!==v;++E)x[E]=e[E];p.clippingState=x,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=M}};function h(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function c(m,f,u,_){let b=m!==null?m.length:0,g=null;if(b!==0){if(g=l.value,_!==!0||g===null){let p=u+b*4,M=f.matrixWorldInverse;o.getNormalMatrix(M),(g===null||g.length<p)&&(g=new Float32Array(p));for(let v=0,x=u;v!==b;++v,x+=4)a.copy(m[v]).applyMatrix4(M,o),a.normal.toArray(g,x),g[x+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=b,t.numIntersection=0,g}}var Uf=256,m_=3,g_=20,ed=256,nd=16,__=3,x_=new Y,y_=new de,Lr=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Yl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=x_}=r,l=this._renderer;this._setSize(a);let h=this._allocateTarget(),c=this._getSourceTarget(!0);e>0&&(c.texture.mipmapsAutoUpdate=!1);let m=l.autoClear,f=l.autoClearColor,u=l.autoClearDepth,_=l.autoClearStencil,b=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,b===null&&(t.background=l.getClearColor(y_));let g=new Tr(n,s,c);return g.position.copy(o),g.update(l,t),l.autoClear=m,l.autoClearColor=f,l.autoClearDepth=u,l.autoClearStencil=_,t.background=b,e>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(h,e)),this._applyPMREM(h),h}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Uf,za(t))}_fromTexture(t,e){t.mapping===qi||t.mapping===Ms?this._setSize(t.image.length===0?Uf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=$l(t,!1,!1),n=Math.log2(t)-m_;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=$l(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=v_(),this._integrationMaterial=M_());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/nd);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-__)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(ed*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=S_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function v_(){return Dr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ed}u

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
	`)}function M_(){return Dr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:nd}},`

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
	`)}function S_(){return Dr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${g_}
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
	`)}function b_(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,u=!1){return f==null?null:u?a(f):r(f)}function r(f){if(f&&f.isTexture){let u=f.mapping;if(u===Ia||u===Pa)if(t.has(f)){let _=t.get(f).texture;return o(_,f.mapping)}else{let _=f.image;if(_&&_.height>0){let b=new Va(_.height);return b.fromEquirectangularTexture(i,f),t.set(f,b),f.addEventListener("dispose",h),o(b.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let u=f.mapping,_=u===Ia||u===Pa,b=u===qi||u===Ms;if(_||b){let g=e.get(f),p=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==p)return n===null&&(n=new Lr(i)),g=_?n.fromEquirectangular(f,g):n.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),g.texture;if(g!==void 0)return g.texture;{let M=f.image;return _&&M&&M.height>0||b&&M&&l(M)?(n===null&&(n=new Lr(i)),g=_?n.fromEquirectangular(f):n.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),f.addEventListener("dispose",c),g.texture):null}}}return f}function o(f,u){return u===Ia?f.mapping=qi:u===Pa&&(f.mapping=Ms),f}function l(f){let u=0,_=6;for(let b=0;b<_;b++)f[b]!==void 0&&u++;return u===_}function h(f){let u=f.target;u.removeEventListener("dispose",h);let _=t.get(u);_!==void 0&&(t.delete(u),_.dispose())}function c(f){let u=f.target;u.removeEventListener("dispose",c);let _=e.get(u);_!==void 0&&(e.delete(u),_.dispose())}function m(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:m}}function w_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&vi("WebGLRenderer: "+n+" extension not supported."),s}}}function T_(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(_=>delete s[_]);function o(_){l(_.target)}function l(_){_.index!==null&&t.remove(_.index);for(let g in _.attributes)t.remove(_.attributes[g]);_.removeEventListener("dispose",o),delete s[_.id],a.unregister(_);let b=r.get(_);b&&(t.remove(b),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,e.memory.geometries--}function h(_,b){return s[b.id]!==void 0||(b.addEventListener("dispose",o),s[b.id]=new WeakRef(b),a.register(b,b.id,b),e.memory.geometries++),b}function c(_){let b=_.attributes;for(let g in b)t.update(b[g],i.ARRAY_BUFFER)}function m(_){let b=_.index,g=_.attributes.position,p=0;if(g===void 0)return;let M=b!==null?b.count:g.count-1,v=g.count>=65535?vr:yr,x=new v(Math.ceil(M/3)*6,1),E=x.array;if(b!==null){let d=b.array;p=b.version;for(let y=0,P=0;y<M;y+=3){let C=d[y+0],k=d[y+1],X=d[y+2];E[P++]=C,E[P++]=k,E[P++]=k,E[P++]=X,E[P++]=X,E[P++]=C}}else{p=g.version;for(let d=0,y=0;d<M;d+=3){let P=d+0,C=d+1,k=d+2;E[y++]=P,E[y++]=C,E[y++]=C,E[y++]=k,E[y++]=k,E[y++]=P}}x.version=p;let S=r.get(_);S&&t.remove(S),r.set(_,x)}function f(_){let b=r.get(_);if(b){let g=_.index;g!==null&&b.version<g.version&&m(_)}else m(_);return r.get(_)}function u(){for(let _ in s){let b=s[_].deref();b!==void 0&&l(b)}}return{get:h,update:c,getWireframeAttribute:f,dispose:u}}function E_(i,t,e){let n;function s(m){n=m}let r,a;function o(m){r=m.type,a=m.bytesPerElement}function l(m,f){i.drawElements(n,f,r,m*a),e.update(f,n,1)}function h(m,f,u){u!==0&&(i.drawElementsInstanced(n,f,r,m*a,u),e.update(f,n,u))}function c(m,f,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,m,0,u);let b=0;for(let g=0;g<u;g++)b+=f[g];e.update(b,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=c}function A_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:we("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function R_(i,t,e){let n=new WeakMap,s=new We;function r(a,o,l){let h=a.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,m=c!==void 0?c.length:0,f=n.get(o);if(f===void 0||f.count!==m){let P=function(){d.dispose(),n.delete(o),o.removeEventListener("dispose",P)};f!==void 0&&f.texture.dispose();let u=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],v=0;u===!0&&(v=1),_===!0&&(v=2),b===!0&&(v=3);let x=o.attributes.position.count*v,E=1;x>t.maxTextureSize&&(E=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let S=new Float32Array(x*E*4*m),d=new sa(S,x,E,m);d.type=Rn,d.needsUpdate=!0;let y=v*4;for(let C=0;C<m;C++){let k=g[C],X=p[C],I=M[C],H=x*E*4*C;for(let q=0;q<k.count;q++){let z=q*y;u===!0&&(s.fromBufferAttribute(k,q),S[H+z+0]=s.x,S[H+z+1]=s.y,S[H+z+2]=s.z,S[H+z+3]=0),_===!0&&(s.fromBufferAttribute(X,q),S[H+z+4]=s.x,S[H+z+5]=s.y,S[H+z+6]=s.z,S[H+z+7]=0),b===!0&&(s.fromBufferAttribute(I,q),S[H+z+8]=s.x,S[H+z+9]=s.y,S[H+z+10]=s.z,S[H+z+11]=I.itemSize===4?s.w:1)}}f={count:m,texture:d,size:new Kt(x,E)},n.set(o,f),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let u=0;for(let b=0;b<h.length;b++)u+=h[b];let _=o.morphTargetsRelative?1:1-u;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",h)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function C_(i,t,e,n,s){let r=new WeakMap;function a(h){let c=s.render.frame,m=h.geometry,f=t.get(h,m);if(r.get(f)!==c&&(t.update(f),r.set(f,c)),h.isInstancedMesh&&(h.hasEventListener("dispose",l)===!1&&h.addEventListener("dispose",l),r.get(h)!==c&&(e.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&e.update(h.instanceColor,i.ARRAY_BUFFER),r.set(h,c))),h.isSkinnedMesh){let u=h.skeleton;r.get(u)!==c&&(u.update(),r.set(u,c))}return f}function o(){r=new WeakMap}function l(h){let c=h.target;c.removeEventListener("dispose",l),n.releaseStatesOfObject(c),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:a,dispose:o}}var I_={[$c]:"LINEAR_TONE_MAPPING",[Zc]:"REINHARD_TONE_MAPPING",[Jc]:"CINEON_TONE_MAPPING",[Ca]:"ACES_FILMIC_TONE_MAPPING",[jc]:"AGX_TONE_MAPPING",[Qc]:"NEUTRAL_TONE_MAPPING",[Kc]:"CUSTOM_TONE_MAPPING"};function P_(i,t,e,n,s,r){let a=new Yn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,h=null,c=new $e;c.setAttribute("position",new Ae([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new Ae([0,2,0,0,2,0],2));let m=new Ho({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new ve(c,m),u=new Ea(-1,1,1,-1,0,1),_=null,b=null,g=!1,p,M=null,v=[],x=!1,E=performance.now();this.setSize=function(S,d){a.setSize(S,d),o!==null&&o.setSize(S,d),l!==null&&l.setSize(S,d);for(let y=0;y<v.length;y++){let P=v[y];P.setSize&&P.setSize(S,d)}},this.setEffects=function(S){v=S,x=v.length>0&&v[0].isRenderPass===!0;let d=a.width,y=a.height;v.length>0&&o===null&&(o=new Yn(d,y,{type:ui,depthBuffer:!1,stencilBuffer:!1}),l=new Yn(d,y,{type:ui,depthBuffer:!1,stencilBuffer:!1}));let P=s===!0&&v.some(C=>C.needsDepthTexture===!0);P!==(a.depthTexture!==null)&&(P===!0&&h===null&&(h=new Wi(d,y),r===!0&&(h.format=Ci,h.type=ks)),a.dispose(),a.depthTexture=P?h:null,a.resolveDepthBuffer=P,a.storeMultisampledDepthBuffer=P);for(let C=0;C<v.length;C++){let k=v[C];k.setSize&&k.setSize(d,y),P&&k.needsDepthTexture===!0&&k.setDepthTexture&&k.setDepthTexture(h)}},this.begin=function(S,d){if(g||S.toneMapping===Ri&&v.length===0)return!1;if(M=d,d!==null){let y=d.width,P=d.height;(a.width!==y||a.height!==P)&&this.setSize(y,P)}return x===!1&&S.setRenderTarget(a),p=S.toneMapping,S.toneMapping=Ri,!0},this.hasRenderPass=function(){return x},this.end=function(S){S.toneMapping=p,g=!0;let d=performance.now(),y=(d-E)/1e3;E=d;let P=a,C=o;for(let k=0;k<v.length;k++){let X=v[k];X.enabled!==!1&&(X.render(S,C,P,y),X.needsSwap!==!1&&(P=C,C=C===o?l:o))}if(_!==S.outputColorSpace||b!==S.toneMapping){_=S.outputColorSpace,b=S.toneMapping,m.defines={},Oe.getTransfer(_)===Ge&&(m.defines.SRGB_TRANSFER="");let k=I_[b];k&&(m.defines[k]=""),m.needsUpdate=!0}m.uniforms.tDiffuse.value=P.texture,S.setRenderTarget(M),S.render(f,u),M=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h!==null&&h.dispose(),c.dispose(),m.dispose()}}var id=new An,sd=new Wi(1,1),rd=new ca(1),ad=new sa,od=new Fo,ld=new la,Ff=[],Of=[],Bf=new Float32Array(16),zf=new Float32Array(9),kf=new Float32Array(4);function Nr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Ff[s];if(r===void 0&&(r=new Float32Array(s),Ff[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function un(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function fn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Jl(i,t){let e=Of[t];e===void 0&&(e=new Int32Array(t),Of[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function L_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function D_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(un(e,t))return;i.uniform2fv(this.addr,t),fn(e,t)}}function N_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(un(e,t))return;i.uniform3fv(this.addr,t),fn(e,t)}}function U_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(un(e,t))return;i.uniform4fv(this.addr,t),fn(e,t)}}function F_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(un(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),fn(e,t)}else{if(un(e,n))return;kf.set(n),i.uniformMatrix2fv(this.addr,!1,kf),fn(e,n)}}function O_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(un(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),fn(e,t)}else{if(un(e,n))return;zf.set(n),i.uniformMatrix3fv(this.addr,!1,zf),fn(e,n)}}function B_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(un(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),fn(e,t)}else{if(un(e,n))return;Bf.set(n),i.uniformMatrix4fv(this.addr,!1,Bf),fn(e,n)}}function z_(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function k_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(un(e,t))return;i.uniform2iv(this.addr,t),fn(e,t)}}function G_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(un(e,t))return;i.uniform3iv(this.addr,t),fn(e,t)}}function V_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(un(e,t))return;i.uniform4iv(this.addr,t),fn(e,t)}}function H_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function W_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(un(e,t))return;i.uniform2uiv(this.addr,t),fn(e,t)}}function X_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(un(e,t))return;i.uniform3uiv(this.addr,t),fn(e,t)}}function q_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(un(e,t))return;i.uniform4uiv(this.addr,t),fn(e,t)}}function Kl(i){return i.version===0&&(i.compareFunction=hh,i.needsUpdate=!0),i}function Y_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Kl(sd):r=id,e.setTexture2D(t||r,s)}function $_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||od,s)}function Z_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Kl(rd):r=ld,e.setTextureCube(t||r,s)}function J_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||ad,s)}function K_(i){switch(i){case 5126:return L_;case 35664:return D_;case 35665:return N_;case 35666:return U_;case 35674:return F_;case 35675:return O_;case 35676:return B_;case 5124:case 35670:return z_;case 35667:case 35671:return k_;case 35668:case 35672:return G_;case 35669:case 35673:return V_;case 5125:return H_;case 36294:return W_;case 36295:return X_;case 36296:return q_;case 35678:case 36198:case 36298:case 36306:case 35682:return Y_;case 35679:case 36299:case 36307:return $_;case 35680:case 36300:case 36308:case 36293:return Z_;case 36289:case 36303:case 36311:case 36292:return J_}}function j_(i,t){i.uniform1fv(this.addr,t)}function Q_(i,t){let e=Nr(t,this.size,2);i.uniform2fv(this.addr,e)}function t1(i,t){let e=Nr(t,this.size,3);i.uniform3fv(this.addr,e)}function e1(i,t){let e=Nr(t,this.size,4);i.uniform4fv(this.addr,e)}function n1(i,t){let e=Nr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function i1(i,t){let e=Nr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function s1(i,t){let e=Nr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function r1(i,t){i.uniform1iv(this.addr,t)}function a1(i,t){i.uniform2iv(this.addr,t)}function o1(i,t){i.uniform3iv(this.addr,t)}function l1(i,t){i.uniform4iv(this.addr,t)}function c1(i,t){i.uniform1uiv(this.addr,t)}function h1(i,t){i.uniform2uiv(this.addr,t)}function u1(i,t){i.uniform3uiv(this.addr,t)}function f1(i,t){i.uniform4uiv(this.addr,t)}function d1(i,t,e){let n=this.cache,s=t.length,r=Jl(e,s);un(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Kl(sd):a=id;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function p1(i,t,e){let n=this.cache,s=t.length,r=Jl(e,s);un(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||od,r[a])}function m1(i,t,e){let n=this.cache,s=t.length,r=Jl(e,s);un(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Kl(rd):a=ld;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function g1(i,t,e){let n=this.cache,s=t.length,r=Jl(e,s);un(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||ad,r[a])}function _1(i){switch(i){case 5126:return j_;case 35664:return Q_;case 35665:return t1;case 35666:return e1;case 35674:return n1;case 35675:return i1;case 35676:return s1;case 5124:case 35670:return r1;case 35667:case 35671:return a1;case 35668:case 35672:return o1;case 35669:case 35673:return l1;case 5125:return c1;case 36294:return h1;case 36295:return u1;case 36296:return f1;case 35678:case 36198:case 36298:case 36306:case 35682:return d1;case 35679:case 36299:case 36307:return p1;case 35680:case 36300:case 36308:case 36293:return m1;case 36289:case 36303:case 36311:case 36292:return g1}}var Rh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=K_(e.type)}},Ch=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=_1(e.type)}},Ih=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Th=/(\w+)(\])?(\[|\.)?/g;function Gf(i,t){i.seq.push(t),i.map[t.id]=t}function x1(i,t,e){let n=i.name,s=n.length;for(Th.lastIndex=0;;){let r=Th.exec(n),a=Th.lastIndex,o=r[1],l=r[2]==="]",h=r[3];if(l&&(o=o|0),h===void 0||h==="["&&a+2===s){Gf(e,h===void 0?new Rh(o,i,t):new Ch(o,i,t));break}else{let m=e.map[o];m===void 0&&(m=new Ih(o),Gf(e,m)),e=m}}}var Pr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);x1(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Vf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var y1=37297,v1=0;function M1(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Hf=new Ie;function S1(i){Oe._getMatrix(Hf,Oe.workingColorSpace,i);let t=`mat3( ${Hf.elements.map(e=>e.toFixed(4))} )`;switch(Oe.getTransfer(i)){case na:return[t,"LinearTransferOETF"];case Ge:return[t,"sRGBTransferOETF"];default:return Te("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Wf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+M1(i.getShaderSource(t),o)}else return r}function b1(i,t){let e=S1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var w1={[$c]:"Linear",[Zc]:"Reinhard",[Jc]:"Cineon",[Ca]:"ACESFilmic",[jc]:"AgX",[Qc]:"Neutral",[Kc]:"Custom"};function T1(i,t){let e=w1[t];return e===void 0?(Te("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ql=new Y;function E1(){Oe.getLuminanceCoefficients(ql);let i=ql.x.toFixed(4),t=ql.y.toFixed(4),e=ql.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function A1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ga).join(`
`)}function R1(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function C1(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Ga(i){return i!==""}function Xf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function qf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var I1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ph(i){return i.replace(I1,P1)}function P1(i,t){let e=Ne[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Ph(e)}var L1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Yf(i){return i.replace(L1,D1)}function D1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function $f(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var N1={[Fs]:"SHADOWMAP_TYPE_PCF",[Rr]:"SHADOWMAP_TYPE_VSM"};function U1(i){return N1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var F1={[Ms]:"ENVMAP_MODE_REFRACTION"};function O1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":F1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var B1={[rl]:"ENVMAP_BLENDING_MULTIPLY",[af]:"ENVMAP_BLENDING_MIX",[of]:"ENVMAP_BLENDING_ADD"};function z1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":B1[i.combine]||"ENVMAP_BLENDING_NONE"}function k1(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=U1(e),h=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=O1(e),m=z1(e),f=A1(e),u=R1(r),_=s.createProgram(),b,g,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(b=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Ga).join(`
`),b.length>0&&(b+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Ga).join(`
`),g.length>0&&(g+=`
`)):(b=[$f(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ga).join(`
`),g=[$f(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+c:"",e.envMap?"#define "+m:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ri?"#define TONE_MAPPING":"",e.toneMapping!==Ri?Ne.tonemapping_pars_fragment:"",e.toneMapping!==Ri?T1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ne.colorspace_pars_fragment,b1("linearToOutputTexel",e.outputColorSpace),E1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ga).join(`
`)),a=Ph(a),a=Xf(a,e),a=qf(a,e),o=Ph(o),o=Xf(o,e),o=qf(o,e),a=Yf(a),o=Yf(o),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,b=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,g=["#define varying in",e.glslVersion===uh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===uh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let M=p+b+a,v=p+g+o,x=Vf(s,s.VERTEX_SHADER,M),E=Vf(s,s.FRAGMENT_SHADER,v);s.attachShader(_,x),s.attachShader(_,E),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function S(C){if(i.debug.checkShaderErrors){let k=s.getProgramInfoLog(_)||"",X=s.getShaderInfoLog(x)||"",I=s.getShaderInfoLog(E)||"",H=k.trim(),q=X.trim(),z=I.trim(),U=!0,$=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,x,E);else{let O=Wf(s,x,"vertex"),V=Wf(s,E,"fragment");we("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+H+`
`+O+`
`+V)}else H!==""?Te("WebGLProgram: Program Info Log:",H):(q===""||z==="")&&($=!1);$&&(C.diagnostics={runnable:U,programLog:H,vertexShader:{log:q,prefix:b},fragmentShader:{log:z,prefix:g}})}s.deleteShader(x),s.deleteShader(E),d=new Pr(s,_),y=C1(s,_)}let d;this.getUniforms=function(){return d===void 0&&S(this),d};let y;this.getAttributes=function(){return y===void 0&&S(this),y};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(_,y1)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=v1++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=x,this.fragmentShader=E,this}var G1=0,Lh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Dh(t),e.set(t,n)),n}},Dh=class{constructor(t){this.id=G1++,this.code=t,this.usedTimes=0}};function V1(i){return i===Ss||i===Fa||i===Oa}function H1(i,t,e,n,s,r){let a=new _r,o=new Lh,l=new Set,h=[],c=new Map,m=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(d){return l.add(d),d===0?"uv":`uv${d}`}function _(d,y,P,C,k,X){let I=C.fog,H=k.geometry,q=d.isMeshStandardMaterial||d.isMeshLambertMaterial||d.isMeshPhongMaterial?C.environment:null,z=d.isMeshStandardMaterial||d.isMeshLambertMaterial&&!d.envMap||d.isMeshPhongMaterial&&!d.envMap,U=t.get(d.envMap||q,z),$=f[d.type],O=n.precision;d.precision!==null&&(O=n.getMaxPrecision(d.precision),O!==d.precision&&Te("WebGLProgram.getParameters:",d.precision,"not supported, using",O,"instead."));let V=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,Z=V!==void 0?V.length:0,st=0;H.morphAttributes.position!==void 0&&(st=1),H.morphAttributes.normal!==void 0&&(st=2),H.morphAttributes.color!==void 0&&(st=3);let vt,W,at,ft;if($){let re=Pi[$];vt=re.vertexShader,W=re.fragmentShader}else{vt=d.vertexShader,W=d.fragmentShader;let re=o.getVertexShaderStage(d),Re=o.getFragmentShaderStage(d);o.update(d,re,Re),at=re.id,ft=Re.id}let Ct=i.getRenderTarget(),Mt=i.state.buffers.depth.getReversed(),Lt=k.isInstancedMesh===!0,Zt=k.isBatchedMesh===!0,K=!!d.map,G=!!d.matcap,rt=!!U,xt=rt&&U.isPMREMTexture===!0,Xt=!!d.aoMap,Yt=!!d.lightMap,te=!!d.bumpMap&&d.wireframe===!1,he=!!d.normalMap,Se=!!d.displacementMap,be=!!d.emissiveMap,ye=!!d.metalnessMap,wt=!!d.roughnessMap,Ft=d.anisotropy>0,D=d.clearcoat>0,At=d.diffuseRoughness>0,Dt=d.dispersion>0,Wt=d.retroreflectivity>0,_t=d.iridescence>0,St=d.sheen>0,Ut=d.transmission>0,Qt=Ft&&!!d.anisotropyMap,R=D&&!!d.clearcoatMap,T=D&&!!d.clearcoatNormalMap,J=D&&!!d.clearcoatRoughnessMap,Tt=At&&!!d.diffuseRoughnessMap,dt=_t&&!!d.iridescenceMap,bt=_t&&!!d.iridescenceThicknessMap,Rt=St&&!!d.sheenColorMap,lt=St&&!!d.sheenRoughnessMap,pt=!!d.specularMap,zt=!!d.specularColorMap,kt=!!d.specularIntensityMap,F=Ut&&!!d.transmissionMap,mt=Ut&&!!d.thicknessMap,Pt=!!d.gradientMap,Gt=!!d.alphaMap,ee=d.alphaTest>0,$t=!!d.alphaHash,me=!!d.extensions,It=Ri;d.toneMapped&&(Ct===null||Ct.isXRRenderTarget===!0)&&(It=i.toneMapping);let pe=xt?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,oe={shaderID:$,shaderType:d.type,shaderName:d.name,vertexShader:vt,fragmentShader:W,defines:d.defines,customVertexShaderID:at,customFragmentShaderID:ft,isRawShaderMaterial:d.isRawShaderMaterial===!0,glslVersion:d.glslVersion,precision:O,batching:Zt,batchingColor:Zt&&k._colorsTexture!==null,instancing:Lt,instancingColor:Lt&&k.instanceColor!==null,instancingMorph:Lt&&k.morphTexture!==null,outputColorSpace:Ct===null?i.outputColorSpace:Ct.isXRRenderTarget===!0?Ct.texture.colorSpace:Oe.workingColorSpace,alphaToCoverage:!!d.alphaToCoverage,map:K,matcap:G,envMap:rt,envMapMode:rt&&U.mapping,envMapPMREM:xt,envMapMaxLod:xt?pe.length-1:null,envMapSize:xt?pe[0].width:null,aoMap:Xt,lightMap:Yt,bumpMap:te,normalMap:he,displacementMap:Se,emissiveMap:be,normalMapObjectSpace:he&&d.normalMapType===hf,normalMapTangentSpace:he&&d.normalMapType===Ba,packedNormalMap:he&&d.normalMapType===Ba&&V1(d.normalMap.format),metalnessMap:ye,roughnessMap:wt,anisotropy:Ft,anisotropyMap:Qt,clearcoat:D,clearcoatMap:R,clearcoatNormalMap:T,clearcoatRoughnessMap:J,diffuseRoughness:At,diffuseRoughnessMap:Tt,dispersion:Dt,retroreflection:Wt,iridescence:_t,iridescenceMap:dt,iridescenceThicknessMap:bt,sheen:St,sheenColorMap:Rt,sheenRoughnessMap:lt,specularMap:pt,specularColorMap:zt,specularIntensityMap:kt,transmission:Ut,transmissionMap:F,thicknessMap:mt,gradientMap:Pt,opaque:d.transparent===!1&&d.blending===Cr&&d.alphaToCoverage===!1,alphaMap:Gt,alphaTest:ee,alphaHash:$t,combine:d.combine,mapUv:K&&u(d.map.channel),aoMapUv:Xt&&u(d.aoMap.channel),lightMapUv:Yt&&u(d.lightMap.channel),bumpMapUv:te&&u(d.bumpMap.channel),normalMapUv:he&&u(d.normalMap.channel),displacementMapUv:Se&&u(d.displacementMap.channel),emissiveMapUv:be&&u(d.emissiveMap.channel),metalnessMapUv:ye&&u(d.metalnessMap.channel),roughnessMapUv:wt&&u(d.roughnessMap.channel),anisotropyMapUv:Qt&&u(d.anisotropyMap.channel),clearcoatMapUv:R&&u(d.clearcoatMap.channel),clearcoatNormalMapUv:T&&u(d.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&u(d.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Tt&&u(d.diffuseRoughnessMap.channel),iridescenceMapUv:dt&&u(d.iridescenceMap.channel),iridescenceThicknessMapUv:bt&&u(d.iridescenceThicknessMap.channel),sheenColorMapUv:Rt&&u(d.sheenColorMap.channel),sheenRoughnessMapUv:lt&&u(d.sheenRoughnessMap.channel),specularMapUv:pt&&u(d.specularMap.channel),specularColorMapUv:zt&&u(d.specularColorMap.channel),specularIntensityMapUv:kt&&u(d.specularIntensityMap.channel),transmissionMapUv:F&&u(d.transmissionMap.channel),thicknessMapUv:mt&&u(d.thicknessMap.channel),alphaMapUv:Gt&&u(d.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(he||Ft),vertexNormals:!!H.attributes.normal,vertexColors:d.vertexColors,vertexAlphas:d.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!H.attributes.uv&&(K||Gt),fog:!!I,useFog:d.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:d.wireframe===!1&&(d.flatShading===!0||H.attributes.normal===void 0&&he===!1&&(d.isMeshLambertMaterial||d.isMeshPhongMaterial||d.isMeshStandardMaterial||d.isMeshPhysicalMaterial)),sizeAttenuation:d.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:Mt,skinning:k.isSkinnedMesh===!0,hasPositionAttribute:H.attributes.position!==void 0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:st,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:X.filter(re=>re.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:d.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:It,decodeVideoTexture:K&&d.map.isVideoTexture===!0&&Oe.getTransfer(d.map.colorSpace)===Ge,decodeVideoTextureEmissive:be&&d.emissiveMap.isVideoTexture===!0&&Oe.getTransfer(d.emissiveMap.colorSpace)===Ge,premultipliedAlpha:d.premultipliedAlpha,doubleSided:d.side===je,flipSided:d.side===hn,useDepthPacking:d.depthPacking>=0,depthPacking:d.depthPacking||0,index0AttributeName:d.index0AttributeName,extensionClipCullDistance:me&&d.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(me&&d.extensions.multiDraw===!0||Zt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:d.customProgramCacheKey()};return oe.vertexUv1s=l.has(1),oe.vertexUv2s=l.has(2),oe.vertexUv3s=l.has(3),l.clear(),oe}function b(d){let y=[];if(d.shaderID?y.push(d.shaderID):(y.push(d.customVertexShaderID),y.push(d.customFragmentShaderID)),d.defines!==void 0)for(let P in d.defines)y.push(P),y.push(d.defines[P]);return d.isRawShaderMaterial===!1&&(g(y,d),p(y,d)),y.push(d.customProgramCacheKey),y.join()}function g(d,y){d.push(y.precision),d.push(y.outputColorSpace),d.push(y.envMapMode),d.push(y.envMapPMREM),d.push(y.envMapMaxLod),d.push(y.envMapSize),d.push(y.mapUv),d.push(y.alphaMapUv),d.push(y.lightMapUv),d.push(y.aoMapUv),d.push(y.bumpMapUv),d.push(y.normalMapUv),d.push(y.displacementMapUv),d.push(y.emissiveMapUv),d.push(y.metalnessMapUv),d.push(y.roughnessMapUv),d.push(y.anisotropyMapUv),d.push(y.clearcoatMapUv),d.push(y.clearcoatNormalMapUv),d.push(y.clearcoatRoughnessMapUv),d.push(y.diffuseRoughnessMapUv),d.push(y.iridescenceMapUv),d.push(y.iridescenceThicknessMapUv),d.push(y.sheenColorMapUv),d.push(y.sheenRoughnessMapUv),d.push(y.specularMapUv),d.push(y.specularColorMapUv),d.push(y.specularIntensityMapUv),d.push(y.transmissionMapUv),d.push(y.thicknessMapUv),d.push(y.combine),d.push(y.fogExp2),d.push(y.sizeAttenuation),d.push(y.morphTargetsCount),d.push(y.numSunLights),d.push(y.numDirLights),d.push(y.numPointLights),d.push(y.numSpotLights),d.push(y.numSpotLightMaps),d.push(y.numHemiLights),d.push(y.numRectAreaLights),d.push(y.numSunLightShadows),d.push(y.numDirLightShadows),d.push(y.numPointLightShadows),d.push(y.numSpotLightShadows),d.push(y.numSpotLightShadowsWithMaps),d.push(y.numLightProbeGrids),d.push(y.shadowMapType),d.push(y.toneMapping),d.push(y.numClippingPlanes),d.push(y.numClipIntersection),d.push(y.depthPacking)}function p(d,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.retroreflection&&a.enable(24),y.diffuseRoughness&&a.enable(25),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),d.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),d.push(a.mask)}function M(d){let y=f[d.type],P;if(y){let C=Pi[y];P=Cf.clone(C.uniforms)}else P=d.uniforms;return P}function v(d,y){let P=c.get(y);return P!==void 0?++P.usedTimes:(P=new k1(i,y,d,s),h.push(P),c.set(y,P)),P}function x(d){if(--d.usedTimes===0){let y=h.indexOf(d);h[y]=h[h.length-1],h.pop(),c.delete(d.cacheKey),d.destroy()}}function E(d){o.remove(d)}function S(){o.dispose()}return{getParameters:_,getProgramCacheKey:b,getUniforms:M,acquireProgram:v,releaseProgram:x,releaseShaderCache:E,programs:h,dispose:S}}function W1(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function X1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Zf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Jf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f){let u=0;return f.isInstancedMesh&&(u+=2),f.isSkinnedMesh&&(u+=1),u}function o(f,u,_,b,g,p){let M=i[t];return M===void 0?(M={id:f.id,object:f,geometry:u,material:_,materialVariant:a(f),groupOrder:b,renderOrder:f.renderOrder,z:g,group:p},i[t]=M):(M.id=f.id,M.object=f,M.geometry=u,M.material=_,M.materialVariant=a(f),M.groupOrder=b,M.renderOrder=f.renderOrder,M.z=g,M.group=p),t++,M}function l(f,u,_,b,g,p,M){M.reversedDepth===!0&&(g=-g);let v=o(f,u,_,b,g,p);_.transmission>0?n.push(v):_.transparent===!0?s.push(v):e.push(v)}function h(f,u,_,b,g,p){let M=o(f,u,_,b,g,p);_.transmission>0?n.unshift(M):_.transparent===!0?s.unshift(M):e.unshift(M)}function c(f,u){e.length>1&&e.sort(f||X1),n.length>1&&n.sort(u||Zf),s.length>1&&s.sort(u||Zf)}function m(){for(let f=t,u=i.length;f<u;f++){let _=i[f];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:h,finish:m,sort:c}}function q1(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Jf,i.set(n,[a])):s>=r.length?(a=new Jf,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Y1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new Y,color:new de};break;case"SpotLight":e={position:new Y,direction:new Y,color:new de,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new Y,color:new de,distance:0,decay:0};break;case"HemisphereLight":e={direction:new Y,skyColor:new de,groundColor:new de};break;case"RectAreaLight":e={color:new de,position:new Y,halfWidth:new Y,halfHeight:new Y};break}return i[t.id]=e,e}}}function $1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Z1=0;function J1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function K1(i){let t=new Y1,e=$1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new Y,r=new Ve,a=new Ve;function o(h){let c=0,m=0,f=0,u=0,_=0,b=0,g=0,p=0,M=0,v=0,x=0,E=0,S=0,d=0,y=0,P=0;h.sort(J1);for(let k=0,X=h.length;k<X;k++){let I=h[k],H=I.color,q=I.intensity,z=I.distance,U=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Ss?U=I.shadow.map.texture:U=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)c+=H.r*q,m+=H.g*q,f+=H.b*q;else if(I.isSunLight){let $=t.get(I);if($.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let O=I.shadow,V=e.get(I);V.shadowIntensity=O.intensity,V.shadowBias=O.bias,V.shadowNormalBias=O.normalBias,V.shadowRadius=O.radius,V.shadowMapSize.copy(O.mapSize).multiply(O.getFrameExtents()),n.sunShadow[_]=V,n.sunShadowMap[_]=U;let Z=O.getViewportCount();for(let st=0;st<Z;st++)n.sunShadowMatrix[b+st]=O.getMatrix(st),n.sunShadowCascade[b+st]=O._cascadeData[st];b+=Z,_++}n.sun[u]=$,u++}else if(I.isDirectionalLight){let $=t.get(I);if($.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let O=I.shadow,V=e.get(I);V.shadowIntensity=O.intensity,V.shadowBias=O.bias,V.shadowNormalBias=O.normalBias,V.shadowRadius=O.radius,V.shadowMapSize=O.mapSize,n.directionalShadow[g]=V,n.directionalShadowMap[g]=U,n.directionalShadowMatrix[g]=I.shadow.matrix,E++}n.directional[g]=$,g++}else if(I.isSpotLight){let $=t.get(I);$.position.setFromMatrixPosition(I.matrixWorld),$.color.copy(H).multiplyScalar(q),$.distance=z,$.coneCos=Math.cos(I.angle),$.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),$.decay=I.decay,n.spot[M]=$;let O=I.shadow;if(I.map&&(n.spotLightMap[y]=I.map,y++,O.updateMatrices(I),I.castShadow&&P++),n.spotLightMatrix[M]=O.matrix,I.castShadow){let V=e.get(I);V.shadowIntensity=O.intensity,V.shadowBias=O.bias,V.shadowNormalBias=O.normalBias,V.shadowRadius=O.radius,V.shadowMapSize=O.mapSize,n.spotShadow[M]=V,n.spotShadowMap[M]=U,d++}M++}else if(I.isRectAreaLight){let $=t.get(I);$.color.copy(H).multiplyScalar(q),$.halfWidth.set(I.width*.5,0,0),$.halfHeight.set(0,I.height*.5,0),n.rectArea[v]=$,v++}else if(I.isPointLight){let $=t.get(I);if($.color.copy(I.color).multiplyScalar(I.intensity),$.distance=I.distance,$.decay=I.decay,I.castShadow){let O=I.shadow,V=e.get(I);V.shadowIntensity=O.intensity,V.shadowBias=O.bias,V.shadowNormalBias=O.normalBias,V.shadowRadius=O.radius,V.shadowMapSize=O.mapSize,V.shadowCameraNear=O.camera.near,V.shadowCameraFar=O.camera.far,n.pointShadow[p]=V,n.pointShadowMap[p]=U,n.pointShadowMatrix[p]=I.shadow.matrix,S++}n.point[p]=$,p++}else if(I.isHemisphereLight){let $=t.get(I);$.skyColor.copy(I.color).multiplyScalar(q),$.groundColor.copy(I.groundColor).multiplyScalar(q),n.hemi[x]=$,x++}}v>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ae.LTC_FLOAT_1,n.rectAreaLTC2=ae.LTC_FLOAT_2):(n.rectAreaLTC1=ae.LTC_HALF_1,n.rectAreaLTC2=ae.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=m,n.ambient[2]=f;let C=n.hash;(C.sunLength!==u||C.directionalLength!==g||C.pointLength!==p||C.spotLength!==M||C.rectAreaLength!==v||C.hemiLength!==x||C.numSunShadows!==_||C.numDirectionalShadows!==E||C.numPointShadows!==S||C.numSpotShadows!==d||C.numSpotMaps!==y)&&(n.sun.length=u,n.directional.length=g,n.spot.length=M,n.rectArea.length=v,n.point.length=p,n.hemi.length=x,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=b,n.sunShadowCascade.length=b,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=d,n.spotShadowMap.length=d,n.spotLightMatrix.length=d+y-P,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=P,C.sunLength=u,C.directionalLength=g,C.pointLength=p,C.spotLength=M,C.rectAreaLength=v,C.hemiLength=x,C.numSunShadows=_,C.numDirectionalShadows=E,C.numPointShadows=S,C.numSpotShadows=d,C.numSpotMaps=y,n.version=Z1++)}function l(h,c){let m=0,f=0,u=0,_=0,b=0,g=0,p=c.matrixWorldInverse;for(let M=0,v=h.length;M<v;M++){let x=h[M];if(x.isSunLight){let E=n.sun[m];E.direction.setFromMatrixPosition(x.matrixWorld),E.direction.transformDirection(p),m++}else if(x.isDirectionalLight){let E=n.directional[f];E.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(p),f++}else if(x.isSpotLight){let E=n.spot[_];E.position.setFromMatrixPosition(x.matrixWorld),E.position.applyMatrix4(p),E.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(p),_++}else if(x.isRectAreaLight){let E=n.rectArea[b];E.position.setFromMatrixPosition(x.matrixWorld),E.position.applyMatrix4(p),a.identity(),r.copy(x.matrixWorld),r.premultiply(p),a.extractRotation(r),E.halfWidth.set(x.width*.5,0,0),E.halfHeight.set(0,x.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),b++}else if(x.isPointLight){let E=n.point[u];E.position.setFromMatrixPosition(x.matrixWorld),E.position.applyMatrix4(p),u++}else if(x.isHemisphereLight){let E=n.hemi[g];E.direction.setFromMatrixPosition(x.matrixWorld),E.direction.transformDirection(p),g++}}}return{setup:o,setupView:l,state:n}}function Kf(i){let t=new K1(i),e=[],n=[],s=[];function r(m){c.camera=m,e.length=0,n.length=0,s.length=0}function a(m){m.isLightProbeGrid?s.push(m):e.push(m)}function o(m){n.push(m)}function l(){t.setup(e),s.sort((m,f)=>m.priority-f.priority||m.id-f.id)}function h(m){t.setupView(e,m)}let c={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:c,setupLights:l,setupLightsView:h,pushLight:a,pushShadow:o}}function j1(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Kf(i),t.set(s,[o])):r>=a.length?(o=new Kf(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Q1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,tx=`uniform sampler2D shadow_pass;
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
}`,ex=[new Y(1,0,0),new Y(-1,0,0),new Y(0,1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1)],nx=[new Y(0,-1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1),new Y(0,-1,0),new Y(0,-1,0)],jf=new Ve,ka=new Y,Eh=new Y;function ix(i,t,e){let n=new ds,s=new Kt,r=new Kt,a=new We,o=new Wo,l=new Xo,h={},c=e.maxTextureSize,m={[vs]:hn,[hn]:vs,[je]:je},f=new Ai({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Kt},radius:{value:4}},vertexShader:Q1,fragmentShader:tx}),u=f.clone();u.defines.HORIZONTAL_PASS=1;let _=new $e;_.setAttribute("position",new Xn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new ve(_,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Fs;let p=this.type;this.render=function(S,d,y){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;this.type===ku&&(Te("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Fs);let P=i.getRenderTarget(),C=i.getActiveCubeFace(),k=i.getActiveMipmapLevel(),X=i.state;X.setBlending(Os),X.buffers.depth.getReversed()===!0?X.buffers.color.setClear(0,0,0,0):X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);let I=p!==this.type;I&&d.traverse(function(H){H.material&&(Array.isArray(H.material)?H.material.forEach(q=>q.needsUpdate=!0):H.material.needsUpdate=!0)});for(let H=0,q=S.length;H<q;H++){let z=S[H],U=z.shadow;if(U===void 0){Te("WebGLShadowMap:",z,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let $=U.getFrameExtents();s.multiply($),r.copy(U.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/$.x),s.x=r.x*$.x,U.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/$.y),s.y=r.y*$.y,U.mapSize.y=r.y));let O=i.state.buffers.depth.getReversed();if(U.camera._reversedDepth=O,U.map===null||I===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===Rr){if(z.isPointLight){Te("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new Yn(s.x,s.y,{format:Ss,type:ui,minFilter:En,magFilter:En,generateMipmaps:!1}),U.map.texture.name=z.name+".shadowMap",U.map.depthTexture=new Wi(s.x,s.y,Rn),U.map.depthTexture.name=z.name+".shadowMapDepth",U.map.depthTexture.format=Mi,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Ke,U.map.depthTexture.magFilter=Ke}else z.isPointLight?(U.map=new Va(s.x),U.map.depthTexture=new ca(s.x,hi)):(U.map=new Yn(s.x,s.y),U.map.depthTexture=new Wi(s.x,s.y,hi)),U.map.depthTexture.name=z.name+".shadowMap",U.map.depthTexture.format=Mi,this.type===Fs?(U.map.depthTexture.compareFunction=O?ch:lh,U.map.depthTexture.minFilter=En,U.map.depthTexture.magFilter=En):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Ke,U.map.depthTexture.magFilter=Ke);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==s.x||U.map.height!==s.y)&&U.map.setSize(s.x,s.y);let V=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();z.isPointLight!==!0&&U.updateMatrices(z,y);let Z=(U.camera.layers.mask&4294967294)!==0?U.camera.layers:y.layers;for(let st=0;st<V;st++){let vt=U.getCamera(st);if(z.isPointLight){let W=U.camera,at=U.matrix,ft=z.distance||W.far;ft!==W.far&&(W.far=ft,W.updateProjectionMatrix()),ka.setFromMatrixPosition(z.matrixWorld),W.position.copy(ka),Eh.copy(W.position),Eh.add(ex[st]),W.up.copy(nx[st]),W.lookAt(Eh),W.updateMatrixWorld(),at.makeTranslation(-ka.x,-ka.y,-ka.z),jf.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),U._frustum.setFromProjectionMatrix(jf,W.coordinateSystem,W.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)i.setRenderTarget(U.map,st),i.clear();else{st===0&&(i.setRenderTarget(U.map),i.clear());let W=U.getViewport(st);a.set(r.x*W.x,r.y*W.y,r.x*W.z,r.y*W.w),X.viewport(a)}n=U.getFrustum(st),x(d,y,vt,z,Z,this.type)}U.isPointLightShadow!==!0&&this.type===Rr&&M(U,y),U.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(P,C,k)};function M(S,d){let y=t.update(b);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,u.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),S.mapPass===null?S.mapPass=new Yn(s.x,s.y,{format:Ss,type:ui}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),f.uniforms.shadow_pass.value=S.map.depthTexture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(d,null,y,f,b,null),u.uniforms.shadow_pass.value=S.mapPass.texture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(d,null,y,u,b,null)}function v(S,d,y,P){let C=null,k=y.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(k!==void 0)C=k;else if(C=y.isPointLight===!0?l:o,i.localClippingEnabled&&d.clipShadows===!0&&Array.isArray(d.clippingPlanes)&&d.clippingPlanes.length!==0||d.displacementMap&&d.displacementScale!==0||d.alphaMap&&d.alphaTest>0||d.map&&d.alphaTest>0||d.alphaToCoverage===!0){let X=C.uuid,I=d.uuid,H=h[X];H===void 0&&(H={},h[X]=H);let q=H[I];q===void 0&&(q=C.clone(),H[I]=q,d.addEventListener("dispose",E)),C=q}if(C.visible=d.visible,C.wireframe=d.wireframe,P===Rr?C.side=d.shadowSide!==null?d.shadowSide:d.side:C.side=d.shadowSide!==null?d.shadowSide:m[d.side],C.alphaMap=d.alphaMap,C.alphaTest=d.alphaToCoverage===!0?.5:d.alphaTest,C.map=d.map,C.clipShadows=d.clipShadows,C.clippingPlanes=d.clippingPlanes,C.clipIntersection=d.clipIntersection,C.displacementMap=d.displacementMap,C.displacementScale=d.displacementScale,C.displacementBias=d.displacementBias,C.wireframeLinewidth=d.wireframeLinewidth,C.linewidth=d.linewidth,y.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let X=i.properties.get(C);X.light=y}return C}function x(S,d,y,P,C,k){if(S.visible===!1)return;if(S.layers.test(C)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&k===Rr)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,S.matrixWorld);let H=t.update(S),q=S.material;if(Array.isArray(q)){let z=H.groups;for(let U=0,$=z.length;U<$;U++){let O=z[U],V=q[O.materialIndex];if(V&&V.visible){let Z=v(S,V,P,k);S.onBeforeShadow(i,S,d,y,H,Z,O),i.renderBufferDirect(y,null,H,Z,S,O),S.onAfterShadow(i,S,d,y,H,Z,O)}}}else if(q.visible){let z=v(S,q,P,k);S.onBeforeShadow(i,S,d,y,H,z,null),i.renderBufferDirect(y,null,H,z,S,null),S.onAfterShadow(i,S,d,y,H,z,null)}}let I=S.children;for(let H=0,q=I.length;H<q;H++)x(I[H],d,y,P,C,k)}function E(S){S.target.removeEventListener("dispose",E);for(let y in h){let P=h[y],C=S.target.uuid;C in P&&(P[C].dispose(),delete P[C])}}}function sx(i,t){function e(){let F=!1,mt=new We,Pt=null,Gt=new We(0,0,0,0);return{setMask:function(ee){Pt!==ee&&!F&&(i.colorMask(ee,ee,ee,ee),Pt=ee)},setLocked:function(ee){F=ee},setClear:function(ee,$t,me,It,pe){pe===!0&&(ee*=It,$t*=It,me*=It),mt.set(ee,$t,me,It),Gt.equals(mt)===!1&&(i.clearColor(ee,$t,me,It),Gt.copy(mt))},reset:function(){F=!1,Pt=null,Gt.set(-1,0,0,0)}}}function n(){let F=!1,mt=!1,Pt=null,Gt=null,ee=null;return{setReversed:function($t){if(mt!==$t){let me=t.get("EXT_clip_control");$t?me.clipControlEXT(me.LOWER_LEFT_EXT,me.ZERO_TO_ONE_EXT):me.clipControlEXT(me.LOWER_LEFT_EXT,me.NEGATIVE_ONE_TO_ONE_EXT),mt=$t;let It=ee;ee=null,this.setClear(It)}},getReversed:function(){return mt},setTest:function($t){$t?Mt(i.DEPTH_TEST):Lt(i.DEPTH_TEST)},setMask:function($t){Pt!==$t&&!F&&(i.depthMask($t),Pt=$t)},setFunc:function($t){if(mt&&($t=Mf[$t]),Gt!==$t){switch($t){case To:i.depthFunc(i.NEVER);break;case Eo:i.depthFunc(i.ALWAYS);break;case Ao:i.depthFunc(i.LESS);break;case fr:i.depthFunc(i.LEQUAL);break;case Ro:i.depthFunc(i.EQUAL);break;case Co:i.depthFunc(i.GEQUAL);break;case Io:i.depthFunc(i.GREATER);break;case Po:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Gt=$t}},setLocked:function($t){F=$t},setClear:function($t){ee!==$t&&(ee=$t,mt&&($t=1-$t),i.clearDepth($t))},reset:function(){F=!1,Pt=null,Gt=null,ee=null,mt=!1}}}function s(){let F=!1,mt=null,Pt=null,Gt=null,ee=null,$t=null,me=null,It=null,pe=null;return{setTest:function(oe){F||(oe?Mt(i.STENCIL_TEST):Lt(i.STENCIL_TEST))},setMask:function(oe){mt!==oe&&!F&&(i.stencilMask(oe),mt=oe)},setFunc:function(oe,re,Re){(Pt!==oe||Gt!==re||ee!==Re)&&(i.stencilFunc(oe,re,Re),Pt=oe,Gt=re,ee=Re)},setOp:function(oe,re,Re){($t!==oe||me!==re||It!==Re)&&(i.stencilOp(oe,re,Re),$t=oe,me=re,It=Re)},setLocked:function(oe){F=oe},setClear:function(oe){pe!==oe&&(i.clearStencil(oe),pe=oe)},reset:function(){F=!1,mt=null,Pt=null,Gt=null,ee=null,$t=null,me=null,It=null,pe=null}}}let r=new e,a=new n,o=new s,l={},h=new WeakMap,c={},m={},f={},u=new WeakMap,_=[],b=null,g=!1,p=null,M=null,v=null,x=null,E=null,S=null,d=null,y=new de(0,0,0),P=0,C=!1,k=null,X=null,I=null,H=null,q=null,z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,$=0,O=i.getParameter(i.VERSION);O.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(O)[1]),U=$>=1):O.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),U=$>=2);let V=null,Z={},st=i.getParameter(i.SCISSOR_BOX),vt=i.getParameter(i.VIEWPORT),W=new We().fromArray(st),at=new We().fromArray(vt);function ft(F,mt,Pt,Gt){let ee=new Uint8Array(4),$t=i.createTexture();i.bindTexture(F,$t),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let me=0;me<Pt;me++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(mt,0,i.RGBA,1,1,Gt,0,i.RGBA,i.UNSIGNED_BYTE,ee):i.texImage2D(mt+me,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ee);return $t}let Ct={};Ct[i.TEXTURE_2D]=ft(i.TEXTURE_2D,i.TEXTURE_2D,1),Ct[i.TEXTURE_CUBE_MAP]=ft(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ct[i.TEXTURE_2D_ARRAY]=ft(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ct[i.TEXTURE_3D]=ft(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Mt(i.DEPTH_TEST),a.setFunc(fr),he(!1),Se(Hc),Mt(i.CULL_FACE),Yt(Os);function Mt(F){c[F]!==!0&&(i.enable(F),c[F]=!0)}function Lt(F){c[F]!==!1&&(i.disable(F),c[F]=!1)}function Zt(F,mt){return F===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===mt&&f[i.READ_FRAMEBUFFER]===mt?!1:(i.bindFramebuffer(i.FRAMEBUFFER,mt),f[i.DRAW_FRAMEBUFFER]=mt,f[i.READ_FRAMEBUFFER]=mt,!0):f[F]===mt?!1:(i.bindFramebuffer(F,mt),f[F]=mt,!0)}function K(F){return F===i.FRAMEBUFFER&&(F=i.DRAW_FRAMEBUFFER),f[F]||null}function G(F,mt){let Pt=_,Gt=!1;if(F){Pt=u.get(mt),Pt===void 0&&(Pt=[],u.set(mt,Pt));let ee=F.textures;if(Pt.length!==ee.length||Pt[0]!==i.COLOR_ATTACHMENT0){for(let $t=0,me=ee.length;$t<me;$t++)Pt[$t]=i.COLOR_ATTACHMENT0+$t;Pt.length=ee.length,Gt=!0}}else Pt[0]!==i.BACK&&(Pt[0]=i.BACK,Gt=!0);Gt&&i.drawBuffers(Pt)}function rt(F){return b!==F?(i.useProgram(F),b=F,!0):!1}let xt={[Bs]:i.FUNC_ADD,[Vu]:i.FUNC_SUBTRACT,[Hu]:i.FUNC_REVERSE_SUBTRACT};xt[Wu]=i.MIN,xt[Xu]=i.MAX;let Xt={[qu]:i.ZERO,[Yu]:i.ONE,[$u]:i.SRC_COLOR,[qc]:i.SRC_ALPHA,[tf]:i.SRC_ALPHA_SATURATE,[ju]:i.DST_COLOR,[Ju]:i.DST_ALPHA,[Zu]:i.ONE_MINUS_SRC_COLOR,[Yc]:i.ONE_MINUS_SRC_ALPHA,[Qu]:i.ONE_MINUS_DST_COLOR,[Ku]:i.ONE_MINUS_DST_ALPHA,[ef]:i.CONSTANT_COLOR,[nf]:i.ONE_MINUS_CONSTANT_COLOR,[sf]:i.CONSTANT_ALPHA,[rf]:i.ONE_MINUS_CONSTANT_ALPHA};function Yt(F,mt,Pt,Gt,ee,$t,me,It,pe,oe){if(F===Os){g===!0&&(Lt(i.BLEND),g=!1);return}if(g===!1&&(Mt(i.BLEND),g=!0),F!==Gu){if(F!==p||oe!==C){if((M!==Bs||E!==Bs)&&(i.blendEquation(i.FUNC_ADD),M=Bs,E=Bs),oe)switch(F){case Cr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ci:i.blendFunc(i.ONE,i.ONE);break;case Wc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Xc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:we("WebGLState: Invalid blending: ",F);break}else switch(F){case Cr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ci:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Wc:we("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Xc:we("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:we("WebGLState: Invalid blending: ",F);break}v=null,x=null,S=null,d=null,y.set(0,0,0),P=0,p=F,C=oe}return}ee=ee||mt,$t=$t||Pt,me=me||Gt,(mt!==M||ee!==E)&&(i.blendEquationSeparate(xt[mt],xt[ee]),M=mt,E=ee),(Pt!==v||Gt!==x||$t!==S||me!==d)&&(i.blendFuncSeparate(Xt[Pt],Xt[Gt],Xt[$t],Xt[me]),v=Pt,x=Gt,S=$t,d=me),(It.equals(y)===!1||pe!==P)&&(i.blendColor(It.r,It.g,It.b,pe),y.copy(It),P=pe),p=F,C=!1}function te(F,mt){F.side===je?Lt(i.CULL_FACE):Mt(i.CULL_FACE);let Pt=F.side===hn;mt&&(Pt=!Pt),he(Pt),F.blending===Cr&&F.transparent===!1?Yt(Os):Yt(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let Gt=F.stencilWrite;o.setTest(Gt),Gt&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),ye(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?Mt(i.SAMPLE_ALPHA_TO_COVERAGE):Lt(i.SAMPLE_ALPHA_TO_COVERAGE)}function he(F){k!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),k=F)}function Se(F){F!==Bu?(Mt(i.CULL_FACE),F!==X&&(F===Hc?i.cullFace(i.BACK):F===zu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Lt(i.CULL_FACE),X=F}function be(F){F!==I&&(U&&i.lineWidth(F),I=F)}function ye(F,mt,Pt){F?(Mt(i.POLYGON_OFFSET_FILL),(H!==mt||q!==Pt)&&(H=mt,q=Pt,a.getReversed()&&(mt=-mt,Pt=-Pt),i.polygonOffset(mt,Pt))):Lt(i.POLYGON_OFFSET_FILL)}function wt(F){F?Mt(i.SCISSOR_TEST):Lt(i.SCISSOR_TEST)}function Ft(F){F===void 0&&(F=i.TEXTURE0+z-1),V!==F&&(i.activeTexture(F),V=F)}function D(F,mt,Pt){Pt===void 0&&(V===null?Pt=i.TEXTURE0+z-1:Pt=V);let Gt=Z[Pt];Gt===void 0&&(Gt={type:void 0,texture:void 0},Z[Pt]=Gt),(Gt.type!==F||Gt.texture!==mt)&&(V!==Pt&&(i.activeTexture(Pt),V=Pt),i.bindTexture(F,mt||Ct[F]),Gt.type=F,Gt.texture=mt)}function At(){let F=Z[V];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function Dt(){try{i.compressedTexImage2D(...arguments)}catch(F){we("WebGLState:",F)}}function Wt(){try{i.compressedTexImage3D(...arguments)}catch(F){we("WebGLState:",F)}}function _t(){try{i.texSubImage2D(...arguments)}catch(F){we("WebGLState:",F)}}function St(){try{i.texSubImage3D(...arguments)}catch(F){we("WebGLState:",F)}}function Ut(){try{i.compressedTexSubImage2D(...arguments)}catch(F){we("WebGLState:",F)}}function Qt(){try{i.compressedTexSubImage3D(...arguments)}catch(F){we("WebGLState:",F)}}function R(){try{i.texStorage2D(...arguments)}catch(F){we("WebGLState:",F)}}function T(){try{i.texStorage3D(...arguments)}catch(F){we("WebGLState:",F)}}function J(){try{i.texImage2D(...arguments)}catch(F){we("WebGLState:",F)}}function Tt(){try{i.texImage3D(...arguments)}catch(F){we("WebGLState:",F)}}function dt(F){return m[F]!==void 0?m[F]:i.getParameter(F)}function bt(F,mt){m[F]!==mt&&(i.pixelStorei(F,mt),m[F]=mt)}function Rt(F){W.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),W.copy(F))}function lt(F){at.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),at.copy(F))}function pt(F,mt){let Pt=h.get(mt);Pt===void 0&&(Pt=new WeakMap,h.set(mt,Pt));let Gt=Pt.get(F);Gt===void 0&&(Gt=i.getUniformBlockIndex(mt,F.name),i.uniformBlockBinding(mt,Gt,Gt),Pt.set(F,Gt))}function zt(F,mt,Pt){let ee=h.get(mt).get(F);l[ee]!==Pt&&(i.bindBufferBase(i.UNIFORM_BUFFER,ee,Pt),l[ee]=Pt)}function kt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),c={},m={},V=null,Z={},f={},l={},u=new WeakMap,_=[],b=null,g=!1,p=null,M=null,v=null,x=null,E=null,S=null,d=null,y=new de(0,0,0),P=0,C=!1,k=null,X=null,I=null,H=null,q=null,W.set(0,0,i.canvas.width,i.canvas.height),at.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Mt,disable:Lt,bindFramebuffer:Zt,getBoundFramebuffer:K,drawBuffers:G,useProgram:rt,setBlending:Yt,setMaterial:te,setFlipSided:he,setCullFace:Se,setLineWidth:be,setPolygonOffset:ye,setScissorTest:wt,activeTexture:Ft,bindTexture:D,unbindTexture:At,compressedTexImage2D:Dt,compressedTexImage3D:Wt,texImage2D:J,texImage3D:Tt,pixelStorei:bt,getParameter:dt,updateUBOMapping:pt,uniformBlockBinding:zt,texStorage2D:R,texStorage3D:T,texSubImage2D:_t,texSubImage3D:St,compressedTexSubImage2D:Ut,compressedTexSubImage3D:Qt,scissor:Rt,viewport:lt,reset:kt}}function rx(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Kt,c=new WeakMap,m=new Set,f,u=new WeakMap,_=new Set,b=new FinalizationRegistry(R=>_.delete(R)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(R,T){return g?new OffscreenCanvas(R,T):ia("canvas")}function M(R,T,J){let Tt=1,dt=Qt(R);if((dt.width>J||dt.height>J)&&(Tt=J/Math.max(dt.width,dt.height)),Tt<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let bt=Math.floor(Tt*dt.width),Rt=Math.floor(Tt*dt.height);f===void 0&&(f=p(bt,Rt));let lt=T?p(bt,Rt):f;return lt.width=bt,lt.height=Rt,lt.getContext("2d").drawImage(R,0,0,bt,Rt),Te("WebGLRenderer: Texture has been resized from ("+dt.width+"x"+dt.height+") to ("+bt+"x"+Rt+")."),lt}else return"data"in R&&Te("WebGLRenderer: Image in DataTexture is too big ("+dt.width+"x"+dt.height+")."),R;return R}function v(R){return R.type===Rn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function x(R){i.generateMipmap(R)}function E(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(R,T,J,Tt,dt,bt=!1){if(R!==null){if(i[R]!==void 0)return i[R];Te("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Rt;Tt&&(Rt=t.get("EXT_texture_norm16"),Rt||Te("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let lt=T;if(T===i.RED&&(J===i.FLOAT&&(lt=i.R32F),J===i.HALF_FLOAT&&(lt=i.R16F),J===i.UNSIGNED_BYTE&&(lt=i.R8),J===i.UNSIGNED_SHORT&&Rt&&(lt=Rt.R16_EXT),J===i.SHORT&&Rt&&(lt=Rt.R16_SNORM_EXT)),T===i.RED_INTEGER&&(J===i.UNSIGNED_BYTE&&(lt=i.R8UI),J===i.UNSIGNED_SHORT&&(lt=i.R16UI),J===i.UNSIGNED_INT&&(lt=i.R32UI),J===i.BYTE&&(lt=i.R8I),J===i.SHORT&&(lt=i.R16I),J===i.INT&&(lt=i.R32I)),T===i.RG&&(J===i.FLOAT&&(lt=i.RG32F),J===i.HALF_FLOAT&&(lt=i.RG16F),J===i.UNSIGNED_BYTE&&(lt=i.RG8),J===i.UNSIGNED_SHORT&&Rt&&(lt=Rt.RG16_EXT),J===i.SHORT&&Rt&&(lt=Rt.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(J===i.UNSIGNED_BYTE&&(lt=i.RG8UI),J===i.UNSIGNED_SHORT&&(lt=i.RG16UI),J===i.UNSIGNED_INT&&(lt=i.RG32UI),J===i.BYTE&&(lt=i.RG8I),J===i.SHORT&&(lt=i.RG16I),J===i.INT&&(lt=i.RG32I)),T===i.RGB_INTEGER&&(J===i.UNSIGNED_BYTE&&(lt=i.RGB8UI),J===i.UNSIGNED_SHORT&&(lt=i.RGB16UI),J===i.UNSIGNED_INT&&(lt=i.RGB32UI),J===i.BYTE&&(lt=i.RGB8I),J===i.SHORT&&(lt=i.RGB16I),J===i.INT&&(lt=i.RGB32I)),T===i.RGBA_INTEGER&&(J===i.UNSIGNED_BYTE&&(lt=i.RGBA8UI),J===i.UNSIGNED_SHORT&&(lt=i.RGBA16UI),J===i.UNSIGNED_INT&&(lt=i.RGBA32UI),J===i.BYTE&&(lt=i.RGBA8I),J===i.SHORT&&(lt=i.RGBA16I),J===i.INT&&(lt=i.RGBA32I)),T===i.RGB&&(J===i.UNSIGNED_SHORT&&Rt&&(lt=Rt.RGB16_EXT),J===i.SHORT&&Rt&&(lt=Rt.RGB16_SNORM_EXT),J===i.UNSIGNED_INT_5_9_9_9_REV&&(lt=i.RGB9_E5),J===i.UNSIGNED_INT_10F_11F_11F_REV&&(lt=i.R11F_G11F_B10F)),T===i.RGBA){let pt=bt?na:Oe.getTransfer(dt);J===i.FLOAT&&(lt=i.RGBA32F),J===i.HALF_FLOAT&&(lt=i.RGBA16F),J===i.UNSIGNED_BYTE&&(lt=pt===Ge?i.SRGB8_ALPHA8:i.RGBA8),J===i.UNSIGNED_SHORT&&Rt&&(lt=Rt.RGBA16_EXT),J===i.SHORT&&Rt&&(lt=Rt.RGBA16_SNORM_EXT),J===i.UNSIGNED_SHORT_4_4_4_4&&(lt=i.RGBA4),J===i.UNSIGNED_SHORT_5_5_5_1&&(lt=i.RGB5_A1)}return(lt===i.R16F||lt===i.R32F||lt===i.RG16F||lt===i.RG32F||lt===i.RGBA16F||lt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),lt}function d(R,T){let J;return R?T===null||T===hi||T===ks?J=i.DEPTH24_STENCIL8:T===Rn?J=i.DEPTH32F_STENCIL8:T===Ir&&(J=i.DEPTH24_STENCIL8,Te("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===hi||T===ks?J=i.DEPTH_COMPONENT24:T===Rn?J=i.DEPTH_COMPONENT32F:T===Ir&&(J=i.DEPTH_COMPONENT16),J}function y(R,T){return v(R)===!0||R.isFramebufferTexture&&R.minFilter!==Ke&&R.minFilter!==En?Math.log2(Math.max(T.width,T.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?T.mipmaps.length:1}function P(R){let T=new WeakRef(R);n.get(R).__ref=T,_.add(T),b.register(R,T,T)}function C(R){let T=n.get(R).__ref;T!==void 0&&(_.delete(T),b.unregister(T))}function k(R){I(R.target)}function X(R){H(R.target)}function I(R){R.removeEventListener("dispose",k),C(R),z(R),R.isVideoTexture&&c.delete(R),R.isHTMLTexture&&m.delete(R)}function H(R){R.removeEventListener("dispose",X),C(R),$(R)}function q(){for(let R of _){let T=R.deref();T!==void 0&&(T.isRenderTarget===!0?H(T):I(T))}_.clear(),m.clear()}function z(R){let T=n.get(R);if(T.__webglInit===void 0)return;let J=R.source,Tt=u.get(J);if(Tt){let dt=Tt[T.__cacheKey];dt.usedTimes--,dt.usedTimes===0&&U(R),Object.keys(Tt).length===0&&u.delete(J)}n.remove(R)}function U(R){let T=n.get(R);i.deleteTexture(T.__webglTexture);let J=R.source,Tt=u.get(J);delete Tt[T.__cacheKey],a.memory.textures--}function $(R){let T=n.get(R);T.__depthDisposeCallback&&T.__depthDisposeCallback();let J=R.depthTexture;if(J&&J.renderTarget===R&&I(J),R.isWebGLCubeRenderTarget)for(let dt=0;dt<6;dt++){if(Array.isArray(T.__webglFramebuffer[dt]))for(let bt=0;bt<T.__webglFramebuffer[dt].length;bt++)i.deleteFramebuffer(T.__webglFramebuffer[dt][bt]);else i.deleteFramebuffer(T.__webglFramebuffer[dt]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[dt])}else{if(Array.isArray(T.__webglFramebuffer))for(let dt=0;dt<T.__webglFramebuffer.length;dt++)i.deleteFramebuffer(T.__webglFramebuffer[dt]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let dt=0;dt<T.__webglColorRenderbuffer.length;dt++)T.__webglColorRenderbuffer[dt]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[dt]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let Tt=R.textures;for(let dt=0,bt=Tt.length;dt<bt;dt++){let Rt=n.get(Tt[dt]);Rt.__webglTexture&&(i.deleteTexture(Rt.__webglTexture),a.memory.textures--),n.remove(Tt[dt])}n.remove(R)}let O=0;function V(){O=0}function Z(){return O}function st(R){O=R}function vt(){let R=O;return R>=s.maxTextures&&Te("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),O+=1,R}function W(R){let T=[];return T.push(R.wrapS),T.push(R.wrapT),T.push(R.wrapR||0),T.push(R.magFilter),T.push(R.minFilter),T.push(R.anisotropy),T.push(R.internalFormat),T.push(R.format),T.push(R.type),T.push(R.generateMipmaps),T.push(R.mipmapsAutoUpdate),T.push(R.premultiplyAlpha),T.push(R.flipY),T.push(R.unpackAlignment),T.push(R.colorSpace),T.join()}function at(R,T){let J=n.get(R);if(R.isVideoTexture&&St(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&J.__version!==R.version){let Tt=R.image;if(Tt===null)Te("WebGLRenderer: Texture marked for update but no image data found.");else if(Tt.complete===!1)Te("WebGLRenderer: Texture marked for update but image is incomplete");else{Yt(J,R,T);return}}else R.isExternalTexture&&(J.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,J.__webglTexture,i.TEXTURE0+T)}function ft(R,T){let J=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&J.__version!==R.version){Yt(J,R,T);return}else R.isExternalTexture&&(J.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,J.__webglTexture,i.TEXTURE0+T)}function Ct(R,T){let J=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&J.__version!==R.version){Yt(J,R,T);return}e.bindTexture(i.TEXTURE_3D,J.__webglTexture,i.TEXTURE0+T)}function Mt(R,T){let J=n.get(R);if(R.version>0&&J.__version!==R.version){te(J,R,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture,i.TEXTURE0+T)}let Lt={[Gi]:i.REPEAT,[yi]:i.CLAMP_TO_EDGE,[Lo]:i.MIRRORED_REPEAT},Zt={[Ke]:i.NEAREST,[al]:i.NEAREST_MIPMAP_NEAREST,[eh]:i.NEAREST_MIPMAP_LINEAR,[En]:i.LINEAR,[lf]:i.LINEAR_MIPMAP_NEAREST,[zs]:i.LINEAR_MIPMAP_LINEAR},K={[ff]:i.NEVER,[hh]:i.ALWAYS,[df]:i.LESS,[lh]:i.LEQUAL,[pf]:i.EQUAL,[ch]:i.GEQUAL,[mf]:i.GREATER,[gf]:i.NOTEQUAL};function G(R,T){let J=T.magFilter,Tt=T.minFilter;if(T.type===Rn&&T.format!==Mi&&T.format!==Ci&&t.has("OES_texture_float_linear")===!1&&((J!==Ke||Tt!==Ke&&Tt!==al)&&vi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),J=Ke,Tt=Tt!==Ke&&Tt!==En&&T.mipmaps.length>0?al:Ke),i.texParameteri(R,i.TEXTURE_WRAP_S,Lt[T.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,Lt[T.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,Lt[T.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,Zt[J]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,Zt[Tt]),T.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,K[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Ke||T.minFilter!==eh&&T.minFilter!==zs||T.type===Rn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let dt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,dt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function rt(R,T){let J=!1;R.__webglInit===void 0&&(R.__webglInit=!0,T.addEventListener("dispose",k),P(T));let Tt=T.source,dt=u.get(Tt);dt===void 0&&(dt={},u.set(Tt,dt));let bt=W(T);if(bt!==R.__cacheKey){dt[bt]===void 0&&(dt[bt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,J=!0),dt[bt].usedTimes++;let Rt=dt[R.__cacheKey];Rt!==void 0&&(dt[R.__cacheKey].usedTimes--,Rt.usedTimes===0&&U(T)),R.__cacheKey=bt,R.__webglTexture=dt[bt].texture}return J}function xt(R,T,J){return Math.floor(Math.floor(R/J)/T)}function Xt(R,T,J,Tt){let bt=R.updateRanges;if(bt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,J,Tt,T.data);else{bt.sort((kt,F)=>kt.start-F.start);let Rt=0;for(let kt=1;kt<bt.length;kt++){let F=bt[Rt],mt=bt[kt],Pt=F.start+F.count,Gt=xt(mt.start,T.width,4),ee=xt(F.start,T.width,4);mt.start<=Pt+1&&Gt===ee&&xt(mt.start+mt.count-1,T.width,4)===Gt?F.count=Math.max(F.count,mt.start+mt.count-F.start):(++Rt,bt[Rt]=mt)}bt.length=Rt+1;let lt=e.getParameter(i.UNPACK_ROW_LENGTH),pt=e.getParameter(i.UNPACK_SKIP_PIXELS),zt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let kt=0,F=bt.length;kt<F;kt++){let mt=bt[kt],Pt=Math.floor(mt.start/4),Gt=Math.ceil(mt.count/4),ee=Pt%T.width,$t=Math.floor(Pt/T.width),me=Gt,It=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,ee),e.pixelStorei(i.UNPACK_SKIP_ROWS,$t),e.texSubImage2D(i.TEXTURE_2D,0,ee,$t,me,It,J,Tt,T.data)}R.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,lt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,pt),e.pixelStorei(i.UNPACK_SKIP_ROWS,zt)}}function Yt(R,T,J){let Tt=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(Tt=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(Tt=i.TEXTURE_3D);let dt=rt(R,T),bt=T.source;e.bindTexture(Tt,R.__webglTexture,i.TEXTURE0+J);let Rt=n.get(bt);if(bt.version!==Rt.__version||dt===!0){if(e.activeTexture(i.TEXTURE0+J),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let It=Oe.getPrimaries(Oe.workingColorSpace),pe=T.colorSpace===Yi?null:Oe.getPrimaries(T.colorSpace),oe=T.colorSpace===Yi||It===pe?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe)}e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let pt=M(T.image,!1,s.maxTextureSize);pt=Ut(T,pt);let zt=r.convert(T.format,T.colorSpace),kt=r.convert(T.type),F=S(T.internalFormat,zt,kt,T.normalized,T.colorSpace,T.isVideoTexture);G(Tt,T);let mt,Pt=T.mipmaps,Gt=T.isVideoTexture!==!0,ee=Rt.__version===void 0||dt===!0,$t=bt.dataReady,me=y(T,pt);if(T.isDepthTexture)F=d(T.format===Ci,T.type),ee&&(Gt?e.texStorage2D(i.TEXTURE_2D,1,F,pt.width,pt.height):e.texImage2D(i.TEXTURE_2D,0,F,pt.width,pt.height,0,zt,kt,null));else if(T.isDataTexture)if(Pt.length>0){Gt&&ee&&e.texStorage2D(i.TEXTURE_2D,me,F,Pt[0].width,Pt[0].height);for(let It=0,pe=Pt.length;It<pe;It++)mt=Pt[It],Gt?$t&&e.texSubImage2D(i.TEXTURE_2D,It,0,0,mt.width,mt.height,zt,kt,mt.data):e.texImage2D(i.TEXTURE_2D,It,F,mt.width,mt.height,0,zt,kt,mt.data);T.generateMipmaps=!1}else Gt?(ee&&e.texStorage2D(i.TEXTURE_2D,me,F,pt.width,pt.height),$t&&Xt(T,pt,zt,kt)):e.texImage2D(i.TEXTURE_2D,0,F,pt.width,pt.height,0,zt,kt,pt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Gt&&ee&&e.texStorage3D(i.TEXTURE_2D_ARRAY,me,F,Pt[0].width,Pt[0].height,pt.depth);for(let It=0,pe=Pt.length;It<pe;It++)if(mt=Pt[It],T.format!==fi)if(zt!==null)if(Gt){if($t)if(T.layerUpdates.size>0){let oe=yh(mt.width,mt.height,T.format,T.type);for(let re of T.layerUpdates){let Re=mt.data.subarray(re*oe/mt.data.BYTES_PER_ELEMENT,(re+1)*oe/mt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,It,0,0,re,mt.width,mt.height,1,zt,Re)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,It,0,0,0,mt.width,mt.height,pt.depth,zt,mt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,It,F,mt.width,mt.height,pt.depth,0,mt.data,0,0);else Te("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Gt?$t&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,It,0,0,0,mt.width,mt.height,pt.depth,zt,kt,mt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,It,F,mt.width,mt.height,pt.depth,0,zt,kt,mt.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{Gt&&ee&&e.texStorage2D(i.TEXTURE_2D,me,F,Pt[0].width,Pt[0].height);for(let It=0,pe=Pt.length;It<pe;It++)mt=Pt[It],T.format!==fi?zt!==null?Gt?$t&&e.compressedTexSubImage2D(i.TEXTURE_2D,It,0,0,mt.width,mt.height,zt,mt.data):e.compressedTexImage2D(i.TEXTURE_2D,It,F,mt.width,mt.height,0,mt.data):Te("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Gt?$t&&e.texSubImage2D(i.TEXTURE_2D,It,0,0,mt.width,mt.height,zt,kt,mt.data):e.texImage2D(i.TEXTURE_2D,It,F,mt.width,mt.height,0,zt,kt,mt.data)}else if(T.isDataArrayTexture)if(Gt){if(ee&&e.texStorage3D(i.TEXTURE_2D_ARRAY,me,F,pt.width,pt.height,pt.depth),$t)if(T.layerUpdates.size>0){let It=yh(pt.width,pt.height,T.format,T.type);for(let pe of T.layerUpdates){let oe=pt.data.subarray(pe*It/pt.data.BYTES_PER_ELEMENT,(pe+1)*It/pt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,pe,pt.width,pt.height,1,zt,kt,oe)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,pt.width,pt.height,pt.depth,zt,kt,pt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,F,pt.width,pt.height,pt.depth,0,zt,kt,pt.data);else if(T.isData3DTexture)Gt?(ee&&e.texStorage3D(i.TEXTURE_3D,me,F,pt.width,pt.height,pt.depth),$t&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,pt.width,pt.height,pt.depth,zt,kt,pt.data)):e.texImage3D(i.TEXTURE_3D,0,F,pt.width,pt.height,pt.depth,0,zt,kt,pt.data);else if(T.isFramebufferTexture){if(ee)if(Gt)e.texStorage2D(i.TEXTURE_2D,me,F,pt.width,pt.height);else{let It=pt.width,pe=pt.height;for(let oe=0;oe<me;oe++)e.texImage2D(i.TEXTURE_2D,oe,F,It,pe,0,zt,kt,null),It>>=1,pe>>=1}}else if(T.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let It=i.canvas;if(It.getAttribute("content")!=="drawable"&&It.setAttribute("content","drawable"),pt.hasAttribute("drawable")||pt.setAttribute("drawable",""),pt.parentNode!==It){It.appendChild(pt),m.add(T),It.onpaint=Re=>{let Xe=Re.changedElements;for(let pn of m)Xe.includes(pn.image)&&(pn.needsUpdate=!0)},It.requestPaint();return}let pe;try{pe=It.getElementImageDefaultSize(pt)}catch(Re){if(Re.name!=="InvalidStateError")throw Re;It.requestPaint();return}let oe=Math.ceil(pe.width),re=Math.ceil(pe.height);if(oe===0||re===0)return;(ee||R.__width!==oe||R.__height!==re)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,oe,re,0,i.RGBA,i.UNSIGNED_BYTE,null),R.__width=oe,R.__height=re),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,pt,{width:oe,height:re}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Pt.length>0){if(Gt&&ee){let It=Qt(Pt[0]);e.texStorage2D(i.TEXTURE_2D,me,F,It.width,It.height)}for(let It=0,pe=Pt.length;It<pe;It++)mt=Pt[It],Gt?$t&&e.texSubImage2D(i.TEXTURE_2D,It,0,0,zt,kt,mt):e.texImage2D(i.TEXTURE_2D,It,F,zt,kt,mt);T.generateMipmaps=!1}else if(Gt){if(ee){let It=Qt(pt);e.texStorage2D(i.TEXTURE_2D,me,F,It.width,It.height)}$t&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,zt,kt,pt)}else e.texImage2D(i.TEXTURE_2D,0,F,zt,kt,pt);v(T)&&T.mipmapsAutoUpdate===!0&&x(Tt),Rt.__version=bt.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function te(R,T,J){if(T.image.length!==6)return;let Tt=rt(R,T),dt=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+J);let bt=n.get(dt);if(dt.version!==bt.__version||Tt===!0){e.activeTexture(i.TEXTURE0+J);let Rt=Oe.getPrimaries(Oe.workingColorSpace),lt=T.colorSpace===Yi?null:Oe.getPrimaries(T.colorSpace),pt=T.colorSpace===Yi||Rt===lt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,pt);let zt=T.isCompressedTexture||T.image[0].isCompressedTexture,kt=T.image[0]&&T.image[0].isDataTexture,F=[];for(let re=0;re<6;re++)!zt&&!kt?F[re]=M(T.image[re],!0,s.maxCubemapSize):F[re]=kt?T.image[re].image:T.image[re],F[re]=Ut(T,F[re]);let mt=F[0],Pt=r.convert(T.format,T.colorSpace),Gt=r.convert(T.type),ee=S(T.internalFormat,Pt,Gt,T.normalized,T.colorSpace),$t=T.isVideoTexture!==!0,me=bt.__version===void 0||Tt===!0,It=dt.dataReady,pe=y(T,mt);G(i.TEXTURE_CUBE_MAP,T);let oe;if(T.isDepthTexture){if(ee=d(T.format===Ci,T.type),me)if($t)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,ee,mt.width,mt.height);else for(let re=0;re<6;re++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,ee,mt.width,mt.height,0,Pt,Gt,null)}else if(zt){$t&&me&&e.texStorage2D(i.TEXTURE_CUBE_MAP,pe,ee,mt.width,mt.height);for(let re=0;re<6;re++){oe=F[re].mipmaps;for(let Re=0;Re<oe.length;Re++){let Xe=oe[Re];T.format!==fi?Pt!==null?$t?It&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Re,0,0,Xe.width,Xe.height,Pt,Xe.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Re,ee,Xe.width,Xe.height,0,Xe.data):Te("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$t?It&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Re,0,0,Xe.width,Xe.height,Pt,Gt,Xe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Re,ee,Xe.width,Xe.height,0,Pt,Gt,Xe.data)}}}else{if(oe=T.mipmaps,$t&&me){oe.length>0&&pe++;let re=Qt(F[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,pe,ee,re.width,re.height)}for(let re=0;re<6;re++)if(kt){$t?It&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,F[re].width,F[re].height,Pt,Gt,F[re].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,ee,F[re].width,F[re].height,0,Pt,Gt,F[re].data);for(let Re=0;Re<oe.length;Re++){let pn=oe[Re].image[re].image;$t?It&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Re+1,0,0,pn.width,pn.height,Pt,Gt,pn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Re+1,ee,pn.width,pn.height,0,Pt,Gt,pn.data)}}else{$t?It&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,Pt,Gt,F[re]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,ee,Pt,Gt,F[re]);for(let Re=0;Re<oe.length;Re++){let Xe=oe[Re];$t?It&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Re+1,0,0,Pt,Gt,Xe.image[re]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Re+1,ee,Pt,Gt,Xe.image[re])}}}v(T)&&T.mipmapsAutoUpdate===!0&&x(i.TEXTURE_CUBE_MAP),bt.__version=dt.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function he(R,T,J,Tt,dt,bt){let Rt=r.convert(J.format,J.colorSpace),lt=r.convert(J.type),pt=S(J.internalFormat,Rt,lt,J.normalized,J.colorSpace),zt=n.get(T),kt=n.get(J);if(kt.__renderTarget=T,!zt.__hasExternalTextures){let F=Math.max(1,T.width>>bt),mt=Math.max(1,T.height>>bt);dt===i.TEXTURE_3D||dt===i.TEXTURE_2D_ARRAY?e.texImage3D(dt,bt,pt,F,mt,T.depth,0,Rt,lt,null):e.texImage2D(dt,bt,pt,F,mt,0,Rt,lt,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),_t(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Tt,dt,kt.__webglTexture,0,Wt(T)):(dt===i.TEXTURE_2D||dt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&dt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Tt,dt,kt.__webglTexture,bt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Se(R,T,J){if(i.bindRenderbuffer(i.RENDERBUFFER,R),T.depthBuffer){let Tt=T.depthTexture,dt=Tt&&Tt.isDepthTexture?Tt.type:null,bt=d(T.stencilBuffer,dt),Rt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;_t(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Wt(T),bt,T.width,T.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,Wt(T),bt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,bt,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Rt,i.RENDERBUFFER,R)}else{let Tt=T.textures;for(let dt=0;dt<Tt.length;dt++){let bt=Tt[dt],Rt=r.convert(bt.format,bt.colorSpace),lt=r.convert(bt.type),pt=S(bt.internalFormat,Rt,lt,bt.normalized,bt.colorSpace);_t(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Wt(T),pt,T.width,T.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,Wt(T),pt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,pt,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function be(R,T,J){let Tt=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let dt=n.get(T.depthTexture);dt.__renderTarget=T;let bt=Tt?T.depthTexture.image[0]:T.depthTexture.image;(!dt.__webglTexture||bt.width!==T.width||bt.height!==T.height)&&(bt.width=T.width,bt.height=T.height,T.depthTexture.needsUpdate=!0),Tt?Mt(T.depthTexture,0):at(T.depthTexture,0);let Rt=dt.__webglTexture,lt=Wt(T),pt=Tt?i.TEXTURE_CUBE_MAP_POSITIVE_X+J:i.TEXTURE_2D,zt=T.depthTexture.format===Ci?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===Mi)_t(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,zt,pt,Rt,0,lt):i.framebufferTexture2D(i.FRAMEBUFFER,zt,pt,Rt,0);else if(T.depthTexture.format===Ci)_t(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,zt,pt,Rt,0,lt):i.framebufferTexture2D(i.FRAMEBUFFER,zt,pt,Rt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ye(R){let T=n.get(R),J=R.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==R.depthTexture){let Tt=R.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),Tt){let dt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,Tt.removeEventListener("dispose",dt)};Tt.addEventListener("dispose",dt),T.__depthDisposeCallback=dt}T.__boundDepthTexture=Tt}if(R.depthTexture&&!T.__autoAllocateDepthBuffer)if(J)for(let Tt=0;Tt<6;Tt++)be(T.__webglFramebuffer[Tt],R,Tt);else R.texture.mipmaps.length>0?be(T.__webglFramebuffer[0],R,0):be(T.__webglFramebuffer,R,0);else if(J){T.__webglDepthbuffer=[];for(let Tt=0;Tt<6;Tt++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[Tt]),T.__webglDepthbuffer[Tt]===void 0)T.__webglDepthbuffer[Tt]=i.createRenderbuffer(),Se(T.__webglDepthbuffer[Tt],R,!1);else{let dt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,bt=T.__webglDepthbuffer[Tt];i.bindRenderbuffer(i.RENDERBUFFER,bt),i.framebufferRenderbuffer(i.FRAMEBUFFER,dt,i.RENDERBUFFER,bt)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),Se(T.__webglDepthbuffer,R,!1);else{let dt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,bt=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,bt),i.framebufferRenderbuffer(i.FRAMEBUFFER,dt,i.RENDERBUFFER,bt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function wt(R,T,J){let Tt=n.get(R);T!==void 0&&he(Tt.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),J!==void 0&&ye(R)}function Ft(R){let T=R.texture,J=n.get(R),Tt=n.get(T);R.addEventListener("dispose",X),P(R);let dt=R.textures,bt=R.isWebGLCubeRenderTarget===!0,Rt=dt.length>1;if(Rt||(Tt.__webglTexture===void 0&&(Tt.__webglTexture=i.createTexture()),Tt.__version=T.version,a.memory.textures++),bt){J.__webglFramebuffer=[];for(let lt=0;lt<6;lt++)if(T.mipmaps.length>0){J.__webglFramebuffer[lt]=[];for(let pt=0;pt<T.mipmaps.length;pt++)J.__webglFramebuffer[lt][pt]=i.createFramebuffer()}else J.__webglFramebuffer[lt]=i.createFramebuffer()}else{if(T.mipmaps.length>0){J.__webglFramebuffer=[];for(let lt=0;lt<T.mipmaps.length;lt++)J.__webglFramebuffer[lt]=i.createFramebuffer()}else J.__webglFramebuffer=i.createFramebuffer();if(Rt)for(let lt=0,pt=dt.length;lt<pt;lt++){let zt=n.get(dt[lt]);zt.__webglTexture===void 0&&(zt.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&_t(R)===!1){J.__webglMultisampledFramebuffer=i.createFramebuffer(),J.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let lt=0;lt<dt.length;lt++){let pt=dt[lt];J.__webglColorRenderbuffer[lt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,J.__webglColorRenderbuffer[lt]);let zt=r.convert(pt.format,pt.colorSpace),kt=r.convert(pt.type),F=S(pt.internalFormat,zt,kt,pt.normalized,pt.colorSpace,R.isXRRenderTarget===!0),mt=Wt(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,mt,F,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.RENDERBUFFER,J.__webglColorRenderbuffer[lt])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(J.__webglDepthRenderbuffer=i.createRenderbuffer(),Se(J.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(bt){e.bindTexture(i.TEXTURE_CUBE_MAP,Tt.__webglTexture),G(i.TEXTURE_CUBE_MAP,T);for(let lt=0;lt<6;lt++)if(T.mipmaps.length>0)for(let pt=0;pt<T.mipmaps.length;pt++)he(J.__webglFramebuffer[lt][pt],R,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,pt);else he(J.__webglFramebuffer[lt],R,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0);v(T)?x(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(Rt){for(let lt=0,pt=dt.length;lt<pt;lt++){let zt=dt[lt],kt=n.get(zt),F=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(F=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(F,kt.__webglTexture),G(F,zt),he(J.__webglFramebuffer,R,zt,i.COLOR_ATTACHMENT0+lt,F,0),v(zt)&&x(F)}e.unbindTexture()}else{let lt=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(lt=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(lt,Tt.__webglTexture),G(lt,T),T.mipmaps.length>0)for(let pt=0;pt<T.mipmaps.length;pt++)he(J.__webglFramebuffer[pt],R,T,i.COLOR_ATTACHMENT0,lt,pt);else he(J.__webglFramebuffer,R,T,i.COLOR_ATTACHMENT0,lt,0);v(T)?x(lt):T.mipmaps.length>0&&i.texParameteri(lt,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&ye(R)}function D(R){let T=R.textures;for(let J=0,Tt=T.length;J<Tt;J++){let dt=T[J];if(v(dt)&&dt.mipmapsAutoUpdate===!0){let bt=E(R),Rt=n.get(dt).__webglTexture;e.bindTexture(bt,Rt),x(bt),e.unbindTexture()}}}let At=[];function Dt(R){if(R.samples>0){if(_t(R)===!1){let T=R.textures,J=R.width,Tt=R.height,dt=i.COLOR_BUFFER_BIT,bt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Rt=n.get(R),lt=T.length>1;if(lt)for(let zt=0;zt<T.length;zt++)e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+zt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+zt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let zt=0;zt<T.length;zt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(dt|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(dt|=i.STENCIL_BUFFER_BIT)),lt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Rt.__webglColorRenderbuffer[zt]);let kt=n.get(T[zt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,kt,0)}i.blitFramebuffer(0,0,J,Tt,0,0,J,Tt,dt,i.NEAREST),l===!0&&(At.length=0,At.push(i.COLOR_ATTACHMENT0+zt),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&At.push(bt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,At))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),lt)for(let zt=0;zt<T.length;zt++){e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+zt,i.RENDERBUFFER,Rt.__webglColorRenderbuffer[zt]);let kt=n.get(T[zt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+zt,i.TEXTURE_2D,kt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let T=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function Wt(R){return Math.min(s.maxSamples,R.samples)}function _t(R){let T=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function St(R){let T=a.render.frame;c.get(R)!==T&&(c.set(R,T),R.update())}function Ut(R,T){let J=R.colorSpace,Tt=R.format,dt=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||J!==ea&&J!==Yi&&(Oe.getTransfer(J)===Ge?(Tt!==fi||dt!==Nn)&&Te("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):we("WebGLTextures: Unsupported texture color space:",J)),T}function Qt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(h.width=R.naturalWidth||R.width,h.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(h.width=R.displayWidth,h.height=R.displayHeight):(h.width=R.width,h.height=R.height),h}this.allocateTextureUnit=vt,this.resetTextureUnits=V,this.getTextureUnits=Z,this.setTextureUnits=st,this.setTexture2D=at,this.setTexture2DArray=ft,this.setTexture3D=Ct,this.setTextureCube=Mt,this.rebindTextures=wt,this.setupRenderTarget=Ft,this.updateRenderTargetMipmap=D,this.updateMultisampleRenderTarget=Dt,this.setupDepthRenderbuffer=ye,this.setupFrameBufferTexture=he,this.useMultisampledRTT=_t,this.dispose=q}function ax(i,t){function e(n,s=Yi){let r,a=Oe.getTransfer(s);if(n===Nn)return i.UNSIGNED_BYTE;if(n===ll)return i.UNSIGNED_SHORT_4_4_4_4;if(n===cl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===sh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===rh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===nh)return i.BYTE;if(n===ih)return i.SHORT;if(n===Ir)return i.UNSIGNED_SHORT;if(n===ol)return i.INT;if(n===hi)return i.UNSIGNED_INT;if(n===Rn)return i.FLOAT;if(n===ui)return i.HALF_FLOAT;if(n===ah)return i.ALPHA;if(n===oh)return i.RGB;if(n===fi)return i.RGBA;if(n===Mi)return i.DEPTH_COMPONENT;if(n===Ci)return i.DEPTH_STENCIL;if(n===hl)return i.RED;if(n===ul)return i.RED_INTEGER;if(n===Ss)return i.RG;if(n===fl)return i.RG_INTEGER;if(n===dl)return i.RGBA_INTEGER;if(n===La||n===Da||n===Na||n===Ua)if(a===Ge)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===La)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===La)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Da)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Na)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ua)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===pl||n===ml||n===gl||n===_l)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===pl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ml)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===gl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===_l)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===xl||n===yl||n===vl||n===Ml||n===Sl||n===Fa||n===bl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===xl||n===yl)return a===Ge?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===vl)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ml)return r.COMPRESSED_R11_EAC;if(n===Sl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Fa)return r.COMPRESSED_RG11_EAC;if(n===bl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===wl||n===Tl||n===El||n===Al||n===Rl||n===Cl||n===Il||n===Pl||n===Ll||n===Dl||n===Nl||n===Ul||n===Fl||n===Ol)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===wl)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Tl)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===El)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Al)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Rl)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Cl)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Il)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Pl)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ll)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Dl)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Nl)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ul)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Fl)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ol)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Bl||n===zl||n===kl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Bl)return a===Ge?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===zl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===kl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Gl||n===Vl||n===Oa||n===Hl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Gl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Vl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Oa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Hl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ks?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var ox=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,lx=`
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

}`,Nh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ha(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ai({vertexShader:ox,fragmentShader:lx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ve(new Zn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Uh=class extends li{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,h=null,c=null,m=null,f=null,u=null,_=null,b=typeof XRWebGLBinding<"u",g=new Nh,p={},M=e.getContextAttributes(),v=null,x=null,E=[],S=[],d=new Kt,y=null,P=null,C=new Tn;C.viewport=new We;let k=new Tn;k.viewport=new We;let X=[C,k],I=new il,H=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let at=E[W];return at===void 0&&(at=new xr,E[W]=at),at.getTargetRaySpace()},this.getControllerGrip=function(W){let at=E[W];return at===void 0&&(at=new xr,E[W]=at),at.getGripSpace()},this.getHand=function(W){let at=E[W];return at===void 0&&(at=new xr,E[W]=at),at.getHandSpace()};function z(W){let at=S.indexOf(W.inputSource);if(at===-1)return;let ft=E[at];ft!==void 0&&(ft.update(W.inputSource,W.frame,h||a),ft.dispatchEvent({type:W.type,data:W.inputSource}))}function U(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",$);for(let W=0;W<E.length;W++){let at=S[W];at!==null&&(S[W]=null,E[W].disconnect(at))}H=null,q=null,g.reset();for(let W in p)delete p[W];if(t.setRenderTarget(v),u=null,f=null,m=null,s=null,x=null,vt.stop(),n.isPresenting=!1,t.setPixelRatio(y),t.setSize(d.width,d.height,!1),P!==null){let W=P.camera;W.fov=P.fov,W.zoom=P.zoom,W.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,n.isPresenting===!0&&Te("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){o=W,n.isPresenting===!0&&Te("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(W){h=W},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return m===null&&b&&(m=new XRWebGLBinding(s,e)),m},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(v=t.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",U),s.addEventListener("inputsourceschange",$),M.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(d),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let ft=null,Ct=null,Mt=null;M.depth&&(Mt=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ft=M.stencil?Ci:Mi,Ct=M.stencil?ks:hi);let Lt={colorFormat:e.RGBA8,depthFormat:Mt,scaleFactor:r};m=this.getBinding(),f=m.createProjectionLayer(Lt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),x=new Yn(f.textureWidth,f.textureHeight,{format:fi,type:Nn,depthTexture:new Wi(f.textureWidth,f.textureHeight,Ct,void 0,void 0,void 0,void 0,void 0,void 0,ft),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let ft={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,ft),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),x=new Yn(u.framebufferWidth,u.framebufferHeight,{format:fi,type:Nn,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),h=null,a=await s.requestReferenceSpace(o),vt.setContext(s),vt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function $(W){for(let at=0;at<W.removed.length;at++){let ft=W.removed[at],Ct=S.indexOf(ft);Ct>=0&&(S[Ct]=null,E[Ct].disconnect(ft))}for(let at=0;at<W.added.length;at++){let ft=W.added[at],Ct=S.indexOf(ft);if(Ct===-1){for(let Lt=0;Lt<E.length;Lt++)if(Lt>=S.length){S.push(ft),Ct=Lt;break}else if(S[Lt]===null){S[Lt]=ft,Ct=Lt;break}if(Ct===-1)break}let Mt=E[Ct];Mt&&Mt.connect(ft)}}function O(W,at){at===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(at.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let at=W.near,ft=W.far;g.texture!==null&&(g.depthNear>0&&(at=g.depthNear),g.depthFar>0&&(ft=g.depthFar)),I.near=k.near=C.near=at,I.far=k.far=C.far=ft,(H!==I.near||q!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),H=I.near,q=I.far),I.layers.mask=W.layers.mask|6,C.layers.mask=I.layers.mask&-5,k.layers.mask=I.layers.mask&-3;let Ct=W.parent,Mt=I.cameras;O(I,Ct);for(let Lt=0;Lt<Mt.length;Lt++)O(Mt[Lt],Ct);I.projectionMatrix.copy(C.projectionMatrix),I.projectionMatrixInverse.copy(C.projectionMatrixInverse),P===null&&W.isPerspectiveCamera&&(P={camera:W,fov:W.fov,zoom:W.zoom}),V(W,I,Ct)};function V(W,at,ft){ft===null?W.matrix.copy(at.matrixWorld):(W.matrix.copy(ft.matrixWorld),W.matrix.invert(),W.matrix.multiply(at.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(at.projectionMatrix),W.projectionMatrixInverse.copy(at.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=mr*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(f===null&&u===null))return l},this.setFoveation=function(W){l=W,f!==null&&(f.fixedFoveation=W),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=W)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(I)},this.getCameraTexture=function(W){return p[W]};let Z=null;function st(W,at){if(c=at.getViewerPose(h||a),_=at,c!==null){let ft=c.views;u!==null&&(t.setRenderTargetFramebuffer(x,u.framebuffer),t.setRenderTarget(x));let Ct=!1;ft.length!==I.cameras.length&&(I.cameras.length=0,Ct=!0);for(let K=0;K<ft.length;K++){let G=ft[K],rt=null;if(u!==null)rt=u.getViewport(G);else{let Xt=m.getViewSubImage(f,G);rt=Xt.viewport,K===0&&(t.setRenderTargetTextures(x,Xt.colorTexture,Xt.depthStencilTexture),t.setRenderTarget(x))}let xt=X[K];xt===void 0&&(xt=new Tn,xt.layers.enable(K),xt.viewport=new We,X[K]=xt),xt.matrix.fromArray(G.transform.matrix),xt.matrix.decompose(xt.position,xt.quaternion,xt.scale),xt.projectionMatrix.fromArray(G.projectionMatrix),xt.projectionMatrixInverse.copy(xt.projectionMatrix).invert(),xt.viewport.set(rt.x,rt.y,rt.width,rt.height),K===0&&(I.matrix.copy(xt.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Ct===!0&&I.cameras.push(xt)}let Mt=s.enabledFeatures;if(Mt&&Mt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){m=n.getBinding();let K=m.getDepthInformation(ft[0]);K&&K.isValid&&K.texture&&g.init(K,s.renderState)}if(Mt&&Mt.includes("camera-access")&&b){t.state.unbindTexture(),m=n.getBinding();for(let K=0;K<ft.length;K++){let G=ft[K].camera;if(G){let rt=p[G];rt||(rt=new ha,p[G]=rt);let xt=m.getCameraImage(G);rt.sourceTexture=xt}}}}for(let ft=0;ft<E.length;ft++){let Ct=S[ft],Mt=E[ft];Ct!==null&&Mt!==void 0&&Mt.update(Ct,at,h||a)}Z&&Z(W,at),at.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:at}),_=null}let vt=new Qf;vt.setAnimationLoop(st),this.setAnimationLoop=function(W){Z=W},this.dispose=function(){}}},cx=new Ve,cd=new Ie;cd.set(-1,0,0,0,1,0,0,0,1);function hx(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,gh(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,M,v,x){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(g,p):p.isMeshLambertMaterial?(r(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(g,p),m(g,p)):p.isMeshPhongMaterial?(r(g,p),c(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&u(g,p,x)):p.isMeshMatcapMaterial?(r(g,p),_(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),b(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,M,v):p.isSpriteMaterial?h(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===hn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===hn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let M=t.get(p),v=M.envMap,x=M.envMapRotation;v&&(g.envMap.value=v,g.envMapRotation.value.setFromMatrix4(cx.makeRotationFromEuler(x)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(cd),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,M,v){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*M,g.scale.value=v*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function m(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function u(g,p,M){g.ior.value=p.ior,p.diffuseRoughness>0&&(g.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===hn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function _(g,p){p.matcap&&(g.matcap.value=p.matcap)}function b(g,p){let M=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ux(i,t,e,n){let s={},r={};function a(M,v){let x=v.program;n.uniformBlockBinding(M,x,s[M.id])}function o(M,v){let x=s[M.id];x===void 0&&(_(M),x=l(M),s[M.id]=x,M.addEventListener("dispose",g));let E=v.program;n.updateUBOMapping(M,E);let S=t.render.frame;r[M.id]!==S&&(h(M),r[M.id]=S)}function l(M){let v=i.createBuffer(),x=M.__size,E=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,x,E),i.bindBuffer(i.UNIFORM_BUFFER,null),v}function h(M){let v=s[M.id],x=M.uniforms,E=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let S=0,d=x.length;S<d;S++){let y=x[S];if(Array.isArray(y))for(let P=0,C=y.length;P<C;P++)c(y[P],S,P,E);else c(y,S,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function c(M,v,x,E){if(f(M,v,x,E)===!0){let S=M.__offset,d=M.value;if(Array.isArray(d)){let y=0;for(let P=0;P<d.length;P++){let C=d[P],k=b(C,!0);m(C,M.__data,y),y+=k.storage/Float32Array.BYTES_PER_ELEMENT}}else m(d,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,M.__data)}}function m(M,v,x){typeof M=="number"||typeof M=="boolean"?v[x]=M:M.isMatrix3?(v[x]=M.elements[0],v[x+1]=M.elements[1],v[x+2]=M.elements[2],v[x+3]=0,v[x+4]=M.elements[3],v[x+5]=M.elements[4],v[x+6]=M.elements[5],v[x+7]=0,v[x+8]=M.elements[6],v[x+9]=M.elements[7],v[x+10]=M.elements[8],v[x+11]=0):ArrayBuffer.isView(M)?v.set(M.subarray(0,v.length-x),x):M.toArray(v,x)}function f(M,v,x,E){let S=M.value,d=v+"_"+x;if(Array.isArray(S)){E[d]===void 0&&(E[d]=[]);let y=E[d],P=!1;for(let C=0;C<S.length;C++)u(S[C],y,C)===!0&&(P=!0);return P}return u(S,E,d)}function u(M,v,x){if(v[x]===void 0)return typeof M=="number"||typeof M=="boolean"?v[x]=M:ArrayBuffer.isView(M)?v[x]=M.slice():v[x]=M.clone(),!0;{let E=v[x];if(typeof M=="number"||typeof M=="boolean"){if(E!==M)return v[x]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(E.equals(M)===!1)return E.copy(M),!0}}return!1}function _(M){let v=M.uniforms,x=0,E=16;for(let d=0,y=v.length;d<y;d++){let P=Array.isArray(v[d])?v[d]:[v[d]];for(let C=0,k=P.length;C<k;C++){let X=P[C],I=Array.isArray(X.value)?X.value:[X.value],H=Array.isArray(v[d])||Array.isArray(X.value),q=x;for(let U=0,$=I.length;U<$;U++){let O=I[U],V=b(O,H),Z=x%E,st=Z%V.boundary,vt=Z+st;x+=st,vt!==0&&E-vt<V.storage&&(x+=E-vt),U===0&&(q=x),x+=V.storage}let z=X.type==="int"?Int32Array:X.type==="uint"?Uint32Array:Float32Array;X.__data=new z((x-q)/Float32Array.BYTES_PER_ELEMENT),X.__offset=q}}let S=x%E;return S>0&&(x+=E-S),M.__size=x,M.__cache={},this}function b(M,v){let x={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(x.boundary=4,x.storage=4):M.isVector2?(x.boundary=8,x.storage=8):M.isVector3||M.isColor?(x.boundary=16,x.storage=12):M.isVector4?(x.boundary=16,x.storage=16):M.isMatrix3?(x.boundary=16,x.storage=48):M.isMatrix4?(x.boundary=16,x.storage=64):M.isTexture?Te("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(x.boundary=16,x.storage=M.byteLength):Te("WebGLRenderer: Unsupported uniform value type.",M),v===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function g(M){let v=M.target;v.removeEventListener("dispose",g),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:o,dispose:p}}var fx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ii=null;function dx(){return Ii===null&&(Ii=new oa(fx,16,16,Ss,ui),Ii.name="DFG_LUT",Ii.minFilter=En,Ii.magFilter=En,Ii.wrapS=yi,Ii.wrapT=yi,Ii.generateMipmaps=!1,Ii.needsUpdate=!0),Ii}var Zl=class{constructor(t={}){let{canvas:e=xf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:f=!1,outputBufferType:u=Nn}=t;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=a;let b=u,g=new Set([dl,fl,ul]),p=new Set([Nn,hi,Ir,ks,ll,cl]),M=new Uint32Array(4),v=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,S=null,d=[],y=[],P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ri,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,k=!1,X=null,I=null,H=null,q=null;this._outputColorSpace=ln;let z=0,U=0,$=null,O=-1,V=null,Z=new We,st=new We,vt=null,W=new de(0),at=0,ft=e.width,Ct=e.height,Mt=1,Lt=null,Zt=null,K=new We(0,0,ft,Ct),G=new We(0,0,ft,Ct),rt=!1,xt=new ds,Xt=new Oo,Yt=!1,te=!1,he=new Ve,Se=new Y,be=new We,ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},wt=!1;function Ft(){return $===null?Mt:1}let D=n;function At(w,B){return e.getContext(w,B)}let Dt,Wt,_t,St,Ut,Qt,R,T,J,Tt,dt,bt,Rt,lt,pt,zt,kt,F,mt,Pt,Gt,ee,$t;try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:c,failIfMajorPerformanceCaveat:m};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",pe,!1),e.addEventListener("webglcontextrestored",oe,!1),e.addEventListener("webglcontextcreationerror",re,!1),D===null){let B="webgl2";if(D=At(B,w),D===null)throw At(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}me()}catch(w){throw e.removeEventListener("webglcontextlost",pe,!1),e.removeEventListener("webglcontextrestored",oe,!1),e.removeEventListener("webglcontextcreationerror",re,!1),we("WebGLRenderer: "+w.message),w}function me(){Dt=new w_(D),Dt.init(),Gt=new ax(D,Dt),Wt=new d_(D,Dt,t,Gt),_t=new sx(D,Dt),Wt.reversedDepthBuffer&&f&&_t.buffers.depth.setReversed(!0),I=D.createFramebuffer(),H=D.createFramebuffer(),q=D.createFramebuffer(),St=new A_(D),Ut=new W1,Qt=new rx(D,Dt,_t,Ut,Wt,Gt,St),R=new b_(C),T=new Em(D),ee=new u_(D,T),J=new T_(D,T,St,ee),Tt=new C_(D,J,T,ee,St),F=new R_(D,Wt,Qt),pt=new p_(Ut),dt=new H1(C,R,Dt,Wt,ee,pt),bt=new hx(C,Ut),Rt=new q1,lt=new j1(Dt),kt=new h_(C,R,_t,Tt,_,l),zt=new ix(C,Tt,Wt),$t=new ux(D,St,Wt,_t),mt=new f_(D,Dt,St),Pt=new E_(D,Dt,St),St.programs=dt.programs,C.capabilities=Wt,C.extensions=Dt,C.properties=Ut,C.renderLists=Rt,C.shadowMap=zt,C.state=_t,C.info=St}b!==Nn&&(P=new P_(b,e.width,e.height,o,s,r));let It=new Uh(C,D);this.xr=It,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let w=Dt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Dt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return Mt},this.setPixelRatio=function(w){w===void 0||w===Mt||(Mt=w,this.setSize(ft,Ct,!1))},this.getSize=function(w){return w.set(ft,Ct)},this.setSize=function(w,B,ot=!0){if(It.isPresenting){Te("WebGLRenderer: Can't change size while VR device is presenting.");return}ft=w,Ct=B,e.width=Math.floor(w*Mt),e.height=Math.floor(B*Mt),ot===!0&&(e.style.width=w+"px",e.style.height=B+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,w,B)},this.getDrawingBufferSize=function(w){return w.set(ft*Mt,Ct*Mt).floor()},this.setDrawingBufferSize=function(w,B,ot){ft=w,Ct=B,Mt=ot,e.width=Math.floor(w*ot),e.height=Math.floor(B*ot),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,w,B)},this.setEffects=function(w){if(b===Nn){we("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let B=0;B<w.length;B++)if(w[B].isOutputPass===!0){Te("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(Z)},this.getViewport=function(w){return w.copy(K)},this.setViewport=function(w,B,ot,it){w.isVector4?K.set(w.x,w.y,w.z,w.w):K.set(w,B,ot,it),_t.viewport(Z.copy(K).multiplyScalar(Ft()).round())},this.getScissor=function(w){return w.copy(G)},this.setScissor=function(w,B,ot,it){w.isVector4?G.set(w.x,w.y,w.z,w.w):G.set(w,B,ot,it),_t.scissor(st.copy(G).multiplyScalar(Ft()).round())},this.getScissorTest=function(){return rt},this.setScissorTest=function(w){_t.setScissorTest(rt=w)},this.setOpaqueSort=function(w){Lt=w},this.setTransparentSort=function(w){Zt=w},this.getClearColor=function(w){return w.copy(kt.getClearColor())},this.setClearColor=function(){kt.setClearColor(...arguments)},this.getClearAlpha=function(){return kt.getClearAlpha()},this.setClearAlpha=function(){kt.setClearAlpha(...arguments)},this.clear=function(w=!0,B=!0,ot=!0){let it=0;if(w){let nt=!1;if($!==null){let Bt=$.texture.format;nt=g.has(Bt)}if(nt){let Bt=$.texture.type,ne=p.has(Bt),tt=kt.getClearColor(),gt=kt.getClearAlpha(),Et=tt.r,Vt=tt.g,ie=tt.b;ne?(M[0]=Et,M[1]=Vt,M[2]=ie,M[3]=gt,D.clearBufferuiv(D.COLOR,0,M)):(v[0]=Et,v[1]=Vt,v[2]=ie,v[3]=gt,D.clearBufferiv(D.COLOR,0,v))}else it|=D.COLOR_BUFFER_BIT}B&&(it|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ot&&(it|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),it!==0&&D.clear(it)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),X=w},this.dispose=function(){e.removeEventListener("webglcontextlost",pe,!1),e.removeEventListener("webglcontextrestored",oe,!1),e.removeEventListener("webglcontextcreationerror",re,!1),P!==null&&P.dispose(),kt.dispose(),Rt.dispose(),lt.dispose(),Qt.dispose(),Ut.dispose(),R.dispose(),Tt.dispose(),J.dispose(),ee.dispose(),$t.dispose(),dt.dispose(),It.dispose(),It.removeEventListener("sessionstart",Ts),It.removeEventListener("sessionend",In),Pn.stop()};function pe(w){w.preventDefault(),fh("WebGLRenderer: Context Lost."),k=!0}function oe(){fh("WebGLRenderer: Context Restored."),k=!1;let w=St.autoReset,B=zt.enabled,ot=zt.autoUpdate,it=zt.needsUpdate,nt=zt.type;me(),St.autoReset=w,zt.enabled=B,zt.autoUpdate=ot,zt.needsUpdate=it,zt.type=nt}function re(w){we("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Re(w){let B=w.target;B.removeEventListener("dispose",Re),Xe(B)}function Xe(w){pn(w),Ut.remove(w)}function pn(w){let B=Ut.get(w).programs;B!==void 0&&(B.forEach(function(ot){dt.releaseProgram(ot)}),(w.isShaderMaterial||w.isNodeMaterial)&&dt.releaseShaderCache(w))}this.renderBufferDirect=function(w,B,ot,it,nt,Bt){B===null&&(B=ye);let ne=nt.isMesh&&nt.matrixWorld.determinantAffine()<0,tt=Nt(w,B,ot,it,nt);_t.setMaterial(it,ne);let gt=ot.index,Et=1;if(it.wireframe===!0){if(gt=J.getWireframeAttribute(ot),gt===void 0)return;Et=2}let Vt=ot.drawRange,ie=ot.attributes.position,Ht=Vt.start*Et,A=(Vt.start+Vt.count)*Et;Bt!==null&&(Ht=Math.max(Ht,Bt.start*Et),A=Math.min(A,(Bt.start+Bt.count)*Et)),gt!==null?(Ht=Math.max(Ht,0),A=Math.min(A,gt.count)):ie!=null&&(Ht=Math.max(Ht,0),A=Math.min(A,ie.count));let N=A-Ht;if(N<0||N===1/0)return;ee.setup(nt,it,tt,ot,gt);let et,ut=mt;if(gt!==null&&(et=T.get(gt),ut=Pt,ut.setIndex(et)),nt.isMesh)it.wireframe===!0?(_t.setLineWidth(it.wireframeLinewidth*Ft()),ut.setMode(D.LINES)):ut.setMode(D.TRIANGLES);else if(nt.isLine){let ht=it.linewidth;ht===void 0&&(ht=1),_t.setLineWidth(ht*Ft()),nt.isLineSegments?ut.setMode(D.LINES):nt.isLineLoop?ut.setMode(D.LINE_LOOP):ut.setMode(D.LINE_STRIP)}else nt.isPoints?ut.setMode(D.POINTS):nt.isSprite&&ut.setMode(D.TRIANGLES);if(nt.isBatchedMesh)if(Dt.get("WEBGL_multi_draw"))ut.renderMultiDraw(nt._multiDrawStarts,nt._multiDrawCounts,nt._multiDrawCount);else{let ht=nt._multiDrawStarts,Q=nt._multiDrawCounts,qt=nt._multiDrawCount,Jt=gt?T.get(gt).bytesPerElement:1,fe=Ut.get(it).currentProgram.getUniforms();for(let le=0;le<qt;le++)fe.setValue(D,"_gl_DrawID",le),ut.render(ht[le]/Jt,Q[le])}else if(nt.isInstancedMesh)ut.renderInstances(Ht,N,nt.count);else if(ot.isInstancedBufferGeometry){let ht=ot._maxInstanceCount!==void 0?ot._maxInstanceCount:1/0,Q=Math.min(ot.instanceCount,ht);ut.renderInstances(Ht,N,Q)}else ut.render(Ht,N)};function Zs(w,B,ot,it){X!==null&&w.isNodeMaterial&&X.setObject(it,w),Yt===!0&&pt.setState(w,ot,!1),w.transparent===!0&&w.side===je&&w.forceSinglePass===!1?(w.side=hn,w.needsUpdate=!0,gi(w,B,it),w.side=vs,w.needsUpdate=!0,gi(w,B,it),w.side=je):gi(w,B,it)}this.compile=function(w,B,ot=null){ot===null&&(ot=w),X!==null&&X.renderStart(w,B,ot),S=lt.get(ot),S.init(B),y.push(S),ot.traverseVisible(function(nt){nt.isLight&&nt.layers.test(B.layers)&&(S.pushLight(nt),nt.castShadow&&S.pushShadow(nt))}),w!==ot&&w.traverseVisible(function(nt){nt.isLight&&nt.layers.test(B.layers)&&(S.pushLight(nt),nt.castShadow&&S.pushShadow(nt))}),S.setupLights(),X!==null&&X.updateLights(S.state.lightsArray),te=this.localClippingEnabled,Yt=pt.init(this.clippingPlanes,te),Yt===!0&&pt.setGlobalState(this.clippingPlanes,B),X!==null&&zt.render(S.state.shadowsArray,ot,B);let it=new Set;return w.traverse(function(nt){if(!(nt.isMesh||nt.isPoints||nt.isLine||nt.isSprite))return;let Bt=nt.material;if(Bt)if(Array.isArray(Bt))for(let ne=0;ne<Bt.length;ne++){let tt=Bt[ne];Zs(tt,ot,B,nt),it.add(tt)}else Zs(Bt,ot,B,nt),it.add(Bt)}),S=y.pop(),X!==null&&X.renderEnd(),it},this.compileAsync=function(w,B,ot=null){let it=this.compile(w,B,ot);return new Promise(nt=>{function Bt(){if(it.forEach(function(ne){let gt=Ut.get(ne).currentProgram;(gt===void 0||gt.isReady())&&it.delete(ne)}),it.size===0){nt(w);return}setTimeout(Bt,10)}Dt.get("KHR_parallel_shader_compile")!==null?Bt():setTimeout(Bt,10)})};let is=null;function Js(w){is&&is(w)}function Ts(){Pn.stop()}function In(){Pn.start()}let Pn=new Qf;Pn.setAnimationLoop(Js),typeof self<"u"&&Pn.setContext(self),this.setAnimationLoop=function(w){is=w,It.setAnimationLoop(w),w===null?Pn.stop():Pn.start()},It.addEventListener("sessionstart",Ts),It.addEventListener("sessionend",In),this.render=function(w,B){if(B!==void 0&&B.isCamera!==!0){we("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(k===!0)return;X!==null&&X.renderStart(w,B);let ot=It.enabled===!0&&It.isPresenting===!0,it=P!==null&&($===null||ot)&&P.begin(C,$);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),It.enabled===!0&&It.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(It.cameraAutoUpdate===!0&&It.updateCamera(B),B=It.getCamera()),w.isScene===!0&&w.onBeforeRender(C,w,B,$),S=lt.get(w,y.length),S.init(B),S.state.textureUnits=Qt.getTextureUnits(),y.push(S),he.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?Xt.setFromArrayCamera(B):xt.setFromProjectionMatrix(he,ti,B.reversedDepth),te=this.localClippingEnabled,Yt=pt.init(this.clippingPlanes,te),E=Rt.get(w,d.length),E.init(),d.push(E),this.info.render.frame++,It.enabled===!0&&It.isPresenting===!0){let ne=C.xr.getDepthSensingMesh();ne!==null&&ss(ne,B,-1/0,C.sortObjects)}ss(w,B,0,C.sortObjects),E.finish(),X!==null&&X.updateLights(S.state.lightsArray),C.sortObjects===!0&&E.sort(Lt,Zt),wt=It.enabled===!1||It.isPresenting===!1||It.hasDepthSensing()===!1,wt&&kt.addToRenderList(E,w),this.info.autoReset===!0&&this.info.reset(),Yt===!0&&pt.beginShadows();let nt=S.state.shadowsArray;if(zt.render(nt,w,B),Yt===!0&&pt.endShadows(),(it&&P.hasRenderPass())===!1){let ne=E.opaque,tt=E.transmissive;if(S.setupLights(),B.isArrayCamera){let gt=B.cameras;if(tt.length>0)for(let Et=0,Vt=gt.length;Et<Vt;Et++){let ie=gt[Et];mi(ne,tt,w,ie)}wt&&kt.render(w);for(let Et=0,Vt=gt.length;Et<Vt;Et++){let ie=gt[Et];rs(E,w,ie,ie.viewport)}}else tt.length>0&&mi(ne,tt,w,B),wt&&kt.render(w),rs(E,w,B)}$!==null&&U===0&&(Qt.updateMultisampleRenderTarget($),Qt.updateRenderTargetMipmap($)),it&&P.end(C),w.isScene===!0&&w.onAfterRender(C,w,B),ee.resetDefaultState(),O=-1,V=null,y.pop(),y.length>0?(S=y[y.length-1],Qt.setTextureUnits(S.state.textureUnits),Yt===!0&&pt.setGlobalState(C.clippingPlanes,S.state.camera)):S=null,d.pop(),d.length>0?E=d[d.length-1]:E=null,X!==null&&X.renderEnd()};function ss(w,B,ot,it){if(w.visible===!1)return;if(w.layers.test(B.layers)){if(w.isGroup)ot=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(B);else if(w.isLight)S.pushLight(w),w.castShadow&&S.pushShadow(w);else if(w.isSprite){let ne=B.isArrayCamera?Xt:xt;if(!w.frustumCulled||w.intersectsFrustum(ne)){it&&be.setFromMatrixPosition(w.matrixWorld).applyMatrix4(he);let tt=Tt.update(w),gt=w.material;gt.visible&&E.push(w,tt,gt,ot,be.z,null,B)}}else if(w.isMesh||w.isLine||w.isPoints){let ne=B.isArrayCamera?Xt:xt;if(!w.frustumCulled||w.intersectsFrustum(ne)){let tt=Tt.update(w),gt=w.material;if(it&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),be.copy(w.boundingSphere.center)):(tt.boundingSphere===null&&tt.computeBoundingSphere(),be.copy(tt.boundingSphere.center)),be.applyMatrix4(w.matrixWorld).applyMatrix4(he)),Array.isArray(gt)){let Et=tt.groups;for(let Vt=0,ie=Et.length;Vt<ie;Vt++){let Ht=Et[Vt],A=gt[Ht.materialIndex];A&&A.visible&&E.push(w,tt,A,ot,be.z,Ht,B)}}else gt.visible&&E.push(w,tt,gt,ot,be.z,null,B)}}}let Bt=w.children;for(let ne=0,tt=Bt.length;ne<tt;ne++)ss(Bt[ne],B,ot,it)}function rs(w,B,ot,it){let{opaque:nt,transmissive:Bt,transparent:ne}=w;S.setupLightsView(ot),Yt===!0&&pt.setGlobalState(C.clippingPlanes,ot),it&&_t.viewport(Z.copy(it)),nt.length>0&&kn(nt,B,ot),Bt.length>0&&kn(Bt,B,ot),ne.length>0&&kn(ne,B,ot),_t.buffers.depth.setTest(!0),_t.buffers.depth.setMask(!0),_t.buffers.color.setMask(!0),_t.setPolygonOffset(!1)}function mi(w,B,ot,it){if((ot.isScene===!0?ot.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[it.id]===void 0){let Ht=Dt.has("EXT_color_buffer_half_float")||Dt.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[it.id]=new Yn(1,1,{generateMipmaps:!0,type:Ht?ui:Nn,minFilter:zs,samples:Math.max(4,Wt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Oe.workingColorSpace})}let Bt=S.state.transmissionRenderTarget[it.id],ne=it.viewport||Z;Bt.setSize(ne.z*C.transmissionResolutionScale,ne.w*C.transmissionResolutionScale);let tt=C.getRenderTarget(),gt=C.getActiveCubeFace(),Et=C.getActiveMipmapLevel();C.setRenderTarget(Bt),C.getClearColor(W),at=C.getClearAlpha(),at<1&&C.setClearColor(16777215,.5),C.clear(),wt&&kt.render(ot);let Vt=C.toneMapping;C.toneMapping=Ri;let ie=it.viewport;if(it.viewport!==void 0&&(it.viewport=void 0),S.setupLightsView(it),Yt===!0&&pt.setGlobalState(C.clippingPlanes,it),kn(w,ot,it),Qt.updateMultisampleRenderTarget(Bt),Qt.updateRenderTargetMipmap(Bt),Dt.has("WEBGL_multisampled_render_to_texture")===!1){let Ht=!1;for(let A=0,N=B.length;A<N;A++){let et=B[A],{object:ut,geometry:ht,material:Q,group:qt}=et;if(Q.side===je&&ut.layers.test(it.layers)){let Jt=Q.side;Q.side=hn,Q.needsUpdate=!0,jn(ut,ot,it,ht,Q,qt),Q.side=Jt,Q.needsUpdate=!0,Ht=!0}}Ht===!0&&(Qt.updateMultisampleRenderTarget(Bt),Qt.updateRenderTargetMipmap(Bt))}C.setRenderTarget(tt,gt,Et),C.setClearColor(W,at),ie!==void 0&&(it.viewport=ie),C.toneMapping=Vt}function kn(w,B,ot){let it=B.isScene===!0?B.overrideMaterial:null;for(let nt=0,Bt=w.length;nt<Bt;nt++){let ne=w[nt],{object:tt,geometry:gt,group:Et}=ne,Vt=ne.material;Vt.allowOverride===!0&&it!==null&&(Vt=it),tt.layers.test(ot.layers)&&jn(tt,B,ot,gt,Vt,Et)}}function jn(w,B,ot,it,nt,Bt){X!==null&&nt.isNodeMaterial&&X.setObject(w,nt),w.onBeforeRender(C,B,ot,it,nt,Bt),w.modelViewMatrix.multiplyMatrices(ot.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),nt.onBeforeRender(C,B,ot,it,w,Bt),nt.transparent===!0&&nt.side===je&&nt.forceSinglePass===!1?(nt.side=hn,nt.needsUpdate=!0,C.renderBufferDirect(ot,B,it,nt,w,Bt),nt.side=vs,nt.needsUpdate=!0,C.renderBufferDirect(ot,B,it,nt,w,Bt),nt.side=je):C.renderBufferDirect(ot,B,it,nt,w,Bt),w.onAfterRender(C,B,ot,it,nt,Bt)}function Ni(w){let B=0;for(let ot of w)ot.texture!==null&&B++;return B}function gi(w,B,ot){B.isScene!==!0&&(B=ye);let it=Ut.get(w),nt=S.state.lights,Bt=S.state.shadowsArray,ne=nt.state.version,tt=dt.getParameters(w,nt.state,Bt,B,ot,S.state.lightProbeGridArray),gt=dt.getProgramCacheKey(tt),Et=it.programs;it.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?B.environment:null,it.fog=B.fog;let Vt=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;it.envMap=R.get(w.envMap||it.environment,Vt),it.envMapRotation=it.environment!==null&&w.envMap===null?B.environmentRotation:w.envMapRotation,Et===void 0&&(w.addEventListener("dispose",Re),Et=new Map,it.programs=Et,it.programVariants=new Map);let ie=Et.get(gt);if(ie!==void 0){if(it.currentProgram===ie&&it.lightsStateVersion===ne)return ct(w,tt),ie}else tt.uniforms=dt.getUniforms(w),X!==null&&w.isNodeMaterial&&X.build(w,ot,tt),w.onBeforeCompile(tt,C),ie=dt.acquireProgram(tt,gt),Et.set(gt,ie),it.uniforms=tt.uniforms;let Ht=it.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ht.clippingPlanes=pt.uniform),ct(w,tt),it.needsLights=ue(w),it.lightsStateVersion=ne,it.needsLights&&(Ht.ambientLightColor.value=nt.state.ambient,Ht.sunLights.value=nt.state.sun,Ht.sunLightShadows.value=nt.state.sunShadow,Ht.directionalLights.value=nt.state.directional,Ht.directionalLightShadows.value=nt.state.directionalShadow,Ht.spotLights.value=nt.state.spot,Ht.spotLightShadows.value=nt.state.spotShadow,Ht.rectAreaLights.value=nt.state.rectArea,Ht.ltc_1.value=nt.state.rectAreaLTC1,Ht.ltc_2.value=nt.state.rectAreaLTC2,Ht.pointLights.value=nt.state.point,Ht.pointLightShadows.value=nt.state.pointShadow,Ht.hemisphereLights.value=nt.state.hemi,Ht.sunShadowMatrix.value=nt.state.sunShadowMatrix,Ht.sunShadowCascade.value=nt.state.sunShadowCascade,Ht.directionalShadowMatrix.value=nt.state.directionalShadowMatrix,Ht.spotLightMatrix.value=nt.state.spotLightMatrix,Ht.spotLightMap.value=nt.state.spotLightMap,Ht.pointShadowMatrix.value=nt.state.pointShadowMatrix),it.numLightProbeGrids=Ni(S.state.lightProbeGridArray),it.currentProgram=ie,it.uniformsList=null,ie}function L(w,B,ot,it,nt){let Bt=Ut.get(w),ne=Bt.currentProgram.id+","+it+","+nt,tt=Bt.programVariants.get(ne);return tt===void 0?(tt=gi(w,B,ot),Bt.programVariants.set(ne,tt)):(Bt.currentProgram=tt,Bt.uniformsList=null,Bt.outputColorSpace=it,Bt.toneMapping=nt),tt}function j(w){if(w.uniformsList===null){let B=w.currentProgram.getUniforms();w.uniformsList=Pr.seqWithValue(B.seq,w.uniforms)}return w.uniformsList}function ct(w,B){let ot=Ut.get(w);ot.outputColorSpace=B.outputColorSpace,ot.batching=B.batching,ot.batchingColor=B.batchingColor,ot.instancing=B.instancing,ot.instancingColor=B.instancingColor,ot.instancingMorph=B.instancingMorph,ot.skinning=B.skinning,ot.morphTargets=B.morphTargets,ot.morphNormals=B.morphNormals,ot.morphColors=B.morphColors,ot.morphTargetsCount=B.morphTargetsCount,ot.numClippingPlanes=B.numClippingPlanes,ot.numIntersection=B.numClipIntersection,ot.vertexAlphas=B.vertexAlphas,ot.vertexTangents=B.vertexTangents,ot.toneMapping=B.toneMapping}function Nt(w,B,ot,it,nt){B.isScene!==!0&&(B=ye),Qt.resetTextureUnits();let Bt=B.fog,ne=it.isMeshStandardMaterial||it.isMeshLambertMaterial||it.isMeshPhongMaterial?B.environment:null,tt=$===null?C.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:Oe.workingColorSpace,gt=it.isMeshStandardMaterial||it.isMeshLambertMaterial&&!it.envMap||it.isMeshPhongMaterial&&!it.envMap,Et=R.get(it.envMap||ne,gt),Vt=it.vertexColors===!0&&!!ot.attributes.color&&ot.attributes.color.itemSize===4,ie=!!ot.attributes.tangent&&(!!it.normalMap||it.anisotropy>0),Ht=!!ot.morphAttributes.position,A=!!ot.morphAttributes.normal,N=!!ot.morphAttributes.color,et=Ri;it.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(et=C.toneMapping);let ut=ot.morphAttributes.position||ot.morphAttributes.normal||ot.morphAttributes.color,ht=ut!==void 0?ut.length:0,Q=Ut.get(it),qt=S.state.lights;if(Yt===!0&&(te===!0||w!==V)){let He=w===V&&it.id===O;pt.setState(it,w,He)}let Jt=!1,fe=!1;it.version===Q.__version?Q.needsLights&&Q.lightsStateVersion!==qt.state.version||nt.isBatchedMesh&&Q.batching===!1||!nt.isBatchedMesh&&Q.batching===!0||nt.isBatchedMesh&&Q.batchingColor===!0&&nt._colorsTexture===null||nt.isBatchedMesh&&Q.batchingColor===!1&&nt._colorsTexture!==null||nt.isInstancedMesh&&Q.instancing===!1||!nt.isInstancedMesh&&Q.instancing===!0||nt.isSkinnedMesh&&Q.skinning===!1||!nt.isSkinnedMesh&&Q.skinning===!0||nt.isInstancedMesh&&Q.instancingColor===!0&&nt.instanceColor===null||nt.isInstancedMesh&&Q.instancingColor===!1&&nt.instanceColor!==null||nt.isInstancedMesh&&Q.instancingMorph===!0&&nt.morphTexture===null||nt.isInstancedMesh&&Q.instancingMorph===!1&&nt.morphTexture!==null||Q.envMap!==Et||it.fog===!0&&Q.fog!==Bt||Q.numClippingPlanes!==void 0&&(Q.numClippingPlanes!==pt.numPlanes||Q.numIntersection!==pt.numIntersection)||Q.vertexAlphas!==Vt||Q.vertexTangents!==ie||Q.morphTargets!==Ht||Q.morphNormals!==A||Q.morphColors!==N||Q.morphTargetsCount!==ht||Q.numLightProbeGrids!==Ni(S.state.lightProbeGridArray)?Jt=!0:(Q.outputColorSpace!==tt||Q.toneMapping!==et)&&(fe=!0):(Jt=!0,Q.__version=it.version);let le=Q.currentProgram;(Jt===!0||fe===!0)&&(le=fe===!0?L(it,B,nt,tt,et):gi(it,B,nt),X&&it.isNodeMaterial&&X.onUpdateProgram(it,le,Q));let se=!1,ge=!1,De=!1,Ee=le.getUniforms(),qe=Q.uniforms;if(_t.useProgram(le.program)&&(se=!0,ge=!0,De=!0),it.id!==O&&(O=it.id,ge=!0),se||V!==w){_t.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),Ee.setValue(D,"projectionMatrix",w.projectionMatrix),Ee.setValue(D,"viewMatrix",w.matrixWorldInverse);let Ze=Ee.map.cameraPosition;Ze!==void 0&&Ze.setValue(D,Se.setFromMatrixPosition(w.matrixWorld)),Wt.logarithmicDepthBuffer&&Ee.setValue(D,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(it.isMeshPhongMaterial||it.isMeshToonMaterial||it.isMeshLambertMaterial||it.isMeshBasicMaterial||it.isMeshStandardMaterial||it.isShaderMaterial)&&Ee.setValue(D,"isOrthographic",w.isOrthographicCamera===!0),V!==w&&(V=w,ge=!0,De=!0)}if(Q.needsLights&&(qt.state.sunShadowMap.length>0&&Ee.setValue(D,"sunShadowMap",qt.state.sunShadowMap,Qt),qt.state.directionalShadowMap.length>0&&Ee.setValue(D,"directionalShadowMap",qt.state.directionalShadowMap,Qt),qt.state.spotShadowMap.length>0&&Ee.setValue(D,"spotShadowMap",qt.state.spotShadowMap,Qt),qt.state.pointShadowMap.length>0&&Ee.setValue(D,"pointShadowMap",qt.state.pointShadowMap,Qt)),nt.isSkinnedMesh){Ee.setOptional(D,nt,"bindMatrix"),Ee.setOptional(D,nt,"bindMatrixInverse");let He=nt.skeleton;He&&(He.boneTexture===null&&He.computeBoneTexture(),Ee.setValue(D,"boneTexture",He.boneTexture,Qt))}nt.isBatchedMesh&&(Ee.setOptional(D,nt,"batchingTexture"),Ee.setValue(D,"batchingTexture",nt._matricesTexture,Qt),Ee.setOptional(D,nt,"batchingIdTexture"),Ee.setValue(D,"batchingIdTexture",nt._indirectTexture,Qt),Ee.setOptional(D,nt,"batchingColorTexture"),nt._colorsTexture!==null&&Ee.setValue(D,"batchingColorTexture",nt._colorsTexture,Qt));let mn=ot.morphAttributes;if((mn.position!==void 0||mn.normal!==void 0||mn.color!==void 0)&&F.update(nt,ot,le),(ge||Q.receiveShadow!==nt.receiveShadow)&&(Q.receiveShadow=nt.receiveShadow,Ee.setValue(D,"receiveShadow",nt.receiveShadow)),(it.isMeshStandardMaterial||it.isMeshLambertMaterial||it.isMeshPhongMaterial)&&it.envMap===null&&B.environment!==null&&(qe.envMapIntensity.value=B.environmentIntensity),qe.dfgLUT!==void 0&&(qe.dfgLUT.value=dx()),ge){if(Ee.setValue(D,"toneMappingExposure",C.toneMappingExposure),Q.needsLights&&Ot(qe,De),Bt&&it.fog===!0&&bt.refreshFogUniforms(qe,Bt),bt.refreshMaterialUniforms(qe,it,Mt,Ct,S.state.transmissionRenderTarget[w.id]),Q.needsLights&&Q.numLightProbeGrids>0){let He=x,Ze=0;for(let Gn of S.state.lightProbeGridArray)Gn.texture!==null&&(He.textures[Ze]=Gn.texture,He.min[Ze]=Gn.boundingBox.min,He.max[Ze]=Gn.boundingBox.max,He.resolution[Ze]=Gn.resolution,He.intensity[Ze]=Gn.intensity,Ze++);for(let Gn in He)He[Gn].length=Ze;qe.probesSH.value=He.textures,qe.probesMin.value=He.min,qe.probesMax.value=He.max,qe.probesResolution.value=He.resolution,qe.probesIntensity.value=He.intensity}Pr.upload(D,j(Q),qe,Qt)}if(it.isShaderMaterial&&it.uniformsNeedUpdate===!0&&(Pr.upload(D,j(Q),qe,Qt),it.uniformsNeedUpdate=!1),it.isSpriteMaterial&&Ee.setValue(D,"center",nt.center),Ee.setValue(D,"modelViewMatrix",nt.modelViewMatrix),Ee.setValue(D,"normalMatrix",nt.normalMatrix),Ee.setValue(D,"modelMatrix",nt.matrixWorld),it.uniformsGroups!==void 0){let He=it.uniformsGroups;for(let Ze=0,Gn=He.length;Ze<Gn;Ze++){let Xa=He[Ze];$t.update(Xa,le),$t.bind(Xa,le)}}return le}function Ot(w,B){w.ambientLightColor.needsUpdate=B,w.sunLights.needsUpdate=B,w.sunLightShadows.needsUpdate=B,w.directionalLights.needsUpdate=B,w.directionalLightShadows.needsUpdate=B,w.pointLights.needsUpdate=B,w.pointLightShadows.needsUpdate=B,w.spotLights.needsUpdate=B,w.spotLightShadows.needsUpdate=B,w.rectAreaLights.needsUpdate=B,w.hemisphereLights.needsUpdate=B}function ue(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return $},this.setRenderTargetTextures=function(w,B,ot){let it=Ut.get(w);it.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,it.__autoAllocateDepthBuffer===!1&&(it.__useRenderToTexture=!1),Ut.get(w.texture).__webglTexture=B,Ut.get(w.depthTexture).__webglTexture=it.__autoAllocateDepthBuffer?void 0:ot,it.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,B){let ot=Ut.get(w);ot.__webglFramebuffer=B,ot.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(w,B=0,ot=0){$=w,z=B,U=ot;let it=null,nt=!1,Bt=!1;if(w){let tt=Ut.get(w);if(tt.__useDefaultFramebuffer!==void 0){_t.bindFramebuffer(D.FRAMEBUFFER,tt.__webglFramebuffer),Z.copy(w.viewport),st.copy(w.scissor),vt=w.scissorTest,_t.viewport(Z),_t.scissor(st),_t.setScissorTest(vt),O=-1;return}else if(tt.__webglFramebuffer===void 0)Qt.setupRenderTarget(w);else if(tt.__hasExternalTextures)Qt.rebindTextures(w,Ut.get(w.texture).__webglTexture,Ut.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Vt=w.depthTexture;if(tt.__boundDepthTexture!==Vt){if(Vt!==null&&Ut.has(Vt)&&(w.width!==Vt.image.width||w.height!==Vt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Qt.setupDepthRenderbuffer(w)}}let gt=w.texture;(gt.isData3DTexture||gt.isDataArrayTexture||gt.isCompressedArrayTexture)&&(Bt=!0);let Et=Ut.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Et[B])?it=Et[B][ot]:it=Et[B],nt=!0):w.samples>0&&Qt.useMultisampledRTT(w)===!1?it=Ut.get(w).__webglMultisampledFramebuffer:Array.isArray(Et)?it=Et[ot]:it=Et,Z.copy(w.viewport),st.copy(w.scissor),vt=w.scissorTest}else Z.copy(K).multiplyScalar(Mt).round(),st.copy(G).multiplyScalar(Mt).round(),vt=rt;if(ot!==0&&(it=I),_t.bindFramebuffer(D.FRAMEBUFFER,it)&&_t.drawBuffers(w,it),_t.viewport(Z),_t.scissor(st),_t.setScissorTest(vt),nt){let tt=Ut.get(w.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+B,tt.__webglTexture,ot)}else if(Bt){let tt=B;for(let gt=0;gt<w.textures.length;gt++){let Et=Ut.get(w.textures[gt]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+gt,Et.__webglTexture,ot,tt)}}else if(w!==null&&ot!==0){let tt=Ut.get(w.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,tt.__webglTexture,ot)}O=-1};function Fe(w){let B=Ut.get(w);return(B.__readFormat!==w.format||B.__readType!==w.type)&&(B.__readFormat=w.format,B.__readType=w.type,B.__formatReadable=Wt.textureFormatReadable(w.format),B.__typeReadable=Wt.textureTypeReadable(w.type)),B}this.readRenderTargetPixels=function(w,B,ot,it,nt,Bt,ne,tt=0){if(!(w&&w.isWebGLRenderTarget)){we("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let gt=Ut.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ne!==void 0&&(gt=gt[ne]),Array.isArray(gt)&&(gt=gt[0]),gt){let Et=_t.getBoundFramebuffer(D.READ_FRAMEBUFFER);_t.bindFramebuffer(D.READ_FRAMEBUFFER,gt);try{let Vt=w.textures[tt],ie=Vt.format,Ht=Vt.type;w.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+tt);let A=Fe(Vt);if(A.__formatReadable===!1){we("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(A.__typeReadable===!1){we("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=w.width-it&&ot>=0&&ot<=w.height-nt&&D.readPixels(B,ot,it,nt,Gt.convert(ie),Gt.convert(Ht),Bt)}finally{_t.bindFramebuffer(D.READ_FRAMEBUFFER,Et)}}},this.readRenderTargetPixelsAsync=async function(w,B,ot,it,nt,Bt,ne,tt=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let gt=Ut.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ne!==void 0&&(gt=gt[ne]),Array.isArray(gt)&&(gt=gt[0]),gt)if(B>=0&&B<=w.width-it&&ot>=0&&ot<=w.height-nt){let Et=_t.getBoundFramebuffer(D.READ_FRAMEBUFFER);_t.bindFramebuffer(D.READ_FRAMEBUFFER,gt);let Vt=w.textures[tt],ie=Vt.format,Ht=Vt.type;w.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+tt);let A=Fe(Vt);if(A.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(A.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let N=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,N),D.bufferData(D.PIXEL_PACK_BUFFER,Bt.byteLength,D.STREAM_READ),D.readPixels(B,ot,it,nt,Gt.convert(ie),Gt.convert(Ht),0),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),_t.bindFramebuffer(D.READ_FRAMEBUFFER,Et);let et=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await vf(D,et,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,N),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,Bt),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),D.deleteBuffer(N),D.deleteSync(et),Bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,B=null,ot=0){let it=Math.pow(2,-ot),nt=Math.floor(w.image.width*it),Bt=Math.floor(w.image.height*it),ne=B!==null?B.x:0,tt=B!==null?B.y:0;Qt.setTexture2D(w,0),_t.activeTexture(D.TEXTURE0),D.copyTexSubImage2D(D.TEXTURE_2D,ot,0,0,ne,tt,nt,Bt),_t.unbindTexture()},this.copyTextureToTexture=function(w,B,ot=null,it=null,nt=0,Bt=0){let ne,tt,gt,Et,Vt,ie,Ht,A,N,et=w.isCompressedTexture?w.mipmaps[Bt]:w.image;if(ot!==null)ne=ot.max.x-ot.min.x,tt=ot.max.y-ot.min.y,gt=ot.isBox3?ot.max.z-ot.min.z:1,Et=ot.min.x,Vt=ot.min.y,ie=ot.isBox3?ot.min.z:0;else{let Ee=Math.pow(2,-nt);ne=Math.floor(w.width*Ee),tt=Math.floor(w.height*Ee),w.isDataArrayTexture?gt=et.depth:w.isData3DTexture?gt=Math.floor(et.depth*Ee):gt=1,Et=0,Vt=0,ie=0}it!==null?(Ht=it.x,A=it.y,N=it.z):(Ht=0,A=0,N=0);let ut=Gt.convert(B.format),ht=Gt.convert(B.type),Q;B.isData3DTexture?(Qt.setTexture3D(B,0),Q=D.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(Qt.setTexture2DArray(B,0),Q=D.TEXTURE_2D_ARRAY):(Qt.setTexture2D(B,0),Q=D.TEXTURE_2D),_t.activeTexture(D.TEXTURE0),_t.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,B.flipY),_t.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),_t.pixelStorei(D.UNPACK_ALIGNMENT,B.unpackAlignment);let qt=_t.getParameter(D.UNPACK_ROW_LENGTH),Jt=_t.getParameter(D.UNPACK_IMAGE_HEIGHT),fe=_t.getParameter(D.UNPACK_SKIP_PIXELS),le=_t.getParameter(D.UNPACK_SKIP_ROWS),se=_t.getParameter(D.UNPACK_SKIP_IMAGES);_t.pixelStorei(D.UNPACK_ROW_LENGTH,et.width),_t.pixelStorei(D.UNPACK_IMAGE_HEIGHT,et.height),_t.pixelStorei(D.UNPACK_SKIP_PIXELS,Et),_t.pixelStorei(D.UNPACK_SKIP_ROWS,Vt),_t.pixelStorei(D.UNPACK_SKIP_IMAGES,ie);let ge=w.isDataArrayTexture||w.isData3DTexture,De=B.isDataArrayTexture||B.isData3DTexture;if(w.isDepthTexture){let Ee=Ut.get(w),qe=Ut.get(B),mn=Ut.get(Ee.__renderTarget),He=Ut.get(qe.__renderTarget);_t.bindFramebuffer(D.READ_FRAMEBUFFER,mn.__webglFramebuffer),_t.bindFramebuffer(D.DRAW_FRAMEBUFFER,He.__webglFramebuffer);for(let Ze=0;Ze<gt;Ze++)ge&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ut.get(w).__webglTexture,nt,ie+Ze),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ut.get(B).__webglTexture,Bt,N+Ze)),D.blitFramebuffer(Et,Vt,Et+ne,Vt+tt,Ht,A,Ht+ne,A+tt,D.DEPTH_BUFFER_BIT,D.NEAREST);_t.bindFramebuffer(D.READ_FRAMEBUFFER,null),_t.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(nt!==0||w.isRenderTargetTexture||Ut.has(w)){let Ee=Ut.get(w),qe=Ut.get(B);_t.bindFramebuffer(D.READ_FRAMEBUFFER,H),_t.bindFramebuffer(D.DRAW_FRAMEBUFFER,q);for(let mn=0;mn<gt;mn++)ge?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ee.__webglTexture,nt,ie+mn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Ee.__webglTexture,nt),De?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,qe.__webglTexture,Bt,N+mn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,qe.__webglTexture,Bt),nt!==0?D.blitFramebuffer(Et,Vt,Et+ne,Vt+tt,Ht,A,Ht+ne,A+tt,D.COLOR_BUFFER_BIT,D.NEAREST):De?D.copyTexSubImage3D(Q,Bt,Ht,A,N+mn,Et,Vt,ne,tt):D.copyTexSubImage2D(Q,Bt,Ht,A,Et,Vt,ne,tt);_t.bindFramebuffer(D.READ_FRAMEBUFFER,null),_t.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else De?w.isDataTexture||w.isData3DTexture?D.texSubImage3D(Q,Bt,Ht,A,N,ne,tt,gt,ut,ht,et.data):B.isCompressedArrayTexture?D.compressedTexSubImage3D(Q,Bt,Ht,A,N,et.width,et.height,gt,ut,et.data):D.texSubImage3D(Q,Bt,Ht,A,N,ne,tt,gt,ut,ht,et):w.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,Bt,Ht,A,ne,tt,ut,ht,et.data):w.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,Bt,Ht,A,et.width,et.height,ut,et.data):D.texSubImage2D(D.TEXTURE_2D,Bt,Ht,A,ne,tt,ut,ht,et);_t.pixelStorei(D.UNPACK_ROW_LENGTH,qt),_t.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Jt),_t.pixelStorei(D.UNPACK_SKIP_PIXELS,fe),_t.pixelStorei(D.UNPACK_SKIP_ROWS,le),_t.pixelStorei(D.UNPACK_SKIP_IMAGES,se),Bt===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&D.generateMipmap(Q),_t.unbindTexture()},this.initRenderTarget=function(w){Ut.get(w).__webglFramebuffer===void 0&&Qt.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Qt.setTextureCube(w,0):w.isData3DTexture?Qt.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Qt.setTexture2DArray(w,0):Qt.setTexture2D(w,0),_t.unbindTexture()},this.resetState=function(){z=0,U=0,$=null,_t.reset(),ee.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Oe._getDrawingBufferColorSpace(t),e.unpackColorSpace=Oe._getUnpackColorSpace()}};var hd={type:"change"},Oh={type:"start"},fd={type:"end"},jl=new fs,ud=new Wn,px=Math.cos(70*Wl.DEG2RAD),dn=new Y,Un=2*Math.PI,ze={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Fh=1e-6,Ql=class extends Ra{constructor(t,e=null){super(t,e),this.state=ze.NONE,this.target=new Y,this.cursor=new Y,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:xs.ROTATE,MIDDLE:xs.DOLLY,RIGHT:xs.PAN},this.touches={ONE:ys.ROTATE,TWO:ys.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new Y,this._lastQuaternion=new qn,this._lastTargetPosition=new Y,this._quat=new qn().setFromUnitVectors(t.up,new Y(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Ar,this._sphericalDelta=new Ar,this._scale=1,this._panOffset=new Y,this._rotateStart=new Kt,this._rotateEnd=new Kt,this._rotateDelta=new Kt,this._panStart=new Kt,this._panEnd=new Kt,this._panDelta=new Kt,this._dollyStart=new Kt,this._dollyEnd=new Kt,this._dollyDelta=new Kt,this._dollyDirection=new Y,this._mouse=new Kt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=gx.bind(this),this._onPointerDown=mx.bind(this),this._onPointerUp=_x.bind(this),this._onContextMenu=wx.bind(this),this._onMouseWheel=vx.bind(this),this._onKeyDown=Mx.bind(this),this._onTouchStart=Sx.bind(this),this._onTouchMove=bx.bind(this),this._onMouseDown=xx.bind(this),this._onMouseMove=yx.bind(this),this._interceptControlDown=Tx.bind(this),this._interceptControlUp=Ex.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=ze.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(hd),this.update(),this.state=ze.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;dn.copy(e).sub(this.target),dn.applyQuaternion(this._quat),this._spherical.setFromVector3(dn),this.autoRotate&&this.state===ze.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Un:n>Math.PI&&(n-=Un),s<-Math.PI?s+=Un:s>Math.PI&&(s-=Un),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(dn.setFromSpherical(this._spherical),dn.applyQuaternion(this._quatInverse),e.copy(this.target).add(dn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=dn.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let o=new Y(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let h=new Y(this._mouse.x,this._mouse.y,0);h.unproject(this.object),this.object.position.sub(h).add(o),this.object.updateMatrixWorld(),a=dn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(jl.origin.copy(this.object.position),jl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(jl.direction))<px?this.object.lookAt(this.target):(ud.setFromNormalAndCoplanarPoint(this.object.up,this.target),jl.intersectPlane(ud,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Fh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Fh||this._lastTargetPosition.distanceToSquared(this.target)>Fh?(this.dispatchEvent(hd),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Un/60*this.autoRotateSpeed*t:Un/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){dn.setFromMatrixColumn(e,0),dn.multiplyScalar(-t),this._panOffset.add(dn)}_panUp(t,e){this.screenSpacePanning===!0?dn.setFromMatrixColumn(e,1):(dn.setFromMatrixColumn(e,0),dn.crossVectors(this.object.up,dn)),dn.multiplyScalar(t),this._panOffset.add(dn)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;dn.copy(s).sub(this.target);let r=dn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,a=n.width,o=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Un*this._rotateDelta.x/e.clientHeight),this._rotateUp(Un*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Un*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Un*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Un*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Un*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Un*this._rotateDelta.x/e.clientHeight),this._rotateUp(Un*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Kt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function mx(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function gx(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function _x(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(fd),this.state=ze.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function xx(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case xs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=ze.DOLLY;break;case xs.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ze.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ze.ROTATE}break;case xs.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ze.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ze.PAN}break;default:this.state=ze.NONE}this.state!==ze.NONE&&this.dispatchEvent(Oh)}function yx(i){switch(this.state){case ze.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case ze.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case ze.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function vx(i){this.enabled===!1||this.enableZoom===!1||this.state!==ze.NONE||(i.preventDefault(),this.dispatchEvent(Oh),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(fd))}function Mx(i){this.enabled!==!1&&this._handleKeyDown(i)}function Sx(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case ys.ROTATE:if(this.enableRotate===!1){this.state=ze.NONE;break}this._handleTouchStartRotate(i),this.state=ze.TOUCH_ROTATE;break;case ys.PAN:if(this.enablePan===!1){this.state=ze.NONE;break}this._handleTouchStartPan(i),this.state=ze.TOUCH_PAN;break;default:this.state=ze.NONE}break;case 2:switch(this.touches.TWO){case ys.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=ze.TOUCH_DOLLY_PAN;break;case ys.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=ze.TOUCH_DOLLY_ROTATE;break;default:this.state=ze.NONE}break;default:this.state=ze.NONE}this.state!==ze.NONE&&this.dispatchEvent(Oh)}function bx(i){switch(this._trackPointer(i),this.state){case ze.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case ze.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case ze.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case ze.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=ze.NONE}}function wx(i){this.enabled!==!1&&i.preventDefault()}function Tx(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Ex(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function di(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new $e;l.morphTargetsRelative=o;let h=0;for(let c=0;c<i.length;++c){let m=i[c],f=0,u=0;if(e!==(m.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let _ in m.attributes){if(!n.has(_))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+_+'" attribute exists among all geometries, or in none of them.'),null;r[_]===void 0&&(r[_]=[]),r[_].push(m.attributes[_]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(o!==m.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let _ in m.morphAttributes){if(!s.has(_))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;if(m.morphAttributes[_].length!==i[0].morphAttributes[_].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have the same number of morph targets for the "'+_+'" morph attribute.'),null;a[_]===void 0&&(a[_]=[]),a[_].push(m.morphAttributes[_]),u++}if(u!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of morph attributes."),null;if(t){let _;if(e)_=m.index.count;else if(m.attributes.position!==void 0)_=m.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(h,_,c),h+=_}}if(e){let c=0,m=[];for(let f=0;f<i.length;++f){let u=i[f].index;for(let _=0;_<u.count;++_)m.push(u.getX(_)+c);c+=i[f].attributes.position.count}l.setIndex(m)}for(let c in r){let m=dd(r[c]);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,m)}for(let c in a){let m=a[c][0].length;if(m!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let f=0;f<m;++f){let u=[];for(let b=0;b<a[c].length;++b)u.push(a[c][b][f]);let _=dd(u);if(!_)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(_)}}}return l}function dd(i){let t,e,n,s=-1,r=0;for(let h=0;h<i.length;++h){let c=i[h];if(t===void 0&&(t=c.array.constructor),t!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=c.itemSize),e!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=c.normalized),n!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let m=c.isInterleavedBufferAttribute?Rn:c.gpuType;if(s===-1&&(s=m),s!==m)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=c.count*e}let a=new t(r),o=new Xn(a,e,n),l=0;for(let h=0;h<i.length;++h){let c=i[h];if(c.isInterleavedBufferAttribute){let m=l/e;for(let f=0,u=c.count;f<u;f++)for(let _=0;_<e;_++){let b=c.getComponent(f,_);o.setComponent(f+m,_,b)}}else a.set(c.array,l);l+=c.count*e}return s!==void 0&&(o.gpuType=s),o}var Ax=new Float64Array(1),JM=new Int32Array(Ax.buffer);var zh=performance.now(),md=-1e4,tc=8,pd=0;addEventListener("scroll",()=>{md=performance.now()},{passive:!0,capture:!0});var gd=new MessageChannel,_d=[],Bh=i=>{_d.push(i),gd.port2.postMessage(0)};gd.port1.onmessage=()=>_d.shift()();var kh=()=>performance.now()-md<250,Ce=()=>performance.now()-zh>tc,jt=()=>new Promise(i=>{let t=()=>{zh=performance.now(),i()};if(!kh()||document.hidden){tc=8,Bh(t);return}if(performance.now()-zh<tc/2){Bh(i);return}requestAnimationFrame(e=>{let n=e-pd;pd=e,tc=n<250?Math.min(20,Math.max(8,n*.35)):8,Bh(t)})});var pi=i=>{let t=new de(i);return[t.r,t.g,t.b]};async function xd(i,t,e,n,s){let r=new t,a=new t,o=[],l=[],h=s?10:18,c=Object.fromEntries(Object.entries({wood:"#b9793f",deck:"#d8b98c",white:"#ffffff",stone:"#e9dfcb",green:"#3f9a4e",blue:"#2f74c4",navy:"#1f5aa5",red:"#d2493a",org:"#f08a2c",yel:"#ffc930",pink:"#f58fae",grass:"#6cc04a",grass2:"#58ad3c",pur:"#8d6bd0",sky:"#4fc3ea",hedge:"#3d7a35",gold:"#d9a441",dark:"#5a4a3f",rub:"#f2b25a",mint:"#6fd0b4"}).map(([x,E])=>[x,pi(E)])),m=pi("#29c3e6"),f=pi("#8deaf2"),u=pi("#3fb8c4"),_=([x,E,S,d,y,P,C],k)=>{let X=P*Math.PI/180,I=Math.cos(X),H=Math.sin(X),q=(K,G)=>[E-e+K*I-G*H,S-n+K*H+G*I],z=(K,G,rt,xt)=>{let Xt=G.reduce((Yt,te)=>[Yt[0]+te[0]/G.length,Yt[1]+te[1]/G.length],[0,0]);G.forEach((Yt,te)=>K.cap([Xt,Yt,G[(te+1)%G.length]],rt,xt))},U=(K,G,rt,xt)=>[q(K-rt/2,G-xt/2),q(K+rt/2,G-xt/2),q(K+rt/2,G+xt/2),q(K-rt/2,G+xt/2)],$=(K,G,rt,xt,Xt,Yt,te,he)=>{let Se=U(K,G,rt,xt);r.ring(Se,Xt,Yt,te),r.cap(Se,Yt,he||te)},O=(K,G,rt,xt,Xt,Yt)=>r.cap(U(K,G,rt,xt),Xt,Yt),V=(K,G,rt,xt=rt,Xt=h)=>Array.from({length:Xt},(Yt,te)=>q(K+Math.cos(te/Xt*6.283)*rt,G+Math.sin(te/Xt*6.283)*xt)),Z=(K,G,rt,xt,Xt,Yt,te)=>r.cap(V(K,G,rt,Yt,te),xt,Xt),st=(K,G,rt,xt,Xt,Yt,te,he=6)=>{let Se=V(K,G,rt,rt,he);r.ring(Se,xt,Xt,Yt),r.cap(Se,Xt,te||Yt)},vt=(K,G,rt,xt,Xt,Yt,te=6)=>{let he=V(K,G,rt,rt,te),Se=q(K,G);he.forEach((be,ye)=>{let wt=he[(ye+1)%te],Ft=r.p.length/3,D=(be[0]+wt[0])/2-Se[0],At=(be[1]+wt[1])/2-Se[1],Dt=Math.hypot(D,At),Wt=ye%2?1:.88;r.p.push(be[0],xt,be[1],wt[0],xt,wt[1],Se[0],Xt,Se[1]);for(let _t=0;_t<3;_t++)r.n.push(D/Dt*.6,.8,At/Dt*.6),r.c.push(...Yt.map(St=>St*Wt)),r.u.push(0,0);r.i.push(Ft,Ft+2,Ft+1)})},W=(K,G,rt)=>{vt(K,G,1.05,1.5,2.2,rt,6),$(K,G,.14,.14,.3,1.6,c.white)},at=(K,G)=>$(K,G,.6,1.5,.4,.75,c.white),ft=(K,G,rt,xt)=>$(K,G,.22,.22,0,rt,xt),Ct=(K,G,rt,xt,Xt,Yt,te=.24)=>{O(K,G-xt/2,rt,te,Xt,Yt),O(K,G+xt/2,rt,te,Xt,Yt),O(K-rt/2,G,te,xt,Xt,Yt),O(K+rt/2,G,te,xt,Xt,Yt)},Mt=(K,G,rt)=>{for(let xt of[-1,1])$(0,xt*G/2,K,.12,.2,.95,rt),$(xt*K/2,0,.12,G,.2,.95,rt)},Lt=(K,G,rt)=>{let xt=s?16:28;return Array.from({length:xt},(Xt,Yt)=>{let te=Yt/xt*6.283,he=1+.16*Math.sin(2*te+k)+.09*Math.sin(3*te+k*2);return q(Math.cos(te)*K/2*he*rt,Math.sin(te)*G/2*he*rt)})},Zt=(K,G)=>{let rt=K?xt=>V(0,0,d/2*xt,y/2*xt,s?16:28):xt=>Lt(d,y,xt);r.ring(rt(1.12),0,.42,G),z(r,rt(1.12),.42,G),z(a,rt(.94),.5,m),z(a,rt(.98),.46,f)};if(x==="pool"||x==="poolr"){Zt(x==="poolr",x==="poolr"?c.wood:c.deck);let K=Math.max(2,Math.min(s?4:7,Math.round((d+y)/5)));for(let G=0;G<K;G++){let rt=(G+.5)/K*6.283+k,xt=Math.cos(rt)*d*.58,Xt=Math.sin(rt)*y*.58;W(xt,Xt,G%2?c.white:c.org),d>5&&(at(xt+.9,Xt),o.push([...q(Math.cos(rt+.4)*(d*.58+2),Math.sin(rt+.4)*(y*.58+2)),.62]))}l.push([...q(0,0),1.5])}else if(x==="pond"){Zt(0,c.stone),[[.15,.1],[-.2,-.15]].forEach(([K,G],rt)=>rt||d>5?st(K*d,G*y,.5,.5,.9,c.stone):vt(K*d,G*y,.5,.5,2.4,c.white,5));for(let K=0;K<3;K++)o.push([...q(Math.cos(K*2.1+k)*(d/2+1.6),Math.sin(K*2.1+k)*(y/2+1.6)),.55])}else if(x==="ten"||x==="bad"){let K=d<y,G=Math.max(d,y),rt=Math.min(d,y),xt=(ye,wt,Ft,D,At,Dt)=>K?O(wt,ye,D,Ft,At,Dt):O(ye,wt,Ft,D,At,Dt),Xt=x==="ten"?c.green:k%3?c.mint:c.rub,Yt=x==="ten"?c.blue:k%3?c.navy:c.red;$(0,0,d,y,0,.3,Xt);let te=G*.72,he=rt*.66;xt(0,0,te,he,.36,Yt);let Se=(ye,wt,Ft,D)=>xt(ye,wt,Ft,D,.42,c.white),be=Math.min(.26,rt*.06);Se(0,he/2,te,be),Se(0,-he/2,te,be),Se(te/2,0,be,he),Se(-te/2,0,be,he),rt>3&&(Se(0,he*.37,te,be*.8),Se(0,-he*.37,te,be*.8),Se(te*.26,0,be*.8,he*.74),Se(-te*.26,0,be*.8,he*.74),Se(0,0,te*.52,be*.8)),K?$(0,0,he*1.08,.12,.3,1.05,c.white):$(0,0,.12,he*1.08,.3,1.05,c.white),x==="ten"&&!s&&Mt(d,y,c.hedge)}else if(x==="bas"){let K=d<y,G=Math.max(d,y),rt=Math.min(d,y),xt=(Yt,te)=>K?[te,Yt]:[Yt,te],Xt=(Yt,te)=>K?[te,Yt]:[Yt,te];$(0,0,d,y,0,.3,c.mint),O(0,0,...Xt(G*.9,rt*.86),.35,c.org),Ct(0,0,...Xt(G*.86,rt*.8),.42,c.white),O(0,0,...Xt(.22,rt*.8),.42,c.white),Z(0,0,rt*.17,.42,c.white,rt*.17,12),Z(0,0,rt*.13,.46,c.red,rt*.13,12);for(let Yt of[-1,1])O(...xt(Yt*G*.35,0),...Xt(G*.16,rt*.32),.4,c.red),$(...xt(Yt*G*.44,0),.2,.2,.3,2.3,c.white),$(...xt(Yt*G*.42,0),...Xt(.15,1.3),2,2.9,c.white)}else if(x==="foot"){$(0,0,d,y,0,.3,c.grass2);let K=d<y,G=Math.max(d,y),rt=Math.min(d,y);for(let xt=0;xt<6;xt+=2){let Xt=-G/2+(xt+.5)*G/6;K?O(0,Xt,d,G/6,.34,c.grass):O(Xt,0,G/6,y,.34,c.grass)}Ct(0,0,d*.92,y*.9,.4,c.white,.28),K?O(0,0,d*.92,.28,.4,c.white):O(0,0,.28,y*.9,.4,c.white),Z(0,0,rt*.17,.4,c.white,rt*.17,14),Z(0,0,rt*.13,.44,c.grass2,rt*.13,14);for(let xt of[-1,1])K?$(0,xt*G*.46,rt*.3,.3,.3,1.5,c.white):$(xt*G*.46,0,.3,rt*.3,.3,1.5,c.white);s||Mt(d,y,c.hedge)}else if(x==="play"){let K=Math.min(d,y);z(r,Lt(d,y,1),.3,c.rub),z(r,Lt(d,y,.66),.36,c.sky),Z(-d*.24,y*.2,K*.16,.42,c.pink,K*.16,8),Z(d*.25,-y*.2,K*.14,.42,c.yel,K*.14,8);let G=Math.min(1.25,Math.max(.7,K/7));for(let xt of[-1,1])st(xt*1.3*G,0,.75*G,.3,2.4*G,xt<0?c.red:c.yel),vt(xt*1.3*G,0,1.05*G,2.4*G,3.7*G,xt<0?c.blue:c.red);$(0,0,2.2*G,.5*G,1.5*G,1.9*G,c.wood);let rt=[q(1.6*G,.6*G),q(1*G,.6*G),q(1*G,3*G),q(1.6*G,3*G)];r.quad([rt[0][0],1.9*G,rt[0][1]],[rt[1][0],1.9*G,rt[1][1]],[rt[2][0],.4,rt[2][1]],[rt[3][0],.4,rt[3][1]],[0,1,0],[0,0,0,0,0,0,0,0],c.sky),K>5&&(st(-d*.28,-y*.18,.9,.3,.8,c.pur,c.pink),vt(d*.28,y*.2,.9,.3,1.7,c.mint,6))}else if(x==="splash")z(r,Lt(d,y,1),.3,c.rub),z(a,Lt(d,y,.8),.42,f),Z(d*.15,0,Math.min(d,y)*.2,.5,c.sky,Math.min(d,y)*.2,8),[c.red,c.yel,c.pur].forEach((K,G)=>{let rt=(G-1)*d*.24,xt=(G%2-.5)*y*.3;ft(rt,xt,2,c.white),vt(rt,xt,1,1.9,2.7,K,6)});else if(x==="lawn"||x==="gard"){if(z(r,Lt(d,y,1),.24,c.stone),z(r,Lt(d,y,.88),.3,c.grass),x==="gard")O(0,0,d*.8,.8,.36,c.stone),O(0,0,.8,y*.8,.36,c.stone),Z(0,0,Math.min(d,y)*.2,.4,c.stone,void 0,10),[c.pink,c.yel,c.pur,c.red].forEach((K,G)=>Z((G%2?.22:-.22)*d,(G>1?.22:-.22)*y,Math.min(d,y)*.1,.42,K,void 0,7));else if([c.pink,c.yel].forEach((K,G)=>Z((G?.24:-.24)*d,(G?-.2:.2)*y,Math.min(d,y)*.13,.4,K,void 0,7)),C.includes("BBQ"))for(let K=0;K<6;K++){let G=(K%3-1)*d*.24,rt=(K>2?.2:-.2)*y;$(G,rt,1.5,.8,.3,1,c.wood),K%2&&W(G,rt,c.white)}}else if(x==="plaza"||x==="clock"||x==="bloom"||x==="gazebo"||x==="light"){let K=Math.min(d,y)/2;if(Z(0,0,K,.26,c.stone),Z(0,0,K*.8,.32,x==="bloom"?c.pink:x==="clock"?c.sky:c.rub),Z(0,0,K*.62,.38,c.stone),Z(0,0,K*.36,.44,x==="plaza"?f:c.grass),x==="plaza"&&K>2.4){a.cap(V(0,0,K*.33,K*.33,10),.56,m),vt(0,0,.45,.5,2.6,c.white,5);for(let G=0;G<6;G++)$(Math.cos(G*1.047)*K*.72,Math.sin(G*1.047)*K*.72,.9,.4,.3,.75,c.wood)}if(x==="gazebo"){for(let G=0;G<4;G++)ft((G%2-.5)*2,((G>>1)-.5)*2,2.2,c.wood);vt(0,0,2.1,2.1,3.7,c.red,6)}if(x==="clock"){$(0,0,2.2,2.2,.4,9,pi("#f3e6cf")),$(0,0,2.7,2.7,9,11.6,pi("#e8d3ae"));for(let G of[-1,1])$(G*1.4,0,.1,1.7,9.5,11.2,c.white),$(0,G*1.4,1.7,.1,9.5,11.2,c.white);vt(0,0,2.2,11.6,15.6,pi("#a5523c"),4),l.push([...q(0,0),11])}if(x==="light"){for(let G=0;G<5;G++)st(0,0,1.7-G*.16,.4+G*2,2.4+G*2,G%2?c.white:c.red,c.white,10);st(0,0,1.5,10.4,10.8,c.white,c.white,10),st(0,0,.8,10.8,12.2,c.yel,c.yel,8),vt(0,0,1.25,12.2,13.7,c.red,8),l.push([...q(0,0),11.6])}if(x==="bloom")for(let G=0;G<5;G++){let rt=G*1.257,xt=Math.cos(rt)*K*.5,Xt=Math.sin(rt)*K*.5;ft(xt,Xt,2.6,c.white),vt(xt,Xt,1.2,3.3,2.4,c.pink,7)}}else if(x==="yoga"){Zt(1,c.deck),$(0,0,d*.4,y*.36,.5,.8,c.wood);for(let K=0;K<6;K++){let G=K*1.047;ft(Math.cos(G)*d*.15,Math.sin(G)*d*.15,2.7,c.white)}vt(0,0,d*.23,2.6,4.6,pi("#f2d9a8"),s?8:12),$(d*.34,0,d*.34,.9,.5,.75,c.wood);for(let K=0;K<5;K++)W(Math.cos(K*1.26+.6)*d*.58,Math.sin(K*1.26+.6)*y*.58,K%2?c.gold:c.white),o.push([...q(Math.cos(K*1.26)*d*.72,Math.sin(K*1.26)*y*.72),.62]);l.push([...q(0,0),3])}else if(x==="jap"){Zt(0,pi("#a9b59a"));for(let K=0;K<6;K++){let G=(K-2.5)*d*.19,rt=.7+1.7*Math.sin((K+.5)/6*3.14);$(G,0,d*.2,1.5,rt-.35,rt,c.red);for(let xt of[-1,1])$(G,xt*.75,d*.2,.16,rt,rt+.55,c.red)}$(-d*.1,y*.3,1.9,1.9,.5,1.9,pi("#f5e9d6")),vt(-d*.1,y*.3,2,1.9,3.1,c.dark,4);for(let K=0;K<7;K++){let G=K*.9,rt=Math.cos(G)*d*.66,xt=Math.sin(G)*y*.62;ft(rt,xt,1.5,c.dark),vt(rt,xt,1.35,1.2,2.9,c.pink,7),vt(rt,xt,1,2.1,3.5,pi("#ffb3c8"),7)}l.push([...q(0,0),2])}else if(x==="eiffel"){$(0,0,d,y,0,.3,c.stone),Ct(0,0,d*.86,y*.8,.36,c.gold,.35),O(0,0,d*.4,y*.5,.36,c.rub);let K=c.dark,G=y*.3;for(let rt of[-1,1])for(let xt of[-1,1])for(let Xt=0;Xt<4;Xt++)$(rt*G*(.5-Xt*.1),xt*G*(.5-Xt*.1),.55,.55,.3+Xt*1.5,1.9+Xt*1.5,K);$(0,0,G,G,3,3.4,K),$(0,0,G*.6,G*.6,6.1,6.5,K),vt(0,0,G*.32,6.5,13.5,K,4);for(let rt of[-1,1])for(let xt=0;xt<4;xt++)$((xt-1.5)*d*.24,rt*y*.46,d*.16,.7,.3,1.1,c.hedge);l.push([...q(0,0),7])}else if(x==="gym"){$(0,0,d,y,0,.28,c.stone),O(0,0,d*.92,y*.82,.33,c.org);let K=d<y,G=Math.max(d,y),rt=Math.max(2,Math.round(G/3));for(let xt=0;xt<rt;xt++){let Xt=((xt+.5)/rt-.5)*G*.9,Yt=K?[0,Xt]:[Xt,0],te=Yt[0],he=Yt[1];ft(te-.6,he,1.9,c.yel),ft(te+.6,he,1.9,c.yel),$(te,he,1.4,.2,1.8,2,c.red)}}else if(x==="bbq"){z(r,Lt(d,y,1),.26,c.stone);for(let K=0;K<4;K++){let G=(K%2-.5)*d*.5,rt=((K>>1)-.5)*y*.5;$(G,rt,1.5,.9,.3,1,c.wood),W(G,rt,K%2?c.white:c.org)}}else if(x==="petal"){z(r,Lt(d,y,1.05),.24,c.stone),z(r,Lt(d,y,.92),.3,c.grass);for(let K=0;K<6;K++){let G=K*1.047,rt=Math.cos(G)*d*.24,xt=Math.sin(G)*y*.24;ft(rt,xt,3.2,c.white),vt(rt,xt,2.1,4.2,3,c.white,9)}Z(0,0,2.4,.4,c.rub)}};for(let x=0;x<i.length;x++)_(i[x],x),Ce()&&await jt();let b=(x,E)=>{let S=new ve(x.build(),E);return S.receiveShadow=!s,S},g=new on({vertexColors:!0,side:je,emissive:16767392,emissiveIntensity:0}),p=new on({vertexColors:!0,side:je,emissive:1620188,emissiveIntensity:.12}),M=b(r,g),v=b(a,p);return M.castShadow=!0,{meshes:[M,v],palms:o,lamps:l,night:[[p,"emissiveIntensity",.12,1],[g,"emissiveIntensity",0,.16]]}}var yd=19,en=()=>(yd=yd*16807%2147483647)/2147483647,Vh=i=>{let t=new de(i);return[t.r,t.g,t.b]},Hs=1024,Ur=1696,Li={A:[0,320],M:[320,80],N:[400,80],S:[480,352],X:[832,352],V:[1184,208],E:[1392,144],R:[1536,160]},ec=(i,t)=>1-(Li[i][0]+Li[i][1]*(1-t))/Ur,Gh=null;function vd(i){if(Gh)return Gh;let t=i?.5:1,e=g=>{let p=document.createElement("canvas");p.width=Hs*g,p.height=Ur*g;let M=p.getContext("2d");return M.scale(g,g),[p,M]},[n,s]=e(t),[r,a]=e(t),[o,l]=e(t*.5),[h,c]=e(i?1/Hs:.5);s.fillStyle="#fff",s.fillRect(0,0,Hs,Ur),c.fillStyle="#00e600",c.fillRect(0,0,Hs,Ur),l.fillStyle="#05070c",l.fillRect(0,0,Hs,Ur),a.fillStyle="#05070c",a.fillRect(0,0,Hs,Ur);for(let g of["A","S","X","V","E"]){let[p,M]=Li[g],v=a.createLinearGradient(0,p+M,0,p);v.addColorStop(0,"#5c3c16"),v.addColorStop(.35,"#2c1d0c"),v.addColorStop(1,"#0c0a0c"),a.fillStyle=v,a.fillRect(0,p,Hs,M)}let m=["#ffd98c","#ffc769","#ffe9bd","#ffbf5c","#f6d9a4"],f=(g,p,M,v,x=.42,E)=>{s.save(),s.beginPath(),E?(s.moveTo(g,p+v),s.lineTo(g,p+M/2),s.arc(g+M/2,p+M/2,M/2,Math.PI,0),s.lineTo(g+M,p+v),s.closePath()):s.rect(g,p,M,v),s.lineWidth=4,s.strokeStyle="#fdfbf6",s.stroke();let S=s.createLinearGradient(g,p,g+M,p+v);if(S.addColorStop(0,"#4a5f6e"),S.addColorStop(.5,"#8fa9b8"),S.addColorStop(.56,"#50677a"),S.addColorStop(1,"#2c3a46"),s.fillStyle=S,s.fill(),s.clip(),s.fillStyle="rgba(255,255,255,.75)",s.fillRect(g+M/2-.8,p,1.6,v),s.fillRect(g,p+v*.34,M,1.4),s.restore(),c.fillStyle="#003000",c.fillRect(g,p,M,v),en()<x){let d=m[en()*5|0];a.fillStyle=d,a.fillRect(g,p,M,v),a.fillStyle="rgba(40,24,6,.55)",a.fillRect(g+M/2-1,p,2,v),en()<.35&&(l.fillStyle="#8c6c3e",l.fillRect(g,p,M,v))}else a.fillStyle="#141a26",a.fillRect(g,p,M,v)},u=(g,p,M,v=5,x=.2)=>{s.fillStyle="#fffdf8",s.fillRect(g,p,M,v),s.fillStyle=`rgba(40,34,26,${x})`,s.fillRect(g,p+v,M,3.5)},_=(g,p,M,v)=>{s.fillStyle="rgba(70,64,56,.28)",s.fillRect(g,p,M,v),s.fillStyle="#fffdf7",s.fillRect(g,p,M,2.5),s.fillRect(g,p+v-2.5,M,2.5);for(let x=2;x<M;x+=6)s.fillRect(g+x,p,2.2,v)};for(let g=0;g<8;g++){let p=g*128,M=g%4;{let v=Li.A[0];s.fillStyle=["#ffffff","#f7f2e9","#fbf8f2","#f2ede4"][M],s.fillRect(p,v,128,320),s.fillStyle="rgba(70,60,48,.3)",s.fillRect(p,v,2,320),s.fillStyle="rgba(255,255,255,.9)",s.fillRect(p+3,v,7,320),s.fillRect(p+118,v,7,320),u(p,v,128,8,.3);for(let x of[86,168,246])u(p,v+x,128,5);M===1?(f(p+22,v+24,84,54,.5),f(p+22,v+104,84,56,.5),_(p+16,v+150,96,17)):M===3?(f(p+40,v+22,48,58,.5,1),f(p+40,v+102,48,60,.5,1),_(p+30,v+150,68,17)):(f(p+20,v+24,34,54),f(p+74,v+24,34,54),f(p+20,v+104,34,56),f(p+74,v+104,34,56),_(p+14,v+150,46,17),_(p+68,v+150,46,17)),f(p+20,v+184,34,54),f(p+74,v+184,34,54),s.fillStyle="#d9d0c0",s.fillRect(p+2,v+251,124,69),f(p+14,v+262,52,56,.6),s.fillStyle=M%2?"#5a4030":"#3f474d",s.fillRect(p+78,v+264,32,56),a.fillStyle="#ffdf9a",a.fillRect(p+70,v+262,5,9),a.fillRect(p+113,v+262,5,9)}for(let[v,x,E]of[["M","#566069","#434c54"],["N","#8f5f4b","#774c3b"]]){let S=Li[v][0],d=s.createLinearGradient(0,S,0,S+80);d.addColorStop(0,E),d.addColorStop(1,x),s.fillStyle=d,s.fillRect(p,S,128,80),s.fillStyle="rgba(0,0,0,.14)";for(let y=8;y<80;y+=9)s.fillRect(p,S+y,128,1.6);s.fillStyle="#e9e5dc",s.fillRect(p,S,128,4),s.fillStyle="rgba(20,20,20,.35)",s.fillRect(p,S,2,80);for(let y of M===1?[64]:[37,91])s.fillStyle="#f6f3ec",s.fillRect(p+y-15,S+20,30,54),f(p+y-9,S+30,18,40,.35)}{let v=Li.S[0],x=["#e9e3d8","#9c7360","#6f7276","#f4f1ea","#b08a72","#dcd6cb","#585c61","#c9a98c"][g];s.fillStyle=x,s.fillRect(p,v,128,352),s.fillStyle="rgba(0,0,0,.35)",s.fillRect(p,v,2,352);for(let S of[0,66,132,198,264])s.fillStyle="rgba(0,0,0,.28)",s.fillRect(p,v+S,128,4);for(let S of[14,80,146,212])if(f(p+14,v+S,M%2?100:60,46,.55),M%2===0){s.fillStyle="rgba(60,40,28,.55)";for(let d=0;d<6;d++)s.fillRect(p+84+d*6,v+S-4,3,54)}s.fillStyle="#2e3236",s.fillRect(p,v+268,128,84),f(p+8,v+296,112,54,.95);let E=["#c23b32","#e0a12c","#2f7d6b","#3b5f93","#b5482f","#7a4a8a","#d06a3a","#2f6f8f"][g];s.fillStyle=E,s.fillRect(p+10,v+276,108,15),a.fillStyle=E,a.fillRect(p+10,v+276,108,15),l.fillStyle=E,l.globalAlpha=.6,l.fillRect(p+10,v+276,108,15),l.globalAlpha=1}{let v=Li.X[0];s.fillStyle="#ffffff",s.fillRect(p,v,128,352),s.fillStyle="rgba(70,50,30,.35)",s.fillRect(p,v,2,352),u(p,v,128,10,.3);for(let x of[76,146,214])u(p,v+x,128,5);for(let x of[20,88,156])for(let E of M===2?[20,52,84]:[24,74])f(p+E,v+x,M===2?24:30,50,.5,1);_(p+12,v+130,104,15),s.fillStyle="#efe6d6",s.fillRect(p,v+222,128,130);for(let x of[12,70])f(p+x,v+238,46,112,.95,1)}{let v=Li.R[0];s.fillStyle=["#b9b5ab","#aaa79f","#c4bfb3","#b1aca2"][M],s.fillRect(p,v,128,160),s.strokeStyle="#ece8df",s.lineWidth=7,s.strokeRect(p+2,v+2,124,156),s.fillStyle="rgba(0,0,0,.25)",s.fillRect(p+24,v+74,58,62),s.fillStyle="#e4dfd4",s.fillRect(p+18,v+66,56,60),g%3===0&&(s.fillStyle="#6f9a55",s.fillRect(p+84,v+14,32,50)),s.fillStyle="#d7dde0",s.beginPath(),s.arc(p+100,v+104,11,0,7),s.fill(),s.fillStyle="#8d9296",s.fillRect(p+90,v+132,20,12),s.fillRect(p+24,v+22,22,13)}}for(let g=0;g<4;g++){let p=g*256;{let M=Li.V[0];s.fillStyle=["#ffffff","#faf6ee","#fdfbf6","#f5f0e6"][g],s.fillRect(p,M,256,208),u(p,M,256,7,.28),u(p,M+74,256),u(p,M+140,256);for(let v of[18,74,148,204])f(p+v,M+20,34,46),f(p+v,M+86,34,48);f(p+18,M+152,78,54,.6),f(p+160,M+152,78,54,.6),s.fillStyle="#4c3a2e",s.fillRect(p+112,M+150,32,58),s.fillStyle="#fff";for(let v of[104,146])s.fillRect(p+v,M+142,6,66);_(p+104,M+124,48,16),a.fillStyle="#ffdf9a",a.fillRect(p+98,M+156,5,9),a.fillRect(p+153,M+156,5,9)}{let M=Li.E[0];s.fillStyle="#fbf8f1",s.fillRect(p,M,256,144),u(p,M,256,5,.2),u(p,M+50,256,4,.12),u(p,M+98,256,4,.12);for(let v of[40,116,192])for(let x of[14,62,108])en()<.7&&f(p+v,M+x,24,30,.4)}}let b=(g,p)=>{let M=new Ei(g);return M.wrapS=Gi,p&&(M.colorSpace=ln),M.anisotropy=8,M};return Gh={map:b(n,1),rough:b(h),lit:b(r,1),dim:b(o,1)}}var Rx={"san-ho":{w:["#ffffff","#f8f6f2","#f3f4f4"],m:"M",r:["#59646d","#4d5860"]},"ngoc-trai":{w:["#ffffff","#faf7f0"],m:"M",r:["#4b5660","#566069"]},"hai-au":{w:["#f6e3d2","#f3d8c4","#f8ebdd"],m:"N",r:["#8f5f4b","#7f5342"]},"dao-dua":{w:["#f2e2c8","#eed9b8","#f6ead6"],m:"N",r:["#96644c","#85573f"]},"co-xanh":{w:["#f9f2e2","#f4ead4","#fbf7ec"],m:"M",r:["#5d6870","#6b7478"]},"cha-la":{w:["#f7efe0","#fbf6ec","#f0e4cf"],m:"N",r:["#8c6450","#a07058"]},"sao-bien":{w:["#fbf6ea","#f3ecdc","#ffffff"],m:"M",r:["#55616b","#64707a"]},"kinh-do":{w:["#f5ecd8","#efe2c6","#faf4e6"],m:"M",r:["#4a545c","#566068"]},"pho-bien":{w:["#ffffff","#f6f1e6"],m:"M",r:["#59646d"]},kt:{w:["#f6e6d2","#ecd5ba","#fbf1e2","#e2c8aa"],s:"S",h:6.5},lhk:{w:["#fbf1dc","#f6e7ca","#fff8ea"],m:"M",r:["#4d565e","#5a646c"]},ven:{w:["#f3d27a","#e9a06c","#f4e7c8","#a9cfe0","#e7b9a4","#f0c987","#c9dcc4","#f6efe0","#d98f78","#9fc1d9"],s:"X",h:6.4},"vinh-xanh":{w:["#ffffff","#faf7f0","#f4f1ea"],m:"M",r:["#5a656e","#6a747c"]},"dao-ngoc":{lw:3.3,ld:4.6,w:["#fbf6ea","#ffffff","#f3ecdc"],m:"M",r:["#5b6a78","#6d7a86"]},"vinh-tay":{w:["#f5e3b8","#f0d8a4","#f8eccf"],m:"M",r:["#4f5a62"]},"thoi-dai":{w:["#f3dcae","#efe0c0","#f7ead0"],m:"N",r:["#85573f","#96644c"]},"anh-duong":{w:["#ffffff","#f2efe9","#e9e2d6","#dfe3e5"],m:"M",f:1,h:5.5,r:["#454f57","#525c64"]},"thien-duong":{w:["#ffffff","#efe9df","#e6ddcf","#f6f3ee"],m:"M",f:1,h:5.5,r:["#4b555d"]},bien:{w:["#ffffff","#eef1f2","#e4e0d8","#f4efe6"],m:"M",f:1,h:5.3,r:["#4b555d"]},"fullton-edition":{w:["#efe8dc","#e3d8c8","#f7f2ea"],m:"M",r:["#4a4f54","#5a5f64"]},"fullton-regal":{w:["#e9dfce","#f3ecdf","#dccfbb"],m:"M",r:["#4c443e","#5d544c"]}};async function Md(i,t,e,n){let s=new Qe,r=new Qe,a=Rx[i],o=a.w.map(Vh),l=(a.r||["#555"]).map(Vh),h=e?3:1,c=(_,b,g,p,M,v,x,E,S,d,y,P)=>{if(s.quad(_,b,g,p,M,[x,ec(v,S),E,ec(v,S),E,ec(v,d),x,ec(v,d)],y),P){let C=s.c.length;for(let k=C-12;k<C-6;k++)s.c[k]*=P}},m=(_,b,g,p,M)=>{let v=r.p.length/3;for(let x of[_,b,g])r.p.push(...x),r.n.push(...p),r.c.push(...M),r.u.push(0,0);r.i.push(v,v+1,v+2)},f=([_,b,g,p,M,v,x])=>{let E=M*Math.PI/180,S=Math.cos(E),d=Math.sin(E),y=-d,P=S,C=_-nn,k=b-sn,X=v&&x,I=(H,q,z)=>[C+S*H+y*q,z,k+d*H+P*q];[[v,1],[x,-1]].forEach(([H,q])=>{if(!H)return;let z=a.s?.55:.75,U=q*(p/2-z),$=X?0:-q*(p/2-.5),O=[y*q,0,P*q],V=[-y*q,0,-P*q],Z=H.reduce((at,ft)=>at+ft[1],0),st=(at,ft,Ct,Mt,Lt,Zt=Ct)=>q>0?[I(at,Ct,Mt),I(ft,Ct,Mt),I(ft,Zt,Lt),I(at,Zt,Lt)]:[I(ft,Ct,Mt),I(at,Ct,Mt),I(at,Zt,Lt),I(ft,Zt,Lt)],vt=-g/2;H.forEach(([at,ft])=>{let Ct=ft*g/Z,Mt=vt;if(vt+=Ct,at===0||a.s){let Lt=a.s==="X"?2.5:a.s?2:i==="kinh-do"?2.3:2.03,Zt=Math.max(1,Math.round(Ct/Lt)),K=Ct/Zt,G=a.h||(i==="kinh-do"?5.3:4.9);for(let rt=0;rt<Zt;rt+=h){let xt=Math.min(h,Zt-rt),Xt=Mt+rt*K,Yt=Xt+xt*K,te=G+(a.s?(en()*3|0)*.45-.4:(rt%7===3||rt===0||rt+xt>=Zt?.32:0)+(en()-.5)*.16),he=o[a.s==="X"?(rt/2|0)*7%o.length:en()*o.length|0],Se=.93+en()*.1,be=he.map(At=>Math.min(1,At*Se)),ye=en()*8|0,wt=a.s||"A";c(...st(Xt,Yt,U,.1,te),O,wt,ye/8,(ye+xt)/8,0,1,be,.7),X||c(...st(Yt,Xt,$,.1,te),V,wt,ye/8,(ye+xt)/8,0,1,be,.7);let Ft=U,D=te;if(!a.s&&!a.f){Ft=U-q*.62,D=te+1.2;let At=[y*q*.88,.47,P*q*.88];c(...st(Xt,Yt,U,te,D,Ft),At,a.m,ye/8,(ye+xt)/8,0,1,[1,1,1])}if(c(...st(Xt,Yt,Ft,D,D,$),[0,1,0],"R",ye/8,(ye+xt)/8,0,1,[1,1,1]),!e&&!a.s&&en()<.3){let At=(Xt+Yt)/2,Dt=$+(Ft-$)*.35,Wt=D+.75,_t=.42,St=[[At-_t,Dt-_t],[At+_t,Dt-_t],[At+_t,Dt+_t],[At-_t,Dt+_t]].map(Ut=>{let Qt=I(Ut[0],Ut[1],0);return[Qt[0],Qt[2]]});r.ring(St,D,Wt,[.86,.84,.8]),r.cap(St,Wt,[.62,.6,.57])}for(let[At,Dt]of[[Xt,-1],[Yt,1]]){if(!(Dt<0&&rt===0)&&!(Dt>0&&rt+xt>=Zt))continue;let Wt=[S*Dt,0,d*Dt],_t=I(At,U,.1),St=I(At,$,.1),Ut=I(At,U,te),Qt=I(At,$,te),R=I(At,Ft,D),T=I(At,$,D),J=q*Dt>0;c(...J?[_t,St,Qt,Ut]:[St,_t,Ut,Qt],Wt,"E",0,.5,0,1,be,.72),D>te&&c(...J?[Ut,Qt,T,R]:[Qt,Ut,R,T],Wt,"E",0,.1,.9,1,[.5,.5,.52].map((Tt,dt)=>a.m==="N"?[.56,.4,.33][dt]:Tt))}}}else{let Lt=at===2,Zt=Math.max(1,Math.round(Ct/(Lt?4.9:6.2))),K=Ct/Zt,G=Math.min(Lt?3.9:5.3,K-.75),rt=Math.min(Lt?3.6:3.3,Math.abs(U-$)-.6);for(let xt=0;xt<Zt;xt++){let Xt=Mt+(xt+.5)*K,Yt=U-q*.25,te=Yt-q*rt,he=(Lt?4.3:4.15)+en()*.25;W(Xt,Yt,te,G,he,q,Lt)}}});function W(at,ft,Ct,Mt,Lt,Zt,K){let G=o[en()*o.length|0].map(J=>J*(.95+en()*.05)),rt=l[en()*l.length|0].map(J=>J*(.9+en()*.2)),xt=at-Mt/2,Xt=at+Mt/2,Yt=(en()*4|0)/4,te=[S,0,d],he=[-S,0,-d];c(...st(xt,Xt,ft,.1,Lt),O,"V",Yt,Yt+.25,0,1,G,.74),c(...st(Xt,xt,Ct,.1,Lt),V,"E",Yt,Yt+.25,0,1,G,.7);for(let[J,Tt,dt]of[[xt,-1,he],[Xt,1,te]])c(...Zt*Tt>0?[I(J,ft,.1),I(J,Ct,.1),I(J,Ct,Lt),I(J,ft,Lt)]:[I(J,Ct,.1),I(J,ft,.1),I(J,ft,Lt),I(J,Ct,Lt)],dt,"E",.3,.5,0,1,G,.7);let Se=.22,be=Lt+(K?1.7:1.55),ye=Math.abs(ft-Ct)/2,wt=(ft+Ct)/2,Ft=Math.max(.25,Mt/2-ye*.8),D=I(xt-Se,ft+Zt*Se,Lt),At=I(Xt+Se,ft+Zt*Se,Lt),Dt=I(Xt+Se,Ct-Zt*Se,Lt),Wt=I(xt-Se,Ct-Zt*Se,Lt),_t=I(at-Ft,wt,be),St=I(at+Ft,wt,be),Ut=ye/Math.hypot(ye,be-Lt),Qt=[y*Zt*.75,.66,P*Zt*.75],R=[-y*Zt*.75,.66,-P*Zt*.75],T=(J,Tt,dt,bt,Rt)=>r.quad(...Zt>0?[J,Tt,dt,bt]:[Tt,J,bt,dt],Rt,[0,0,0,0,0,0,0,0],rt);if(T(D,At,St,_t,Qt),T(Dt,Wt,_t,St,R),Zt>0?(m(At,Dt,St,[S*.75,.66,d*.75],rt),m(Wt,D,_t,[-S*.75,.66,-d*.75],rt)):(m(Dt,At,St,[S*.75,.66,d*.75],rt),m(D,Wt,_t,[-S*.75,.66,-d*.75],rt)),!e){let Tt=ft+Zt*.32,dt=Lt+.25,bt=G.map(mt=>Math.min(1,mt*1.03));c(...st(at-.75,at+.75,Tt,.1,dt),O,"V",Yt+.0977,Yt+.1523,0,1,bt,.8);for(let mt of[-1,1]){let Pt=at+mt*.75;c(...Zt*mt>0?[I(Pt,Tt,.1),I(Pt,ft,.1),I(Pt,ft,dt),I(Pt,Tt,dt)]:[I(Pt,ft,.1),I(Pt,Tt,.1),I(Pt,Tt,dt),I(Pt,ft,dt)],mt>0?te:he,"E",.02,.08,.5,.8,bt)}let Rt=I(at-.75-.1,Tt,dt),lt=I(at+.75+.1,Tt,dt),pt=I(at,Tt,dt+.75),zt=I(at,wt,dt+.75),kt=I(at-.75-.1,ft-Zt*.5,dt),F=I(at+.75+.1,ft-Zt*.5,dt);Zt>0?m(Rt,lt,pt,O,bt):m(lt,Rt,pt,O,bt),T(lt,F,zt,pt,[S*.6,.8,d*.6]),T(kt,Rt,pt,zt,[-S*.6,.8,-d*.6])}}})};for(let _ of t)f(_),Ce()&&await jt();let u=([_,b,g])=>{let p=g*Math.PI/180,M=Math.cos(p),v=Math.sin(p),x=-v,E=M,S=_-nn,d=b-sn,y=a.lw||4.3,P=a.ld||3.7,C=4.2+en()*.3,k=o[en()*o.length|0],X=l[en()*l.length|0].map(W=>W*(.9+en()*.2)),I=(W,at,ft)=>[S+M*W+x*at,ft,d+v*W+E*at],H=(en()*4|0)/4,q=[[-y/2,P/2],[y/2,P/2],[y/2,-P/2],[-y/2,-P/2]],z=[[x,0,E],[M,0,v],[-x,0,-E],[-M,0,-v]];for(let W=0;W<4;W++){let at=q[W],ft=q[(W+1)%4];c(I(...at,.1),I(...ft,.1),I(...ft,C),I(...at,C),z[W],W%2?"E":"V",H,H+.25,0,1,k,.74)}let U=.25,$=C+1.8,O=.5,V=q.map(([W,at])=>I(W+Math.sign(W)*U,at+Math.sign(at)*U,C)),Z=I(-O,0,$),st=I(O,0,$),vt=[0,0,0,0,0,0,0,0];if(r.quad(V[0],V[1],st,Z,[x*.7,.7,E*.7],vt,X),r.quad(V[2],V[3],Z,st,[-x*.7,.7,-E*.7],vt,X),m(V[1],V[2],st,[M*.7,.7,v*.7],X),m(V[3],V[0],Z,[-M*.7,.7,-v*.7],X),!e&&!a.lw){let W=(ft,Ct,Mt,Lt)=>[[ft,Lt],[Ct,Lt],[Ct,Mt],[ft,Mt]].map(Zt=>{let K=I(Zt[0],Zt[1],0);return[K[0],K[2]]}),at=W(y/2,y/2+1.1,-P/2+.3,P/2-.6);r.ring(at,.1,1.9,k),r.cap(at,1.9,[.8,.78,.73])}};for(let _ of n||[])u(_),Ce()&&await jt();return[s.build(),r.build()]}function Sd(i){let t=i.map(r=>[r[0]-nn,r[1]-sn]),e=new Qe,n=new Qe,s=t.reduce((r,a,o)=>{let l=t[(o+1)%t.length];return r+a[0]*l[1]-l[0]*a[1]},0);e.ring(t,0,5);{let r=e.p.length/3;t.forEach(a=>{e.p.push(a[0],5,a[1]),e.n.push(0,1,0),e.c.push(1,1,1),e.u.push(0,0)}),hs.triangulateShape(t.map(a=>new Kt(...a)),[]).forEach(a=>{let[o,l,h]=a.map(m=>t[m]),c=(l[1]-o[1])*(h[0]-o[0])-(l[0]-o[0])*(h[1]-o[1])>0;e.i.push(...(c?a:[a[0],a[2],a[1]]).map(m=>r+m))})}return t.forEach((r,a)=>{let o=t[(a+1)%t.length],l=o[0]-r[0],h=o[1]-r[1],c=Math.hypot(l,h),m=-h/c,f=l/c,u=s>0?1.5:-1.5;n.quad([r[0],.55,r[1]],[o[0],.55,o[1]],[o[0]+m*u,.55,o[1]+f*u],[r[0]+m*u,.55,r[1]+f*u],[0,1,0],[0,0,0,0,0,0,0,0],[1,1,1]),n.quad([r[0],.1,r[1]],[o[0],.1,o[1]],[o[0],2.2,o[1]],[r[0],2.2,r[1]],[m,0,f],[0,0,0,0,0,0,0,0],[1,1,1])}),[e.build(),n.build()]}function bd({S:i,low:t,night:e,mat:n,box:s},[r,a]){let o=a[0]-r[0],l=a[1]-r[1],h=Math.hypot(o,l),c=Math.atan2(l,o),m=o/h,f=l/h,u=3.5,_=2.9,b=3.85,g=new Qe,p={},M="#f0e8d8",v="#b5382f",x="#d3cab9",E=U=>p[U]||(p[U]=Vh(U)),S=(U,$)=>[r[0]+m*U-f*$-nn,r[1]+f*U+m*$-sn],d=U=>_+.7*Math.sin(Math.PI*Math.max(0,Math.min(1,U/h))),y=(U,$,O,V,Z,st,vt,W)=>s(g,g,...S(U,$),c,O,V,Z,st,E(vt),E(W||vt)),P=(U,$,O,V,Z)=>{let st=U.map(vt=>S(...vt));g.ring(st,$,O,E(V)),g.cap(st,O,E(Z||V))},C=(U,$,O,V=8)=>Array.from({length:V},(Z,st)=>[U+O*Math.cos((st+.5)/V*6.2832),$+O*Math.sin((st+.5)/V*6.2832)]),k=t?7:12,X=U=>d(h/2)+.9+(_+4.9-d(h/2)-.9)*(2*U/h-1)**2;for(let U=0;U<k;U++){let $=(U+.5)/k*h,O=d($),V=h/k+.06;y($,0,V,u*2,O-.7,O,v,x);for(let Z of[-1,1])y($,Z*(u-.12),V,.24,O,O+.6,M),y($,Z*(u+.05),V,.14,O-.5,O-.08,["#d8463a","#efb73a","#3d8cc0","#5aa75c","#e0793a"][U%5]),$>2&&$<h-2&&y($,Z*(u+.22),.1,.1,O,X($),v);U&&U<k-1&&y($,0,V*.72,1.7,O,O+.5,M,"#6f8f45")}y(h/2,0,1.5,3.2,0,_,x);let I=[],H=[];for(let U of[0,h]){for(let vt of[-1,1]){let W=vt*(b+1.4);y(U,W,3.5,3.5,0,_,M),y(U,W,2.8,2.8,_,_+5,v);for(let Ct of[-1,1])for(let Mt of[-1,1])y(U+Ct*1.25,W+Mt*1.25,.8,.8,_,_+5,M);for(let Ct of[-1,1])for(let[Mt,Lt,Zt,K]of[[U+Ct*1.42,W,.1,1],[U,W+Ct*1.42,1,.1]])y(Mt,Lt,Zt,K,_+.2,_+2.1,M),y(Mt+(Zt<K?Ct*.05:0),Lt+(Zt<K?0:Ct*.05),Zt*.64,K*.64,_+.2,_+1.9,"#3a4a52"),y(Mt,Lt,Zt,K*.9+.01,_+3.35,_+4.45,M);if(y(U,W,3.5,3.5,_+2.5,_+2.9,M),y(U,W,3.8,3.8,_+5,_+5.4,M),y(U,W,3.5,3.5,_+5.4,_+5.9,M,x),P(C(U,W,1.25),_+5.9,_+6.3,M),P(C(U,W,.98),_+6.3,_+7.7,v),P(C(U,W,1.22),_+7.7,_+8,M),P(C(U,W,.82),_+8,_+9.1,M),P(C(U,W,1.02),_+9.1,_+9.35,M),!t)for(let[Ct,Mt]of C(U,W,1.02))P(C(Ct,Mt,.16,4),_+6.3,_+7.7,M);let[at,ft]=S(U,W);I.push(new Ns(.92,t?8:14,t?4:7,0,6.2832,0,1.5708).scale(1,1.3,1).translate(at,_+9.35,ft)),H.push(new Dn(.13,1.9,5).translate(at,_+11.4,ft))}let $=t?8:16,O=Array.from({length:$+1},(vt,W)=>[b*Math.cos(Math.PI*W/$),_+.9+3.4*Math.sin(Math.PI*W/$)]),V=1.1,Z=[0,0,0,0,0,0,0,0],st=(vt,W,at)=>{let[ft,Ct]=S(vt,W);return[ft,at,Ct]};for(let vt=0;vt<$;vt++){let[W,at]=O[vt],[ft,Ct]=O[vt+1];for(let Lt of[-1,1])g.quad(st(U+Lt*V,W,at),st(U+Lt*V,ft,Ct),st(U+Lt*V,ft,_+5),st(U+Lt*V,W,_+5),[m*Lt,0,f*Lt],Z,E(v));let Mt=Math.hypot(W+ft,at+Ct-2*_-1.8)||1;g.quad(st(U-V,W,at),st(U-V,ft,Ct),st(U+V,ft,Ct),st(U+V,W,at),[f*(W+ft)/Mt,-(at+Ct-2*_-1.8)/Mt,-m*(W+ft)/Mt],Z,E("#8f2822"))}y(U,0,2.5,b*2,_+5,_+5.4,M);for(let vt of[-1,1])y(U+vt*1.1,0,.2,b*2,_+5.4,_+5.9,M)}let q=U=>Array.from({length:15},($,O)=>[h+1+U*Math.cos((O/14-.5)*Math.PI),U*Math.sin((O/14-.5)*Math.PI)]);P(q(5.2),0,_-.5,v),P(q(6.9),_-.5,_,M,x),g.ring(q(6.8).map(U=>S(...U)),_,_+.6,E(M)),q(6.4).forEach((U,$)=>$%2||P(C(...U,.3,6),0,_-.5,M)),y(-2.7,0,2.6,12.6,0,_,v,x),y(-3.9,0,.2,12.6,_,_+.6,M);for(let[U,$]of[[-2.7,6.3],[h+2.2,6.9]])for(let O of[-1,1])for(let V=0;V<5;V++)y(U,O*($+.35+V*.7),2,.74,0,_*(1-(V+1)/6),M);let z=(U,$,O)=>{let V=n(t,{roughness:.7,emissive:16758903,emissiveIntensity:0,...$}),Z=new ve(U,V);e.push([V,"emissiveIntensity",0,O]),Z.castShadow=Z.receiveShadow=!0,i.add(Z)};z(g.build(),{vertexColors:!0,side:je},.11),z(di(I),{color:2574187,roughness:.4},.03),z(di(H),{color:14727258},.3);for(let U of[-1,1])z(new Us(new ps(Array.from({length:13},($,O)=>{let V=O/12*h,[Z,st]=S(V,U*(u+.22));return new Y(Z,X(V),st)})),t?16:30,.15,5),{color:12595243},.1)}var nc=[[486.2,1247.9,85.1,10.2,157],[491.8,1261.2,85.2,9.7,157],[508.8,1300.9,84.8,9.6,157],[480.9,1235.5,85,8.5,157],[560.5,1216.1,62.4,10.3,158],[424.9,1305.1,63.7,9.7,157],[419.4,1291.8,63.6,9.7,157],[413.9,1278.6,63.3,9.7,157],[431.6,1318,61.5,9.9,157],[564.4,1230.4,58.3,9.7,157],[567.9,1244.8,54.4,10.1,157],[408.6,1266.2,63.8,8.3,157],[571.7,1258.7,49.8,9.9,157],[575.3,1272.8,45.8,9.7,157],[578.9,1286.9,41.6,9.9,156],[441.2,1329.2,50.3,9.1,159],[463.4,1337.1,22.9,9.7,155],[513.3,1315.8,85.7,9.7,157],[523.1,1327.4,77.5,9.7,158],[583,1301.2,34.9,9.7,158],[441.8,1342,19.1,4.9,158],[473.8,1343.5,26,4.9,159],[533.4,1333.8,65.8,4.9,158],[586.7,1311.9,36.3,4.9,157],[489,1295.2,52.4,4.9,158],[602.5,1241.3,119.5,9.7,83],[595.4,972.7,86.2,8.9,66],[444.1,854.5,74.6,9.9,67],[416.9,864.4,73,9.8,67],[570.7,981.1,81.7,8.6,67],[430.2,858.9,73.2,9.5,67],[558.5,986.2,81.8,8.5,67],[403.4,869.7,72.3,9.5,67],[546.5,991.3,81.7,8.4,67],[582.6,976,81.8,8.3,67],[580.4,1071.2,77.7,8.5,67],[625.9,1043,65.6,9.8,67],[616.5,1055.9,77.6,8.3,67],[390.4,873.8,72.2,7.9,67],[630.9,1123.2,43.2,8.5,67],[606.7,1133.4,43,8.5,67],[642.9,1118.4,43.6,8.3,67],[618.7,1128.3,43,8.3,67],[658.1,1118.1,32.9,10.3,67],[536.5,1000.3,40.2,7.7,67],[595.8,1140.1,38.1,8,67],[566.1,1070.3,38.1,7.7,67],[524.9,972.7,20.2,8,67],[577.2,1096.5,19.2,7.5,67],[650.1,1099.4,10.3,8.3,157],[640.7,1076.7,9.5,8.3,157],[557,1048.5,9.7,7.7,67],[545.8,1022.3,9.7,7.7,67],[457,847.8,71.6,9.1,64],[471,849,49.8,5.5,65],[537.1,826.5,55.2,6.1,68],[503.6,921.2,65.9,5.5,66],[513.6,915.7,67.3,8.5,66],[549.8,897.7,73.7,8.5,68],[561.1,893.8,72.4,6.7,69],[483.2,844.9,56.7,9.1,68],[495.3,840.4,56.3,9.1,68],[509.9,834.9,56.2,9.1,68],[522.7,830,56.1,9.1,68],[490.5,923.6,69.7,5.5,69],[523.4,1000.9,79.4,5.5,68],[557.4,1081.8,74.5,5.5,67],[394.3,1048.1,71.1,9.7,157],[405.8,1074.4,71.6,9.5,157],[400,1061.2,71.6,9.4,157],[376.8,1006.1,71.5,9.1,157],[323.6,881.4,71.8,9,157],[351.4,946.8,71.7,9,157],[329,894,71.4,9,157],[333.8,1089.2,64,9.7,157],[339.3,1102.7,63.5,9.7,157],[316.8,1049.5,63.7,9.6,157],[328,1076.1,63.5,9.6,157],[334.6,906.7,71,8.5,157],[322.3,1062.8,63.2,9.6,157],[410.8,1086.9,71.9,7.9,157],[371.3,994.1,71.5,7.9,157],[310.5,1034.5,63.5,8.9,157],[356.6,959,71.1,7.9,157],[361.4,970.6,71.4,7.8,157],[366.6,982.4,71.3,7.7,157],[286.3,974.4,60.7,8.9,157],[275.1,946.6,59.5,9,157],[280.2,959.4,60.1,8.8,157],[265.1,921.2,58.7,9,157],[260,908.4,57.9,9.1,157],[344.6,1115.1,63.7,8.3,157],[270.1,934.1,59.1,8.6,157],[305.3,1022.2,63.2,8,157],[300.6,1010.4,62.7,8,157],[296.4,998.3,61,8.1,157],[291.5,986.5,60.6,8,157],[337.3,937.2,52.3,5.4,157],[410.3,976.9,36.9,5,67],[396.1,943,36.9,4.9,67],[392.9,1035.2,26.4,5.2,157],[445.6,1060,30.4,4.5,67],[374.9,1042.9,13.3,5.2,157],[369.4,878,37.9,5.5,66],[433.2,1139.7,71.4,8.9,157],[450.6,1181,71.8,8.9,157],[461.5,1206.3,71.4,8.8,157],[456.1,1193.7,71.2,8.7,157],[417.9,1103.1,71.5,8.5,157],[372.5,1180.7,63.2,9.6,157],[377.8,1194.1,63.7,9.4,157],[466.5,1218.7,71.9,8.3,157],[384.7,1209,63.5,9.4,158],[395.3,1234.4,63.5,9.2,157],[422.9,1115.2,71.3,8.1,157],[427.9,1127.3,71.3,8.1,157],[366.7,1167.8,63.6,9.1,157],[389.8,1221.8,63.4,9.1,157],[361.5,1155.4,64,8.6,157],[356.8,1143.5,63.2,8.6,157],[400.2,1246.7,64.3,8.3,157],[351.7,1131.4,63.4,8.4,157],[436.6,1171.4,52.2,5.3,157],[463.1,1095.5,27.6,4.9,68],[497.8,1182.9,46.2,5.5,69],[713.2,881.6,60.9,10.4,157],[718.7,894.9,61,10.3,157],[780.8,1041.4,61,10.3,157],[730,921.3,61.1,10.3,157],[724.5,908.1,61,10.3,157],[735.6,934.7,61,10.2,157],[741.1,947.8,60.9,9.9,157],[747.9,963.4,60.3,9.7,157],[753.2,976.1,60.8,9.3,157],[758.4,988.4,60.7,9.2,157],[706.8,866.6,61,9.1,157],[837.2,1017.8,53.4,10.2,156],[763.6,1000.8,60.4,8.8,157],[786.1,1054.2,60.9,8.7,157],[830.6,1002.1,53.3,9.9,157],[791.3,1066.2,61,8.6,157],[804.3,939.4,53.1,9.8,157],[797.8,924,53,9.6,157],[825.2,989.4,53.1,9.4,158],[814.7,964.7,52.9,9.2,157],[809.4,952.3,52.9,9.1,157],[819.9,977,52.8,9.1,157],[842.6,1030.2,53.6,8.8,157],[847.7,1042.3,53.2,8.7,157],[795.9,1077.5,61.5,7.2,157],[852.7,1053.5,53.6,7.7,157],[693.6,928.8,81.7,3.5,67],[785.4,1023.2,37.7,6.1,157],[722.1,996,49.6,3.5,67],[752.3,1067.5,12.2,3.5,68],[757,1078.4,12.3,3.4,67],[738.5,783,48.4,8.5,159],[743.4,795.8,52.7,9.7,158],[748.5,808.9,50.3,5.5,159],[753.4,820.4,50.7,5.5,157],[757.7,831.1,50.5,9.7,158],[762.8,843.3,51.1,9.7,158],[770.5,855.7,52.6,9.1,160],[687.4,833.5,70.7,5.5,158],[697.4,843.6,60,4.9,157],[701.7,853.6,60.9,9.7,158],[668.2,874.9,34.7,5.5,68],[691.9,800.1,37.4,4.9,158],[892.4,1336.1,64.1,9.4,111],[879.9,1331.4,64,9.4,111],[867,1326.6,64.1,9.3,111],[918.3,1346.1,64,9.2,111],[828.4,1311.6,64.5,9.1,111],[931.1,1350.8,64.1,9.1,111],[905.6,1341.2,64,9.1,111],[877.3,1260.9,56.8,9.5,111],[902.8,1270.8,56.9,9.4,111],[890.1,1266.1,56.8,9.4,111],[941.7,1285.8,56.4,9.4,111],[864.5,1256.1,56.8,9.3,111],[954.3,1290.7,57.1,9.2,111],[851.7,1251.2,56.5,9.3,111],[961.8,1233.3,46.9,9.6,111],[943,1355.5,63.7,6.9,111],[884.7,1203.6,47.1,9.3,111],[974.5,1238.2,46.9,9.3,111],[910.2,1213.5,47,9.3,111],[948.8,1228.3,46.7,9.3,111],[936.1,1223.5,46.9,9.2,111],[897.5,1208.8,46.7,9.2,111],[923.2,1218.2,46.9,9.1,111],[817.2,1307.5,64.3,6.1,111],[971.2,1203.7,61.1,6.4,21],[965.9,1295.2,56.5,6.6,111],[985.9,1242.5,46.9,6.3,111],[915,1182.3,50.8,5.8,21],[856,1202.5,28.4,3.7,111],[872.9,1167.4,10.1,7.2,21],[882.3,1170.4,10.2,6.3,22],[863.6,1182.7,14.3,3.9,110],[681.2,1101.6,45.2,8.9,67],[716.9,1086.2,44.6,8.7,67],[728.8,1081.4,45.1,8.1,67],[648.4,924.5,38,8.9,67],[665.3,964.6,38,8.8,66],[612.8,939.5,37.9,8.8,68],[629.8,979.8,38.1,8.7,67],[669.6,1106.1,44.7,7.4,67],[660.5,919.3,38.2,8.5,67],[631.4,884.4,34.5,8.7,67],[595.7,899.4,34.6,8.6,67],[643.3,879.4,34.6,8.3,67],[617.9,984.7,37.9,7.5,67],[584.3,904.4,34.5,7.4,67],[701.9,1050.2,24.6,8.9,67],[582.4,867.9,24.8,8.6,67],[666.1,1065.3,24.3,8.7,67],[618.1,853,24.6,8.6,67],[713.6,1045.1,24.3,8.3,68],[630,848,24.7,8,68],[570.8,873,24.9,7.4,68],[673.6,950.7,19.2,8.5,69],[680.8,968.2,19.4,8.5,65],[604.7,953.2,19.1,7.5,68],[597.5,935.9,19.2,7.4,65],[656.8,1075.8,12.4,7,68],[602,859.4,26.7,4.9,65],[588.2,865.8,26.7,4.9,65],[616.5,890.5,36.1,4.9,65],[602.8,896.9,36.1,4.9,65],[635,929.9,39.4,4.9,65],[621.2,936.4,39.4,4.9,65],[653.5,969.4,39.3,4.9,65],[639.7,975.8,39.3,4.9,65],[692.9,1053.6,25.9,4.9,65],[679.2,1060.1,25.9,4.9,65],[709.4,1088.9,46.1,4.9,65],[695.7,1095.3,46.1,4.9,65],[956.4,808,116,5.5,65],[988,881.3,38.2,5.5,68],[624.9,760.9,13.6,5,67],[646,753.4,36.6,5.7,-16],[642.4,760.7,23.3,4.6,-22],[661.2,755.6,11.4,5.5,-22],[668.7,748.1,13.6,6.4,67],[638.4,792.4,34.3,5.2,67],[642.3,790.7,34.3,3.9,67],[650.4,787.3,34.3,3.6,67],[655.6,785.1,34.3,3.6,67],[664.8,783.6,29.8,4.1,67],[670,781.4,29.8,4.1,67],[676.8,769.2,13.4,7.5,67],[688.1,779.6,20.4,6.1,-23],[691,786.3,20.4,4.8,-23],[707.3,736.7,13.1,6.1,67],[714.3,753.4,12.8,6.1,67],[725.4,726.8,31.1,5.2,-18],[728,732.9,30.9,4.6,-23],[731.8,741.8,30.9,5.5,-23],[734.7,748.7,30.9,5.2,-23],[714.8,768.3,20.4,6.1,-23],[718,774.8,19.6,4.8,-23],[741,756.9,27,5.7,-23],[743.9,763.7,27,5,-23],[762,734.8,43.2,4.6,67],[650.3,828.1,20.2,5.7,67],[659.7,824.1,20.2,3.9,67],[665.2,821.8,20.2,3.9,67],[672.5,818.7,20.2,5.7,67],[774.7,870.5,46.8,5,-21],[778.4,878.6,47.7,5,-22],[782,886.3,48.6,5,-22],[785.7,894.3,49.6,5,-22],[789.3,902,50.5,5,-22],[793,910,51.5,5,-22]],wd=[[784.8,772,39,2.11],[784.2,783.6,39,1.21],[798.8,759,39,-.42],[809.1,752.9,39,-.46],[828.3,745.3,39,-.35],[839.2,739.8,39,-.17],[857.8,741.3,39,.09],[867.5,749.5,39,1.19],[915.6,760.5,39,.22],[925,769.6,39,1.22],[913.8,797.6,39,-.65],[920.8,792.1,39,-.43],[941.5,811.6,39,1.16],[941.5,823.5,39,2.03],[939.6,857,39,-.74],[946,850.9,39,-.55],[965.8,880.1,39,.27],[975,888.6,39,1.18],[962.8,911.8,39,-.74],[969.8,905.6,39,-.47],[988,919.3,39,1.23],[987.1,932.1,39,2.09],[959.8,973.2,39,1.26],[958.8,985.4,39,2.08],[943.3,1016.8,39,-.37],[951.5,1007.6,39,-1.39],[878.8,1006.7,39,1.14],[887.9,1015.2,39,.2],[909.8,1025.8,39,.48],[922.3,1025.2,39,-.57],[424.1,922.7,39,-1.26],[433.3,913.5,39,-.34],[444.9,971.3,39,.53],[455.8,972.6,39,-.3],[424.8,951.2,39,1.22],[447,1005.2,39,.98],[479.2,1019.5,39,1.06],[467.9,1053.8,39,1.22],[489.6,1078.8,39,-1.48],[496.3,1069.7,39,-.42],[512.4,1130.5,39,.52],[525.5,1131.2,39,-.36],[491.1,1107.4,39,1.23],[735,1247,51,-.09],[752.8,1262.9,51,1.45],[725.1,1271.1,51,1.45],[740.2,1290,51,-.26],[699.6,1319.8,51,-.22],[704.6,1342.9,51,-.22],[780.7,1312.8,51,.77],[760.8,1329.4,51,-.2],[733.1,1321.2,51,1.35]],Td=[[[801.2,810.7],[811.5,800.4],[843.2,786.4],[861.4,782.7],[868.7,786.4],[900.4,837.5],[934.5,910.5],[940.6,942.8],[931.4,956.8],[887.6,975],[868.1,973.8],[861.4,967.1],[834.7,908.1],[824.9,864.9],[802.4,821.1]],[[849.9,871],[859,863.7],[882.7,858.8],[886.4,867.9],[883.3,888],[891.9,900.2],[875.4,904.4],[873.6,897.1],[855.4,886.2]],[[869.4,900.2],[881.5,920.3],[873.6,931.8],[868.7,908.1]],[[873.6,934.9],[893.7,924.5],[912,920.3],[904,934.9],[893.7,940.9],[875.4,939.7]],[[893.7,895.3],[898.6,895.9],[904.7,915.4],[893.7,902]],[[1079.6,1141.9],[1057.9,1103],[1044.3,1093.9],[1037.3,1102.8],[1011.6,1111.2],[978,1112.3],[975.6,1116.5],[1010.5,1121.2],[1047.1,1108.6],[1055.9,1116.7],[1050.7,1131],[1013.4,1142.2],[969.6,1137.8],[967.3,1142.5],[1016.6,1155.3],[1061.7,1139],[1073.2,1147.4],[1070,1161.7],[1016.2,1176.3],[960.8,1163.2],[955.5,1171.5],[1027.9,1197.8],[1037,1183.2],[1076.1,1162.9]],[[1023.6,1003.5],[859.2,1068.6],[862,1101.9],[879.4,1131.9],[879.1,1144.7],[947.7,1167.6],[949.1,1159.3],[897.5,1131.9],[866.8,1085.2],[872.4,1073],[885.9,1072.9],[910.3,1115.9],[959,1139.5],[959.3,1134.6],[925.6,1111.2],[913.2,1096.9],[900.1,1067.1],[906.2,1057.9],[916.7,1057.8],[934.8,1091.9],[966.4,1114.2],[967.8,1108.5],[941.9,1083.4],[928.1,1060.7],[928.7,1054],[933.1,1046.4],[949.1,1048.2],[959.4,1073],[976.3,1087.3],[978.4,1080.3],[964.4,1052.3],[970.4,1035.7],[982.6,1026.3],[1009.9,1027.7],[1020.4,1054.3],[1018,1070.3],[1008.3,1078],[987.6,1083.7],[985.4,1091.4],[1007,1090.8],[1030.6,1078.6],[1041.4,1084]],[[179.2,872.8],[394.6,1369.4],[592.4,1357.8],[616.8,1397.4],[629,1397.4],[617.4,1381],[615,1353],[596.7,1334.7],[529.8,1357.2],[461.6,1361.5],[423.9,1357.2],[395.3,1343.8],[375.8,1322.5],[187.7,872.8]],[[703.4,1363.9],[712.2,1360.8],[723.8,1366.5],[723.7,1384.8],[733.7,1395.9],[735.4,1405.2],[726.4,1415.8],[699.7,1403.5],[699,1397.2],[715.6,1390],[717,1384.3]]],Hh=[[[523.7,772.4],[593.7,758.4],[618.6,818],[552.9,845.4],6],[[207.2,846.6],[302.1,826.5],[319.2,868.5],[226.7,907.5],4],[[1100.6,1253.2],[1155.4,1274.5],[1142,1299.4],[1086,1277.5],7]];var[$i,Zi]=[600,480],Wh=[-874,372],Ix=(i,t,e,n,s)=>{let r=Math.cos(e),a=Math.sin(e);return[[-n/2,s/2],[n/2,s/2],[n/2,-s/2],[-n/2,-s/2]].map(([o,l])=>[i+o*r-l*a,t+o*a+l*r])},Ed=(i,t,e)=>{let n=!1;for(let s=0,r=i.length-1;s<i.length;r=s++)i[s][1]>e!=i[r][1]>e&&t<(i[r][0]-i[s][0])*(e-i[s][1])/(i[r][1]-i[s][1])+i[s][0]&&(n=!n);return n},Px=(i,t)=>{let e=i.reduce((n,s)=>[n[0]+s[0]/i.length,n[1]+s[1]/i.length],[0,0]);return i.map(n=>{let s=Math.hypot(n[0]-e[0],n[1]-e[1]);return[e[0]+(n[0]-e[0])*(1+t/s),e[1]+(n[1]-e[1])*(1+t/s)]})},xn=Math.PI/180,Ad=(i,t)=>t>745&&i>40&&i<1240&&t<1440,Me={O:[$i,Zi],R:[150,-290,900,1086],eco:Wh,STYLE:{mel:["#d9cfc2","#5b4b41","#41505b","#f0e8dc","#8a5f45"],cty:["#e6e4de","#56626a","#4a6472","#f6f4ee","#3a7ca5"],"vinh-xanh":["","","","#fff","#2f9a72"],"dao-ngoc":["","","","#fff","#2f8fa8"],"vinh-tay":["","","","#fff","#c98a3a"],"thoi-dai":["","","","#fff","#b0603c"],"anh-duong":["","","","#fff","#dba12c"],"thien-duong":["","","","#fff","#3f7fc0"],bien:["","","","#fff","#4a9ab5"],ven:["","","","#fff","#c2547a"],"fullton-edition":["","","","#fff","#7a5c8f"],"fullton-regal":["","","","#fff","#5c4a78"]},FIN:{mel:2,cty:2},SITE:[[172,420],[172,212],[176,140],[420,128],[545,96],[604,-44],[640,-150],[716,-262],[930,-262],[958,-70],[990,140],[1022,300],[1024,520],[960,630],[800,722],[700,760],[600,772],[400,774],[262,650],[200,520]],cl:[],thuyen:[[250,375],[226,408],[322,350],[400,345],[600,480],[622,520],[690,674],[760,648],[835,600],[560,250],[640,236]],nen({g:i,k:t,X:e,Y:n,path:s,fill:r,spline:a,rect:o,E:l}){let h=(c,m,f)=>{s(i,c),i.strokeStyle=f,i.lineWidth=m*t,i.stroke()};l.dx.forEach(c=>{h(c,3.4,"#a8a795"),h(c,2,"#8d8f8a")}),l.bl.forEach(([,,,c])=>r(Px(c,7),"#cfc9bb")),r([[367,447],[402,531],[352,553],[316,470]].map(c=>c),"#8aa86a"),r([[443,614],[477,695],[430,715],[394,634]],"#8aa86a"),r([[403,534],[438,612],[366,642],[331,563]],"#8aa86a"),r(l.ttdat,"#a7a884"),s(i,l.ttdat,1),i.strokeStyle="#d6cfbf",i.lineWidth=2*t,i.stroke(),r([[719,436],[795,402],[812,440],[736,474]],"#8fae70"),Object.entries(l.ranh).forEach(([c,m])=>{r(m,{ven:"#d9cdb6","dao-ngoc":"#8fa873"}[c]||"#b9b5a4"),s(i,m,1),i.strokeStyle="#d3ccbc",i.lineWidth=2*t,i.stroke()}),l.dno.forEach(([c,m])=>h(m,c+2.2,"#d3ccbc")),l.dno.forEach(([c,m])=>h(m,c,"#7f8386"));for(let[c,m]of Object.entries(l.kn)){let f=c==="ven";f||m.forEach(u=>r(o(u[0],u[1],u[4]*xn,u[2]+2.6,u[3]+2.6),"#d0cabb")),m.forEach(u=>r(o(u[0],u[1],u[4]*xn,u[2]+.8,u[3]+.6),f?"#c8bfae":"#86a065"))}Object.values(l.nt).forEach(c=>c.forEach(([m,f,u])=>r(o(m,f,u*xn,5.2,7),"#86a86a"))),l.cv.forEach(c=>{r(c,"#7fa65a"),s(i,c,1),i.strokeStyle="#e6dfcf",i.lineWidth=1.4*t,i.stroke();let m=c.reduce((f,u)=>[f[0]+u[0]/c.length,f[1]+u[1]/c.length],[0,0]);s(i,a(c.map(f=>[m[0]+(f[0]-m[0])*.62,m[1]+(f[1]-m[1])*.62])),1),i.strokeStyle="#ece5d4",i.lineWidth=1.2*t,i.stroke()}),r(l.pb,"#6f9a52");{let c=l.water.find(f=>f[0]==="lake")[1],m=a(c);s(i,m,1),i.strokeStyle="#eadfc4",i.lineWidth=26*t,i.stroke(),i.strokeStyle="#f4ead0",i.lineWidth=20*t,i.stroke()}r(o(634,592,-23*xn,62,54),"#dcd0b6"),[[655,575,14],[610,575,9],[650,545,8]].forEach(([c,m,f])=>{i.beginPath(),i.arc(e(c),n(m),f*t,0,7),i.fillStyle="#6f9a52",i.fill()}),i.beginPath(),i.arc(e(l.vom[0]),n(l.vom[1]),17*t,0,7),i.fillStyle="#e9dfc9",i.fill(),r(l.qtv,"#e6dac4"),r(l.baixe,"#8b8f90");{let[c,m,f,u]=l.baixe;for(let _=1;_<9;_++){let b=_/9,g=(p,M)=>[p[0]+(M[0]-p[0])*b,p[1]+(M[1]-p[1])*b];h([g(c,m),g(u,f)],.4,"#dfe2e0")}}},nen2({g:i,k:t,X:e,Y:n,E:s}){{let[r,a]=s.vx;for(let[o,l]of[[14,"#d3ccbc"],[12.4,"#62676b"],[7.6,"#d3ccbc"],[6.8,"#6f9d4d"],[2.6,"#d9a441"]])i.beginPath(),i.arc(e(r),n(a),o*t,0,7),i.fillStyle=l,i.fill()}{let[r,a]=s.hoa,o=8;i.save(),i.translate(e(r),n(a)),i.beginPath(),i.arc(0,0,o*t,0,7),i.fillStyle="#efe6d2",i.fill();for(let l=0;l<12;l++)i.save(),i.rotate(l/12*6.283),i.beginPath(),i.ellipse(0,-o*.55*t,o*.2*t,o*.42*t,0,0,7),i.fillStyle=l%2?"#b9a27e":"#d7c6a4",i.fill(),i.restore();i.restore()}},dem({n:i,nk:t,RX:e,RY:n,E:s}){i.shadowBlur=0;let r=(o,l)=>{i.beginPath(),o.forEach((h,c)=>i[c?"lineTo":"moveTo"]((h[0]-e)*t,(h[1]-n)*t)),i.closePath(),i.fillStyle=l,i.fill()},a=(o,l,h)=>{i.beginPath(),o.forEach((c,m)=>i[m?"lineTo":"moveTo"]((c[0]-e)*t,(c[1]-n)*t)),i.strokeStyle=h,i.lineWidth=l*t,i.stroke()};Object.entries(s.ranh).forEach(([o,l])=>r(l,o==="ven"?"#9a5f26":o==="dao-ngoc"?"#17200f":"#2a210f")),s.dno.forEach(([o,l])=>a(l,o+2,"#7d4d1e"));for(let o of Object.values(s.kn))o.forEach(l=>r(Ix(l[0],l[1],l[4]*xn,l[2],l[3]),"#1c1108"));s.cv.forEach(o=>r(o,"#3c2c12")),r(s.pb,"#3a2c14"),r(s.qtv,"#8a5a24")},chiem({op:i,o:t,rect:e,E:n}){Object.entries(n.ranh).forEach(([s,r])=>{s!=="dao-ngoc"&&(i(r,1),t.fill())}),Object.values(n.nt).forEach(s=>s.forEach(([r,a,o])=>{i(e(r,a,o*xn,6.4,7),1),t.fill()})),n.kn["dao-ngoc"].forEach(s=>{i(e(s[0],s[1],s[4]*xn,s[2]+2,s[3]+2),1),t.fill()}),n.dno.forEach(([s,r])=>{i(r),t.lineWidth=s+1.6,t.stroke()}),n.dx.forEach(s=>{i(s),t.lineWidth=4,t.stroke()}),i(n.pb,1),t.fill(),i(n.baixe,1),t.fill(),i(n.qtv,1),t.fill(),n.xuong.forEach(s=>{i(s,1),t.fill()}),i(e(...n.sanh.slice(0,2),n.sanh[4]*xn,n.sanh[2]+8,n.sanh[3]+8),1),t.fill(),t.beginPath(),t.arc(n.vx[0]-Me.R[0],n.vx[1]-Me.R[1],14,0,7),t.fill();{let[s,r]=n.cauDT,a=Math.hypot(r[0]-s[0],r[1]-s[1]);i(e((s[0]+r[0])/2,(s[1]+r[1])/2,Math.atan2(r[1]-s[1],r[0]-s[0]),a+17,17),1),t.fill()}},cay({add:i,scat:t,inP:e,rnd:n,low:s,tp:r,pp:a,free:o,along:l,E:h}){let c=s?.55:1,m=(b,g,p=r,M=.7,v=()=>!0)=>{let x=b.map(k=>k[0]),E=b.map(k=>k[1]),S=Math.min(...x),d=Math.max(...x),y=Math.min(...E),P=Math.max(...E),C=(d-S)*(P-y)*g*c;for(let k=0;k<C;k++){let X=S+n()*(d-S),I=y+n()*(P-y);e(b,X,I)&&v(X,I)&&p.push([X,I,M+n()*.55])}},f=(b,g)=>!h.nk.some(p=>Math.hypot(p[1]-b,p[2]-g)<Math.max(p[3],p[4])*.62+1.5),u=h.water.find(b=>b[0]==="lake")[1],_=(b,g)=>f(b,g)&&!e(u,b,g)&&!u.some(p=>Math.hypot(p[0]-b,p[1]-g)<11)&&Math.hypot(b-h.vom[0],g-h.vom[1])>17;h.cv.forEach(b=>m(b,.05,r,.65,f)),m(h.pb,.034,r,.8,_),m(h.pb,.016,a,.95,(b,g)=>f(b,g)&&!e(u,b,g)&&Math.hypot(b-h.vom[0],g-h.vom[1])>17),h.xanh.forEach(([b,g])=>g&&t(b,g)),h.lang.forEach(b=>t(b,.03)),h.lots.forEach(b=>t(b,.012)),l(h.roads[0][1],0,s?9:5,(b,g)=>Math.hypot(b-h.vx[0],g-h.vx[1])>15&&r.push([b,g,.75+n()*.3])),l([[462,375],[500,359],[541,341],[568,329]],1.6,s?7:3.4,(b,g)=>r.push([b,g+n()*2,.9+n()*.4]));for(let b=0;b<10;b++){let g=b*.628;a.push([h.vx[0]+Math.cos(g)*4.6,h.vx[1]+Math.sin(g)*4.6,.9])}},async rieng({S:i,mat:t,low:e,night:n,Geo:s,col:r,box:a,rnd:o,E:l,inst:h,instA:c,vm:m,o3:f,cT:u}){let _=(v,x,E,S,d=0)=>(v.position.set(x-$i,E,S-Zi),v.rotation.y=d,v.castShadow=!0,v.receiveShadow=!0,i.add(v),v),b=new s,g=(v,x,E,S,d,y,P,C,k)=>a(b,b,v-$i,x-Zi,E,S,d,y,P,r(C),r(k||C));Ce()&&await jt();{let v=[];for(let[d,y]of Object.entries(l.kn)){let P=e?15:d==="ven"?6.4:5.6;y.forEach(C=>{let k=C[4]*xn,X=Math.cos(k),I=Math.sin(k);[[C[5],1],[C[6],-1]].forEach(([H,q])=>{if(!H)return;let z=q*(C[3]/2+.75);for(let U=-C[2]/2+1.2+o()*2;U<C[2]/2-.6;U+=P*(.8+o()*.4))v.push([C[0]+U*X-z*I,C[1]+U*I+z*X,.55+o()*.35])})})}let x=new Xi(1.15,0),E=x.attributes.position,S=[];for(let d=0;d<E.count;d++){let y=(E.getY(d)+1.15)/2.3;S.push(.13+y*.24,.24+y*.27,.1+y*.1)}x.setAttribute("color",new Ae(S,3)),await c(x,m,v,(d,y,P)=>{f.position.set(d[0]-$i,d[2]*1.9,d[1]-Zi),f.rotation.set(0,o()*6.28,0),f.scale.set(d[2],d[2]*1.25,d[2]),P.setColorAt(y,u.setHSL(.19+o()*.11,.2+o()*.25,.66+o()*.3))})}if(Ce()&&await jt(),!e){let v=[];for(let[x,E]of Object.entries(l.kn))x!=="ven"&&x!=="fullton-regal"&&x!=="dao-ngoc"&&E.forEach(S=>{let d=S[4]*xn,y=Math.cos(d),P=Math.sin(d);[[S[5],1],[S[6],-1]].forEach(([C,k])=>{if(!C)return;let X=k*(S[3]/2+1.9);for(let I=-S[2]/2+2;I<S[2]/2-2;I+=2.1)o()<.09&&v.push([S[0]+I*y-X*P,S[1]+I*P+X*y,d])})});{let[x,E,,S]=l.baixe;for(let d=0;d<60;d++){let y=(d%12+.5)/12,P=(Math.floor(d/12)+.5)/5;o()<.6&&v.push([x[0]+(E[0]-x[0])*y+(S[0]-x[0])*P,x[1]+(E[1]-x[1])*y+(S[1]-x[1])*P,2.2])}}await c(di([new _n(1.55,.42,.72).translate(0,.36,0),new _n(.85,.32,.64).translate(-.08,.72,0)]),t(e,{roughness:.4}),v,(x,E,S)=>{f.position.set(x[0]-$i,0,x[1]-Zi),f.rotation.set(0,-x[2],0),f.scale.setScalar(1),S.setColorAt(E,u.set(["#f4f4f2","#2b2f33","#a8adb0","#b23a32","#2f5f93","#e8e6df"][o()*6|0]))})}Ce()&&await jt();{let[v,x,E]=l.vom,S=t(e,{color:16184298,roughness:.55,emissive:16769192,emissiveIntensity:0}),d=t(e,{color:14275266,roughness:.7});n.push([S,"emissiveIntensity",0,.35]),_(new ve(new cn(E*.96,E*.96,2.4,28,1,!0),d),v,1.2,x);let y=_(new ve(new Dn(E+1.2,4.6,32),S),v,4.6,x);y.scale.y=1,_(new ve(new cn(1.6,2,1.4,12),S),v,7.2,x);let P=t(e,{color:10119999,roughness:.9}),C=t(e,{color:15182140,roughness:.7});[[612,583,618,592,6],[617,579,606,590,7.5],[661,556,652,560,6],[664,584,655,579,7],[652,585,648,578,5]].forEach(([I,H,q,z,U],$)=>{let O=[q-I,z-H],V=[-O[1]*.45,O[0]*.45],Z=[0,.12,.28,.44,.6,.78,1].map(vt=>{let W=Math.sin(vt*9)*($%2?1:-1);return new Y(I+O[0]*vt+V[0]*W-$i,U*(1-vt)**1.15+.6,H+O[1]*vt+V[1]*W-Zi)}),st=new ve(new Us(new ps(Z),e?14:30,.6,5),t(e,{color:["#f2c32f","#2f74c9","#e23b34","#2aa57a","#e8772e"][$],roughness:.35}));st.castShadow=!0,i.add(st),_(new ve(new _n(2.2,U,2.2),P),I,U/2,H,.4),_(new ve(new Dn(2.2,1.8,4),C),I,U+1.1,H,.4+Math.PI/4)});let k=l.water.find(I=>I[0]==="lake")[1],X=[];k.forEach((I,H)=>{let q=k[(H+1)%k.length],z=Math.hypot(q[0]-I[0],q[1]-I[1]);for(let U=0;U<z;U+=e?7:3.4){let $=-(q[1]-I[1])/z,O=(q[0]-I[0])/z,V=I[0]+(q[0]-I[0])*U/z,Z=I[1]+(q[1]-I[1])*U/z;for(let st of[-7.5,7.5]){let vt=V+$*st,W=Z+O*st;!Ed(k,vt,W)&&o()<.8&&X.push([vt+o()*2-1,W+o()*2-1])}}}),await c(new Dn(1.15,.6,8).translate(0,1.5,0),t(e,{roughness:.8}),X,(I,H,q)=>{f.position.set(I[0]-$i,0,I[1]-Zi),f.rotation.set(0,o()*6,0),f.scale.setScalar(.9+o()*.4),q.setColorAt(H,u.set(["#c98f4e","#b87d3f","#ffffff","#d8a765"][H%4]))})}Ce()&&await jt();let p=(v,x,E,S,d,y)=>{let P=x[0]-v[0],C=x[1]-v[1],k=Math.hypot(P,C),X=Math.atan2(C,P),I=y?14:8;for(let H=0;H<I;H++){let q=(H+.5)/I,z=E*(y?Math.min(1,Math.sin(Math.PI*q)*1.9):Math.sin(Math.PI*q))+.9,U=v[0]+P*q,$=v[1]+C*q;g(U,$,X,k/I+.25,S,z-.6,z,d,y===2?"#6a6f72":"#efe9dc");for(let O of[-1,1])g(U-Math.sin(X)*O*(S/2-.15),$+Math.cos(X)*O*(S/2-.15),X,k/I+.25,.25,z,z+.8,"#f3eddf");y&&H%3===1&&g(U,$,X,.9,S*.7,0,z-.6,"#cfc8b8")}};l.cauV.forEach(([v,x])=>p(v,x,1.5,2.2,"#e8dcc4")),bd({S:i,low:e,night:n,mat:t,box:a},l.cauDT),p(...l.cauS,2.2,8,"#b9b5aa",2),Ce()&&await jt();{let[v,x]=l.dong,E=t(e,{color:11818298,roughness:.8,emissive:16751178,emissiveIntensity:0}),S=t(e,{color:15918799,roughness:.7,emissive:16760938,emissiveIntensity:0});n.push([E,"emissiveIntensity",0,.28],[S,"emissiveIntensity",0,.6]),_(new ve(new _n(3.6,17,3.6),E),v,8.5,x,.4),_(new ve(new _n(4.2,4,4.2),S),v,19,x,.4),_(new ve(new _n(4.8,.6,4.8),S),v,21.2,x,.4),_(new ve(new Dn(3,6,4),t(e,{color:4161394,roughness:.7})),v,24.5,x,.4+Math.PI/4)}Ce()&&await jt();for(let[v,x,E]of[[787,380,8.5],[803,380,10]]){let S=t(e,{color:15722973,roughness:.7,emissive:16763514,emissiveIntensity:0});n.push([S,"emissiveIntensity",0,.25]),_(new ve(new cn(E,E,4.6,26),S),v,2.3,x),_(new ve(new cn(E-.5,E-.5,.3,26),t(e,{color:13219517})),v,4.75,x),_(new ve(new cn(E*.34,E*.34,.4,16),t(e,{color:7314002})),v,4.95,x)}Ce()&&await jt(),l.xuong.forEach(()=>{[[309,478,66,30,13],[303,497,66,24,12],[318,528,66,34,16],[303,538,66,24,10]].forEach(([v,x,E,S,d])=>g(v,x,E*xn,S,d,0,3.4,"#b9bec4","#5f6fa0"))});{let[v,x,E,S,d]=l.sanh;g(v,x,d*xn,E-3,S-3,0,3.6,"#dfe3e4"),g(v,x,d*xn,E,S,3.6,4.4,"#f6f6f2","#ffffff")}Ce()&&await jt();{let v=[];l.lang.forEach(E=>{let S=E.map(I=>I[0]),d=E.map(I=>I[1]),y=Math.min(...S),P=Math.max(...S),C=Math.min(...d),k=Math.max(...d),X=(P-y)*(k-C)/(e?90:40);for(let I=0;I<X;I++){let H=y+o()*(P-y),q=C+o()*(k-C);Ed(E,H,q)&&v.push([H,q,o()<.6?.25:1.8])}});let x=new gn(new _n(1,1,1).translate(0,.5,0),new on,v.length);v.forEach((E,S)=>{f.position.set(E[0]-$i,0,E[1]-Zi),f.rotation.set(0,E[2]+o()*.3,0),f.scale.set(2.6+o()*2.2,2+o()*2.6,2+o()*1.4),f.updateMatrix(),x.setMatrixAt(S,f.matrix),x.setColorAt(S,u.set(["#c6bda9","#b5ab98","#a5695a","#cfc6b6","#98a0a4","#b08a74","#8b5d50"][o()*7|0]))}),x.castShadow=x.receiveShadow=!0,i.add(x)}let M=new ve(b.build(),t(e,{vertexColors:!0,roughness:.8}));M.castShadow=M.receiveShadow=!0,i.add(M)},xq:{tam:[600,480],vanh:[560,640],mep:()=>!1,tranh:(i,t)=>Ad(i,t),out:i=>[[14,i([[-1382,1126],[-630,1033],[60,842],[162,833],[215,828]],2600).slice(0,-1)],[14,[[985,500],[1060,430],[1159,361],[1262,268]]],[13,[[600,742],[625,799],[700,980],[755,1106]]],[7,[[884,-252],[893,-262]]],[14,[[-3200,-3300],[-1229,-2060],[-686,-1830],[424,-980],[766,-455],[990,-279],[1023,-237],[1083,-106],[1273,291],[1353,444],[1700,820],[2211,1150],[3226,1596],[4700,2300]]]],river:[[-4634,-3978],[-3502,-2719],[-2873,-1551],[-2156,-1013],[-1574,-474],[-2247,694],[-2516,1320],[-2234,2522],[-1975,4101],[-1834,5522]],canal:[[-1850,30],[-1354,27],[-1236,46],[-1110,110],[-987,167],[-851,186],[-782,192],[-649,171],[-508,144],[-378,120],[-254,80],[-189,52],[-115,60],[-93,128],[-64,174],[73,155],[146,170],[282,173],[351,176],[420,190],[491,206],[559,217],[624,215],[681,181],[746,155],[813,180],[871,225],[921,274],[971,319],[1026,369],[1073,420],[1110,479],[1204,580],[1305,676],[1388,792],[1419,928],[1455,1057],[1522,1173],[1595,1284],[1750,1550],[2166,2222],[3066,3722]],lanes:[[[-709,765],[-630,1033],[-497,1375],[-234,2222],[-134,3922]],[[-1194,-96],[-1034,622],[-834,1082]],[[1106,1064],[1366,1022],[1640,830]],[[655,-544],[702,-458],[851,-287],[952,-222],[1046,-177],[1619,-129],[2400,-140]]],lang:[[-60,320,110],[30,30,105],[-150,440,120],[140,20,110],[300,-60,120],[440,10,110],[420,-180,120],[520,-330,80],[610,-370,70],[1070,60,75],[1110,260,100],[1195,400,80],[1240,700,75],[1e3,-420,90],[-40,960,120],[-180,1080,125],[1246,1432,105],[1196,1082,90]],thua:Ad,ecoCum:[[-250,-170,6],[-120,-250,5],[40,-190,6],[170,-80,6],[250,60,5],[120,110,5],[-40,20,5],[-190,60,5],[60,230,5],[200,240,4],[-120,210,4]],den:[60,1100,780,620],quang:[[Wh[0]-200,Wh[1],1150,160],[-1834,-1878,3e3,460]],cum:wd,ve({g:i,k:t,X:e,Y:n,P:s,ln:r,det:a}){{let l=[[-3200,-3250],[-1229,-2032],[-686,-1792],[424,-942],[715,-432],[864,-272],[1030,-177],[1638,-121],[2840,-487],[3904,-476],[4673,-101]];r(l,7,"#9a9482"),r(l,2,"#5d5851")}let o=(l,h)=>{s(l,1),i.fillStyle=h,i.fill()};o([[80,822],[330,772],[600,752],[760,700],[900,610],[950,690],[985,694],[1028,792],[1064,942],[1106,1064],[1138,1194],[1226,1286],[1056,1382],[946,1420],[411,1412],[328,1322],[184,1012]],"#8f9484"),Td.forEach(l=>o(l,"#4f97a5")),Hh.forEach(l=>o(l.slice(0,4),"#d8d2c4")),a&&nc.forEach(([l,h,c,m,f])=>{i.save(),i.translate(e(l),n(h)),i.rotate(f*xn),i.fillStyle="#c9c2b2",i.fillRect(-(c/2+1.2)*t,-(m/2+1.2)*t,(c+2.4)*t,(m+2.4)*t),i.restore()})},veDem({g:i,k:t,X:e,Y:n,rnd:s,pick:r}){nc.forEach(([a,o,l,h,c])=>{let m=c*xn,f=Math.cos(m),u=Math.sin(m);for(let _=-l/2;_<l/2;_+=5)for(let b of[-6,6])s()<.45||(i.globalAlpha=.4+s()*.5,i.fillStyle=r(["#ffca7a","#ffb65c","#ffe2b0"]),i.fillRect(e(a+_*f-b*u),n(o+_*u+b*f),Math.max(1,1.5*t),Math.max(1,1.5*t)))}),i.globalAlpha=1},them({S:i,night:t,low:e,rnd:n,o3:s,cT:r}){let a=[...nc.map(f=>[...f,0]),...Hh.map(f=>{let[u,_,b,g,p]=f;return[(u[0]+b[0])/2,(u[1]+b[1])/2,Math.hypot(_[0]-u[0],_[1]-u[1]),Math.hypot(g[0]-u[0],g[1]-u[1]),Math.atan2(_[1]-u[1],_[0]-u[0])/xn,p]})],o=new _n(1,1,1).translate(0,.5,0),l=o.attributes.normal,h=[];for(let f=0;f<l.count;f++)h.push(...l.getY(f)>.5?[.42,.44,.47]:[.95,.92,.86]);o.setAttribute("color",new Ae(h,3));let c=new on({vertexColors:!0,emissive:16754784,emissiveIntensity:0});t.push([c,"emissiveIntensity",0,.03]);let m=new gn(o,c,a.length);a.forEach(([f,u,_,b,g,p],M)=>{s.position.set(f-$i,-.6,u-Zi),s.rotation.set(0,-g*xn,0),s.scale.set(_,p?p*1.6:5.6+n()*.8,b),s.updateMatrix(),m.setMatrixAt(M,s.matrix),m.setColorAt(M,r.set(["#ffffff","#fbf3e6","#f4eadc","#eef0f0"][n()*4|0]))}),m.castShadow=!e,i.add(m)}},TYPES:{a:"m\u1ECDi lo\u1EA1i",0:"Studio",1:"1PN+",2:"2PN v\xE0 2PN+",3:"3PN tr\u1EDF l\xEAn",lk:"li\u1EC1n k\u1EC1",sh:"shophouse",bt:"bi\u1EC7t th\u1EF1"},HANG:[["a","M\u1ECDi lo\u1EA1i"],["0","Studio"],["1","1PN+"],["2","2PN, 2PN+"],["3","3PN tr\u1EDF l\xEAn"]],HANGTT:[["lk","Li\u1EC1n k\u1EC1"],["sh","Shophouse"],["bt","Bi\u1EC7t th\u1EF1"]],gia:"gi\xE1 tham kh\u1EA3o",dv:"n\u01A1i",khu2:!0,chung:()=>"c\u1EA3 d\u1EF1 \xE1n",ten:(i,t)=>i.replace(/^The /,"").replace("Masteri ",""),bong:[560,560],gh:[430,640],toaEco:"ME-V1",nha:(i,t)=>i?[1480,[600,440],[.12,.66,.74]]:[t>1.6?860:930,[590,480],[-.12,.52,.84]],tam:{am:[[590,470],[600,470]],nk:[[560,500],[540,520]]},goc:{song:[[612,760,105],[610,520,4]],dao:[[300,560,120],[300,340,2]],masteri:[[235,640,110],[410,570,24]],venice:[[610,800,78],[730,655,4]],fullton:[[905,70,130],[800,-80,4]]},land:["paradise-bay","the-venice","ho-dao-ngoc","vinschool","k-town"],nkz:{},marks:i=>[["Ecopark, c\xE1ch kho\u1EA3ng 4 km",i[0],i[1],74,2],["Paradise Bay",612,512,14,1],["H\u1ED3 \u0110\u1EA3o Ng\u1ECDc",262,352,3],["The Venice",735,655,9,1],["C\u1EA7u \u0111i b\u1ED9 \u0110\xF4ng T\xE2y",682,716,17],["Vinschool",778,394,10],["Ocean Park 2",800,900,30,1],["V\xE0nh \u0111ai 3.5",860,618,3,1],["\u0110\u1EA1i l\u1ED9 B\u1ED1n M\xF9a",515,548,3,1],["\u0110\u1EA1i l\u1ED9 H\u1EEBng \u0110\xF4ng",520,344,3],["S\xF4ng B\u1EAFc H\u01B0ng H\u1EA3i",480,212,3,1],["The CityOn, c\xE1c giai \u0111o\u1EA1n sau",830,500,3],["C\u1EA7u H\u1EEBng \u0110\xF4ng",731,152,6],["Qu\u1ED1c l\u1ED9 5",1e3,-265,3,1],["\u0110\u01B0\u1EDDng s\u1EAFt H\xE0 N\u1ED9i \u2013 H\u1EA3i Ph\xF2ng",905,-249,3]],matnha:(i,t)=>vd(t),async khoinha(i,t,e){let n=t.env,s=i.z,[r,a]=await Md(s,n.kn[s]||[],e,n.nt[s]),[o,l]=Sd(n.ranh[s]);return[r,a,7.5,[],o,l]}};var[Ji,Ki]=Me.O,Lx=1.45,rn=Me.xq,Kn=Me.eco,ws=11,xe=()=>(ws=ws*16807%2147483647)/2147483647,bs=(i,t)=>{let e=document.createElement("canvas");return e.width=i,e.height=t,[e,e.getContext("2d")]},Ws=i=>{let t=new Ei(i);return t.colorSpace=ln,t.anisotropy=8,t},Di=i=>i[xe()*i.length|0],Dx=i=>{let t=16807n,e=BigInt(i),n=1n,s=2147483647n;for(;e;e>>=1n)e&1n&&(n=n*t%s),t=t*t%s;ws=Number(BigInt(ws)*n%s)},Nx=[.3,1.2].map(i=>[Math.cos(i),Math.sin(i)]);async function Rd(i,t,e,n,s,r,a,o){let c=rn.tam,m=(wt,Ft)=>{let D=wt.length,At=wt[0],Dt=wt[Math.min(3,D-1)],Wt=wt[D-1],_t=wt[Math.max(0,D-4)],St=(Ut,Qt)=>{let R=Ut[0]-Qt[0],T=Ut[1]-Qt[1],J=Math.hypot(R,T);return[Ut[0]+R/J*Ft,Ut[1]+T/J*Ft]};return[St(At,Dt),...wt,St(Wt,_t)]},f=m(s,5200),u=rn.mep,_=rn.out?rn.out(m):r.filter(wt=>wt[0]>=6&&(u(wt[1][0])||u(wt[1][wt[1].length-1]))).map(([wt,Ft])=>[wt,m(Ft,2600)]),{river:b,canal:g,lanes:p,thua:M=(wt,Ft)=>wt>c[0]+200&&Ft>c[1]}=rn,v=[],x=(wt,Ft,D)=>{a(o,wt,Ft)||Math.hypot(wt-Kn[0],(Ft-Kn[1])*1.3)<430||v.push([wt,Ft,D,xe()*3])};rn.lang.forEach(wt=>x(...wt));for(let wt=0;wt<260;wt++){let Ft=xe()*6.283,D=900+xe()*3500,At=c[0]+Math.cos(Ft)*D,Dt=c[1]+Math.sin(Ft)*D;M(At,Dt)&&xe()<.45||x(At,Dt,90+xe()*190*(At<c[0]?1.35:1))}let E=["#97917f","#8a6354","#7f8280","#a39d8d","#737d82","#956f60","#aaa493"],S=async(wt,Ft,D)=>{let At=wt/(Ft*2),Dt=c[0]-Ft,Wt=c[1]-Ft,[_t,St]=bs(wt,wt),Ut=bt=>(bt-Dt)*At,Qt=bt=>(bt-Wt)*At,R=(bt,Rt)=>{St.beginPath(),bt.forEach((lt,pt)=>St[pt?"lineTo":"moveTo"](Ut(lt[0]),Qt(lt[1]))),Rt&&St.closePath()},T=(bt,Rt,lt)=>bt+lt>Dt&&bt-lt<Dt+2*Ft&&Rt+lt>Wt&&Rt-lt<Wt+2*Ft;St.fillStyle="#73834f",St.fillRect(0,0,wt,wt),St.lineCap=St.lineJoin="round",ws=23;let J=D?62:190,Tt=["#7f8d56","#8d9560","#6c7f49","#9a9a69","#5f7443","#87935a","#a19c72"];for(let bt=Wt-J;bt<Wt+2*Ft+J;bt+=J){Ce()&&await jt();for(let Rt=Dt-J;Rt<Dt+2*Ft+J;Rt+=J*1.25){let lt=Rt+xe()*J*.4,pt=bt+xe()*J*.4,zt=Math.sin(lt*.0017+pt*.0011)*1.2+(xe()-.5)*.25,kt=Math.cos(zt),F=Math.sin(zt);St.setTransform(kt,F,-F,kt,Ut(lt),Qt(pt));let mt=J*(1+xe()*.5)*At,Pt=J*(.8+xe()*.4)*At,Gt=2+(xe()*4|0),ee=Di(Tt);for(let $t=0;$t<Gt;$t++)St.globalAlpha=.55+xe()*.35,St.fillStyle=xe()<.55?ee:Di(Tt),St.fillRect(-mt/2,-Pt/2+Pt*$t/Gt,mt,Pt/Gt-(D?.8:.4))}}St.setTransform(1,0,0,1,0,0),St.globalAlpha=1,[[b,270,"#8f8b72"],[b,225,"#8a7f66"],[g,34,"#71805a"],[g,22,"#5f7a74"]].forEach(([bt,Rt,lt])=>{R(bt),St.strokeStyle=lt,St.lineWidth=Rt*At,St.stroke()});{let[bt,Rt]=Kn;St.save(),St.translate(Ut(bt),Qt(Rt)),St.scale(1,.8);let lt=St.createRadialGradient(0,0,60*At,0,0,420*At);lt.addColorStop(0,"#5a7646"),lt.addColorStop(.75,"rgba(96,122,74,.85)"),lt.addColorStop(1,"rgba(96,122,74,0)"),St.fillStyle=lt,St.beginPath(),St.arc(0,0,420*At,0,7),St.fill(),St.restore(),[[-120,30,90,34],[90,-60,70,26],[140,110,100,30]].forEach(([pt,zt,kt,F])=>{St.fillStyle="#50828a",St.beginPath(),St.ellipse(Ut(bt+pt),Qt(Rt+zt),kt*At,F*At,.3,0,7),St.fill()})}for(let[bt,Rt,lt]of v){if(!T(bt,Rt,lt*1.4))continue;for(let kt=0;kt<5;kt++)St.globalAlpha=.5,St.fillStyle=Di(["#5b6d43","#66754b","#7c7f60"]),St.beginPath(),St.ellipse(Ut(bt+(xe()-.5)*lt),Qt(Rt+(xe()-.5)*lt*.8),lt*(.5+xe()*.3)*At,lt*(.4+xe()*.3)*At,xe()*3,0,7),St.fill();St.globalAlpha=1;let pt=lt*lt/(D?40:420),zt=D?1:2.8;for(let kt=0;kt<pt;kt++){kt%48===0&&Ce()&&await jt();let F=xe()*6.283,mt=Math.sqrt(xe())*lt*(.8+.25*Math.sin(F*3+bt)),[Pt,Gt]=Nx[Math.sin(F)>0?0:1];St.setTransform(Pt,Gt,-Gt,Pt,Ut(bt+Math.cos(F)*mt),Qt(Rt+Math.sin(F)*mt*.82)),St.fillStyle=Di(E),St.fillRect(-2.4*zt*At,-1.5*zt*At,4.8*zt*At,3*zt*At),kt%3===0&&(St.setTransform(1,0,0,1,0,0),St.fillStyle="#4c613a",St.beginPath(),St.arc(Ut(bt+Math.cos(F+.4)*mt),Qt(Rt+Math.sin(F+.4)*mt*.8),2.2*zt*At,0,7),St.fill())}St.setTransform(1,0,0,1,0,0)}Ce()&&await jt();let dt=(bt,Rt,lt)=>{R(bt),St.strokeStyle=lt,St.lineWidth=Math.max(D?.8:.9,Rt*At),St.stroke()};return p.forEach(bt=>{dt(bt,11,"#8f8f7c"),dt(bt,7,"#85857f")}),_.forEach(([bt,Rt])=>{dt(Rt,bt+4,"#a5a290"),dt(Rt,bt,"#75787a")}),rn.ve&&(await jt(),rn.ve({g:St,k:At,X:Ut,Y:Qt,P:R,ln:dt,det:D,rnd:xe,pick:Di})),dt(f,24,"#8a8f72"),dt(f,17,"#74787a"),dt(f,1.6,"#a9ada6"),_t},d=async(wt,Ft)=>{let D=wt/(Ft*2),At=c[0]-Ft,Dt=c[1]-Ft,[Wt,_t]=bs(wt,wt),St=R=>(R-At)*D,Ut=R=>(R-Dt)*D;ws=41,_t.fillStyle="#000",_t.fillRect(0,0,wt,wt),_t.lineCap="round";let Qt=(R,T,J)=>{_t.beginPath(),R.forEach(Tt=>Tt.forEach((dt,bt)=>_t[bt?"lineTo":"moveTo"](St(dt[0]),Ut(dt[1])))),_t.strokeStyle=J,_t.lineWidth=Math.max(1,T*D),_t.shadowColor="#ff9a3c",_t.shadowBlur=16*D,_t.stroke()};Qt(p,5,"#6e4a22"),new Set(_.map(R=>R[0])).forEach(R=>Qt(_.filter(T=>T[0]===R).map(T=>T[1]),R*.7,"#8f5e28")),Qt([f],13,"#a96a2c"),_t.shadowBlur=0,rn.veDem&&(await jt(),rn.veDem({g:_t,k:D,X:St,Y:Ut,rnd:xe,pick:Di}));for(let[R,T,J]of v){let Tt=Math.ceil(J*J/150);if(R+J<At-9||R-J>At+2*Ft+9||T+J<Dt-9||T-J>Dt+2*Ft+9){Dx(Tt*5);continue}for(let dt=0;dt<Tt;dt++){dt%48===0&&Ce()&&await jt();let bt=xe()*6.283,Rt=Math.sqrt(xe())*J;_t.globalAlpha=.35+xe()*.65,_t.fillStyle=Di(["#ffca7a","#ffb65c","#fff0cf","#cfe0ff"]);let lt=Math.max(1,(1+xe()*1.6)*D);_t.fillRect(St(R+Math.cos(bt)*Rt),Ut(T+Math.sin(bt)*Rt*.82),lt,lt)}}return _t.globalAlpha=1,Wt},y=async(wt,Ft,D,At,Dt)=>{let Wt=await S(wt,Ft,D);await jt();let _t=await d(Dt,Ft);await jt();let St=new on({map:Ws(Wt),emissive:16777215,emissiveMap:Ws(_t),emissiveIntensity:0});n.push([St,"emissiveIntensity",0,.85]);let Ut=new ve(new Zn(Ft*2,Ft*2),St);return Ut.rotation.x=-Math.PI/2,Ut.position.set(c[0]-Ji,At,c[1]-Ki),Ut.renderOrder=D?-.5:-1,i.add(Ut),St};await y(e?1024:2048,4600,0,-2.2,e?1024:2048);{let wt=await y(e?2048:3072,1350,1,-.7,e?1024:2048),[Ft,D]=bs(128,128),At=D.createImageData(128,128),Dt=Array.from({length:128},(Wt,_t)=>{let St=0;for(let Ut=16;Ut<112;Ut++)St+=Math.exp(-((_t-Ut)**2)/98);return St/17.546});for(let Wt=0;Wt<16384;Wt++){let _t=255*Dt[Wt&127]*Dt[Wt>>7];At.data.set([_t,_t,_t,255],Wt*4)}D.putImageData(At,0,0),wt.alphaMap=new Ei(Ft),wt.transparent=!0,wt.depthWrite=!1}let P=new tn,C=new de,k=(wt,Ft)=>!a(o,wt,Ft)&&!(rn.tranh&&rn.tranh(wt,Ft)),X=(wt,Ft,D)=>f.some((At,Dt)=>{let Wt=f[Dt+1];if(!Wt)return!1;let _t=Wt[0]-At[0],St=Wt[1]-At[1],Ut=Math.max(0,Math.min(1,((wt-At[0])*_t+(Ft-At[1])*St)/(_t*_t+St*St)));return Math.hypot(At[0]+_t*Ut-wt,At[1]+St*Ut-Ft)<D})||_.some(([At,Dt])=>Dt.some((Wt,_t)=>{let St=Dt[_t+1];if(!St)return!1;let Ut=St[0]-Wt[0],Qt=St[1]-Wt[1],R=Math.max(0,Math.min(1,((wt-Wt[0])*Ut+(Ft-Wt[1])*Qt)/(Ut*Ut+Qt*Qt)));return Math.hypot(Wt[0]+Ut*R-wt,Wt[1]+Qt*R-Ft)<D}));ws=77;let I=[],H=[];for(let[wt,Ft,D]of v.slice(0,rn.lang.length)){let At=D*D/(e?260:95);for(let Dt=0;Dt<At;Dt++){Dt%16===0&&Ce()&&await jt();let Wt=xe()*6.283,_t=Math.sqrt(xe())*D*(.8+.25*Math.sin(Wt*3+wt)),St=wt+Math.cos(Wt)*_t,Ut=Ft+Math.sin(Wt)*_t*.82;k(St,Ut)&&!X(St,Ut,19)&&(Dt%3?I:H).push([St,Ut,Math.sin(Wt)>0?.3:1.2])}}for(let wt=0;wt<(e?420:1700);wt++){wt%16===0&&Ce()&&await jt();let Ft=xe()*6.283,D=1+xe()*.5,At=c[0]+Math.cos(Ft)*rn.vanh[0]*D,Dt=c[1]+Math.sin(Ft)*rn.vanh[1]*D;if(k(At,Dt)&&!X(At,Dt,14))for(let Wt=0;Wt<3;Wt++)H.push([At+(xe()-.5)*26,Dt+(xe()-.5)*20,0])}let q=new _n(1,1,1).translate(0,.5,0),z=new gn(q,new on,I.length);I.forEach(([wt,Ft,D],At)=>{P.position.set(wt-Ji,-.7,Ft-Ki),P.rotation.set(0,-D,0),P.scale.set(4+xe()*3,2.4+xe()*3.6,3+xe()*1.6),P.updateMatrix(),z.setMatrixAt(At,P.matrix),z.setColorAt(At,C.set(Di(["#bdb5a5","#aea797","#9c7463","#c6bfb0","#94979a","#ab9a81"])))}),i.add(z),Ce()&&await jt();let U=new gn(new Xi(1,0),new on,H.length);H.forEach(([wt,Ft],D)=>{let At=1.7+xe()*1.9;P.position.set(wt-Ji,At*.35,Ft-Ki),P.rotation.set(0,xe()*6,0),P.scale.set(At,At*.85,At),P.updateMatrix(),U.setMatrixAt(D,P.matrix),U.setColorAt(D,C.setHSL(.2+xe()*.08,.24+xe()*.12,.2+xe()*.1))}),i.add(U),await jt(),ws=5;let $=[];(rn.ecoCum||[[-210,-70,6],[-120,60,5],[-30,-90,6],[40,40,5],[130,-50,5],[200,70,5],[-10,150,4],[-190,160,3]]).forEach(([wt,Ft,D])=>{let At=20+xe()*17,Dt=xe()*1.5;for(let Wt=0;Wt<D;Wt++)$.push([Kn[0]+wt+Math.cos(Dt)*(Wt-D/2)*21+(xe()-.5)*12,Kn[1]+Ft+Math.sin(Dt)*(Wt-D/2)*21+(xe()-.5)*12,Math.max(16,Math.min(41,At+(xe()-.5)*13))*Lx,Dt+(xe()<.4?1.57:0)])}),(rn.cum||[]).forEach(wt=>$.push(wt));let[V,Z]=bs(64,128),[st,vt]=bs(64,128);Z.fillStyle="#bdb6aa",Z.fillRect(0,0,64,128),vt.fillStyle="#3d2a17",vt.fillRect(0,0,64,128);for(let wt=0;wt<32;wt++)for(let Ft=0;Ft<10;Ft++)Z.fillStyle=Ft%5===2?"#a39a8c":"#6f7d86",Z.fillRect(Ft*6.4+1,wt*4+1,4,2.2),xe()<.5&&(vt.fillStyle=Di(["#ffb14a","#ff9e35","#ffc56e","#d98428","#ffd9a0"]),vt.fillRect(Ft*6.4+1,wt*4+1,4,2));let W=new on({map:Ws(V),emissive:16777215,emissiveMap:Ws(st),emissiveIntensity:0}),at=new gn(q,W,$.length);n.push([W,"emissiveIntensity",0,1.1]),n.push([W.color,"r",1,.62],[W.color,"g",1,.6],[W.color,"b",1,.74]),$.forEach(([wt,Ft,D,At],Dt)=>{P.position.set(wt-Ji,-2,Ft-Ki),P.rotation.set(0,-At,0),P.scale.set(17,D,9.5),P.updateMatrix(),at.setMatrixAt(Dt,P.matrix)}),i.add(at);let[ft,Ct]=bs(128,64),Mt=Ct.createRadialGradient(64,64,0,64,64,64);[[0,"rgba(255,190,110,.8)"],[.5,"rgba(255,150,80,.25)"],[1,"rgba(255,130,70,0)"]].forEach(wt=>Mt.addColorStop(...wt)),Ct.fillStyle=Mt,Ct.fillRect(0,0,128,64);let Lt=new Ln({map:Ws(ft),transparent:!0,opacity:0,depthWrite:!1,blending:ci,fog:!1});n.push([Lt,"opacity",0,.5]),(rn.quang||[[Kn[0],Kn[1]+260,1e3,150],[-2300,-500,2600,420]]).forEach(([wt,Ft,D,At])=>{let Dt=new ve(new Zn(D,At),Lt);Dt.position.set(wt-Ji,At/2-12,Ft-Ki),Dt.lookAt(0,At/2-12,0),Dt.renderOrder=1,i.add(Dt)}),await jt();let Zt=[],[K,G,rt,xt]=rn.den||[Kn[0]-520,1040,1010,560],Xt=(wt,Ft,D)=>{let At=0;for(let Dt=1;Dt<wt.length;Dt++){let Wt=wt[Dt-1],_t=wt[Dt],St=Math.hypot(_t[0]-Wt[0],_t[1]-Wt[1]);for(At+=St;At>=Ft;At-=Ft){let Ut=1-(At-Ft)/St,Qt=Wt[0]+(_t[0]-Wt[0])*Ut,R=Wt[1]+(_t[1]-Wt[1])*Ut;Math.hypot(Qt-c[0],R-c[1])<3300&&!a(o,Qt,R)&&Zt.push(Qt-Ji,D,R-Ki)}}};Xt(f,e?34:20,4),p.forEach(wt=>Xt(wt,e?60:34,3)),v.forEach(([wt,Ft,D])=>{for(let At=0;At<(e?5:12);At++){let Dt=xe()*6.283,Wt=xe()*D;Zt.push(wt+Math.cos(Dt)*Wt-Ji,3,Ft+Math.sin(Dt)*Wt-Ki)}});for(let wt=0;wt<170;wt++)Zt.push(Kn[0]+(xe()-.5)*640-Ji,2+xe()*3,Kn[1]-190+xe()*380-Ki);for(let wt=0;wt<(e?90:170);wt++)Zt.push(K+xe()*G-Ji,2.5,rt+xe()*xt-Ki);let[Yt,te]=bs(32,32),he=te.createRadialGradient(16,16,0,16,16,16);[[0,"rgba(255,236,196,1)"],[.25,"rgba(255,200,120,.7)"],[1,"rgba(255,150,60,0)"]].forEach(wt=>he.addColorStop(...wt)),te.fillStyle=he,te.fillRect(0,0,32,32);let Se=new $e;Se.setAttribute("position",new Ae(Zt,3));let be=new Ti({map:Ws(Yt),size:e?30:24,transparent:!0,opacity:0,depthWrite:!1,blending:ci,fog:!0});n.push([be,"opacity",0,.8]);let ye=new Hi(Se,be);ye.renderOrder=6,ye.frustumCulled=!1,i.add(ye),await jt(),rn.them&&rn.them({S:i,night:n,low:e,rnd:xe,o3:P,cT:C,box:q,em:W,tex:Ws,mkc:bs,pick:Di})}var[nn,sn]=Me.O,ts=1.45,ic=8.2,[ji,Qi,Fn,ni]=Me.R,Cd=7,_e=()=>(Cd=Cd*16807%2147483647)/2147483647,On=(i,t)=>{let e=document.createElement("canvas");return e.width=i,e.height=t,[e,e.getContext("2d")]},Cn=(i,t,e=!0)=>{let n=new Ei(i);return t&&(n.wrapS=n.wrapT=Gi),e&&(n.colorSpace=ln),n.anisotropy=8,n},Fr=Me.STYLE,Xs=Me.SITE,Qe=class{constructor(){this.p=[],this.n=[],this.u=[],this.c=[],this.i=[]}quad(t,e,n,s,r,a,o){let l=this.p.length/3;for(let h of[t,e,n,s])this.p.push(...h);for(let h=0;h<4;h++)this.n.push(...r),this.c.push(...o);this.u.push(...a),this.i.push(l,l+1,l+2,l,l+2,l+3)}ring(t,e,n,s=[1,1,1],r=12.8,a=8*ts,o){let l=0;t.forEach((h,c)=>{let m=t[(c+1)%t.length];l+=h[0]*m[1]-m[0]*h[1]}),l>0&&(t=[...t].reverse()),t.forEach((h,c)=>{let m=t[(c+1)%t.length],f=m[0]-h[0],u=m[1]-h[1],_=Math.hypot(f,u);if(_<.01)return;let b=Math.max(.25,Math.round(_/r*4)/4);if(this.quad([h[0],e,h[1]],[m[0],e,m[1]],[m[0],n,m[1]],[h[0],n,h[1]],[-u/_,0,f/_],[0,e/a,b,e/a,b,n/a,0,n/a],s),o){let g=this.c.length,p=M=>.5+.5*Math.min(1,M/22);[e,e,n,n].forEach((M,v)=>{for(let x=0;x<3;x++)this.c[g-12+v*3+x]*=p(M)})}})}cap(t,e,n=[1,1,1]){let s=0;t.forEach((a,o)=>{let l=t[(o+1)%t.length];s+=a[0]*l[1]-l[0]*a[1]}),s>0&&(t=[...t].reverse());let r=this.p.length/3;t.forEach(a=>{this.p.push(a[0],e,a[1]),this.n.push(0,1,0),this.c.push(...n),this.u.push(0,0)});for(let a=1;a<t.length-1;a++)this.i.push(r,r+a,r+a+1)}build(){let t=new $e;return t.setAttribute("position",new Ae(this.p,3)),t.setAttribute("normal",new Ae(this.n,3)),t.setAttribute("uv",new Ae(this.u,2)),t.setAttribute("color",new Ae(this.c,3)),t.setIndex(this.i),t}},ei=(i,t,e)=>{let n=!1;for(let s=0,r=i.length-1;s<i.length;r=s++)i[s][1]>e!=i[r][1]>e&&t<(i[r][0]-i[s][0])*(e-i[s][1])/(i[r][1]-i[s][1])+i[s][0]&&(n=!n);return n};CanvasRenderingContext2D.prototype.roundRect||=function(i,t,e,n,s){s=Math.min(s,e/2,n/2),this.moveTo(i+s,t),this.arcTo(i+e,t,i+e,t+n,s),this.arcTo(i+e,t+n,i,t+n,s),this.arcTo(i,t+n,i,t,s),this.arcTo(i,t,i+e,t,s),this.closePath()};var bn=(i,t,e,n,s)=>{let r=Math.cos(e),a=Math.sin(e),o=n/2,l=s/2;return[[-o,l],[o,l],[o,-l],[-o,-l]].map(([h,c])=>[i+h*r-c*a,t+h*a+c*r])},Le=i=>{let t=new de(i);return[t.r,t.g,t.b]},wn=(i,t,e,n,s,r,a,o,l,h,c)=>{let m=bn(e,n,s,r,a);i!==t&&l>24?(i.ring(m,o,23.2,h,void 0,void 0,1),i.ring(m,23.2,l,h)):i.ring(m,o,l,h),t.cap(m,l,c||h)},Id=()=>{let i=new Qe,t=[1,1,1],e=[.8,.8,.8];return i.quad([-.5,0,1],[.5,0,1],[.5,.42,1],[-.5,.42,1],[0,0,1],new Array(8).fill(0),t),i.quad([-.5,.42,1],[.5,.42,1],[.5,.42,0],[-.5,.42,0],[0,1,0],new Array(8).fill(0),e),i.quad([-.5,0,0],[-.5,0,1],[-.5,.42,1],[-.5,.42,0],[-1,0,0],new Array(8).fill(0),e),i.quad([.5,0,1],[.5,0,0],[.5,.42,0],[.5,.42,1],[1,0,0],new Array(8).fill(0),e),i.build()};async function Yh([i,t,e,n],s,r){let h=x=>{let E=On(512*x,512*x);return E[1].scale(x,x),E},c=r?1:2,[m,f]=h(2),[u,_]=r?On(1,1):h(c),[b,g]=h(c),[p,M]=h(c);f.fillStyle=i,f.fillRect(0,0,512,512),_.fillStyle="#00e800",_.fillRect(0,0,512,512),g.fillStyle="#2b1905",g.fillRect(0,0,512,512),M.fillStyle="#05070d",M.fillRect(0,0,512,512);let v=(x,E,S,d)=>{let y=f.createLinearGradient(x,E,x+S,E+d);y.addColorStop(0,e),y.addColorStop(.45,"#86a3b5"),y.addColorStop(.52,e),y.addColorStop(1,"#222d35"),f.fillStyle=y,f.fillRect(x,E,S,d),f.fillStyle="rgba(255,255,255,.65)",f.fillRect(x+S/2-.7,E,1.4,d),_.fillStyle="#002400",_.fillRect(x,E,S,d);let P=_e();g.fillStyle=P<.78?["#ffd98c","#ffc25a","#ffeec4","#ffcf78"][P*40%4|0]:"#2a1a08",g.fillRect(x,E,S,d),_e()<.4&&(M.fillStyle=["#d9a65c","#ffd592","#a87a3c","#c7d3dc"][_e()*4|0],M.fillRect(x,E,S,d))};for(let x=0;x<8;x++)for(let E=0;E<4;E++){!E&&Ce()&&await jt();let S=E*128,d=x*64;if(E===1&&(f.fillStyle=t,f.fillRect(S,d,60,64)),E===3&&(f.fillStyle=t,f.fillRect(S+116,d,12,64)),s&&E%2?v(S+4,d+6,54,56):v(S+14,d+15,34,36),f.fillStyle="rgba(22,28,34,.72)",f.fillRect(S+60,d+9,56,55),v(S+64,d+13,48,42),f.fillStyle=s?"rgba(190,220,235,.75)":n,f.fillRect(S+57,d+44,62,14),!s){f.fillStyle="rgba(60,70,78,.4)";for(let y=0;y<14;y++)f.fillRect(S+59+y*4.4,d+47,1.3,9)}g.fillStyle="rgba(96,56,14,.75)",g.fillRect(S+57,d+44,62,14),M.fillStyle="rgba(8,10,16,.8)",M.fillRect(S+57,d+44,62,14),E%2===0&&(f.fillStyle=t,f.fillRect(S,d,5,64)),f.fillStyle="rgba(255,255,255,.6)",f.fillRect(S,d,128,3),f.fillStyle="rgba(0,0,0,.26)",f.fillRect(S,d+3,128,3)}return{map:Cn(m,1),rough:Cn(u,1,!1),lit:Cn(b,1),dim:Cn(p,1)}}var Xh=Me.FIN;function Pd(i){let t=new Qe,e=new Qe,n=[],s=i.f*ts,r=Fr[i.z],a=Le(r[0]),o=Le(r[1]),l=Le(i.z==="zen"?"#dcd9d2":r[4]),h=Le(r[4]),c=Le("#b9b6ae"),m=Le("#d8cdba"),f=[1,1,1],u=i.b.length>1;return i.b.forEach((_,b)=>{let g=(_[0]+_[2])/2-nn,p=(_[1]+_[3])/2-sn,M=_[2]-_[0],v=_[3]-_[1],x=Math.atan2(v,M),E=_[4]||ic+1.5,S=Math.hypot(M,v)+(_[4]?-.1*b:u?ic*.8:0),d=Math.cos(x),y=Math.sin(x),P=s-(b%2?2*ts:0);wn(t,e,g,p,x,S,E-2.9*Math.min(1,E/9.7),0,P,f,c),wn(e,e,g,p,x,S+.1,E-2.8*Math.min(1,E/9.7),P,P+.9,l,c);let C=Math.max(2,Math.round(S/8.5)),k=S/C;for(let X=0;X<C;X++){let I=(X+.5)*k-S/2,H=P+((X+b)%2?1.2:3.4),q=g+d*I,z=p+y*I,U=k*.62;wn(t,e,q,z,x,U,E,0,H-1.1,f,c);{let $=Math.max(1,Math.round(U/12.8*4));for(let O of[-1,1])for(let V=0;V<$;V++){let Z=((V+.6875)/$-.5)*U*O,st=O*E/2,vt=q+d*Z-y*st,W=z+y*Z+d*st;for(let at=4*ts;at<H-2;at+=ts)n.push(vt,at+ts*.2,W,x,O,U/$*.5)}}if(wn(e,e,q,z,x,U+.5,E+.5,H-1.1,H,l,c),X%2===0&&wn(e,e,q,z,x,U*.45,3,H,H+2.6,a,c),Xh[i.z]&&X%2===0)for(let $ of[-1,1])wn(e,e,q+d*$*U/2,z+y*$*U/2,x,.55,E+1.2,3,H+(Xh[i.z]>1?3:.6),i.z==="zen"&&X%4===0?h:o,c);Xh[i.z]>1&&wn(e,e,q,z,x,U+.6,E+1.2,H+3,H+3.6,l,Le("#8b8680"))}for(let X of[-1,1])wn(e,e,g+d*X*S/2,p+y*X*S/2,x,.7,2.6,0,P+1.6,i.z==="zen"?h:o,c);wn(e,e,g,p,x,S+2.4,E+2.5,0,2.7,m,Le("#a9b48f")),wn(e,e,g,p,x,S+3,E+3.1,2.7,3.1,l,Le("#9aa87f"))}),[t.build(),e.build(),s,n]}var qh={river:1,silk:1},qs=(i,t=!0,e=6)=>{let n=[],s=i.length;for(let r=0;r<(t?s:s-1);r++){let a=f=>t?i[(f+s)%s]:i[Math.max(0,Math.min(s-1,f))],o=a(r-1),l=a(r),h=a(r+1),c=a(r+2),m=.32;for(let f=0;f<e;f++){let u=f/e,_=u*u,b=_*u;n.push([0,1].map(g=>(2*b-3*_+1)*l[g]+(b-2*_+u)*(h[g]-o[g])*m+(-2*b+3*_)*h[g]+(b-_)*(c[g]-l[g])*m))}}return t||n.push(i[s-1]),n},Ux=["roughness","metalness","roughnessMap","normalMap","envMapIntensity"],yn=(i,t)=>{if(!i)return new Ma(t);let e={...t};return Ux.forEach(n=>delete e[n]),new on(e)};function Fx(i){let t=new Qe,e=new Qe,n=new Qe,s=new Qe,r=Le("#f4f2ea"),a=1.75,o=5,l=a*o,h=["#f4f4f2","#2b2f33","#a8adb0","#b23a32","#2f5f93","#e8e6df"].map(Le),c=(u,_)=>{let b=_.includes("H\u1EA3i \xC2u"),g=b||_.includes("S1")||_.includes("CCTP"),p=Math.atan2(u[1][1]-u[0][1],u[1][0]-u[0][0]),M=Math.hypot(u[1][0]-u[0][0],u[1][1]-u[0][1]),v=Math.hypot(u[3][0]-u[0][0],u[3][1]-u[0][1]),x=(u[0][0]+u[2][0])/2,E=(u[0][1]+u[2][1])/2,S=Math.cos(p),d=Math.sin(p),y=(O,V)=>[x+O*S-V*d,E+O*d+V*S],P=["#1f5f4c","#2f9a5b","#54b04f","#a4cf3f","#f4b62c"],C=(O,V)=>{let Z=M/2-O,st=v/2-O,vt=[],W=i?3:5;return[[1,1,0],[-1,1,1],[-1,-1,2],[1,-1,3]].forEach(([at,ft,Ct])=>{for(let Mt=0;Mt<=W;Mt++){let Lt=(Ct+Mt/W)*Math.PI/2;vt.push(y(at*(Z-V)+Math.cos(Lt)*V,ft*(st-V)+Math.sin(Lt)*V))}}),vt},k=C(0,3),X=C(1.1,2.2),I=(O,V,Z,st,vt,W,at,ft,Ct)=>wn(O,O,y(V,Z)[0],y(V,Z)[1],p,st,vt,W,at,ft,Ct||ft),H=(O,V,Z,st,vt,W,at)=>O.cap(bn(...y(V,Z),p,st,vt),W,at);for(let O=0;O<o;O++){let V=O*a;O&&t.cap(k,V+.1,r),e.ring(X,V,V+a,[1,1,1]),t.ring(k,V+(O?.05:0),V+.9,Le(P[O])),t.ring(k,V+.9,V+1.02,r)}let q=(O,V)=>{for(let st=0;st<O;st++){let vt=(st+.5)/O-.5;V(vt*(M-6),v/2,0),V(vt*(M-6),-v/2,0)}let Z=Math.max(2,Math.round(O*v/M));for(let st=0;st<Z;st++){let vt=(st+.5)/Z-.5;V(M/2,vt*(v-6),1),V(-M/2,vt*(v-6),1)}};q(Math.round(M/4.2),(O,V)=>{let Z=(st,vt)=>st-Math.sign(st)*(Math.abs(Math.abs(st)-vt)<.01?.35:0);I(t,Z(O,M/2),Z(V,v/2),.5,.5,0,l,r)});for(let O=1;O<o;O++)q(Math.round(M/(i?4.4:2.3)),(V,Z,st)=>{if(_e()<.3)return;let vt=st?[V-Math.sign(V)*.95,Z]:[V,Z-Math.sign(Z)*.95];I(s,vt[0],vt[1],st?1:1.7,st?1.7:1,O*a+.55,O*a+1.45,h[_e()*6|0])});t.ring(k,l,l+.55,Le(P[4])),t.cap(C(.25,2.8),l+.3,Le(g?"#8fcf78":"#d9d5ca"));let z=(O,V,Z)=>Array.from({length:i?14:22},(st,vt)=>y(O+Math.cos(vt/(i?14:22)*6.283)*Z,V+Math.sin(vt/(i?14:22)*6.283)*Z)),U=(O,V)=>{for(let Z=0;Z<o;Z++){let st=z(O,V,4.6),vt=Z*a;t.ring(st,vt,vt+.95,Le(P[Z])),e.ring(z(O,V,3.9),vt+.95,vt+a,[1,1,1]),t.cap(st,vt+.5,r)}t.ring(z(O,V,4.6),l,l+.7,Le(P[4])),t.cap(z(O,V,4.6),l+.35,Le("#cfc9bb")),t.ring(z(O,V,1.5),l+.35,l+.9,r),t.cap(z(O,V,1.5),l+.9,Le("#8f958f"))};if(g?b&&[-1,1].forEach(O=>U(O*(M/2-1.5),-v/2+1.5)):U(M/2-1.5,-v/2+1.5),g){let O=(Z,st,vt)=>{H(t,-1,Z,vt,3.3,l+.36,Le("#5fae4b"));for(let W=0;W<=st;W++)H(t,-1-vt/2+W*vt/st,Z,.2,3.1,l+.42,r);for(let W=0;W<st;W++)!b&&_e()<.55&&I(s,-1-vt/2+(W+.5)*vt/st,Z,.95,1.9,l+.42,l+1.2,h[_e()*6|0])},V=Math.round((M-7)/1.5);[-v/2+2.4,-v*.14,v*.14,v/2-2.4].forEach((Z,st)=>O(Z,st%3?V-3:V,(st%3?V-3:V)*1.5)),I(t,M/2-2.2,1,2.6,v*.42,l+.3,l+2.6,r,Le("#7fa7cf"))}else{let O=M*.62,V=v*.46,Z=-M*.06,st=-v*.1,vt=i?8:14,W=V/2;I(t,Z,st,O,V,l+.3,l+1.9,r),n.cap(bn(...y(Z,st),p,O*.86,V*.6),l+1.95,[.35,.85,.95]);for(let at=0;at<vt;at++){let ft=Math.PI*at/vt,Ct=Math.PI*(at+1)/vt,Mt=(K,G)=>{let rt=y(Z+G*O/2,st+Math.cos(K)*W);return[rt[0],l+1.9+Math.sin(K)*W*.62,rt[1]]},Lt=(ft+Ct)/2,Zt=[-d*Math.cos(Lt),Math.sin(Lt),S*Math.cos(Lt)];n.quad(Mt(ft,-1),Mt(ft,1),Mt(Ct,1),Mt(Ct,-1),Zt,new Array(8).fill(0),at%2?[.42,.8,.84]:[.33,.7,.76])}for(let at of[-1,1]){let ft=[];for(let Mt=0;Mt<=vt;Mt++){let Lt=Math.PI*Mt/vt,Zt=y(Z+at*O/2,st+Math.cos(Lt)*W);ft.push([Zt[0],l+1.9+Math.sin(Lt)*W*.62,Zt[1]])}let Ct=y(Z+at*O/2,st);for(let Mt=0;Mt<vt;Mt++)n.quad([Ct[0],l+1.9,Ct[1]],ft[Mt],ft[Mt+1],ft[Mt+1],[at*S,0,at*d],new Array(8).fill(0),[.5,.8,.84])}for(let at=0;at<=7;at++){let ft=Z+(at/7-.5)*O;for(let Ct=0;Ct<vt;Ct++){let Mt=Math.PI*Ct/vt,Lt=Math.PI*(Ct+1)/vt,Zt=(K,G)=>{let rt=y(ft+G,st+Math.cos(K)*(W+.12));return[rt[0],l+1.95+Math.sin(K)*(W+.12)*.62,rt[1]]};t.quad(Zt(Mt,-.16),Zt(Mt,.16),Zt(Lt,.16),Zt(Lt,-.16),[0,1,0],new Array(8).fill(0),r)}}H(t,Z-1,v*.32,M*.72,v*.24,l+.36,Le("#62a84a")),[["#e8503a",-.3],["#ffd23f",-.12],["#3fa3d8",.08],["#f58fae",.24]].forEach(([at,ft])=>{I(t,ft*M,v*.32,1.5,1.5,l+.4,l+1.5,Le(at))}),I(t,M*.36,v*.28,M*.14,v*.26,l+.3,l+2,r)}let $=g?[-M/2+2,v/2-.4]:[-M/2+3.2,v/2-.2];I(t,$[0],$[1],.5,.5,l,l+2,Le("#d8dbe0")),m.push([...y(...$),l+4.4,p])},m=[],f=[];return{add:c,night:f,build(){let u=yn(i,{vertexColors:!0,roughness:.75,side:je}),_=yn(i,{color:3095101,roughness:.9,side:je,emissive:16768926,emissiveIntensity:0}),b=yn(i,{vertexColors:!0,roughness:.12,metalness:.25,side:je,emissive:3126985,emissiveIntensity:0}),g=yn(i,{vertexColors:!0,roughness:.35}),[p,M]=On(128,128);M.fillStyle="#1463c8",M.beginPath(),M.roundRect(2,2,124,124,22),M.fill(),M.lineWidth=7,M.strokeStyle="#fff",M.stroke(),M.fillStyle="#fff",M.font="800 92px Arial, sans-serif",M.textAlign="center",M.textBaseline="middle",M.fillText("P",66,69);let v=new Ln({map:Cn(p),transparent:!0,side:je,toneMapped:!1});f.push([_,"emissiveIntensity",0,.8],[b,"emissiveIntensity",0,.55]);let x=[[t,u],[e,_],[n,b],[s,g]].map(([E,S])=>{let d=new ve(E.build(),S);return d.castShadow=E!==e,d.receiveShadow=!0,d});for(let[E,S,d,y]of m)for(let P of[0,Math.PI]){let C=new ve(new Zn(5,5),v);v.side=0,C.position.set(E,d,S),C.rotation.y=-y+P,x.push(C)}return x}}}async function Ld(i,t,e,n){let s=e.env,r=s.water.map(([A,N,et])=>[A,qs(N),(et||[]).map(ut=>qs(ut))]),a=s.roads.map(([A,N])=>[A,qs(N,!1)]).sort((A,N)=>A[0]-N[0]),o=qs(s.hw,!1),l=[],h=Math.round(Math.min(n?2048:4096,Math.sqrt((n?338e4:135e5)*Fn/ni))),c=h/Fn,m=Math.round(ni*c),[f,u]=On(h,m),_=A=>(A-ji)*c,b=A=>(A-Qi)*c,g=(A,N,et)=>{A.beginPath(),N.forEach((ut,ht)=>A[ht?"lineTo":"moveTo"](_(ut[0]),b(ut[1]))),et&&A.closePath()},p=async(A,N,et,ut,ht,Q)=>{for(let qt=0;qt<N;qt++)qt%64===0&&Ce()&&await jt(),A.globalAlpha=ut*(.4+_e()*.6),A.fillStyle=et[_e()*et.length|0],A.beginPath(),A.ellipse(_e()*h,_e()*m,(ht+_e()*(Q-ht))*c,(ht+_e()*(Q-ht))*c*.6,_e()*3,0,7),A.fill();A.globalAlpha=1};u.fillStyle="#71864f",u.fillRect(0,0,h,m),await p(u,900,["#5f7745","#84925f","#9c9a70","#53703f","#8b9163"],.16,5,26),await p(u,7e3,["#4c6638","#8b9a64","#5c7642"],.28,.4,1.6),u.lineJoin=u.lineCap="round";let M=(A,N)=>{g(u,A,1),u.fillStyle=N,u.fill()};s.lots.forEach(A=>{M(A,"#8f9c70"),g(u,A,1),u.strokeStyle="#d6cfbf",u.lineWidth=2.2*c,u.stroke()});let v={g:u,k:c,X:_,Y:b,path:g,fill:M,spline:qs,rect:bn,E:s,D:e,rnd:_e,low:n};await jt(),Me.nen&&Me.nen(v),await jt();let x={river:["#8c9a68",5,"#7c8f58"],lagoon:["#f6ead0",24,"#c9c08f"],canal:["#f6ead0",6,"#c9c08f"],pearl:["#d9dcc4",2.4,"#8fa46a"],silk:["#93a873",3,"#7d9460"],wave:["#f3e2bd",3.5,"#e8d6ae"]};r.forEach(([A,N,et])=>[N,...et].forEach((ut,ht)=>{g(u,ut,1);let Q=x[A]||["#f6ead0",11,"#c9c08f"];ht&&(u.fillStyle=A==="lagoon"?"#efe3c6":"#7d9a58",u.fill()),u.strokeStyle=Q[2],u.lineWidth=(Q[1]+3)*c,u.stroke(),u.strokeStyle=Q[0],u.lineWidth=Q[1]*c,u.stroke(),u.strokeStyle="rgba(120,150,130,.55)",u.lineWidth=2*c,u.stroke()})),Ce()&&await jt(),s.house.forEach(A=>{g(u,bn(A[0],A[1],A[4]*Math.PI/180,A[2]+2.6,A[3]+3.4),1),u.fillStyle="#c4bdab",u.fill()}),s.house.forEach(A=>{g(u,bn(A[0],A[1],A[4]*Math.PI/180,A[2]+1.2,A[3]+1.8),1),u.fillStyle="#7d9460",u.fill()});let E=Object.fromEntries(e.t.map(A=>[A.k,A.c])),S=A=>A.reduce((N,et)=>[N[0]+E[et][0]/A.length,N[1]+E[et][1]/A.length],[0,0]);Me.cl.forEach((A,N)=>{let[et,ut]=S(A),ht=N%2?-.6:.55;g(u,bn(et,ut,ht,26,20),1),u.fillStyle="#789c57",u.fill()}),Ce()&&await jt();let y=s.nk;y.forEach(A=>{g(u,bn(A[1],A[2],A[5]*Math.PI/180,A[3]+6,A[4]+6),1),u.strokeStyle=u.fillStyle="#789c57",u.lineWidth=3*c,u.stroke(),u.fill()}),u.strokeStyle="#ece3d0",u.lineWidth=1.5*c,y.forEach((A,N)=>y.map((et,ut)=>[Math.hypot(et[1]-A[1],et[2]-A[2]),ut]).filter(et=>et[1]!==N&&y[et[1]][7]===A[7]&&et[0]<34).sort((et,ut)=>et[0]-ut[0]).slice(0,2).forEach(([et,ut])=>{let ht=y[ut],Q=N%2?.16:-.16;u.beginPath(),u.moveTo(_(A[1]),b(A[2])),u.quadraticCurveTo(_((A[1]+ht[1])/2+(ht[2]-A[2])*Q),b((A[2]+ht[2])/2-(ht[1]-A[1])*Q),_(ht[1]),b(ht[2])),u.stroke()})),await jt();let P=(A,N,et,ut)=>{g(u,A),u.strokeStyle=et,u.lineWidth=N*c,u.setLineDash(ut?ut.map(ht=>ht*c):[]),u.lineCap=ut?"butt":"round",u.stroke(),u.setLineDash([])};a.forEach(([A,N])=>P(N,A+3.6,"#d3ccbc")),P(o,21,"#9aa07f"),a.forEach(([A,N])=>P(N,A,"#62676b")),a.forEach(([A,N])=>{A>=7?(P(N,1.5,"#6b8449"),P(N,A*.55,"rgba(0,0,0,0)")):A>=4&&P(N,.35,"#eceae2",[2.4,2.8])}),Ce()&&await jt(),P(o,17,"#74797c"),P(o,15.6,"#63686c"),P(o,1.4,"#b9bdb8"),[-3.9,3.9,-7,7].forEach(A=>{let N=o.map((et,ut)=>{let ht=o[Math.max(0,ut-1)],Q=o[Math.min(o.length-1,ut+1)],qt=Math.hypot(Q[0]-ht[0],Q[1]-ht[1]);return[et[0]-(Q[1]-ht[1])/qt*A,et[1]+(Q[0]-ht[0])/qt*A]});P(N,.35,"#eceae2",Math.abs(A)<5?[4,5]:null)}),await jt(),Me.nen2&&Me.nen2(v),await jt(),u.shadowColor="rgba(20,28,24,.75)",u.shadowBlur=5*c,u.fillStyle="#8d8877",u.beginPath();for(let A of e.t)A.b.forEach(N=>{bn((N[0]+N[2])/2,(N[1]+N[3])/2,Math.atan2(N[3]-N[1],N[2]-N[0]),Math.hypot(N[2]-N[0],N[3]-N[1])+(N[4]?4:9),N[4]?N[4]+4:ic+5).forEach((et,ut)=>u[ut?"lineTo":"moveTo"](_(et[0]),b(et[1]))),u.closePath()});u.fill(),u.shadowBlur=0,u.shadowColor="transparent",await jt();let C=qs(Xs,!0,5);u.globalCompositeOperation="destination-in",u.shadowColor="#000",u.shadowBlur=16*c,g(u,C,1),u.fillStyle="#000",u.fill(),u.shadowBlur=0,u.shadowColor="transparent",u.globalCompositeOperation="source-over",await jt();let k=1024,X=k/Fn,[I,H]=On(k,Math.round(ni*X)),q=(A,N,et,ut)=>{H.beginPath(),A.forEach(ht=>ht.forEach((Q,qt)=>H[qt?"lineTo":"moveTo"]((Q[0]-ji)*X,(Q[1]-Qi)*X))),H.strokeStyle=et,H.lineWidth=N*X,H.shadowColor="#ff9a3c",H.shadowBlur=ut*X,H.stroke()};H.fillStyle="#000",H.fillRect(0,0,k,I.height),H.lineCap="round";for(let A of new Set(a.map(N=>N[0])))Ce()&&await jt(),q(a.filter(N=>N[0]===A).map(N=>N[1]),A*.7,A>6?"#b8732c":"#6e4218",14);q([o],12,"#b0702f",18);for(let A of[!1,!0])H.fillStyle=H.shadowColor=A?"#1f8fa8":"#7a5a2a",H.shadowBlur=5*X,H.beginPath(),y.forEach(N=>{if(/pool|pond|yoga|splash|jap/.test(N[0])!==A)return;let et=Math.min(N[3],N[4])*.5*X,ut=(N[1]-ji)*X,ht=(N[2]-Qi)*X;H.moveTo(ut+et,ht),H.arc(ut,ht,et,0,7)}),H.fill();await jt(),Me.dem&&Me.dem({n:H,nk:X,RX:ji,RY:Qi,E:s}),await jt();let z=yn(n,{map:Cn(f),roughness:.95,transparent:!0,emissive:16777215,emissiveMap:Cn(I),emissiveIntensity:0});l.push([z,"emissiveIntensity",0,.62]);let U=new ve(new Zn(Fn,ni),z);U.rotation.x=-Math.PI/2,U.position.set(ji+Fn/2-nn,0,Qi+ni/2-sn),U.receiveShadow=!0,i.add(U),await jt(),await Rd(i,e,n,l,o,a,ei,Xs),await jt();let[$,O]=On(256,256),V=O.createImageData(256,256),Z=new Float64Array(65536),st=(A,N)=>Z[(N&255)*256+(A&255)];for(let[A,N,et,ut]of[[2,3,1,0],[5,-2,.7,1],[-3,7,.5,2],[9,5,.35,3],[-11,8,.25,4],[6,-14,.2,5]]){let ht=Math.PI/128,Q=se=>Float64Array.from({length:256},(ge,De)=>se(De)),qt=Q(se=>Math.sin(A*se*ht+ut)),Jt=Q(se=>Math.cos(A*se*ht+ut)),fe=Q(se=>Math.sin(N*se*ht)),le=Q(se=>Math.cos(N*se*ht));Ce()&&await jt();for(let se=0,ge=0;se<256;se++)for(let De=0;De<256;De++,ge++)Z[ge]+=et*(qt[De]*le[se]+Jt[De]*fe[se])}for(let A=0;A<256;A++)for(let N=0;N<256;N++){!N&&Ce()&&await jt();let et=st(N-1,A)-st(N+1,A),ut=st(N,A-1)-st(N,A+1),ht=(A*256+N)*4;V.data[ht]=128+et*150,V.data[ht+1]=128+ut*150,V.data[ht+2]=235,V.data[ht+3]=255}O.putImageData(V,0,0);let vt=Cn($,1,!1);vt.repeat.set(1/75,1/75);let[W,at]=On(1024,Math.round(1024*ni/Fn)),ft=1024/Fn,Ct={lake:["#1d6480","#2f8696","#8fc4bd"],canal:["#246f83","#38909a","#8fc4bd"],sanho:["#25727a","#3b9190","#93c6b8"],river:["#3a6f66","#517f6f","#87a88d"],lagoon:["#1787a3","#2fadba","#a4ddd6"],pearl:["#237e97","#3f9fae","#9ad3cc"],silk:["#33808c","#4f9c9e","#a2cdbd"],wave:["#27b6cf","#5fd0dc","#d5f3f0"]};for(let[A,N]of r){Ce()&&await jt();let et=()=>{at.beginPath(),N.forEach((ht,Q)=>at[Q?"lineTo":"moveTo"]((ht[0]-ji)*ft,(ht[1]-Qi)*ft)),at.closePath()};at.save(),at.lineJoin="round",et(),at.fillStyle=Ct[A][0],at.lineWidth=4,at.strokeStyle=Ct[A][2],at.stroke(),at.fill(),at.clip();let ut=A==="lagoon"?34:18;for(let ht=0;ht<9;ht++)at.globalAlpha=.16,at.strokeStyle=Ct[A][ht<5?1:2],at.lineWidth=ut*(1-ht/9.5)*2*ft,et(),at.stroke();at.restore()}let Mt=Cn(W);Mt.repeat.set(1/Fn,1/ni),Mt.offset.set((nn-ji)/Fn,1-(sn-Qi)/ni);let Lt=A=>{let N=yn(n,{color:A,map:Mt,roughness:.1,metalness:.1,normalMap:vt,envMapIntensity:1});return n||N.normalScale.set(.13,.13),N},Zt=Lt(16777215);Zt.emissive=new de(11561612),l.push(...n?[]:[[Zt,"envMapIntensity",.9,2.4]],[Zt,"emissiveIntensity",0,.05]);for(let[,A,N]of r){Ce()&&await jt();let et=(Q,qt)=>(qt.forEach((Jt,fe)=>Q[fe?"lineTo":"moveTo"](Jt[0]-nn,-(Jt[1]-sn))),Q),ut=et(new br,A);ut.holes=N.map(Q=>et(new Ls,Q));let ht=new ve(new va(ut),Zt);ht.rotation.x=-Math.PI/2,ht.position.y=.22,ht.receiveShadow=!0,i.add(ht)}await jt();let[K,G]=On(Fn,ni);G.fillStyle="#fff",G.strokeStyle="#fff";let rt=(A,N)=>{G.beginPath(),A.forEach((et,ut)=>G[ut?"lineTo":"moveTo"](et[0]-ji,et[1]-Qi)),N&&G.closePath()};G.fillRect(0,0,Fn,ni),G.globalCompositeOperation="destination-out",rt(C,1),G.fill(),G.globalCompositeOperation="source-over",G.lineWidth=8,G.stroke(),r.forEach(([,A,N])=>{rt(A,1),G.fill(),N.forEach(et=>{G.globalCompositeOperation="destination-out",rt(et,1),G.fill(),G.globalCompositeOperation="source-over",G.lineWidth=3,G.stroke()}),rt(A,1),G.lineWidth=3,G.stroke()}),a.forEach(([A,N])=>{rt(N),G.lineWidth=A+2.2,G.stroke()}),rt(o),G.lineWidth=21,G.stroke(),e.t.forEach(A=>A.b.forEach(N=>{rt(bn((N[0]+N[2])/2,(N[1]+N[3])/2,Math.atan2(N[3]-N[1],N[2]-N[0]),Math.hypot(N[2]-N[0],N[3]-N[1])+(N[4]?7:14),N[4]?N[4]+7:ic+8),1),G.fill()})),s.bl.forEach(A=>{rt(A[3],1),G.fill(),G.lineWidth=4,G.stroke()}),s.house.forEach(A=>{rt(bn(A[0],A[1],A[4]*Math.PI/180,A[2]+1.6,A[3]+1.6),1),G.fill()}),y.forEach(A=>{rt(bn(A[1],A[2],A[5]*Math.PI/180,A[3]+4.5,A[4]+4.5),1),G.fill()}),Me.chiem&&Me.chiem({op:rt,o:G,rect:bn,E:s});let xt=G.getImageData(0,0,Fn,ni).data,Xt=(A,N)=>{if(!ei(Xs,A,N))return!1;let et=Math.round(A-ji),ut=Math.round(N-Qi);return et<0||ut<0||et>=Fn||ut>=ni||xt[(ut*Fn+et)*4+3]<60};await jt();let Yt=(A,N,et)=>{let ut=A.attributes.position,ht=new de(N),Q=new de(et||N),qt=[];A.computeBoundingBox();let Jt=A.boundingBox.min.y,fe=A.boundingBox.max.y;for(let le=0;le<ut.count;le++){let se=ht.clone().lerp(Q,(ut.getY(le)-Jt)/(fe-Jt||1));qt.push(se.r,se.g,se.b)}return A.setAttribute("color",new Ae(qt,3)),A.index?A.toNonIndexed():A},te=n?0:1,he=(A,N,et,ut)=>{let ht=new Xi(A,te),Q=ht.attributes.position;for(let qt=0;qt<Q.count;qt++){let Jt=Math.sin(Q.getX(qt)*9+Q.getZ(qt)*7)*.09+1;Q.setXYZ(qt,Q.getX(qt)*Jt+N,Q.getY(qt)*.85*Jt+et,Q.getZ(qt)*Jt+ut)}return Yt(ht,"#1d351c","#6c8a45")},Se=di(n?[Yt(new cn(.12,.2,1.3,3,1,!0).translate(0,.6,0),"#6b5540"),he(1.5,0,2,0)]:[Yt(new cn(.12,.2,1.3,5).translate(0,.6,0),"#6b5540"),he(1.15,0,2.2,0),he(.85,.7,1.75,.35),he(.8,-.55,1.8,-.5)]);Se.computeVertexNormals();let be=[];for(let A=0;A<7;A++){let N=A/7*6.283,et=Math.cos(N),ut=Math.sin(N),ht=new $e,Q=.28;ht.setAttribute("position",new Ae([0,3.9,0,et*1.1-ut*Q,4.15,ut*1.1+et*Q,et*1.1+ut*Q,4.15,ut*1.1-et*Q,et*1.1-ut*Q,4.15,ut*1.1+et*Q,et*2,3.3,ut*2,et*1.1+ut*Q,4.15,ut*1.1-et*Q],3)),ht.setAttribute("uv",new Ae(new Array(12).fill(0),2)),ht.computeVertexNormals(),be.push(Yt(ht,"#3a6330","#7f9d50"))}let ye=di([Yt(new cn(.11,.19,4,5).translate(0,2,0),"#8a745a"),...be]),wt=[],Ft=[],D=(A,N,et)=>{Xt(A,N)&&wt.push([A,N,et])},At=(A,N,et,ut)=>{let ht=0;for(let Q=1;Q<A.length;Q++){let qt=A[Q-1],Jt=A[Q],fe=Math.hypot(Jt[0]-qt[0],Jt[1]-qt[1]);if(fe)for(ht+=fe;ht>=et;ht-=et){let le=1-(ht-et)/fe,se=-(Jt[1]-qt[1])/fe,ge=(Jt[0]-qt[0])/fe;ut(qt[0]+(Jt[0]-qt[0])*le+se*N,qt[1]+(Jt[1]-qt[1])*le+ge*N,Math.atan2(Jt[1]-qt[1],Jt[0]-qt[0]))}}},Dt=n?1.7:1;for(let[A,N]of a)Ce()&&await jt(),[-1,1].forEach(et=>At(N,et*(A/2+2.7),5.4*Dt,(ut,ht)=>D(ut+_e()-.5,ht+_e()-.5,.95+_e()*.55)));At(o,13,6*Dt,(A,N)=>D(A,N,1.1+_e()*.5)),At(o,-13,6*Dt,(A,N)=>D(A,N,1.1+_e()*.5));for(let[A,N]of r){Ce()&&await jt();let et=[...N,N[0]];[-1,1].forEach(ut=>At(et,ut*(A==="canal"?5:A==="lagoon"?9:6),8.5*Dt,(ht,Q)=>{Xt(ht,Q)&&(qh[A]?wt:Ft).push([ht,Q,.95+_e()*.5])}))}let Wt=(A,N)=>{let et=A.map(le=>le[0]),ut=A.map(le=>le[1]),ht=Math.min(...et),Q=Math.max(...et),qt=Math.min(...ut),Jt=Math.max(...ut),fe=(Q-ht)*(Jt-qt)*N/Dt;for(let le=0;le<fe;le++){let se=ht+_e()*(Q-ht),ge=qt+_e()*(Jt-qt);ei(A,se,ge)&&D(se,ge,.8+_e()*.7)}};for(let A of s.lots)Ce()&&await jt(),Wt(A,.017);s.uni&&Wt(s.uni,.03),s.house.forEach(A=>{_e()<.7/Dt&&D(A[0]+(_e()-.5)*7,A[1]+(_e()-.5)*7,.5+_e()*.35)});let _t=[];await jt(),Me.cay({add:D,scat:Wt,inP:ei,rnd:_e,low:n,tp:wt,pp:Ft,free:Xt,along:At,roads:a,E:s});let St=new tn,Ut=new de,Qt=(A,N,et,ut)=>{let ht=new gn(A,N,et.length);return et.forEach((Q,qt)=>{ut(Q,qt,ht),St.updateMatrix(),ht.setMatrixAt(qt,St.matrix)}),ht.castShadow=!0,ht.receiveShadow=!n,i.add(ht),ht},R=async(A,N,et,ut)=>{let ht=new gn(A,N,et.length);for(let Q=0;Q<et.length;Q++)Q%64===0&&Ce()&&await jt(),ut(et[Q],Q,ht),St.updateMatrix(),ht.setMatrixAt(Q,St.matrix);return ht.castShadow=!0,ht.receiveShadow=!n,i.add(ht),ht},T=new on({vertexColors:!0,side:je}),J=new on({vertexColors:!0}),Tt=(A,N,et)=>{St.position.set(A[0]-nn,0,A[1]-sn),St.rotation.set(0,_e()*6.28,0),St.scale.setScalar(A[2]*1.25),et.setColorAt(N,Ut.setHSL(.17+_e()*.13,.16+_e()*.26,.62+_e()*.32))};await jt();let dt=await xd(y,Qe,nn,sn,n);dt.meshes.forEach(A=>i.add(A)),l.push(...dt.night),dt.palms.forEach(([A,N,et])=>{(!n||_e()<.6)&&Ft.push([A+nn,N+sn,et])}),await R(Se,J,wt,Tt),await R(ye,T,Ft,Tt),await jt();let bt=new Qe,Rt=bn(0,0,0,1,1),lt=Le("#f1e9dc");bt.ring(Rt,0,.62,lt);let pt=bn(0,0,0,1.12,1.16),zt=Le("#ffffff");[[0,1],[1,2],[2,3],[3,0]].forEach(([A,N])=>{let et=pt[A],ut=pt[N],ht=[[-.22,0],[.22,0],[.22,0],[-.22,0]],Q=ht[N],qt=ht[A],Jt=ut[0]-et[0],fe=ut[1]-et[1],le=Math.hypot(Jt,fe),se=[-fe/le*.6,.8,Jt/le*.6];bt.quad([et[0],.6,et[1]],[ut[0],.6,ut[1]],[Q[0],1,Q[1]],[qt[0],1,qt[1]],se,[0,0,0,0,0,0,0,0],[.999,.999,.999])});let kt=bt.build(),F=["#9aa3aa","#8b949c","#a9a59d","#b98a72","#7f8a94"],mt=new Qe;mt.ring(Rt,0,.62,lt);let Pt=kt.clone();Pt.setIndex([...kt.index.array].slice(24));let Gt=new on({vertexColors:!0,side:je}),ee=(A,N,et)=>{St.position.set(A[0]-nn,0,A[1]-sn),St.rotation.set(0,-A[4]*Math.PI/180,0),St.scale.set(A[2],5.4*(A[5]||1),A[3]),et.setColorAt(N,Ut.set(et.userData.r?A[5]?["#b0674c","#a35a44","#8b949c","#c0b7a8"][_e()*4|0]:F[(A[0]/90+A[1]/120|0)%5]:"#ffffff").multiplyScalar(.92+_e()*.14))};if(s.house.length){let A=[...s.house,..._t],N=new gn(mt.build(),Gt,A.length),et=new gn(Pt,Gt,A.length);et.userData.r=1;for(let ut of[N,et]){for(let ht=0;ht<A.length;ht++)ht%64===0&&Ce()&&await jt(),ee(A[ht],ht,ut),St.updateMatrix(),ut.setMatrixAt(ht,St.matrix);ut.castShadow=!0,ut.receiveShadow=!n,i.add(ut)}}await jt();let $t=await Yh(["#f3efe6","#cfc8ba","#4f6473","#f3efe6"],!1,n),me=new Qe,It=new Qe,pe=new Qe,oe=[1,1,1],re=A=>A.map(N=>[N[0]-nn,N[1]-sn]),Re=(A,N)=>{let et=A.reduce((ut,ht)=>[ut[0]+ht[0]/A.length,ut[1]+ht[1]/A.length],[0,0]);return A.map(ut=>{let ht=Math.hypot(ut[0]-et[0],ut[1]-et[1]);return[et[0]+(ut[0]-et[0])*(1-N/ht),et[1]+(ut[1]-et[1])*(1-N/ht)]})},Xe=[],pn=Fx(n),Zs=([A,N,et,ut,ht=-.72])=>{let Q=re(ut),qt=et*ts*1.15;if(N==="school"||N==="uni"){let Jt=N==="uni"?Le("#b9bcbb"):[Le("#e07b3a"),Le("#4a7fb5"),Le("#d9d4c8")][A.length%3],fe=Q.reduce((le,se)=>[le[0]+se[0]/4,le[1]+se[1]/4],[0,0]);if(Q.forEach((le,se)=>{if(se===3&&N==="school")return;let ge=Q[(se+1)%4],De=ge[0]-le[0],Ee=ge[1]-le[1],qe=Math.hypot(De,Ee),mn=Math.atan2(Ee,De),He=(le[0]+ge[0])/2,Ze=(le[1]+ge[1])/2,Gn=Math.hypot(fe[0]-He,fe[1]-Ze),Xa=Math.min(6.5,qe*.3);wn(me,It,He+(fe[0]-He)/Gn*3.6,Ze+(fe[1]-Ze)/Gn*3.6,mn,qe-5,Xa,0,qt,oe,Jt)}),A==="VinUni"){let le=Le("#f7f3ea"),se=Le("#cfd0cb");[[17,0,11],[13,11,15],[9.5,15,23],[7,23,29],[4.6,29,34]].forEach(([ge,De,Ee])=>{wn(ge>9?me:It,It,fe[0],fe[1],.5,ge,ge,De,Ee,ge>9?oe:le,se),wn(It,It,fe[0],fe[1],.5,ge+.8,ge+.8,Ee-.5,Ee,le,se)}),Xe.push(["cone",fe[0],39,fe[1],2.2,10,"#f3ead6"],["cone",fe[0],45.5,fe[1],.7,5,"#e0b04a"])}}else if(N==="park")pn.add(Q,A);else if(N==="office"){let Jt=(se,ge,De)=>[se[0]+(ge[0]-se[0])*De,se[1]+(ge[1]-se[1])*De],fe=[Q[0],Jt(Q[0],Q[1],.5),Jt(Q[3],Q[2],.5),Q[3]],le=[Jt(Q[0],Q[1],.56),Q[1],Q[2],Jt(Q[3],Q[2],.56)];[[fe,qt],[le,qt*.8]].forEach(([se,ge])=>{pe.ring(se,0,ge,oe,12,12),It.cap(se,ge,Le("#8fa6b5")),pe.ring(Re(se,1.6),ge,ge+3.5,oe,12,12),It.cap(Re(se,1.6),ge+3.5,Le("#b9cbd6"))})}else if(N==="mall")It.ring(Q,0,qt*.72,Le("#f6f3ec")),pe.ring(Re(Q,2.5),qt*.72,qt,oe),It.cap(Q,qt*.72,Le("#dcd8cd")),It.cap(Re(Q,2.5),qt,Le("#e9ecec")),Xe.push(["vault",(Q[0][0]+Q[2][0])/2,qt,(Q[0][1]+Q[2][1])/2,50,12,ht]);else{if(N==="shop"||N==="med"){let Jt=Q,fe=(se,ge)=>[0,1].map(De=>(Jt[0][De]*(1-se)+Jt[1][De]*se)*(1-ge)+(Jt[3][De]*(1-se)+Jt[2][De]*se)*ge),le=Math.atan2(Jt[1][1]-Jt[0][1],Jt[1][0]-Jt[0][0]);for(let se=0;se<9;se++){let ge=fe(.16+se%3*.34,.18+(se/3|0)*.32),De=se%4===1;wn(It,It,ge[0],ge[1],le,6+_e()*5,4+_e()*3,qt,qt+(De?.5:1.8),Le(De?"#7fb35a":"#e9e6de"),Le(De?"#7fb35a":se%3?"#4f86ad":"#f3f1ea"))}}me.ring(Q,0,qt),It.cap(Q,qt,Le(N==="shop"?"#a9b0b3":"#d9d4c8"))}};for(let A of s.bl)Ce()&&await jt(),Zs(A);await jt();let is=yn(n,{map:$t.map,roughnessMap:$t.rough,roughness:1,vertexColors:!0,emissive:16777215,emissiveMap:$t.dim,emissiveIntensity:0}),Js=yn(n,{vertexColors:!0,roughness:.8}),[Ts,In]=On(128,128),Pn=yn(n,{map:(()=>{for(let A=0;A<8;A++)for(let N=0;N<8;N++)In.fillStyle=["#3f78a6","#2f6592","#5590bb","#285a86"][_e()*4|0],In.fillRect(A*16,N*16,16,16),In.fillStyle="rgba(205,225,238,.5)",In.fillRect(A*16,N*16,16,2),In.fillRect(A*16,N*16,1.5,16);return Cn(Ts,1)})(),roughness:.1,metalness:.5,emissive:16777215,emissiveMap:(()=>{let[A,N]=On(128,128);N.fillStyle="#0b1626",N.fillRect(0,0,128,128);for(let et=0;et<64;et++)_e()<.3&&(N.fillStyle=_e()<.7?"#ffcf86":"#cfe3ff",N.fillRect(et%8*16+2,(et>>3)*16+4,12,8));return Cn(A,1)})(),emissiveIntensity:0});l.push([is,"emissiveIntensity",0,1.2],[Pn,"emissiveIntensity",0,.8]);for(let[A,N]of[[me,is],[It,Js],[pe,Pn]]){Ce()&&await jt();let et=new ve(A.build(),N);et.castShadow=et.receiveShadow=!0,i.add(et)}Ce()&&await jt(),pn.build().forEach(A=>i.add(A)),l.push(...pn.night);let ss=yn(n,{color:6737872,roughness:.12,metalness:.3,side:je});Xe.forEach(A=>{let N;A[0]==="cone"?(N=new ve(new Dn(A[4],A[5],4),new on({color:A[6]})),N.position.set(A[1],A[2],A[3]),N.rotation.y=.5+Math.PI/4):(N=new ve(new cn(1,1,1,18,1,!1,0,Math.PI),ss),N.scale.set(A[5]*.35,A[4],A[5]/2),N.rotation.set(0,A[6],Math.PI/2,"YXZ"),N.position.set(A[1],A[2],A[3])),N.castShadow=!0,i.add(N)}),await jt();let rs=[];[...a.filter(A=>A[0]>=5),[16,o],[16,o]].forEach(([A,N])=>[-1,1].forEach(et=>At(N,et*A*.27,13,(ut,ht,Q)=>{_e()<.55&&ei(Xs,ut,ht)&&rs.push([ut,ht,Q])})));let mi=di([new cn(.71,.71,.5,4,1).rotateY(Math.PI/4).scale(1.6,1,.75).translate(0,.45,0),new cn(.5,.66,.42,4,1).rotateY(Math.PI/4).scale(1,1,.75).translate(-.1,.9,0)]);Qt(mi,yn(n,{roughness:.4}),rs,(A,N,et)=>{St.position.set(A[0]-nn,0,A[1]-sn),St.rotation.set(0,-A[2],0),St.scale.setScalar(1),et.setColorAt(N,Ut.set(["#f4f4f2","#2b2f33","#a8adb0","#b23a32","#2f5f93","#e8e6df"][_e()*6|0]))}),await jt();{let A=Me.thuyen.map((N,et)=>[...N,et*1.7]);Qt(di([new cn(.9,.5,.8,6).scale(2.2,1,1),new Dn(1.5,5,3).scale(1,1,.12).translate(0,3,0)]),yn(n,{roughness:.5}),A,(N,et,ut)=>{St.position.set(N[0]-nn,.5,N[1]-sn),St.rotation.set(0,N[2],0),St.scale.setScalar(1.15),ut.setColorAt(et,Ut.set(["#ffffff","#ffd23f","#ff7f50","#ffffff"][et%4]))})}let kn=[];r.forEach(([A,N])=>{qh[A]||A==="pearl"||(At([...N,N[0]],A==="lagoon"?5.5:3,A==="lagoon"?8:16,(et,ut)=>{!ei(N,et,ut)&&ei(Xs,et,ut)&&kn.push([et,ut])}),At([...N,N[0]],A==="lagoon"?-5.5:-3,A==="lagoon"?8:16,(et,ut)=>{!ei(N,et,ut)&&ei(Xs,et,ut)&&kn.push([et,ut])}))}),Qt(di([Yt(new Dn(1.35,.9,8).translate(0,1.9,0),"#8a6a40","#c79f62"),Yt(new cn(.09,.09,1.6,4).translate(0,.8,0),"#7a5f40")]),J,kn,(A,N,et)=>{St.position.set(A[0]-nn,.15,A[1]-sn),St.rotation.set(0,_e()*6,0),St.scale.setScalar(.9+_e()*.35),et.setColorAt(N,Ut.set("#ffffff"))}),await jt(),Me.rieng&&await Me.rieng({S:i,water:r,instA:R,mat:yn,low:n,night:l,Geo:Qe,col:Le,box:wn,rect:bn,tex:Cn,mkc:On,rnd:_e,E:s,along:At,inst:Qt,spline:qs,vm:J,o3:St,cT:Ut,free:Xt,tree:Se}),await jt();let jn=[],Ni=(A,N,et)=>ei(Xs,A,N)&&jn.push(A-nn,et,N-sn);a.forEach(([A,N])=>At(N,A/2+1.4,n?13:8.5,(et,ut)=>Ni(et,ut,3.2))),[-10,10].forEach(A=>At(o,A,13,(N,et)=>Ni(N,et,4))),r.forEach(([A,N])=>{qh[A]||[-7,7].forEach(et=>At([...N,N[0]],et,A==="lagoon"?7:10,(ut,ht)=>{ei(N,ut,ht)||Ni(ut,ht,1.6)}))}),dt.lamps.forEach(([A,N,et])=>jn.push(A,et,N));let[gi,L]=On(64,64),j=L.createRadialGradient(32,32,0,32,32,32);[[0,"rgba(255,244,214,1)"],[.14,"rgba(255,214,140,.9)"],[.4,"rgba(255,160,60,.28)"],[1,"rgba(255,140,40,0)"]].forEach(A=>j.addColorStop(...A)),L.fillStyle=j,L.fillRect(0,0,64,64);let ct=new $e;ct.setAttribute("position",new Ae(jn,3));let Nt=new Ti({map:Cn(gi),size:n?40:30,transparent:!0,opacity:0,depthWrite:!1,blending:ci,fog:!1}),Ot=new Hi(ct,Nt);Ot.renderOrder=6,Ot.frustumCulled=!1,i.add(Ot),l.push([Nt,"opacity",0,.85]),await jt();let ue=async(A,N)=>{let[et,ut]=On(2048,1024),ht=ut.createLinearGradient(0,0,0,1024);A.forEach(([fe,le])=>ht.addColorStop(fe,le)),ut.fillStyle=ht,ut.fillRect(0,0,2048,1024);let Q=(fe,le,se,ge,De,Ee)=>{for(let qe of[fe,fe-2048,fe+2048]){if(qe+se<0||qe-se>2048)continue;ut.save(),ut.translate(qe,le),ut.scale(1,ge);let mn=ut.createRadialGradient(0,0,0,0,0,se);mn.addColorStop(0,`rgba(${De},${Ee})`),mn.addColorStop(1,`rgba(${De},0)`),ut.fillStyle=mn,ut.fillRect(-se,-se,2*se,2*se),ut.restore()}};if(((fe,le,se,ge)=>Q(fe,le,se,.7,N?"255,244,214":"255,170,90",ge))(600,N?380:505,420,N?.5:.45),N)for(let fe=0;fe<44;fe++){Ce()&&await jt();let le=_e()*2048,se=395+_e()*88,ge=.35+(490-se)/130;for(let De=0;De<16;De++){let Ee=_e()-.5;Q(le+Ee*150*ge,se-(1-Ee*Ee*4)*_e()*26*ge,(9+_e()*17)*ge,.75,"255,255,255",.3)}Q(le,se+5*ge,62*ge,.16,"150,172,196",.22)}else for(let fe=0;fe<70;fe++){Ce()&&await jt();let le=_e()*2048,se=300+_e()*190;for(let ge=0;ge<7;ge++)Q(le+(_e()-.5)*260,se+(_e()-.5)*16,60+_e()*90,.13,["120,130,175","170,140,160","90,105,155","210,160,140"][_e()*4|0],.1)}let Jt=Cn(et);return Jt.wrapS=Gi,Jt},Fe=await ue([[0,"#1f66b4"],[.34,"#3f8fd6"],[.43,"#7fbbea"],[.485,"#d6e8f2"],[.5,"#f3ead8"],[1,"#b9c7a6"]],1),w=await ue([[0,"#0a1230"],[.25,"#14234c"],[.4,"#16254e"],[.455,"#243566"],[.482,"#4d5682"],[.499,"#bd8870"],[.506,"#46506f"],[1,"#141d38"]]);await jt();let B=new Ns(4200,32,24),ot=new ve(B,new Ln({map:Fe,side:hn,fog:!1,toneMapped:!1,depthWrite:!1})),it=new ve(B,new Ln({map:w,side:hn,fog:!1,toneMapped:!1,transparent:!0,opacity:0,depthWrite:!1}));ot.renderOrder=-2,it.renderOrder=-1,i.add(ot,it),l.push([it.material,"opacity",0,1]);for(let A of[ot,it])await jt(),t.initTexture(A.material.map);await jt();let nt=new us;nt.add(new ve(B,ot.material));let Bt=new Lr(t),ne=Bt.fromScene(nt,0,1,9e3).texture;await jt();let tt=new us,gt=new Ln({map:it.material.map,side:hn});tt.add(new ve(B,gt));let Et=Bt.fromScene(tt,0,1,9e3).texture;Bt.dispose(),i.environment=ne;let[Vt,ie]=On(128,128),Ht=ie.createRadialGradient(64,64,0,64,64,64);return[[0,"rgba(255,190,80,.95)"],[.45,"rgba(255,170,60,.5)"],[1,"rgba(255,150,40,0)"]].forEach(A=>Ht.addColorStop(...A)),ie.fillStyle=Ht,ie.fillRect(0,0,128,128),{night:l,halo:Cn(Vt),e1:ne,e2:Et,water:vt,trees:wt.length+Ft.length}}var ce=i=>document.querySelector(i),kr=i=>[...document.querySelectorAll(i)],zn=(i,t=1)=>i.toFixed(t).replace(".",","),ke=i=>String(i).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),Or=Me.TYPES,Ox=Object.keys(Or).filter(i=>i!=="a"),Dd=i=>{let t=i.filter(n=>n.th).length,e=i.length-t;return[e||!t?e+" t\xF2a":"",t?t+" khu th\u1EA5p t\u1EA7ng":""].filter(Boolean).join(" v\xE0 ")},ii=matchMedia("(prefers-reduced-motion: reduce)").matches,yt={type:"a",lo:null,hi:null,view:!1,vc:[],sel:null,dusk:null},Be,Ue=null;fetch("data.json").then(i=>{if(!i.ok)throw 0;return i.json()}).then(async i=>{Be=i,Be.by=Object.fromEntries(Be.t.map(s=>[s.k,s])),Wx(),es();try{Ue=await Yx(),ce("#stage").classList.add("ready"),Ue.sync()}catch{ce("#stage").classList.add("nogl"),ce("#stage-msg").textContent="Tr\xECnh duy\u1EC7t n\xE0y kh\xF4ng m\u1EDF \u0111\u01B0\u1EE3c b\u1EA3n \u0111\u1ED3 3D. B\u1ED9 l\u1ECDc v\xE0 danh s\xE1ch t\xF2a b\xEAn d\u01B0\u1EDBi v\u1EABn d\xF9ng b\xECnh th\u01B0\u1EDDng."}let t=new URLSearchParams(location.search),e=t.get("toa"),n=t.get("goc");e&&Be.by[e]&&Wa(e,!0),n&&Ue?Ue.view(n):e&&Be.by[e]&&Ue&&Ue.canh(e,t.get("canh"))}).catch(()=>{ce("#stage-msg").textContent="Ch\u01B0a t\u1EA3i \u0111\u01B0\u1EE3c d\u1EEF li\u1EC7u b\u1EA3n \u0111\u1ED3. Anh/Ch\u1ECB th\u1EED t\u1EA3i l\u1EA1i trang, ho\u1EB7c xem b\u1EA3ng gi\xE1 theo t\xF2a b\xEAn d\u01B0\u1EDBi."});var $s=i=>i.p[yt.type],Bn=()=>yt.lo!=null||yt.hi!=null||yt.view,Ys=()=>yt.dusk??Bn(),Od=i=>(yt.lo==null||i>=yt.lo)&&(yt.hi==null||i<=yt.hi),Bd=i=>i[1]==="k"?(yt.lo==null||i[4]>=yt.lo)&&(yt.hi==null||i[3]<=yt.hi):Od(i[0]),Vr=["b\u1EAFc","\u0111\xF4ng b\u1EAFc","\u0111\xF4ng","\u0111\xF4ng nam","nam","t\xE2y nam","t\xE2y","t\xE2y b\u1EAFc"],zd=["","nh\xECn xa","nh\xECn r\xF5","nh\xECn g\u1EA7n"],kd=["eco","boi","cv"],Gr=(i,t)=>i.vl.find(e=>e[0]===t),Ha=i=>Be.vc.find(t=>t[0]===i),sc=i=>i.length>1?i.slice(0,-1).join(", ")+" v\xE0 "+i[i.length-1]:i[0]||"",Bx=i=>/^(Hồ|Công|Pháo|Bể|Nhánh|Biển|Kênh|Sông|Vườn|Khuôn|Điểm) /.test(i)?i[0].toLowerCase()+i.slice(1):i,Gd=i=>i[0].toUpperCase()+i.slice(1),Jh=i=>Bx(Ha(i)[2]||Ha(i)[1]),Kh=i=>i<5?"g\u1EA7n nh\u01B0 m\u1ECDi t\u1EA7ng":"t\u1EEB kho\u1EA3ng t\u1EA7ng "+i,Vd=i=>i?i<15?", ngay s\xE1t":`, c\xE1ch kho\u1EA3ng ${i<995?Math.round(i/10)*10+" m":zn(i/1e3)+" km"}`:"",zx=i=>i?". T\u1EEB xa th\u1EA5y th\xE1p tr\u01B0\u1EE3t, m\xE1i v\xF2m tr\u01B0\u1EDBc; m\u1EB7t h\u1ED3 "+(i>90?"g\u1EA7n nh\u01B0 b\u1ECB m\xE1i nh\xE0 ph\xEDa tr\u01B0\u1EDBc che":"ch\u1EC9 l\u1ED9 m\u1ED9t ph\u1EA7n, t\u1EEB kho\u1EA3ng t\u1EA7ng "+i):"",Hd=i=>(typeof i[3]=="string"?i[3]:i[3].map(([t,e])=>`m\u1EB7t ${sc(t.map(n=>Vr[n]))} ${Kh(e)}`).join("; "))+Vd(i[2])+zx(i[5]),Nd=" L\u1ECBch b\u1EAFn \u0111\u1ED5i theo t\u1EEBng \u0111\u1EE3t, n\xEAn h\u1ECFi l\u1EA1i tr\u01B0\u1EDBc khi \u0111i xem.",kx={eco:" \u0110\u1EB9p nh\u1EA5t l\xFAc l\xEAn \u0111\xE8n, tr\u1EDDi m\xF9 th\xEC kh\xF3 th\u1EA5y.",phao:Nd,phao2:Nd},Ud=i=>i==="phao"||i==="phao2",Gx={phao2:10},$h=(i,t,e)=>{let n=Gr(i,t),s=n&&typeof n[3]!="string"&&n[3].find(r=>r[0].includes(e));return s?s[1]:99},Wd=(i,t)=>Vr.map((e,n)=>[n,Math.max(...t.map(s=>$h(i,s,n)))]).sort((e,n)=>e[1]-n[1]).find(e=>e[1]<99),Vx=i=>{let t=i.vl.map(e=>e[0]).filter(e=>!kd.includes(e));return Vr.map((e,n)=>{let s=t.filter(r=>$h(i,r,n)<99);return{i:n,L:s,n:Math.max(0,...s.map(r=>$h(i,r,n)))}}).sort((e,n)=>n.L.length-e.L.length||e.n-n.n)[0]},Xd=i=>!yt.view||(yt.vc.length?yt.vc.every(t=>Gr(i,t)):i.vr===2),qd=i=>{let t=$s(i);return t?Bd(t):yt.lo==null&&yt.hi==null&&(!i.th||yt.type==="a")},Yd=i=>qd(i)&&Xd(i),Hx=i=>i.l.filter(([t,e])=>(yt.type==="a"||String(e)===yt.type)&&Od(t)).length,Fd=i=>zn(i,i%1?1:0),ns=i=>i?i[1]==="k"?(i[3]===i[4]?"":Fd(i[3])+"\u2013")+Fd(i[4])+" t\u1EF7":(i[1]==="o"?"":"\u2248")+zn(i[0])+" t\u1EF7":"ch\u01B0a c\xF3 gi\xE1";function Zh(){let i=yt.lo,t=yt.hi,e=n=>zn(n,n%1?1:0);return i==null&&t==null?"":i==null?`d\u01B0\u1EDBi ${e(t)} t\u1EF7`:t==null?`t\u1EEB ${e(i)} t\u1EF7`:`${e(i)}\u2013${e(t)} t\u1EF7`}function Wx(){let i=ce("#amdlg");ce("#amx").onclick=()=>i.close(),i.addEventListener("click",s=>{s.target===i&&i.close()}),i.addEventListener("click",s=>{performance.now()-Zd<450&&(s.stopPropagation(),s.preventDefault())},!0),ce("#amprev").onclick=()=>zr(Br-1),ce("#amnext").onclick=()=>zr(Br+1),ce("#amsee").onclick=()=>{i.close(),ce("#stage").scrollIntoView({block:"center",behavior:ii?"auto":"smooth"}),yt.amk=Br,Ue.mode("am"),Ue.see(Br)},kr("[data-type]").forEach(s=>s.onclick=()=>{yt.type=s.dataset.type,es()}),kr("[data-r]").forEach(s=>s.onclick=()=>{let r=s.getAttribute("aria-pressed")==="true",[a,o]=s.dataset.r.split("-");yt.lo=r||!a?null:+a,yt.hi=r||!o?null:+o,ce("#lo").value=yt.lo??"",ce("#hi").value=yt.hi??"",es()});let t=s=>{let r=parseFloat(String(s).replace(",","."));return r>0?r:null},e=()=>{yt.lo=t(ce("#lo").value),yt.hi=t(ce("#hi").value),yt.lo!=null&&yt.hi!=null&&yt.lo>yt.hi&&([yt.lo,yt.hi]=[yt.hi,yt.lo]),es()},n;["lo","hi"].forEach(s=>ce("#"+s).oninput=()=>{clearTimeout(n),n=setTimeout(e,350)}),ce("#fview").onchange=s=>{yt.view=s.target.checked,yt.vc=[],es()},ce("#vcs").innerHTML=Be.vc.map(([s,r,a])=>`<button type="button" class="fc" data-vc="${s}">${ke(a||r)} <small></small></button>`).join(""),kr("[data-vc]").forEach(s=>s.onclick=()=>{let r=s.dataset.vc;yt.vc=yt.vc.includes(r)?yt.vc.filter(a=>a!==r):[...yt.vc,r],es()}),ce("#reset").onclick=()=>{yt.type="a",yt.lo=yt.hi=yt.dusk=null,yt.view=!1,yt.vc=[],ce("#lo").value=ce("#hi").value="",ce("#fview").checked=!1,es(),Ue&&Ue.home()},document.addEventListener("click",s=>{let r=s.target.closest("[data-am]");if(r){zr(+r.dataset.am);return}let a=s.target.closest("[data-toa]");if(a){ce("#amdlg").open&&ce("#amdlg").close(),s.preventDefault(),Wa(a.dataset.toa,!0),a.closest(".belowmap")&&ce("#ban-do").scrollIntoView({behavior:ii?"auto":"smooth"});return}let o=s.target.closest("[data-goc]");if(o&&Ue){Ue.view(o.dataset.goc);let u=ce("#stage").getBoundingClientRect();(u.top<0||u.bottom>innerHeight)&&ce("#stage").scrollIntoView({block:"center",behavior:ii?"auto":"smooth"});return}let l=s.target.closest("[data-canh]");if(l&&Ue){l.dataset.tu!==yt.sel&&Wa(l.dataset.tu,!1),Ue.canh(l.dataset.tu,l.dataset.canh);let u=ce("#stage").getBoundingClientRect();(u.top<0||u.bottom>innerHeight)&&ce("#stage").scrollIntoView({block:"center",behavior:ii?"auto":"smooth"});return}let h=s.target.closest("[data-loc]");if(h){yt.view=!0,yt.vc=[h.dataset.loc],ce("#fview").checked=!0,yt.sel&&(yt.sel=null),es(),Ue&&Ue.home(),ce("#ban-do").scrollIntoView({behavior:ii?"auto":"smooth"});return}let c=s.target.closest("[data-settype]");if(c){yt.type=c.dataset.settype,es();return}let m=s.target.closest("[data-xe]");if(m){zr(+m.dataset.xe);return}let f=s.target.closest("[data-ask]");if(f){let u=document.querySelector('[name="ghi-chu"]');u&&(u.value="Quan t\xE2m "+(Be.by[f.dataset.ask].th?"":"t\xF2a ")+Be.by[f.dataset.ask].n+(Zh()?", t\u1EA7m ti\u1EC1n "+Zh():"")+(yt.type!=="a"?", "+Or[yt.type]:""))}s.target.closest("#pclose")&&(yt.sel=null,jh(),Ue&&Ue.sync(),matchMedia("(max-width: 1000px)").matches&&ce("#stage").scrollIntoView({block:"center",behavior:ii?"auto":"smooth"}))}),ce("#mini").onclick=()=>ce("#panel").scrollIntoView({behavior:ii?"auto":"smooth",block:"start"})}function es(){kr("[data-type]").forEach(o=>o.setAttribute("aria-pressed",o.dataset.type===yt.type)),kr("[data-r]").forEach(o=>{let[l,h]=o.dataset.r.split("-");o.setAttribute("aria-pressed",(l?+l:null)===yt.lo&&(h?+h:null)===yt.hi)});let i=o=>{let l=$s(o);return l?l[1]==="k"?l[3]:l[0]:99},t=o=>Math.min(...yt.vc.map(l=>Gr(o,l)[1]))+(yt.vc.length>1&&Wd(o,yt.vc)?9:0),e=Be.t.filter(Yd).sort((o,l)=>(yt.vc.length?t(l)-t(o):0)||i(o)-i(l));ce("#fvc").hidden=!yt.view,yt.view&&kr("[data-vc]").forEach(o=>{let l=o.dataset.vc,h=yt.vc.includes(l),c=h?yt.vc:[...yt.vc,l],m=Be.t.filter(f=>qd(f)&&c.every(u=>Gr(f,u))).length;o.setAttribute("aria-pressed",h),o.disabled=!m&&!h,o.lastElementChild.textContent=m});let n=Bn(),s=Zh();n&&(yt.nk||yt.am)&&Ue&&Ue.mode("apt");let r=Be.t.filter(o=>o.p[yt.type]||yt.type==="a");ce("#count").innerHTML=n?`<b>${Me.khu2?Dd(e):e.length+"/"+Be.t.length+" t\xF2a"}</b> ph\xF9 h\u1EE3p: ${[s&&Me.gia+" "+Or[yt.type]+" "+s,yt.vc.length?"nh\xECn ra "+sc(yt.vc.map(Jh)):yt.view&&"c\xF3 m\u1EB7t nh\xECn g\u1EA7n ho\u1EB7c nh\xECn r\xF5 c\u1EA3nh \u0111\u1EB9p"].filter(Boolean).join(", ")}${yt.view&&!yt.vc.length?". Ch\u1ECDn c\u1EA3nh \u1EDF tr\xEAn \u0111\u1EC3 l\u1ECDc k\u1EF9 h\u01A1n, t\xEDnh c\u1EA3 n\u01A1i nh\xECn xa.":""}`:`<b>${Dd(Me.khu2?r:Be.t)}</b>, \u0111ang xem ${Me.gia} ${Or[yt.type]}`;let a="";if(s&&e.length<8){let o=Ox.filter(l=>l!==yt.type).map(l=>[l,Be.t.filter(h=>h.p[l]&&Bd(h.p[l])&&Xd(h)).length]).filter(l=>l[1]);o.length?a=(e.length?"Mu\u1ED1n th\xEAm l\u1EF1a ch\u1ECDn? ":`Kh\xF4ng ${Me.dv} n\xE0o c\xF3 ${Me.gia} ${Or[yt.type]} ${s}. `)+`V\u1EDBi t\u1EA7m n\xE0y, th\u1EED xem: ${o.map(([l,h])=>`<button type="button" class="lk" data-settype="${l}">${Or[l]} (${h} ${Me.dv})</button>`).join(" ")}`:e.length||(a="Ch\u01B0a c\xF3 t\xF2a n\xE0o kh\u1EDBp. Anh/Ch\u1ECB n\u1EDBi kho\u1EA3ng gi\xE1 ho\u1EB7c b\u1ECF l\u1ECDc h\u01B0\u1EDBng nh\xECn.")}ce("#hint").innerHTML=a,ce("#hint").hidden=!a,ce("#list").innerHTML=n?e.map(o=>{let l=$s(o),h=s?Hx(o):0;return`<li><button type="button" data-toa="${o.k}"><b>${ke(o.n)}</b><span class="lp">${ns(l)}</span><small>${ke(Be.z[o.z].e||Be.z[o.z].n)}${s?` \xB7 ${o.l.length?h+" tin rao trong t\u1EA7m":l&&l[1]==="k"?"kho\u1EA3ng tham kh\u1EA3o":"ch\u01B0a c\xF3 tin ri\xEAng"}`:""}</small>${yt.view?`<small class="lv">${ke(Xx(o))}</small>`:""}</button></li>`}).join(""):"",ce("#listbox h2").textContent=`${Me.khu2?"N\u01A1i":"T\xF2a"} ph\xF9 h\u1EE3p, ${yt.vc.length?"nh\xECn g\u1EA7n x\u1EBFp tr\u01B0\u1EDBc":"gi\xE1 t\u1EEB th\u1EA5p \u0111\u1EBFn cao"}`,ce("#listbox").hidden=!n||!e.length,jh(),Ue&&Ue.sync()}function Xx(i){if(yt.vc.length>1){let e=Wd(i,yt.vc);return e?`M\u1EB7t ${Vr[e[0]]} th\u1EA5y c\u1EA3 ${yt.vc.length} c\u1EA3nh, ${Kh(e[1])}`:i.th?"M\u1ED7i c\u1EA3nh \u1EDF m\u1ED9t d\xE3y kh\xE1c nhau":"M\u1ED7i c\u1EA3nh \u1EDF m\u1ED9t m\u1EB7t kh\xE1c nhau c\u1EE7a t\xF2a"}let t=yt.vc.length&&Gr(i,yt.vc[0]);return t?Gd((t[1]?zd[t[1]]+", ":"")+Hd(t)):"Th\u1EA5y "+sc(i.vl.filter(e=>e[1]>1&&!kd.includes(e[0])).map(e=>Jh(e[0])))}function Wa(i,t){yt.sel=i,jh(),Ue&&(Ue.sync(),t&&Ue.fly(i))}function jh(){let i=ce("#panel"),t=Be.by[yt.sel],e=ce("#mini");if(e.hidden=!t,i.parentNode.classList.toggle("co-toa",!!t),!t){i.innerHTML=ce("#ptpl").innerHTML;return}let n=Be.z[t.z],s=$s(t);e.innerHTML=`<b>${ke(t.n)}</b> ${ns(s)} <span>Xem \u01B0u, nh\u01B0\u1EE3c \u0111i\u1EC3m \u2193</span>`;let r=Me.chung(n),a=(b,g)=>{let p=t.p[b];return p?p[1]==="k"?`<tr${b===yt.type?' class="on"':""}><th>${g}</th><td><b>${ns(p)}</b></td><td><small>${ke(p[5]||"kho\u1EA3ng tham kh\u1EA3o")}</small></td></tr>`:`<tr${b===yt.type?' class="on"':""}><th>${g}</th><td><b>${ns(p)}</b></td><td>${zn(p[3])===zn(p[4])?zn(p[3]):zn(p[3])+"\u2013"+zn(p[4])} t\u1EF7<small>${p[1]==="o"?p[2]+" tin c\u1EE7a t\xF2a":p[2]+" tin "+r}</small></td></tr>`:`<tr><th>${g}</th><td colspan="2">Ch\u01B0a c\xF3 d\u1EEF li\u1EC7u</td></tr>`},o=(b,g)=>{let p=t.p[b];return p?`<tr${b===yt.type?' class="on"':""}><th>${g}</th><td colspan="2"><b>${ns(p)}</b><small>${ke(p[5]||"")}</small></td></tr>`:""},l=b=>"<ul>"+b.map(g=>`<li>${ke(g)}</li>`).join("")+"</ul>",h=b=>Math.max(1,Math.round(b*75/1e3/20*60)),c=Object.entries(t.w).sort((b,g)=>b[1]-g[1]).map(([b,g])=>`<li><span>${b}</span><b>${g<=15?`${g} ph\xFAt \u0111i b\u1ED9`:`${h(g)} ph\xFAt \u0111i xe`}</b></li>`).join(""),m=t.th?null:Vx(t),f=m&&m.L.length>1?`M\u1EB7t ${Vr[m.i]}, ${Kh(m.n)}, th\u1EA5y c\xF9ng l\xFAc ${ke(sc(m.L.map(Jh)))}.`:"",u=t.p.a&&t.p.a[1]==="o",_=Be.am.map((b,g)=>[g,b.xe&&!b.cho?$d(t,b):1e9]).sort((b,g)=>b[1]-g[1])[0];i.innerHTML=`<div class="ph1"><div><p class="eyebrow">${ke(n.e||n.n)}</p><h2>${ke(t.n)}</h2></div><button type="button" id="pclose" aria-label="\u0110\xF3ng">\xD7</button></div>
  <p class="pmeta">${t.mo?ke(t.mo):`${t.f} t\u1EA7ng${t.u?` \xB7 ${t.u.toLocaleString("vi-VN")} c\u0103n`:""}`} \xB7 ${ke(n.h)}</p>
  ${t.ap?`<p class="warn">${ke(typeof t.ap=="string"?t.ap:"V\u1ECB tr\xED t\xF2a n\xE0y tr\xEAn b\u1EA3n \u0111\u1ED3 l\xE0 g\u1EA7n \u0111\xFAng: t\xE0i li\u1EC7u em c\xF3 ch\u1EC9 r\xF5 l\xF4 \u0111\u1EA5t, ch\u01B0a r\xF5 t\xF2a n\xE0o \u0111\u1EE9ng tr\u01B0\u1EDBc, t\xF2a n\xE0o \u0111\u1EE9ng sau.")}</p>`:""}
  ${t.th?`<table class="ptab ptk"><caption>Kho\u1EA3ng ${Me.gia}</caption><tbody>${Me.HANGTT.map(b=>o(...b)).join("")}</tbody></table>`:`<table class="ptab"><caption>${t.p.a&&t.p.a[1]==="k"?"M\u1EE9c gi\xE1 d\u1EF1 ki\u1EBFn":"Gi\xE1 rao trung b\xECnh"}</caption><tbody>${Me.HANG.map(b=>a(...b)).join("")}</tbody></table>`}
  ${n.gia?`<p class="warn">${ke(n.gia)}</p>`:u||t.th?"":t.p.a?`<p class="warn">D\u1EA5u \u2248: t\xF2a n\xE0y qu\xE1 \xEDt tin rao n\xEAn d\xF9ng s\u1ED1 c\u1EE7a ${r}.</p>`:'<p class="warn">Ch\u1EE7 \u0111\u1EA7u t\u01B0 ch\u01B0a c\xF4ng b\u1ED1 t\xEAn t\xF2a n\xE0y n\xEAn em ch\u01B0a g\u1EAFn gi\xE1.</p>'}
  <h3>${t.th?"V\u1ECB tr\xED":"H\u01B0\u1EDBng nh\xECn"} ${t.vr===2?'<span class="tag2">H\u01B0\u1EDBng \u0111\u1EB9p</span>':""}</h3><p>${ke(t.v)}${t.th?"":` <small>${t.vs==="r"?"Theo ghi ch\xFA trong tin rao.":"Suy t\u1EEB v\u1ECB tr\xED tr\xEAn b\u1EA3n \u0111\u1ED3, ch\u01B0a ki\u1EC3m t\u1EA1i c\u0103n."}</small>`}</p>
  ${t.vl.length?`<h3>C\u1EA3nh nh\xECn th\u1EA5y${t.th?"":", theo m\u1EB7t v\xE0 t\u1EA7ng"}</h3>${f?`<p class="nc">${f}</p>`:""}<ul class="vls">${t.vl.map(b=>`<li><b>${ke(Ha(b[0])[1])}</b>${b[1]?` <span class="muc m${b[1]}">${zd[b[1]]}</span>`:""}<span class="vx">${ke(Gd(Hd(b)))}.${kx[b[0]]||""}${b[4]?` <button type="button" class="lk" data-canh="${b[0]}" data-tu="${t.k}" aria-label="Xem th\u1EED t\u1EEB ban c\xF4ng: ${ke(Ha(b[0])[1])}">Xem th\u1EED</button>`:""}</span></li>`).join("")}</ul><p class="tiny">Em t\xEDnh t\u1EEB v\u1ECB tr\xED v\xE0 chi\u1EC1u cao nh\xE0 tr\xEAn b\u1EA3n \u0111\u1ED3, c\xF3 th\u1EC3 l\u1EC7ch v\xE0i t\u1EA7ng. C\xE2y l\u1EDBn ho\u1EB7c nh\xE0 x\xE2y sau c\xF3 th\u1EC3 che b\u1EDBt, n\xEAn l\xEAn \u0111\xFAng c\u0103n \u0111\u1EC3 xem.</p>`:""}
  <h3>V\xEC sao c\xF3 gi\xE1 n\xE0y</h3><p>${ke(n.why)}</p>
  <div class="pc"><div class="pro"><h3>\u01AFu \u0111i\u1EC3m</h3>${l(n.pro)}</div><div class="con"><h3>Nh\u01B0\u1EE3c \u0111i\u1EC3m</h3>${l(n.con)}</div></div>
  <h3>Ch\u1ED7 \u0111\u1EC3 \xF4 t\xF4</h3><p class="oto">${n.xe?ke(n.xe):`${n.ham?`<b>${n.ham} t\u1EA7ng h\u1EA7m.</b>`:"<b>Em ch\u01B0a c\xF3 t\xE0i li\u1EC7u ghi s\u1ED1 t\u1EA7ng h\u1EA7m.</b>"} Nh\xE0 \u0111\u1EC3 xe nhi\u1EC1u t\u1EA7ng g\u1EA7n nh\u1EA5t: <button type="button" class="lk" data-xe="${_[0]}">${ke(Be.am[_[0]].n)}</button>, kho\u1EA3ng ${_[1]} ph\xFAt \u0111i b\u1ED9. ${n.ham===1?"Nh\xE0 c\xF3 \xF4 t\xF4 n\xEAn h\u1ECFi ban qu\u1EA3n l\xFD c\xF2n su\u1EA5t g\u1EEDi th\xE1ng kh\xF4ng, r\u1ED3i m\u1EDBi \u0111\u1EB7t c\u1ECDc.":"Su\u1EA5t g\u1EEDi th\xE1ng v\xE0 m\u1EE9c ph\xED c\u1EA7n h\u1ECFi ban qu\u1EA3n l\xFD t\u1EA1i th\u1EDDi \u0111i\u1EC3m mua."}${n.xeq?" "+ke(n.xeq):""}`}</p>
  <h3>C\u01B0 d\xE2n \u0111\u01B0\u1EE3c d\xF9ng</h3>${l(n.am)}
  <h3>\u0110i l\u1EA1i trong khu</h3><ul class="walk">${c}</ul><p class="tiny">\u01AF\u1EDBc t\xEDnh t\u1EEB b\u1EA3n \u0111\u1ED3: \u0111i b\u1ED9 4,5 km/gi\u1EDD, xe 20 km/gi\u1EDD, ch\u01B0a t\xEDnh th\u1EDDi gian ch\u1EDD thang m\xE1y v\xE0 g\u1EEDi xe.</p>
  <div class="pcta"><a class="btn btn-primary" href="#lien-he" data-ask="${t.k}">H\u1ECFi c\u0103n ${t.th?"":"t\xF2a "}${ke(t.n)}</a>${n.u?`<a class="btn btn-ghost" href="${n.u}">Trang ${ke(n.n)}</a>`:""}</div>`,i.scrollTop=0}var $d=(i,t)=>Math.max(1,Math.round(Math.hypot(i.c[0]-t.x,i.c[1]-t.y)*2.95*1.35/75)),qx=i=>Be.t.map(t=>[t,$d(t,i)]).sort((t,e)=>t[1]-e[1]).slice(0,4),Br=0,Zd=-999,Jd=".webp?v=2";function zr(i){Br=(i+Be.am.length)%Be.am.length;let t=Be.am[Br],e=ce("#amdlg");ce("#amimg").src=`ti/${t.k}${Jd}`,ce("#amimg").alt=t.n,ce("#amname").textContent=t.n,ce("#amkind").textContent={c:"\u1EA2nh ch\u1EE5p",p:"\u1EA2nh ph\u1ED1i c\u1EA3nh",m:"\u1EA2nh minh h\u1ECDa",b:"H\xECnh d\u1EF1ng tr\xEAn b\u1EA3n \u0111\u1ED3 n\xE0y"}[t.l]+(t.ng?" \xB7 "+t.ng:""),ce("#amtext").textContent=t.d,ce("#amnear").innerHTML=qx(t).map(([n,s])=>`<button type="button" class="fc" data-toa="${n.k}">${ke(n.s||n.n)} <small>${s} ph\xFAt</small></button>`).join(""),ce("#amsee").hidden=!Ue,e.open||e.showModal(),e.scrollTop=0}async function Yx(){let i=ce("#stage"),t=ce("#gl"),e=ce("#labels"),n=ce("#lines"),s=i.clientWidth<700||matchMedia("(pointer: coarse)").matches,r=new Zl({canvas:t,antialias:!0,powerPreference:"high-performance"}),a=Math.min(devicePixelRatio||1,s?1.75:2);r.setPixelRatio(a),r.toneMapping=Ca,r.toneMappingExposure=1.06,r.shadowMap.enabled=!0,r.shadowMap.type=Fs,r.shadowMap.autoUpdate=!1,r.shadowMap.needsUpdate=!0;let o=new us,l=new Tn(34,1,6,9500);o.fog=new ra(14674150,1100,4700);let h=new wa(13624309,9212528,1),c=new Aa(16770751,3.6);c.position.set(-560,470,330),c.castShadow=!0;{let L=c.shadow.camera;[L.right,L.top]=Me.bong,L.left=-L.right,L.bottom=-L.top,L.near=50,L.far=1700,c.shadow.mapSize.setScalar(s?2048:4096),c.shadow.bias=-6e-4,c.shadow.normalBias=.9}o.add(h,c);let m=(L,j,ct=0)=>new Y(L-nn,ct,j-sn);await jt();let f=await Ld(o,r,Be,s),u={},_=[],b=[],g={},p=Id(),M=new Zn(1,1).rotateX(-Math.PI/2),v=new tn,x=new Ln({color:14042437,side:2,transparent:!0,opacity:.9});for(let L of Be.t){(!g[L.z]||L.th||Ce())&&await jt();let j=g[L.z]||(g[L.z]=L.th?Me.matnha(L,s):await Yh(Fr[L.z],L.z==="lop",s)),[ct,Nt,Ot,ue,Fe,w]=L.th?await Me.khoinha(L,Be,s):Pd(L),B=yn(s,{map:j.map,roughnessMap:j.rough,roughness:1,metalness:.05,vertexColors:!0,emissive:16777215,emissiveMap:j.dim,emissiveIntensity:0}),ot=yn(s,{vertexColors:!0,roughness:.85,emissive:16755002,emissiveIntensity:0});[[ct,B],[Nt,ot]].forEach(([tt,gt])=>{let Et=new ve(tt,gt);Et.castShadow=Et.receiveShadow=!0,Et.userData.k=L.k,o.add(Et),L.th||(_.push(Et),b.push(Et))});let it=null;if(L.th){let tt=new ve(Fe,x);tt.visible=!1,tt.userData.k=L.k,o.add(tt),_.push(tt),it=new ve(w,x),it.visible=!1,o.add(it)}let nt=yn(s,{color:Fr[L.z][3],vertexColors:!0,roughness:.8,emissive:16755002,emissiveIntensity:0});if(!s&&!L.th){let tt=new gn(p,nt,ue.length/6);for(let gt=0;gt<ue.length;gt+=6)v.position.set(ue[gt],ue[gt+1],ue[gt+2]),v.rotation.y=-ue[gt+3]+(ue[gt+4]<0?Math.PI:0),v.scale.set(ue[gt+5],ts,.95),v.updateMatrix(),tt.setMatrixAt(gt/6,v.matrix);tt.receiveShadow=!0,o.add(tt),b.push(tt)}let Bt=new ve(M,new Ln({map:f.halo,transparent:!0,opacity:0,depthWrite:!1,blending:ci,fog:!1}));Bt.position.set(L.c[0]-nn,.9,L.c[1]-sn),Bt.scale.set(78,1,78),Bt.renderOrder=5,Bt.visible=!1,o.add(Bt);let ne=document.createElement("button");ne.type="button",ne.className="gtag",ne.tabIndex=-1,ne.dataset.toa=L.k,e.appendChild(ne),u[L.k]={t:L,m:B,top:ot,bm:nt,bc:new de(Fr[L.z][3]),halo:Bt,fx:j,e:ne,vien:it,a:m(L.c[0],L.c[1],Ot+7),hy:Ot,cur:0,dim:0,w:0}}await jt();let E=new ve(new ya(24,28,48),x);E.rotation.x=-Math.PI/2,E.visible=!1,o.add(E);let S=!1,d=Me.marks(Kn).map(([L,j,ct,Nt=3,Ot=0])=>{let ue=document.createElement("span");return ue.className="mk",ue.textContent=L,e.appendChild(ue),{e:ue,n:L,k:Ot,a:m(j,ct,Nt)}}),y={e:document.createElement("span"),n:"",k:3,a:new Y};y.e.className="mk mkc",e.appendChild(y.e),d.push(y);let P=ce("#cap"),C=null,k=null,X=(()=>{let L=[],j=[],ct=new de,Nt=52;[[-27,27,4,16761946],[-10,39,-6,16738908],[8,30,6,7326719],[25,37,-3,16770976],[0,21,9,13208575]].forEach(([Fe,w,B,ot],it)=>{let nt=9+it%3*2.4;for(let Bt=0;Bt<Nt;Bt++){let ne=1-2*(Bt+.5)/Nt,tt=Bt*2.39996,gt=Math.sqrt(1-ne*ne);for(let Et=3;Et<10;Et++){let Vt=Et/9;L.push(Fe+Math.cos(tt)*gt*nt*Vt,w+ne*nt*Vt-Vt*Vt*2,B+Math.sin(tt)*gt*nt*Vt),ct.set(ot).multiplyScalar(.2+Vt*.8),j.push(ct.r,ct.g,ct.b)}}});let Ot=new $e;Ot.setAttribute("position",new Ae(L,3)),Ot.setAttribute("color",new Ae(j,3));let ue=new Hi(Ot,new Ti({size:2.1,map:f.halo,vertexColors:!0,transparent:!0,depthWrite:!1,blending:ci,fog:!1}));return ue.visible=!1,ue.frustumCulled=!1,ue.renderOrder=6,o.add(ue),ue})();await jt();let I=Be.am.map((L,j)=>{let ct=document.createElement("button");return ct.type="button",ct.className="am",ct.tabIndex=-1,ct.innerHTML=`<img src="ti/${L.k}-nho${Jd}" width="228" height="152" alt="" decoding="async"><span>${ke(L.n)}</span>`,ct.onclick=()=>zr(j),e.appendChild(ct),{e:ct,q:L,a:m(L.x,L.y,L.h)}}),H=Be.env.nk.filter(L=>L[6]).map(L=>{let j=document.createElement("span");return j.className="nk nk-"+({ten:"s",bad:"s",bas:"s",foot:"s",gym:"s",pool:"w",poolr:"w",pond:"w",splash:"w",jap:"g",yoga:"g",play:"k",gard:"g",lawn:"g",gazebo:"g",petal:"g",bbq:"k"}[L[0]]||"p"),j.textContent=L[6],e.appendChild(j),{e:j,z:Me.nkz[L[7]]||L[7],a:m(L[1],L[2],{light:13,clock:15,eiffel:13}[L[0]]||3.5)}}),q=Be.am.map((L,j)=>({q:L,i:j})).filter(L=>L.q.xe).map(({q:L,i:j})=>{let ct=document.createElement("button");return ct.type="button",ct.className=L.cho?"xe cho":"xe",ct.tabIndex=-1,ct.innerHTML=`<b>P</b><span>${ke(L.n)}</span>`,ct.setAttribute("aria-label",L.n),ct.title=L.n,ct.onclick=()=>zr(j),e.appendChild(ct),{e:ct,q:L,a:m(L.x,L.y,L.h)}});await jt();let z=new Ql(l,t);t.style.touchAction="pan-y";let U=0;t.addEventListener("touchend",()=>{U=0}),t.addEventListener("touchmove",L=>{if(L.touches.length<2||(L.cancelable&&L.preventDefault(),!C))return;let[j,ct]=L.touches,Nt=Math.hypot(j.clientX-ct.clientX,j.clientY-ct.clientY);U&&Xt(U/Nt),U=Nt},{passive:!1}),t.addEventListener("pointercancel",()=>{Dt=null,z.enableDamping=!1,z.update(),z.enableDamping=!ii}),z.enableDamping=!ii,z.dampingFactor=s?.09:.12;let $=z.rotateSpeed=s?.75:1;z.maxPolarAngle=1.5,z.minPolarAngle=.12,z.minDistance=130,z.maxDistance=1900,z.enableZoom=!0,z.zoomSpeed=.9;let O=!1;t.addEventListener("pointerdown",()=>{O=!0}),i.addEventListener("pointerleave",L=>{L.pointerType==="mouse"&&(O=!1)}),t.addEventListener("wheel",L=>{let j=O||L.ctrlKey;C&&j&&(L.preventDefault(),Xt(L.deltaY>0?1.07:.93)),(C||!j)&&L.stopImmediatePropagation()},{capture:!0,passive:!1});let V=0,Z=0,st=0,vt=0,W=!0,at=0,ft=null,Ct=0,Mt=()=>{let[L,j,ct]=Me.nha(Z<700,Z/st),Nt=m(...j);return[Nt.clone().add(new Y(...ct).multiplyScalar(L)),Nt]},Lt=[130,1.5],Zt=L=>{[z.minDistance,z.maxPolarAngle]=L},K=L=>{L!==l.fov&&(l.fov=L,l.updateProjectionMatrix())},G=[0,0],rt=-1,xt=()=>{z.rotateSpeed=-l.fov/250},Xt=L=>{K(Math.max(16,Math.min(72,l.fov*L))),xt(),W=!0},Yt=L=>{l.near=L,l.updateProjectionMatrix()},te=()=>{let L=z.target.clone().sub(l.position).setLength(.1);z.target.copy(l.position).add(L),z.minDistance=.09,z.maxDistance=.11,z.minPolarAngle=.5,z.maxPolarAngle=2.1,[z.minAzimuthAngle,z.maxAzimuthAngle]=G,z.enablePan=!1,xt(),Yt(1.5),W=!0},he=()=>{if(z.maxDistance>1)return;let L=z.target.clone().sub(l.position).setLength(150);z.target.copy(l.position).add(L),z.maxDistance=1900,z.minPolarAngle=.12,z.minAzimuthAngle=-1/0,z.maxAzimuthAngle=1/0,z.enablePan=!0,z.rotateSpeed=$,Yt(6)},Se=()=>{let L=z.target.clone().sub(l.position).normalize(),[j,ct]=G,Nt=(j+ct)/2,Ot=Math.atan2(-L.x,-L.z)-Nt,ue=Nt+Math.atan2(Math.sin(Ot),Math.cos(Ot)),Fe=Math.hypot(L.x,L.z);(ue+rt*.2<j||ue+rt*.2>ct)&&(rt=-rt);let w=Math.max(j,Math.min(ct,ue+rt*Math.PI/4));ye(l.position.clone(),l.position.clone().add(new Y(-Math.sin(w)*Fe,L.y,-Math.cos(w)*Fe).multiplyScalar(150)),l.fov,be)},be=[20,2.1],ye=(L,j,ct=34,Nt)=>{if(he(),Nt||(C=null),Nt=Nt||Lt,ii){Zt(Nt),K(ct),l.position.copy(L),z.target.copy(j),z.update(),Nt===be&&te(),W=!0;return}Nt[0]<z.minDistance&&Zt(Nt),ft={t0:performance.now(),a:l.position.clone(),b:L,c:z.target.clone(),d:j,f:[l.fov,ct],l:Nt},W=!0},wt=()=>{let L=i.getBoundingClientRect();if(!L.width)return;let j=!Z;Z=L.width,st=L.height;let ct=innerWidth>1e3&&ce(".qc-dock")?.getBoundingClientRect();if(vt=ct&&ct.width?Math.max(0,L.right-ct.left+8):0,r.setSize(Z,st,!1),l.aspect=Z/st,l.updateProjectionMatrix(),j){let[Nt,Ot]=Mt();l.position.copy(Nt),z.target.copy(Ot),z.update()}W=!0};new ResizeObserver(wt).observe(i),wt(),z.addEventListener("change",()=>{W=!0;let L=z.target,[j,ct]=Me.gh;L.x=Math.max(-j,Math.min(j,L.x)),L.z=Math.max(-ct,Math.min(ct,L.z))}),z.addEventListener("start",()=>{if(C){ft&&(l.position.copy(ft.b),z.target.copy(ft.d),K(ft.f[1]),ft=null,te());return}ft=null,F=!1}),z.addEventListener("end",()=>{let L=Rt[kt];L&&(Math.hypot(z.target.x-L.a.x,z.target.z-L.a.z)>L.r*1.7+20||l.position.distanceTo(z.target)>760)&&(kt=null,W=!0)}),s&&e.classList.add("touch");let Ft=L=>{if(!s)return null;let j=t.getBoundingClientRect(),ct=L.clientX-j.left,Nt=L.clientY-j.top,Ot=null;for(let ue of me)if(ue.e.onclick||ue.e.dataset.toa){let Fe=ue.x-5,w=ue.y-5;if(ct>=Fe&&ct<=Fe+ue.w+10&&Nt>=w&&Nt<=w+ue.h+10){let B=Math.hypot(ct-ue.x-ue.w/2,Nt-ue.y-ue.h/2);(!Ot||B<Ot.d)&&(Ot={e:ue.e,d:B})}}return Ot&&Ot.e},D=new Er,At=new Kt,Dt=null,Wt=L=>{let j=t.getBoundingClientRect();At.set((L.clientX-j.left)/j.width*2-1,-(L.clientY-j.top)/j.height*2+1),D.setFromCamera(At,l);let ct=D.intersectObjects(_)[0];return ct&&ct.object.userData.k};t.addEventListener("pointerdown",L=>Dt=[L.clientX,L.clientY]),t.addEventListener("pointerup",L=>{if(Dt&&Math.hypot(L.clientX-Dt[0],L.clientY-Dt[1])<(s?10:6)){let j=Ft(L);if(j){Zd=performance.now(),j.click(),Dt=null;return}let ct=Wt(L);ct&&Wa(ct,!1)}Dt=null}),t.addEventListener("pointermove",L=>{L.pointerType==="mouse"&&!L.buttons&&(t.style.cursor=Wt(L)?"pointer":"grab")});let _t=L=>{if(C){Xt(L);return}let j=l.position.clone().sub(z.target).multiplyScalar(L),ct=j.length();j.setLength(Math.max(z.minDistance,Math.min(z.maxDistance,ct))),F=!1,ye(z.target.clone().add(j),z.target.clone())};ce("#zin").onclick=()=>_t(.7),ce("#zout").onclick=()=>_t(1.4),ce("#rot").onclick=()=>{if(C){ft||Se();return}let L=l.position.clone().sub(z.target).applyAxisAngle(new Y(0,1,0),Math.PI/4);F=!1,ye(z.target.clone().add(L),z.target.clone())},ce("#capx").onclick=()=>Ue.fly(k),ce("#sun").onclick=()=>{let L=!Ys();pt=!1,yt.dusk=L===Bn()?null:L,Ue&&Ue.sync()},ce("#apt").onclick=()=>Ue.mode("apt"),ce("#amb").onclick=()=>{yt.amk=null,Ue.mode("am")},ce("#nkb").onclick=()=>Ue.mode("nk"),ce("#home").onclick=()=>{kt=null,F=!1,zt();let[L,j]=Mt();ye(L,j)},await jt();let St=new de(14411240),Ut=new de(1780560),Qt=new de(16768948),R=new de(10335487),T=new de(14083829),J=new de(7637172),Tt=new de(16777215),dt=new de(5988224),bt=new de(16767428),Rt={};Object.values(u).forEach(L=>{(Rt[L.t.z]||(Rt[L.t.z]={z:L.t.z,L:[],a:new Y})).L.push(L)}),Object.values(Rt).forEach(L=>{L.L.forEach(ct=>L.a.add(ct.a)),L.a.divideScalar(L.L.length),L.r=Math.max(26,...L.L.map(ct=>Math.hypot(ct.a.x-L.a.x,ct.a.z-L.a.z)+(ct.t.r||12))),L.hy=Math.max(...L.L.map(ct=>ct.hy)),L.a.y=L.hy+7;let j=L.e=document.createElement("button");j.type="button",j.className="gz",j.tabIndex=-1,e.appendChild(j),j.onclick=()=>{if(L.L[0].t.th&&!yt.nk){kt=L.z,Wa(L.L[0].t.k,!0);return}kt=L.z;let ct=lt(yt.nk||yt.am?1.15:.8).setLength(yt.nk?Math.min(Z<700?480:340,Math.max(150,L.r*(Z<700?5.4:3.9))):Z<700?600:500),Nt=L.a.clone();Nt.y=yt.nk?0:20,ye(Nt.clone().add(ct),Nt)}});let lt=L=>{let j=l.position.clone().sub(z.target),ct=Math.hypot(j.x,j.z)||1;return j.y=Math.max(j.y,ct*L),j},pt=!1,zt=()=>{pt&&(pt=!1,yt.dusk=null,Ue.sync())},kt=null,F=!1,mt=(L,j)=>L.flatMap(ct=>j.map(Nt=>[Nt,ct])).sort((ct,Nt)=>Math.hypot(ct[0],ct[1]*1.2)-Math.hypot(Nt[0],Nt[1]*1.2)),Pt=[[0,6],[0,24],[0,42],[0,60]],Gt=mt([-26,-14,-5,4,14,24,34],[0,-14,14,-26,26,-38,38]),ee=mt([6,28,50,72,94,116],[0,-40,40,-80,80]),$t=[];for(let L of[6,24,42,60,80,105,130])for(let j of[0,-35,35,-65,65,-95,95])$t.push([j,L]);for(let L of[-14,-36])for(let j of[-60,60,-95,95])$t.push([j,L]);$t.sort((L,j)=>Math.hypot(L[0],L[1])-Math.hypot(j[0],j[1]));for(let L of[-140,140,-185,185])for(let j of[0,30,60,-30])$t.push([L,j]);for(let L of[-16,-38,-60])for(let j of[0,30,-30,55,-55,80,-80,110,-110])$t.push([j,L]);let me=[],It=(L,j,ct,Nt,Ot,ue,Fe,w)=>{L.style.transform=`translate3d(${j.toFixed(1)}px,${ct.toFixed(1)}px,0)`,me.push({e:L,x:j,y:ct,a:Nt,dx:j-Ot,dy:ct-ue,w:Fe,h:w})},pe=(L,j)=>{L._v!==j&&(L._v=j,L.style.visibility=j?"visible":"hidden")},oe=new Y;function re(){for(let L of me){oe.copy(L.a).project(l),L.x=(oe.x+1)/2*Z+L.dx,L.y=(1-oe.y)/2*st+L.dy;let j=oe.z<1&&L.x>-L.w*.5&&L.x<Z-L.w*.5&&L.y>(Z<700?58:0)&&L.y<st-8;pe(L.e,j),j&&(L.e.style.transform=`translate3d(${L.x.toFixed(1)}px,${L.y.toFixed(1)}px,0)`)}}let Re=Me.land,Xe=ce(".mctl").offsetWidth+22;function pn(){me.length=0;let L="",j=new Y,ct=[[0,0,Z<=700?Z:Xe,62]],Nt=(tt,gt,Et,Vt)=>ct.some(ie=>tt<ie[2]&&Et>ie[0]&&gt<ie[3]&&Vt>ie[1])?!1:(ct.push([tt,gt,Et,Vt]),!0),Ot=()=>{let tt=Z<700,gt=tt?40:58,Et=tt?26:34,Vt=tt?76:96,ie=tt?23:27,Ht=yt.amk==null?I:[I[yt.amk],...I.filter((ht,Q)=>Q!==yt.amk)],A=[];for(let ht of Ht){if(ht.on=!1,!yt.am){pe(ht.e,!1);continue}j.copy(ht.a).project(l);let Q=(j.x+1)/2*Z,qt=(1-j.y)/2*st;if(j.z>1||Q<14||Q>Z-14||qt<60||qt>st-6){pe(ht.e,!1);continue}A.push([ht,Q,qt])}let N=(ht,Q,qt,Jt)=>{let fe=Jt===1?Vt:Jt===2?Et:14,le=Jt===1?gt+7:Jt===2?Et+6:7,se=Jt===1?le+ie:Jt===2?le:14;return Jt===1&&(Q<fe/2||Q>Z-fe/2||qt+ie>st)||Jt<3&&!Re.includes(ht.q.k)&&A.some(([ge,De,Ee])=>ge!==ht&&De>Q-fe/2-6&&De<Q+fe/2+6&&Ee>qt-le-6&&Ee<qt-le+se+6)||!Nt(Q-fe/2-2,qt-le-2,Q+fe/2+2,qt-le+se+1)?!1:(ht.on=!0,ht.lv=Jt,ht.e.dataset.lv=Jt,It(ht.e,Q-fe/2,qt-le,ht.a,Q,qt,fe,se),pe(ht.e,!0),!0)};A.filter(([ht,Q,qt])=>!N(ht,Q,qt,1)).filter(([ht,Q,qt])=>!N(ht,Q,qt,2)).forEach(([ht,Q,qt])=>[[0,0],[18,0],[-18,0],[0,18],[0,-18],[30,14],[-30,14]].some(([Jt,fe])=>N(ht,Q+Jt,qt+fe,3))||pe(ht.e,!1))},ue=[];for(let tt of q){if(F||yt.am){pe(tt.e,!1);continue}tt.ws||(tt.ws=[0,1].map(Ht=>(tt.e.classList.toggle("gon",!Ht),tt.e.offsetWidth)),tt.k=1),j.copy(tt.a).project(l);let gt=(j.x+1)/2*Z,Et=(1-j.y)/2*st,Vt=tt.ws[0]/2+1,ie=j.z<1&&gt>Vt&&gt<Z-Vt&&Et>84&&Et<st+4?[4,16,30].find(Ht=>Nt(gt-Vt,Et-Ht-22,gt+Vt,Et-Ht)):0;ie?ue.push([tt,gt,Et,ie,ct[ct.length-1]]):pe(tt.e,!1)}let Fe=Z>=700||l.position.distanceTo(z.target)<620;for(let[tt,gt,Et,Vt,ie]of ue){let Ht=tt.ws[1]/2+1,A=Fe&&gt>Ht&&gt<Z-Ht&&!ct.some(N=>N!==ie&&gt-Ht<N[2]&&gt+Ht>N[0]&&Et-Vt-22<N[3]&&Et-Vt>N[1])?1:0;A&&(ie[0]=gt-Ht,ie[2]=gt+Ht),tt.k!==A&&(tt.k=A,tt.e.classList.toggle("gon",!A)),It(tt.e,gt-tt.ws[A]/2,Et-Vt-22,tt.a,gt,Et,tt.ws[A],22),pe(tt.e,!0)}yt.am&&Ot();let w=l.position.distanceTo(z.target)>(Z<700?760:660),B=Object.values(u).filter(tt=>tt.on).length,ot=Object.values(Rt);for(let tt of ot)tt.on=!1;let it=()=>{if(w)for(let tt of ot.filter(gt=>!Bn()||gt.n).map(gt=>(j.copy(gt.a).project(l),gt.sy=-j.y,gt)).sort((gt,Et)=>gt.sy-Et.sy)){j.copy(tt.a).project(l);let gt=(j.x+1)/2*Z,Et=(1-j.y)/2*st;if(j.z>1||gt<0||gt>Z||Et<0||Et>st)continue;let Vt=!1;for(let[ie,Ht]of $t){if(Z<700&&Math.abs(ie)>130)continue;let A=Math.max(tt.w/2+3,Math.min(Z-tt.w/2-3-vt,gt+ie));if(Et-Ht-tt.h>1&&Nt(A-tt.w/2-3,Et-Ht-tt.h-1,A+tt.w/2+3,Et-Ht+1)&&(Vt=!0,tt.on=!0,It(tt.e,A-tt.w/2,Et-Ht-tt.h,tt.a,gt,Et,tt.w,tt.h),Ht>0&&(L+=`M${A.toFixed(1)} ${(Et-Ht).toFixed(1)}L${gt.toFixed(1)} ${(Et+6).toFixed(1)}`)),Vt)break}}},nt=()=>{let tt=H.filter(Et=>{let Vt=!kt||Et.z===kt;return Vt||pe(Et.e,!1),Vt}),gt=l.position.distanceTo(z.target);for(let Et of tt){let Vt=!1;if(yt.nk&&gt<(Z<700?560:640)){let ie=Et.w||(Et.w=Et.e.offsetWidth),Ht=19;j.copy(Et.a).project(l);let A=(j.x+1)/2*Z,N=(1-j.y)/2*st;if(j.z<1&&A>ie/2&&A<Z-ie/2&&N>60&&N<st-4){for(let et of[4,16,28])if(Nt(A-ie/2-1,N-et-Ht,A+ie/2+1,N-et)){Vt=!0,It(Et.e,A-ie/2,N-et-Ht,Et.a,A,N,ie,Ht);break}}}pe(Et.e,Vt)}},Bt=!0;Z<700&&Bt&&it(),yt.nk&&nt();let ne=Object.values(u).map(tt=>(j.copy(tt.a).project(l),{o:tt,x:(j.x+1)/2*Z,y:(1-j.y)/2*st,z:j.z,pr:(tt.t.k===yt.sel?100:0)+(tt.on&&Bn()?10:0)+(tt.t.z===kt?5:0)+(tt.t.vr===2?.3:0)-j.z})).sort((tt,gt)=>gt.pr-tt.pr);for(let tt of ne){let{o:gt}=tt,Et=gt.t.k===yt.sel,Vt=(w||yt.nk||kt&&gt.t.z!==kt&&!Bn())&&!Et,ie=(Vt?gt.wm:gt.w)||60,Ht=Et?32:Vt?16:21,A=!1,N=0,et=0,ut=!F&&!(w&&!Et&&(!Bn()||B>12))&&!(yt.am&&!Et)&&!(yt.nk&&!Et&&(w||kt&&gt.t.z!==kt))&&tt.z<1&&tt.x>ie/2&&tt.x<Z-ie/2&&tt.y>40&&tt.y<st+10;if(gt.e.classList.toggle("nm",Vt),gt.e.classList.toggle("gt-cur",!w&&!yt.nk&&gt.t.z===kt),ut&&!(Bn()&&!gt.on&&!Et))for([et,N]of Vt?Gt:gt.t.z===kt?ee:Pt){let ht=tt.x+et;if(ht>ie/2&&ht<Z-ie/2&&tt.y-N-Ht>1&&Nt(ht-ie/2-1,tt.y-N-Ht,ht+ie/2+1,tt.y-N)){A=!0;break}}pe(gt.e,A),A&&(It(gt.e,tt.x+et-ie/2,tt.y-N-Ht,gt.a,tt.x,tt.y,ie,Ht),N>0&&(L+=`M${(tt.x+et).toFixed(1)} ${(tt.y-N-2).toFixed(1)}L${tt.x.toFixed(1)} ${tt.y.toFixed(1)}`))}Z>=700&&Bt&&it(),yt.nk||nt(),yt.am||Ot();for(let tt of ot)pe(tt.e,tt.on);n.setAttribute("d",L),P.hidden=!F||!C;for(let tt of d){if(F?tt.k!==F:tt.k===3||w&&!tt.k||I.some(Ht=>Ht.on&&Ht.q.n.includes(tt.n))){pe(tt.e,!1);continue}j.copy(tt.a).project(l);let gt=(j.x+1)/2*Z,Et=(1-j.y)/2*st,Vt=tt.w||(tt.w=tt.e.offsetWidth),ie=j.z<1&&gt>Vt/2&&gt<Z-Vt/2&&Et>20&&Et<st-10&&Nt(gt-Vt/2,Et-9,gt+Vt/2,Et+9);pe(tt.e,ie),ie&&It(tt.e,gt-Vt/2,Et-9,tt.a,gt,Et,Vt,18)}}function Zs(){let L=at;o.fog.color.copy(St).lerp(Ut,L),c.color.copy(Qt).lerp(R,L),c.intensity=4.1-L*3.2,h.color.copy(T).lerp(J,L),h.intensity=s?1.75-L*.75:.8+L*.05,o.environmentIntensity=.55-L*.3,o.environment=L>.5?f.e2:f.e1;let j=!Bn();f.night.forEach(([ct,Nt,Ot,ue])=>{ct[Nt]=Ot+(ue-Ot)*L});for(let ct of Object.values(u)){let Nt=ct.cur>.02,Ot=ct.t.k===yt.sel;ct.m.emissiveMap=Nt||j?ct.fx.lit:ct.fx.dim,ct.m.emissiveIntensity=Nt?Math.max(L*.8,ct.cur*(.5+L*1.5)):L*(j?.8:.4),ct.top.emissiveIntensity=ct.cur*.3,ct.m.color.copy(Tt).lerp(dt,ct.dim),Ot&&!Nt&&ct.m.color.copy(bt),ct.top.color.copy(ct.m.color),ct.bm.color.copy(ct.bc).multiply(ct.m.color),ct.bm.emissiveIntensity=Nt?ct.cur*.3:0,ct.halo.visible=Nt&&!ct.t.th,ct.halo.material.opacity=ct.cur*.85}}let is=!s&&!ii,Js=0,Ts=!0,In=!1,Pn=0,ss=0,rs=0,mi=0,kn=0,jn=null,Ni=!1;new IntersectionObserver(L=>{let j=L[L.length-1];Ts=j.isIntersecting,document.body.classList.toggle("xem-bd",j.intersectionRatio>.5)},{threshold:[0,.02,.5,.55]}).observe(i);function gi(L){if(requestAnimationFrame(gi),!Ts)return;let j=Math.min(.05,(L-Ct)/1e3||.016);if(Ct=L,ft){let w=Math.min(1,(L-ft.t0)/700),B=1-Math.pow(1-w,3);if(l.position.lerpVectors(ft.a,ft.b,B),z.target.lerpVectors(ft.c,ft.d,B),K(ft.f[0]+(ft.f[1]-ft.f[0])*B),w>=1){let ot=ft.l;Zt(ot),ft=null,ot===be&&te()}W=!0}z.update();let ct=Bn()?1:0,Nt=(w,B)=>ii||Math.abs(w-B)<.01?B:w+(B-w)*Math.min(1,j*7),Ot=Nt(at,Ys()?1:0);Ot!==at&&(at=Ot,W=!0);let ue=Nt(V,yt.nk?1:0);if(ue!==V){V=ue;let w=1-V*.93;b.forEach(B=>B.scale.y=w);for(let B of Object.values(u))B.a.y=B.hy*w+7-V*4;for(let B of Object.values(Rt))B.a.y=B.hy*w+7;(!s||V===0||V===1)&&(r.shadowMap.needsUpdate=!0),W=!0}for(let w of Object.values(u)){let B=Nt(w.cur,ct&&w.on?1:0),ot=Nt(w.dim,ct&&!w.on?1:0);(B!==w.cur||ot!==w.dim)&&(w.cur=B,w.dim=ot,W=!0)}if(!W&&In&&L-Pn>140&&(In=!1,e.classList.remove("mv"),pn()),!W){kn=0,mi=0,is&&L-Js>50&&!kh()&&(Js=L,f.water.offset.set(L*6e-6,L*4e-6),r.render(o,l));return}W=!1;let Fe=L-Pn<500;if(Pn=L,Zs(),X.visible=Ud(C)&&Ys(),E.visible=S&&!C,r.render(o,l),Fe&&(mi++,kn+=Math.min(120,L-rs),mi>=14)){let w=kn/mi,B=ot=>{a=ot,r.setPixelRatio(ot),r.setSize(Z,st,!1),r.render(o,l)};mi=kn=0,jn&&w>jn[0]*.88?(B(jn[1]),Ni=!0):!Ni&&w>23&&a>1?(jn=[w,a],B(Math.max(1,a-(w>40?.5:.25)))):jn=null}rs=L,Fe&&!In&&(In=!0,e.classList.add("mv")),In&&L-ss<330?re():(ss=L,pn())}{let L=new Set;o.traverse(j=>{let ct=j.material;if(ct)for(let Nt of["map","emissiveMap"])ct[Nt]&&L.add(ct[Nt])}),Object.values(g).forEach(j=>L.add(j.lit));for(let j of L)r.initTexture(j),await jt()}t.addEventListener("webglcontextrestored",()=>{r.shadowMap.needsUpdate=!0,W=!0});{let L=Object.values(u);L.forEach(j=>j.halo.visible=!j.t.th),E.visible=!0;{let j=new Set,ct=[];o.traverse(Nt=>{Nt.material&&!j.has(Nt.material)&&(j.add(Nt.material),ct.push(Nt))});for(let Nt of ct)r.compile(Nt,l,o),Ce()&&await jt()}await Promise.race([r.compileAsync(o,l),new Promise(j=>setTimeout(j,5e3))]);{let j=l.clone(),ct=[];j.layers.set(1);for(let Nt of[h,c])Nt.layers.enable(1);for(o.traverseVisible(Nt=>{Nt.geometry&&ct.push(Nt)}),await jt(),r.setScissorTest(!0),r.setScissor(0,0,1,1);ct.length;){let Nt=ct.splice(0,5).map(Ot=>[Ot,Ot.frustumCulled]);for(let[Ot]of Nt)Ot.layers.enable(1),Ot.frustumCulled=!1;r.shadowMap.needsUpdate=!0,r.render(o,j);for(let[Ot,ue]of Nt)Ot.layers.disable(1),Ot.frustumCulled=ue;Ce()&&await jt()}r.setScissorTest(!1),r.shadowMap.needsUpdate=!0}L.forEach(j=>j.halo.visible=!1),E.visible=!1}return requestAnimationFrame(gi),typeof THU<"u"&&THU&&(window.__m={cam(L,j,ct,Nt,Ot,ue){yt.dusk=ue,Ue.sync();let Fe=m(L,j);ye(Fe.clone().add(new Y(Math.sin(Ot)*Math.cos(Nt),Math.sin(Nt),Math.cos(Ot)*Math.cos(Nt)).multiplyScalar(ct)),Fe)}}),{sync(){let L=Ys(),j=ce("#sun");i.classList.toggle("dusk",L),j.setAttribute("aria-pressed",L),j.setAttribute("aria-label",L?"T\u1EAFt \u0111\xE8n, v\u1EC1 c\u1EA3nh ban ng\xE0y":"L\xEAn \u0111\xE8n, xem c\u1EA3nh ban \u0111\xEAm"),j.querySelector("span").textContent=L?"T\u1EAFt \u0111\xE8n":"L\xEAn \u0111\xE8n";for(let Ot of Object.values(u)){Ot.on=Yd(Ot.t);let ue=$s(Ot.t);Ot.e.innerHTML=`<b>${ke(Ot.t.s||Ot.t.n)}</b><s>${ke(Ot.t.s||Ot.t.k)}</s> <i>${ue?ns(ue):"ch\u01B0a c\xF3 gi\xE1"}</i>`,Ot.e.className="gtag"+(Bn()&&Ot.on?" lit":"")+(Ot.t.k===yt.sel?" sel":""),Ot.e.setAttribute("aria-label",`${Ot.t.n}, ${ns(ue)}`)}let ct=Object.values(u);ct.forEach(Ot=>{Ot.w=Ot.e.offsetWidth}),ct.forEach(Ot=>Ot.e.classList.add("nm")),ct.forEach(Ot=>{Ot.wm=Ot.e.offsetWidth}),ct.forEach(Ot=>Ot.e.classList.remove("nm"));for(let Ot of Object.values(Rt)){let ue=Bn()?Ot.L.filter(nt=>nt.on):Ot.L,Fe=ue.map(nt=>$s(nt.t)).filter(Boolean),w=Fe.map(nt=>nt[0]),B=Math.min(...w),ot=Math.max(...w),it=Fe.length&&Fe.every(nt=>nt[1]!=="o")?"\u2248":"";Ot.n=ue.length,Ot.e.className="gz"+(Bn()?" lit":""),Ot.e.innerHTML=`<u style="background:${Fr[Ot.z][4]}"></u><i>${ke(Me.ten(Be.z[Ot.z].n,Z<700))}</i><b>${Ot.L[0].t.th?ns($s(Ot.L[0].t)):Fe.length&&Fe.every(nt=>nt[1]==="k")?ns(["","k",0,Math.min(...Fe.map(nt=>nt[3])),Math.max(...Fe.map(nt=>nt[4]))]):Fe.length?it+(zn(B)===zn(ot)?zn(B):zn(B)+"\u2013"+zn(ot))+" t\u1EF7":"ch\u01B0a c\xF3 gi\xE1"}</b>${Bn()&&!Ot.L[0].t.th?`<small>${ue.length} t\xF2a</small>`:""}`}for(let Ot of Object.values(Rt))Ot.w=Ot.e.offsetWidth,Ot.h=Ot.e.offsetHeight;let Nt=u[yt.sel];S=!!Nt&&!Nt.t.th,Nt&&E.position.set(Nt.a.x,2,Nt.a.z);for(let Ot of Object.values(u))Ot.vien&&(Ot.vien.visible=Ot===Nt);W=!0},view(L){if((yt.am||yt.nk)&&Ue.mode("apt"),kt=null,F=!1,L==="ecopark"){let Ot=u[Me.toaEco],ue=m(...Kn),Fe=ue.sub(Ot.a).setY(0).normalize(),w=new Y(Ot.a.x,Ot.hy*.86,Ot.a.z).addScaledVector(Fe,30),B=w.clone().addScaledVector(Fe,150);B.y-=13,Ys()||(yt.dusk=pt=!0,Ue.sync()),ye(w,B),F=2;return}zt();let j=Me.goc[L];if(!j){Ue.home();return}let[ct,Nt]=j.map(Ot=>m(...Ot));Z<700&&(ct=Nt.clone().add(ct.sub(Nt).multiplyScalar(1.25))),ye(ct,Nt),F=1,W=!0},canh(L,j){let ct=Be.by[L],Nt=ct&&Gr(ct,j),Ot=Nt&&Nt[4];if(!Ot)return;let[ue,Fe,w,B,ot,it]=Ot,nt=Ud(j),Bt=Gx[j]||0,ne=nt||j==="eco",[,tt,gt]=Ha(j);(yt.am||yt.nk)&&Ue.mode("apt"),kt=null,(ne?!Ys():Ys()&&(pt||yt.dusk===null))&&(yt.dusk=ne,pt=!0,Ue.sync());let Et=m(ue,Fe,(6+(w-2)*3.25)/2.95),Vt=m(ot,it,nt?38+Bt:2),ie=Vt.clone().sub(Et).setY(0).normalize();Et.addScaledVector(ie,1.5);let Ht=Math.atan2(-ie.x,-ie.z),A=_.filter(ut=>ut.userData.k===L).map(ut=>new ve(ut.geometry,ut.material)),N=new Er;N.far=9;let et=ut=>(N.set(Et,new Y(-Math.sin(ut),0,-Math.cos(ut))),!N.intersectObjects(A).length);if(G=[-1,1].map(ut=>{let ht=.12;for(;ht<2.6&&et(Ht+ut*ht);)ht+=.12;return Ht+ut*(ht-.12)}),j==="eco"){let[ut,ht]=Me.gh,Q=150;do Vt.copy(Et).addScaledVector(ie,Q);while((Math.abs(Vt.x)>ut||Math.abs(Vt.z)>ht)&&(Q-=15)>30);Vt.y=Et.y-Q*.07}rt=-1,k=L,ye(Et,Vt,Z<st*1.1?62:50,be),C=j,F=j==="eco"?2:3,y.e.textContent=(gt||tt)+Vd(Nt[2]),y.w=0,y.a.copy(m(ot,it,nt?51+Bt+Math.hypot(Vt.x-Et.x,Vt.z-Et.z)*.036:j==="song"?17:8)),X.position.copy(m(ot,it,Bt)),P.firstChild.textContent=`\u0110\u1EE9ng \u1EDF t\u1EA7ng ${w}, m\u1EB7t ${Vr[B]}, t\xF2a ${ct.s||ct.n}.${nt?" Ph\xE1o hoa v\u1EBD minh h\u1ECDa.":""} K\xE9o \u0111\u1EC3 nh\xECn quanh.`},fly(L){F=!1,zt();let j=u[L],ct=(C?lt(.62):l.position.clone().sub(z.target)).setLength(j.t.r?Math.max(Z<700?420:330,j.t.r*(Z<700?4.6:3.1)):Z<700?420:380);j.t.r&&ct.copy(lt(.75).setLength(ct.length()));let Nt=j.a.clone();Nt.y=yt.nk?0:j.a.y*.5,ye(Nt.clone().add(ct),Nt)},mode(L){yt.am=L==="am",yt.nk=L==="nk",[["#apt",L==="apt"],["#amb",yt.am],["#nkb",yt.nk]].forEach(([j,ct])=>ce(j).setAttribute("aria-pressed",ct)),e.classList.toggle("noi",yt.nk),e.classList.toggle("amon",yt.am);for(let j of Object.values(u).filter(ct=>!ct.t.th))for(let[ct,Nt]of[[j.m,.34],[j.top,.5],[j.bm,.12]])ct.transparent=yt.am,ct.opacity=yt.am?Nt:1,ct.needsUpdate=!0;if(r.shadowMap.needsUpdate=!0,Ue.sync(),yt.am&&!kt&&yt.amk==null&&l.position.distanceTo(z.target)>700){let j=m(...Me.tam.am[Z<700?0:1]);ye(j.clone().add(lt(1.05).setLength(Z<700?1640:1180)),j)}if(yt.nk){F=!1;let j=l.position.distanceTo(z.target)>700,ct=j?m(...Me.tam.nk[Z<700?0:1]):z.target.clone();ct.y=0;let Nt=lt(1.15);j?Nt.setLength(Z<700?900:700):C&&Nt.setLength(Z<700?480:340),ye(ct.clone().add(Nt),ct)}},home(){kt=null,F=!1,pt=!1;let[L,j]=Mt();ye(L,j)},see(L){F=!1;let j=I[L],ct=l.position.clone().sub(z.target);ct.y=Math.max(ct.y,ct.length()*.55),ct.setLength(Z<700?470:430),ye(j.a.clone().add(ct),j.a.clone())}}}})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
