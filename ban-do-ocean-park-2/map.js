(()=>{var xs={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},ys={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Gu=0,Wc=1,Vu=2;var Us=1,Hu=2,Rr=3,vs=0,hn=1,$e=2,Fs=0,Cr=1,ui=2,Xc=3,qc=4,Wu=5;var Os=100,Xu=101,qu=102,Yu=103,$u=104,Zu=200,Ju=201,Ku=202,ju=203,Yc=204,$c=205,Qu=206,tf=207,ef=208,nf=209,sf=210,rf=211,af=212,of=213,lf=214,Ao=0,Eo=1,Ro=2,ur=3,Co=4,Io=5,Po=6,Lo=7,al=0,cf=1,hf=2,Pi=0,Zc=1,Jc=2,Kc=3,Ca=4,jc=5,Qc=6,th=7;var eh=300,$i=301,Ms=302,Ia=303,Pa=304,Wi=1e3,vi=1001,Do=1002,Qe=1003,ol=1004;var nh=1005;var Rn=1006,uf=1007;var Bs=1008;var Nn=1009,ih=1010,sh=1011,Ir=1012,ll=1013,fi=1014,In=1015,di=1016,cl=1017,hl=1018,ks=1020,rh=35902,ah=35899,oh=1021,lh=1022,pi=1023,Si=1026,Li=1027,ul=1028,fl=1029,Ss=1030,dl=1031;var pl=1033,La=33776,Da=33777,Na=33778,Ua=33779,ml=35840,gl=35841,_l=35842,xl=35843,yl=36196,vl=37492,Ml=37496,Sl=37488,bl=37489,Fa=37490,wl=37491,Tl=37808,Al=37809,El=37810,Rl=37811,Cl=37812,Il=37813,Pl=37814,Ll=37815,Dl=37816,Nl=37817,Ul=37818,Fl=37819,Ol=37820,Bl=37821,kl=36492,zl=36494,Gl=36495,Vl=36283,Hl=36284,Oa=36285,Wl=36286;var ta=2300,No=2301,wo=2302,Pc=2303,Lc=2400,Dc=2401,Nc=2402;var ff=3200;var Ba=0,df=1,Zi="",cn="srgb",ea="srgb-linear",na="linear",Ge="srgb";var To=7680;var pf=519,mf=512,gf=513,_f=514,ch=515,xf=516,yf=517,hh=518,uh=519,vf=35044;var fh="300 es",ei=2e3,fr=2001;function jd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Qd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Qd.Float16Array=Float16Array);function tp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ia(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Mf(){let i=ia("canvas");return i.style.display="block",i}var nu={},dr=null;function dh(...i){let t="THREE."+i.shift();dr?dr("log",t,...i):console.log(t,...i)}function Sf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ee(...i){i=Sf(i);let t="THREE."+i.shift();if(dr)dr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Ae(...i){i=Sf(i);let t="THREE."+i.shift();if(dr)dr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Mi(...i){let t=i.join(" ");t in nu||(nu[t]=!0,Ee(...i))}function bf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var wf={[Ao]:Ao,[Ro]:Po,[Co]:Co,[ur]:Io,[Eo]:Eo,[Po]:Ro,[Lo]:Lo,[Io]:ur},hi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],iu=1234567,Jr=Math.PI/180,pr=180/Math.PI;function zs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(vn[i&255]+vn[i>>8&255]+vn[i>>16&255]+vn[i>>24&255]+"-"+vn[t&255]+vn[t>>8&255]+"-"+vn[t>>16&15|64]+vn[t>>24&255]+"-"+vn[e&63|128]+vn[e>>8&255]+"-"+vn[e>>16&255]+vn[e>>24&255]+vn[n&255]+vn[n>>8&255]+vn[n>>16&255]+vn[n>>24&255]).toLowerCase()}function Pe(i,t,e){return Math.max(t,Math.min(e,i))}function ph(i,t){return(i%t+t)%t}function ep(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function np(i,t,e){return i!==t?(e-i)/(t-i):0}function Kr(i,t,e){return(1-e)*i+e*t}function ip(i,t,e,n){return Kr(i,t,1-Math.exp(-e*n))}function sp(i,t=1){return t-Math.abs(ph(i,t*2)-t)}function rp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function ap(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function op(i,t){return i+Math.floor(Math.random()*(t-i+1))}function lp(i,t){return i+Math.random()*(t-i)}function cp(i){return i*(.5-Math.random())}function hp(i){i!==void 0&&(iu=i);let t=iu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function up(i){return i*Jr}function fp(i){return i*pr}function dp(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function pp(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function ka(i){return Math.pow(2,Math.floor(Math.log2(i)))}function mp(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),h=r((t+n)/2),c=a((t+n)/2),m=r((t-n)/2),f=a((t-n)/2),u=r((n-t)/2),p=a((n-t)/2);switch(s){case"XYX":i.set(o*c,l*m,l*f,o*h);break;case"YZY":i.set(l*f,o*c,l*m,o*h);break;case"ZXZ":i.set(l*m,l*f,o*c,o*h);break;case"XZX":i.set(o*c,l*p,l*u,o*h);break;case"YXY":i.set(l*u,o*c,l*p,o*h);break;case"ZYZ":i.set(l*p,l*u,o*c,o*h);break;default:Ee("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function mh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Tf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=mh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Af(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=mh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Xl={DEG2RAD:Jr,RAD2DEG:pr,generateUUID:zs,clamp:Pe,euclideanModulo:ph,mapLinear:ep,inverseLerp:np,lerp:Kr,damp:ip,pingpong:sp,smoothstep:rp,smootherstep:ap,randInt:op,randFloat:lp,randFloatSpread:cp,seededRandom:hp,degToRad:up,radToDeg:fp,isPowerOfTwo:dp,ceilPowerOfTwo:pp,floorPowerOfTwo:ka,setQuaternionFromProperEuler:mp,normalize:Af,denormalize:Tf},Mh=class Mh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Pe(this.x,t.x,e.x),this.y=Pe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Pe(this.x,t,e),this.y=Pe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Pe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Pe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Mh.prototype.isVector2=!0;var jt=Mh,$n=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],h=n[s+1],c=n[s+2],m=n[s+3],f=r[a+0],u=r[a+1],p=r[a+2],M=r[a+3];if(m!==M||l!==f||h!==u||c!==p){let _=l*f+h*u+c*p+m*M;_<0&&(f=-f,u=-u,p=-p,M=-M,_=-_);let d=1-o;if(_<.9995){let x=Math.acos(_),S=Math.sin(x);d=Math.sin(d*x)/S,o=Math.sin(o*x)/S,l=l*d+f*o,h=h*d+u*o,c=c*d+p*o,m=m*d+M*o}else{l=l*d+f*o,h=h*d+u*o,c=c*d+p*o,m=m*d+M*o;let x=1/Math.sqrt(l*l+h*h+c*c+m*m);l*=x,h*=x,c*=x,m*=x}}t[e]=l,t[e+1]=h,t[e+2]=c,t[e+3]=m}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],h=n[s+2],c=n[s+3],m=r[a],f=r[a+1],u=r[a+2],p=r[a+3];return t[e]=o*p+c*m+l*u-h*f,t[e+1]=l*p+c*f+h*m-o*u,t[e+2]=h*p+c*u+o*f-l*m,t[e+3]=c*p-o*m-l*f-h*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,h=o(n/2),c=o(s/2),m=o(r/2),f=l(n/2),u=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=f*c*m+h*u*p,this._y=h*u*m-f*c*p,this._z=h*c*p+f*u*m,this._w=h*c*m-f*u*p;break;case"YXZ":this._x=f*c*m+h*u*p,this._y=h*u*m-f*c*p,this._z=h*c*p-f*u*m,this._w=h*c*m+f*u*p;break;case"ZXY":this._x=f*c*m-h*u*p,this._y=h*u*m+f*c*p,this._z=h*c*p+f*u*m,this._w=h*c*m-f*u*p;break;case"ZYX":this._x=f*c*m-h*u*p,this._y=h*u*m+f*c*p,this._z=h*c*p-f*u*m,this._w=h*c*m+f*u*p;break;case"YZX":this._x=f*c*m+h*u*p,this._y=h*u*m+f*c*p,this._z=h*c*p-f*u*m,this._w=h*c*m-f*u*p;break;case"XZY":this._x=f*c*m-h*u*p,this._y=h*u*m-f*c*p,this._z=h*c*p+f*u*m,this._w=h*c*m+f*u*p;break;default:Ee("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],h=e[2],c=e[6],m=e[10],f=n+o+m;if(f>0){let u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(c-l)*u,this._y=(r-h)*u,this._z=(a-s)*u}else if(n>o&&n>m){let u=2*Math.sqrt(1+n-o-m);this._w=(c-l)/u,this._x=.25*u,this._y=(s+a)/u,this._z=(r+h)/u}else if(o>m){let u=2*Math.sqrt(1+o-n-m);this._w=(r-h)/u,this._x=(s+a)/u,this._y=.25*u,this._z=(l+c)/u}else{let u=2*Math.sqrt(1+m-n-o);this._w=(a-s)/u,this._x=(r+h)/u,this._y=(l+c)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Pe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,h=e._z,c=e._w;return this._x=n*c+a*o+s*h-r*l,this._y=s*c+a*l+r*o-n*h,this._z=r*c+a*h+n*l-s*o,this._w=a*c-n*o-s*l-r*h,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let h=Math.acos(o),c=Math.sin(h);l=Math.sin(l*h)/c,e=Math.sin(e*h)/c,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Sh=class Sh{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(su.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(su.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,h=2*(a*s-o*n),c=2*(o*e-r*s),m=2*(r*n-a*e);return this.x=e+l*h+a*m-o*c,this.y=n+l*c+o*h-r*m,this.z=s+l*m+r*c-a*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Pe(this.x,t.x,e.x),this.y=Pe(this.y,t.y,e.y),this.z=Pe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Pe(this.x,t,e),this.y=Pe(this.y,t,e),this.z=Pe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Pe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ac.copy(this).projectOnVector(t),this.sub(ac)}reflect(t){return this.sub(ac.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Pe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Sh.prototype.isVector3=!0;var Y=Sh,ac=new Y,su=new $n,bh=class bh{constructor(t,e,n,s,r,a,o,l,h){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,h)}set(t,e,n,s,r,a,o,l,h){let c=this.elements;return c[0]=t,c[1]=s,c[2]=o,c[3]=e,c[4]=r,c[5]=l,c[6]=n,c[7]=a,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],h=n[1],c=n[4],m=n[7],f=n[2],u=n[5],p=n[8],M=s[0],_=s[3],d=s[6],x=s[1],S=s[4],y=s[7],R=s[2],w=s[5],g=s[8];return r[0]=a*M+o*x+l*R,r[3]=a*_+o*S+l*w,r[6]=a*d+o*y+l*g,r[1]=h*M+c*x+m*R,r[4]=h*_+c*S+m*w,r[7]=h*d+c*y+m*g,r[2]=f*M+u*x+p*R,r[5]=f*_+u*S+p*w,r[8]=f*d+u*y+p*g,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8];return e*a*c-e*o*h-n*r*c+n*o*l+s*r*h-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8],m=c*a-o*h,f=o*l-c*r,u=h*r-a*l,p=e*m+n*f+s*u;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/p;return t[0]=m*M,t[1]=(s*h-c*n)*M,t[2]=(o*n-s*a)*M,t[3]=f*M,t[4]=(c*e-s*l)*M,t[5]=(s*r-o*e)*M,t[6]=u*M,t[7]=(n*l-h*e)*M,t[8]=(a*e-n*r)*M,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),h=Math.sin(r);return this.set(n*l,n*h,-n*(l*a+h*o)+a+t,-s*h,s*l,-s*(-h*a+l*o)+o+e,0,0,1),this}scale(t,e){return Mi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(oc.makeScale(t,e)),this}rotate(t){return Mi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(oc.makeRotation(-t)),this}translate(t,e){return Mi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(oc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};bh.prototype.isMatrix3=!0;var Ie=bh,oc=new Ie,ru=new Ie().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),au=new Ie().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function gp(){let i={enabled:!0,workingColorSpace:ea,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ge&&(s.r=Hi(s.r),s.g=Hi(s.g),s.b=Hi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ge&&(s.r=hr(s.r),s.g=hr(s.g),s.b=hr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Zi?na:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ea]:{primaries:t,whitePoint:n,transfer:na,toXYZ:ru,fromXYZ:au,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:cn},outputColorSpaceConfig:{drawingBufferColorSpace:cn}},[cn]:{primaries:t,whitePoint:n,transfer:Ge,toXYZ:ru,fromXYZ:au,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:cn}}}),i}var Oe=gp();function Hi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function hr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Js,Uo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Js===void 0&&(Js=ia("canvas")),Js.width=t.width,Js.height=t.height;let s=Js.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Js}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ia("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Hi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Hi(e[n]/255)*255):e[n]=Hi(e[n]);return{data:e,width:t.width,height:t.height}}else return Ee("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},_p=0,mr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:_p++}),this.uuid=zs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(lc(s[a].image)):r.push(lc(s[a]))}else r=lc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function lc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Uo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ee("Texture: Unable to serialize Texture."),{})}var xp=0,cc=new Y,Cn=class i extends hi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=vi,s=vi,r=Rn,a=Bs,o=pi,l=Nn,h=i.DEFAULT_ANISOTROPY,c=Zi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:xp++}),this.uuid=zs(),this.name="",this.source=new mr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new jt(0,0),this.repeat=new jt(1,1),this.center=new jt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ie,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(cc).x}get height(){return this.source.getSize(cc).y}get depth(){return this.source.getSize(cc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Ee(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ee(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==eh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Wi:t.x=t.x-Math.floor(t.x);break;case vi:t.x=t.x<0?0:1;break;case Do:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Wi:t.y=t.y-Math.floor(t.y);break;case vi:t.y=t.y<0?0:1;break;case Do:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Cn.DEFAULT_IMAGE=null;Cn.DEFAULT_MAPPING=eh;Cn.DEFAULT_ANISOTROPY=1;var wh=class wh{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Pe(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,h=l[0],c=l[4],m=l[8],f=l[1],u=l[5],p=l[9],M=l[2],_=l[6],d=l[10];if(Math.abs(c-f)<.01&&Math.abs(m-M)<.01&&Math.abs(p-_)<.01){if(Math.abs(c+f)<.1&&Math.abs(m+M)<.1&&Math.abs(p+_)<.1&&Math.abs(h+u+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(h+1)/2,y=(u+1)/2,R=(d+1)/2,w=(c+f)/4,g=(m+M)/4,v=(p+_)/4;return S>y&&S>R?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=w/n,r=g/n):y>R?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=w/s,r=v/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=g/r,s=v/r),this.set(n,s,r,e),this}let x=Math.sqrt((_-p)*(_-p)+(m-M)*(m-M)+(f-c)*(f-c));return Math.abs(x)<.001&&(x=1),this.x=(_-p)/x,this.y=(m-M)/x,this.z=(f-c)/x,this.w=Math.acos((h+u+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Pe(this.x,t.x,e.x),this.y=Pe(this.y,t.y,e.y),this.z=Pe(this.z,t.z,e.z),this.w=Pe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Pe(this.x,t,e),this.y=Pe(this.y,t,e),this.z=Pe(this.z,t,e),this.w=Pe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Pe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};wh.prototype.isVector4=!0;var We=wh,Fo=class extends hi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Rn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new We(0,0,t,e),this.scissorTest=!1,this.viewport=new We(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Cn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Rn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new mr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Zn=class extends Fo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},sa=class extends Cn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Qe,this.minFilter=Qe,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Oo=class extends Cn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Qe,this.minFilter=Qe,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var rl=class rl{constructor(t,e,n,s,r,a,o,l,h,c,m,f,u,p,M,_){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,h,c,m,f,u,p,M,_)}set(t,e,n,s,r,a,o,l,h,c,m,f,u,p,M,_){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=a,d[9]=o,d[13]=l,d[2]=h,d[6]=c,d[10]=m,d[14]=f,d[3]=u,d[7]=p,d[11]=M,d[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new rl().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Ks.setFromMatrixColumn(t,0).length(),r=1/Ks.setFromMatrixColumn(t,1).length(),a=1/Ks.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),h=Math.sin(s),c=Math.cos(r),m=Math.sin(r);if(t.order==="XYZ"){let f=a*c,u=a*m,p=o*c,M=o*m;e[0]=l*c,e[4]=-l*m,e[8]=h,e[1]=u+p*h,e[5]=f-M*h,e[9]=-o*l,e[2]=M-f*h,e[6]=p+u*h,e[10]=a*l}else if(t.order==="YXZ"){let f=l*c,u=l*m,p=h*c,M=h*m;e[0]=f+M*o,e[4]=p*o-u,e[8]=a*h,e[1]=a*m,e[5]=a*c,e[9]=-o,e[2]=u*o-p,e[6]=M+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*c,u=l*m,p=h*c,M=h*m;e[0]=f-M*o,e[4]=-a*m,e[8]=p+u*o,e[1]=u+p*o,e[5]=a*c,e[9]=M-f*o,e[2]=-a*h,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*c,u=a*m,p=o*c,M=o*m;e[0]=l*c,e[4]=p*h-u,e[8]=f*h+M,e[1]=l*m,e[5]=M*h+f,e[9]=u*h-p,e[2]=-h,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,u=a*h,p=o*l,M=o*h;e[0]=l*c,e[4]=M-f*m,e[8]=p*m+u,e[1]=m,e[5]=a*c,e[9]=-o*c,e[2]=-h*c,e[6]=u*m+p,e[10]=f-M*m}else if(t.order==="XZY"){let f=a*l,u=a*h,p=o*l,M=o*h;e[0]=l*c,e[4]=-m,e[8]=h*c,e[1]=f*m+M,e[5]=a*c,e[9]=u*m-p,e[2]=p*m-u,e[6]=o*c,e[10]=M*m+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(yp,t,vp)}lookAt(t,e,n){let s=this.elements;return Wn.subVectors(t,e),Wn.lengthSq()===0&&(Wn.z=1),Wn.normalize(),as.crossVectors(n,Wn),as.lengthSq()===0&&(Math.abs(n.z)===1?Wn.x+=1e-4:Wn.z+=1e-4,Wn.normalize(),as.crossVectors(n,Wn)),as.normalize(),Ya.crossVectors(Wn,as),s[0]=as.x,s[4]=Ya.x,s[8]=Wn.x,s[1]=as.y,s[5]=Ya.y,s[9]=Wn.y,s[2]=as.z,s[6]=Ya.z,s[10]=Wn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],h=n[12],c=n[1],m=n[5],f=n[9],u=n[13],p=n[2],M=n[6],_=n[10],d=n[14],x=n[3],S=n[7],y=n[11],R=n[15],w=s[0],g=s[4],v=s[8],U=s[12],P=s[1],$=s[5],K=s[9],A=s[13],F=s[2],V=s[6],D=s[10],C=s[14],k=s[3],L=s[7],N=s[11],W=s[15];return r[0]=a*w+o*P+l*F+h*k,r[4]=a*g+o*$+l*V+h*L,r[8]=a*v+o*K+l*D+h*N,r[12]=a*U+o*A+l*C+h*W,r[1]=c*w+m*P+f*F+u*k,r[5]=c*g+m*$+f*V+u*L,r[9]=c*v+m*K+f*D+u*N,r[13]=c*U+m*A+f*C+u*W,r[2]=p*w+M*P+_*F+d*k,r[6]=p*g+M*$+_*V+d*L,r[10]=p*v+M*K+_*D+d*N,r[14]=p*U+M*A+_*C+d*W,r[3]=x*w+S*P+y*F+R*k,r[7]=x*g+S*$+y*V+R*L,r[11]=x*v+S*K+y*D+R*N,r[15]=x*U+S*A+y*C+R*W,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],h=t[13],c=t[2],m=t[6],f=t[10],u=t[14],p=t[3],M=t[7],_=t[11],d=t[15],x=l*u-h*f,S=o*u-h*m,y=o*f-l*m,R=a*u-h*c,w=a*f-l*c,g=a*m-o*c;return e*(M*x-_*S+d*y)-n*(p*x-_*R+d*w)+s*(p*S-M*R+d*g)-r*(p*y-M*w+_*g)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],h=t[6],c=t[10];return e*(a*c-o*h)-n*(r*c-o*l)+s*(r*h-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8],m=t[9],f=t[10],u=t[11],p=t[12],M=t[13],_=t[14],d=t[15],x=e*o-n*a,S=e*l-s*a,y=e*h-r*a,R=n*l-s*o,w=n*h-r*o,g=s*h-r*l,v=c*M-m*p,U=c*_-f*p,P=c*d-u*p,$=m*_-f*M,K=m*d-u*M,A=f*d-u*_,F=x*A-S*K+y*$+R*P-w*U+g*v;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/F;return t[0]=(o*A-l*K+h*$)*V,t[1]=(s*K-n*A-r*$)*V,t[2]=(M*g-_*w+d*R)*V,t[3]=(f*w-m*g-u*R)*V,t[4]=(l*P-a*A-h*U)*V,t[5]=(e*A-s*P+r*U)*V,t[6]=(_*y-p*g-d*S)*V,t[7]=(c*g-f*y+u*S)*V,t[8]=(a*K-o*P+h*v)*V,t[9]=(n*P-e*K-r*v)*V,t[10]=(p*w-M*y+d*x)*V,t[11]=(m*y-c*w-u*x)*V,t[12]=(o*U-a*$-l*v)*V,t[13]=(e*$-n*U+s*v)*V,t[14]=(M*S-p*R-_*x)*V,t[15]=(c*R-m*S+f*x)*V,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,h=r*a,c=r*o;return this.set(h*a+n,h*o-s*l,h*l+s*o,0,h*o+s*l,c*o+n,c*l-s*a,0,h*l-s*o,c*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,h=r+r,c=a+a,m=o+o,f=r*h,u=r*c,p=r*m,M=a*c,_=a*m,d=o*m,x=l*h,S=l*c,y=l*m,R=n.x,w=n.y,g=n.z;return s[0]=(1-(M+d))*R,s[1]=(u+y)*R,s[2]=(p-S)*R,s[3]=0,s[4]=(u-y)*w,s[5]=(1-(f+d))*w,s[6]=(_+x)*w,s[7]=0,s[8]=(p+S)*g,s[9]=(_-x)*g,s[10]=(1-(f+M))*g,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Ks.set(s[0],s[1],s[2]).length(),o=Ks.set(s[4],s[5],s[6]).length(),l=Ks.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ai.copy(this);let h=1/a,c=1/o,m=1/l;return ai.elements[0]*=h,ai.elements[1]*=h,ai.elements[2]*=h,ai.elements[4]*=c,ai.elements[5]*=c,ai.elements[6]*=c,ai.elements[8]*=m,ai.elements[9]*=m,ai.elements[10]*=m,e.setFromRotationMatrix(ai),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=ei,l=!1){let h=this.elements,c=2*r/(e-t),m=2*r/(n-s),f=(e+t)/(e-t),u=(n+s)/(n-s),p,M;if(l)p=r/(a-r),M=a*r/(a-r);else if(o===ei)p=-(a+r)/(a-r),M=-2*a*r/(a-r);else if(o===fr)p=-a/(a-r),M=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=c,h[4]=0,h[8]=f,h[12]=0,h[1]=0,h[5]=m,h[9]=u,h[13]=0,h[2]=0,h[6]=0,h[10]=p,h[14]=M,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=ei,l=!1){let h=this.elements,c=2/(e-t),m=2/(n-s),f=-(e+t)/(e-t),u=-(n+s)/(n-s),p,M;if(l)p=1/(a-r),M=a/(a-r);else if(o===ei)p=-2/(a-r),M=-(a+r)/(a-r);else if(o===fr)p=-1/(a-r),M=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=c,h[4]=0,h[8]=0,h[12]=f,h[1]=0,h[5]=m,h[9]=0,h[13]=u,h[2]=0,h[6]=0,h[10]=p,h[14]=M,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};rl.prototype.isMatrix4=!0;var Ve=rl,Ks=new Y,ai=new Ve,yp=new Y(0,0,0),vp=new Y(1,1,1),as=new Y,Ya=new Y,Wn=new Y,ou=new Ve,lu=new $n,bi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],h=s[5],c=s[9],m=s[2],f=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(Pe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Pe(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-m,r),this._z=0);break;case"ZXY":this._x=Math.asin(Pe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-m,u),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Pe(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(Pe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-m,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-Pe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-c,u),this._y=0);break;default:Ee("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ou.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ou,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return lu.setFromEuler(this),this.setFromQuaternion(lu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};bi.DEFAULT_ORDER="XYZ";var gr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Mp=0,cu=new Y,js=new $n,Bi=new Ve,$a=new Y,Hr=new Y,Sp=new Y,bp=new $n,hu=new Y(1,0,0),uu=new Y(0,1,0),fu=new Y(0,0,1),du={type:"added"},wp={type:"removed"},Qs={type:"childadded",child:null},hc={type:"childremoved",child:null},uc=!0,fc=!0,en=class i extends hi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Mp++}),this.uuid=zs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new Y,e=new bi,n=new $n,s=new Y(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ve},normalMatrix:{value:new Ie}}),this.matrix=new Ve,this.matrixWorld=new Ve,this.matrixAutoUpdate=uc,this.matrixWorldAutoUpdate=fc,this.matrixWorldNeedsUpdate=!1,this.layers=new gr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return js.setFromAxisAngle(t,e),this.quaternion.multiply(js),this}rotateOnWorldAxis(t,e){return js.setFromAxisAngle(t,e),this.quaternion.premultiply(js),this}rotateX(t){return this.rotateOnAxis(hu,t)}rotateY(t){return this.rotateOnAxis(uu,t)}rotateZ(t){return this.rotateOnAxis(fu,t)}translateOnAxis(t,e){return cu.copy(t).applyQuaternion(this.quaternion),this.position.add(cu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(hu,t)}translateY(t){return this.translateOnAxis(uu,t)}translateZ(t){return this.translateOnAxis(fu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Bi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?$a.copy(t):$a.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Hr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Bi.lookAt(Hr,$a,this.up):Bi.lookAt($a,Hr,this.up),this.quaternion.setFromRotationMatrix(Bi),s&&(Bi.extractRotation(s.matrixWorld),js.setFromRotationMatrix(Bi),this.quaternion.premultiply(js.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ae("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(du),Qs.child=t,this.dispatchEvent(Qs),Qs.child=null):Ae("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(wp),hc.child=t,this.dispatchEvent(hc),hc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Bi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Bi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Bi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(du),Qs.child=t,this.dispatchEvent(Qs),Qs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hr,t,Sp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hr,bp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){let m=l[h];r(t.shapes,m)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),h=a(t.textures),c=a(t.images),m=a(t.shapes),f=a(t.skeletons),u=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),h.length>0&&(n.textures=h),c.length>0&&(n.images=c),m.length>0&&(n.shapes=m),f.length>0&&(n.skeletons=f),u.length>0&&(n.animations=u),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let h in o){let c=o[h];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Mi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),uc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Mi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),uc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Mi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),fc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Mi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),fc=t}};en.DEFAULT_UP=new Y(0,1,0);var Ps=class extends en{constructor(){super(),this.isGroup=!0,this.type="Group"}},Tp={type:"move"},_r=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ps,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ps,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ps,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Y,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){a=!0;for(let M of t.hand.values()){let _=e.getJointPose(M,n),d=this._getHandJoint(h,M);_!==null&&(d.matrix.fromArray(_.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=_.radius),d.visible=_!==null}let c=h.joints["index-finger-tip"],m=h.joints["thumb-tip"],f=c.position.distanceTo(m.position),u=.02,p=.005;h.inputState.pinching&&f>u+p?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&f<=u-p&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Tp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ps;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Ef={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},oi={h:0,s:0,l:0},As={h:0,s:0,l:0};function dc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var pe=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=cn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Oe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Oe.workingColorSpace){return this.r=t,this.g=e,this.b=n,Oe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Oe.workingColorSpace){if(t=ph(t,1),e=Pe(e,0,1),n=Pe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=dc(a,r,t+1/3),this.g=dc(a,r,t),this.b=dc(a,r,t-1/3)}return Oe.colorSpaceToWorking(this,s),this}setStyle(t,e=cn){function n(r){r!==void 0&&parseFloat(r)<1&&Ee("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ee("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Ee("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=cn){let n=Ef[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ee("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Hi(t.r),this.g=Hi(t.g),this.b=Hi(t.b),this}copyLinearToSRGB(t){return this.r=hr(t.r),this.g=hr(t.g),this.b=hr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=cn){return Oe.workingToColorSpace(Mn.copy(this),t),Math.round(Pe(Mn.r*255,0,255))*65536+Math.round(Pe(Mn.g*255,0,255))*256+Math.round(Pe(Mn.b*255,0,255))}getHexString(t=cn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Oe.workingColorSpace){Oe.workingToColorSpace(Mn.copy(this),e);let n=Mn.r,s=Mn.g,r=Mn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,h,c=(o+a)/2;if(o===a)l=0,h=0;else{let m=a-o;switch(h=c<=.5?m/(a+o):m/(2-a-o),a){case n:l=(s-r)/m+(s<r?6:0);break;case s:l=(r-n)/m+2;break;case r:l=(n-s)/m+4;break}l/=6}return t.h=l,t.s=h,t.l=c,t}getRGB(t,e=Oe.workingColorSpace){return Oe.workingToColorSpace(Mn.copy(this),e),t.r=Mn.r,t.g=Mn.g,t.b=Mn.b,t}getStyle(t=cn){Oe.workingToColorSpace(Mn.copy(this),t);let e=Mn.r,n=Mn.g,s=Mn.b;return t!==cn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(oi),this.setHSL(oi.h+t,oi.s+e,oi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(oi),t.getHSL(As),oi.s===0&&(oi.h=As.h),As.s===0&&(As.h=oi.h);let n=Kr(oi.h,As.h,e),s=Kr(oi.s,As.s,e),r=Kr(oi.l,As.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Mn=new pe;pe.NAMES=Ef;var ra=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new pe(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},us=class extends en{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bi,this.environmentIntensity=1,this.environmentRotation=new bi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},li=new Y,ki=new Y,pc=new Y,zi=new Y,tr=new Y,er=new Y,pu=new Y,mc=new Y,gc=new Y,_c=new Y,xc=new We,yc=new We,vc=new We,aa=class i{constructor(t=new Y,e=new Y,n=new Y){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),li.subVectors(t,e),s.cross(li);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){li.subVectors(s,e),ki.subVectors(n,e),pc.subVectors(t,e);let a=li.dot(li),o=li.dot(ki),l=li.dot(pc),h=ki.dot(ki),c=ki.dot(pc),m=a*h-o*o;if(m===0)return r.set(0,0,0),null;let f=1/m,u=(h*l-o*c)*f,p=(a*c-o*l)*f;return r.set(1-u-p,p,u)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,zi)===null?!1:zi.x>=0&&zi.y>=0&&zi.x+zi.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,zi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,zi.x),l.addScaledVector(a,zi.y),l.addScaledVector(o,zi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return xc.setScalar(0),yc.setScalar(0),vc.setScalar(0),xc.fromBufferAttribute(t,e),yc.fromBufferAttribute(t,n),vc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(xc,r.x),a.addScaledVector(yc,r.y),a.addScaledVector(vc,r.z),a}static isFrontFacing(t,e,n,s){return li.subVectors(n,e),ki.subVectors(t,e),li.cross(ki).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return li.subVectors(this.c,this.b),ki.subVectors(this.a,this.b),li.cross(ki).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;tr.subVectors(s,n),er.subVectors(r,n),mc.subVectors(t,n);let l=tr.dot(mc),h=er.dot(mc);if(l<=0&&h<=0)return e.copy(n);gc.subVectors(t,s);let c=tr.dot(gc),m=er.dot(gc);if(c>=0&&m<=c)return e.copy(s);let f=l*m-c*h;if(f<=0&&l>=0&&c<=0&&l-c>0)return a=l/(l-c),e.copy(n).addScaledVector(tr,a);_c.subVectors(t,r);let u=tr.dot(_c),p=er.dot(_c);if(p>=0&&u<=p)return e.copy(r);let M=u*h-l*p;if(M<=0&&h>=0&&p<=0)return o=h/(h-p),e.copy(n).addScaledVector(er,o);let _=c*p-u*m;if(_<=0&&m-c>=0&&u-p>=0)return pu.subVectors(r,s),o=(m-c)/(m-c+(u-p)),e.copy(s).addScaledVector(pu,o);let d=1/(_+M+f);return a=M*d,o=f*d,e.copy(n).addScaledVector(tr,a).addScaledVector(er,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},wi=class{constructor(t=new Y(1/0,1/0,1/0),e=new Y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ci.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ci.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ci.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ci):ci.fromBufferAttribute(r,a),ci.applyMatrix4(t.matrixWorld),this.expandByPoint(ci);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Za.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Za.copy(n.boundingBox)),Za.applyMatrix4(t.matrixWorld),this.union(Za)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,ci),ci.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Wr),Ja.subVectors(this.max,Wr),nr.subVectors(t.a,Wr),ir.subVectors(t.b,Wr),sr.subVectors(t.c,Wr),!Mc(Ap,nr,ir,sr,Ja)))return!1;os.subVectors(ir,nr),ls.subVectors(sr,ir),Es.subVectors(nr,sr);let e=[0,-os.z,os.y,0,-ls.z,ls.y,0,-Es.z,Es.y,os.z,0,-os.x,ls.z,0,-ls.x,Es.z,0,-Es.x,-os.y,os.x,0,-ls.y,ls.x,0,-Es.y,Es.x,0];return Mc(e,nr,ir,sr,Ja)?(Ka.crossVectors(os,ls),e=[Ka.x,Ka.y,Ka.z],Mc(e,nr,ir,sr,Ja)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ci).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ci).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Gi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Gi=[new Y,new Y,new Y,new Y,new Y,new Y,new Y,new Y],ci=new Y,Za=new wi,nr=new Y,ir=new Y,sr=new Y,os=new Y,ls=new Y,Es=new Y,Wr=new Y,Ja=new Y,Ka=new Y,Rs=new Y,Ap=[1,0,0,0,1,0,0,0,1];function Mc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Rs.fromArray(i,r);let o=s.x*Math.abs(Rs.x)+s.y*Math.abs(Rs.y)+s.z*Math.abs(Rs.z),l=t.dot(Rs),h=e.dot(Rs),c=n.dot(Rs);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>o)return!1}return!0}var on=new Y,ja=new jt,Ep=0,Yn=class extends hi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ep++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=vf,this.updateRanges=[],this.gpuType=In,this.version=0,this._normalizationScale=t!==void 0?mh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ja.fromBufferAttribute(this,e),ja.applyMatrix3(t),this.setXY(e,ja.x,ja.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.applyMatrix3(t),this.setXYZ(e,on.x,on.y,on.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.applyMatrix4(t),this.setXYZ(e,on.x,on.y,on.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.applyNormalMatrix(t),this.setXYZ(e,on.x,on.y,on.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.transformDirection(t),this.setXYZ(e,on.x,on.y,on.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Tf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Af(t,this.array)}};var xr=class extends Yn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var yr=class extends Yn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var we=class extends Yn{constructor(t,e,n){super(new Float32Array(t),e,n)}},Rp=new wi,Xr=new Y,Sc=new Y,Xi=class{constructor(t=new Y,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Rp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Xr.subVectors(t,this.center);let e=Xr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Xr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Sc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Xr.copy(t.center).add(Sc)),this.expandByPoint(Xr.copy(t.center).sub(Sc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Cp=0,ti=new Ve,bc=new en,rr=new Y,Xn=new wi,qr=new wi,xi=new Y,Qa=new Y,to=new Y,Ye=class i extends hi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Cp++}),this.uuid=zs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(jd(t)?yr:xr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ie().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ti.makeRotationFromQuaternion(t),this.applyMatrix4(ti),this}rotateX(t){return ti.makeRotationX(t),this.applyMatrix4(ti),this}rotateY(t){return ti.makeRotationY(t),this.applyMatrix4(ti),this}rotateZ(t){return ti.makeRotationZ(t),this.applyMatrix4(ti),this}translate(t,e,n){return ti.makeTranslation(t,e,n),this.applyMatrix4(ti),this}scale(t,e,n){return ti.makeScale(t,e,n),this.applyMatrix4(ti),this}lookAt(t){return bc.lookAt(t),bc.updateMatrix(),this.applyMatrix4(bc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(rr).negate(),this.translate(rr.x,rr.y,rr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new we(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ee("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ae("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Y(-1/0,-1/0,-1/0),new Y(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Xn.setFromBufferAttribute(r),this.morphTargetsRelative?(Qa.addVectors(this.boundingBox.min,Xn.min),to.addVectors(this.boundingBox.max,Xn.max),this.boundingBox.expandByPoint(Qa),this.boundingBox.expandByPoint(to)):(this.boundingBox.expandByPoint(Xn.min),this.boundingBox.expandByPoint(Xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ae('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ae("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Y,1/0);return}if(t){let n=this.boundingSphere.center;if(Xn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];qr.setFromBufferAttribute(o),this.morphTargetsRelative?(Qa.addVectors(Xn.min,qr.min),to.addVectors(Xn.max,qr.max),Xn.expandByPoint(Qa),Xn.expandByPoint(to)):(Xn.expandByPoint(qr.min),Xn.expandByPoint(qr.max))}Xn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)xi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(xi));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let h=0,c=o.count;h<c;h++)xi.fromBufferAttribute(o,h),l&&(rr.fromBufferAttribute(t,h),xi.add(rr)),s=Math.max(s,n.distanceToSquared(xi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ae('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ae("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Yn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],h=new Uint8Array(n.count);for(let U=0;U<n.count;U++)o[U]=new Y,l[U]=new Y;let c=new Y,m=new Y,f=new Y,u=new jt,p=new jt,M=new jt,_=new Y,d=new Y;function x(U,P,$){h[U]=h[P]=h[$]=1,c.fromBufferAttribute(n,U),m.fromBufferAttribute(n,P),f.fromBufferAttribute(n,$),u.fromBufferAttribute(r,U),p.fromBufferAttribute(r,P),M.fromBufferAttribute(r,$),m.sub(c),f.sub(c),p.sub(u),M.sub(u);let K=1/(p.x*M.y-M.x*p.y);isFinite(K)&&(_.copy(m).multiplyScalar(M.y).addScaledVector(f,-p.y).multiplyScalar(K),d.copy(f).multiplyScalar(p.x).addScaledVector(m,-M.x).multiplyScalar(K),o[U].add(_),o[P].add(_),o[$].add(_),l[U].add(d),l[P].add(d),l[$].add(d))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let U=0,P=S.length;U<P;++U){let $=S[U],K=$.start,A=$.count;for(let F=K,V=Math.min(t.count,K+A);F<V;F+=3)x(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let y=new Y,R=new Y,w=new Y,g=new Y;function v(U){w.fromBufferAttribute(s,U),g.copy(w);let P=o[U];y.copy(P),y.sub(w.multiplyScalar(w.dot(P))).normalize(),y.lengthSq()===0&&(Math.abs(g.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(g,y).normalize()),R.crossVectors(g,P);let K=R.dot(l[U])<0?-1:1;a.setXYZW(U,y.x,y.y,y.z,K)}for(let U=0,P=n.count;U<P;++U)h[U]&&v(U);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Yn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,u=n.count;f<u;f++)n.setXYZ(f,0,0,0);let s=new Y,r=new Y,a=new Y,o=new Y,l=new Y,h=new Y,c=new Y,m=new Y;if(t)for(let f=0,u=t.count;f<u;f+=3){let p=t.getX(f+0),M=t.getX(f+1),_=t.getX(f+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,M),a.fromBufferAttribute(e,_),c.subVectors(a,r),m.subVectors(s,r),c.cross(m),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,M),h.fromBufferAttribute(n,_),o.add(c),l.add(c),h.add(c),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(M,l.x,l.y,l.z),n.setXYZ(_,h.x,h.y,h.z)}else for(let f=0,u=e.count;f<u;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),c.subVectors(a,r),m.subVectors(s,r),c.cross(m),n.setXYZ(f+0,c.x,c.y,c.z),n.setXYZ(f+1,c.x,c.y,c.z),n.setXYZ(f+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)xi.fromBufferAttribute(t,e),xi.normalize(),t.setXYZ(e,xi.x,xi.y,xi.z)}toNonIndexed(){function t(o,l){let h=o.array,c=o.itemSize,m=o.normalized,f=new h.constructor(l.length*c),u=0,p=0;for(let M=0,_=l.length;M<_;M++){o.isInterleavedBufferAttribute?u=l[M]*o.data.stride+o.offset:u=l[M]*c;for(let d=0;d<c;d++)f[p++]=h[u++]}return new Yn(f,c,m)}if(this.index===null)return Ee("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],h=t(l,n);e.setAttribute(o,h)}let r=this.morphAttributes;for(let o in r){let l=[],h=r[o];for(let c=0,m=h.length;c<m;c++){let f=h[c],u=t(f,n);l.push(u)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let h=a[o];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let h=n[l];t.data.attributes[l]=h.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],c=[];for(let m=0,f=h.length;m<f;m++){let u=h[m];c.push(u.toJSON(t.data))}c.length>0&&(s[l]=c,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let h in s){let c=s[h];this.setAttribute(h,c.clone(e))}let r=t.morphAttributes;for(let h in r){let c=[],m=r[h];for(let f=0,u=m.length;f<u;f++)c.push(m[f].clone(e));this.morphAttributes[h]=c}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let h=0,c=a.length;h<c;h++){let m=a[h];this.addGroup(m.start,m.count,m.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var wc=new Y,Ip=new Y,Pp=new Ie,qn=class{constructor(t=new Y(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=wc.subVectors(n,e).cross(Ip.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(wc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Pp.getNormalMatrix(t),s=this.coplanarPoint(wc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Lp=0,Ti=class extends hi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Lp++}),this.uuid=zs(),this.name="",this.type="Material",this.blending=Cr,this.side=vs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Yc,this.blendDst=$c,this.blendEquation=Os,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new pe(0,0,0),this.blendAlpha=0,this.depthFunc=ur,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=pf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=To,this.stencilZFail=To,this.stencilZPass=To,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Ee(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ee(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new pe().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new qn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new jt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new jt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Vi=new Y,Tc=new Y,eo=new Y,no=new Y,fs=class{constructor(t=new Y,e=new Y(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Vi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Vi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Vi.copy(this.origin).addScaledVector(this.direction,e),Vi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Tc.copy(t).add(e).multiplyScalar(.5),eo.copy(e).sub(t).normalize(),no.copy(this.origin).sub(Tc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(eo),o=no.dot(this.direction),l=-no.dot(eo),h=no.lengthSq(),c=Math.abs(1-a*a),m,f,u,p;if(c>0)if(m=a*l-o,f=a*o-l,p=r*c,m>=0)if(f>=-p)if(f<=p){let M=1/c;m*=M,f*=M,u=m*(m+a*f+2*o)+f*(a*m+f+2*l)+h}else f=r,m=Math.max(0,-(a*f+o)),u=-m*m+f*(f+2*l)+h;else f=-r,m=Math.max(0,-(a*f+o)),u=-m*m+f*(f+2*l)+h;else f<=-p?(m=Math.max(0,-(-a*r+o)),f=m>0?-r:Math.min(Math.max(-r,-l),r),u=-m*m+f*(f+2*l)+h):f<=p?(m=0,f=Math.min(Math.max(-r,-l),r),u=f*(f+2*l)+h):(m=Math.max(0,-(a*r+o)),f=m>0?r:Math.min(Math.max(-r,-l),r),u=-m*m+f*(f+2*l)+h);else f=a>0?-r:r,m=Math.max(0,-(a*f+o)),u=-m*m+f*(f+2*l)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,m),s&&s.copy(Tc).addScaledVector(eo,f),u}intersectSphere(t,e){if(t.radius<0)return null;Vi.subVectors(t.center,this.origin);let n=Vi.dot(this.direction),s=Vi.dot(Vi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,h=1/this.direction.x,c=1/this.direction.y,m=1/this.direction.z,f=this.origin;return h>=0?(n=(t.min.x-f.x)*h,s=(t.max.x-f.x)*h):(n=(t.max.x-f.x)*h,s=(t.min.x-f.x)*h),c>=0?(r=(t.min.y-f.y)*c,a=(t.max.y-f.y)*c):(r=(t.max.y-f.y)*c,a=(t.min.y-f.y)*c),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),m>=0?(o=(t.min.z-f.z)*m,l=(t.max.z-f.z)*m):(o=(t.max.z-f.z)*m,l=(t.min.z-f.z)*m),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Vi)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,h=o.y,c=o.z,m=t.x-a.x,f=t.y-a.y,u=t.z-a.z,p=e.x-a.x,M=e.y-a.y,_=e.z-a.z,d=n.x-a.x,x=n.y-a.y,S=n.z-a.z,y=Math.abs(l),R=Math.abs(h),w=Math.abs(c),g,v,U,P,$,K,A,F,V,D,C,k;if(y>=R&&y>=w?(U=l,K=m,V=p,k=d,l>=0?(g=h,v=c,P=f,$=u,A=M,F=_,D=x,C=S):(g=c,v=h,P=u,$=f,A=_,F=M,D=S,C=x)):R>=w?(U=h,K=f,V=M,k=x,h>=0?(g=c,v=l,P=u,$=m,A=_,F=p,D=S,C=d):(g=l,v=c,P=m,$=u,A=p,F=_,D=d,C=S)):(U=c,K=u,V=_,k=S,c>=0?(g=l,v=h,P=m,$=f,A=p,F=M,D=d,C=x):(g=h,v=l,P=f,$=m,A=M,F=p,D=x,C=d)),U===0)return null;let L=g/U,N=v/U,W=1/U,Z=P-L*K,lt=$-N*K,O=A-L*V,j=F-N*V,tt=D-L*k,ut=C-N*k,ft=tt*j-ut*O,bt=Z*ut-lt*tt,qt=O*lt-j*Z;if(s){if(ft<0||bt<0||qt<0)return null}else if((ft<0||bt<0||qt<0)&&(ft>0||bt>0||qt>0))return null;let J=ft+bt+qt;if(J===0)return null;let q=W*(ft*K+bt*V+qt*k);return(J>0?q<0:q>0)?null:this.at(q/J,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Sn=class extends Ti{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bi,this.combine=al,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},mu=new Ve,Cs=new fs,io=new Xi,gu=new Y,so=new Y,ro=new Y,ao=new Y,_u=new Y,xu=new Y,yu=new Y,oo=new jt,lo=new jt,co=new jt,Ac=new We,ho=new We,vu=new Y,uo=new Y,oe=class extends en{constructor(t=new Ye,e=new Sn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){ho.setScalar(0);for(let h=0,c=a.length;h<c;h++){let m=l[h];m!==0&&(Ac.fromBufferAttribute(a[h],e),o?ho.addScaledVector(Ac,m):ho.addScaledVector(Ac.sub(n),m))}n.add(ho)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),io.copy(n.boundingSphere),io.applyMatrix4(r),Cs.copy(t.ray).recast(t.near),!(io.containsPoint(Cs.origin)===!1&&(Cs.intersectSphere(io,gu)===null||Cs.origin.distanceToSquared(gu)>(t.far-t.near)**2))&&(mu.copy(r).invert(),Cs.copy(t.ray).applyMatrix4(mu),!(n.boundingBox!==null&&Cs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Cs)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,h=r.attributes.uv,c=r.attributes.uv1,m=r.attributes.normal,f=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,M=f.length;p<M;p++){let _=f[p],d=a[_.materialIndex],x=Math.max(_.start,u.start),S=Math.min(o.count,Math.min(_.start+_.count,u.start+u.count));for(let y=x,R=S;y<R;y+=3){let w=o.getX(y),g=o.getX(y+1),v=o.getX(y+2);s=fo(this,d,t,n,h,c,m,w,g,v),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=_.materialIndex,e.push(s))}}else{let p=Math.max(0,u.start),M=Math.min(o.count,u.start+u.count);for(let _=p,d=M;_<d;_+=3){let x=o.getX(_),S=o.getX(_+1),y=o.getX(_+2);s=fo(this,a,t,n,h,c,m,x,S,y),s&&(s.faceIndex=Math.floor(_/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,M=f.length;p<M;p++){let _=f[p],d=a[_.materialIndex],x=Math.max(_.start,u.start),S=Math.min(l.count,Math.min(_.start+_.count,u.start+u.count));for(let y=x,R=S;y<R;y+=3){let w=y,g=y+1,v=y+2;s=fo(this,d,t,n,h,c,m,w,g,v),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=_.materialIndex,e.push(s))}}else{let p=Math.max(0,u.start),M=Math.min(l.count,u.start+u.count);for(let _=p,d=M;_<d;_+=3){let x=_,S=_+1,y=_+2;s=fo(this,a,t,n,h,c,m,x,S,y),s&&(s.faceIndex=Math.floor(_/3),e.push(s))}}}};function Dp(i,t,e,n,s,r,a,o){let l;if(t.side===hn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===vs,o),l===null)return null;uo.copy(o),uo.applyMatrix4(i.matrixWorld);let h=e.ray.origin.distanceTo(uo);return h<e.near||h>e.far?null:{distance:h,point:uo.clone(),object:i}}function fo(i,t,e,n,s,r,a,o,l,h){i.getVertexAttribute("position",o,so),i.getVertexAttribute("position",l,ro),i.getVertexAttribute("position",h,ao);let c=Dp(i,t,e,n,so,ro,ao,vu);if(c){let m=new Y;aa.getBarycoord(vu,so,ro,ao,m),s&&(i.getVertexAttribute("uv",o,oo),i.getVertexAttribute("uv",l,lo),i.getVertexAttribute("uv",h,co),c.uv=new jt().addScaledVector(oo,m.x).addScaledVector(lo,m.y).addScaledVector(co,m.z)),r&&(i.getVertexAttribute("uv1",o,oo),i.getVertexAttribute("uv1",l,lo),i.getVertexAttribute("uv1",h,co),c.uv1=new jt().addScaledVector(oo,m.x).addScaledVector(lo,m.y).addScaledVector(co,m.z)),a&&(i.getVertexAttribute("normal",o,_u),i.getVertexAttribute("normal",l,xu),i.getVertexAttribute("normal",h,yu),c.normal=new Y().addScaledVector(_u,m.x).addScaledVector(xu,m.y).addScaledVector(yu,m.z),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));let f={a:o,b:l,c:h,normal:new Y,materialIndex:0};aa.getNormal(so,ro,ao,f.normal),c.face=f,c.barycoord=m}return c}var oa=class extends Cn{constructor(t=null,e=1,n=1,s,r,a,o,l,h=Qe,c=Qe,m,f){super(null,a,o,l,h,c,s,r,m,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var vr=class extends Yn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ar=new Ve,Mu=new Ve,po=[],Su=new wi,Np=new Ve,Yr=new oe,$r=new Xi,gn=class extends oe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new vr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Np)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new wi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ar),Su.copy(t.boundingBox).applyMatrix4(ar),this.boundingBox.union(Su)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Xi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ar),$r.copy(t.boundingSphere).applyMatrix4(ar),this.boundingSphere.union($r)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Yr.geometry=this.geometry,Yr.material=this.material,Yr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),$r.copy(this.boundingSphere),$r.applyMatrix4(n),t.ray.intersectsSphere($r)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ar),Mu.multiplyMatrices(n,ar),Yr.matrixWorld=Mu,Yr.raycast(t,po);for(let a=0,o=po.length;a<o;a++){let l=po[a];l.instanceId=r,l.object=this,e.push(l)}po.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new vr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new oa(new Float32Array(s*this.count),s,this.count,ul,In));let r=this.morphTexture.source.data.data,a=0;for(let h=0;h<n.length;h++)a+=n[h];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Is=new Xi,Up=new jt(.5,.5),mo=new Y,ds=class{constructor(t=new qn,e=new qn,n=new qn,s=new qn,r=new qn,a=new qn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ei,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],h=r[3],c=r[4],m=r[5],f=r[6],u=r[7],p=r[8],M=r[9],_=r[10],d=r[11],x=r[12],S=r[13],y=r[14],R=r[15];if(s[0].setComponents(h-a,u-c,d-p,R-x).normalize(),s[1].setComponents(h+a,u+c,d+p,R+x).normalize(),s[2].setComponents(h+o,u+m,d+M,R+S).normalize(),s[3].setComponents(h-o,u-m,d-M,R-S).normalize(),n)s[4].setComponents(l,f,_,y).normalize(),s[5].setComponents(h-l,u-f,d-_,R-y).normalize();else if(s[4].setComponents(h-l,u-f,d-_,R-y).normalize(),e===ei)s[5].setComponents(h+l,u+f,d+_,R+y).normalize();else if(e===fr)s[5].setComponents(l,f,_,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Is.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Is.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Is)}intersectsSprite(t){Is.center.set(0,0,0);let e=Up.distanceTo(t.center);return Is.radius=.7071067811865476+e,Is.applyMatrix4(t.matrixWorld),this.intersectsSphere(Is)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(mo.x=s.normal.x>0?t.max.x:t.min.x,mo.y=s.normal.y>0?t.max.y:t.min.y,mo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(mo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},bu=new Ve,Bo=class i{constructor(){this.coordinateSystem=ei,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];bu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ds),n[s].setFromProjectionMatrix(bu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ds),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Ai=class extends Ti{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new pe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},wu=new Ve,Uc=new fs,go=new Xi,_o=new Y,qi=class extends en{constructor(t=new Ye,e=new Ai){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),go.copy(n.boundingSphere),go.applyMatrix4(s),go.radius+=r,t.ray.intersectsSphere(go)===!1)return;wu.copy(s).invert(),Uc.copy(t.ray).applyMatrix4(wu);let o=r/s.getMaxScaleOnAxis(),l=o*o,h=n.index,m=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),u=Math.min(h.count,a.start+a.count);for(let p=f,M=u;p<M;p++){let _=h.getX(p);_o.fromBufferAttribute(m,_),Tu(_o,_,l,s,t,e,this)}}else{let f=Math.max(0,a.start),u=Math.min(m.count,a.start+a.count);for(let p=f,M=u;p<M;p++)_o.fromBufferAttribute(m,p),Tu(_o,p,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Tu(i,t,e,n,s,r,a){let o=Uc.distanceSqToPoint(i);if(o<e){let l=new Y;Uc.closestPointToPoint(i,l),l.applyMatrix4(n);let h=s.ray.origin.distanceTo(l);if(h<s.near||h>s.far)return;r.push({distance:h,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var la=class extends Cn{constructor(t=[],e=$i,n,s,r,a,o,l,h,c){super(t,e,n,s,r,a,o,l,h,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ei=class extends Cn{constructor(t,e,n,s,r,a,o,l,h){super(t,e,n,s,r,a,o,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Yi=class extends Cn{constructor(t,e,n=fi,s,r,a,o=Qe,l=Qe,h,c=Si,m=1){if(c!==Si&&c!==Li)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:m};super(f,s,r,a,o,l,c,n,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new mr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ca=class extends Yi{constructor(t,e=fi,n=$i,s,r,a=Qe,o=Qe,l,h=Si){let c={width:t,height:t,depth:1},m=[c,c,c,c,c,c];super(t,t,e,n,s,r,a,o,l,h),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ha=class extends Cn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},_n=class i extends Ye{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],h=[],c=[],m=[],f=0,u=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,s,a,2),p("x","z","y",1,-1,t,n,-e,s,a,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new we(h,3)),this.setAttribute("normal",new we(c,3)),this.setAttribute("uv",new we(m,2));function p(M,_,d,x,S,y,R,w,g,v,U){let P=y/g,$=R/v,K=y/2,A=R/2,F=w/2,V=g+1,D=v+1,C=0,k=0,L=new Y;for(let N=0;N<D;N++){let W=N*$-A;for(let Z=0;Z<V;Z++){let lt=Z*P-K;L[M]=lt*x,L[_]=W*S,L[d]=F,h.push(L.x,L.y,L.z),L[M]=0,L[_]=0,L[d]=w>0?1:-1,c.push(L.x,L.y,L.z),m.push(Z/g),m.push(1-N/v),C+=1}}for(let N=0;N<v;N++)for(let W=0;W<g;W++){let Z=f+W+V*N,lt=f+W+V*(N+1),O=f+(W+1)+V*(N+1),j=f+(W+1)+V*N;l.push(Z,lt,j),l.push(lt,O,j),k+=6}o.addGroup(u,k,U),u+=k,f+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Xe=class i extends Ye{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let h=this;s=Math.floor(s),r=Math.floor(r);let c=[],m=[],f=[],u=[],p=0,M=[],_=n/2,d=0;x(),a===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(c),this.setAttribute("position",new we(m,3)),this.setAttribute("normal",new we(f,3)),this.setAttribute("uv",new we(u,2));function x(){let y=new Y,R=new Y,w=0,g=(e-t)/n;for(let v=0;v<=r;v++){let U=[],P=v/r,$=P*(e-t)+t;for(let K=0;K<=s;K++){let A=K/s,F=A*l+o,V=Math.sin(F),D=Math.cos(F);R.x=$*V,R.y=-P*n+_,R.z=$*D,m.push(R.x,R.y,R.z),y.set(V,g,D).normalize(),f.push(y.x,y.y,y.z),u.push(A,1-P),U.push(p++)}M.push(U)}for(let v=0;v<s;v++)for(let U=0;U<r;U++){let P=M[U][v],$=M[U+1][v],K=M[U+1][v+1],A=M[U][v+1];(t>0||U!==0)&&(c.push(P,$,A),w+=3),(e>0||U!==r-1)&&(c.push($,K,A),w+=3)}h.addGroup(d,w,0),d+=w}function S(y){let R=p,w=new jt,g=new Y,v=0,U=y===!0?t:e,P=y===!0?1:-1;for(let K=1;K<=s;K++)m.push(0,_*P,0),f.push(0,P,0),u.push(.5,.5),p++;let $=p;for(let K=0;K<=s;K++){let F=K/s*l+o,V=Math.cos(F),D=Math.sin(F);g.x=U*D,g.y=_*P,g.z=U*V,m.push(g.x,g.y,g.z),f.push(0,P,0),w.x=V*.5+.5,w.y=D*.5*P+.5,u.push(w.x,w.y),p++}for(let K=0;K<s;K++){let A=R+K,F=$+K;y===!0?c.push(F,F+1,A):c.push(F+1,F,A),v+=3}h.addGroup(d,v,y===!0?1:2),d+=v}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},xn=class i extends Xe{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ko=class i extends Ye{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),h(n),c(),this.setAttribute("position",new we(r,3)),this.setAttribute("normal",new we(r.slice(),3)),this.setAttribute("uv",new we(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(x){let S=new Y,y=new Y,R=new Y;for(let w=0;w<e.length;w+=3)u(e[w+0],S),u(e[w+1],y),u(e[w+2],R),l(S,y,R,x)}function l(x,S,y,R){let w=R+1,g=[];for(let v=0;v<=w;v++){g[v]=[];let U=x.clone().lerp(y,v/w),P=S.clone().lerp(y,v/w),$=w-v;for(let K=0;K<=$;K++)K===0&&v===w?g[v][K]=U:g[v][K]=U.clone().lerp(P,K/$)}for(let v=0;v<w;v++)for(let U=0;U<2*(w-v)-1;U++){let P=Math.floor(U/2);U%2===0?(f(g[v][P+1]),f(g[v+1][P]),f(g[v][P])):(f(g[v][P+1]),f(g[v+1][P+1]),f(g[v+1][P]))}}function h(x){let S=new Y;for(let y=0;y<r.length;y+=3)S.x=r[y+0],S.y=r[y+1],S.z=r[y+2],S.normalize().multiplyScalar(x),r[y+0]=S.x,r[y+1]=S.y,r[y+2]=S.z}function c(){let x=new Y;for(let S=0;S<r.length;S+=3){x.x=r[S+0],x.y=r[S+1],x.z=r[S+2];let y=_(x)/2/Math.PI+.5,R=d(x)/Math.PI+.5;a.push(y,1-R)}p(),m()}function m(){for(let x=0;x<a.length;x+=6){let S=a[x+0],y=a[x+2],R=a[x+4],w=Math.max(S,y,R),g=Math.min(S,y,R);w>.9&&g<.1&&(S<.2&&(a[x+0]+=1),y<.2&&(a[x+2]+=1),R<.2&&(a[x+4]+=1))}}function f(x){r.push(x.x,x.y,x.z)}function u(x,S){let y=x*3;S.x=t[y+0],S.y=t[y+1],S.z=t[y+2]}function p(){let x=new Y,S=new Y,y=new Y,R=new Y,w=new jt,g=new jt,v=new jt;for(let U=0,P=0;U<r.length;U+=9,P+=6){x.set(r[U+0],r[U+1],r[U+2]),S.set(r[U+3],r[U+4],r[U+5]),y.set(r[U+6],r[U+7],r[U+8]),w.set(a[P+0],a[P+1]),g.set(a[P+2],a[P+3]),v.set(a[P+4],a[P+5]),R.copy(x).add(S).add(y).divideScalar(3);let $=_(R);M(w,P+0,x,$),M(g,P+2,S,$),M(v,P+4,y,$)}}function M(x,S,y,R){R<0&&x.x===1&&(a[S]=x.x-1),y.x===0&&y.z===0&&(a[S]=R/2/Math.PI+.5)}function _(x){return Math.atan2(x.z,-x.x)}function d(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Jn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ee("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,h;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),h=n[s]-a,h<0)o=s+1;else if(h>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let c=n[s],f=n[s+1]-c,u=(a-c)/f;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new jt:new Y);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new Y,s=[],r=[],a=[],o=new Y,l=new Ve;for(let u=0;u<=t;u++){let p=u/t;s[u]=this.getTangentAt(p,new Y)}r[0]=new Y,a[0]=new Y;let h=Number.MAX_VALUE,c=Math.abs(s[0].x),m=Math.abs(s[0].y),f=Math.abs(s[0].z);c<=h&&(h=c,n.set(1,0,0)),m<=h&&(h=m,n.set(0,1,0)),f<=h&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(s[u-1],s[u]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(Pe(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(o,p))}a[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(Pe(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(u=-u);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],u*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Mr=class extends Jn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new jt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),h=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let c=Math.cos(this.aRotation),m=Math.sin(this.aRotation),f=l-this.aX,u=h-this.aY;l=f*c-u*m+this.aX,h=f*m+u*c+this.aY}return n.set(l,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},zo=class extends Mr{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function gh(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,h){s(a,o,h*(o-r),h*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,h,c,m){let f=(a-r)/h-(o-r)/(h+c)+(o-a)/c,u=(o-a)/c-(l-a)/(c+m)+(l-o)/m;f*=c,u*=c,s(a,o,f,u)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Au=new Y,Eu=new Y,Ec=new gh,Rc=new gh,Cc=new gh,ps=class extends Jn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new Y){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let h,c;this.closed||o>0?h=s[(o-1)%r]:(Eu.subVectors(s[0],s[1]).add(s[0]),h=Eu);let m=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?c=s[(o+2)%r]:(Au.subVectors(s[r-1],s[r-2]).add(s[r-1]),c=Au),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,p=Math.pow(h.distanceToSquared(m),u),M=Math.pow(m.distanceToSquared(f),u),_=Math.pow(f.distanceToSquared(c),u);M<1e-4&&(M=1),p<1e-4&&(p=M),_<1e-4&&(_=M),Ec.initNonuniformCatmullRom(h.x,m.x,f.x,c.x,p,M,_),Rc.initNonuniformCatmullRom(h.y,m.y,f.y,c.y,p,M,_),Cc.initNonuniformCatmullRom(h.z,m.z,f.z,c.z,p,M,_)}else this.curveType==="catmullrom"&&(Ec.initCatmullRom(h.x,m.x,f.x,c.x,this.tension),Rc.initCatmullRom(h.y,m.y,f.y,c.y,this.tension),Cc.initCatmullRom(h.z,m.z,f.z,c.z,this.tension));return n.set(Ec.calc(l),Rc.calc(l),Cc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Y().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Ru(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function Fp(i,t){let e=1-i;return e*e*t}function Op(i,t){return 2*(1-i)*i*t}function Bp(i,t){return i*i*t}function jr(i,t,e,n){return Fp(i,t)+Op(i,e)+Bp(i,n)}function kp(i,t){let e=1-i;return e*e*e*t}function zp(i,t){let e=1-i;return 3*e*e*i*t}function Gp(i,t){return 3*(1-i)*i*i*t}function Vp(i,t){return i*i*i*t}function Qr(i,t,e,n,s){return kp(i,t)+zp(i,e)+Gp(i,n)+Vp(i,s)}var ua=class extends Jn{constructor(t=new jt,e=new jt,n=new jt,s=new jt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new jt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Qr(t,s.x,r.x,a.x,o.x),Qr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Go=class extends Jn{constructor(t=new Y,e=new Y,n=new Y,s=new Y){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Y){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Qr(t,s.x,r.x,a.x,o.x),Qr(t,s.y,r.y,a.y,o.y),Qr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},fa=class extends Jn{constructor(t=new jt,e=new jt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new jt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new jt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Vo=class extends Jn{constructor(t=new Y,e=new Y){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new Y){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Y){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},da=class extends Jn{constructor(t=new jt,e=new jt,n=new jt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new jt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(jr(t,s.x,r.x,a.x),jr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},pa=class extends Jn{constructor(t=new Y,e=new Y,n=new Y){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Y){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(jr(t,s.x,r.x,a.x),jr(t,s.y,r.y,a.y),jr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ma=class extends Jn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new jt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],h=s[a],c=s[a>s.length-2?s.length-1:a+1],m=s[a>s.length-3?s.length-1:a+2];return n.set(Ru(o,l.x,h.x,c.x,m.x),Ru(o,l.y,h.y,c.y,m.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new jt().fromArray(s))}return this}},Fc=Object.freeze({__proto__:null,ArcCurve:zo,CatmullRomCurve3:ps,CubicBezierCurve:ua,CubicBezierCurve3:Go,EllipseCurve:Mr,LineCurve:fa,LineCurve3:Vo,QuadraticBezierCurve:da,QuadraticBezierCurve3:pa,SplineCurve:ma}),Ho=class extends Jn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Fc[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),h=l===0?0:1-a/l;return o.getPointAt(h,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let h=0;h<l.length;h++){let c=l[h];n&&n.equals(c)||(e.push(c),n=c)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Fc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Ls=class extends Ho{constructor(t){super(),this.type="Path",this.currentPoint=new jt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new fa(this.currentPoint.clone(),new jt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new da(this.currentPoint.clone(),new jt(t,e),new jt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new ua(this.currentPoint.clone(),new jt(t,e),new jt(n,s),new jt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new ma(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let h=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(t+h,e+c,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let h=new Mr(t,e,n,s,r,a,o,l);if(this.curves.length>0){let m=h.getPoint(0);m.equals(this.currentPoint)||this.lineTo(m.x,m.y)}this.curves.push(h);let c=h.getPoint(1);return this.currentPoint.copy(c),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Sr=class extends Ls{constructor(t){super(t),this.uuid=zs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Ls().fromJSON(s))}return this}};function Hp(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Rf(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,h;if(n&&(r=$p(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let c=o,m=l;for(let f=e;f<s;f+=e){let u=i[f],p=i[f+1];u<o&&(o=u),p<l&&(l=p),u>c&&(c=u),p>m&&(m=p)}h=Math.max(c-o,m-l),h=h!==0?32767/h:0}return ga(r,a,e,o,l,h,0),a}function Rf(i,t,e,n,s){let r;if(s===rm(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=Cu(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Cu(a/n|0,i[a],i[a+1],r);return r&&br(r,r.next)&&(xa(r),r=r.next),r}function Ds(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(br(e,e.next)||je(e.prev,e,e.next)===0)){if(xa(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ga(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Qp(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,h=i.next;if(r?Xp(i,n,s,r):Wp(i)){t.push(l.i,i.i,h.i),xa(i),i=h.next,o=h.next;continue}if(i=h,i===o){a?a===1?(i=qp(Ds(i),t),ga(i,t,e,n,s,r,2)):a===2&&Yp(i,t,e,n,s,r):ga(Ds(i),t,e,n,s,r,1);break}}}function Wp(i){let t=i.prev,e=i,n=i.next;if(je(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,h=n.y,c=Math.min(s,r,a),m=Math.min(o,l,h),f=Math.max(s,r,a),u=Math.max(o,l,h),p=n.next;for(;p!==t;){if(p.x>=c&&p.x<=f&&p.y>=m&&p.y<=u&&Zr(s,o,r,l,a,h,p.x,p.y)&&je(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Xp(i,t,e,n){let s=i.prev,r=i,a=i.next;if(je(s,r,a)>=0)return!1;let o=s.x,l=r.x,h=a.x,c=s.y,m=r.y,f=a.y,u=Math.min(o,l,h),p=Math.min(c,m,f),M=Math.max(o,l,h),_=Math.max(c,m,f),d=Oc(u,p,t,e,n),x=Oc(M,_,t,e,n),S=i.prevZ,y=i.nextZ;for(;S&&S.z>=d&&y&&y.z<=x;){if(S.x>=u&&S.x<=M&&S.y>=p&&S.y<=_&&S!==s&&S!==a&&Zr(o,c,l,m,h,f,S.x,S.y)&&je(S.prev,S,S.next)>=0||(S=S.prevZ,y.x>=u&&y.x<=M&&y.y>=p&&y.y<=_&&y!==s&&y!==a&&Zr(o,c,l,m,h,f,y.x,y.y)&&je(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;S&&S.z>=d;){if(S.x>=u&&S.x<=M&&S.y>=p&&S.y<=_&&S!==s&&S!==a&&Zr(o,c,l,m,h,f,S.x,S.y)&&je(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;y&&y.z<=x;){if(y.x>=u&&y.x<=M&&y.y>=p&&y.y<=_&&y!==s&&y!==a&&Zr(o,c,l,m,h,f,y.x,y.y)&&je(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function qp(i,t){let e=i;do{let n=e.prev,s=e.next.next;!br(n,s)&&If(n,e,e.next,s)&&_a(n,s)&&_a(s,n)&&(t.push(n.i,e.i,s.i),xa(e),xa(e.next),e=i=s),e=e.next}while(e!==i);return Ds(e)}function Yp(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&nm(a,o)){let l=Pf(a,o);a=Ds(a,a.next),l=Ds(l,l.next),ga(a,t,e,n,s,r,0),ga(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function $p(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,h=Rf(i,o,l,n,!1);h===h.next&&(h.steiner=!0),s.push(em(h))}s.sort(Zp);for(let r=0;r<s.length;r++)e=Jp(s[r],e);return e}function Zp(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Jp(i,t){let e=Kp(i,t);if(!e)return t;let n=Pf(e,i);return Ds(n,n.next),Ds(e,e.next)}function Kp(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(br(i,e))return e;do{if(br(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let m=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(m<=n&&m>r&&(r=m,a=e.x<e.next.x?e:e.next,m===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,h=a.y,c=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Cf(s<h?n:r,s,l,h,s<h?r:n,s,e.x,e.y)){let m=Math.abs(s-e.y)/(n-e.x);_a(e,i)&&(m<c||m===c&&(e.x>a.x||e.x===a.x&&jp(a,e)))&&(a=e,c=m)}e=e.next}while(e!==o);return a}function jp(i,t){return je(i.prev,i,t.prev)<0&&je(t.next,i,i.next)<0}function Qp(i,t,e,n){let s=i;do s.z===0&&(s.z=Oc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,tm(s)}function tm(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let h=0;h<e&&(o++,a=a.nextZ,!!a);h++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Oc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function em(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Cf(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Zr(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&Cf(i,t,e,n,s,r,a,o)}function nm(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!im(i,t)&&(_a(i,t)&&_a(t,i)&&sm(i,t)&&(je(i.prev,i,t.prev)||je(i,t.prev,t))||br(i,t)&&je(i.prev,i,i.next)>0&&je(t.prev,t,t.next)>0)}function je(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function br(i,t){return i.x===t.x&&i.y===t.y}function If(i,t,e,n){let s=yo(je(i,t,e)),r=yo(je(i,t,n)),a=yo(je(e,n,i)),o=yo(je(e,n,t));return!!(s!==r&&a!==o||s===0&&xo(i,e,t)||r===0&&xo(i,n,t)||a===0&&xo(e,i,n)||o===0&&xo(e,t,n))}function xo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function yo(i){return i>0?1:i<0?-1:0}function im(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&If(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function _a(i,t){return je(i.prev,i,i.next)<0?je(i,t,i.next)>=0&&je(i,i.prev,t)>=0:je(i,t,i.prev)<0||je(i,i.next,t)<0}function sm(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Pf(i,t){let e=Bc(i.i,i.x,i.y),n=Bc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Cu(i,t,e,n){let s=Bc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function xa(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Bc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function rm(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var kc=class{static triangulate(t,e,n=2){return Hp(t,e,n)}},hs=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Iu(t),Pu(n,t);let a=t.length;e.forEach(Iu);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Pu(n,e[l]);let o=kc.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Iu(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Pu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Ri=class i extends ko{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var bn=class i extends Ye{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),h=o+1,c=l+1,m=t/o,f=e/l,u=[],p=[],M=[],_=[];for(let d=0;d<c;d++){let x=d*f-a;for(let S=0;S<h;S++){let y=S*m-r;p.push(y,-x,0),M.push(0,0,1),_.push(S/o),_.push(1-d/l)}}for(let d=0;d<l;d++)for(let x=0;x<o;x++){let S=x+h*d,y=x+h*(d+1),R=x+1+h*(d+1),w=x+1+h*d;u.push(S,y,w),u.push(y,R,w)}this.setIndex(u),this.setAttribute("position",new we(p,3)),this.setAttribute("normal",new we(M,3)),this.setAttribute("uv",new we(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},ya=class i extends Ye{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],h=[],c=[],m=t,f=(e-t)/s,u=new Y,p=new jt;for(let M=0;M<=s;M++){for(let _=0;_<=n;_++){let d=r+_/n*a;u.x=m*Math.cos(d),u.y=m*Math.sin(d),l.push(u.x,u.y,u.z),h.push(0,0,1),p.x=(u.x/e+1)/2,p.y=(u.y/e+1)/2,c.push(p.x,p.y)}m+=f}for(let M=0;M<s;M++){let _=M*(n+1);for(let d=0;d<n;d++){let x=d+_,S=x,y=x+n+1,R=x+n+2,w=x+1;o.push(S,y,w),o.push(y,R,w)}}this.setIndex(o),this.setAttribute("position",new we(l,3)),this.setAttribute("normal",new we(h,3)),this.setAttribute("uv",new we(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},va=class i extends Ye{constructor(t=new Sr([new jt(0,.5),new jt(-.5,-.5),new jt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)h(t);else for(let c=0;c<t.length;c++)h(t[c]),this.addGroup(o,l,c),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new we(s,3)),this.setAttribute("normal",new we(r,3)),this.setAttribute("uv",new we(a,2));function h(c){let m=s.length/3,f=c.extractPoints(e),u=f.shape,p=f.holes;hs.isClockWise(u)===!1&&(u=u.reverse());for(let _=0,d=p.length;_<d;_++){let x=p[_];hs.isClockWise(x)===!0&&(p[_]=x.reverse())}let M=hs.triangulateShape(u,p);for(let _=0,d=p.length;_<d;_++){let x=p[_];u=u.concat(x)}for(let _=0,d=u.length;_<d;_++){let x=u[_];s.push(x.x,x.y,0),r.push(0,0,1),a.push(x.x,x.y)}for(let _=0,d=M.length;_<d;_++){let x=M[_],S=x[0]+m,y=x[1]+m,R=x[2]+m;n.push(S,y,R),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return am(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}return new i(n,t.curveSegments)}};function am(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Ci=class i extends Ye{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),h=0,c=[],m=new Y,f=new Y,u=[],p=[],M=[],_=[];for(let d=0;d<=n;d++){let x=[],S=d/n,y=a+S*o,R=t*Math.cos(y),w=Math.sqrt(t*t-R*R),g=0;d===0&&a===0?g=.5/e:d===n&&l===Math.PI&&(g=-.5/e);for(let v=0;v<=e;v++){let U=v/e,P=s+U*r;m.x=-w*Math.cos(P),m.y=R,m.z=w*Math.sin(P),p.push(m.x,m.y,m.z),f.copy(m).normalize(),M.push(f.x,f.y,f.z),_.push(U+g,1-S),x.push(h++)}c.push(x)}for(let d=0;d<n;d++)for(let x=0;x<e;x++){let S=c[d][x+1],y=c[d][x],R=c[d+1][x],w=c[d+1][x+1];(d!==0||a>0)&&u.push(S,y,w),(d!==n-1||l<Math.PI)&&u.push(y,R,w)}this.setIndex(u),this.setAttribute("position",new we(p,3)),this.setAttribute("normal",new we(M,3)),this.setAttribute("uv",new we(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var wr=class i extends Ye{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],h=[],c=[],m=[],f=new Y,u=new Y,p=new Y;for(let M=0;M<=n;M++){let _=a+M/n*o;for(let d=0;d<=s;d++){let x=d/s*r;u.x=(t+e*Math.cos(_))*Math.cos(x),u.y=(t+e*Math.cos(_))*Math.sin(x),u.z=e*Math.sin(_),h.push(u.x,u.y,u.z),f.x=t*Math.cos(x),f.y=t*Math.sin(x),p.subVectors(u,f).normalize(),c.push(p.x,p.y,p.z),m.push(d/s),m.push(M/n)}}for(let M=1;M<=n;M++)for(let _=1;_<=s;_++){let d=(s+1)*M+_-1,x=(s+1)*(M-1)+_-1,S=(s+1)*(M-1)+_,y=(s+1)*M+_;l.push(d,x,y),l.push(x,S,y)}this.setIndex(l),this.setAttribute("position",new we(h,3)),this.setAttribute("normal",new we(c,3)),this.setAttribute("uv",new we(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Ns=class i extends Ye{constructor(t=new pa(new Y(-1,-1,0),new Y(-1,1,0),new Y(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new Y,l=new Y,h=new jt,c=new Y,m=[],f=[],u=[],p=[];M(),this.setIndex(p),this.setAttribute("position",new we(m,3)),this.setAttribute("normal",new we(f,3)),this.setAttribute("uv",new we(u,2));function M(){for(let S=0;S<e;S++)_(S);_(r===!1?e:0),x(),d()}function _(S){c=t.getPointAt(S/e,c);let y=a.normals[S],R=a.binormals[S];for(let w=0;w<=s;w++){let g=w/s*Math.PI*2,v=Math.sin(g),U=-Math.cos(g);l.x=U*y.x+v*R.x,l.y=U*y.y+v*R.y,l.z=U*y.z+v*R.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=c.x+n*l.x,o.y=c.y+n*l.y,o.z=c.z+n*l.z,m.push(o.x,o.y,o.z)}}function d(){for(let S=1;S<=e;S++)for(let y=1;y<=s;y++){let R=(s+1)*(S-1)+(y-1),w=(s+1)*S+(y-1),g=(s+1)*S+y,v=(s+1)*(S-1)+y;p.push(R,w,v),p.push(w,g,v)}}function x(){for(let S=0;S<=e;S++)for(let y=0;y<=s;y++)h.x=S/e,h.y=y/s,u.push(h.x,h.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Fc[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Gs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Lu(s))s.isRenderTargetTexture?(Ee("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Lu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function wn(i){let t={};for(let e=0;e<i.length;e++){let n=Gs(i[e]);for(let s in n)t[s]=n[s]}return t}function Lu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function om(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function _h(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Oe.workingColorSpace}var Lf={clone:Gs,merge:wn},lm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,cm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ii=class extends Ti{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=lm,this.fragmentShader=cm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Gs(t.uniforms),this.uniformsGroups=om(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new pe().setHex(s.value);break;case"v2":this.uniforms[n].value=new jt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new Y().fromArray(s.value);break;case"v4":this.uniforms[n].value=new We().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ie().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ve().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Wo=class extends Ii{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ma=class extends Ti{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new pe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ba,this.normalScale=new jt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var ln=class extends Ti{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ba,this.normalScale=new jt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bi,this.combine=al,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Xo=class extends Ti{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ff,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},qo=class extends Ti{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function or(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function vo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ms=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Yo=class extends ms{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Lc,endingEnd:Lc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Dc:r=t,o=2*e-n;break;case Nc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Dc:a=t,l=2*n-e;break;case Nc:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let h=(n-e)*.5,c=this.valueSize;this._weightPrev=h/(e-o),this._weightNext=h/(l-n),this._offsetPrev=r*c,this._offsetNext=a*c}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,c=this._offsetPrev,m=this._offsetNext,f=this._weightPrev,u=this._weightNext,p=(n-e)/(s-e),M=p*p,_=M*p,d=-f*_+2*f*M-f*p,x=(1+f)*_+(-1.5-2*f)*M+(-.5+f)*p+1,S=(-1-u)*_+(1.5+u)*M+.5*p,y=u*_-u*M;for(let R=0;R!==o;++R)r[R]=d*a[c+R]+x*a[h+R]+S*a[l+R]+y*a[m+R];return r}},$o=class extends ms{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,c=(n-e)/(s-e),m=1-c;for(let f=0;f!==o;++f)r[f]=a[h+f]*m+a[l+f]*c;return r}},Zo=class extends ms{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Jo=class extends ms{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,c=this.inTangents,m=this.outTangents;if(!c||!m){let p=(n-e)/(s-e),M=1-p;for(let _=0;_!==o;++_)r[_]=a[h+_]*M+a[l+_]*p;return r}let f=o*2,u=t-1;for(let p=0;p!==o;++p){let M=a[h+p],_=a[l+p],d=u*f+p*2,x=m[d],S=m[d+1],y=t*f+p*2,R=c[y],w=c[y+1],g=um(n,e,x,R,s);r[p]=Df(g,M,S,w,_)}return r}};function Df(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function hm(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function um(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Df(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=hm(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Kn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=or(e,this.TimeBufferType),this.values=or(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:or(t.times,Array),values:or(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),vo(t.settings)&&(n.settings={inTangents:or(t.settings.inTangents,Array),outTangents:or(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Zo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new $o(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Yo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Jo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ta:e=this.InterpolantFactoryMethodDiscrete;break;case No:e=this.InterpolantFactoryMethodLinear;break;case wo:e=this.InterpolantFactoryMethodSmooth;break;case Pc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ee("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ta;case this.InterpolantFactoryMethodLinear:return No;case this.InterpolantFactoryMethodSmooth:return wo;case this.InterpolantFactoryMethodBezier:return Pc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;vo(this.settings)&&(Du(this.settings.inTangents,t),Du(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;vo(this.settings)&&(Nu(this.settings.inTangents,t),Nu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ae("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ae("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ae("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Ae("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&tp(s))for(let o=0,l=s.length;o!==l;++o){let h=s[o];if(isNaN(h)){Ae("KeyframeTrack: Value is not a valid number.",this,o,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===wo,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,h=t[o],c=t[o+1];if(h!==c&&(o!==1||h!==t[0]))if(s)l=!0;else{let m=o*n,f=m-n,u=m+n;for(let p=0;p!==n;++p){let M=e[m+p];if(M!==e[f+p]||M!==e[u+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let m=o*n,f=a*n;for(let u=0;u!==n;++u)e[f+u]=e[m+u]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,h=0;h!==n;++h)e[l+h]=e[o+h];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,vo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Du(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Nu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Kn.prototype.ValueTypeName="";Kn.prototype.TimeBufferType=Float32Array;Kn.prototype.ValueBufferType=Float32Array;Kn.prototype.DefaultInterpolation=No;var gs=class extends Kn{constructor(t,e,n){super(t,e,n)}};gs.prototype.ValueTypeName="bool";gs.prototype.ValueBufferType=Array;gs.prototype.DefaultInterpolation=ta;gs.prototype.InterpolantFactoryMethodLinear=void 0;gs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ko=class extends Kn{constructor(t,e,n,s){super(t,e,n,s)}};Ko.prototype.ValueTypeName="color";var jo=class extends Kn{constructor(t,e,n,s){super(t,e,n,s)}};jo.prototype.ValueTypeName="number";var Qo=class extends ms{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),h=t*o;for(let c=h+o;h!==c;h+=4)$n.slerpFlat(r,0,a,h-o,a,h,l);return r}},Sa=class extends Kn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Qo(this.times,this.values,this.getValueSize(),t)}};Sa.prototype.ValueTypeName="quaternion";Sa.prototype.InterpolantFactoryMethodSmooth=void 0;var _s=class extends Kn{constructor(t,e,n){super(t,e,n)}};_s.prototype.ValueTypeName="string";_s.prototype.ValueBufferType=Array;_s.prototype.DefaultInterpolation=ta;_s.prototype.InterpolantFactoryMethodLinear=void 0;_s.prototype.InterpolantFactoryMethodSmooth=void 0;var tl=class extends Kn{constructor(t,e,n,s){super(t,e,n,s)}};tl.prototype.ValueTypeName="vector";var el=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(c){o++,r===!1&&s.onStart!==void 0&&s.onStart(c,a,o),r=!0},this.itemEnd=function(c){a++,s.onProgress!==void 0&&s.onProgress(c,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return c=c.normalize("NFC"),l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,m){return h.push(c,m),this},this.removeHandler=function(c){let m=h.indexOf(c);return m!==-1&&h.splice(m,2),this},this.getHandler=function(c){for(let m=0,f=h.length;m<f;m+=2){let u=h[m],p=h[m+1];if(u.global&&(u.lastIndex=0),u.test(c))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Nf=new el,nl=class{constructor(t){this.manager=t!==void 0?t:Nf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};nl.DEFAULT_MATERIAL_NAME="__DEFAULT";var ba=class extends en{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new pe(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},wa=class extends ba{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.groundColor=new pe(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Ic=new Ve,Uu=new Y,Fu=new Y,il=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new jt(512,512),this.mapType=Nn,this.map=null,this.mapPass=null,this.matrix=new Ve,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ds,this._frameExtents=new jt(1,1),this._viewportCount=1,this._viewports=[new We(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Uu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Uu),Fu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Fu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Ic.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Ic,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,h=s?s.y/r.y:0;t.coordinateSystem===fr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+h,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+h,0,0,.5,.5,0,0,0,1),e.multiply(Ic)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Mo=new Y,So=new $n,yi=new Y,Ta=class extends en{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ve,this.projectionMatrix=new Ve,this.projectionMatrixInverse=new Ve,this.coordinateSystem=ei,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Mo,So,yi),yi.x===1&&yi.y===1&&yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Mo,So,yi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Mo,So,yi),yi.x===1&&yi.y===1&&yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Mo,So,yi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},cs=new Y,Ou=new jt,Bu=new jt,En=class extends Ta{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=pr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Jr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return pr*2*Math.atan(Math.tan(Jr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){cs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(cs.x,cs.y).multiplyScalar(-t/cs.z),cs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(cs.x,cs.y).multiplyScalar(-t/cs.z)}getViewSize(t,e){return this.getViewBounds(t,Ou,Bu),e.subVectors(Bu,Ou)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Jr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,h=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/h,s*=a.width/l,n*=a.height/h}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Aa=class extends Ta{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,o-=c*this.view.offsetY,l=o-c*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},zc=class extends il{constructor(){super(new Aa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ea=class extends ba{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.target=new en,this.shadow=new zc}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var lr=-90,cr=1,Tr=class extends en{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new En(lr,cr,t,e);s.layers=this.layers,this.add(s);let r=new En(lr,cr,t,e);r.layers=this.layers,this.add(r);let a=new En(lr,cr,t,e);a.layers=this.layers,this.add(a);let o=new En(lr,cr,t,e);o.layers=this.layers,this.add(o);let l=new En(lr,cr,t,e);l.layers=this.layers,this.add(l);let h=new En(lr,cr,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let h of e)this.remove(h);if(t===ei)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===fr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,h,c]=this.children,m=t.getRenderTarget(),f=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let M=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let _=!1;t.isWebGLRenderer===!0?_=t.state.buffers.depth.getReversed():_=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),n.texture.mipmapsAutoUpdate=M,t.setRenderTarget(n,5,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(m,f,u),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},sl=class extends En{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var xh="\\[\\]\\.:\\/",fm=new RegExp("["+xh+"]","g"),yh="[^"+xh+"]",dm="[^"+xh.replace("\\.","")+"]",pm=/((?:WC+[\/:])*)/.source.replace("WC",yh),mm=/(WCOD+)?/.source.replace("WCOD",dm),gm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",yh),_m=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",yh),xm=new RegExp("^"+pm+mm+gm+_m+"$"),ym=["material","materials","bones","map"],bo=["__proto__","constructor","prototype"],Gc=class{constructor(t,e,n){let s=n||Je.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Je=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(fm,"")}static parseTrackName(t){let e=xm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);ym.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ee("PropertyBinding: No target node found for track: "+this.path+".");return}if(bo.includes(n)||bo.includes(e.objectIndex)||bo.includes(s)||bo.includes(r)){Ae("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let h=e.objectIndex;switch(n){case"materials":if(!t.material){Ae("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ae("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ae("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===h){h=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ae("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ae("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Ae("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(h!==void 0){if(t[h]===void 0){Ae("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let a=t[s];if(a===void 0){let h=e.nodeName;Ae("PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ae("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ae("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Ae("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Je.Composite=Gc;Je.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Je.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Je.prototype.GetterByBindingType=[Je.prototype._getValue_direct,Je.prototype._getValue_array,Je.prototype._getValue_arrayElement,Je.prototype._getValue_toArray];Je.prototype.SetterByBindingTypeAndVersioning=[[Je.prototype._setValue_direct,Je.prototype._setValue_direct_setNeedsUpdate,Je.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Je.prototype._setValue_array,Je.prototype._setValue_array_setNeedsUpdate,Je.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Je.prototype._setValue_arrayElement,Je.prototype._setValue_arrayElement_setNeedsUpdate,Je.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Je.prototype._setValue_fromArray,Je.prototype._setValue_fromArray_setNeedsUpdate,Je.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Zx=new Float32Array(1);var ku=new Ve,Ar=class{constructor(t,e,n=0,s=1/0){this.ray=new fs(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new gr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Ae("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return ku.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ku),this}intersectObject(t,e=!0,n=[]){return Vc(t,this,n,e),n.sort(zu),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Vc(t[s],this,n,e);return n.sort(zu),n}};function zu(i,t){return i.distance-t.distance}function Vc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Vc(r[a],t,e,!0)}}var Er=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Pe(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Pe(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Th=class Th{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Th.prototype.isMatrix2=!0;var Hc=Th;var Ra=class extends hi{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function vh(i,t,e,n){let s=vm(n);switch(e){case oh:return i*t;case ul:return i*t/s.components*s.byteLength;case fl:return i*t/s.components*s.byteLength;case Ss:return i*t*2/s.components*s.byteLength;case dl:return i*t*2/s.components*s.byteLength;case lh:return i*t*3/s.components*s.byteLength;case pi:return i*t*4/s.components*s.byteLength;case pl:return i*t*4/s.components*s.byteLength;case La:case Da:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Na:case Ua:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case gl:case xl:return Math.max(i,16)*Math.max(t,8)/4;case ml:case _l:return Math.max(i,8)*Math.max(t,8)/2;case yl:case vl:case Sl:case bl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ml:case Fa:case wl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Tl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Al:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case El:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Rl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Cl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Il:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Pl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ll:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Dl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Nl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ul:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Fl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ol:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Bl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case kl:case zl:case Gl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Vl:case Hl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Oa:case Wl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function vm(i){switch(i){case Nn:case ih:return{byteLength:1,components:1};case Ir:case sh:case di:return{byteLength:2,components:1};case cl:case hl:return{byteLength:2,components:4};case fi:case ll:case In:return{byteLength:4,components:1};case rh:case ah:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ee("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function nd(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Em(i){let t=new WeakMap;function e(l,h){let c=l.array,m=l.usage,f=c.byteLength,u=i.createBuffer();i.bindBuffer(h,u),i.bufferData(h,c,m),l.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,h,c){let m=h.array,f=h.updateRanges;if(i.bindBuffer(c,l),f.length===0)i.bufferSubData(c,0,m);else{f.sort(s);let u=0;for(let p=1;p<f.length;p++){let M=f[u],_=f[p];_.start<=M.start+M.count+1?M.count=Math.max(M.count,_.start+_.count-M.start):(++u,f[u]=_)}f.length=u+1;for(let p=0,M=f.length;p<M;p++){let _=f[p];i.bufferSubData(c,_.start*m.BYTES_PER_ELEMENT,m,_.start,_.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(l,h){return l.start-h.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=t.get(l);h&&(i.deleteBuffer(h.buffer),t.delete(l))}function o(l,h){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let m=t.get(l);(!m||m.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let c=t.get(l);if(c===void 0)t.set(l,e(l,h));else if(c.version<l.version){if(c.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,l,h),c.version=l.version}}return{get:r,remove:a,update:o}}var Rm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Cm=`#ifdef USE_ALPHAHASH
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
#endif`,Im=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Pm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Lm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Dm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Nm=`#ifdef USE_AOMAP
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
#endif`,Um=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Fm=`#ifdef USE_BATCHING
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
#endif`,Om=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Bm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,km=`vec3 objectNormal = vec3( normal );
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
} // validated`,Gm=`#ifdef USE_IRIDESCENCE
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
#endif`,Vm=`#ifdef USE_BUMPMAP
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
#endif`,Hm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Wm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Xm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,qm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ym=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,$m=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Zm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Jm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Km=`#define PI 3.141592653589793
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
} // validated`,jm=`vec3 transformedNormal = objectNormal;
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
#endif`,Qm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,t0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,e0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,n0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,i0="gl_FragColor = linearToOutputTexel( gl_FragColor );",s0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,r0=`#ifdef USE_ENVMAP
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
#endif`,a0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,o0=`#ifdef USE_ENVMAP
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
#endif`,l0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,c0=`#ifdef USE_ENVMAP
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
#endif`,h0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,u0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,f0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,d0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,p0=`#ifdef USE_GRADIENTMAP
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
}`,m0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,g0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,_0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,x0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,y0=`#ifdef USE_ANISOTROPY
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
#endif`,v0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,M0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,S0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,b0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,w0=`PhysicalMaterial material;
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
#endif`,T0=`uniform sampler2D dfgLUT;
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
}`,A0=`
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
#endif`,R0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,C0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,I0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,P0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,L0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,D0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,N0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,U0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,F0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,O0=`#if defined( USE_POINTS_UV )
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
#endif`,B0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,k0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,z0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,G0=`#if defined( USE_MORPHCOLORS )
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
#endif`,V0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,H0=`#ifdef USE_MORPHTARGETS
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
#endif`,W0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,X0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,q0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Y0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Z0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,J0=`#ifdef USE_NORMALMAP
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
#endif`,K0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,j0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Q0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,tg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,eg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ng=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ig=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,sg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,rg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ag=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,og=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,lg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,cg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ug=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,fg=`float getShadowMask() {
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
}`,dg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,pg=`#ifdef USE_SKINNING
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
#endif`,mg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,gg=`#ifdef USE_SKINNING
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
#endif`,_g=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,xg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,yg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,vg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Mg=`#ifdef USE_TRANSMISSION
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
#endif`,Sg=`#ifdef USE_TRANSMISSION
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
#endif`,bg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ag=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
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
}`,Rg=`uniform sampler2D t2D;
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
}`,Cg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ig=`uniform float backgroundBlurriness;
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
}`,Pg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Lg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dg=`#include <common>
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
}`,Ng=`#if DEPTH_PACKING == 3200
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
}`,Ug=`#define DISTANCE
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
}`,Fg=`#define DISTANCE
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
}`,Og=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Bg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kg=`uniform float scale;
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
}`,Gg=`#include <common>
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
}`,Vg=`uniform vec3 diffuse;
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
}`,Hg=`#define LAMBERT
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
}`,Wg=`#define LAMBERT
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
}`,Xg=`#define MATCAP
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
}`,qg=`#define MATCAP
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
}`,Yg=`#define NORMAL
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
}`,$g=`#define NORMAL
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
}`,Zg=`#define PHONG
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
}`,Jg=`#define PHONG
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
}`,Kg=`#define STANDARD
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
}`,jg=`#define STANDARD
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
}`,Qg=`#define TOON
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
}`,t1=`#define TOON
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
}`,e1=`uniform float size;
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
}`,n1=`uniform vec3 diffuse;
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
}`,i1=`#include <common>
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
}`,s1=`uniform vec3 color;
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
}`,r1=`uniform float rotation;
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
}`,a1=`uniform vec3 diffuse;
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
}`,Ne={alphahash_fragment:Rm,alphahash_pars_fragment:Cm,alphamap_fragment:Im,alphamap_pars_fragment:Pm,alphatest_fragment:Lm,alphatest_pars_fragment:Dm,aomap_fragment:Nm,aomap_pars_fragment:Um,batching_pars_vertex:Fm,batching_vertex:Om,begin_vertex:Bm,beginnormal_vertex:km,bsdfs:zm,iridescence_fragment:Gm,bumpmap_pars_fragment:Vm,clipping_planes_fragment:Hm,clipping_planes_pars_fragment:Wm,clipping_planes_pars_vertex:Xm,clipping_planes_vertex:qm,color_fragment:Ym,color_pars_fragment:$m,color_pars_vertex:Zm,color_vertex:Jm,common:Km,defaultnormal_vertex:jm,displacementmap_pars_vertex:Qm,displacementmap_vertex:t0,emissivemap_fragment:e0,emissivemap_pars_fragment:n0,colorspace_fragment:i0,colorspace_pars_fragment:s0,envmap_fragment:r0,envmap_common_pars_fragment:a0,envmap_pars_fragment:o0,envmap_pars_vertex:l0,envmap_physical_pars_fragment:y0,envmap_vertex:c0,fog_vertex:h0,fog_pars_vertex:u0,fog_fragment:f0,fog_pars_fragment:d0,gradientmap_pars_fragment:p0,lightmap_pars_fragment:m0,lights_lambert_fragment:g0,lights_lambert_pars_fragment:_0,lights_pars_begin:x0,lights_toon_fragment:v0,lights_toon_pars_fragment:M0,lights_phong_fragment:S0,lights_phong_pars_fragment:b0,lights_physical_fragment:w0,lights_physical_pars_fragment:T0,lights_fragment_begin:A0,lights_fragment_maps:E0,lights_fragment_end:R0,lightprobes_pars_fragment:C0,logdepthbuf_fragment:I0,logdepthbuf_pars_fragment:P0,logdepthbuf_pars_vertex:L0,logdepthbuf_vertex:D0,map_fragment:N0,map_pars_fragment:U0,map_particle_fragment:F0,map_particle_pars_fragment:O0,metalnessmap_fragment:B0,metalnessmap_pars_fragment:k0,morphinstance_vertex:z0,morphcolor_vertex:G0,morphnormal_vertex:V0,morphtarget_pars_vertex:H0,morphtarget_vertex:W0,normal_fragment_begin:X0,normal_fragment_maps:q0,normal_pars_fragment:Y0,normal_pars_vertex:$0,normal_vertex:Z0,normalmap_pars_fragment:J0,clearcoat_normal_fragment_begin:K0,clearcoat_normal_fragment_maps:j0,clearcoat_pars_fragment:Q0,iridescence_pars_fragment:tg,opaque_fragment:eg,packing:ng,premultiplied_alpha_fragment:ig,project_vertex:sg,dithering_fragment:rg,dithering_pars_fragment:ag,roughnessmap_fragment:og,roughnessmap_pars_fragment:lg,shadowmap_pars_fragment:cg,shadowmap_pars_vertex:hg,shadowmap_vertex:ug,shadowmask_pars_fragment:fg,skinbase_vertex:dg,skinning_pars_vertex:pg,skinning_vertex:mg,skinnormal_vertex:gg,specularmap_fragment:_g,specularmap_pars_fragment:xg,tonemapping_fragment:yg,tonemapping_pars_fragment:vg,transmission_fragment:Mg,transmission_pars_fragment:Sg,uv_pars_fragment:bg,uv_pars_vertex:wg,uv_vertex:Tg,worldpos_vertex:Ag,background_vert:Eg,background_frag:Rg,backgroundCube_vert:Cg,backgroundCube_frag:Ig,cube_vert:Pg,cube_frag:Lg,depth_vert:Dg,depth_frag:Ng,distance_vert:Ug,distance_frag:Fg,equirect_vert:Og,equirect_frag:Bg,linedashed_vert:kg,linedashed_frag:zg,meshbasic_vert:Gg,meshbasic_frag:Vg,meshlambert_vert:Hg,meshlambert_frag:Wg,meshmatcap_vert:Xg,meshmatcap_frag:qg,meshnormal_vert:Yg,meshnormal_frag:$g,meshphong_vert:Zg,meshphong_frag:Jg,meshphysical_vert:Kg,meshphysical_frag:jg,meshtoon_vert:Qg,meshtoon_frag:t1,points_vert:e1,points_frag:n1,shadow_vert:i1,shadow_frag:s1,sprite_vert:r1,sprite_frag:a1},Va=class extends Zn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new la(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new _n(5,5,5),r=new Ii({name:"CubemapFromEquirect",uniforms:Gs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:hn,blending:Fs});r.uniforms.tEquirect.value=e;let a=new oe(s,r),o=e.minFilter;return e.minFilter===Bs&&(e.minFilter=Rn),new Tr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},$l=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Tr(1,10,null),this._boxMesh=new oe(new _n(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===$i||t.mapping===Ms?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ff(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Uf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ff(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Uf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Zl(i,t,e){return new Va(i,{minFilter:Bs,generateMipmaps:t,type:di,colorSpace:ea,depthBuffer:e})}function Dr(i,t,e){return new Ii({name:i,uniforms:t,vertexShader:Ne.cube_vert,fragmentShader:e,side:hn,blending:Fs,depthTest:!1,depthWrite:!1})}function Uf(i){return Dr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ff(i){return Dr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var o1=256,Of=256,l1=512,Rh=class{constructor(t){this._cubeMapGenerator=new $l(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(ka(6/r),16),o1),o=Math.min(2*a,Of),l=2/o,h=2/a,c=Math.max(Math.sqrt(Math.max(r*r-h*h/3-l*l/6,0)),.25*h);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Zl(a,!1,!1),n.texture.minFilter=Rn);let m=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=c1());let f=this._blurMaterial.uniforms;return f.envMap.value=m.texture,f.falloff.value=-.5/(c*c),f.level.value=Math.log2(m.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*c/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===$i||t.mapping===Ms?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(ka(s),Of),l1);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Zl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function c1(){return Dr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var ae={common:{diffuse:{value:new pe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ie},alphaMap:{value:null},alphaMapTransform:{value:new Ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ie}},envmap:{envMap:{value:null},envMapRotation:{value:new Ie},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ie},normalScale:{value:new jt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new pe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new pe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ie},alphaTest:{value:0},uvTransform:{value:new Ie}},sprite:{diffuse:{value:new pe(16777215)},opacity:{value:1},center:{value:new jt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ie},alphaMap:{value:null},alphaMapTransform:{value:new Ie},alphaTest:{value:0}}},Ni={basic:{uniforms:wn([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.fog]),vertexShader:Ne.meshbasic_vert,fragmentShader:Ne.meshbasic_frag},lambert:{uniforms:wn([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,ae.lights,{emissive:{value:new pe(0)},envMapIntensity:{value:1}}]),vertexShader:Ne.meshlambert_vert,fragmentShader:Ne.meshlambert_frag},phong:{uniforms:wn([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,ae.lights,{emissive:{value:new pe(0)},specular:{value:new pe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ne.meshphong_vert,fragmentShader:Ne.meshphong_frag},standard:{uniforms:wn([ae.common,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.roughnessmap,ae.metalnessmap,ae.fog,ae.lights,{emissive:{value:new pe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ne.meshphysical_vert,fragmentShader:Ne.meshphysical_frag},toon:{uniforms:wn([ae.common,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.gradientmap,ae.fog,ae.lights,{emissive:{value:new pe(0)}}]),vertexShader:Ne.meshtoon_vert,fragmentShader:Ne.meshtoon_frag},matcap:{uniforms:wn([ae.common,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,{matcap:{value:null}}]),vertexShader:Ne.meshmatcap_vert,fragmentShader:Ne.meshmatcap_frag},points:{uniforms:wn([ae.points,ae.fog]),vertexShader:Ne.points_vert,fragmentShader:Ne.points_frag},dashed:{uniforms:wn([ae.common,ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ne.linedashed_vert,fragmentShader:Ne.linedashed_frag},depth:{uniforms:wn([ae.common,ae.displacementmap]),vertexShader:Ne.depth_vert,fragmentShader:Ne.depth_frag},normal:{uniforms:wn([ae.common,ae.bumpmap,ae.normalmap,ae.displacementmap,{opacity:{value:1}}]),vertexShader:Ne.meshnormal_vert,fragmentShader:Ne.meshnormal_frag},sprite:{uniforms:wn([ae.sprite,ae.fog]),vertexShader:Ne.sprite_vert,fragmentShader:Ne.sprite_frag},background:{uniforms:{uvTransform:{value:new Ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ne.background_vert,fragmentShader:Ne.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ie}},vertexShader:Ne.backgroundCube_vert,fragmentShader:Ne.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ne.cube_vert,fragmentShader:Ne.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ne.equirect_vert,fragmentShader:Ne.equirect_frag},distance:{uniforms:wn([ae.common,ae.displacementmap,{referencePosition:{value:new Y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ne.distance_vert,fragmentShader:Ne.distance_frag},shadow:{uniforms:wn([ae.lights,ae.fog,{color:{value:new pe(0)},opacity:{value:1}}]),vertexShader:Ne.shadow_vert,fragmentShader:Ne.shadow_frag}};Ni.physical={uniforms:wn([Ni.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ie},clearcoatNormalScale:{value:new jt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ie},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ie},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ie},sheen:{value:0},sheenColor:{value:new pe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ie},transmissionSamplerSize:{value:new jt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ie},attenuationDistance:{value:0},attenuationColor:{value:new pe(0)},specularColor:{value:new pe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ie},anisotropyVector:{value:new jt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ie}}]),vertexShader:Ne.meshphysical_vert,fragmentShader:Ne.meshphysical_frag};var ql={r:0,b:0,g:0},h1=new Ve,id=new Ie;id.set(-1,0,0,0,1,0,0,0,1);function u1(i,t,e,n,s,r){let a=new pe(0),o=s===!0?0:1,l,h,c=null,m=0,f=null,u=new WeakMap,p=null;function M(R){let w=R.isScene===!0?R.background:null;if(w&&w.isTexture){let g=w.mapping;(g===$i||g===Ms||g===Ia||g===Pa)&&R.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=_(R):w=t.get(w)}return w}function _(R){let w=R.background,g=u.get(R);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},u.set(R,g));let v=R.backgroundBlurriness;if(g.texture!==w||g.version!==w.pmremVersion||g.blurriness!==v){let U=w.image;if(!(U&&(w.isCubeTexture===!0?U.length===6&&U.includes(void 0)===!1:U.height>0)))return null;p===null&&(p=new Rh(i)),g.renderTarget=p.fromTexture(w,v,g.renderTarget),g.texture!==w&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),w.addEventListener("dispose",g.onTextureDispose),g.texture=w),g.version=w.pmremVersion,g.blurriness=v}return g.renderTarget.texture}function d(R){let w=!1,g=M(R);g===null?S(a,o):g&&g.isColor&&(S(g,1),w=!0);let v=i.xr.getEnvironmentBlendMode();v==="additive"?e.buffers.color.setClear(0,0,0,1,r):v==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(R,w){let g=M(w);g&&g.isCubeTexture?(h===void 0&&(h=new oe(new _n(1,1,1),new Ii({name:"BackgroundCubeMaterial",uniforms:Gs(Ni.backgroundCube.uniforms),vertexShader:Ni.backgroundCube.vertexShader,fragmentShader:Ni.backgroundCube.fragmentShader,side:hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(v,U,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),h.material.uniforms.envMap.value=g,h.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(h1.makeRotationFromEuler(w.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(id),h.material.toneMapped=Oe.getTransfer(g.colorSpace)!==Ge,(c!==g||m!==g.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,c=g,m=g.version,f=i.toneMapping),h.layers.enableAll(),R.unshift(h,h.geometry,h.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new oe(new bn(2,2),new Ii({name:"BackgroundMaterial",uniforms:Gs(Ni.background.uniforms),vertexShader:Ni.background.vertexShader,fragmentShader:Ni.background.fragmentShader,side:vs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=Oe.getTransfer(g.colorSpace)!==Ge,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(c!==g||m!==g.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,c=g,m=g.version,f=i.toneMapping),l.layers.enableAll(),R.unshift(l,l.geometry,l.material,0,0,null))}function S(R,w){R.getRGB(ql,_h(i)),e.buffers.color.setClear(ql.r,ql.g,ql.b,w,r)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),u=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(R,w=1){a.set(R),o=w,S(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(R){o=R,S(a,o)},render:d,addToRenderList:x,dispose:y}}function f1(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o($,K,A,F,V){let D=!1,C=m($,F,A,K);r!==C&&(r=C,h(r.object)),D=u($,F,A,V),D&&p($,F,A,V),V!==null&&t.update(V,i.ELEMENT_ARRAY_BUFFER),(D||a)&&(a=!1,y($,K,A,F),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return i.createVertexArray()}function h($){return i.bindVertexArray($)}function c($){return i.deleteVertexArray($)}function m($,K,A,F){let V=F.wireframe===!0,D=n[K.id];D===void 0&&(D={},n[K.id]=D);let C=$.isInstancedMesh===!0?$.id:0,k=D[C];k===void 0&&(k={},D[C]=k);let L=k[A.id];L===void 0&&(L={},k[A.id]=L);let N=L[V];return N===void 0&&(N=f(l()),L[V]=N),N}function f($){let K=[],A=[],F=[];for(let V=0;V<e;V++)K[V]=0,A[V]=0,F[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:K,enabledAttributes:A,attributeDivisors:F,object:$,attributes:{},index:null}}function u($,K,A,F){let V=r.attributes,D=K.attributes,C=0,k=A.getAttributes();for(let L in k)if(k[L].location>=0){let W=V[L],Z=D[L];if(Z===void 0&&(L==="instanceMatrix"&&$.instanceMatrix&&(Z=$.instanceMatrix),L==="instanceColor"&&$.instanceColor&&(Z=$.instanceColor)),W===void 0||W.attribute!==Z||Z&&W.data!==Z.data)return!0;C++}return r.attributesNum!==C||r.index!==F}function p($,K,A,F){let V={},D=K.attributes,C=0,k=A.getAttributes();for(let L in k)if(k[L].location>=0){let W=D[L];W===void 0&&(L==="instanceMatrix"&&$.instanceMatrix&&(W=$.instanceMatrix),L==="instanceColor"&&$.instanceColor&&(W=$.instanceColor));let Z={};Z.attribute=W,W&&W.data&&(Z.data=W.data),V[L]=Z,C++}r.attributes=V,r.attributesNum=C,r.index=F}function M(){let $=r.newAttributes;for(let K=0,A=$.length;K<A;K++)$[K]=0}function _($){d($,0)}function d($,K){let A=r.newAttributes,F=r.enabledAttributes,V=r.attributeDivisors;A[$]=1,F[$]===0&&(i.enableVertexAttribArray($),F[$]=1),V[$]!==K&&(i.vertexAttribDivisor($,K),V[$]=K)}function x(){let $=r.newAttributes,K=r.enabledAttributes;for(let A=0,F=K.length;A<F;A++)K[A]!==$[A]&&(i.disableVertexAttribArray(A),K[A]=0)}function S($,K,A,F,V,D,C){C===!0?i.vertexAttribIPointer($,K,A,V,D):i.vertexAttribPointer($,K,A,F,V,D)}function y($,K,A,F){M();let V=F.attributes,D=A.getAttributes(),C=K.defaultAttributeValues;for(let k in D){let L=D[k];if(L.location>=0){let N=V[k];if(N===void 0&&(k==="instanceMatrix"&&$.instanceMatrix&&(N=$.instanceMatrix),k==="instanceColor"&&$.instanceColor&&(N=$.instanceColor)),N!==void 0){let W=N.normalized,Z=N.itemSize,lt=t.get(N);if(lt===void 0)continue;let O=lt.buffer,j=lt.type,tt=lt.bytesPerElement,ut=j===i.INT||j===i.UNSIGNED_INT||N.gpuType===ll;if(N.isInterleavedBufferAttribute){let ft=N.data,bt=ft.isInterleavedBuffer===!0?ft.stride:ft.itemSize,qt=N.offset;if(ft.isInstancedInterleavedBuffer||ft.isInstancedBufferAttribute){for(let J=0;J<L.locationSize;J++)d(L.location+J,ft.meshPerAttribute);$.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ft.meshPerAttribute*ft.count)}else for(let J=0;J<L.locationSize;J++)_(L.location+J);i.bindBuffer(i.ARRAY_BUFFER,O);for(let J=0;J<L.locationSize;J++)S(L.location+J,Z/L.locationSize,j,W,bt*tt,(qt+Z/L.locationSize*J)*tt,ut)}else{if(N.isInstancedBufferAttribute){for(let ft=0;ft<L.locationSize;ft++)d(L.location+ft,N.meshPerAttribute);$.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=N.meshPerAttribute*N.count)}else for(let ft=0;ft<L.locationSize;ft++)_(L.location+ft);i.bindBuffer(i.ARRAY_BUFFER,O);for(let ft=0;ft<L.locationSize;ft++)S(L.location+ft,Z/L.locationSize,j,W,Z*tt,Z/L.locationSize*ft*tt,ut)}}else if(C!==void 0){let W=C[k];if(W!==void 0)switch(W.length){case 2:i.vertexAttrib2fv(L.location,W);break;case 3:i.vertexAttrib3fv(L.location,W);break;case 4:i.vertexAttrib4fv(L.location,W);break;default:i.vertexAttrib1fv(L.location,W)}}}}x()}function R(){U();for(let $ in n){let K=n[$];for(let A in K){let F=K[A];for(let V in F){let D=F[V];for(let C in D)c(D[C].object),delete D[C];delete F[V]}}delete n[$]}}function w($){if(n[$.id]===void 0)return;let K=n[$.id];for(let A in K){let F=K[A];for(let V in F){let D=F[V];for(let C in D)c(D[C].object),delete D[C];delete F[V]}}delete n[$.id]}function g($){for(let K in n){let A=n[K];for(let F in A){let V=A[F];if(V[$.id]===void 0)continue;let D=V[$.id];for(let C in D)c(D[C].object),delete D[C];delete V[$.id]}}}function v($){for(let K in n){let A=n[K],F=$.isInstancedMesh===!0?$.id:0,V=A[F];if(V!==void 0){for(let D in V){let C=V[D];for(let k in C)c(C[k].object),delete C[k];delete V[D]}delete A[F],Object.keys(A).length===0&&delete n[K]}}}function U(){P(),a=!0,r!==s&&(r=s,h(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:U,resetDefaultState:P,dispose:R,releaseStatesOfGeometry:w,releaseStatesOfObject:v,releaseStatesOfProgram:g,initAttributes:M,enableAttribute:_,disableUnusedAttributes:x}}function d1(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function a(l,h,c){c!==0&&(i.drawArraysInstanced(n,l,h,c),e.update(h,n,c))}function o(l,h,c){if(c===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,c);let f=0;for(let u=0;u<c;u++)f+=h[u];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function p1(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==pi&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){let v=g===di&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==Nn&&g!==In&&!v&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",c=l(h);c!==h&&(Ee("WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);let m=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&m===!1;e.reversedDepthBuffer===!0&&m===!1&&Ee("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&m===!0&&Ee("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),_=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:f,reversedDepthBuffer:m,maxTextures:u,maxVertexTextures:p,maxTextureSize:M,maxCubemapSize:_,maxAttributes:d,maxVertexUniforms:x,maxVaryings:S,maxFragmentUniforms:y,maxSamples:R,samples:w}}function m1(i){let t=this,e=null,n=0,s=!1,r=!1,a=new qn,o=new Ie,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(m,f){let u=m.length!==0||f||n!==0||s;return s=f,n=m.length,u},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(m,f){e=c(m,f,0)},this.setState=function(m,f,u){let p=m.clippingPlanes,M=m.clipIntersection,_=m.clipShadows,d=i.get(m);if(!s||p===null||p.length===0||r&&!_)r?c(null):h();else{let x=r?0:n,S=x*4,y=d.clippingState||null;l.value=y,y=c(p,f,S,u);for(let R=0;R!==S;++R)y[R]=e[R];d.clippingState=y,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=x}};function h(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function c(m,f,u,p){let M=m!==null?m.length:0,_=null;if(M!==0){if(_=l.value,p!==!0||_===null){let d=u+M*4,x=f.matrixWorldInverse;o.getNormalMatrix(x),(_===null||_.length<d)&&(_=new Float32Array(d));for(let S=0,y=u;S!==M;++S,y+=4)a.copy(m[S]).applyMatrix4(x,o),a.normal.toArray(_,y),_[y+3]=a.constant}l.value=_,l.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,_}}var Bf=256,g1=3,_1=20,sd=256,rd=16,x1=3,y1=new Y,v1=new pe,Lr=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new $l(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=y1}=r,l=this._renderer;this._setSize(a);let h=this._allocateTarget(),c=this._getSourceTarget(!0);e>0&&(c.texture.mipmapsAutoUpdate=!1);let m=l.autoClear,f=l.autoClearColor,u=l.autoClearDepth,p=l.autoClearStencil,M=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,M===null&&(t.background=l.getClearColor(v1));let _=new Tr(n,s,c);return _.position.copy(o),_.update(l,t),l.autoClear=m,l.autoClearColor=f,l.autoClearDepth=u,l.autoClearStencil=p,t.background=M,e>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(h,e)),this._applyPMREM(h),h}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Bf,ka(t))}_fromTexture(t,e){t.mapping===$i||t.mapping===Ms?this._setSize(t.image.length===0?Bf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Zl(t,!1,!1),n=Math.log2(t)-g1;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Zl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=M1(),this._integrationMaterial=S1());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/rd);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-x1)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(sd*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=b1());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function M1(){return Dr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${sd}u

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
	`)}function S1(){return Dr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:rd}},`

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
	`)}function b1(){return Dr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${_1}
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
	`)}function w1(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,u=!1){return f==null?null:u?a(f):r(f)}function r(f){if(f&&f.isTexture){let u=f.mapping;if(u===Ia||u===Pa)if(t.has(f)){let p=t.get(f).texture;return o(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let M=new Va(p.height);return M.fromEquirectangularTexture(i,f),t.set(f,M),f.addEventListener("dispose",h),o(M.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let u=f.mapping,p=u===Ia||u===Pa,M=u===$i||u===Ms;if(p||M){let _=e.get(f),d=_!==void 0?_.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==d)return n===null&&(n=new Lr(i)),_=p?n.fromEquirectangular(f,_):n.fromCubemap(f,_),_.texture.pmremVersion=f.pmremVersion,e.set(f,_),_.texture;if(_!==void 0)return _.texture;{let x=f.image;return p&&x&&x.height>0||M&&x&&l(x)?(n===null&&(n=new Lr(i)),_=p?n.fromEquirectangular(f):n.fromCubemap(f),_.texture.pmremVersion=f.pmremVersion,e.set(f,_),f.addEventListener("dispose",c),_.texture):null}}}return f}function o(f,u){return u===Ia?f.mapping=$i:u===Pa&&(f.mapping=Ms),f}function l(f){let u=0,p=6;for(let M=0;M<p;M++)f[M]!==void 0&&u++;return u===p}function h(f){let u=f.target;u.removeEventListener("dispose",h);let p=t.get(u);p!==void 0&&(t.delete(u),p.dispose())}function c(f){let u=f.target;u.removeEventListener("dispose",c);let p=e.get(u);p!==void 0&&(e.delete(u),p.dispose())}function m(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:m}}function T1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Mi("WebGLRenderer: "+n+" extension not supported."),s}}}function A1(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let _ in p.attributes)t.remove(p.attributes[_]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let M=r.get(p);M&&(t.remove(M),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function h(p,M){return s[M.id]!==void 0||(M.addEventListener("dispose",o),s[M.id]=new WeakRef(M),a.register(M,M.id,M),e.memory.geometries++),M}function c(p){let M=p.attributes;for(let _ in M)t.update(M[_],i.ARRAY_BUFFER)}function m(p){let M=p.index,_=p.attributes.position,d=0;if(_===void 0)return;let x=M!==null?M.count:_.count-1,S=_.count>=65535?yr:xr,y=new S(Math.ceil(x/3)*6,1),R=y.array;if(M!==null){let g=M.array;d=M.version;for(let v=0,U=0;v<x;v+=3){let P=g[v+0],$=g[v+1],K=g[v+2];R[U++]=P,R[U++]=$,R[U++]=$,R[U++]=K,R[U++]=K,R[U++]=P}}else{d=_.version;for(let g=0,v=0;g<x;g+=3){let U=g+0,P=g+1,$=g+2;R[v++]=U,R[v++]=P,R[v++]=P,R[v++]=$,R[v++]=$,R[v++]=U}}y.version=d;let w=r.get(p);w&&t.remove(w),r.set(p,y)}function f(p){let M=r.get(p);if(M){let _=p.index;_!==null&&M.version<_.version&&m(p)}else m(p);return r.get(p)}function u(){for(let p in s){let M=s[p].deref();M!==void 0&&l(M)}}return{get:h,update:c,getWireframeAttribute:f,dispose:u}}function E1(i,t,e){let n;function s(m){n=m}let r,a;function o(m){r=m.type,a=m.bytesPerElement}function l(m,f){i.drawElements(n,f,r,m*a),e.update(f,n,1)}function h(m,f,u){u!==0&&(i.drawElementsInstanced(n,f,r,m*a,u),e.update(f,n,u))}function c(m,f,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,m,0,u);let M=0;for(let _=0;_<u;_++)M+=f[_];e.update(M,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=c}function R1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Ae("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function C1(i,t,e){let n=new WeakMap,s=new We;function r(a,o,l){let h=a.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,m=c!==void 0?c.length:0,f=n.get(o);if(f===void 0||f.count!==m){let U=function(){g.dispose(),n.delete(o),o.removeEventListener("dispose",U)};f!==void 0&&f.texture.dispose();let u=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,M=o.morphAttributes.color!==void 0,_=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],S=0;u===!0&&(S=1),p===!0&&(S=2),M===!0&&(S=3);let y=o.attributes.position.count*S,R=1;y>t.maxTextureSize&&(R=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let w=new Float32Array(y*R*4*m),g=new sa(w,y,R,m);g.type=In,g.needsUpdate=!0;let v=S*4;for(let P=0;P<m;P++){let $=_[P],K=d[P],A=x[P],F=y*R*4*P;for(let V=0;V<$.count;V++){let D=V*v;u===!0&&(s.fromBufferAttribute($,V),w[F+D+0]=s.x,w[F+D+1]=s.y,w[F+D+2]=s.z,w[F+D+3]=0),p===!0&&(s.fromBufferAttribute(K,V),w[F+D+4]=s.x,w[F+D+5]=s.y,w[F+D+6]=s.z,w[F+D+7]=0),M===!0&&(s.fromBufferAttribute(A,V),w[F+D+8]=s.x,w[F+D+9]=s.y,w[F+D+10]=s.z,w[F+D+11]=A.itemSize===4?s.w:1)}}f={count:m,texture:g,size:new jt(y,R)},n.set(o,f),o.addEventListener("dispose",U)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let u=0;for(let M=0;M<h.length;M++)u+=h[M];let p=o.morphTargetsRelative?1:1-u;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",h)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function I1(i,t,e,n,s){let r=new WeakMap;function a(h){let c=s.render.frame,m=h.geometry,f=t.get(h,m);if(r.get(f)!==c&&(t.update(f),r.set(f,c)),h.isInstancedMesh&&(h.hasEventListener("dispose",l)===!1&&h.addEventListener("dispose",l),r.get(h)!==c&&(e.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&e.update(h.instanceColor,i.ARRAY_BUFFER),r.set(h,c))),h.isSkinnedMesh){let u=h.skeleton;r.get(u)!==c&&(u.update(),r.set(u,c))}return f}function o(){r=new WeakMap}function l(h){let c=h.target;c.removeEventListener("dispose",l),n.releaseStatesOfObject(c),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:a,dispose:o}}var P1={[Zc]:"LINEAR_TONE_MAPPING",[Jc]:"REINHARD_TONE_MAPPING",[Kc]:"CINEON_TONE_MAPPING",[Ca]:"ACES_FILMIC_TONE_MAPPING",[Qc]:"AGX_TONE_MAPPING",[th]:"NEUTRAL_TONE_MAPPING",[jc]:"CUSTOM_TONE_MAPPING"};function L1(i,t,e,n,s,r){let a=new Zn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,h=null,c=new Ye;c.setAttribute("position",new we([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new we([0,2,0,0,2,0],2));let m=new Wo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new oe(c,m),u=new Aa(-1,1,1,-1,0,1),p=null,M=null,_=!1,d,x=null,S=[],y=!1,R=performance.now();this.setSize=function(w,g){a.setSize(w,g),o!==null&&o.setSize(w,g),l!==null&&l.setSize(w,g);for(let v=0;v<S.length;v++){let U=S[v];U.setSize&&U.setSize(w,g)}},this.setEffects=function(w){S=w,y=S.length>0&&S[0].isRenderPass===!0;let g=a.width,v=a.height;S.length>0&&o===null&&(o=new Zn(g,v,{type:di,depthBuffer:!1,stencilBuffer:!1}),l=new Zn(g,v,{type:di,depthBuffer:!1,stencilBuffer:!1}));let U=s===!0&&S.some(P=>P.needsDepthTexture===!0);U!==(a.depthTexture!==null)&&(U===!0&&h===null&&(h=new Yi(g,v),r===!0&&(h.format=Li,h.type=ks)),a.dispose(),a.depthTexture=U?h:null,a.resolveDepthBuffer=U,a.storeMultisampledDepthBuffer=U);for(let P=0;P<S.length;P++){let $=S[P];$.setSize&&$.setSize(g,v),U&&$.needsDepthTexture===!0&&$.setDepthTexture&&$.setDepthTexture(h)}},this.begin=function(w,g){if(_||w.toneMapping===Pi&&S.length===0)return!1;if(x=g,g!==null){let v=g.width,U=g.height;(a.width!==v||a.height!==U)&&this.setSize(v,U)}return y===!1&&w.setRenderTarget(a),d=w.toneMapping,w.toneMapping=Pi,!0},this.hasRenderPass=function(){return y},this.end=function(w){w.toneMapping=d,_=!0;let g=performance.now(),v=(g-R)/1e3;R=g;let U=a,P=o;for(let $=0;$<S.length;$++){let K=S[$];K.enabled!==!1&&(K.render(w,P,U,v),K.needsSwap!==!1&&(U=P,P=P===o?l:o))}if(p!==w.outputColorSpace||M!==w.toneMapping){p=w.outputColorSpace,M=w.toneMapping,m.defines={},Oe.getTransfer(p)===Ge&&(m.defines.SRGB_TRANSFER="");let $=P1[M];$&&(m.defines[$]=""),m.needsUpdate=!0}m.uniforms.tDiffuse.value=U.texture,w.setRenderTarget(x),w.render(f,u),x=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h!==null&&h.dispose(),c.dispose(),m.dispose()}}var ad=new Cn,od=new Yi(1,1),ld=new ca(1),cd=new sa,hd=new Oo,ud=new la,kf=[],zf=[],Gf=new Float32Array(16),Vf=new Float32Array(9),Hf=new Float32Array(4);function Nr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=kf[s];if(r===void 0&&(r=new Float32Array(s),kf[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function un(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function fn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Kl(i,t){let e=zf[t];e===void 0&&(e=new Int32Array(t),zf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function D1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function N1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(un(e,t))return;i.uniform2fv(this.addr,t),fn(e,t)}}function U1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(un(e,t))return;i.uniform3fv(this.addr,t),fn(e,t)}}function F1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(un(e,t))return;i.uniform4fv(this.addr,t),fn(e,t)}}function O1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(un(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),fn(e,t)}else{if(un(e,n))return;Hf.set(n),i.uniformMatrix2fv(this.addr,!1,Hf),fn(e,n)}}function B1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(un(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),fn(e,t)}else{if(un(e,n))return;Vf.set(n),i.uniformMatrix3fv(this.addr,!1,Vf),fn(e,n)}}function k1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(un(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),fn(e,t)}else{if(un(e,n))return;Gf.set(n),i.uniformMatrix4fv(this.addr,!1,Gf),fn(e,n)}}function z1(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function G1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(un(e,t))return;i.uniform2iv(this.addr,t),fn(e,t)}}function V1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(un(e,t))return;i.uniform3iv(this.addr,t),fn(e,t)}}function H1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(un(e,t))return;i.uniform4iv(this.addr,t),fn(e,t)}}function W1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function X1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(un(e,t))return;i.uniform2uiv(this.addr,t),fn(e,t)}}function q1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(un(e,t))return;i.uniform3uiv(this.addr,t),fn(e,t)}}function Y1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(un(e,t))return;i.uniform4uiv(this.addr,t),fn(e,t)}}function jl(i){return i.version===0&&(i.compareFunction=uh,i.needsUpdate=!0),i}function $1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=jl(od):r=ad,e.setTexture2D(t||r,s)}function Z1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||hd,s)}function J1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=jl(ld):r=ud,e.setTextureCube(t||r,s)}function K1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||cd,s)}function j1(i){switch(i){case 5126:return D1;case 35664:return N1;case 35665:return U1;case 35666:return F1;case 35674:return O1;case 35675:return B1;case 35676:return k1;case 5124:case 35670:return z1;case 35667:case 35671:return G1;case 35668:case 35672:return V1;case 35669:case 35673:return H1;case 5125:return W1;case 36294:return X1;case 36295:return q1;case 36296:return Y1;case 35678:case 36198:case 36298:case 36306:case 35682:return $1;case 35679:case 36299:case 36307:return Z1;case 35680:case 36300:case 36308:case 36293:return J1;case 36289:case 36303:case 36311:case 36292:return K1}}function Q1(i,t){i.uniform1fv(this.addr,t)}function t_(i,t){let e=Nr(t,this.size,2);i.uniform2fv(this.addr,e)}function e_(i,t){let e=Nr(t,this.size,3);i.uniform3fv(this.addr,e)}function n_(i,t){let e=Nr(t,this.size,4);i.uniform4fv(this.addr,e)}function i_(i,t){let e=Nr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function s_(i,t){let e=Nr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function r_(i,t){let e=Nr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function a_(i,t){i.uniform1iv(this.addr,t)}function o_(i,t){i.uniform2iv(this.addr,t)}function l_(i,t){i.uniform3iv(this.addr,t)}function c_(i,t){i.uniform4iv(this.addr,t)}function h_(i,t){i.uniform1uiv(this.addr,t)}function u_(i,t){i.uniform2uiv(this.addr,t)}function f_(i,t){i.uniform3uiv(this.addr,t)}function d_(i,t){i.uniform4uiv(this.addr,t)}function p_(i,t,e){let n=this.cache,s=t.length,r=Kl(e,s);un(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=jl(od):a=ad;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function m_(i,t,e){let n=this.cache,s=t.length,r=Kl(e,s);un(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||hd,r[a])}function g_(i,t,e){let n=this.cache,s=t.length,r=Kl(e,s);un(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=jl(ld):a=ud;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function __(i,t,e){let n=this.cache,s=t.length,r=Kl(e,s);un(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||cd,r[a])}function x_(i){switch(i){case 5126:return Q1;case 35664:return t_;case 35665:return e_;case 35666:return n_;case 35674:return i_;case 35675:return s_;case 35676:return r_;case 5124:case 35670:return a_;case 35667:case 35671:return o_;case 35668:case 35672:return l_;case 35669:case 35673:return c_;case 5125:return h_;case 36294:return u_;case 36295:return f_;case 36296:return d_;case 35678:case 36198:case 36298:case 36306:case 35682:return p_;case 35679:case 36299:case 36307:return m_;case 35680:case 36300:case 36308:case 36293:return g_;case 36289:case 36303:case 36311:case 36292:return __}}var Ch=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=j1(e.type)}},Ih=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=x_(e.type)}},Ph=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Ah=/(\w+)(\])?(\[|\.)?/g;function Wf(i,t){i.seq.push(t),i.map[t.id]=t}function y_(i,t,e){let n=i.name,s=n.length;for(Ah.lastIndex=0;;){let r=Ah.exec(n),a=Ah.lastIndex,o=r[1],l=r[2]==="]",h=r[3];if(l&&(o=o|0),h===void 0||h==="["&&a+2===s){Wf(e,h===void 0?new Ch(o,i,t):new Ih(o,i,t));break}else{let m=e.map[o];m===void 0&&(m=new Ph(o),Wf(e,m)),e=m}}}var Pr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);y_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Xf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var v_=37297,M_=0;function S_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var qf=new Ie;function b_(i){Oe._getMatrix(qf,Oe.workingColorSpace,i);let t=`mat3( ${qf.elements.map(e=>e.toFixed(4))} )`;switch(Oe.getTransfer(i)){case na:return[t,"LinearTransferOETF"];case Ge:return[t,"sRGBTransferOETF"];default:return Ee("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Yf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+S_(i.getShaderSource(t),o)}else return r}function w_(i,t){let e=b_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var T_={[Zc]:"Linear",[Jc]:"Reinhard",[Kc]:"Cineon",[Ca]:"ACESFilmic",[Qc]:"AgX",[th]:"Neutral",[jc]:"Custom"};function A_(i,t){let e=T_[t];return e===void 0?(Ee("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Yl=new Y;function E_(){Oe.getLuminanceCoefficients(Yl);let i=Yl.x.toFixed(4),t=Yl.y.toFixed(4),e=Yl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function R_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ga).join(`
`)}function C_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function I_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Ga(i){return i!==""}function $f(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Zf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var P_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Lh(i){return i.replace(P_,L_)}function L_(i,t){let e=Ne[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Lh(e)}var D_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Jf(i){return i.replace(D_,N_)}function N_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Kf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var U_={[Us]:"SHADOWMAP_TYPE_PCF",[Rr]:"SHADOWMAP_TYPE_VSM"};function F_(i){return U_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var O_={[Ms]:"ENVMAP_MODE_REFRACTION"};function B_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":O_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var k_={[al]:"ENVMAP_BLENDING_MULTIPLY",[cf]:"ENVMAP_BLENDING_MIX",[hf]:"ENVMAP_BLENDING_ADD"};function z_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":k_[i.combine]||"ENVMAP_BLENDING_NONE"}function G_(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=F_(e),h=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=B_(e),m=z_(e),f=R_(e),u=C_(r),p=s.createProgram(),M,_,d=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(M=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Ga).join(`
`),M.length>0&&(M+=`
`),_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Ga).join(`
`),_.length>0&&(_+=`
`)):(M=[Kf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ga).join(`
`),_=[Kf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+c:"",e.envMap?"#define "+m:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Pi?"#define TONE_MAPPING":"",e.toneMapping!==Pi?Ne.tonemapping_pars_fragment:"",e.toneMapping!==Pi?A_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ne.colorspace_pars_fragment,w_("linearToOutputTexel",e.outputColorSpace),E_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ga).join(`
`)),a=Lh(a),a=$f(a,e),a=Zf(a,e),o=Lh(o),o=$f(o,e),o=Zf(o,e),a=Jf(a),o=Jf(o),e.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,M=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,_=["#define varying in",e.glslVersion===fh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===fh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);let x=d+M+a,S=d+_+o,y=Xf(s,s.VERTEX_SHADER,x),R=Xf(s,s.FRAGMENT_SHADER,S);s.attachShader(p,y),s.attachShader(p,R),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function w(P){if(i.debug.checkShaderErrors){let $=s.getProgramInfoLog(p)||"",K=s.getShaderInfoLog(y)||"",A=s.getShaderInfoLog(R)||"",F=$.trim(),V=K.trim(),D=A.trim(),C=!0,k=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(C=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,y,R);else{let L=Yf(s,y,"vertex"),N=Yf(s,R,"fragment");Ae("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+F+`
`+L+`
`+N)}else F!==""?Ee("WebGLProgram: Program Info Log:",F):(V===""||D==="")&&(k=!1);k&&(P.diagnostics={runnable:C,programLog:F,vertexShader:{log:V,prefix:M},fragmentShader:{log:D,prefix:_}})}s.deleteShader(y),s.deleteShader(R),g=new Pr(s,p),v=I_(s,p)}let g;this.getUniforms=function(){return g===void 0&&w(this),g};let v;this.getAttributes=function(){return v===void 0&&w(this),v};let U=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=s.getProgramParameter(p,v_)),U},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=M_++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=R,this}var V_=0,Dh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Nh(t),e.set(t,n)),n}},Nh=class{constructor(t){this.id=V_++,this.code=t,this.usedTimes=0}};function H_(i){return i===Ss||i===Fa||i===Oa}function W_(i,t,e,n,s,r){let a=new gr,o=new Dh,l=new Set,h=[],c=new Map,m=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(g){return l.add(g),g===0?"uv":`uv${g}`}function p(g,v,U,P,$,K){let A=P.fog,F=$.geometry,V=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?P.environment:null,D=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,C=t.get(g.envMap||V,D),k=f[g.type],L=n.precision;g.precision!==null&&(L=n.getMaxPrecision(g.precision),L!==g.precision&&Ee("WebGLProgram.getParameters:",g.precision,"not supported, using",L,"instead."));let N=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,W=N!==void 0?N.length:0,Z=0;F.morphAttributes.position!==void 0&&(Z=1),F.morphAttributes.normal!==void 0&&(Z=2),F.morphAttributes.color!==void 0&&(Z=3);let lt,O,j,tt;if(k){let re=Ni[k];lt=re.vertexShader,O=re.fragmentShader}else{lt=g.vertexShader,O=g.fragmentShader;let re=o.getVertexShaderStage(g),Ce=o.getFragmentShaderStage(g);o.update(g,re,Ce),j=re.id,tt=Ce.id}let ut=i.getRenderTarget(),ft=i.state.buffers.depth.getReversed(),bt=$.isInstancedMesh===!0,qt=$.isBatchedMesh===!0,J=!!g.map,q=!!g.matcap,at=!!C,_t=at&&C.isPMREMTexture===!0,Yt=!!g.aoMap,Zt=!!g.lightMap,te=!!g.bumpMap&&g.wireframe===!1,ue=!!g.normalMap,be=!!g.displacementMap,Te=!!g.emissiveMap,ve=!!g.metalnessMap,At=!!g.roughnessMap,Ft=g.anisotropy>0,z=g.clearcoat>0,Ct=g.diffuseRoughness>0,Dt=g.dispersion>0,Wt=g.retroreflectivity>0,Mt=g.iridescence>0,wt=g.sheen>0,Ut=g.transmission>0,Qt=Ft&&!!g.anisotropyMap,I=z&&!!g.clearcoatMap,T=z&&!!g.clearcoatNormalMap,Q=z&&!!g.clearcoatRoughnessMap,Et=Ct&&!!g.diffuseRoughnessMap,gt=Mt&&!!g.iridescenceMap,Tt=Mt&&!!g.iridescenceThicknessMap,It=wt&&!!g.sheenColorMap,ht=wt&&!!g.sheenRoughnessMap,xt=!!g.specularMap,kt=!!g.specularColorMap,zt=!!g.specularIntensityMap,H=Ut&&!!g.transmissionMap,yt=Ut&&!!g.thicknessMap,Lt=!!g.gradientMap,Gt=!!g.alphaMap,ee=g.alphaTest>0,Jt=!!g.alphaHash,ge=!!g.extensions,Pt=Pi;g.toneMapped&&(ut===null||ut.isXRRenderTarget===!0)&&(Pt=i.toneMapping);let me=_t?C.isCompressedCubeTexture?C.image[0].mipmaps:C.mipmaps:null,le={shaderID:k,shaderType:g.type,shaderName:g.name,vertexShader:lt,fragmentShader:O,defines:g.defines,customVertexShaderID:j,customFragmentShaderID:tt,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:L,batching:qt,batchingColor:qt&&$._colorsTexture!==null,instancing:bt,instancingColor:bt&&$.instanceColor!==null,instancingMorph:bt&&$.morphTexture!==null,outputColorSpace:ut===null?i.outputColorSpace:ut.isXRRenderTarget===!0?ut.texture.colorSpace:Oe.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:J,matcap:q,envMap:at,envMapMode:at&&C.mapping,envMapPMREM:_t,envMapMaxLod:_t?me.length-1:null,envMapSize:_t?me[0].width:null,aoMap:Yt,lightMap:Zt,bumpMap:te,normalMap:ue,displacementMap:be,emissiveMap:Te,normalMapObjectSpace:ue&&g.normalMapType===df,normalMapTangentSpace:ue&&g.normalMapType===Ba,packedNormalMap:ue&&g.normalMapType===Ba&&H_(g.normalMap.format),metalnessMap:ve,roughnessMap:At,anisotropy:Ft,anisotropyMap:Qt,clearcoat:z,clearcoatMap:I,clearcoatNormalMap:T,clearcoatRoughnessMap:Q,diffuseRoughness:Ct,diffuseRoughnessMap:Et,dispersion:Dt,retroreflection:Wt,iridescence:Mt,iridescenceMap:gt,iridescenceThicknessMap:Tt,sheen:wt,sheenColorMap:It,sheenRoughnessMap:ht,specularMap:xt,specularColorMap:kt,specularIntensityMap:zt,transmission:Ut,transmissionMap:H,thicknessMap:yt,gradientMap:Lt,opaque:g.transparent===!1&&g.blending===Cr&&g.alphaToCoverage===!1,alphaMap:Gt,alphaTest:ee,alphaHash:Jt,combine:g.combine,mapUv:J&&u(g.map.channel),aoMapUv:Yt&&u(g.aoMap.channel),lightMapUv:Zt&&u(g.lightMap.channel),bumpMapUv:te&&u(g.bumpMap.channel),normalMapUv:ue&&u(g.normalMap.channel),displacementMapUv:be&&u(g.displacementMap.channel),emissiveMapUv:Te&&u(g.emissiveMap.channel),metalnessMapUv:ve&&u(g.metalnessMap.channel),roughnessMapUv:At&&u(g.roughnessMap.channel),anisotropyMapUv:Qt&&u(g.anisotropyMap.channel),clearcoatMapUv:I&&u(g.clearcoatMap.channel),clearcoatNormalMapUv:T&&u(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&u(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Et&&u(g.diffuseRoughnessMap.channel),iridescenceMapUv:gt&&u(g.iridescenceMap.channel),iridescenceThicknessMapUv:Tt&&u(g.iridescenceThicknessMap.channel),sheenColorMapUv:It&&u(g.sheenColorMap.channel),sheenRoughnessMapUv:ht&&u(g.sheenRoughnessMap.channel),specularMapUv:xt&&u(g.specularMap.channel),specularColorMapUv:kt&&u(g.specularColorMap.channel),specularIntensityMapUv:zt&&u(g.specularIntensityMap.channel),transmissionMapUv:H&&u(g.transmissionMap.channel),thicknessMapUv:yt&&u(g.thicknessMap.channel),alphaMapUv:Gt&&u(g.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(ue||Ft),vertexNormals:!!F.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:$.isPoints===!0&&!!F.attributes.uv&&(J||Gt),fog:!!A,useFog:g.fog===!0,fogExp2:!!A&&A.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||F.attributes.normal===void 0&&ue===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:ft,skinning:$.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:W,morphTextureStride:Z,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbeGrids:K.filter(re=>re.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&U.length>0,shadowMapType:i.shadowMap.type,toneMapping:Pt,decodeVideoTexture:J&&g.map.isVideoTexture===!0&&Oe.getTransfer(g.map.colorSpace)===Ge,decodeVideoTextureEmissive:Te&&g.emissiveMap.isVideoTexture===!0&&Oe.getTransfer(g.emissiveMap.colorSpace)===Ge,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===$e,flipSided:g.side===hn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:ge&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ge&&g.extensions.multiDraw===!0||qt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return le.vertexUv1s=l.has(1),le.vertexUv2s=l.has(2),le.vertexUv3s=l.has(3),l.clear(),le}function M(g){let v=[];if(g.shaderID?v.push(g.shaderID):(v.push(g.customVertexShaderID),v.push(g.customFragmentShaderID)),g.defines!==void 0)for(let U in g.defines)v.push(U),v.push(g.defines[U]);return g.isRawShaderMaterial===!1&&(_(v,g),d(v,g)),v.push(g.customProgramCacheKey),v.join()}function _(g,v){g.push(v.precision),g.push(v.outputColorSpace),g.push(v.envMapMode),g.push(v.envMapPMREM),g.push(v.envMapMaxLod),g.push(v.envMapSize),g.push(v.mapUv),g.push(v.alphaMapUv),g.push(v.lightMapUv),g.push(v.aoMapUv),g.push(v.bumpMapUv),g.push(v.normalMapUv),g.push(v.displacementMapUv),g.push(v.emissiveMapUv),g.push(v.metalnessMapUv),g.push(v.roughnessMapUv),g.push(v.anisotropyMapUv),g.push(v.clearcoatMapUv),g.push(v.clearcoatNormalMapUv),g.push(v.clearcoatRoughnessMapUv),g.push(v.diffuseRoughnessMapUv),g.push(v.iridescenceMapUv),g.push(v.iridescenceThicknessMapUv),g.push(v.sheenColorMapUv),g.push(v.sheenRoughnessMapUv),g.push(v.specularMapUv),g.push(v.specularColorMapUv),g.push(v.specularIntensityMapUv),g.push(v.transmissionMapUv),g.push(v.thicknessMapUv),g.push(v.combine),g.push(v.fogExp2),g.push(v.sizeAttenuation),g.push(v.morphTargetsCount),g.push(v.numSunLights),g.push(v.numDirLights),g.push(v.numPointLights),g.push(v.numSpotLights),g.push(v.numSpotLightMaps),g.push(v.numHemiLights),g.push(v.numRectAreaLights),g.push(v.numSunLightShadows),g.push(v.numDirLightShadows),g.push(v.numPointLightShadows),g.push(v.numSpotLightShadows),g.push(v.numSpotLightShadowsWithMaps),g.push(v.numLightProbeGrids),g.push(v.shadowMapType),g.push(v.toneMapping),g.push(v.numClippingPlanes),g.push(v.numClipIntersection),g.push(v.depthPacking)}function d(g,v){a.disableAll(),v.instancing&&a.enable(0),v.instancingColor&&a.enable(1),v.instancingMorph&&a.enable(2),v.matcap&&a.enable(3),v.envMap&&a.enable(4),v.normalMapObjectSpace&&a.enable(5),v.normalMapTangentSpace&&a.enable(6),v.clearcoat&&a.enable(7),v.iridescence&&a.enable(8),v.alphaTest&&a.enable(9),v.vertexColors&&a.enable(10),v.vertexAlphas&&a.enable(11),v.vertexUv1s&&a.enable(12),v.vertexUv2s&&a.enable(13),v.vertexUv3s&&a.enable(14),v.vertexTangents&&a.enable(15),v.anisotropy&&a.enable(16),v.alphaHash&&a.enable(17),v.batching&&a.enable(18),v.dispersion&&a.enable(19),v.retroreflection&&a.enable(24),v.diffuseRoughness&&a.enable(25),v.batchingColor&&a.enable(20),v.gradientMap&&a.enable(21),v.packedNormalMap&&a.enable(22),v.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reversedDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),v.numLightProbeGrids>0&&a.enable(22),v.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function x(g){let v=f[g.type],U;if(v){let P=Ni[v];U=Lf.clone(P.uniforms)}else U=g.uniforms;return U}function S(g,v){let U=c.get(v);return U!==void 0?++U.usedTimes:(U=new G_(i,v,g,s),h.push(U),c.set(v,U)),U}function y(g){if(--g.usedTimes===0){let v=h.indexOf(g);h[v]=h[h.length-1],h.pop(),c.delete(g.cacheKey),g.destroy()}}function R(g){o.remove(g)}function w(){o.dispose()}return{getParameters:p,getProgramCacheKey:M,getUniforms:x,acquireProgram:S,releaseProgram:y,releaseShaderCache:R,programs:h,dispose:w}}function X_(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function q_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function jf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Qf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f){let u=0;return f.isInstancedMesh&&(u+=2),f.isSkinnedMesh&&(u+=1),u}function o(f,u,p,M,_,d){let x=i[t];return x===void 0?(x={id:f.id,object:f,geometry:u,material:p,materialVariant:a(f),groupOrder:M,renderOrder:f.renderOrder,z:_,group:d},i[t]=x):(x.id=f.id,x.object=f,x.geometry=u,x.material=p,x.materialVariant=a(f),x.groupOrder=M,x.renderOrder=f.renderOrder,x.z=_,x.group=d),t++,x}function l(f,u,p,M,_,d,x){x.reversedDepth===!0&&(_=-_);let S=o(f,u,p,M,_,d);p.transmission>0?n.push(S):p.transparent===!0?s.push(S):e.push(S)}function h(f,u,p,M,_,d){let x=o(f,u,p,M,_,d);p.transmission>0?n.unshift(x):p.transparent===!0?s.unshift(x):e.unshift(x)}function c(f,u){e.length>1&&e.sort(f||q_),n.length>1&&n.sort(u||jf),s.length>1&&s.sort(u||jf)}function m(){for(let f=t,u=i.length;f<u;f++){let p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:h,finish:m,sort:c}}function Y_(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Qf,i.set(n,[a])):s>=r.length?(a=new Qf,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function $_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new Y,color:new pe};break;case"SpotLight":e={position:new Y,direction:new Y,color:new pe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new Y,color:new pe,distance:0,decay:0};break;case"HemisphereLight":e={direction:new Y,skyColor:new pe,groundColor:new pe};break;case"RectAreaLight":e={color:new pe,position:new Y,halfWidth:new Y,halfHeight:new Y};break}return i[t.id]=e,e}}}function Z_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var J_=0;function K_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function j_(i){let t=new $_,e=Z_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new Y,r=new Ve,a=new Ve;function o(h){let c=0,m=0,f=0,u=0,p=0,M=0,_=0,d=0,x=0,S=0,y=0,R=0,w=0,g=0,v=0,U=0;h.sort(K_);for(let $=0,K=h.length;$<K;$++){let A=h[$],F=A.color,V=A.intensity,D=A.distance,C=null;if(A.shadow&&A.shadow.map&&(A.shadow.map.texture.format===Ss?C=A.shadow.map.texture:C=A.shadow.map.depthTexture||A.shadow.map.texture),A.isAmbientLight)c+=F.r*V,m+=F.g*V,f+=F.b*V;else if(A.isSunLight){let k=t.get(A);if(k.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let L=A.shadow,N=e.get(A);N.shadowIntensity=L.intensity,N.shadowBias=L.bias,N.shadowNormalBias=L.normalBias,N.shadowRadius=L.radius,N.shadowMapSize.copy(L.mapSize).multiply(L.getFrameExtents()),n.sunShadow[p]=N,n.sunShadowMap[p]=C;let W=L.getViewportCount();for(let Z=0;Z<W;Z++)n.sunShadowMatrix[M+Z]=L.getMatrix(Z),n.sunShadowCascade[M+Z]=L._cascadeData[Z];M+=W,p++}n.sun[u]=k,u++}else if(A.isDirectionalLight){let k=t.get(A);if(k.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let L=A.shadow,N=e.get(A);N.shadowIntensity=L.intensity,N.shadowBias=L.bias,N.shadowNormalBias=L.normalBias,N.shadowRadius=L.radius,N.shadowMapSize=L.mapSize,n.directionalShadow[_]=N,n.directionalShadowMap[_]=C,n.directionalShadowMatrix[_]=A.shadow.matrix,R++}n.directional[_]=k,_++}else if(A.isSpotLight){let k=t.get(A);k.position.setFromMatrixPosition(A.matrixWorld),k.color.copy(F).multiplyScalar(V),k.distance=D,k.coneCos=Math.cos(A.angle),k.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),k.decay=A.decay,n.spot[x]=k;let L=A.shadow;if(A.map&&(n.spotLightMap[v]=A.map,v++,L.updateMatrices(A),A.castShadow&&U++),n.spotLightMatrix[x]=L.matrix,A.castShadow){let N=e.get(A);N.shadowIntensity=L.intensity,N.shadowBias=L.bias,N.shadowNormalBias=L.normalBias,N.shadowRadius=L.radius,N.shadowMapSize=L.mapSize,n.spotShadow[x]=N,n.spotShadowMap[x]=C,g++}x++}else if(A.isRectAreaLight){let k=t.get(A);k.color.copy(F).multiplyScalar(V),k.halfWidth.set(A.width*.5,0,0),k.halfHeight.set(0,A.height*.5,0),n.rectArea[S]=k,S++}else if(A.isPointLight){let k=t.get(A);if(k.color.copy(A.color).multiplyScalar(A.intensity),k.distance=A.distance,k.decay=A.decay,A.castShadow){let L=A.shadow,N=e.get(A);N.shadowIntensity=L.intensity,N.shadowBias=L.bias,N.shadowNormalBias=L.normalBias,N.shadowRadius=L.radius,N.shadowMapSize=L.mapSize,N.shadowCameraNear=L.camera.near,N.shadowCameraFar=L.camera.far,n.pointShadow[d]=N,n.pointShadowMap[d]=C,n.pointShadowMatrix[d]=A.shadow.matrix,w++}n.point[d]=k,d++}else if(A.isHemisphereLight){let k=t.get(A);k.skyColor.copy(A.color).multiplyScalar(V),k.groundColor.copy(A.groundColor).multiplyScalar(V),n.hemi[y]=k,y++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ae.LTC_FLOAT_1,n.rectAreaLTC2=ae.LTC_FLOAT_2):(n.rectAreaLTC1=ae.LTC_HALF_1,n.rectAreaLTC2=ae.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=m,n.ambient[2]=f;let P=n.hash;(P.sunLength!==u||P.directionalLength!==_||P.pointLength!==d||P.spotLength!==x||P.rectAreaLength!==S||P.hemiLength!==y||P.numSunShadows!==p||P.numDirectionalShadows!==R||P.numPointShadows!==w||P.numSpotShadows!==g||P.numSpotMaps!==v)&&(n.sun.length=u,n.directional.length=_,n.spot.length=x,n.rectArea.length=S,n.point.length=d,n.hemi.length=y,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.directionalShadowMatrix.length=R,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+v-U,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=U,P.sunLength=u,P.directionalLength=_,P.pointLength=d,P.spotLength=x,P.rectAreaLength=S,P.hemiLength=y,P.numSunShadows=p,P.numDirectionalShadows=R,P.numPointShadows=w,P.numSpotShadows=g,P.numSpotMaps=v,n.version=J_++)}function l(h,c){let m=0,f=0,u=0,p=0,M=0,_=0,d=c.matrixWorldInverse;for(let x=0,S=h.length;x<S;x++){let y=h[x];if(y.isSunLight){let R=n.sun[m];R.direction.setFromMatrixPosition(y.matrixWorld),R.direction.transformDirection(d),m++}else if(y.isDirectionalLight){let R=n.directional[f];R.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(d),f++}else if(y.isSpotLight){let R=n.spot[p];R.position.setFromMatrixPosition(y.matrixWorld),R.position.applyMatrix4(d),R.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(d),p++}else if(y.isRectAreaLight){let R=n.rectArea[M];R.position.setFromMatrixPosition(y.matrixWorld),R.position.applyMatrix4(d),a.identity(),r.copy(y.matrixWorld),r.premultiply(d),a.extractRotation(r),R.halfWidth.set(y.width*.5,0,0),R.halfHeight.set(0,y.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),M++}else if(y.isPointLight){let R=n.point[u];R.position.setFromMatrixPosition(y.matrixWorld),R.position.applyMatrix4(d),u++}else if(y.isHemisphereLight){let R=n.hemi[_];R.direction.setFromMatrixPosition(y.matrixWorld),R.direction.transformDirection(d),_++}}}return{setup:o,setupView:l,state:n}}function td(i){let t=new j_(i),e=[],n=[],s=[];function r(m){c.camera=m,e.length=0,n.length=0,s.length=0}function a(m){m.isLightProbeGrid?s.push(m):e.push(m)}function o(m){n.push(m)}function l(){t.setup(e),s.sort((m,f)=>m.priority-f.priority||m.id-f.id)}function h(m){t.setupView(e,m)}let c={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:c,setupLights:l,setupLightsView:h,pushLight:a,pushShadow:o}}function Q_(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new td(i),t.set(s,[o])):r>=a.length?(o=new td(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var tx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ex=`uniform sampler2D shadow_pass;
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
}`,nx=[new Y(1,0,0),new Y(-1,0,0),new Y(0,1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1)],ix=[new Y(0,-1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1),new Y(0,-1,0),new Y(0,-1,0)],ed=new Ve,za=new Y,Eh=new Y;function sx(i,t,e){let n=new ds,s=new jt,r=new jt,a=new We,o=new Xo,l=new qo,h={},c=e.maxTextureSize,m={[vs]:hn,[hn]:vs,[$e]:$e},f=new Ii({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new jt},radius:{value:4}},vertexShader:tx,fragmentShader:ex}),u=f.clone();u.defines.HORIZONTAL_PASS=1;let p=new Ye;p.setAttribute("position",new Yn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new oe(p,f),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Us;let d=this.type;this.render=function(w,g,v){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||w.length===0)return;this.type===Hu&&(Ee("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Us);let U=i.getRenderTarget(),P=i.getActiveCubeFace(),$=i.getActiveMipmapLevel(),K=i.state;K.setBlending(Fs),K.buffers.depth.getReversed()===!0?K.buffers.color.setClear(0,0,0,0):K.buffers.color.setClear(1,1,1,1),K.buffers.depth.setTest(!0),K.setScissorTest(!1);let A=d!==this.type;A&&g.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(V=>V.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,V=w.length;F<V;F++){let D=w[F],C=D.shadow;if(C===void 0){Ee("WebGLShadowMap:",D,"has no shadow.");continue}if(C.autoUpdate===!1&&C.needsUpdate===!1)continue;s.copy(C.mapSize);let k=C.getFrameExtents();s.multiply(k),r.copy(C.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/k.x),s.x=r.x*k.x,C.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/k.y),s.y=r.y*k.y,C.mapSize.y=r.y));let L=i.state.buffers.depth.getReversed();if(C.camera._reversedDepth=L,C.map===null||A===!0){if(C.map!==null&&(C.map.depthTexture!==null&&(C.map.depthTexture.dispose(),C.map.depthTexture=null),C.map.dispose()),this.type===Rr){if(D.isPointLight){Ee("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}C.map=new Zn(s.x,s.y,{format:Ss,type:di,minFilter:Rn,magFilter:Rn,generateMipmaps:!1}),C.map.texture.name=D.name+".shadowMap",C.map.depthTexture=new Yi(s.x,s.y,In),C.map.depthTexture.name=D.name+".shadowMapDepth",C.map.depthTexture.format=Si,C.map.depthTexture.compareFunction=null,C.map.depthTexture.minFilter=Qe,C.map.depthTexture.magFilter=Qe}else D.isPointLight?(C.map=new Va(s.x),C.map.depthTexture=new ca(s.x,fi)):(C.map=new Zn(s.x,s.y),C.map.depthTexture=new Yi(s.x,s.y,fi)),C.map.depthTexture.name=D.name+".shadowMap",C.map.depthTexture.format=Si,this.type===Us?(C.map.depthTexture.compareFunction=L?hh:ch,C.map.depthTexture.minFilter=Rn,C.map.depthTexture.magFilter=Rn):(C.map.depthTexture.compareFunction=null,C.map.depthTexture.minFilter=Qe,C.map.depthTexture.magFilter=Qe);C.camera.updateProjectionMatrix()}C.map.isWebGLCubeRenderTarget!==!0&&(C.map.width!==s.x||C.map.height!==s.y)&&C.map.setSize(s.x,s.y);let N=C.map.isWebGLCubeRenderTarget?6:C.getViewportCount();D.isPointLight!==!0&&C.updateMatrices(D,v);let W=(C.camera.layers.mask&4294967294)!==0?C.camera.layers:v.layers;for(let Z=0;Z<N;Z++){let lt=C.getCamera(Z);if(D.isPointLight){let O=C.camera,j=C.matrix,tt=D.distance||O.far;tt!==O.far&&(O.far=tt,O.updateProjectionMatrix()),za.setFromMatrixPosition(D.matrixWorld),O.position.copy(za),Eh.copy(O.position),Eh.add(nx[Z]),O.up.copy(ix[Z]),O.lookAt(Eh),O.updateMatrixWorld(),j.makeTranslation(-za.x,-za.y,-za.z),ed.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),C._frustum.setFromProjectionMatrix(ed,O.coordinateSystem,O.reversedDepth)}if(C.map.isWebGLCubeRenderTarget)i.setRenderTarget(C.map,Z),i.clear();else{Z===0&&(i.setRenderTarget(C.map),i.clear());let O=C.getViewport(Z);a.set(r.x*O.x,r.y*O.y,r.x*O.z,r.y*O.w),K.viewport(a)}n=C.getFrustum(Z),y(g,v,lt,D,W,this.type)}C.isPointLightShadow!==!0&&this.type===Rr&&x(C,v),C.needsUpdate=!1}d=this.type,_.needsUpdate=!1,i.setRenderTarget(U,P,$)};function x(w,g){let v=t.update(M);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,u.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),w.mapPass===null?w.mapPass=new Zn(s.x,s.y,{format:Ss,type:di}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),f.uniforms.shadow_pass.value=w.map.depthTexture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(g,null,v,f,M,null),u.uniforms.shadow_pass.value=w.mapPass.texture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(g,null,v,u,M,null)}function S(w,g,v,U){let P=null,$=v.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if($!==void 0)P=$;else if(P=v.isPointLight===!0?l:o,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let K=P.uuid,A=g.uuid,F=h[K];F===void 0&&(F={},h[K]=F);let V=F[A];V===void 0&&(V=P.clone(),F[A]=V,g.addEventListener("dispose",R)),P=V}if(P.visible=g.visible,P.wireframe=g.wireframe,U===Rr?P.side=g.shadowSide!==null?g.shadowSide:g.side:P.side=g.shadowSide!==null?g.shadowSide:m[g.side],P.alphaMap=g.alphaMap,P.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,P.map=g.map,P.clipShadows=g.clipShadows,P.clippingPlanes=g.clippingPlanes,P.clipIntersection=g.clipIntersection,P.displacementMap=g.displacementMap,P.displacementScale=g.displacementScale,P.displacementBias=g.displacementBias,P.wireframeLinewidth=g.wireframeLinewidth,P.linewidth=g.linewidth,v.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let K=i.properties.get(P);K.light=v}return P}function y(w,g,v,U,P,$){if(w.visible===!1)return;if(w.layers.test(P)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&$===Rr)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,w.matrixWorld);let F=t.update(w),V=w.material;if(Array.isArray(V)){let D=F.groups;for(let C=0,k=D.length;C<k;C++){let L=D[C],N=V[L.materialIndex];if(N&&N.visible){let W=S(w,N,U,$);w.onBeforeShadow(i,w,g,v,F,W,L),i.renderBufferDirect(v,null,F,W,w,L),w.onAfterShadow(i,w,g,v,F,W,L)}}}else if(V.visible){let D=S(w,V,U,$);w.onBeforeShadow(i,w,g,v,F,D,null),i.renderBufferDirect(v,null,F,D,w,null),w.onAfterShadow(i,w,g,v,F,D,null)}}let A=w.children;for(let F=0,V=A.length;F<V;F++)y(A[F],g,v,U,P,$)}function R(w){w.target.removeEventListener("dispose",R);for(let v in h){let U=h[v],P=w.target.uuid;P in U&&(U[P].dispose(),delete U[P])}}}function rx(i,t){function e(){let H=!1,yt=new We,Lt=null,Gt=new We(0,0,0,0);return{setMask:function(ee){Lt!==ee&&!H&&(i.colorMask(ee,ee,ee,ee),Lt=ee)},setLocked:function(ee){H=ee},setClear:function(ee,Jt,ge,Pt,me){me===!0&&(ee*=Pt,Jt*=Pt,ge*=Pt),yt.set(ee,Jt,ge,Pt),Gt.equals(yt)===!1&&(i.clearColor(ee,Jt,ge,Pt),Gt.copy(yt))},reset:function(){H=!1,Lt=null,Gt.set(-1,0,0,0)}}}function n(){let H=!1,yt=!1,Lt=null,Gt=null,ee=null;return{setReversed:function(Jt){if(yt!==Jt){let ge=t.get("EXT_clip_control");Jt?ge.clipControlEXT(ge.LOWER_LEFT_EXT,ge.ZERO_TO_ONE_EXT):ge.clipControlEXT(ge.LOWER_LEFT_EXT,ge.NEGATIVE_ONE_TO_ONE_EXT),yt=Jt;let Pt=ee;ee=null,this.setClear(Pt)}},getReversed:function(){return yt},setTest:function(Jt){Jt?ft(i.DEPTH_TEST):bt(i.DEPTH_TEST)},setMask:function(Jt){Lt!==Jt&&!H&&(i.depthMask(Jt),Lt=Jt)},setFunc:function(Jt){if(yt&&(Jt=wf[Jt]),Gt!==Jt){switch(Jt){case Ao:i.depthFunc(i.NEVER);break;case Eo:i.depthFunc(i.ALWAYS);break;case Ro:i.depthFunc(i.LESS);break;case ur:i.depthFunc(i.LEQUAL);break;case Co:i.depthFunc(i.EQUAL);break;case Io:i.depthFunc(i.GEQUAL);break;case Po:i.depthFunc(i.GREATER);break;case Lo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Gt=Jt}},setLocked:function(Jt){H=Jt},setClear:function(Jt){ee!==Jt&&(ee=Jt,yt&&(Jt=1-Jt),i.clearDepth(Jt))},reset:function(){H=!1,Lt=null,Gt=null,ee=null,yt=!1}}}function s(){let H=!1,yt=null,Lt=null,Gt=null,ee=null,Jt=null,ge=null,Pt=null,me=null;return{setTest:function(le){H||(le?ft(i.STENCIL_TEST):bt(i.STENCIL_TEST))},setMask:function(le){yt!==le&&!H&&(i.stencilMask(le),yt=le)},setFunc:function(le,re,Ce){(Lt!==le||Gt!==re||ee!==Ce)&&(i.stencilFunc(le,re,Ce),Lt=le,Gt=re,ee=Ce)},setOp:function(le,re,Ce){(Jt!==le||ge!==re||Pt!==Ce)&&(i.stencilOp(le,re,Ce),Jt=le,ge=re,Pt=Ce)},setLocked:function(le){H=le},setClear:function(le){me!==le&&(i.clearStencil(le),me=le)},reset:function(){H=!1,yt=null,Lt=null,Gt=null,ee=null,Jt=null,ge=null,Pt=null,me=null}}}let r=new e,a=new n,o=new s,l={},h=new WeakMap,c={},m={},f={},u=new WeakMap,p=[],M=null,_=!1,d=null,x=null,S=null,y=null,R=null,w=null,g=null,v=new pe(0,0,0),U=0,P=!1,$=null,K=null,A=null,F=null,V=null,D=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),C=!1,k=0,L=i.getParameter(i.VERSION);L.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(L)[1]),C=k>=1):L.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(L)[1]),C=k>=2);let N=null,W={},Z=i.getParameter(i.SCISSOR_BOX),lt=i.getParameter(i.VIEWPORT),O=new We().fromArray(Z),j=new We().fromArray(lt);function tt(H,yt,Lt,Gt){let ee=new Uint8Array(4),Jt=i.createTexture();i.bindTexture(H,Jt),i.texParameteri(H,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(H,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ge=0;ge<Lt;ge++)H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY?i.texImage3D(yt,0,i.RGBA,1,1,Gt,0,i.RGBA,i.UNSIGNED_BYTE,ee):i.texImage2D(yt+ge,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ee);return Jt}let ut={};ut[i.TEXTURE_2D]=tt(i.TEXTURE_2D,i.TEXTURE_2D,1),ut[i.TEXTURE_CUBE_MAP]=tt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ut[i.TEXTURE_2D_ARRAY]=tt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ut[i.TEXTURE_3D]=tt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ft(i.DEPTH_TEST),a.setFunc(ur),ue(!1),be(Wc),ft(i.CULL_FACE),Zt(Fs);function ft(H){c[H]!==!0&&(i.enable(H),c[H]=!0)}function bt(H){c[H]!==!1&&(i.disable(H),c[H]=!1)}function qt(H,yt){return H===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===yt&&f[i.READ_FRAMEBUFFER]===yt?!1:(i.bindFramebuffer(i.FRAMEBUFFER,yt),f[i.DRAW_FRAMEBUFFER]=yt,f[i.READ_FRAMEBUFFER]=yt,!0):f[H]===yt?!1:(i.bindFramebuffer(H,yt),f[H]=yt,!0)}function J(H){return H===i.FRAMEBUFFER&&(H=i.DRAW_FRAMEBUFFER),f[H]||null}function q(H,yt){let Lt=p,Gt=!1;if(H){Lt=u.get(yt),Lt===void 0&&(Lt=[],u.set(yt,Lt));let ee=H.textures;if(Lt.length!==ee.length||Lt[0]!==i.COLOR_ATTACHMENT0){for(let Jt=0,ge=ee.length;Jt<ge;Jt++)Lt[Jt]=i.COLOR_ATTACHMENT0+Jt;Lt.length=ee.length,Gt=!0}}else Lt[0]!==i.BACK&&(Lt[0]=i.BACK,Gt=!0);Gt&&i.drawBuffers(Lt)}function at(H){return M!==H?(i.useProgram(H),M=H,!0):!1}let _t={[Os]:i.FUNC_ADD,[Xu]:i.FUNC_SUBTRACT,[qu]:i.FUNC_REVERSE_SUBTRACT};_t[Yu]=i.MIN,_t[$u]=i.MAX;let Yt={[Zu]:i.ZERO,[Ju]:i.ONE,[Ku]:i.SRC_COLOR,[Yc]:i.SRC_ALPHA,[sf]:i.SRC_ALPHA_SATURATE,[ef]:i.DST_COLOR,[Qu]:i.DST_ALPHA,[ju]:i.ONE_MINUS_SRC_COLOR,[$c]:i.ONE_MINUS_SRC_ALPHA,[nf]:i.ONE_MINUS_DST_COLOR,[tf]:i.ONE_MINUS_DST_ALPHA,[rf]:i.CONSTANT_COLOR,[af]:i.ONE_MINUS_CONSTANT_COLOR,[of]:i.CONSTANT_ALPHA,[lf]:i.ONE_MINUS_CONSTANT_ALPHA};function Zt(H,yt,Lt,Gt,ee,Jt,ge,Pt,me,le){if(H===Fs){_===!0&&(bt(i.BLEND),_=!1);return}if(_===!1&&(ft(i.BLEND),_=!0),H!==Wu){if(H!==d||le!==P){if((x!==Os||R!==Os)&&(i.blendEquation(i.FUNC_ADD),x=Os,R=Os),le)switch(H){case Cr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ui:i.blendFunc(i.ONE,i.ONE);break;case Xc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case qc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ae("WebGLState: Invalid blending: ",H);break}else switch(H){case Cr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ui:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Xc:Ae("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case qc:Ae("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ae("WebGLState: Invalid blending: ",H);break}S=null,y=null,w=null,g=null,v.set(0,0,0),U=0,d=H,P=le}return}ee=ee||yt,Jt=Jt||Lt,ge=ge||Gt,(yt!==x||ee!==R)&&(i.blendEquationSeparate(_t[yt],_t[ee]),x=yt,R=ee),(Lt!==S||Gt!==y||Jt!==w||ge!==g)&&(i.blendFuncSeparate(Yt[Lt],Yt[Gt],Yt[Jt],Yt[ge]),S=Lt,y=Gt,w=Jt,g=ge),(Pt.equals(v)===!1||me!==U)&&(i.blendColor(Pt.r,Pt.g,Pt.b,me),v.copy(Pt),U=me),d=H,P=!1}function te(H,yt){H.side===$e?bt(i.CULL_FACE):ft(i.CULL_FACE);let Lt=H.side===hn;yt&&(Lt=!Lt),ue(Lt),H.blending===Cr&&H.transparent===!1?Zt(Fs):Zt(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),a.setFunc(H.depthFunc),a.setTest(H.depthTest),a.setMask(H.depthWrite),r.setMask(H.colorWrite);let Gt=H.stencilWrite;o.setTest(Gt),Gt&&(o.setMask(H.stencilWriteMask),o.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),o.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),ve(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?ft(i.SAMPLE_ALPHA_TO_COVERAGE):bt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ue(H){$!==H&&(H?i.frontFace(i.CW):i.frontFace(i.CCW),$=H)}function be(H){H!==Gu?(ft(i.CULL_FACE),H!==K&&(H===Wc?i.cullFace(i.BACK):H===Vu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):bt(i.CULL_FACE),K=H}function Te(H){H!==A&&(C&&i.lineWidth(H),A=H)}function ve(H,yt,Lt){H?(ft(i.POLYGON_OFFSET_FILL),(F!==yt||V!==Lt)&&(F=yt,V=Lt,a.getReversed()&&(yt=-yt,Lt=-Lt),i.polygonOffset(yt,Lt))):bt(i.POLYGON_OFFSET_FILL)}function At(H){H?ft(i.SCISSOR_TEST):bt(i.SCISSOR_TEST)}function Ft(H){H===void 0&&(H=i.TEXTURE0+D-1),N!==H&&(i.activeTexture(H),N=H)}function z(H,yt,Lt){Lt===void 0&&(N===null?Lt=i.TEXTURE0+D-1:Lt=N);let Gt=W[Lt];Gt===void 0&&(Gt={type:void 0,texture:void 0},W[Lt]=Gt),(Gt.type!==H||Gt.texture!==yt)&&(N!==Lt&&(i.activeTexture(Lt),N=Lt),i.bindTexture(H,yt||ut[H]),Gt.type=H,Gt.texture=yt)}function Ct(){let H=W[N];H!==void 0&&H.type!==void 0&&(i.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function Dt(){try{i.compressedTexImage2D(...arguments)}catch(H){Ae("WebGLState:",H)}}function Wt(){try{i.compressedTexImage3D(...arguments)}catch(H){Ae("WebGLState:",H)}}function Mt(){try{i.texSubImage2D(...arguments)}catch(H){Ae("WebGLState:",H)}}function wt(){try{i.texSubImage3D(...arguments)}catch(H){Ae("WebGLState:",H)}}function Ut(){try{i.compressedTexSubImage2D(...arguments)}catch(H){Ae("WebGLState:",H)}}function Qt(){try{i.compressedTexSubImage3D(...arguments)}catch(H){Ae("WebGLState:",H)}}function I(){try{i.texStorage2D(...arguments)}catch(H){Ae("WebGLState:",H)}}function T(){try{i.texStorage3D(...arguments)}catch(H){Ae("WebGLState:",H)}}function Q(){try{i.texImage2D(...arguments)}catch(H){Ae("WebGLState:",H)}}function Et(){try{i.texImage3D(...arguments)}catch(H){Ae("WebGLState:",H)}}function gt(H){return m[H]!==void 0?m[H]:i.getParameter(H)}function Tt(H,yt){m[H]!==yt&&(i.pixelStorei(H,yt),m[H]=yt)}function It(H){O.equals(H)===!1&&(i.scissor(H.x,H.y,H.z,H.w),O.copy(H))}function ht(H){j.equals(H)===!1&&(i.viewport(H.x,H.y,H.z,H.w),j.copy(H))}function xt(H,yt){let Lt=h.get(yt);Lt===void 0&&(Lt=new WeakMap,h.set(yt,Lt));let Gt=Lt.get(H);Gt===void 0&&(Gt=i.getUniformBlockIndex(yt,H.name),i.uniformBlockBinding(yt,Gt,Gt),Lt.set(H,Gt))}function kt(H,yt,Lt){let ee=h.get(yt).get(H);l[ee]!==Lt&&(i.bindBufferBase(i.UNIFORM_BUFFER,ee,Lt),l[ee]=Lt)}function zt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),c={},m={},N=null,W={},f={},l={},u=new WeakMap,p=[],M=null,_=!1,d=null,x=null,S=null,y=null,R=null,w=null,g=null,v=new pe(0,0,0),U=0,P=!1,$=null,K=null,A=null,F=null,V=null,O.set(0,0,i.canvas.width,i.canvas.height),j.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ft,disable:bt,bindFramebuffer:qt,getBoundFramebuffer:J,drawBuffers:q,useProgram:at,setBlending:Zt,setMaterial:te,setFlipSided:ue,setCullFace:be,setLineWidth:Te,setPolygonOffset:ve,setScissorTest:At,activeTexture:Ft,bindTexture:z,unbindTexture:Ct,compressedTexImage2D:Dt,compressedTexImage3D:Wt,texImage2D:Q,texImage3D:Et,pixelStorei:Tt,getParameter:gt,updateUBOMapping:xt,uniformBlockBinding:kt,texStorage2D:I,texStorage3D:T,texSubImage2D:Mt,texSubImage3D:wt,compressedTexSubImage2D:Ut,compressedTexSubImage3D:Qt,scissor:It,viewport:ht,reset:zt}}function ax(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new jt,c=new WeakMap,m=new Set,f,u=new WeakMap,p=new Set,M=new FinalizationRegistry(I=>p.delete(I)),_=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(I,T){return _?new OffscreenCanvas(I,T):ia("canvas")}function x(I,T,Q){let Et=1,gt=Qt(I);if((gt.width>Q||gt.height>Q)&&(Et=Q/Math.max(gt.width,gt.height)),Et<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let Tt=Math.floor(Et*gt.width),It=Math.floor(Et*gt.height);f===void 0&&(f=d(Tt,It));let ht=T?d(Tt,It):f;return ht.width=Tt,ht.height=It,ht.getContext("2d").drawImage(I,0,0,Tt,It),Ee("WebGLRenderer: Texture has been resized from ("+gt.width+"x"+gt.height+") to ("+Tt+"x"+It+")."),ht}else return"data"in I&&Ee("WebGLRenderer: Image in DataTexture is too big ("+gt.width+"x"+gt.height+")."),I;return I}function S(I){return I.type===In&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function y(I){i.generateMipmap(I)}function R(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(I,T,Q,Et,gt,Tt=!1){if(I!==null){if(i[I]!==void 0)return i[I];Ee("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let It;Et&&(It=t.get("EXT_texture_norm16"),It||Ee("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ht=T;if(T===i.RED&&(Q===i.FLOAT&&(ht=i.R32F),Q===i.HALF_FLOAT&&(ht=i.R16F),Q===i.UNSIGNED_BYTE&&(ht=i.R8),Q===i.UNSIGNED_SHORT&&It&&(ht=It.R16_EXT),Q===i.SHORT&&It&&(ht=It.R16_SNORM_EXT)),T===i.RED_INTEGER&&(Q===i.UNSIGNED_BYTE&&(ht=i.R8UI),Q===i.UNSIGNED_SHORT&&(ht=i.R16UI),Q===i.UNSIGNED_INT&&(ht=i.R32UI),Q===i.BYTE&&(ht=i.R8I),Q===i.SHORT&&(ht=i.R16I),Q===i.INT&&(ht=i.R32I)),T===i.RG&&(Q===i.FLOAT&&(ht=i.RG32F),Q===i.HALF_FLOAT&&(ht=i.RG16F),Q===i.UNSIGNED_BYTE&&(ht=i.RG8),Q===i.UNSIGNED_SHORT&&It&&(ht=It.RG16_EXT),Q===i.SHORT&&It&&(ht=It.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(Q===i.UNSIGNED_BYTE&&(ht=i.RG8UI),Q===i.UNSIGNED_SHORT&&(ht=i.RG16UI),Q===i.UNSIGNED_INT&&(ht=i.RG32UI),Q===i.BYTE&&(ht=i.RG8I),Q===i.SHORT&&(ht=i.RG16I),Q===i.INT&&(ht=i.RG32I)),T===i.RGB_INTEGER&&(Q===i.UNSIGNED_BYTE&&(ht=i.RGB8UI),Q===i.UNSIGNED_SHORT&&(ht=i.RGB16UI),Q===i.UNSIGNED_INT&&(ht=i.RGB32UI),Q===i.BYTE&&(ht=i.RGB8I),Q===i.SHORT&&(ht=i.RGB16I),Q===i.INT&&(ht=i.RGB32I)),T===i.RGBA_INTEGER&&(Q===i.UNSIGNED_BYTE&&(ht=i.RGBA8UI),Q===i.UNSIGNED_SHORT&&(ht=i.RGBA16UI),Q===i.UNSIGNED_INT&&(ht=i.RGBA32UI),Q===i.BYTE&&(ht=i.RGBA8I),Q===i.SHORT&&(ht=i.RGBA16I),Q===i.INT&&(ht=i.RGBA32I)),T===i.RGB&&(Q===i.UNSIGNED_SHORT&&It&&(ht=It.RGB16_EXT),Q===i.SHORT&&It&&(ht=It.RGB16_SNORM_EXT),Q===i.UNSIGNED_INT_5_9_9_9_REV&&(ht=i.RGB9_E5),Q===i.UNSIGNED_INT_10F_11F_11F_REV&&(ht=i.R11F_G11F_B10F)),T===i.RGBA){let xt=Tt?na:Oe.getTransfer(gt);Q===i.FLOAT&&(ht=i.RGBA32F),Q===i.HALF_FLOAT&&(ht=i.RGBA16F),Q===i.UNSIGNED_BYTE&&(ht=xt===Ge?i.SRGB8_ALPHA8:i.RGBA8),Q===i.UNSIGNED_SHORT&&It&&(ht=It.RGBA16_EXT),Q===i.SHORT&&It&&(ht=It.RGBA16_SNORM_EXT),Q===i.UNSIGNED_SHORT_4_4_4_4&&(ht=i.RGBA4),Q===i.UNSIGNED_SHORT_5_5_5_1&&(ht=i.RGB5_A1)}return(ht===i.R16F||ht===i.R32F||ht===i.RG16F||ht===i.RG32F||ht===i.RGBA16F||ht===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ht}function g(I,T){let Q;return I?T===null||T===fi||T===ks?Q=i.DEPTH24_STENCIL8:T===In?Q=i.DEPTH32F_STENCIL8:T===Ir&&(Q=i.DEPTH24_STENCIL8,Ee("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===fi||T===ks?Q=i.DEPTH_COMPONENT24:T===In?Q=i.DEPTH_COMPONENT32F:T===Ir&&(Q=i.DEPTH_COMPONENT16),Q}function v(I,T){return S(I)===!0||I.isFramebufferTexture&&I.minFilter!==Qe&&I.minFilter!==Rn?Math.log2(Math.max(T.width,T.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?T.mipmaps.length:1}function U(I){let T=new WeakRef(I);n.get(I).__ref=T,p.add(T),M.register(I,T,T)}function P(I){let T=n.get(I).__ref;T!==void 0&&(p.delete(T),M.unregister(T))}function $(I){A(I.target)}function K(I){F(I.target)}function A(I){I.removeEventListener("dispose",$),P(I),D(I),I.isVideoTexture&&c.delete(I),I.isHTMLTexture&&m.delete(I)}function F(I){I.removeEventListener("dispose",K),P(I),k(I)}function V(){for(let I of p){let T=I.deref();T!==void 0&&(T.isRenderTarget===!0?F(T):A(T))}p.clear(),m.clear()}function D(I){let T=n.get(I);if(T.__webglInit===void 0)return;let Q=I.source,Et=u.get(Q);if(Et){let gt=Et[T.__cacheKey];gt.usedTimes--,gt.usedTimes===0&&C(I),Object.keys(Et).length===0&&u.delete(Q)}n.remove(I)}function C(I){let T=n.get(I);i.deleteTexture(T.__webglTexture);let Q=I.source,Et=u.get(Q);delete Et[T.__cacheKey],a.memory.textures--}function k(I){let T=n.get(I);T.__depthDisposeCallback&&T.__depthDisposeCallback();let Q=I.depthTexture;if(Q&&Q.renderTarget===I&&A(Q),I.isWebGLCubeRenderTarget)for(let gt=0;gt<6;gt++){if(Array.isArray(T.__webglFramebuffer[gt]))for(let Tt=0;Tt<T.__webglFramebuffer[gt].length;Tt++)i.deleteFramebuffer(T.__webglFramebuffer[gt][Tt]);else i.deleteFramebuffer(T.__webglFramebuffer[gt]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[gt])}else{if(Array.isArray(T.__webglFramebuffer))for(let gt=0;gt<T.__webglFramebuffer.length;gt++)i.deleteFramebuffer(T.__webglFramebuffer[gt]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let gt=0;gt<T.__webglColorRenderbuffer.length;gt++)T.__webglColorRenderbuffer[gt]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[gt]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let Et=I.textures;for(let gt=0,Tt=Et.length;gt<Tt;gt++){let It=n.get(Et[gt]);It.__webglTexture&&(i.deleteTexture(It.__webglTexture),a.memory.textures--),n.remove(Et[gt])}n.remove(I)}let L=0;function N(){L=0}function W(){return L}function Z(I){L=I}function lt(){let I=L;return I>=s.maxTextures&&Ee("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),L+=1,I}function O(I){let T=[];return T.push(I.wrapS),T.push(I.wrapT),T.push(I.wrapR||0),T.push(I.magFilter),T.push(I.minFilter),T.push(I.anisotropy),T.push(I.internalFormat),T.push(I.format),T.push(I.type),T.push(I.generateMipmaps),T.push(I.mipmapsAutoUpdate),T.push(I.premultiplyAlpha),T.push(I.flipY),T.push(I.unpackAlignment),T.push(I.colorSpace),T.join()}function j(I,T){let Q=n.get(I);if(I.isVideoTexture&&wt(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&Q.__version!==I.version){let Et=I.image;if(Et===null)Ee("WebGLRenderer: Texture marked for update but no image data found.");else if(Et.complete===!1)Ee("WebGLRenderer: Texture marked for update but image is incomplete");else{Zt(Q,I,T);return}}else I.isExternalTexture&&(Q.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,Q.__webglTexture,i.TEXTURE0+T)}function tt(I,T){let Q=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&Q.__version!==I.version){Zt(Q,I,T);return}else I.isExternalTexture&&(Q.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,Q.__webglTexture,i.TEXTURE0+T)}function ut(I,T){let Q=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&Q.__version!==I.version){Zt(Q,I,T);return}e.bindTexture(i.TEXTURE_3D,Q.__webglTexture,i.TEXTURE0+T)}function ft(I,T){let Q=n.get(I);if(I.version>0&&Q.__version!==I.version){te(Q,I,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture,i.TEXTURE0+T)}let bt={[Wi]:i.REPEAT,[vi]:i.CLAMP_TO_EDGE,[Do]:i.MIRRORED_REPEAT},qt={[Qe]:i.NEAREST,[ol]:i.NEAREST_MIPMAP_NEAREST,[nh]:i.NEAREST_MIPMAP_LINEAR,[Rn]:i.LINEAR,[uf]:i.LINEAR_MIPMAP_NEAREST,[Bs]:i.LINEAR_MIPMAP_LINEAR},J={[mf]:i.NEVER,[uh]:i.ALWAYS,[gf]:i.LESS,[ch]:i.LEQUAL,[_f]:i.EQUAL,[hh]:i.GEQUAL,[xf]:i.GREATER,[yf]:i.NOTEQUAL};function q(I,T){let Q=T.magFilter,Et=T.minFilter;if(T.type===In&&T.format!==Si&&T.format!==Li&&t.has("OES_texture_float_linear")===!1&&((Q!==Qe||Et!==Qe&&Et!==ol)&&Mi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Q=Qe,Et=Et!==Qe&&Et!==Rn&&T.mipmaps.length>0?ol:Qe),i.texParameteri(I,i.TEXTURE_WRAP_S,bt[T.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,bt[T.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,bt[T.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,qt[Q]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,qt[Et]),T.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,J[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Qe||T.minFilter!==nh&&T.minFilter!==Bs||T.type===In&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let gt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,gt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function at(I,T){let Q=!1;I.__webglInit===void 0&&(I.__webglInit=!0,T.addEventListener("dispose",$),U(T));let Et=T.source,gt=u.get(Et);gt===void 0&&(gt={},u.set(Et,gt));let Tt=O(T);if(Tt!==I.__cacheKey){gt[Tt]===void 0&&(gt[Tt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,Q=!0),gt[Tt].usedTimes++;let It=gt[I.__cacheKey];It!==void 0&&(gt[I.__cacheKey].usedTimes--,It.usedTimes===0&&C(T)),I.__cacheKey=Tt,I.__webglTexture=gt[Tt].texture}return Q}function _t(I,T,Q){return Math.floor(Math.floor(I/Q)/T)}function Yt(I,T,Q,Et){let Tt=I.updateRanges;if(Tt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,Q,Et,T.data);else{Tt.sort((zt,H)=>zt.start-H.start);let It=0;for(let zt=1;zt<Tt.length;zt++){let H=Tt[It],yt=Tt[zt],Lt=H.start+H.count,Gt=_t(yt.start,T.width,4),ee=_t(H.start,T.width,4);yt.start<=Lt+1&&Gt===ee&&_t(yt.start+yt.count-1,T.width,4)===Gt?H.count=Math.max(H.count,yt.start+yt.count-H.start):(++It,Tt[It]=yt)}Tt.length=It+1;let ht=e.getParameter(i.UNPACK_ROW_LENGTH),xt=e.getParameter(i.UNPACK_SKIP_PIXELS),kt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let zt=0,H=Tt.length;zt<H;zt++){let yt=Tt[zt],Lt=Math.floor(yt.start/4),Gt=Math.ceil(yt.count/4),ee=Lt%T.width,Jt=Math.floor(Lt/T.width),ge=Gt,Pt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,ee),e.pixelStorei(i.UNPACK_SKIP_ROWS,Jt),e.texSubImage2D(i.TEXTURE_2D,0,ee,Jt,ge,Pt,Q,Et,T.data)}I.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,ht),e.pixelStorei(i.UNPACK_SKIP_PIXELS,xt),e.pixelStorei(i.UNPACK_SKIP_ROWS,kt)}}function Zt(I,T,Q){let Et=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(Et=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(Et=i.TEXTURE_3D);let gt=at(I,T),Tt=T.source;e.bindTexture(Et,I.__webglTexture,i.TEXTURE0+Q);let It=n.get(Tt);if(Tt.version!==It.__version||gt===!0){if(e.activeTexture(i.TEXTURE0+Q),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let Pt=Oe.getPrimaries(Oe.workingColorSpace),me=T.colorSpace===Zi?null:Oe.getPrimaries(T.colorSpace),le=T.colorSpace===Zi||Pt===me?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,le)}e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let xt=x(T.image,!1,s.maxTextureSize);xt=Ut(T,xt);let kt=r.convert(T.format,T.colorSpace),zt=r.convert(T.type),H=w(T.internalFormat,kt,zt,T.normalized,T.colorSpace,T.isVideoTexture);q(Et,T);let yt,Lt=T.mipmaps,Gt=T.isVideoTexture!==!0,ee=It.__version===void 0||gt===!0,Jt=Tt.dataReady,ge=v(T,xt);if(T.isDepthTexture)H=g(T.format===Li,T.type),ee&&(Gt?e.texStorage2D(i.TEXTURE_2D,1,H,xt.width,xt.height):e.texImage2D(i.TEXTURE_2D,0,H,xt.width,xt.height,0,kt,zt,null));else if(T.isDataTexture)if(Lt.length>0){Gt&&ee&&e.texStorage2D(i.TEXTURE_2D,ge,H,Lt[0].width,Lt[0].height);for(let Pt=0,me=Lt.length;Pt<me;Pt++)yt=Lt[Pt],Gt?Jt&&e.texSubImage2D(i.TEXTURE_2D,Pt,0,0,yt.width,yt.height,kt,zt,yt.data):e.texImage2D(i.TEXTURE_2D,Pt,H,yt.width,yt.height,0,kt,zt,yt.data);T.generateMipmaps=!1}else Gt?(ee&&e.texStorage2D(i.TEXTURE_2D,ge,H,xt.width,xt.height),Jt&&Yt(T,xt,kt,zt)):e.texImage2D(i.TEXTURE_2D,0,H,xt.width,xt.height,0,kt,zt,xt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Gt&&ee&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ge,H,Lt[0].width,Lt[0].height,xt.depth);for(let Pt=0,me=Lt.length;Pt<me;Pt++)if(yt=Lt[Pt],T.format!==pi)if(kt!==null)if(Gt){if(Jt)if(T.layerUpdates.size>0){let le=vh(yt.width,yt.height,T.format,T.type);for(let re of T.layerUpdates){let Ce=yt.data.subarray(re*le/yt.data.BYTES_PER_ELEMENT,(re+1)*le/yt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Pt,0,0,re,yt.width,yt.height,1,kt,Ce)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Pt,0,0,0,yt.width,yt.height,xt.depth,kt,yt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Pt,H,yt.width,yt.height,xt.depth,0,yt.data,0,0);else Ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Gt?Jt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Pt,0,0,0,yt.width,yt.height,xt.depth,kt,zt,yt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Pt,H,yt.width,yt.height,xt.depth,0,kt,zt,yt.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{Gt&&ee&&e.texStorage2D(i.TEXTURE_2D,ge,H,Lt[0].width,Lt[0].height);for(let Pt=0,me=Lt.length;Pt<me;Pt++)yt=Lt[Pt],T.format!==pi?kt!==null?Gt?Jt&&e.compressedTexSubImage2D(i.TEXTURE_2D,Pt,0,0,yt.width,yt.height,kt,yt.data):e.compressedTexImage2D(i.TEXTURE_2D,Pt,H,yt.width,yt.height,0,yt.data):Ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Gt?Jt&&e.texSubImage2D(i.TEXTURE_2D,Pt,0,0,yt.width,yt.height,kt,zt,yt.data):e.texImage2D(i.TEXTURE_2D,Pt,H,yt.width,yt.height,0,kt,zt,yt.data)}else if(T.isDataArrayTexture)if(Gt){if(ee&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ge,H,xt.width,xt.height,xt.depth),Jt)if(T.layerUpdates.size>0){let Pt=vh(xt.width,xt.height,T.format,T.type);for(let me of T.layerUpdates){let le=xt.data.subarray(me*Pt/xt.data.BYTES_PER_ELEMENT,(me+1)*Pt/xt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,me,xt.width,xt.height,1,kt,zt,le)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,xt.width,xt.height,xt.depth,kt,zt,xt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,H,xt.width,xt.height,xt.depth,0,kt,zt,xt.data);else if(T.isData3DTexture)Gt?(ee&&e.texStorage3D(i.TEXTURE_3D,ge,H,xt.width,xt.height,xt.depth),Jt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,xt.width,xt.height,xt.depth,kt,zt,xt.data)):e.texImage3D(i.TEXTURE_3D,0,H,xt.width,xt.height,xt.depth,0,kt,zt,xt.data);else if(T.isFramebufferTexture){if(ee)if(Gt)e.texStorage2D(i.TEXTURE_2D,ge,H,xt.width,xt.height);else{let Pt=xt.width,me=xt.height;for(let le=0;le<ge;le++)e.texImage2D(i.TEXTURE_2D,le,H,Pt,me,0,kt,zt,null),Pt>>=1,me>>=1}}else if(T.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let Pt=i.canvas;if(Pt.getAttribute("content")!=="drawable"&&Pt.setAttribute("content","drawable"),xt.hasAttribute("drawable")||xt.setAttribute("drawable",""),xt.parentNode!==Pt){Pt.appendChild(xt),m.add(T),Pt.onpaint=Ce=>{let qe=Ce.changedElements;for(let pn of m)qe.includes(pn.image)&&(pn.needsUpdate=!0)},Pt.requestPaint();return}let me;try{me=Pt.getElementImageDefaultSize(xt)}catch(Ce){if(Ce.name!=="InvalidStateError")throw Ce;Pt.requestPaint();return}let le=Math.ceil(me.width),re=Math.ceil(me.height);if(le===0||re===0)return;(ee||I.__width!==le||I.__height!==re)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,le,re,0,i.RGBA,i.UNSIGNED_BYTE,null),I.__width=le,I.__height=re),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,xt,{width:le,height:re}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Lt.length>0){if(Gt&&ee){let Pt=Qt(Lt[0]);e.texStorage2D(i.TEXTURE_2D,ge,H,Pt.width,Pt.height)}for(let Pt=0,me=Lt.length;Pt<me;Pt++)yt=Lt[Pt],Gt?Jt&&e.texSubImage2D(i.TEXTURE_2D,Pt,0,0,kt,zt,yt):e.texImage2D(i.TEXTURE_2D,Pt,H,kt,zt,yt);T.generateMipmaps=!1}else if(Gt){if(ee){let Pt=Qt(xt);e.texStorage2D(i.TEXTURE_2D,ge,H,Pt.width,Pt.height)}Jt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,kt,zt,xt)}else e.texImage2D(i.TEXTURE_2D,0,H,kt,zt,xt);S(T)&&T.mipmapsAutoUpdate===!0&&y(Et),It.__version=Tt.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function te(I,T,Q){if(T.image.length!==6)return;let Et=at(I,T),gt=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+Q);let Tt=n.get(gt);if(gt.version!==Tt.__version||Et===!0){e.activeTexture(i.TEXTURE0+Q);let It=Oe.getPrimaries(Oe.workingColorSpace),ht=T.colorSpace===Zi?null:Oe.getPrimaries(T.colorSpace),xt=T.colorSpace===Zi||It===ht?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,xt);let kt=T.isCompressedTexture||T.image[0].isCompressedTexture,zt=T.image[0]&&T.image[0].isDataTexture,H=[];for(let re=0;re<6;re++)!kt&&!zt?H[re]=x(T.image[re],!0,s.maxCubemapSize):H[re]=zt?T.image[re].image:T.image[re],H[re]=Ut(T,H[re]);let yt=H[0],Lt=r.convert(T.format,T.colorSpace),Gt=r.convert(T.type),ee=w(T.internalFormat,Lt,Gt,T.normalized,T.colorSpace),Jt=T.isVideoTexture!==!0,ge=Tt.__version===void 0||Et===!0,Pt=gt.dataReady,me=v(T,yt);q(i.TEXTURE_CUBE_MAP,T);let le;if(T.isDepthTexture){if(ee=g(T.format===Li,T.type),ge)if(Jt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,ee,yt.width,yt.height);else for(let re=0;re<6;re++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,ee,yt.width,yt.height,0,Lt,Gt,null)}else if(kt){Jt&&ge&&e.texStorage2D(i.TEXTURE_CUBE_MAP,me,ee,yt.width,yt.height);for(let re=0;re<6;re++){le=H[re].mipmaps;for(let Ce=0;Ce<le.length;Ce++){let qe=le[Ce];T.format!==pi?Lt!==null?Jt?Pt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ce,0,0,qe.width,qe.height,Lt,qe.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ce,ee,qe.width,qe.height,0,qe.data):Ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Jt?Pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ce,0,0,qe.width,qe.height,Lt,Gt,qe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ce,ee,qe.width,qe.height,0,Lt,Gt,qe.data)}}}else{if(le=T.mipmaps,Jt&&ge){le.length>0&&me++;let re=Qt(H[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,me,ee,re.width,re.height)}for(let re=0;re<6;re++)if(zt){Jt?Pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,H[re].width,H[re].height,Lt,Gt,H[re].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,ee,H[re].width,H[re].height,0,Lt,Gt,H[re].data);for(let Ce=0;Ce<le.length;Ce++){let pn=le[Ce].image[re].image;Jt?Pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ce+1,0,0,pn.width,pn.height,Lt,Gt,pn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ce+1,ee,pn.width,pn.height,0,Lt,Gt,pn.data)}}else{Jt?Pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,Lt,Gt,H[re]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,ee,Lt,Gt,H[re]);for(let Ce=0;Ce<le.length;Ce++){let qe=le[Ce];Jt?Pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ce+1,0,0,Lt,Gt,qe.image[re]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ce+1,ee,Lt,Gt,qe.image[re])}}}S(T)&&T.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),Tt.__version=gt.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function ue(I,T,Q,Et,gt,Tt){let It=r.convert(Q.format,Q.colorSpace),ht=r.convert(Q.type),xt=w(Q.internalFormat,It,ht,Q.normalized,Q.colorSpace),kt=n.get(T),zt=n.get(Q);if(zt.__renderTarget=T,!kt.__hasExternalTextures){let H=Math.max(1,T.width>>Tt),yt=Math.max(1,T.height>>Tt);gt===i.TEXTURE_3D||gt===i.TEXTURE_2D_ARRAY?e.texImage3D(gt,Tt,xt,H,yt,T.depth,0,It,ht,null):e.texImage2D(gt,Tt,xt,H,yt,0,It,ht,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),Mt(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Et,gt,zt.__webglTexture,0,Wt(T)):(gt===i.TEXTURE_2D||gt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&gt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Et,gt,zt.__webglTexture,Tt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function be(I,T,Q){if(i.bindRenderbuffer(i.RENDERBUFFER,I),T.depthBuffer){let Et=T.depthTexture,gt=Et&&Et.isDepthTexture?Et.type:null,Tt=g(T.stencilBuffer,gt),It=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Mt(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Wt(T),Tt,T.width,T.height):Q?i.renderbufferStorageMultisample(i.RENDERBUFFER,Wt(T),Tt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,Tt,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,It,i.RENDERBUFFER,I)}else{let Et=T.textures;for(let gt=0;gt<Et.length;gt++){let Tt=Et[gt],It=r.convert(Tt.format,Tt.colorSpace),ht=r.convert(Tt.type),xt=w(Tt.internalFormat,It,ht,Tt.normalized,Tt.colorSpace);Mt(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Wt(T),xt,T.width,T.height):Q?i.renderbufferStorageMultisample(i.RENDERBUFFER,Wt(T),xt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,xt,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Te(I,T,Q){let Et=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let gt=n.get(T.depthTexture);gt.__renderTarget=T;let Tt=Et?T.depthTexture.image[0]:T.depthTexture.image;(!gt.__webglTexture||Tt.width!==T.width||Tt.height!==T.height)&&(Tt.width=T.width,Tt.height=T.height,T.depthTexture.needsUpdate=!0),Et?ft(T.depthTexture,0):j(T.depthTexture,0);let It=gt.__webglTexture,ht=Wt(T),xt=Et?i.TEXTURE_CUBE_MAP_POSITIVE_X+Q:i.TEXTURE_2D,kt=T.depthTexture.format===Li?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===Si)Mt(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,kt,xt,It,0,ht):i.framebufferTexture2D(i.FRAMEBUFFER,kt,xt,It,0);else if(T.depthTexture.format===Li)Mt(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,kt,xt,It,0,ht):i.framebufferTexture2D(i.FRAMEBUFFER,kt,xt,It,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ve(I){let T=n.get(I),Q=I.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==I.depthTexture){let Et=I.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),Et){let gt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,Et.removeEventListener("dispose",gt)};Et.addEventListener("dispose",gt),T.__depthDisposeCallback=gt}T.__boundDepthTexture=Et}if(I.depthTexture&&!T.__autoAllocateDepthBuffer)if(Q)for(let Et=0;Et<6;Et++)Te(T.__webglFramebuffer[Et],I,Et);else I.texture.mipmaps.length>0?Te(T.__webglFramebuffer[0],I,0):Te(T.__webglFramebuffer,I,0);else if(Q){T.__webglDepthbuffer=[];for(let Et=0;Et<6;Et++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[Et]),T.__webglDepthbuffer[Et]===void 0)T.__webglDepthbuffer[Et]=i.createRenderbuffer(),be(T.__webglDepthbuffer[Et],I,!1);else{let gt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Tt=T.__webglDepthbuffer[Et];i.bindRenderbuffer(i.RENDERBUFFER,Tt),i.framebufferRenderbuffer(i.FRAMEBUFFER,gt,i.RENDERBUFFER,Tt)}}else if(I.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),be(T.__webglDepthbuffer,I,!1);else{let gt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Tt=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Tt),i.framebufferRenderbuffer(i.FRAMEBUFFER,gt,i.RENDERBUFFER,Tt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function At(I,T,Q){let Et=n.get(I);T!==void 0&&ue(Et.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Q!==void 0&&ve(I)}function Ft(I){let T=I.texture,Q=n.get(I),Et=n.get(T);I.addEventListener("dispose",K),U(I);let gt=I.textures,Tt=I.isWebGLCubeRenderTarget===!0,It=gt.length>1;if(It||(Et.__webglTexture===void 0&&(Et.__webglTexture=i.createTexture()),Et.__version=T.version,a.memory.textures++),Tt){Q.__webglFramebuffer=[];for(let ht=0;ht<6;ht++)if(T.mipmaps.length>0){Q.__webglFramebuffer[ht]=[];for(let xt=0;xt<T.mipmaps.length;xt++)Q.__webglFramebuffer[ht][xt]=i.createFramebuffer()}else Q.__webglFramebuffer[ht]=i.createFramebuffer()}else{if(T.mipmaps.length>0){Q.__webglFramebuffer=[];for(let ht=0;ht<T.mipmaps.length;ht++)Q.__webglFramebuffer[ht]=i.createFramebuffer()}else Q.__webglFramebuffer=i.createFramebuffer();if(It)for(let ht=0,xt=gt.length;ht<xt;ht++){let kt=n.get(gt[ht]);kt.__webglTexture===void 0&&(kt.__webglTexture=i.createTexture(),a.memory.textures++)}if(I.samples>0&&Mt(I)===!1){Q.__webglMultisampledFramebuffer=i.createFramebuffer(),Q.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let ht=0;ht<gt.length;ht++){let xt=gt[ht];Q.__webglColorRenderbuffer[ht]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Q.__webglColorRenderbuffer[ht]);let kt=r.convert(xt.format,xt.colorSpace),zt=r.convert(xt.type),H=w(xt.internalFormat,kt,zt,xt.normalized,xt.colorSpace,I.isXRRenderTarget===!0),yt=Wt(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,yt,H,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,Q.__webglColorRenderbuffer[ht])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(Q.__webglDepthRenderbuffer=i.createRenderbuffer(),be(Q.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Tt){e.bindTexture(i.TEXTURE_CUBE_MAP,Et.__webglTexture),q(i.TEXTURE_CUBE_MAP,T);for(let ht=0;ht<6;ht++)if(T.mipmaps.length>0)for(let xt=0;xt<T.mipmaps.length;xt++)ue(Q.__webglFramebuffer[ht][xt],I,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,xt);else ue(Q.__webglFramebuffer[ht],I,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0);S(T)?y(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(It){for(let ht=0,xt=gt.length;ht<xt;ht++){let kt=gt[ht],zt=n.get(kt),H=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(H=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(H,zt.__webglTexture),q(H,kt),ue(Q.__webglFramebuffer,I,kt,i.COLOR_ATTACHMENT0+ht,H,0),S(kt)&&y(H)}e.unbindTexture()}else{let ht=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ht=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ht,Et.__webglTexture),q(ht,T),T.mipmaps.length>0)for(let xt=0;xt<T.mipmaps.length;xt++)ue(Q.__webglFramebuffer[xt],I,T,i.COLOR_ATTACHMENT0,ht,xt);else ue(Q.__webglFramebuffer,I,T,i.COLOR_ATTACHMENT0,ht,0);S(T)?y(ht):T.mipmaps.length>0&&i.texParameteri(ht,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}I.depthBuffer&&ve(I)}function z(I){let T=I.textures;for(let Q=0,Et=T.length;Q<Et;Q++){let gt=T[Q];if(S(gt)&&gt.mipmapsAutoUpdate===!0){let Tt=R(I),It=n.get(gt).__webglTexture;e.bindTexture(Tt,It),y(Tt),e.unbindTexture()}}}let Ct=[];function Dt(I){if(I.samples>0){if(Mt(I)===!1){let T=I.textures,Q=I.width,Et=I.height,gt=i.COLOR_BUFFER_BIT,Tt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,It=n.get(I),ht=T.length>1;if(ht)for(let kt=0;kt<T.length;kt++)e.bindFramebuffer(i.FRAMEBUFFER,It.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+kt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,It.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+kt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,It.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,It.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let kt=0;kt<T.length;kt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(gt|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(gt|=i.STENCIL_BUFFER_BIT)),ht){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,It.__webglColorRenderbuffer[kt]);let zt=n.get(T[kt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,zt,0)}i.blitFramebuffer(0,0,Q,Et,0,0,Q,Et,gt,i.NEAREST),l===!0&&(Ct.length=0,Ct.push(i.COLOR_ATTACHMENT0+kt),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&Ct.push(Tt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ct))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ht)for(let kt=0;kt<T.length;kt++){e.bindFramebuffer(i.FRAMEBUFFER,It.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+kt,i.RENDERBUFFER,It.__webglColorRenderbuffer[kt]);let zt=n.get(T[kt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,It.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+kt,i.TEXTURE_2D,zt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,It.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let T=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function Wt(I){return Math.min(s.maxSamples,I.samples)}function Mt(I){let T=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function wt(I){let T=a.render.frame;c.get(I)!==T&&(c.set(I,T),I.update())}function Ut(I,T){let Q=I.colorSpace,Et=I.format,gt=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||Q!==ea&&Q!==Zi&&(Oe.getTransfer(Q)===Ge?(Et!==pi||gt!==Nn)&&Ee("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ae("WebGLTextures: Unsupported texture color space:",Q)),T}function Qt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(h.width=I.naturalWidth||I.width,h.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(h.width=I.displayWidth,h.height=I.displayHeight):(h.width=I.width,h.height=I.height),h}this.allocateTextureUnit=lt,this.resetTextureUnits=N,this.getTextureUnits=W,this.setTextureUnits=Z,this.setTexture2D=j,this.setTexture2DArray=tt,this.setTexture3D=ut,this.setTextureCube=ft,this.rebindTextures=At,this.setupRenderTarget=Ft,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=Dt,this.setupDepthRenderbuffer=ve,this.setupFrameBufferTexture=ue,this.useMultisampledRTT=Mt,this.dispose=V}function ox(i,t){function e(n,s=Zi){let r,a=Oe.getTransfer(s);if(n===Nn)return i.UNSIGNED_BYTE;if(n===cl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===hl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===rh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ah)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ih)return i.BYTE;if(n===sh)return i.SHORT;if(n===Ir)return i.UNSIGNED_SHORT;if(n===ll)return i.INT;if(n===fi)return i.UNSIGNED_INT;if(n===In)return i.FLOAT;if(n===di)return i.HALF_FLOAT;if(n===oh)return i.ALPHA;if(n===lh)return i.RGB;if(n===pi)return i.RGBA;if(n===Si)return i.DEPTH_COMPONENT;if(n===Li)return i.DEPTH_STENCIL;if(n===ul)return i.RED;if(n===fl)return i.RED_INTEGER;if(n===Ss)return i.RG;if(n===dl)return i.RG_INTEGER;if(n===pl)return i.RGBA_INTEGER;if(n===La||n===Da||n===Na||n===Ua)if(a===Ge)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===La)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===La)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Da)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Na)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ua)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ml||n===gl||n===_l||n===xl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ml)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===gl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===_l)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===xl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===yl||n===vl||n===Ml||n===Sl||n===bl||n===Fa||n===wl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===yl||n===vl)return a===Ge?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ml)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Sl)return r.COMPRESSED_R11_EAC;if(n===bl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Fa)return r.COMPRESSED_RG11_EAC;if(n===wl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Tl||n===Al||n===El||n===Rl||n===Cl||n===Il||n===Pl||n===Ll||n===Dl||n===Nl||n===Ul||n===Fl||n===Ol||n===Bl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Tl)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Al)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===El)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Rl)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Cl)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Il)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Pl)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ll)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Dl)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Nl)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ul)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Fl)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ol)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Bl)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===kl||n===zl||n===Gl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===kl)return a===Ge?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===zl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Gl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Vl||n===Hl||n===Oa||n===Wl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Vl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Hl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Oa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Wl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ks?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var lx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,cx=`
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

}`,Uh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ha(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ii({vertexShader:lx,fragmentShader:cx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new oe(new bn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Fh=class extends hi{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,h=null,c=null,m=null,f=null,u=null,p=null,M=typeof XRWebGLBinding<"u",_=new Uh,d={},x=e.getContextAttributes(),S=null,y=null,R=[],w=[],g=new jt,v=null,U=null,P=new En;P.viewport=new We;let $=new En;$.viewport=new We;let K=[P,$],A=new sl,F=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(O){let j=R[O];return j===void 0&&(j=new _r,R[O]=j),j.getTargetRaySpace()},this.getControllerGrip=function(O){let j=R[O];return j===void 0&&(j=new _r,R[O]=j),j.getGripSpace()},this.getHand=function(O){let j=R[O];return j===void 0&&(j=new _r,R[O]=j),j.getHandSpace()};function D(O){let j=w.indexOf(O.inputSource);if(j===-1)return;let tt=R[j];tt!==void 0&&(tt.update(O.inputSource,O.frame,h||a),tt.dispatchEvent({type:O.type,data:O.inputSource}))}function C(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",C),s.removeEventListener("inputsourceschange",k);for(let O=0;O<R.length;O++){let j=w[O];j!==null&&(w[O]=null,R[O].disconnect(j))}F=null,V=null,_.reset();for(let O in d)delete d[O];if(t.setRenderTarget(S),u=null,f=null,m=null,s=null,y=null,lt.stop(),n.isPresenting=!1,t.setPixelRatio(v),t.setSize(g.width,g.height,!1),U!==null){let O=U.camera;O.fov=U.fov,O.zoom=U.zoom,O.updateProjectionMatrix(),U=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(O){r=O,n.isPresenting===!0&&Ee("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(O){o=O,n.isPresenting===!0&&Ee("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(O){h=O},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return m===null&&M&&(m=new XRWebGLBinding(s,e)),m},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(O){if(s=O,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",C),s.addEventListener("inputsourceschange",k),x.xrCompatible!==!0&&await e.makeXRCompatible(),v=t.getPixelRatio(),t.getSize(g),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let tt=null,ut=null,ft=null;x.depth&&(ft=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,tt=x.stencil?Li:Si,ut=x.stencil?ks:fi);let bt={colorFormat:e.RGBA8,depthFormat:ft,scaleFactor:r};m=this.getBinding(),f=m.createProjectionLayer(bt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new Zn(f.textureWidth,f.textureHeight,{format:pi,type:Nn,depthTexture:new Yi(f.textureWidth,f.textureHeight,ut,void 0,void 0,void 0,void 0,void 0,void 0,tt),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let tt={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,tt),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),y=new Zn(u.framebufferWidth,u.framebufferHeight,{format:pi,type:Nn,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),h=null,a=await s.requestReferenceSpace(o),lt.setContext(s),lt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function k(O){for(let j=0;j<O.removed.length;j++){let tt=O.removed[j],ut=w.indexOf(tt);ut>=0&&(w[ut]=null,R[ut].disconnect(tt))}for(let j=0;j<O.added.length;j++){let tt=O.added[j],ut=w.indexOf(tt);if(ut===-1){for(let bt=0;bt<R.length;bt++)if(bt>=w.length){w.push(tt),ut=bt;break}else if(w[bt]===null){w[bt]=tt,ut=bt;break}if(ut===-1)break}let ft=R[ut];ft&&ft.connect(tt)}}function L(O,j){j===null?O.matrixWorld.copy(O.matrix):O.matrixWorld.multiplyMatrices(j.matrixWorld,O.matrix),O.matrixWorldInverse.copy(O.matrixWorld).invert()}this.updateCamera=function(O){if(s===null)return;let j=O.near,tt=O.far;_.texture!==null&&(_.depthNear>0&&(j=_.depthNear),_.depthFar>0&&(tt=_.depthFar)),A.near=$.near=P.near=j,A.far=$.far=P.far=tt,(F!==A.near||V!==A.far)&&(s.updateRenderState({depthNear:A.near,depthFar:A.far}),F=A.near,V=A.far),A.layers.mask=O.layers.mask|6,P.layers.mask=A.layers.mask&-5,$.layers.mask=A.layers.mask&-3;let ut=O.parent,ft=A.cameras;L(A,ut);for(let bt=0;bt<ft.length;bt++)L(ft[bt],ut);A.projectionMatrix.copy(P.projectionMatrix),A.projectionMatrixInverse.copy(P.projectionMatrixInverse),U===null&&O.isPerspectiveCamera&&(U={camera:O,fov:O.fov,zoom:O.zoom}),N(O,A,ut)};function N(O,j,tt){tt===null?O.matrix.copy(j.matrixWorld):(O.matrix.copy(tt.matrixWorld),O.matrix.invert(),O.matrix.multiply(j.matrixWorld)),O.matrix.decompose(O.position,O.quaternion,O.scale),O.updateMatrixWorld(!0),O.projectionMatrix.copy(j.projectionMatrix),O.projectionMatrixInverse.copy(j.projectionMatrixInverse),O.isPerspectiveCamera&&(O.fov=pr*2*Math.atan(1/O.projectionMatrix.elements[5]),O.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(!(f===null&&u===null))return l},this.setFoveation=function(O){l=O,f!==null&&(f.fixedFoveation=O),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=O)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(A)},this.getCameraTexture=function(O){return d[O]};let W=null;function Z(O,j){if(c=j.getViewerPose(h||a),p=j,c!==null){let tt=c.views;u!==null&&(t.setRenderTargetFramebuffer(y,u.framebuffer),t.setRenderTarget(y));let ut=!1;tt.length!==A.cameras.length&&(A.cameras.length=0,ut=!0);for(let J=0;J<tt.length;J++){let q=tt[J],at=null;if(u!==null)at=u.getViewport(q);else{let Yt=m.getViewSubImage(f,q);at=Yt.viewport,J===0&&(t.setRenderTargetTextures(y,Yt.colorTexture,Yt.depthStencilTexture),t.setRenderTarget(y))}let _t=K[J];_t===void 0&&(_t=new En,_t.layers.enable(J),_t.viewport=new We,K[J]=_t),_t.matrix.fromArray(q.transform.matrix),_t.matrix.decompose(_t.position,_t.quaternion,_t.scale),_t.projectionMatrix.fromArray(q.projectionMatrix),_t.projectionMatrixInverse.copy(_t.projectionMatrix).invert(),_t.viewport.set(at.x,at.y,at.width,at.height),J===0&&(A.matrix.copy(_t.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),ut===!0&&A.cameras.push(_t)}let ft=s.enabledFeatures;if(ft&&ft.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){m=n.getBinding();let J=m.getDepthInformation(tt[0]);J&&J.isValid&&J.texture&&_.init(J,s.renderState)}if(ft&&ft.includes("camera-access")&&M){t.state.unbindTexture(),m=n.getBinding();for(let J=0;J<tt.length;J++){let q=tt[J].camera;if(q){let at=d[q];at||(at=new ha,d[q]=at);let _t=m.getCameraImage(q);at.sourceTexture=_t}}}}for(let tt=0;tt<R.length;tt++){let ut=w[tt],ft=R[tt];ut!==null&&ft!==void 0&&ft.update(ut,j,h||a)}W&&W(O,j),j.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:j}),p=null}let lt=new nd;lt.setAnimationLoop(Z),this.setAnimationLoop=function(O){W=O},this.dispose=function(){}}},hx=new Ve,fd=new Ie;fd.set(-1,0,0,0,1,0,0,0,1);function ux(i,t){function e(_,d){_.matrixAutoUpdate===!0&&_.updateMatrix(),d.value.copy(_.matrix)}function n(_,d){d.color.getRGB(_.fogColor.value,_h(i)),d.isFog?(_.fogNear.value=d.near,_.fogFar.value=d.far):d.isFogExp2&&(_.fogDensity.value=d.density)}function s(_,d,x,S,y){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?r(_,d):d.isMeshLambertMaterial?(r(_,d),d.envMap&&(_.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(r(_,d),m(_,d)):d.isMeshPhongMaterial?(r(_,d),c(_,d),d.envMap&&(_.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(r(_,d),f(_,d),d.isMeshPhysicalMaterial&&u(_,d,y)):d.isMeshMatcapMaterial?(r(_,d),p(_,d)):d.isMeshDepthMaterial?r(_,d):d.isMeshDistanceMaterial?(r(_,d),M(_,d)):d.isMeshNormalMaterial?r(_,d):d.isLineBasicMaterial?(a(_,d),d.isLineDashedMaterial&&o(_,d)):d.isPointsMaterial?l(_,d,x,S):d.isSpriteMaterial?h(_,d):d.isShadowMaterial?(_.color.value.copy(d.color),_.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(_,d){_.opacity.value=d.opacity,d.color&&_.diffuse.value.copy(d.color),d.emissive&&_.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(_.map.value=d.map,e(d.map,_.mapTransform)),d.alphaMap&&(_.alphaMap.value=d.alphaMap,e(d.alphaMap,_.alphaMapTransform)),d.bumpMap&&(_.bumpMap.value=d.bumpMap,e(d.bumpMap,_.bumpMapTransform),_.bumpScale.value=d.bumpScale,d.side===hn&&(_.bumpScale.value*=-1)),d.normalMap&&(_.normalMap.value=d.normalMap,e(d.normalMap,_.normalMapTransform),_.normalScale.value.copy(d.normalScale),d.side===hn&&_.normalScale.value.negate()),d.displacementMap&&(_.displacementMap.value=d.displacementMap,e(d.displacementMap,_.displacementMapTransform),_.displacementScale.value=d.displacementScale,_.displacementBias.value=d.displacementBias),d.emissiveMap&&(_.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,_.emissiveMapTransform)),d.specularMap&&(_.specularMap.value=d.specularMap,e(d.specularMap,_.specularMapTransform)),d.alphaTest>0&&(_.alphaTest.value=d.alphaTest);let x=t.get(d),S=x.envMap,y=x.envMapRotation;S&&(_.envMap.value=S,_.envMapRotation.value.setFromMatrix4(hx.makeRotationFromEuler(y)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&_.envMapRotation.value.premultiply(fd),_.reflectivity.value=d.reflectivity,_.ior.value=d.ior,_.refractionRatio.value=d.refractionRatio),d.lightMap&&(_.lightMap.value=d.lightMap,_.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,_.lightMapTransform)),d.aoMap&&(_.aoMap.value=d.aoMap,_.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,_.aoMapTransform))}function a(_,d){_.diffuse.value.copy(d.color),_.opacity.value=d.opacity,d.map&&(_.map.value=d.map,e(d.map,_.mapTransform))}function o(_,d){_.dashSize.value=d.dashSize,_.totalSize.value=d.dashSize+d.gapSize,_.scale.value=d.scale}function l(_,d,x,S){_.diffuse.value.copy(d.color),_.opacity.value=d.opacity,_.size.value=d.size*x,_.scale.value=S*.5,d.map&&(_.map.value=d.map,e(d.map,_.uvTransform)),d.alphaMap&&(_.alphaMap.value=d.alphaMap,e(d.alphaMap,_.alphaMapTransform)),d.alphaTest>0&&(_.alphaTest.value=d.alphaTest)}function h(_,d){_.diffuse.value.copy(d.color),_.opacity.value=d.opacity,_.rotation.value=d.rotation,d.map&&(_.map.value=d.map,e(d.map,_.mapTransform)),d.alphaMap&&(_.alphaMap.value=d.alphaMap,e(d.alphaMap,_.alphaMapTransform)),d.alphaTest>0&&(_.alphaTest.value=d.alphaTest)}function c(_,d){_.specular.value.copy(d.specular),_.shininess.value=Math.max(d.shininess,1e-4)}function m(_,d){d.gradientMap&&(_.gradientMap.value=d.gradientMap)}function f(_,d){_.metalness.value=d.metalness,d.metalnessMap&&(_.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,_.metalnessMapTransform)),_.roughness.value=d.roughness,d.roughnessMap&&(_.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,_.roughnessMapTransform)),d.envMap&&(_.envMapIntensity.value=d.envMapIntensity)}function u(_,d,x){_.ior.value=d.ior,d.diffuseRoughness>0&&(_.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(_.diffuseRoughnessMap.value=d.diffuseRoughnessMap,e(d.diffuseRoughnessMap,_.diffuseRoughnessMapTransform))),d.sheen>0&&(_.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),_.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(_.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,_.sheenColorMapTransform)),d.sheenRoughnessMap&&(_.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,_.sheenRoughnessMapTransform))),d.clearcoat>0&&(_.clearcoat.value=d.clearcoat,_.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(_.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,_.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(_.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===hn&&_.clearcoatNormalScale.value.negate())),d.dispersion>0&&(_.dispersion.value=d.dispersion),d.retroreflectivity>0&&(_.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(_.iridescence.value=d.iridescence,_.iridescenceIOR.value=d.iridescenceIOR,_.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,_.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(_.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,_.iridescenceMapTransform)),d.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),d.transmission>0&&(_.transmission.value=d.transmission,_.transmissionSamplerMap.value=x.texture,_.transmissionSamplerSize.value.set(x.width,x.height),d.transmissionMap&&(_.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,_.transmissionMapTransform)),_.thickness.value=d.thickness,d.thicknessMap&&(_.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=d.attenuationDistance,_.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(_.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(_.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=d.specularIntensity,_.specularColor.value.copy(d.specularColor),d.specularColorMap&&(_.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,_.specularColorMapTransform)),d.specularIntensityMap&&(_.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,_.specularIntensityMapTransform))}function p(_,d){d.matcap&&(_.matcap.value=d.matcap)}function M(_,d){let x=t.get(d).light;_.referencePosition.value.setFromMatrixPosition(x.matrixWorld),_.nearDistance.value=x.shadow.camera.near,_.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function fx(i,t,e,n){let s={},r={};function a(x,S){let y=S.program;n.uniformBlockBinding(x,y,s[x.id])}function o(x,S){let y=s[x.id];y===void 0&&(p(x),y=l(x),s[x.id]=y,x.addEventListener("dispose",_));let R=S.program;n.updateUBOMapping(x,R);let w=t.render.frame;r[x.id]!==w&&(h(x),r[x.id]=w)}function l(x){let S=i.createBuffer(),y=x.__size,R=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,y,R),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function h(x){let S=s[x.id],y=x.uniforms,R=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let w=0,g=y.length;w<g;w++){let v=y[w];if(Array.isArray(v))for(let U=0,P=v.length;U<P;U++)c(v[U],w,U,R);else c(v,w,0,R)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function c(x,S,y,R){if(f(x,S,y,R)===!0){let w=x.__offset,g=x.value;if(Array.isArray(g)){let v=0;for(let U=0;U<g.length;U++){let P=g[U],$=M(P,!0);m(P,x.__data,v),v+=$.storage/Float32Array.BYTES_PER_ELEMENT}}else m(g,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,x.__data)}}function m(x,S,y){typeof x=="number"||typeof x=="boolean"?S[y]=x:x.isMatrix3?(S[y]=x.elements[0],S[y+1]=x.elements[1],S[y+2]=x.elements[2],S[y+3]=0,S[y+4]=x.elements[3],S[y+5]=x.elements[4],S[y+6]=x.elements[5],S[y+7]=0,S[y+8]=x.elements[6],S[y+9]=x.elements[7],S[y+10]=x.elements[8],S[y+11]=0):ArrayBuffer.isView(x)?S.set(x.subarray(0,S.length-y),y):x.toArray(S,y)}function f(x,S,y,R){let w=x.value,g=S+"_"+y;if(Array.isArray(w)){R[g]===void 0&&(R[g]=[]);let v=R[g],U=!1;for(let P=0;P<w.length;P++)u(w[P],v,P)===!0&&(U=!0);return U}return u(w,R,g)}function u(x,S,y){if(S[y]===void 0)return typeof x=="number"||typeof x=="boolean"?S[y]=x:ArrayBuffer.isView(x)?S[y]=x.slice():S[y]=x.clone(),!0;{let R=S[y];if(typeof x=="number"||typeof x=="boolean"){if(R!==x)return S[y]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(R.equals(x)===!1)return R.copy(x),!0}}return!1}function p(x){let S=x.uniforms,y=0,R=16;for(let g=0,v=S.length;g<v;g++){let U=Array.isArray(S[g])?S[g]:[S[g]];for(let P=0,$=U.length;P<$;P++){let K=U[P],A=Array.isArray(K.value)?K.value:[K.value],F=Array.isArray(S[g])||Array.isArray(K.value),V=y;for(let C=0,k=A.length;C<k;C++){let L=A[C],N=M(L,F),W=y%R,Z=W%N.boundary,lt=W+Z;y+=Z,lt!==0&&R-lt<N.storage&&(y+=R-lt),C===0&&(V=y),y+=N.storage}let D=K.type==="int"?Int32Array:K.type==="uint"?Uint32Array:Float32Array;K.__data=new D((y-V)/Float32Array.BYTES_PER_ELEMENT),K.__offset=V}}let w=y%R;return w>0&&(y+=R-w),x.__size=y,x.__cache={},this}function M(x,S){let y={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(y.boundary=4,y.storage=4):x.isVector2?(y.boundary=8,y.storage=8):x.isVector3||x.isColor?(y.boundary=16,y.storage=12):x.isVector4?(y.boundary=16,y.storage=16):x.isMatrix3?(y.boundary=16,y.storage=48):x.isMatrix4?(y.boundary=16,y.storage=64):x.isTexture?Ee("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(y.boundary=16,y.storage=x.byteLength):Ee("WebGLRenderer: Unsupported uniform value type.",x),S===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function _(x){let S=x.target;S.removeEventListener("dispose",_),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function d(){for(let x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:a,update:o,dispose:d}}var dx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Di=null;function px(){return Di===null&&(Di=new oa(dx,16,16,Ss,di),Di.name="DFG_LUT",Di.minFilter=Rn,Di.magFilter=Rn,Di.wrapS=vi,Di.wrapT=vi,Di.generateMipmaps=!1,Di.needsUpdate=!0),Di}var Jl=class{constructor(t={}){let{canvas:e=Mf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:f=!1,outputBufferType:u=Nn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let M=u,_=new Set([pl,dl,fl]),d=new Set([Nn,fi,Ir,ks,cl,hl]),x=new Uint32Array(4),S=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},R=null,w=null,g=[],v=[],U=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Pi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,$=!1,K=null,A=null,F=null,V=null;this._outputColorSpace=cn;let D=0,C=0,k=null,L=-1,N=null,W=new We,Z=new We,lt=null,O=new pe(0),j=0,tt=e.width,ut=e.height,ft=1,bt=null,qt=null,J=new We(0,0,tt,ut),q=new We(0,0,tt,ut),at=!1,_t=new ds,Yt=new Bo,Zt=!1,te=!1,ue=new Ve,be=new Y,Te=new We,ve={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},At=!1;function Ft(){return k===null?ft:1}let z=n;function Ct(b,X){return e.getContext(b,X)}let Dt,Wt,Mt,wt,Ut,Qt,I,T,Q,Et,gt,Tt,It,ht,xt,kt,zt,H,yt,Lt,Gt,ee,Jt;try{let b={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:c,failIfMajorPerformanceCaveat:m};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",me,!1),e.addEventListener("webglcontextrestored",le,!1),e.addEventListener("webglcontextcreationerror",re,!1),z===null){let X="webgl2";if(z=Ct(X,b),z===null)throw Ct(X)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ge()}catch(b){throw e.removeEventListener("webglcontextlost",me,!1),e.removeEventListener("webglcontextrestored",le,!1),e.removeEventListener("webglcontextcreationerror",re,!1),Ae("WebGLRenderer: "+b.message),b}function ge(){Dt=new T1(z),Dt.init(),Gt=new ox(z,Dt),Wt=new p1(z,Dt,t,Gt),Mt=new rx(z,Dt),Wt.reversedDepthBuffer&&f&&Mt.buffers.depth.setReversed(!0),A=z.createFramebuffer(),F=z.createFramebuffer(),V=z.createFramebuffer(),wt=new R1(z),Ut=new X_,Qt=new ax(z,Dt,Mt,Ut,Wt,Gt,wt),I=new w1(P),T=new Em(z),ee=new f1(z,T),Q=new A1(z,T,wt,ee),Et=new I1(z,Q,T,ee,wt),H=new C1(z,Wt,Qt),xt=new m1(Ut),gt=new W_(P,I,Dt,Wt,ee,xt),Tt=new ux(P,Ut),It=new Y_,ht=new Q_(Dt),zt=new u1(P,I,Mt,Et,p,l),kt=new sx(P,Et,Wt),Jt=new fx(z,wt,Wt,Mt),yt=new d1(z,Dt,wt),Lt=new E1(z,Dt,wt),wt.programs=gt.programs,P.capabilities=Wt,P.extensions=Dt,P.properties=Ut,P.renderLists=It,P.shadowMap=kt,P.state=Mt,P.info=wt}M!==Nn&&(U=new L1(M,e.width,e.height,o,s,r));let Pt=new Fh(P,z);this.xr=Pt,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let b=Dt.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=Dt.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return ft},this.setPixelRatio=function(b){b===void 0||b===ft||(ft=b,this.setSize(tt,ut,!1))},this.getSize=function(b){return b.set(tt,ut)},this.setSize=function(b,X,ct=!0){if(Pt.isPresenting){Ee("WebGLRenderer: Can't change size while VR device is presenting.");return}tt=b,ut=X,e.width=Math.floor(b*ft),e.height=Math.floor(X*ft),ct===!0&&(e.style.width=b+"px",e.style.height=X+"px"),U!==null&&U.setSize(e.width,e.height),this.setViewport(0,0,b,X)},this.getDrawingBufferSize=function(b){return b.set(tt*ft,ut*ft).floor()},this.setDrawingBufferSize=function(b,X,ct){tt=b,ut=X,ft=ct,e.width=Math.floor(b*ct),e.height=Math.floor(X*ct),U!==null&&U.setSize(e.width,e.height),this.setViewport(0,0,b,X)},this.setEffects=function(b){if(M===Nn){Ae("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let X=0;X<b.length;X++)if(b[X].isOutputPass===!0){Ee("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}U.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(W)},this.getViewport=function(b){return b.copy(J)},this.setViewport=function(b,X,ct,ot){b.isVector4?J.set(b.x,b.y,b.z,b.w):J.set(b,X,ct,ot),Mt.viewport(W.copy(J).multiplyScalar(Ft()).round())},this.getScissor=function(b){return b.copy(q)},this.setScissor=function(b,X,ct,ot){b.isVector4?q.set(b.x,b.y,b.z,b.w):q.set(b,X,ct,ot),Mt.scissor(Z.copy(q).multiplyScalar(Ft()).round())},this.getScissorTest=function(){return at},this.setScissorTest=function(b){Mt.setScissorTest(at=b)},this.setOpaqueSort=function(b){bt=b},this.setTransparentSort=function(b){qt=b},this.getClearColor=function(b){return b.copy(zt.getClearColor())},this.setClearColor=function(){zt.setClearColor(...arguments)},this.getClearAlpha=function(){return zt.getClearAlpha()},this.setClearAlpha=function(){zt.setClearAlpha(...arguments)},this.clear=function(b=!0,X=!0,ct=!0){let ot=0;if(b){let rt=!1;if(k!==null){let Bt=k.texture.format;rt=_.has(Bt)}if(rt){let Bt=k.texture.type,ne=d.has(Bt),it=zt.getClearColor(),vt=zt.getClearAlpha(),Rt=it.r,Vt=it.g,ie=it.b;ne?(x[0]=Rt,x[1]=Vt,x[2]=ie,x[3]=vt,z.clearBufferuiv(z.COLOR,0,x)):(S[0]=Rt,S[1]=Vt,S[2]=ie,S[3]=vt,z.clearBufferiv(z.COLOR,0,S))}else ot|=z.COLOR_BUFFER_BIT}X&&(ot|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ct&&(ot|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ot!==0&&z.clear(ot)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),K=b},this.dispose=function(){e.removeEventListener("webglcontextlost",me,!1),e.removeEventListener("webglcontextrestored",le,!1),e.removeEventListener("webglcontextcreationerror",re,!1),U!==null&&U.dispose(),zt.dispose(),It.dispose(),ht.dispose(),Qt.dispose(),Ut.dispose(),I.dispose(),Et.dispose(),Q.dispose(),ee.dispose(),Jt.dispose(),gt.dispose(),Pt.dispose(),Pt.removeEventListener("sessionstart",Ts),Pt.removeEventListener("sessionend",Ln),Dn.stop()};function me(b){b.preventDefault(),dh("WebGLRenderer: Context Lost."),$=!0}function le(){dh("WebGLRenderer: Context Restored."),$=!1;let b=wt.autoReset,X=kt.enabled,ct=kt.autoUpdate,ot=kt.needsUpdate,rt=kt.type;ge(),wt.autoReset=b,kt.enabled=X,kt.autoUpdate=ct,kt.needsUpdate=ot,kt.type=rt}function re(b){Ae("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Ce(b){let X=b.target;X.removeEventListener("dispose",Ce),qe(X)}function qe(b){pn(b),Ut.remove(b)}function pn(b){let X=Ut.get(b).programs;X!==void 0&&(X.forEach(function(ct){gt.releaseProgram(ct)}),(b.isShaderMaterial||b.isNodeMaterial)&&gt.releaseShaderCache(b))}this.renderBufferDirect=function(b,X,ct,ot,rt,Bt){X===null&&(X=ve);let ne=rt.isMesh&&rt.matrixWorld.determinantAffine()<0,it=Nt(b,X,ct,ot,rt);Mt.setMaterial(ot,ne);let vt=ct.index,Rt=1;if(ot.wireframe===!0){if(vt=Q.getWireframeAttribute(ct),vt===void 0)return;Rt=2}let Vt=ct.drawRange,ie=ct.attributes.position,Ht=Vt.start*Rt,E=(Vt.start+Vt.count)*Rt;Bt!==null&&(Ht=Math.max(Ht,Bt.start*Rt),E=Math.min(E,(Bt.start+Bt.count)*Rt)),vt!==null?(Ht=Math.max(Ht,0),E=Math.min(E,vt.count)):ie!=null&&(Ht=Math.max(Ht,0),E=Math.min(E,ie.count));let G=E-Ht;if(G<0||G===1/0)return;ee.setup(rt,ot,it,ct,vt);let st,mt=yt;if(vt!==null&&(st=T.get(vt),mt=Lt,mt.setIndex(st)),rt.isMesh)ot.wireframe===!0?(Mt.setLineWidth(ot.wireframeLinewidth*Ft()),mt.setMode(z.LINES)):mt.setMode(z.TRIANGLES);else if(rt.isLine){let pt=ot.linewidth;pt===void 0&&(pt=1),Mt.setLineWidth(pt*Ft()),rt.isLineSegments?mt.setMode(z.LINES):rt.isLineLoop?mt.setMode(z.LINE_LOOP):mt.setMode(z.LINE_STRIP)}else rt.isPoints?mt.setMode(z.POINTS):rt.isSprite&&mt.setMode(z.TRIANGLES);if(rt.isBatchedMesh)if(Dt.get("WEBGL_multi_draw"))mt.renderMultiDraw(rt._multiDrawStarts,rt._multiDrawCounts,rt._multiDrawCount);else{let pt=rt._multiDrawStarts,nt=rt._multiDrawCounts,$t=rt._multiDrawCount,Kt=vt?T.get(vt).bytesPerElement:1,de=Ut.get(ot).currentProgram.getUniforms();for(let ce=0;ce<$t;ce++)de.setValue(z,"_gl_DrawID",ce),mt.render(pt[ce]/Kt,nt[ce])}else if(rt.isInstancedMesh)mt.renderInstances(Ht,G,rt.count);else if(ct.isInstancedBufferGeometry){let pt=ct._maxInstanceCount!==void 0?ct._maxInstanceCount:1/0,nt=Math.min(ct.instanceCount,pt);mt.renderInstances(Ht,G,nt)}else mt.render(Ht,G)};function $s(b,X,ct,ot){K!==null&&b.isNodeMaterial&&K.setObject(ot,b),Zt===!0&&xt.setState(b,ct,!1),b.transparent===!0&&b.side===$e&&b.forceSinglePass===!1?(b.side=hn,b.needsUpdate=!0,_i(b,X,ot),b.side=vs,b.needsUpdate=!0,_i(b,X,ot),b.side=$e):_i(b,X,ot)}this.compile=function(b,X,ct=null){ct===null&&(ct=b),K!==null&&K.renderStart(b,X,ct),w=ht.get(ct),w.init(X),v.push(w),ct.traverseVisible(function(rt){rt.isLight&&rt.layers.test(X.layers)&&(w.pushLight(rt),rt.castShadow&&w.pushShadow(rt))}),b!==ct&&b.traverseVisible(function(rt){rt.isLight&&rt.layers.test(X.layers)&&(w.pushLight(rt),rt.castShadow&&w.pushShadow(rt))}),w.setupLights(),K!==null&&K.updateLights(w.state.lightsArray),te=this.localClippingEnabled,Zt=xt.init(this.clippingPlanes,te),Zt===!0&&xt.setGlobalState(this.clippingPlanes,X),K!==null&&kt.render(w.state.shadowsArray,ct,X);let ot=new Set;return b.traverse(function(rt){if(!(rt.isMesh||rt.isPoints||rt.isLine||rt.isSprite))return;let Bt=rt.material;if(Bt)if(Array.isArray(Bt))for(let ne=0;ne<Bt.length;ne++){let it=Bt[ne];$s(it,ct,X,rt),ot.add(it)}else $s(Bt,ct,X,rt),ot.add(Bt)}),w=v.pop(),K!==null&&K.renderEnd(),ot},this.compileAsync=function(b,X,ct=null){let ot=this.compile(b,X,ct);return new Promise(rt=>{function Bt(){if(ot.forEach(function(ne){let vt=Ut.get(ne).currentProgram;(vt===void 0||vt.isReady())&&ot.delete(ne)}),ot.size===0){rt(b);return}setTimeout(Bt,10)}Dt.get("KHR_parallel_shader_compile")!==null?Bt():setTimeout(Bt,10)})};let is=null;function Zs(b){is&&is(b)}function Ts(){Dn.stop()}function Ln(){Dn.start()}let Dn=new nd;Dn.setAnimationLoop(Zs),typeof self<"u"&&Dn.setContext(self),this.setAnimationLoop=function(b){is=b,Pt.setAnimationLoop(b),b===null?Dn.stop():Dn.start()},Pt.addEventListener("sessionstart",Ts),Pt.addEventListener("sessionend",Ln),this.render=function(b,X){if(X!==void 0&&X.isCamera!==!0){Ae("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if($===!0)return;K!==null&&K.renderStart(b,X);let ct=Pt.enabled===!0&&Pt.isPresenting===!0,ot=U!==null&&(k===null||ct)&&U.begin(P,k);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),Pt.enabled===!0&&Pt.isPresenting===!0&&(U===null||U.isCompositing()===!1)&&(Pt.cameraAutoUpdate===!0&&Pt.updateCamera(X),X=Pt.getCamera()),b.isScene===!0&&b.onBeforeRender(P,b,X,k),w=ht.get(b,v.length),w.init(X),w.state.textureUnits=Qt.getTextureUnits(),v.push(w),ue.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),X.isArrayCamera?Yt.setFromArrayCamera(X):_t.setFromProjectionMatrix(ue,ei,X.reversedDepth),te=this.localClippingEnabled,Zt=xt.init(this.clippingPlanes,te),R=It.get(b,g.length),R.init(),g.push(R),this.info.render.frame++,Pt.enabled===!0&&Pt.isPresenting===!0){let ne=P.xr.getDepthSensingMesh();ne!==null&&ss(ne,X,-1/0,P.sortObjects)}ss(b,X,0,P.sortObjects),R.finish(),K!==null&&K.updateLights(w.state.lightsArray),P.sortObjects===!0&&R.sort(bt,qt),At=Pt.enabled===!1||Pt.isPresenting===!1||Pt.hasDepthSensing()===!1,At&&zt.addToRenderList(R,b),this.info.autoReset===!0&&this.info.reset(),Zt===!0&&xt.beginShadows();let rt=w.state.shadowsArray;if(kt.render(rt,b,X),Zt===!0&&xt.endShadows(),(ot&&U.hasRenderPass())===!1){let ne=R.opaque,it=R.transmissive;if(w.setupLights(),X.isArrayCamera){let vt=X.cameras;if(it.length>0)for(let Rt=0,Vt=vt.length;Rt<Vt;Rt++){let ie=vt[Rt];gi(ne,it,b,ie)}At&&zt.render(b);for(let Rt=0,Vt=vt.length;Rt<Vt;Rt++){let ie=vt[Rt];rs(R,b,ie,ie.viewport)}}else it.length>0&&gi(ne,it,b,X),At&&zt.render(b),rs(R,b,X)}k!==null&&C===0&&(Qt.updateMultisampleRenderTarget(k),Qt.updateRenderTargetMipmap(k)),ot&&U.end(P),b.isScene===!0&&b.onAfterRender(P,b,X),ee.resetDefaultState(),L=-1,N=null,v.pop(),v.length>0?(w=v[v.length-1],Qt.setTextureUnits(w.state.textureUnits),Zt===!0&&xt.setGlobalState(P.clippingPlanes,w.state.camera)):w=null,g.pop(),g.length>0?R=g[g.length-1]:R=null,K!==null&&K.renderEnd()};function ss(b,X,ct,ot){if(b.visible===!1)return;if(b.layers.test(X.layers)){if(b.isGroup)ct=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(X);else if(b.isLight)w.pushLight(b),b.castShadow&&w.pushShadow(b);else if(b.isSprite){let ne=X.isArrayCamera?Yt:_t;if(!b.frustumCulled||b.intersectsFrustum(ne)){ot&&Te.setFromMatrixPosition(b.matrixWorld).applyMatrix4(ue);let it=Et.update(b),vt=b.material;vt.visible&&R.push(b,it,vt,ct,Te.z,null,X)}}else if(b.isMesh||b.isLine||b.isPoints){let ne=X.isArrayCamera?Yt:_t;if(!b.frustumCulled||b.intersectsFrustum(ne)){let it=Et.update(b),vt=b.material;if(ot&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Te.copy(b.boundingSphere.center)):(it.boundingSphere===null&&it.computeBoundingSphere(),Te.copy(it.boundingSphere.center)),Te.applyMatrix4(b.matrixWorld).applyMatrix4(ue)),Array.isArray(vt)){let Rt=it.groups;for(let Vt=0,ie=Rt.length;Vt<ie;Vt++){let Ht=Rt[Vt],E=vt[Ht.materialIndex];E&&E.visible&&R.push(b,it,E,ct,Te.z,Ht,X)}}else vt.visible&&R.push(b,it,vt,ct,Te.z,null,X)}}}let Bt=b.children;for(let ne=0,it=Bt.length;ne<it;ne++)ss(Bt[ne],X,ct,ot)}function rs(b,X,ct,ot){let{opaque:rt,transmissive:Bt,transparent:ne}=b;w.setupLightsView(ct),Zt===!0&&xt.setGlobalState(P.clippingPlanes,ct),ot&&Mt.viewport(W.copy(ot)),rt.length>0&&Vn(rt,X,ct),Bt.length>0&&Vn(Bt,X,ct),ne.length>0&&Vn(ne,X,ct),Mt.buffers.depth.setTest(!0),Mt.buffers.depth.setMask(!0),Mt.buffers.color.setMask(!0),Mt.setPolygonOffset(!1)}function gi(b,X,ct,ot){if((ct.isScene===!0?ct.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[ot.id]===void 0){let Ht=Dt.has("EXT_color_buffer_half_float")||Dt.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[ot.id]=new Zn(1,1,{generateMipmaps:!0,type:Ht?di:Nn,minFilter:Bs,samples:Math.max(4,Wt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Oe.workingColorSpace})}let Bt=w.state.transmissionRenderTarget[ot.id],ne=ot.viewport||W;Bt.setSize(ne.z*P.transmissionResolutionScale,ne.w*P.transmissionResolutionScale);let it=P.getRenderTarget(),vt=P.getActiveCubeFace(),Rt=P.getActiveMipmapLevel();P.setRenderTarget(Bt),P.getClearColor(O),j=P.getClearAlpha(),j<1&&P.setClearColor(16777215,.5),P.clear(),At&&zt.render(ct);let Vt=P.toneMapping;P.toneMapping=Pi;let ie=ot.viewport;if(ot.viewport!==void 0&&(ot.viewport=void 0),w.setupLightsView(ot),Zt===!0&&xt.setGlobalState(P.clippingPlanes,ot),Vn(b,ct,ot),Qt.updateMultisampleRenderTarget(Bt),Qt.updateRenderTargetMipmap(Bt),Dt.has("WEBGL_multisampled_render_to_texture")===!1){let Ht=!1;for(let E=0,G=X.length;E<G;E++){let st=X[E],{object:mt,geometry:pt,material:nt,group:$t}=st;if(nt.side===$e&&mt.layers.test(ot.layers)){let Kt=nt.side;nt.side=hn,nt.needsUpdate=!0,Qn(mt,ct,ot,pt,nt,$t),nt.side=Kt,nt.needsUpdate=!0,Ht=!0}}Ht===!0&&(Qt.updateMultisampleRenderTarget(Bt),Qt.updateRenderTargetMipmap(Bt))}P.setRenderTarget(it,vt,Rt),P.setClearColor(O,j),ie!==void 0&&(ot.viewport=ie),P.toneMapping=Vt}function Vn(b,X,ct){let ot=X.isScene===!0?X.overrideMaterial:null;for(let rt=0,Bt=b.length;rt<Bt;rt++){let ne=b[rt],{object:it,geometry:vt,group:Rt}=ne,Vt=ne.material;Vt.allowOverride===!0&&ot!==null&&(Vt=ot),it.layers.test(ct.layers)&&Qn(it,X,ct,vt,Vt,Rt)}}function Qn(b,X,ct,ot,rt,Bt){K!==null&&rt.isNodeMaterial&&K.setObject(b,rt),b.onBeforeRender(P,X,ct,ot,rt,Bt),b.modelViewMatrix.multiplyMatrices(ct.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),rt.onBeforeRender(P,X,ct,ot,b,Bt),rt.transparent===!0&&rt.side===$e&&rt.forceSinglePass===!1?(rt.side=hn,rt.needsUpdate=!0,P.renderBufferDirect(ct,X,ot,rt,b,Bt),rt.side=vs,rt.needsUpdate=!0,P.renderBufferDirect(ct,X,ot,rt,b,Bt),rt.side=$e):P.renderBufferDirect(ct,X,ot,rt,b,Bt),b.onAfterRender(P,X,ct,ot,rt,Bt)}function Oi(b){let X=0;for(let ct of b)ct.texture!==null&&X++;return X}function _i(b,X,ct){X.isScene!==!0&&(X=ve);let ot=Ut.get(b),rt=w.state.lights,Bt=w.state.shadowsArray,ne=rt.state.version,it=gt.getParameters(b,rt.state,Bt,X,ct,w.state.lightProbeGridArray),vt=gt.getProgramCacheKey(it),Rt=ot.programs;ot.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?X.environment:null,ot.fog=X.fog;let Vt=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;ot.envMap=I.get(b.envMap||ot.environment,Vt),ot.envMapRotation=ot.environment!==null&&b.envMap===null?X.environmentRotation:b.envMapRotation,Rt===void 0&&(b.addEventListener("dispose",Ce),Rt=new Map,ot.programs=Rt,ot.programVariants=new Map);let ie=Rt.get(vt);if(ie!==void 0){if(ot.currentProgram===ie&&ot.lightsStateVersion===ne)return dt(b,it),ie}else it.uniforms=gt.getUniforms(b),K!==null&&b.isNodeMaterial&&K.build(b,ct,it),b.onBeforeCompile(it,P),ie=gt.acquireProgram(it,vt),Rt.set(vt,ie),ot.uniforms=it.uniforms;let Ht=ot.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Ht.clippingPlanes=xt.uniform),dt(b,it),ot.needsLights=fe(b),ot.lightsStateVersion=ne,ot.needsLights&&(Ht.ambientLightColor.value=rt.state.ambient,Ht.sunLights.value=rt.state.sun,Ht.sunLightShadows.value=rt.state.sunShadow,Ht.directionalLights.value=rt.state.directional,Ht.directionalLightShadows.value=rt.state.directionalShadow,Ht.spotLights.value=rt.state.spot,Ht.spotLightShadows.value=rt.state.spotShadow,Ht.rectAreaLights.value=rt.state.rectArea,Ht.ltc_1.value=rt.state.rectAreaLTC1,Ht.ltc_2.value=rt.state.rectAreaLTC2,Ht.pointLights.value=rt.state.point,Ht.pointLightShadows.value=rt.state.pointShadow,Ht.hemisphereLights.value=rt.state.hemi,Ht.sunShadowMatrix.value=rt.state.sunShadowMatrix,Ht.sunShadowCascade.value=rt.state.sunShadowCascade,Ht.directionalShadowMatrix.value=rt.state.directionalShadowMatrix,Ht.spotLightMatrix.value=rt.state.spotLightMatrix,Ht.spotLightMap.value=rt.state.spotLightMap,Ht.pointShadowMatrix.value=rt.state.pointShadowMatrix),ot.numLightProbeGrids=Oi(w.state.lightProbeGridArray),ot.currentProgram=ie,ot.uniformsList=null,ie}function B(b,X,ct,ot,rt){let Bt=Ut.get(b),ne=Bt.currentProgram.id+","+ot+","+rt,it=Bt.programVariants.get(ne);return it===void 0?(it=_i(b,X,ct),Bt.programVariants.set(ne,it)):(Bt.currentProgram=it,Bt.uniformsList=null,Bt.outputColorSpace=ot,Bt.toneMapping=rt),it}function et(b){if(b.uniformsList===null){let X=b.currentProgram.getUniforms();b.uniformsList=Pr.seqWithValue(X.seq,b.uniforms)}return b.uniformsList}function dt(b,X){let ct=Ut.get(b);ct.outputColorSpace=X.outputColorSpace,ct.batching=X.batching,ct.batchingColor=X.batchingColor,ct.instancing=X.instancing,ct.instancingColor=X.instancingColor,ct.instancingMorph=X.instancingMorph,ct.skinning=X.skinning,ct.morphTargets=X.morphTargets,ct.morphNormals=X.morphNormals,ct.morphColors=X.morphColors,ct.morphTargetsCount=X.morphTargetsCount,ct.numClippingPlanes=X.numClippingPlanes,ct.numIntersection=X.numClipIntersection,ct.vertexAlphas=X.vertexAlphas,ct.vertexTangents=X.vertexTangents,ct.toneMapping=X.toneMapping}function Nt(b,X,ct,ot,rt){X.isScene!==!0&&(X=ve),Qt.resetTextureUnits();let Bt=X.fog,ne=ot.isMeshStandardMaterial||ot.isMeshLambertMaterial||ot.isMeshPhongMaterial?X.environment:null,it=k===null?P.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:Oe.workingColorSpace,vt=ot.isMeshStandardMaterial||ot.isMeshLambertMaterial&&!ot.envMap||ot.isMeshPhongMaterial&&!ot.envMap,Rt=I.get(ot.envMap||ne,vt),Vt=ot.vertexColors===!0&&!!ct.attributes.color&&ct.attributes.color.itemSize===4,ie=!!ct.attributes.tangent&&(!!ot.normalMap||ot.anisotropy>0),Ht=!!ct.morphAttributes.position,E=!!ct.morphAttributes.normal,G=!!ct.morphAttributes.color,st=Pi;ot.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(st=P.toneMapping);let mt=ct.morphAttributes.position||ct.morphAttributes.normal||ct.morphAttributes.color,pt=mt!==void 0?mt.length:0,nt=Ut.get(ot),$t=w.state.lights;if(Zt===!0&&(te===!0||b!==N)){let He=b===N&&ot.id===L;xt.setState(ot,b,He)}let Kt=!1,de=!1;ot.version===nt.__version?nt.needsLights&&nt.lightsStateVersion!==$t.state.version||rt.isBatchedMesh&&nt.batching===!1||!rt.isBatchedMesh&&nt.batching===!0||rt.isBatchedMesh&&nt.batchingColor===!0&&rt._colorsTexture===null||rt.isBatchedMesh&&nt.batchingColor===!1&&rt._colorsTexture!==null||rt.isInstancedMesh&&nt.instancing===!1||!rt.isInstancedMesh&&nt.instancing===!0||rt.isSkinnedMesh&&nt.skinning===!1||!rt.isSkinnedMesh&&nt.skinning===!0||rt.isInstancedMesh&&nt.instancingColor===!0&&rt.instanceColor===null||rt.isInstancedMesh&&nt.instancingColor===!1&&rt.instanceColor!==null||rt.isInstancedMesh&&nt.instancingMorph===!0&&rt.morphTexture===null||rt.isInstancedMesh&&nt.instancingMorph===!1&&rt.morphTexture!==null||nt.envMap!==Rt||ot.fog===!0&&nt.fog!==Bt||nt.numClippingPlanes!==void 0&&(nt.numClippingPlanes!==xt.numPlanes||nt.numIntersection!==xt.numIntersection)||nt.vertexAlphas!==Vt||nt.vertexTangents!==ie||nt.morphTargets!==Ht||nt.morphNormals!==E||nt.morphColors!==G||nt.morphTargetsCount!==pt||nt.numLightProbeGrids!==Oi(w.state.lightProbeGridArray)?Kt=!0:(nt.outputColorSpace!==it||nt.toneMapping!==st)&&(de=!0):(Kt=!0,nt.__version=ot.version);let ce=nt.currentProgram;(Kt===!0||de===!0)&&(ce=de===!0?B(ot,X,rt,it,st):_i(ot,X,rt),K&&ot.isNodeMaterial&&K.onUpdateProgram(ot,ce,nt));let se=!1,_e=!1,De=!1,Re=ce.getUniforms(),Ze=nt.uniforms;if(Mt.useProgram(ce.program)&&(se=!0,_e=!0,De=!0),ot.id!==L&&(L=ot.id,_e=!0),se||N!==b){Mt.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),Re.setValue(z,"projectionMatrix",b.projectionMatrix),Re.setValue(z,"viewMatrix",b.matrixWorldInverse);let Ke=Re.map.cameraPosition;Ke!==void 0&&Ke.setValue(z,be.setFromMatrixPosition(b.matrixWorld)),Wt.logarithmicDepthBuffer&&Re.setValue(z,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(ot.isMeshPhongMaterial||ot.isMeshToonMaterial||ot.isMeshLambertMaterial||ot.isMeshBasicMaterial||ot.isMeshStandardMaterial||ot.isShaderMaterial)&&Re.setValue(z,"isOrthographic",b.isOrthographicCamera===!0),N!==b&&(N=b,_e=!0,De=!0)}if(nt.needsLights&&($t.state.sunShadowMap.length>0&&Re.setValue(z,"sunShadowMap",$t.state.sunShadowMap,Qt),$t.state.directionalShadowMap.length>0&&Re.setValue(z,"directionalShadowMap",$t.state.directionalShadowMap,Qt),$t.state.spotShadowMap.length>0&&Re.setValue(z,"spotShadowMap",$t.state.spotShadowMap,Qt),$t.state.pointShadowMap.length>0&&Re.setValue(z,"pointShadowMap",$t.state.pointShadowMap,Qt)),rt.isSkinnedMesh){Re.setOptional(z,rt,"bindMatrix"),Re.setOptional(z,rt,"bindMatrixInverse");let He=rt.skeleton;He&&(He.boneTexture===null&&He.computeBoneTexture(),Re.setValue(z,"boneTexture",He.boneTexture,Qt))}rt.isBatchedMesh&&(Re.setOptional(z,rt,"batchingTexture"),Re.setValue(z,"batchingTexture",rt._matricesTexture,Qt),Re.setOptional(z,rt,"batchingIdTexture"),Re.setValue(z,"batchingIdTexture",rt._indirectTexture,Qt),Re.setOptional(z,rt,"batchingColorTexture"),rt._colorsTexture!==null&&Re.setValue(z,"batchingColorTexture",rt._colorsTexture,Qt));let mn=ct.morphAttributes;if((mn.position!==void 0||mn.normal!==void 0||mn.color!==void 0)&&H.update(rt,ct,ce),(_e||nt.receiveShadow!==rt.receiveShadow)&&(nt.receiveShadow=rt.receiveShadow,Re.setValue(z,"receiveShadow",rt.receiveShadow)),(ot.isMeshStandardMaterial||ot.isMeshLambertMaterial||ot.isMeshPhongMaterial)&&ot.envMap===null&&X.environment!==null&&(Ze.envMapIntensity.value=X.environmentIntensity),Ze.dfgLUT!==void 0&&(Ze.dfgLUT.value=px()),_e){if(Re.setValue(z,"toneMappingExposure",P.toneMappingExposure),nt.needsLights&&Ot(Ze,De),Bt&&ot.fog===!0&&Tt.refreshFogUniforms(Ze,Bt),Tt.refreshMaterialUniforms(Ze,ot,ft,ut,w.state.transmissionRenderTarget[b.id]),nt.needsLights&&nt.numLightProbeGrids>0){let He=y,Ke=0;for(let Hn of w.state.lightProbeGridArray)Hn.texture!==null&&(He.textures[Ke]=Hn.texture,He.min[Ke]=Hn.boundingBox.min,He.max[Ke]=Hn.boundingBox.max,He.resolution[Ke]=Hn.resolution,He.intensity[Ke]=Hn.intensity,Ke++);for(let Hn in He)He[Hn].length=Ke;Ze.probesSH.value=He.textures,Ze.probesMin.value=He.min,Ze.probesMax.value=He.max,Ze.probesResolution.value=He.resolution,Ze.probesIntensity.value=He.intensity}Pr.upload(z,et(nt),Ze,Qt)}if(ot.isShaderMaterial&&ot.uniformsNeedUpdate===!0&&(Pr.upload(z,et(nt),Ze,Qt),ot.uniformsNeedUpdate=!1),ot.isSpriteMaterial&&Re.setValue(z,"center",rt.center),Re.setValue(z,"modelViewMatrix",rt.modelViewMatrix),Re.setValue(z,"normalMatrix",rt.normalMatrix),Re.setValue(z,"modelMatrix",rt.matrixWorld),ot.uniformsGroups!==void 0){let He=ot.uniformsGroups;for(let Ke=0,Hn=He.length;Ke<Hn;Ke++){let qa=He[Ke];Jt.update(qa,ce),Jt.bind(qa,ce)}}return ce}function Ot(b,X){b.ambientLightColor.needsUpdate=X,b.sunLights.needsUpdate=X,b.sunLightShadows.needsUpdate=X,b.directionalLights.needsUpdate=X,b.directionalLightShadows.needsUpdate=X,b.pointLights.needsUpdate=X,b.pointLightShadows.needsUpdate=X,b.spotLights.needsUpdate=X,b.spotLightShadows.needsUpdate=X,b.rectAreaLights.needsUpdate=X,b.hemisphereLights.needsUpdate=X}function fe(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return D},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(b,X,ct){let ot=Ut.get(b);ot.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,ot.__autoAllocateDepthBuffer===!1&&(ot.__useRenderToTexture=!1),Ut.get(b.texture).__webglTexture=X,Ut.get(b.depthTexture).__webglTexture=ot.__autoAllocateDepthBuffer?void 0:ct,ot.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,X){let ct=Ut.get(b);ct.__webglFramebuffer=X,ct.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(b,X=0,ct=0){k=b,D=X,C=ct;let ot=null,rt=!1,Bt=!1;if(b){let it=Ut.get(b);if(it.__useDefaultFramebuffer!==void 0){Mt.bindFramebuffer(z.FRAMEBUFFER,it.__webglFramebuffer),W.copy(b.viewport),Z.copy(b.scissor),lt=b.scissorTest,Mt.viewport(W),Mt.scissor(Z),Mt.setScissorTest(lt),L=-1;return}else if(it.__webglFramebuffer===void 0)Qt.setupRenderTarget(b);else if(it.__hasExternalTextures)Qt.rebindTextures(b,Ut.get(b.texture).__webglTexture,Ut.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let Vt=b.depthTexture;if(it.__boundDepthTexture!==Vt){if(Vt!==null&&Ut.has(Vt)&&(b.width!==Vt.image.width||b.height!==Vt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Qt.setupDepthRenderbuffer(b)}}let vt=b.texture;(vt.isData3DTexture||vt.isDataArrayTexture||vt.isCompressedArrayTexture)&&(Bt=!0);let Rt=Ut.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Rt[X])?ot=Rt[X][ct]:ot=Rt[X],rt=!0):b.samples>0&&Qt.useMultisampledRTT(b)===!1?ot=Ut.get(b).__webglMultisampledFramebuffer:Array.isArray(Rt)?ot=Rt[ct]:ot=Rt,W.copy(b.viewport),Z.copy(b.scissor),lt=b.scissorTest}else W.copy(J).multiplyScalar(ft).round(),Z.copy(q).multiplyScalar(ft).round(),lt=at;if(ct!==0&&(ot=A),Mt.bindFramebuffer(z.FRAMEBUFFER,ot)&&Mt.drawBuffers(b,ot),Mt.viewport(W),Mt.scissor(Z),Mt.setScissorTest(lt),rt){let it=Ut.get(b.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+X,it.__webglTexture,ct)}else if(Bt){let it=X;for(let vt=0;vt<b.textures.length;vt++){let Rt=Ut.get(b.textures[vt]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+vt,Rt.__webglTexture,ct,it)}}else if(b!==null&&ct!==0){let it=Ut.get(b.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,it.__webglTexture,ct)}L=-1};function Fe(b){let X=Ut.get(b);return(X.__readFormat!==b.format||X.__readType!==b.type)&&(X.__readFormat=b.format,X.__readType=b.type,X.__formatReadable=Wt.textureFormatReadable(b.format),X.__typeReadable=Wt.textureTypeReadable(b.type)),X}this.readRenderTargetPixels=function(b,X,ct,ot,rt,Bt,ne,it=0){if(!(b&&b.isWebGLRenderTarget)){Ae("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let vt=Ut.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&ne!==void 0&&(vt=vt[ne]),Array.isArray(vt)&&(vt=vt[0]),vt){let Rt=Mt.getBoundFramebuffer(z.READ_FRAMEBUFFER);Mt.bindFramebuffer(z.READ_FRAMEBUFFER,vt);try{let Vt=b.textures[it],ie=Vt.format,Ht=Vt.type;b.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+it);let E=Fe(Vt);if(E.__formatReadable===!1){Ae("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(E.__typeReadable===!1){Ae("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=b.width-ot&&ct>=0&&ct<=b.height-rt&&z.readPixels(X,ct,ot,rt,Gt.convert(ie),Gt.convert(Ht),Bt)}finally{Mt.bindFramebuffer(z.READ_FRAMEBUFFER,Rt)}}},this.readRenderTargetPixelsAsync=async function(b,X,ct,ot,rt,Bt,ne,it=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let vt=Ut.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&ne!==void 0&&(vt=vt[ne]),Array.isArray(vt)&&(vt=vt[0]),vt)if(X>=0&&X<=b.width-ot&&ct>=0&&ct<=b.height-rt){let Rt=Mt.getBoundFramebuffer(z.READ_FRAMEBUFFER);Mt.bindFramebuffer(z.READ_FRAMEBUFFER,vt);let Vt=b.textures[it],ie=Vt.format,Ht=Vt.type;b.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+it);let E=Fe(Vt);if(E.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(E.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let G=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,G),z.bufferData(z.PIXEL_PACK_BUFFER,Bt.byteLength,z.STREAM_READ),z.readPixels(X,ct,ot,rt,Gt.convert(ie),Gt.convert(Ht),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),Mt.bindFramebuffer(z.READ_FRAMEBUFFER,Rt);let st=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await bf(z,st,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,G),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,Bt),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(G),z.deleteSync(st),Bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,X=null,ct=0){let ot=Math.pow(2,-ct),rt=Math.floor(b.image.width*ot),Bt=Math.floor(b.image.height*ot),ne=X!==null?X.x:0,it=X!==null?X.y:0;Qt.setTexture2D(b,0),Mt.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,ct,0,0,ne,it,rt,Bt),Mt.unbindTexture()},this.copyTextureToTexture=function(b,X,ct=null,ot=null,rt=0,Bt=0){let ne,it,vt,Rt,Vt,ie,Ht,E,G,st=b.isCompressedTexture?b.mipmaps[Bt]:b.image;if(ct!==null)ne=ct.max.x-ct.min.x,it=ct.max.y-ct.min.y,vt=ct.isBox3?ct.max.z-ct.min.z:1,Rt=ct.min.x,Vt=ct.min.y,ie=ct.isBox3?ct.min.z:0;else{let Re=Math.pow(2,-rt);ne=Math.floor(b.width*Re),it=Math.floor(b.height*Re),b.isDataArrayTexture?vt=st.depth:b.isData3DTexture?vt=Math.floor(st.depth*Re):vt=1,Rt=0,Vt=0,ie=0}ot!==null?(Ht=ot.x,E=ot.y,G=ot.z):(Ht=0,E=0,G=0);let mt=Gt.convert(X.format),pt=Gt.convert(X.type),nt;X.isData3DTexture?(Qt.setTexture3D(X,0),nt=z.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(Qt.setTexture2DArray(X,0),nt=z.TEXTURE_2D_ARRAY):(Qt.setTexture2D(X,0),nt=z.TEXTURE_2D),Mt.activeTexture(z.TEXTURE0),Mt.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,X.flipY),Mt.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),Mt.pixelStorei(z.UNPACK_ALIGNMENT,X.unpackAlignment);let $t=Mt.getParameter(z.UNPACK_ROW_LENGTH),Kt=Mt.getParameter(z.UNPACK_IMAGE_HEIGHT),de=Mt.getParameter(z.UNPACK_SKIP_PIXELS),ce=Mt.getParameter(z.UNPACK_SKIP_ROWS),se=Mt.getParameter(z.UNPACK_SKIP_IMAGES);Mt.pixelStorei(z.UNPACK_ROW_LENGTH,st.width),Mt.pixelStorei(z.UNPACK_IMAGE_HEIGHT,st.height),Mt.pixelStorei(z.UNPACK_SKIP_PIXELS,Rt),Mt.pixelStorei(z.UNPACK_SKIP_ROWS,Vt),Mt.pixelStorei(z.UNPACK_SKIP_IMAGES,ie);let _e=b.isDataArrayTexture||b.isData3DTexture,De=X.isDataArrayTexture||X.isData3DTexture;if(b.isDepthTexture){let Re=Ut.get(b),Ze=Ut.get(X),mn=Ut.get(Re.__renderTarget),He=Ut.get(Ze.__renderTarget);Mt.bindFramebuffer(z.READ_FRAMEBUFFER,mn.__webglFramebuffer),Mt.bindFramebuffer(z.DRAW_FRAMEBUFFER,He.__webglFramebuffer);for(let Ke=0;Ke<vt;Ke++)_e&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ut.get(b).__webglTexture,rt,ie+Ke),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ut.get(X).__webglTexture,Bt,G+Ke)),z.blitFramebuffer(Rt,Vt,Rt+ne,Vt+it,Ht,E,Ht+ne,E+it,z.DEPTH_BUFFER_BIT,z.NEAREST);Mt.bindFramebuffer(z.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(rt!==0||b.isRenderTargetTexture||Ut.has(b)){let Re=Ut.get(b),Ze=Ut.get(X);Mt.bindFramebuffer(z.READ_FRAMEBUFFER,F),Mt.bindFramebuffer(z.DRAW_FRAMEBUFFER,V);for(let mn=0;mn<vt;mn++)_e?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Re.__webglTexture,rt,ie+mn):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Re.__webglTexture,rt),De?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ze.__webglTexture,Bt,G+mn):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Ze.__webglTexture,Bt),rt!==0?z.blitFramebuffer(Rt,Vt,Rt+ne,Vt+it,Ht,E,Ht+ne,E+it,z.COLOR_BUFFER_BIT,z.NEAREST):De?z.copyTexSubImage3D(nt,Bt,Ht,E,G+mn,Rt,Vt,ne,it):z.copyTexSubImage2D(nt,Bt,Ht,E,Rt,Vt,ne,it);Mt.bindFramebuffer(z.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else De?b.isDataTexture||b.isData3DTexture?z.texSubImage3D(nt,Bt,Ht,E,G,ne,it,vt,mt,pt,st.data):X.isCompressedArrayTexture?z.compressedTexSubImage3D(nt,Bt,Ht,E,G,st.width,st.height,vt,mt,st.data):z.texSubImage3D(nt,Bt,Ht,E,G,ne,it,vt,mt,pt,st):b.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,Bt,Ht,E,ne,it,mt,pt,st.data):b.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,Bt,Ht,E,st.width,st.height,mt,st.data):z.texSubImage2D(z.TEXTURE_2D,Bt,Ht,E,ne,it,mt,pt,st);Mt.pixelStorei(z.UNPACK_ROW_LENGTH,$t),Mt.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Kt),Mt.pixelStorei(z.UNPACK_SKIP_PIXELS,de),Mt.pixelStorei(z.UNPACK_SKIP_ROWS,ce),Mt.pixelStorei(z.UNPACK_SKIP_IMAGES,se),Bt===0&&X.generateMipmaps===!0&&X.mipmapsAutoUpdate===!0&&z.generateMipmap(nt),Mt.unbindTexture()},this.initRenderTarget=function(b){Ut.get(b).__webglFramebuffer===void 0&&Qt.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Qt.setTextureCube(b,0):b.isData3DTexture?Qt.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Qt.setTexture2DArray(b,0):Qt.setTexture2D(b,0),Mt.unbindTexture()},this.resetState=function(){D=0,C=0,k=null,Mt.reset(),ee.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Oe._getDrawingBufferColorSpace(t),e.unpackColorSpace=Oe._getUnpackColorSpace()}};var dd={type:"change"},Bh={type:"start"},md={type:"end"},Ql=new fs,pd=new qn,mx=Math.cos(70*Xl.DEG2RAD),dn=new Y,Un=2*Math.PI,ke={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Oh=1e-6,tc=class extends Ra{constructor(t,e=null){super(t,e),this.state=ke.NONE,this.target=new Y,this.cursor=new Y,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:xs.ROTATE,MIDDLE:xs.DOLLY,RIGHT:xs.PAN},this.touches={ONE:ys.ROTATE,TWO:ys.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new Y,this._lastQuaternion=new $n,this._lastTargetPosition=new Y,this._quat=new $n().setFromUnitVectors(t.up,new Y(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Er,this._sphericalDelta=new Er,this._scale=1,this._panOffset=new Y,this._rotateStart=new jt,this._rotateEnd=new jt,this._rotateDelta=new jt,this._panStart=new jt,this._panEnd=new jt,this._panDelta=new jt,this._dollyStart=new jt,this._dollyEnd=new jt,this._dollyDelta=new jt,this._dollyDirection=new Y,this._mouse=new jt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=_x.bind(this),this._onPointerDown=gx.bind(this),this._onPointerUp=xx.bind(this),this._onContextMenu=Tx.bind(this),this._onMouseWheel=Mx.bind(this),this._onKeyDown=Sx.bind(this),this._onTouchStart=bx.bind(this),this._onTouchMove=wx.bind(this),this._onMouseDown=yx.bind(this),this._onMouseMove=vx.bind(this),this._interceptControlDown=Ax.bind(this),this._interceptControlUp=Ex.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=ke.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(dd),this.update(),this.state=ke.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;dn.copy(e).sub(this.target),dn.applyQuaternion(this._quat),this._spherical.setFromVector3(dn),this.autoRotate&&this.state===ke.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Un:n>Math.PI&&(n-=Un),s<-Math.PI?s+=Un:s>Math.PI&&(s-=Un),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(dn.setFromSpherical(this._spherical),dn.applyQuaternion(this._quatInverse),e.copy(this.target).add(dn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=dn.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let o=new Y(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let h=new Y(this._mouse.x,this._mouse.y,0);h.unproject(this.object),this.object.position.sub(h).add(o),this.object.updateMatrixWorld(),a=dn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Ql.origin.copy(this.object.position),Ql.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Ql.direction))<mx?this.object.lookAt(this.target):(pd.setFromNormalAndCoplanarPoint(this.object.up,this.target),Ql.intersectPlane(pd,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Oh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Oh||this._lastTargetPosition.distanceToSquared(this.target)>Oh?(this.dispatchEvent(dd),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Un/60*this.autoRotateSpeed*t:Un/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){dn.setFromMatrixColumn(e,0),dn.multiplyScalar(-t),this._panOffset.add(dn)}_panUp(t,e){this.screenSpacePanning===!0?dn.setFromMatrixColumn(e,1):(dn.setFromMatrixColumn(e,0),dn.crossVectors(this.object.up,dn)),dn.multiplyScalar(t),this._panOffset.add(dn)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;dn.copy(s).sub(this.target);let r=dn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,a=n.width,o=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Un*this._rotateDelta.x/e.clientHeight),this._rotateUp(Un*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Un*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Un*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Un*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Un*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Un*this._rotateDelta.x/e.clientHeight),this._rotateUp(Un*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new jt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function gx(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function _x(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function xx(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(md),this.state=ke.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function yx(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case xs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=ke.DOLLY;break;case xs.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ke.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ke.ROTATE}break;case xs.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ke.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ke.PAN}break;default:this.state=ke.NONE}this.state!==ke.NONE&&this.dispatchEvent(Bh)}function vx(i){switch(this.state){case ke.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case ke.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case ke.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Mx(i){this.enabled===!1||this.enableZoom===!1||this.state!==ke.NONE||(i.preventDefault(),this.dispatchEvent(Bh),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(md))}function Sx(i){this.enabled!==!1&&this._handleKeyDown(i)}function bx(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case ys.ROTATE:if(this.enableRotate===!1){this.state=ke.NONE;break}this._handleTouchStartRotate(i),this.state=ke.TOUCH_ROTATE;break;case ys.PAN:if(this.enablePan===!1){this.state=ke.NONE;break}this._handleTouchStartPan(i),this.state=ke.TOUCH_PAN;break;default:this.state=ke.NONE}break;case 2:switch(this.touches.TWO){case ys.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=ke.TOUCH_DOLLY_PAN;break;case ys.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=ke.TOUCH_DOLLY_ROTATE;break;default:this.state=ke.NONE}break;default:this.state=ke.NONE}this.state!==ke.NONE&&this.dispatchEvent(Bh)}function wx(i){switch(this._trackPointer(i),this.state){case ke.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case ke.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case ke.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case ke.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=ke.NONE}}function Tx(i){this.enabled!==!1&&i.preventDefault()}function Ax(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Ex(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function ni(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new Ye;l.morphTargetsRelative=o;let h=0;for(let c=0;c<i.length;++c){let m=i[c],f=0,u=0;if(e!==(m.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in m.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(m.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(o!==m.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in m.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;if(m.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(m.morphAttributes[p]),u++}if(u!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=m.index.count;else if(m.attributes.position!==void 0)p=m.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(h,p,c),h+=p}}if(e){let c=0,m=[];for(let f=0;f<i.length;++f){let u=i[f].index;for(let p=0;p<u.count;++p)m.push(u.getX(p)+c);c+=i[f].attributes.position.count}l.setIndex(m)}for(let c in r){let m=gd(r[c]);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,m)}for(let c in a){let m=a[c][0].length;if(m!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let f=0;f<m;++f){let u=[];for(let M=0;M<a[c].length;++M)u.push(a[c][M][f]);let p=gd(u);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(p)}}}return l}function gd(i){let t,e,n,s=-1,r=0;for(let h=0;h<i.length;++h){let c=i[h];if(t===void 0&&(t=c.array.constructor),t!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=c.itemSize),e!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=c.normalized),n!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let m=c.isInterleavedBufferAttribute?In:c.gpuType;if(s===-1&&(s=m),s!==m)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=c.count*e}let a=new t(r),o=new Yn(a,e,n),l=0;for(let h=0;h<i.length;++h){let c=i[h];if(c.isInterleavedBufferAttribute){let m=l/e;for(let f=0,u=c.count;f<u;f++)for(let p=0;p<e;p++){let M=c.getComponent(f,p);o.setComponent(f+m,p,M)}}else a.set(c.array,l);l+=c.count*e}return s!==void 0&&(o.gpuType=s),o}var Rx=new Float64Array(1),JM=new Int32Array(Rx.buffer);var zh=performance.now(),xd=-1e4,ec=8,_d=0;addEventListener("scroll",()=>{xd=performance.now()},{passive:!0,capture:!0});var yd=new MessageChannel,vd=[],kh=i=>{vd.push(i),yd.port2.postMessage(0)};yd.port1.onmessage=()=>vd.shift()();var Gh=()=>performance.now()-xd<250,Me=()=>performance.now()-zh>ec,Xt=()=>new Promise(i=>{let t=()=>{zh=performance.now(),i()};if(!Gh()||document.hidden){ec=8,kh(t);return}if(performance.now()-zh<ec/2){kh(i);return}requestAnimationFrame(e=>{let n=e-_d;_d=e,ec=n<250?Math.min(20,Math.max(8,n*.35)):8,kh(t)})});var mi=i=>{let t=new pe(i);return[t.r,t.g,t.b]};async function Md(i,t,e,n,s){let r=new t,a=new t,o=[],l=[],h=s?10:18,c=Object.fromEntries(Object.entries({wood:"#b9793f",deck:"#d8b98c",white:"#ffffff",stone:"#e9dfcb",green:"#3f9a4e",blue:"#2f74c4",navy:"#1f5aa5",red:"#d2493a",org:"#f08a2c",yel:"#ffc930",pink:"#f58fae",grass:"#6cc04a",grass2:"#58ad3c",pur:"#8d6bd0",sky:"#4fc3ea",hedge:"#3d7a35",gold:"#d9a441",dark:"#5a4a3f",rub:"#f2b25a",mint:"#6fd0b4"}).map(([y,R])=>[y,mi(R)])),m=mi("#29c3e6"),f=mi("#8deaf2"),u=mi("#3fb8c4"),p=([y,R,w,g,v,U,P],$)=>{let K=U*Math.PI/180,A=Math.cos(K),F=Math.sin(K),V=(J,q)=>[R-e+J*A-q*F,w-n+J*F+q*A],D=(J,q,at,_t)=>{let Yt=q.reduce((Zt,te)=>[Zt[0]+te[0]/q.length,Zt[1]+te[1]/q.length],[0,0]);q.forEach((Zt,te)=>J.cap([Yt,Zt,q[(te+1)%q.length]],at,_t))},C=(J,q,at,_t)=>[V(J-at/2,q-_t/2),V(J+at/2,q-_t/2),V(J+at/2,q+_t/2),V(J-at/2,q+_t/2)],k=(J,q,at,_t,Yt,Zt,te,ue)=>{let be=C(J,q,at,_t);r.ring(be,Yt,Zt,te),r.cap(be,Zt,ue||te)},L=(J,q,at,_t,Yt,Zt)=>r.cap(C(J,q,at,_t),Yt,Zt),N=(J,q,at,_t=at,Yt=h)=>Array.from({length:Yt},(Zt,te)=>V(J+Math.cos(te/Yt*6.283)*at,q+Math.sin(te/Yt*6.283)*_t)),W=(J,q,at,_t,Yt,Zt,te)=>r.cap(N(J,q,at,Zt,te),_t,Yt),Z=(J,q,at,_t,Yt,Zt,te,ue=6)=>{let be=N(J,q,at,at,ue);r.ring(be,_t,Yt,Zt),r.cap(be,Yt,te||Zt)},lt=(J,q,at,_t,Yt,Zt,te=6)=>{let ue=N(J,q,at,at,te),be=V(J,q);ue.forEach((Te,ve)=>{let At=ue[(ve+1)%te],Ft=r.p.length/3,z=(Te[0]+At[0])/2-be[0],Ct=(Te[1]+At[1])/2-be[1],Dt=Math.hypot(z,Ct),Wt=ve%2?1:.88;r.p.push(Te[0],_t,Te[1],At[0],_t,At[1],be[0],Yt,be[1]);for(let Mt=0;Mt<3;Mt++)r.n.push(z/Dt*.6,.8,Ct/Dt*.6),r.c.push(...Zt.map(wt=>wt*Wt)),r.u.push(0,0);r.i.push(Ft,Ft+2,Ft+1)})},O=(J,q,at)=>{lt(J,q,1.05,1.5,2.2,at,6),k(J,q,.14,.14,.3,1.6,c.white)},j=(J,q)=>k(J,q,.6,1.5,.4,.75,c.white),tt=(J,q,at,_t)=>k(J,q,.22,.22,0,at,_t),ut=(J,q,at,_t,Yt,Zt,te=.24)=>{L(J,q-_t/2,at,te,Yt,Zt),L(J,q+_t/2,at,te,Yt,Zt),L(J-at/2,q,te,_t,Yt,Zt),L(J+at/2,q,te,_t,Yt,Zt)},ft=(J,q,at)=>{for(let _t of[-1,1])k(0,_t*q/2,J,.12,.2,.95,at),k(_t*J/2,0,.12,q,.2,.95,at)},bt=(J,q,at)=>{let _t=s?16:28;return Array.from({length:_t},(Yt,Zt)=>{let te=Zt/_t*6.283,ue=1+.16*Math.sin(2*te+$)+.09*Math.sin(3*te+$*2);return V(Math.cos(te)*J/2*ue*at,Math.sin(te)*q/2*ue*at)})},qt=(J,q)=>{let at=J?_t=>N(0,0,g/2*_t,v/2*_t,s?16:28):_t=>bt(g,v,_t);r.ring(at(1.12),0,.42,q),D(r,at(1.12),.42,q),D(a,at(.94),.5,m),D(a,at(.98),.46,f)};if(y==="pool"||y==="poolr"){qt(y==="poolr",y==="poolr"?c.wood:c.deck);let J=Math.max(2,Math.min(s?4:7,Math.round((g+v)/5)));for(let q=0;q<J;q++){let at=(q+.5)/J*6.283+$,_t=Math.cos(at)*g*.58,Yt=Math.sin(at)*v*.58;O(_t,Yt,q%2?c.white:c.org),g>5&&(j(_t+.9,Yt),o.push([...V(Math.cos(at+.4)*(g*.58+2),Math.sin(at+.4)*(v*.58+2)),.62]))}l.push([...V(0,0),1.5])}else if(y==="pond"){qt(0,c.stone),[[.15,.1],[-.2,-.15]].forEach(([J,q],at)=>at||g>5?Z(J*g,q*v,.5,.5,.9,c.stone):lt(J*g,q*v,.5,.5,2.4,c.white,5));for(let J=0;J<3;J++)o.push([...V(Math.cos(J*2.1+$)*(g/2+1.6),Math.sin(J*2.1+$)*(v/2+1.6)),.55])}else if(y==="ten"||y==="bad"){let J=g<v,q=Math.max(g,v),at=Math.min(g,v),_t=(ve,At,Ft,z,Ct,Dt)=>J?L(At,ve,z,Ft,Ct,Dt):L(ve,At,Ft,z,Ct,Dt),Yt=y==="ten"?c.green:$%3?c.mint:c.rub,Zt=y==="ten"?c.blue:$%3?c.navy:c.red;k(0,0,g,v,0,.3,Yt);let te=q*.72,ue=at*.66;_t(0,0,te,ue,.36,Zt);let be=(ve,At,Ft,z)=>_t(ve,At,Ft,z,.42,c.white),Te=Math.min(.26,at*.06);be(0,ue/2,te,Te),be(0,-ue/2,te,Te),be(te/2,0,Te,ue),be(-te/2,0,Te,ue),at>3&&(be(0,ue*.37,te,Te*.8),be(0,-ue*.37,te,Te*.8),be(te*.26,0,Te*.8,ue*.74),be(-te*.26,0,Te*.8,ue*.74),be(0,0,te*.52,Te*.8)),J?k(0,0,ue*1.08,.12,.3,1.05,c.white):k(0,0,.12,ue*1.08,.3,1.05,c.white),y==="ten"&&!s&&ft(g,v,c.hedge)}else if(y==="bas"){let J=g<v,q=Math.max(g,v),at=Math.min(g,v),_t=(Zt,te)=>J?[te,Zt]:[Zt,te],Yt=(Zt,te)=>J?[te,Zt]:[Zt,te];k(0,0,g,v,0,.3,c.mint),L(0,0,...Yt(q*.9,at*.86),.35,c.org),ut(0,0,...Yt(q*.86,at*.8),.42,c.white),L(0,0,...Yt(.22,at*.8),.42,c.white),W(0,0,at*.17,.42,c.white,at*.17,12),W(0,0,at*.13,.46,c.red,at*.13,12);for(let Zt of[-1,1])L(..._t(Zt*q*.35,0),...Yt(q*.16,at*.32),.4,c.red),k(..._t(Zt*q*.44,0),.2,.2,.3,2.3,c.white),k(..._t(Zt*q*.42,0),...Yt(.15,1.3),2,2.9,c.white)}else if(y==="foot"){k(0,0,g,v,0,.3,c.grass2);let J=g<v,q=Math.max(g,v),at=Math.min(g,v);for(let _t=0;_t<6;_t+=2){let Yt=-q/2+(_t+.5)*q/6;J?L(0,Yt,g,q/6,.34,c.grass):L(Yt,0,q/6,v,.34,c.grass)}ut(0,0,g*.92,v*.9,.4,c.white,.28),J?L(0,0,g*.92,.28,.4,c.white):L(0,0,.28,v*.9,.4,c.white),W(0,0,at*.17,.4,c.white,at*.17,14),W(0,0,at*.13,.44,c.grass2,at*.13,14);for(let _t of[-1,1])J?k(0,_t*q*.46,at*.3,.3,.3,1.5,c.white):k(_t*q*.46,0,.3,at*.3,.3,1.5,c.white);s||ft(g,v,c.hedge)}else if(y==="play"){let J=Math.min(g,v);D(r,bt(g,v,1),.3,c.rub),D(r,bt(g,v,.66),.36,c.sky),W(-g*.24,v*.2,J*.16,.42,c.pink,J*.16,8),W(g*.25,-v*.2,J*.14,.42,c.yel,J*.14,8);let q=Math.min(1.25,Math.max(.7,J/7));for(let _t of[-1,1])Z(_t*1.3*q,0,.75*q,.3,2.4*q,_t<0?c.red:c.yel),lt(_t*1.3*q,0,1.05*q,2.4*q,3.7*q,_t<0?c.blue:c.red);k(0,0,2.2*q,.5*q,1.5*q,1.9*q,c.wood);let at=[V(1.6*q,.6*q),V(1*q,.6*q),V(1*q,3*q),V(1.6*q,3*q)];r.quad([at[0][0],1.9*q,at[0][1]],[at[1][0],1.9*q,at[1][1]],[at[2][0],.4,at[2][1]],[at[3][0],.4,at[3][1]],[0,1,0],[0,0,0,0,0,0,0,0],c.sky),J>5&&(Z(-g*.28,-v*.18,.9,.3,.8,c.pur,c.pink),lt(g*.28,v*.2,.9,.3,1.7,c.mint,6))}else if(y==="splash")D(r,bt(g,v,1),.3,c.rub),D(a,bt(g,v,.8),.42,f),W(g*.15,0,Math.min(g,v)*.2,.5,c.sky,Math.min(g,v)*.2,8),[c.red,c.yel,c.pur].forEach((J,q)=>{let at=(q-1)*g*.24,_t=(q%2-.5)*v*.3;tt(at,_t,2,c.white),lt(at,_t,1,1.9,2.7,J,6)});else if(y==="lawn"||y==="gard"){if(D(r,bt(g,v,1),.24,c.stone),D(r,bt(g,v,.88),.3,c.grass),y==="gard")L(0,0,g*.8,.8,.36,c.stone),L(0,0,.8,v*.8,.36,c.stone),W(0,0,Math.min(g,v)*.2,.4,c.stone,void 0,10),[c.pink,c.yel,c.pur,c.red].forEach((J,q)=>W((q%2?.22:-.22)*g,(q>1?.22:-.22)*v,Math.min(g,v)*.1,.42,J,void 0,7));else if([c.pink,c.yel].forEach((J,q)=>W((q?.24:-.24)*g,(q?-.2:.2)*v,Math.min(g,v)*.13,.4,J,void 0,7)),P.includes("BBQ"))for(let J=0;J<6;J++){let q=(J%3-1)*g*.24,at=(J>2?.2:-.2)*v;k(q,at,1.5,.8,.3,1,c.wood),J%2&&O(q,at,c.white)}}else if(y==="plaza"||y==="clock"||y==="bloom"||y==="gazebo"||y==="light"){let J=Math.min(g,v)/2;if(W(0,0,J,.26,c.stone),W(0,0,J*.8,.32,y==="bloom"?c.pink:y==="clock"?c.sky:c.rub),W(0,0,J*.62,.38,c.stone),W(0,0,J*.36,.44,y==="plaza"?f:c.grass),y==="plaza"&&J>2.4){a.cap(N(0,0,J*.33,J*.33,10),.56,m),lt(0,0,.45,.5,2.6,c.white,5);for(let q=0;q<6;q++)k(Math.cos(q*1.047)*J*.72,Math.sin(q*1.047)*J*.72,.9,.4,.3,.75,c.wood)}if(y==="gazebo"){for(let q=0;q<4;q++)tt((q%2-.5)*2,((q>>1)-.5)*2,2.2,c.wood);lt(0,0,2.1,2.1,3.7,c.red,6)}if(y==="clock"){k(0,0,2.2,2.2,.4,9,mi("#f3e6cf")),k(0,0,2.7,2.7,9,11.6,mi("#e8d3ae"));for(let q of[-1,1])k(q*1.4,0,.1,1.7,9.5,11.2,c.white),k(0,q*1.4,1.7,.1,9.5,11.2,c.white);lt(0,0,2.2,11.6,15.6,mi("#a5523c"),4),l.push([...V(0,0),11])}if(y==="light"){for(let q=0;q<5;q++)Z(0,0,1.7-q*.16,.4+q*2,2.4+q*2,q%2?c.white:c.red,c.white,10);Z(0,0,1.5,10.4,10.8,c.white,c.white,10),Z(0,0,.8,10.8,12.2,c.yel,c.yel,8),lt(0,0,1.25,12.2,13.7,c.red,8),l.push([...V(0,0),11.6])}if(y==="bloom")for(let q=0;q<5;q++){let at=q*1.257,_t=Math.cos(at)*J*.5,Yt=Math.sin(at)*J*.5;tt(_t,Yt,2.6,c.white),lt(_t,Yt,1.2,3.3,2.4,c.pink,7)}}else if(y==="yoga"){qt(1,c.deck),k(0,0,g*.4,v*.36,.5,.8,c.wood);for(let J=0;J<6;J++){let q=J*1.047;tt(Math.cos(q)*g*.15,Math.sin(q)*g*.15,2.7,c.white)}lt(0,0,g*.23,2.6,4.6,mi("#f2d9a8"),s?8:12),k(g*.34,0,g*.34,.9,.5,.75,c.wood);for(let J=0;J<5;J++)O(Math.cos(J*1.26+.6)*g*.58,Math.sin(J*1.26+.6)*v*.58,J%2?c.gold:c.white),o.push([...V(Math.cos(J*1.26)*g*.72,Math.sin(J*1.26)*v*.72),.62]);l.push([...V(0,0),3])}else if(y==="jap"){qt(0,mi("#a9b59a"));for(let J=0;J<6;J++){let q=(J-2.5)*g*.19,at=.7+1.7*Math.sin((J+.5)/6*3.14);k(q,0,g*.2,1.5,at-.35,at,c.red);for(let _t of[-1,1])k(q,_t*.75,g*.2,.16,at,at+.55,c.red)}k(-g*.1,v*.3,1.9,1.9,.5,1.9,mi("#f5e9d6")),lt(-g*.1,v*.3,2,1.9,3.1,c.dark,4);for(let J=0;J<7;J++){let q=J*.9,at=Math.cos(q)*g*.66,_t=Math.sin(q)*v*.62;tt(at,_t,1.5,c.dark),lt(at,_t,1.35,1.2,2.9,c.pink,7),lt(at,_t,1,2.1,3.5,mi("#ffb3c8"),7)}l.push([...V(0,0),2])}else if(y==="eiffel"){k(0,0,g,v,0,.3,c.stone),ut(0,0,g*.86,v*.8,.36,c.gold,.35),L(0,0,g*.4,v*.5,.36,c.rub);let J=c.dark,q=v*.3;for(let at of[-1,1])for(let _t of[-1,1])for(let Yt=0;Yt<4;Yt++)k(at*q*(.5-Yt*.1),_t*q*(.5-Yt*.1),.55,.55,.3+Yt*1.5,1.9+Yt*1.5,J);k(0,0,q,q,3,3.4,J),k(0,0,q*.6,q*.6,6.1,6.5,J),lt(0,0,q*.32,6.5,13.5,J,4);for(let at of[-1,1])for(let _t=0;_t<4;_t++)k((_t-1.5)*g*.24,at*v*.46,g*.16,.7,.3,1.1,c.hedge);l.push([...V(0,0),7])}else if(y==="gym"){k(0,0,g,v,0,.28,c.stone),L(0,0,g*.92,v*.82,.33,c.org);let J=g<v,q=Math.max(g,v),at=Math.max(2,Math.round(q/3));for(let _t=0;_t<at;_t++){let Yt=((_t+.5)/at-.5)*q*.9,Zt=J?[0,Yt]:[Yt,0],te=Zt[0],ue=Zt[1];tt(te-.6,ue,1.9,c.yel),tt(te+.6,ue,1.9,c.yel),k(te,ue,1.4,.2,1.8,2,c.red)}}else if(y==="bbq"){D(r,bt(g,v,1),.26,c.stone);for(let J=0;J<4;J++){let q=(J%2-.5)*g*.5,at=((J>>1)-.5)*v*.5;k(q,at,1.5,.9,.3,1,c.wood),O(q,at,J%2?c.white:c.org)}}else if(y==="petal"){D(r,bt(g,v,1.05),.24,c.stone),D(r,bt(g,v,.92),.3,c.grass);for(let J=0;J<6;J++){let q=J*1.047,at=Math.cos(q)*g*.24,_t=Math.sin(q)*v*.24;tt(at,_t,3.2,c.white),lt(at,_t,2.1,4.2,3,c.white,9)}W(0,0,2.4,.4,c.rub)}};for(let y=0;y<i.length;y++)p(i[y],y),Me()&&await Xt();let M=(y,R)=>{let w=new oe(y.build(),R);return w.receiveShadow=!s,w},_=new ln({vertexColors:!0,side:$e,emissive:16767392,emissiveIntensity:0}),d=new ln({vertexColors:!0,side:$e,emissive:1620188,emissiveIntensity:.12}),x=M(r,_),S=M(a,d);return x.castShadow=!0,{meshes:[x,S],palms:o,lamps:l,night:[[d,"emissiveIntensity",.12,1],[_,"emissiveIntensity",0,.16]]}}var Sd=19,nn=()=>(Sd=Sd*16807%2147483647)/2147483647,Hh=i=>{let t=new pe(i);return[t.r,t.g,t.b]},Vs=1024,Ur=1696,Ui={A:[0,320],M:[320,80],N:[400,80],S:[480,352],X:[832,352],V:[1184,208],E:[1392,144],R:[1536,160]},nc=(i,t)=>1-(Ui[i][0]+Ui[i][1]*(1-t))/Ur,Vh=null;function Wh(i){if(Vh)return Vh;let t=i?.5:1,e=_=>{let d=document.createElement("canvas");d.width=Vs*_,d.height=Ur*_;let x=d.getContext("2d");return x.scale(_,_),[d,x]},[n,s]=e(t),[r,a]=e(t),[o,l]=e(t*.5),[h,c]=e(i?1/Vs:.5);s.fillStyle="#fff",s.fillRect(0,0,Vs,Ur),c.fillStyle="#00e600",c.fillRect(0,0,Vs,Ur),l.fillStyle="#05070c",l.fillRect(0,0,Vs,Ur),a.fillStyle="#05070c",a.fillRect(0,0,Vs,Ur);for(let _ of["A","S","X","V","E"]){let[d,x]=Ui[_],S=a.createLinearGradient(0,d+x,0,d);S.addColorStop(0,"#5c3c16"),S.addColorStop(.35,"#2c1d0c"),S.addColorStop(1,"#0c0a0c"),a.fillStyle=S,a.fillRect(0,d,Vs,x)}let m=["#ffd98c","#ffc769","#ffe9bd","#ffbf5c","#f6d9a4"],f=(_,d,x,S,y=.42,R)=>{s.save(),s.beginPath(),R?(s.moveTo(_,d+S),s.lineTo(_,d+x/2),s.arc(_+x/2,d+x/2,x/2,Math.PI,0),s.lineTo(_+x,d+S),s.closePath()):s.rect(_,d,x,S),s.lineWidth=4,s.strokeStyle="#fdfbf6",s.stroke();let w=s.createLinearGradient(_,d,_+x,d+S);if(w.addColorStop(0,"#4a5f6e"),w.addColorStop(.5,"#8fa9b8"),w.addColorStop(.56,"#50677a"),w.addColorStop(1,"#2c3a46"),s.fillStyle=w,s.fill(),s.clip(),s.fillStyle="rgba(255,255,255,.75)",s.fillRect(_+x/2-.8,d,1.6,S),s.fillRect(_,d+S*.34,x,1.4),s.restore(),c.fillStyle="#003000",c.fillRect(_,d,x,S),nn()<y){let g=m[nn()*5|0];a.fillStyle=g,a.fillRect(_,d,x,S),a.fillStyle="rgba(40,24,6,.55)",a.fillRect(_+x/2-1,d,2,S),nn()<.35&&(l.fillStyle="#8c6c3e",l.fillRect(_,d,x,S))}else a.fillStyle="#141a26",a.fillRect(_,d,x,S)},u=(_,d,x,S=5,y=.2)=>{s.fillStyle="#fffdf8",s.fillRect(_,d,x,S),s.fillStyle=`rgba(40,34,26,${y})`,s.fillRect(_,d+S,x,3.5)},p=(_,d,x,S)=>{s.fillStyle="rgba(70,64,56,.28)",s.fillRect(_,d,x,S),s.fillStyle="#fffdf7",s.fillRect(_,d,x,2.5),s.fillRect(_,d+S-2.5,x,2.5);for(let y=2;y<x;y+=6)s.fillRect(_+y,d,2.2,S)};for(let _=0;_<8;_++){let d=_*128,x=_%4;{let S=Ui.A[0];s.fillStyle=["#ffffff","#f7f2e9","#fbf8f2","#f2ede4"][x],s.fillRect(d,S,128,320),s.fillStyle="rgba(70,60,48,.3)",s.fillRect(d,S,2,320),s.fillStyle="rgba(255,255,255,.9)",s.fillRect(d+3,S,7,320),s.fillRect(d+118,S,7,320),u(d,S,128,8,.3);for(let y of[86,168,246])u(d,S+y,128,5);x===1?(f(d+22,S+24,84,54,.5),f(d+22,S+104,84,56,.5),p(d+16,S+150,96,17)):x===3?(f(d+40,S+22,48,58,.5,1),f(d+40,S+102,48,60,.5,1),p(d+30,S+150,68,17)):(f(d+20,S+24,34,54),f(d+74,S+24,34,54),f(d+20,S+104,34,56),f(d+74,S+104,34,56),p(d+14,S+150,46,17),p(d+68,S+150,46,17)),f(d+20,S+184,34,54),f(d+74,S+184,34,54),s.fillStyle="#d9d0c0",s.fillRect(d+2,S+251,124,69),f(d+14,S+262,52,56,.6),s.fillStyle=x%2?"#5a4030":"#3f474d",s.fillRect(d+78,S+264,32,56),a.fillStyle="#ffdf9a",a.fillRect(d+70,S+262,5,9),a.fillRect(d+113,S+262,5,9)}for(let[S,y,R]of[["M","#566069","#434c54"],["N","#8f5f4b","#774c3b"]]){let w=Ui[S][0],g=s.createLinearGradient(0,w,0,w+80);g.addColorStop(0,R),g.addColorStop(1,y),s.fillStyle=g,s.fillRect(d,w,128,80),s.fillStyle="rgba(0,0,0,.14)";for(let v=8;v<80;v+=9)s.fillRect(d,w+v,128,1.6);s.fillStyle="#e9e5dc",s.fillRect(d,w,128,4),s.fillStyle="rgba(20,20,20,.35)",s.fillRect(d,w,2,80);for(let v of x===1?[64]:[37,91])s.fillStyle="#f6f3ec",s.fillRect(d+v-15,w+20,30,54),f(d+v-9,w+30,18,40,.35)}{let S=Ui.S[0],y=["#e9e3d8","#9c7360","#6f7276","#f4f1ea","#b08a72","#dcd6cb","#585c61","#c9a98c"][_];s.fillStyle=y,s.fillRect(d,S,128,352),s.fillStyle="rgba(0,0,0,.35)",s.fillRect(d,S,2,352);for(let w of[0,66,132,198,264])s.fillStyle="rgba(0,0,0,.28)",s.fillRect(d,S+w,128,4);for(let w of[14,80,146,212])if(f(d+14,S+w,x%2?100:60,46,.55),x%2===0){s.fillStyle="rgba(60,40,28,.55)";for(let g=0;g<6;g++)s.fillRect(d+84+g*6,S+w-4,3,54)}s.fillStyle="#2e3236",s.fillRect(d,S+268,128,84),f(d+8,S+296,112,54,.95);let R=["#c23b32","#e0a12c","#2f7d6b","#3b5f93","#b5482f","#7a4a8a","#d06a3a","#2f6f8f"][_];s.fillStyle=R,s.fillRect(d+10,S+276,108,15),a.fillStyle=R,a.fillRect(d+10,S+276,108,15),l.fillStyle=R,l.globalAlpha=.6,l.fillRect(d+10,S+276,108,15),l.globalAlpha=1}{let S=Ui.X[0];s.fillStyle="#ffffff",s.fillRect(d,S,128,352),s.fillStyle="rgba(70,50,30,.35)",s.fillRect(d,S,2,352),u(d,S,128,10,.3);for(let y of[76,146,214])u(d,S+y,128,5);for(let y of[20,88,156])for(let R of x===2?[20,52,84]:[24,74])f(d+R,S+y,x===2?24:30,50,.5,1);p(d+12,S+130,104,15),s.fillStyle="#efe6d6",s.fillRect(d,S+222,128,130);for(let y of[12,70])f(d+y,S+238,46,112,.95,1)}{let S=Ui.R[0];s.fillStyle=["#b9b5ab","#aaa79f","#c4bfb3","#b1aca2"][x],s.fillRect(d,S,128,160),s.strokeStyle="#ece8df",s.lineWidth=7,s.strokeRect(d+2,S+2,124,156),s.fillStyle="rgba(0,0,0,.25)",s.fillRect(d+24,S+74,58,62),s.fillStyle="#e4dfd4",s.fillRect(d+18,S+66,56,60),_%3===0&&(s.fillStyle="#6f9a55",s.fillRect(d+84,S+14,32,50)),s.fillStyle="#d7dde0",s.beginPath(),s.arc(d+100,S+104,11,0,7),s.fill(),s.fillStyle="#8d9296",s.fillRect(d+90,S+132,20,12),s.fillRect(d+24,S+22,22,13)}}for(let _=0;_<4;_++){let d=_*256;{let x=Ui.V[0];s.fillStyle=["#ffffff","#faf6ee","#fdfbf6","#f5f0e6"][_],s.fillRect(d,x,256,208),u(d,x,256,7,.28),u(d,x+74,256),u(d,x+140,256);for(let S of[18,74,148,204])f(d+S,x+20,34,46),f(d+S,x+86,34,48);f(d+18,x+152,78,54,.6),f(d+160,x+152,78,54,.6),s.fillStyle="#4c3a2e",s.fillRect(d+112,x+150,32,58),s.fillStyle="#fff";for(let S of[104,146])s.fillRect(d+S,x+142,6,66);p(d+104,x+124,48,16),a.fillStyle="#ffdf9a",a.fillRect(d+98,x+156,5,9),a.fillRect(d+153,x+156,5,9)}{let x=Ui.E[0];s.fillStyle="#fbf8f1",s.fillRect(d,x,256,144),u(d,x,256,5,.2),u(d,x+50,256,4,.12),u(d,x+98,256,4,.12);for(let S of[40,116,192])for(let y of[14,62,108])nn()<.7&&f(d+S,x+y,24,30,.4)}}let M=(_,d)=>{let x=new Ei(_);return x.wrapS=Wi,d&&(x.colorSpace=cn),x.anisotropy=8,x};return Vh={map:M(n,1),rough:M(h),lit:M(r,1),dim:M(o,1)}}var Cx={"san-ho":{w:["#ffffff","#f8f6f2","#f3f4f4"],m:"M",r:["#59646d","#4d5860"]},"ngoc-trai":{w:["#ffffff","#faf7f0"],m:"M",r:["#4b5660","#566069"]},"hai-au":{w:["#f6e3d2","#f3d8c4","#f8ebdd"],m:"N",r:["#8f5f4b","#7f5342"]},"dao-dua":{w:["#f2e2c8","#eed9b8","#f6ead6"],m:"N",r:["#96644c","#85573f"]},"co-xanh":{w:["#f9f2e2","#f4ead4","#fbf7ec"],m:"M",r:["#5d6870","#6b7478"]},"cha-la":{w:["#f7efe0","#fbf6ec","#f0e4cf"],m:"N",r:["#8c6450","#a07058"]},"sao-bien":{w:["#fbf6ea","#f3ecdc","#ffffff"],m:"M",r:["#55616b","#64707a"]},"kinh-do":{w:["#f5ecd8","#efe2c6","#faf4e6"],m:"M",r:["#4a545c","#566068"]},"pho-bien":{w:["#ffffff","#f6f1e6"],m:"M",r:["#59646d"]},kt:{w:["#f6e6d2","#ecd5ba","#fbf1e2","#e2c8aa"],s:"S",h:6.5},lhk:{w:["#fbf1dc","#f6e7ca","#fff8ea"],m:"M",r:["#4d565e","#5a646c"]},ven:{w:["#f3d27a","#e9a06c","#f4e7c8","#a9cfe0","#e7b9a4","#f0c987","#c9dcc4","#f6efe0","#d98f78","#9fc1d9"],s:"X",h:6.4},"vinh-xanh":{w:["#ffffff","#faf7f0","#f4f1ea"],m:"M",r:["#5a656e","#6a747c"]},"dao-ngoc":{lw:3.3,ld:4.6,w:["#fbf6ea","#ffffff","#f3ecdc"],m:"M",r:["#5b6a78","#6d7a86"]},"vinh-tay":{w:["#f5e3b8","#f0d8a4","#f8eccf"],m:"M",r:["#4f5a62"]},"thoi-dai":{w:["#f3dcae","#efe0c0","#f7ead0"],m:"N",r:["#85573f","#96644c"]},"anh-duong":{w:["#ffffff","#f2efe9","#e9e2d6","#dfe3e5"],m:"M",f:1,h:5.5,r:["#454f57","#525c64"]},"thien-duong":{w:["#ffffff","#efe9df","#e6ddcf","#f6f3ee"],m:"M",f:1,h:5.5,r:["#4b555d"]},bien:{w:["#ffffff","#eef1f2","#e4e0d8","#f4efe6"],m:"M",f:1,h:5.3,r:["#4b555d"]},"fullton-edition":{w:["#efe8dc","#e3d8c8","#f7f2ea"],m:"M",r:["#4a4f54","#5a5f64"]},"fullton-regal":{w:["#e9dfce","#f3ecdf","#dccfbb"],m:"M",r:["#4c443e","#5d544c"]}};async function Xh(i,t,e,n){let s=new tn,r=new tn,a=Cx[i],o=a.w.map(Hh),l=(a.r||["#555"]).map(Hh),h=e?3:1,c=(p,M,_,d,x,S,y,R,w,g,v,U)=>{if(s.quad(p,M,_,d,x,[y,nc(S,w),R,nc(S,w),R,nc(S,g),y,nc(S,g)],v),U){let P=s.c.length;for(let $=P-12;$<P-6;$++)s.c[$]*=U}},m=(p,M,_,d,x)=>{let S=r.p.length/3;for(let y of[p,M,_])r.p.push(...y),r.n.push(...d),r.c.push(...x),r.u.push(0,0);r.i.push(S,S+1,S+2)},f=([p,M,_,d,x,S,y])=>{let R=x*Math.PI/180,w=Math.cos(R),g=Math.sin(R),v=-g,U=w,P=p-sn,$=M-rn,K=S&&y,A=(F,V,D)=>[P+w*F+v*V,D,$+g*F+U*V];[[S,1],[y,-1]].forEach(([F,V])=>{if(!F)return;let D=a.s?.55:.75,C=V*(d/2-D),k=K?0:-V*(d/2-.5),L=[v*V,0,U*V],N=[-v*V,0,-U*V],W=F.reduce((j,tt)=>j+tt[1],0),Z=(j,tt,ut,ft,bt,qt=ut)=>V>0?[A(j,ut,ft),A(tt,ut,ft),A(tt,qt,bt),A(j,qt,bt)]:[A(tt,ut,ft),A(j,ut,ft),A(j,qt,bt),A(tt,qt,bt)],lt=-_/2;F.forEach(([j,tt])=>{let ut=tt*_/W,ft=lt;if(lt+=ut,j===0||a.s){let bt=a.s==="X"?2.5:a.s?2:i==="kinh-do"?2.3:2.03,qt=Math.max(1,Math.round(ut/bt)),J=ut/qt,q=a.h||(i==="kinh-do"?5.3:4.9);for(let at=0;at<qt;at+=h){let _t=Math.min(h,qt-at),Yt=ft+at*J,Zt=Yt+_t*J,te=q+(a.s?(nn()*3|0)*.45-.4:(at%7===3||at===0||at+_t>=qt?.32:0)+(nn()-.5)*.16),ue=o[a.s==="X"?(at/2|0)*7%o.length:nn()*o.length|0],be=.93+nn()*.1,Te=ue.map(Ct=>Math.min(1,Ct*be)),ve=nn()*8|0,At=a.s||"A";c(...Z(Yt,Zt,C,.1,te),L,At,ve/8,(ve+_t)/8,0,1,Te,.7),K||c(...Z(Zt,Yt,k,.1,te),N,At,ve/8,(ve+_t)/8,0,1,Te,.7);let Ft=C,z=te;if(!a.s&&!a.f){Ft=C-V*.62,z=te+1.2;let Ct=[v*V*.88,.47,U*V*.88];c(...Z(Yt,Zt,C,te,z,Ft),Ct,a.m,ve/8,(ve+_t)/8,0,1,[1,1,1])}if(c(...Z(Yt,Zt,Ft,z,z,k),[0,1,0],"R",ve/8,(ve+_t)/8,0,1,[1,1,1]),!e&&!a.s&&nn()<.3){let Ct=(Yt+Zt)/2,Dt=k+(Ft-k)*.35,Wt=z+.75,Mt=.42,wt=[[Ct-Mt,Dt-Mt],[Ct+Mt,Dt-Mt],[Ct+Mt,Dt+Mt],[Ct-Mt,Dt+Mt]].map(Ut=>{let Qt=A(Ut[0],Ut[1],0);return[Qt[0],Qt[2]]});r.ring(wt,z,Wt,[.86,.84,.8]),r.cap(wt,Wt,[.62,.6,.57])}for(let[Ct,Dt]of[[Yt,-1],[Zt,1]]){if(!(Dt<0&&at===0)&&!(Dt>0&&at+_t>=qt))continue;let Wt=[w*Dt,0,g*Dt],Mt=A(Ct,C,.1),wt=A(Ct,k,.1),Ut=A(Ct,C,te),Qt=A(Ct,k,te),I=A(Ct,Ft,z),T=A(Ct,k,z),Q=V*Dt>0;c(...Q?[Mt,wt,Qt,Ut]:[wt,Mt,Ut,Qt],Wt,"E",0,.5,0,1,Te,.72),z>te&&c(...Q?[Ut,Qt,T,I]:[Qt,Ut,I,T],Wt,"E",0,.1,.9,1,[.5,.5,.52].map((Et,gt)=>a.m==="N"?[.56,.4,.33][gt]:Et))}}}else{let bt=j===2,qt=Math.max(1,Math.round(ut/(bt?4.9:6.2))),J=ut/qt,q=Math.min(bt?3.9:5.3,J-.75),at=Math.min(bt?3.6:3.3,Math.abs(C-k)-.6);for(let _t=0;_t<qt;_t++){let Yt=ft+(_t+.5)*J,Zt=C-V*.25,te=Zt-V*at,ue=(bt?4.3:4.15)+nn()*.25;O(Yt,Zt,te,q,ue,V,bt)}}});function O(j,tt,ut,ft,bt,qt,J){let q=o[nn()*o.length|0].map(Q=>Q*(.95+nn()*.05)),at=l[nn()*l.length|0].map(Q=>Q*(.9+nn()*.2)),_t=j-ft/2,Yt=j+ft/2,Zt=(nn()*4|0)/4,te=[w,0,g],ue=[-w,0,-g];c(...Z(_t,Yt,tt,.1,bt),L,"V",Zt,Zt+.25,0,1,q,.74),c(...Z(Yt,_t,ut,.1,bt),N,"E",Zt,Zt+.25,0,1,q,.7);for(let[Q,Et,gt]of[[_t,-1,ue],[Yt,1,te]])c(...qt*Et>0?[A(Q,tt,.1),A(Q,ut,.1),A(Q,ut,bt),A(Q,tt,bt)]:[A(Q,ut,.1),A(Q,tt,.1),A(Q,tt,bt),A(Q,ut,bt)],gt,"E",.3,.5,0,1,q,.7);let be=.22,Te=bt+(J?1.7:1.55),ve=Math.abs(tt-ut)/2,At=(tt+ut)/2,Ft=Math.max(.25,ft/2-ve*.8),z=A(_t-be,tt+qt*be,bt),Ct=A(Yt+be,tt+qt*be,bt),Dt=A(Yt+be,ut-qt*be,bt),Wt=A(_t-be,ut-qt*be,bt),Mt=A(j-Ft,At,Te),wt=A(j+Ft,At,Te),Ut=ve/Math.hypot(ve,Te-bt),Qt=[v*qt*.75,.66,U*qt*.75],I=[-v*qt*.75,.66,-U*qt*.75],T=(Q,Et,gt,Tt,It)=>r.quad(...qt>0?[Q,Et,gt,Tt]:[Et,Q,Tt,gt],It,[0,0,0,0,0,0,0,0],at);if(T(z,Ct,wt,Mt,Qt),T(Dt,Wt,Mt,wt,I),qt>0?(m(Ct,Dt,wt,[w*.75,.66,g*.75],at),m(Wt,z,Mt,[-w*.75,.66,-g*.75],at)):(m(Dt,Ct,wt,[w*.75,.66,g*.75],at),m(z,Wt,Mt,[-w*.75,.66,-g*.75],at)),!e){let Et=tt+qt*.32,gt=bt+.25,Tt=q.map(yt=>Math.min(1,yt*1.03));c(...Z(j-.75,j+.75,Et,.1,gt),L,"V",Zt+.0977,Zt+.1523,0,1,Tt,.8);for(let yt of[-1,1]){let Lt=j+yt*.75;c(...qt*yt>0?[A(Lt,Et,.1),A(Lt,tt,.1),A(Lt,tt,gt),A(Lt,Et,gt)]:[A(Lt,tt,.1),A(Lt,Et,.1),A(Lt,Et,gt),A(Lt,tt,gt)],yt>0?te:ue,"E",.02,.08,.5,.8,Tt)}let It=A(j-.75-.1,Et,gt),ht=A(j+.75+.1,Et,gt),xt=A(j,Et,gt+.75),kt=A(j,At,gt+.75),zt=A(j-.75-.1,tt-qt*.5,gt),H=A(j+.75+.1,tt-qt*.5,gt);qt>0?m(It,ht,xt,L,Tt):m(ht,It,xt,L,Tt),T(ht,H,kt,xt,[w*.6,.8,g*.6]),T(zt,It,xt,kt,[-w*.6,.8,-g*.6])}}})};for(let p of t)f(p),Me()&&await Xt();let u=([p,M,_])=>{let d=_*Math.PI/180,x=Math.cos(d),S=Math.sin(d),y=-S,R=x,w=p-sn,g=M-rn,v=a.lw||4.3,U=a.ld||3.7,P=4.2+nn()*.3,$=o[nn()*o.length|0],K=l[nn()*l.length|0].map(O=>O*(.9+nn()*.2)),A=(O,j,tt)=>[w+x*O+y*j,tt,g+S*O+R*j],F=(nn()*4|0)/4,V=[[-v/2,U/2],[v/2,U/2],[v/2,-U/2],[-v/2,-U/2]],D=[[y,0,R],[x,0,S],[-y,0,-R],[-x,0,-S]];for(let O=0;O<4;O++){let j=V[O],tt=V[(O+1)%4];c(A(...j,.1),A(...tt,.1),A(...tt,P),A(...j,P),D[O],O%2?"E":"V",F,F+.25,0,1,$,.74)}let C=.25,k=P+1.8,L=.5,N=V.map(([O,j])=>A(O+Math.sign(O)*C,j+Math.sign(j)*C,P)),W=A(-L,0,k),Z=A(L,0,k),lt=[0,0,0,0,0,0,0,0];if(r.quad(N[0],N[1],Z,W,[y*.7,.7,R*.7],lt,K),r.quad(N[2],N[3],W,Z,[-y*.7,.7,-R*.7],lt,K),m(N[1],N[2],Z,[x*.7,.7,S*.7],K),m(N[3],N[0],W,[-x*.7,.7,-S*.7],K),!e&&!a.lw){let O=(tt,ut,ft,bt)=>[[tt,bt],[ut,bt],[ut,ft],[tt,ft]].map(qt=>{let J=A(qt[0],qt[1],0);return[J[0],J[2]]}),j=O(v/2,v/2+1.1,-U/2+.3,U/2-.6);r.ring(j,.1,1.9,$),r.cap(j,1.9,[.8,.78,.73])}};for(let p of n||[])u(p),Me()&&await Xt();return[s.build(),r.build()]}function bd(i){let t=i.map(r=>[r[0]-sn,r[1]-rn]),e=new tn,n=new tn,s=t.reduce((r,a,o)=>{let l=t[(o+1)%t.length];return r+a[0]*l[1]-l[0]*a[1]},0);e.ring(t,0,5);{let r=e.p.length/3;t.forEach(a=>{e.p.push(a[0],5,a[1]),e.n.push(0,1,0),e.c.push(1,1,1),e.u.push(0,0)}),hs.triangulateShape(t.map(a=>new jt(...a)),[]).forEach(a=>{let[o,l,h]=a.map(m=>t[m]),c=(l[1]-o[1])*(h[0]-o[0])-(l[0]-o[0])*(h[1]-o[1])>0;e.i.push(...(c?a:[a[0],a[2],a[1]]).map(m=>r+m))})}return t.forEach((r,a)=>{let o=t[(a+1)%t.length],l=o[0]-r[0],h=o[1]-r[1],c=Math.hypot(l,h),m=-h/c,f=l/c,u=s>0?1.5:-1.5;n.quad([r[0],.55,r[1]],[o[0],.55,o[1]],[o[0]+m*u,.55,o[1]+f*u],[r[0]+m*u,.55,r[1]+f*u],[0,1,0],[0,0,0,0,0,0,0,0],[1,1,1]),n.quad([r[0],.1,r[1]],[o[0],.1,o[1]],[o[0],2.2,o[1]],[r[0],2.2,r[1]],[m,0,f],[0,0,0,0,0,0,0,0],[1,1,1])}),[e.build(),n.build()]}function wd({S:i,low:t,night:e,mat:n,box:s},[r,a]){let o=a[0]-r[0],l=a[1]-r[1],h=Math.hypot(o,l),c=Math.atan2(l,o),m=o/h,f=l/h,u=3.5,p=2.9,M=3.85,_=new tn,d={},x="#f0e8d8",S="#b5382f",y="#d3cab9",R=C=>d[C]||(d[C]=Hh(C)),w=(C,k)=>[r[0]+m*C-f*k-sn,r[1]+f*C+m*k-rn],g=C=>p+.7*Math.sin(Math.PI*Math.max(0,Math.min(1,C/h))),v=(C,k,L,N,W,Z,lt,O)=>s(_,_,...w(C,k),c,L,N,W,Z,R(lt),R(O||lt)),U=(C,k,L,N,W)=>{let Z=C.map(lt=>w(...lt));_.ring(Z,k,L,R(N)),_.cap(Z,L,R(W||N))},P=(C,k,L,N=8)=>Array.from({length:N},(W,Z)=>[C+L*Math.cos((Z+.5)/N*6.2832),k+L*Math.sin((Z+.5)/N*6.2832)]),$=t?7:12,K=C=>g(h/2)+.9+(p+4.9-g(h/2)-.9)*(2*C/h-1)**2;for(let C=0;C<$;C++){let k=(C+.5)/$*h,L=g(k),N=h/$+.06;v(k,0,N,u*2,L-.7,L,S,y);for(let W of[-1,1])v(k,W*(u-.12),N,.24,L,L+.6,x),v(k,W*(u+.05),N,.14,L-.5,L-.08,["#d8463a","#efb73a","#3d8cc0","#5aa75c","#e0793a"][C%5]),k>2&&k<h-2&&v(k,W*(u+.22),.1,.1,L,K(k),S);C&&C<$-1&&v(k,0,N*.72,1.7,L,L+.5,x,"#6f8f45")}v(h/2,0,1.5,3.2,0,p,y);let A=[],F=[];for(let C of[0,h]){for(let lt of[-1,1]){let O=lt*(M+1.4);v(C,O,3.5,3.5,0,p,x),v(C,O,2.8,2.8,p,p+5,S);for(let ut of[-1,1])for(let ft of[-1,1])v(C+ut*1.25,O+ft*1.25,.8,.8,p,p+5,x);for(let ut of[-1,1])for(let[ft,bt,qt,J]of[[C+ut*1.42,O,.1,1],[C,O+ut*1.42,1,.1]])v(ft,bt,qt,J,p+.2,p+2.1,x),v(ft+(qt<J?ut*.05:0),bt+(qt<J?0:ut*.05),qt*.64,J*.64,p+.2,p+1.9,"#3a4a52"),v(ft,bt,qt,J*.9+.01,p+3.35,p+4.45,x);if(v(C,O,3.5,3.5,p+2.5,p+2.9,x),v(C,O,3.8,3.8,p+5,p+5.4,x),v(C,O,3.5,3.5,p+5.4,p+5.9,x,y),U(P(C,O,1.25),p+5.9,p+6.3,x),U(P(C,O,.98),p+6.3,p+7.7,S),U(P(C,O,1.22),p+7.7,p+8,x),U(P(C,O,.82),p+8,p+9.1,x),U(P(C,O,1.02),p+9.1,p+9.35,x),!t)for(let[ut,ft]of P(C,O,1.02))U(P(ut,ft,.16,4),p+6.3,p+7.7,x);let[j,tt]=w(C,O);A.push(new Ci(.92,t?8:14,t?4:7,0,6.2832,0,1.5708).scale(1,1.3,1).translate(j,p+9.35,tt)),F.push(new xn(.13,1.9,5).translate(j,p+11.4,tt))}let k=t?8:16,L=Array.from({length:k+1},(lt,O)=>[M*Math.cos(Math.PI*O/k),p+.9+3.4*Math.sin(Math.PI*O/k)]),N=1.1,W=[0,0,0,0,0,0,0,0],Z=(lt,O,j)=>{let[tt,ut]=w(lt,O);return[tt,j,ut]};for(let lt=0;lt<k;lt++){let[O,j]=L[lt],[tt,ut]=L[lt+1];for(let bt of[-1,1])_.quad(Z(C+bt*N,O,j),Z(C+bt*N,tt,ut),Z(C+bt*N,tt,p+5),Z(C+bt*N,O,p+5),[m*bt,0,f*bt],W,R(S));let ft=Math.hypot(O+tt,j+ut-2*p-1.8)||1;_.quad(Z(C-N,O,j),Z(C-N,tt,ut),Z(C+N,tt,ut),Z(C+N,O,j),[f*(O+tt)/ft,-(j+ut-2*p-1.8)/ft,-m*(O+tt)/ft],W,R("#8f2822"))}v(C,0,2.5,M*2,p+5,p+5.4,x);for(let lt of[-1,1])v(C+lt*1.1,0,.2,M*2,p+5.4,p+5.9,x)}let V=C=>Array.from({length:15},(k,L)=>[h+1+C*Math.cos((L/14-.5)*Math.PI),C*Math.sin((L/14-.5)*Math.PI)]);U(V(5.2),0,p-.5,S),U(V(6.9),p-.5,p,x,y),_.ring(V(6.8).map(C=>w(...C)),p,p+.6,R(x)),V(6.4).forEach((C,k)=>k%2||U(P(...C,.3,6),0,p-.5,x)),v(-2.7,0,2.6,12.6,0,p,S,y),v(-3.9,0,.2,12.6,p,p+.6,x);for(let[C,k]of[[-2.7,6.3],[h+2.2,6.9]])for(let L of[-1,1])for(let N=0;N<5;N++)v(C,L*(k+.35+N*.7),2,.74,0,p*(1-(N+1)/6),x);let D=(C,k,L)=>{let N=n(t,{roughness:.7,emissive:16758903,emissiveIntensity:0,...k}),W=new oe(C,N);e.push([N,"emissiveIntensity",0,L]),W.castShadow=W.receiveShadow=!0,i.add(W)};D(_.build(),{vertexColors:!0,side:$e},.11),D(ni(A),{color:2574187,roughness:.4},.03),D(ni(F),{color:14727258},.3);for(let C of[-1,1])D(new Ns(new ps(Array.from({length:13},(k,L)=>{let N=L/12*h,[W,Z]=w(N,C*(u+.22));return new Y(W,K(N),Z)})),t?16:30,.15,5),{color:12595243},.1)}var ic=[[455.6,-38.7,52.4,12.7,156],[511.9,-45.4,42.8,12.3,156],[385.7,-25.5,72.9,12.4,155],[393.6,-10.4,71.4,12.7,155],[541.6,-41.2,93.2,10.8,156],[462.7,-23.3,52.8,12.2,156],[401,4.6,70.3,12.3,156],[469.1,-8.2,53.3,11.8,156],[407.8,19.7,69.5,12.1,156],[383.6,-41.6,57.3,6.2,-25],[432.4,-65.2,34,6.2,-20],[511,-62.4,31.6,6.2,-22],[442.4,15.7,125,8.2,-22],[552,-33,105,8.2,-25],[319.4,-50.2,69.3,8.6,60],[354.8,14.2,59.7,8.6,62],[331.7,-52.2,65,6.4,61],[601.6,-79.2,32.7,8.6,68],[609.4,-87.6,22.4,8,63],[622.4,-96.6,31,7.6,105],[328.3,-4.5,113.4,8.6,61],[178.6,94.8,96.1,7.8,-4],[263.3,87.4,58.8,7.8,-4],[324.4,70.6,58.7,7.8,-23],[281.8,-60.3,27.6,7.8,-25],[332.5,86,56.9,12.5,156],[183.3,110.2,93.4,12.3,175],[269.5,102.2,67.2,12.3,174],[199.2,124.7,64,10.2,175],[200.1,139.2,63.4,10.1,175],[363.2,155,57.2,10.7,156],[368.9,168,57.1,9,156],[374.6,180.7,57.2,10.4,156],[401.2,144.6,52.8,10,66],[277.5,184.1,82.3,10.5,66],[264.9,189.8,82.8,10.7,66],[376.7,90,54,8.8,66],[339.1,100.8,56.9,10.9,156],[356.9,140.9,57.1,11.8,156],[381.1,195.1,57.3,12,156],[387.4,209.1,57.6,11.1,157],[393,221.5,57.5,9.8,157],[399,234.4,57.1,10.5,156],[405.1,248.2,57.1,11.9,156],[411.3,261.7,57.2,9.1,156],[417,274.4,57.2,9.6,156],[422.9,287.4,57.1,11.6,156],[429.1,301,57.1,9.3,156],[459.7,368.6,57,10.7,156],[465.6,381.6,57.1,9.5,156],[431.5,211.8,81.8,10,66],[467.6,291.8,80.9,9.9,66],[494.8,352,38.1,9.8,66],[350.1,344.6,81.2,10.4,66],[435,314.1,57,10.5,156],[453.4,354.8,57,11.4,156],[329.7,352.7,78.7,9,73],[349.5,370.3,32.5,6,70],[319.3,360,83.8,6.2,71],[299.2,301.2,23.8,6.2,70],[363.2,391.1,23.7,5.8,-19],[394.7,376.6,38.4,5.8,-23],[425.2,387.4,40.4,6.2,64],[455.7,401.2,27.2,10,-21],[460.7,415,24.4,7.4,-16],[440,423.6,14,6.4,-13],[498.8,39.1,46.5,9.9,66],[512.1,33.2,46.5,10.4,66],[526.4,30.9,38.9,8.8,66],[539.1,25.5,38.2,10,66],[540.9,-8.1,65.6,11.5,157],[445.3,63.2,46.6,9.9,66],[458.5,57.2,46.5,10.9,66],[471.9,51.2,46.5,9.6,66],[485.5,45.1,46.5,11.4,66],[420.8,74.1,46.6,8.4,66],[432.8,68.8,46.5,9.1,66],[419.8,136.3,53,10.1,66],[432.3,130.7,53,8.4,66],[443.8,125.5,53.1,8.1,66],[455.8,120.1,53,10,66],[547.9,78.7,53,8.6,66],[565.9,46.2,40,10.4,156],[571.8,59.2,40.2,9.5,156],[577.7,72.1,40.4,10.1,156],[584.2,86,40.8,12.1,156],[602.8,54,53.3,9.8,65],[613.9,48.9,53.4,6.9,66],[468.3,114.5,53.2,9.6,65],[481.5,108.6,53,10.9,66],[494.8,102.5,53.2,10.2,66],[508,96.7,53.2,10.6,66],[521.3,90.7,53.1,10.3,66],[535,84.5,53,10.9,66],[397.3,82.4,49.3,7.4,67],[587,-34.2,26.8,7.6,-20],[585.6,-15,12.9,9,68],[606.4,-24.2,58.3,7.4,108],[486,187.3,81.4,10,66],[450.2,203.3,82,9.9,66],[462.5,197.9,81.5,8.1,66],[474.1,192.7,81.5,8.4,66],[486.5,283.1,81.1,9.9,66],[498.7,277.8,80.8,8.1,66],[510.3,272.5,80.8,8.4,66],[522.4,267,80.8,9.2,66],[566.2,303.1,125.2,10.3,156],[572.3,316.3,125,10.4,156],[578.7,330.4,125.1,11.7,156],[597.6,113.1,37.6,10.2,66],[611,107.2,37.6,11,66],[623.9,101.4,37.7,8.6,66],[635.1,96.3,37.4,7.2,66],[608.6,140.3,40.1,10,156],[652.8,136.1,36.8,7.6,66],[614.6,153.6,40.2,10.2,156],[641.7,141.2,36.9,8.6,66],[587.4,165.8,37.1,8.6,66],[620.5,166.7,40.2,10,156],[626.6,180.2,40.3,10.7,156],[659.6,181,37.4,8.3,66],[670.8,175.8,37.3,7.6,66],[605.5,205.4,37.2,8.3,65],[632.6,193.5,40.2,10.2,156],[638.5,206.3,40.2,10.4,156],[644.6,219.7,40,10,156],[650.7,233.4,40,11.1,156],[677.5,220.8,37.2,8.3,66],[688.6,215.8,37.3,7.9,66],[623.6,244.9,37.3,8.4,66],[656.6,246.4,39.9,9.7,156],[662.7,259.7,39.8,11,156],[695.6,261.1,38.2,8.2,66],[707.2,255.9,38.2,8.5,65],[642.2,285.1,38.5,9.3,66],[669,273.1,39.4,10.1,155],[675.3,286.6,39.1,10.9,155],[773.1,209.7,42.5,10.8,155],[728.7,229.6,42.6,10.2,156],[779.3,222.8,42.4,9.8,156],[785.6,237.2,43.1,12.5,156],[740.2,259.3,42.5,6.2,-21],[673.4,-293,76.3,6.4,109],[687.8,-290.8,78.6,12,107],[703.1,-285.1,78.1,8.6,109],[715.4,-361,43.5,12,105],[727.8,-357.4,45,11,106],[636.5,-328.9,90.3,10,143],[646.2,-316.1,86.1,10,144],[581.5,-243.9,68.1,6.4,46],[592.1,-254.5,64.5,9.4,44],[605.2,-265.1,64.8,10,40],[599.6,-287,24,8.4,39],[617.4,-266.8,21.1,9,47],[744.4,-484.5,74.6,11,110],[721.1,-419.2,41.7,11,108],[758.4,-486.4,78.3,11,110],[734.4,-417,46,11,107],[778,-485.1,80.9,11.5,110],[751.1,-411.8,48.1,11.5,112],[796,-478,76.6,11.5,110],[769.4,-408.5,50.9,11.5,115],[809.9,-471.8,74.1,10.6,110],[784.2,-406,45.4,10.6,115],[183.5,-43.1,4.2,3.6,251],[185.4,-38.5,4.2,3.6,245],[187.9,-34,4.2,3.6,238],[190.7,-29.7,4.2,3.6,226],[194.3,-26,4.2,3.6,226],[197.9,-22.6,4.2,3.6,212],[202.3,-19.8,4.2,3.6,212],[206.6,-17.3,4.2,3.6,207],[211.3,-14.9,4.2,3.6,207],[216,-13.2,4.2,3.6,198],[220.8,-11.7,4.2,3.6,192],[172,-39.2,4.2,3.6,71],[173.8,-34.5,4.2,3.6,65],[176.3,-29.5,4.2,3.6,58],[179,-25.1,4.2,3.6,58],[182.2,-20.9,4.2,3.6,46],[185.8,-17.2,4.2,3.6,46],[189.5,-13.5,4.2,3.6,39],[193.8,-10.8,4.2,3.6,32],[198.2,-8,4.2,3.6,32],[202.5,-5.7,4.2,3.6,27],[207.5,-3.2,4.2,3.6,23],[212.2,-1.6,4.2,3.6,18],[217.3,0,4.2,3.6,13],[169.2,-7.5,4.2,3.6,229],[172.6,-3.5,4.2,3.6,229],[176.6,-.2,4.2,3.6,214],[180.9,2.7,4.2,3.6,214],[185.2,5.6,4.2,3.6,214],[189.5,8.5,4.2,3.6,214],[194.2,10.3,4.2,3.6,201],[199,12.1,4.2,3.6,201],[204,12.9,4.2,3.6,188],[209.2,13.7,4.2,3.6,188],[214.3,14.4,4.2,3.6,188],[228.9,13.9,4.2,3.6,168],[234,12.9,4.2,3.6,168],[239,11.6,4.2,3.6,161],[243.6,9.8,4.2,3.6,155],[248.3,7.6,4.2,3.6,155],[253,5.4,4.2,3.6,155],[257.2,2.6,4.2,3.6,142],[261.3,-.6,4.2,3.6,142],[265.4,-3.8,4.2,3.6,142],[268.8,-7.6,4.2,3.6,130],[272.2,-11.6,4.2,3.6,130],[275.1,-15.6,4.2,3.6,121],[277.8,-20.1,4.2,3.6,121],[280,-24.6,4.2,3.6,108],[160,.5,4.2,3.6,49],[163.4,4.5,4.2,3.6,49],[167.1,8.1,4.2,3.6,34],[171.4,11,4.2,3.6,34],[175.7,13.9,4.2,3.6,34],[180,16.8,4.2,3.6,34],[184.2,19.5,4.2,3.6,25],[189.1,21.4,4.2,3.6,21],[193.9,23.2,4.2,3.6,21],[198.7,24.4,4.2,3.6,8],[203.8,25.2,4.2,3.6,8],[209,26,4.2,3.6,8],[214.1,26.7,4.2,3.6,8],[229.4,26.3,4.2,3.6,-12],[234.5,25.2,4.2,3.6,-12],[239.9,24.1,4.2,3.6,-15],[244.8,22.5,4.2,3.6,-19],[249.5,20.5,4.2,3.6,-25],[254.2,18.3,4.2,3.6,-25],[258.9,16.1,4.2,3.6,-25],[263.1,13.5,4.2,3.6,-38],[267.2,10.3,4.2,3.6,-38],[271.3,7.1,4.2,3.6,-38],[275.3,3.6,4.2,3.6,-50],[278.6,-.3,4.2,3.6,-50],[282,-4.3,4.2,3.6,-50],[284.9,-8.3,4.2,3.6,-59],[287.6,-12.8,4.2,3.6,-59],[290.5,-17.7,4.2,3.6,-64],[292.2,-22.6,4.2,3.6,-72],[231,38.5,4.2,3.6,171],[236.2,37.7,4.2,3.6,171],[241.3,36.9,4.2,3.6,171],[246.2,36.2,4.2,3.6,165],[250.9,34.7,4.2,3.6,163],[255.9,33.2,4.2,3.6,163],[260.8,31.6,4.2,3.6,163],[265.8,30.1,4.2,3.6,163],[270.8,28.5,4.2,3.6,163],[275.5,26.1,4.2,3.6,153],[280.1,23.7,4.2,3.6,153],[284.8,21.3,4.2,3.6,153],[289.4,19,4.2,3.6,153],[293.8,16.5,4.2,3.6,144],[298.1,13.5,4.2,3.6,144],[302.3,10.5,4.2,3.6,144],[232.1,50.7,4.2,3.6,-9],[237.2,49.9,4.2,3.6,-9],[242.3,49.1,4.2,3.6,-9],[247.5,48.3,4.2,3.6,-9],[252.6,47,4.2,3.6,-17],[257.6,45.4,4.2,3.6,-17],[262.5,43.9,4.2,3.6,-17],[267.5,42.3,4.2,3.6,-17],[272.5,40.8,4.2,3.6,-17],[277.2,39,4.2,3.6,-27],[281.8,36.6,4.2,3.6,-27],[286.4,34.2,4.2,3.6,-27],[291,31.8,4.2,3.6,-27],[295.7,29.5,4.2,3.6,-27],[300.3,26.9,4.2,3.6,-36],[304.5,23.9,4.2,3.6,-36],[308.8,20.8,4.2,3.6,-36],[221.4,51.3,4.2,3.6,2],[216.2,51.1,4.2,3.6,2],[211,51,4.2,3.6,2],[205.8,50.8,4.2,3.6,2],[200.7,50.1,4.2,3.6,9],[195.6,49.3,4.2,3.6,9],[190.4,48.5,4.2,3.6,9],[185.3,47.7,4.2,3.6,9],[180.3,46.5,4.2,3.6,16],[175.3,45.1,4.2,3.6,16],[170.3,43.7,4.2,3.6,16],[165.3,42.2,4.2,3.6,16],[160.3,40.8,4.2,3.6,16],[220.2,39.1,4.2,3.6,-178],[215,38.9,4.2,3.6,-178],[209.8,38.7,4.2,3.6,-178],[204.6,38.4,4.2,3.6,-171],[199.5,37.6,4.2,3.6,-171],[194.3,36.7,4.2,3.6,-171],[189.2,35.9,4.2,3.6,-171],[184,34.9,4.2,3.6,-164],[179,33.5,4.2,3.6,-164],[174,32,4.2,3.6,-164],[169,30.6,4.2,3.6,-164],[164,29.2,4.2,3.6,-164],[161.1,60.4,4.2,3.6,193],[165.9,61.4,4.2,3.6,190],[171,62.3,4.2,3.6,190],[176.1,63.2,4.2,3.6,190],[181.3,63.9,4.2,3.6,186],[186.5,64.4,4.2,3.6,186],[191.6,65,4.2,3.6,186],[196.7,65.4,4.2,3.6,181],[201.9,65.5,4.2,3.6,181],[207.1,65.6,4.2,3.6,181],[212.3,65.7,4.2,3.6,181],[217.5,65.8,4.2,3.6,181],[222.7,65.6,4.2,3.6,177],[233.7,64.7,4.2,3.6,172],[238.8,64,4.2,3.6,172],[244,63.3,4.2,3.6,172],[249.1,62.6,4.2,3.6,172],[254.2,61.8,4.2,3.6,171],[259.3,61,4.2,3.6,171],[264.5,60.1,4.2,3.6,168],[269.6,59,4.2,3.6,168],[274.6,57.9,4.2,3.6,164],[279.6,56.4,4.2,3.6,164],[284.6,55,4.2,3.6,164],[289.5,53.3,4.2,3.6,160],[294.4,51.5,4.2,3.6,160],[299.3,49.8,4.2,3.6,160],[304.2,48,4.2,3.6,160],[309.1,46.1,4.2,3.6,157],[313.9,44.1,4.2,3.6,157],[318.7,42.1,4.2,3.6,157],[323.5,40,4.2,3.6,157],[158.4,72.3,4.2,3.6,13],[163.4,73.4,4.2,3.6,10],[168.6,74.3,4.2,3.6,10],[173.7,75.1,4.2,3.6,10],[178.8,75.9,4.2,3.6,6],[184,76.4,4.2,3.6,6],[189.2,77,4.2,3.6,6],[194.2,77.5,4.2,3.6,4],[199.2,77.6,4.2,3.6,1],[204.4,77.7,4.2,3.6,1],[209.6,77.9,4.2,3.6,1],[214.8,78,4.2,3.6,1],[220.1,78,4.2,3.6,-3],[235.3,76.7,4.2,3.6,-8],[240.5,76,4.2,3.6,-8],[245.6,75.4,4.2,3.6,-8],[250.9,74.6,4.2,3.6,-8],[256,73.8,4.2,3.6,-9],[261.2,73,4.2,3.6,-9],[266.3,72.2,4.2,3.6,-12],[271.3,71.1,4.2,3.6,-12],[276.6,70,4.2,3.6,-13],[281.5,68.6,4.2,3.6,-16],[286.4,67.1,4.2,3.6,-16],[291.4,65.6,4.2,3.6,-20],[296.3,63.8,4.2,3.6,-20],[301.2,62.1,4.2,3.6,-20],[306.1,60.3,4.2,3.6,-20],[311.1,58.5,4.2,3.6,-22],[315.7,56.6,4.2,3.6,-23],[320.5,54.5,4.2,3.6,-23],[325.3,52.5,4.2,3.6,-23],[168.1,-42.7,4.2,3.6,-289],[168,-48.1,4.2,3.6,-253],[171.1,-52.4,4.2,3.6,-217],[176.1,-54.1,4.2,3.6,-181],[181.2,-52.6,4.2,3.6,-145],[184.4,-48.3,4.2,3.6,-109],[155.1,-1.3,4.2,3.6,-311],[153,-6.2,4.2,3.6,-275],[154.2,-11.4,4.2,3.6,-239],[158.2,-14.9,4.2,3.6,-203],[163.5,-15.3,4.2,3.6,-167],[305,5.7,4.2,3.6,-228],[309.6,3.1,4.2,3.6,-192],[314.9,3.7,4.2,3.6,-156],[318.8,7.2,4.2,3.6,-120],[319.9,12.4,4.2,3.6,-84],[317.7,17.3,4.2,3.6,-48],[154.9,41.5,4.2,3.6,-360],[149.9,39.8,4.2,3.6,-324],[146.8,35.5,4.2,3.6,-288],[146.8,30.2,4.2,3.6,-252],[149.9,25.9,4.2,3.6,-216],[155,24.3,4.2,3.6,-180],[153.4,73.8,4.2,3.6,-347],[148.8,71.1,4.2,3.6,-311],[146.7,66.2,4.2,3.6,-275],[147.9,61,4.2,3.6,-239],[151.9,57.5,4.2,3.6,-203],[157.2,57,4.2,3.6,-167],[327.1,35.8,4.2,3.6,-203],[332.4,35.4,4.2,3.6,-167],[336.9,38.1,4.2,3.6,-131],[339,43,4.2,3.6,-95],[337.8,48.2,4.2,3.6,-59],[333.7,51.7,4.2,3.6,-23],[738.8,-521.7,4.2,3.6,110],[745.6,-519.1,4.2,3.6,290],[735.4,-512.7,4.2,3.6,110],[742.2,-510.1,4.2,3.6,290],[732.1,-503.7,4.2,3.6,110],[738.9,-501.1,4.2,3.6,290],[728.7,-494.7,4.2,3.6,110],[735.5,-492.1,4.2,3.6,290],[725.4,-485.7,4.2,3.6,110],[732.2,-483.1,4.2,3.6,290],[722,-476.7,4.2,3.6,110],[728.8,-474.1,4.2,3.6,290],[718.7,-467.7,4.2,3.6,110],[725.5,-465.1,4.2,3.6,290],[715.3,-458.7,4.2,3.6,110],[722.1,-456.1,4.2,3.6,290]],Td=[[295.7,143.6,41,2.72],[284.9,144.6,41,2.72],[318.6,159.7,41,1.15],[319.7,171.1,41,1.15],[319.9,197,41,2.71],[312.1,204.5,41,2.71],[301.4,232.1,41,2.72],[292.6,240.8,41,2.72],[342.1,217.2,41,1.15],[349.7,225.7,41,1.15],[366.9,263.9,41,1.15],[368.1,275.5,41,1.15],[330.1,296.1,41,2.72],[318.1,297,41,2.72],[368.1,305.3,41,2.72],[356.8,306.3,41,2.72],[390.1,320.9,41,1.14],[391.4,332.9,41,1.14],[391.6,357,41,2.71],[383.4,365,41,2.71],[674.7,111.6,51,-.42],[705.3,95.8,51,-.42],[735.6,100.6,51,1.15],[702,124.6,51,-.42]],Ad=[[[140.7,68.8],[134.8,94.3],[226.4,87.2],[225.5,82.5],[152.7,78.3],[146,74.7],[142.3,68],[145.1,57],[154,52.2],[179.1,58.8],[223.4,60.4],[222.5,56.2],[203.3,55.4],[151.1,45.5],[142,35.5],[144.7,24.5],[154.9,19.7],[186.7,30.7],[220.3,33.9],[181.6,23.6],[153.2,3.3],[148.9,-3.1],[151.4,-15.3],[164.1,-19.9],[170.9,-16.3],[177.2,-5.6],[191.7,4.1],[219.4,9.8],[219.8,5.5],[205.1,1],[185.5,-10.7],[163.6,-41.7],[166.9,-54.9],[173.7,-58.5],[181.3,-57.7],[187.2,-52.8],[190.8,-38.4],[200.1,-26.9],[227.1,-15.5],[238.1,-29.8],[233.9,-33.7],[210.7,-39.5],[197.2,-57.8],[163.5,-64],[155.7,-52],[139,24.7]],[[229.5,6.2],[229.3,8.9],[235.4,7.7],[252.2,.4],[269.8,-16.1],[279.4,-33.8],[290.3,-36.3],[296.1,-31.7],[297.5,-23.5],[288,-4.2],[278.5,7.3],[262.5,19.7],[229.3,33.4],[268.9,24.1],[290.5,13],[308.8,-1.5],[316.4,-.7],[322.3,4.1],[324.5,11.5],[322.3,18.8],[277.2,44.3],[232.3,55.5],[232.3,59.6],[284.7,50],[327.8,30.8],[338.8,33.5],[343.5,42.5],[341.4,51.1],[335.4,55.9],[278.4,74.5],[235.3,81.6],[235.6,85.9],[290.6,83],[350.7,56.9],[353.1,47],[295.6,-51.8],[262.1,-34],[259.8,-17],[251.5,-6.2],[240.7,3]],[[449.7,-85.5],[462.4,-78.2],[465.4,-67.9],[459.9,-64.6],[474.1,-66.4],[484.2,-62.3],[492.7,-52.7],[493.7,-61.3],[515.9,-71.4],[530.2,-72.4],[542,-58.7],[545.8,-64.4],[581.9,-80],[592.3,-75.3],[600.2,-59.5],[605.5,-62.2],[589.8,-96.5],[550,-82.6],[504,-81.2]],[[534.2,140.5],[512.2,157.8],[519.8,169.7],[536.4,214.4],[546.5,222.7],[556.8,224.1],[562.3,221.5],[571,226.4],[576.3,225.8],[581,220.5],[575.4,205.8],[559,193.6],[553.9,186],[549.8,140.6],[544.3,137.4]]],qh=[[[292.4,-80],[363.4,48.7],[372.7,44.5],[383.4,48.8],[507.8,-1.2],[607.4,-49.3],[606.8,-57.7],[617.5,-63],[616.6,-72.7],[625.3,-75],[635.7,-113.9],[619.5,-118.2],[615,-106.6],[585.7,-95.4],[592.4,-77.9],[590.4,-72.2],[543,-52.8],[536.2,-55],[526.9,-77.3],[429.3,-39.1],[423.3,-42],[421.4,-51.2],[455.3,-65.3],[450.1,-79.8],[409.6,-65.1],[353,-36.5],[320.7,-88.5],[313.4,-85.3],[307.8,-88.7]],[[157.3,-63.7],[210.7,-64.5],[265.7,-48.7],[297.3,-70.3],[360.7,46.3],[356.5,59.7],[292.3,89.7],[130.7,102.7],[139.8,68],[139,21.3]],[[131.4,103.7],[133.1,125.1],[161.9,125.9],[164.7,151.7],[235.4,148.1],[274.5,235.9],[305.4,221.7],[267.6,138.4],[244.1,148.6],[237.8,146],[235.7,121.9],[239.4,116.4],[306.6,110.8],[348.3,203.2],[422.7,168.9],[371.9,57.5],[291.9,90.3]],[[286.5,288.2],[327.2,406.4],[344.1,400.6],[350.3,403.5],[410.2,379.4],[428.6,412.1],[430.6,433.8],[479.1,418.3],[473.6,389.1],[513.2,369.6],[422.9,169.5],[348.6,203.8],[408.9,336.7],[420.9,351.7],[419.4,358.8],[375.6,374.1],[340.4,299.4],[313.8,310.8],[300.9,283.1]],[[378.4,58.6],[423.8,168.6],[611.2,85.6],[634.1,74.1],[604.2,11.9],[624.5,-53.9],[609.7,-58.5],[603.8,-47],[511.2,-3.7],[500.7,7.8],[399.9,53.1]],[[424.1,169.1],[496.4,328.1],[504.7,330.3],[521.7,367.3],[644.3,312.5],[623.3,266.4],[553.3,298.3],[546.7,297.2],[477.6,145.4]],[[569.9,148.3],[644,310.5],[813.9,236.5],[792.4,189.9],[709.9,227.5],[703.3,226.4],[634.3,74.7],[580.8,99.7],[594.8,133.6]],[[549,-266.2],[602.9,-210.8],[639.8,-249],[619.6,-278],[619.6,-284.2],[665.8,-316.3],[670.7,-309],[651.9,-255.2],[697.1,-241],[745,-380.6],[712,-389.2],[694.7,-336.8],[688.8,-338.6],[670.7,-366.3],[590.9,-307],[587,-297.8]],[[703.5,-398.4],[765.9,-376.9],[771.4,-381.1],[781.4,-377.1],[804.8,-426.3],[833.6,-507.4],[783.3,-531],[777.1,-526.4],[763.6,-531],[757.4,-524.9],[740.5,-531.1],[732.7,-529.1],[705.9,-460.6],[707.4,-453.2],[718.2,-443.3]]];var[Fn,On]=[600,700],Yh=[-940,50],Ed=(i,t,e,n,s)=>{let r=Math.cos(e),a=Math.sin(e);return[[-n/2,s/2],[n/2,s/2],[n/2,-s/2],[-n/2,-s/2]].map(([o,l])=>[i+o*r-l*a,t+o*a+l*r])},Px=(i,t,e)=>{let n=!1;for(let s=0,r=i.length-1;s<i.length;r=s++)i[s][1]>e!=i[r][1]>e&&t<(i[r][0]-i[s][0])*(e-i[s][1])/(i[r][1]-i[s][1])+i[s][0]&&(n=!n);return n},Lx=-23*Math.PI/180,Ha=(i,t)=>{let e=i.reduce((n,s)=>[n[0]+s[0]/i.length,n[1]+s[1]/i.length],[0,0]);return i.map(n=>{let s=Math.hypot(n[0]-e[0],n[1]-e[1]);return[e[0]+(n[0]-e[0])*(1+t/s),e[1]+(n[1]-e[1])*(1+t/s)]})},Rd=i=>{let[t,e]=i.kd,n=Math.hypot(e[0]-t[0],e[1]-t[1]),s=[(e[0]-t[0])/n*25,(e[1]-t[1])/n*25],r=i.cot;return[[t,[r[0]-s[0],r[1]-s[1]]],[[r[0]+s[0],r[1]+s[1]],e]]},Se={O:[Fn,On],R:[20,225,1150,870],eco:Yh,STYLE:{sb:["#ece6da","#48544c","#4b5a5f","#f4efe4","#3f5347"],gc:["#b9b0a7","#4f4845","#3c4a55","#d9d1c7","#8a5f45"],tr:["#c0ae9f","#5f4a40","#3f4b55","#dfd3c6","#7a5a48"],oc:["#dcd3c6","#5d4c42","#44525c","#f0e9dd","#6b5244"],pl:["#b3967a","#4b433d","#3b4850","#d2bda5","#b5793f"],"san-ho":["","","","#fff","#3f8f9b"],"ngoc-trai":["","","","#fff","#2f6f9f"],"kinh-do":["","","","#fff","#c39a3c"],"sao-bien":["","","","#fff","#d98a4a"],"co-xanh":["","","","#fff","#6b9a4b"],"hai-au":["","","","#fff","#7c6bb0"],"dao-dua":["","","","#fff","#3f9a72"],"cha-la":["","","","#fff","#a8553f"],kt:["","","","#fff","#c2387a"]},FIN:{sb:2,gc:2,tr:2,oc:2,pl:1},SITE:[[14,500],[140,476],[330,440],[505,415],[528,362],[620,322],[735,268],[822,238],[846,262],[880,352],[918,372],[962,470],[998,620],[1040,742],[1072,872],[1160,964],[1108,1012],[990,1060],[880,1098],[600,1092],[345,1090],[262,1e3],[118,690],[36,540]],cl:[["SB-L1","SB-Z1","SB-Z2","SB-L2"],["GC-L1","GC-Z1","GC-L2"],["GC-Z2","GC-L3","GC-Z3","GC-L4"],["OC-1","OC-2","OC-3","OC-4"],["TR-N1","TR-N2","TR-N3"],["TR-C1","TR-C2","TR-C3"],["TR-S1","TR-S2","TR-S3"],["PL-P1","PL-P2","PL-P3","PL-P5"]],thuyen:[[755,520],[748,545],[768,580],[781,612],[852,560],[842,528],[860,610],[826,778],[888,792],[1002,800],[985,745],[900,884],[955,862],[636,334],[744,296]],nen({g:i,k:t,X:e,Y:n,path:s,fill:r,spline:a,rect:o,E:l,D:h,rnd:c}){let m=(f,u,p)=>{s(i,f),i.strokeStyle=p,i.lineWidth=u*t,i.stroke()};r(l.rw,"#e6dcc2"),s(i,l.rw,1),i.strokeStyle="#cfc4a8",i.lineWidth=2*t,i.stroke(),(l.lang||[]).forEach(f=>r(f,"#8a9168")),l.bl.forEach(([,f,,u])=>{r(Ha(u,f==="med"?19:f==="mall"?7:6),"#cfc9bb"),f==="med"&&(r(Ha(u,15),"#86a866"),r(Ha(u,7),"#d9d3c5")),f==="school"&&r(Ha(u,-8),"#9dba74")}),Object.entries(l.ranh).forEach(([f,u])=>{r(u,{ven:"#d9cdb6",kt:"#b9b2a6",lhk:"#b7a795"}[f]||"#8dac69"),s(i,u,1),i.strokeStyle="#d3ccbc",i.lineWidth=2*t,i.stroke()}),l.dnt.forEach(f=>{m(a(f,!1),6.4,"#d3ccbc"),m(a(f,!1),3.4,"#83878a")});for(let[f,u]of Object.entries(l.kn)){let p=f==="kt"||f==="ven"||f==="lhk";p||(u.forEach(M=>r(o(M[0],M[1],M[4]*Math.PI/180,M[2]+9,M[3]+8.4),"#83878a")),u.forEach(M=>r(o(M[0],M[1],M[4]*Math.PI/180,M[2]+2.6,M[3]+2.4),"#cdc7b9"))),u.forEach(M=>r(o(M[0],M[1],M[4]*Math.PI/180,M[2]+.8,M[3]+.6),p?"#c8bfae":"#86a065"))}l.nt.forEach(([f,u,p])=>r(o(f,u,p*Math.PI/180,6.6,6.6),"#86a86a")),l.cv.forEach(f=>{r(f,"#7fa65a"),s(i,f,1),i.strokeStyle="#e6dfcf",i.lineWidth=1.5*t,i.stroke();let u=(M,_,d)=>[f[M][0]+(f[_][0]-f[M][0])*d,f[M][1]+(f[_][1]-f[M][1])*d],p=[(f[0][0]+f[2][0])/2,(f[0][1]+f[2][1])/2];for(let[M,_]of[[u(0,1,.25),u(3,2,.7)],[u(0,1,.75),u(3,2,.3)],[u(0,3,.5),u(1,2,.5)]])i.beginPath(),i.moveTo(e(M[0]),n(M[1])),i.quadraticCurveTo(e(p[0])+4*t,n(p[1])-3*t,e(_[0]),n(_[1])),i.strokeStyle="#ece5d4",i.lineWidth=1.3*t,i.stroke()}),l.ep.forEach(f=>{r(f,"#84ad5c"),s(i,f,1),i.strokeStyle="#ece5d4",i.lineWidth=2.4*t,i.stroke()}),s(i,a(l.epl,!1,8)),i.strokeStyle="#ece5d4",i.lineWidth=2.6*t,i.stroke(),r(l.qt,"#e6dac4"),s(i,l.qt,1),i.strokeStyle="#cdbf9f",i.lineWidth=1.2*t,i.stroke();{let f=(u,p,M,_,d,x=0)=>{i.beginPath(),i.ellipse(u,p,M,_,x,0,7),i.fillStyle=d,i.fill()};i.save(),i.translate(e(l.cot[0]),n(l.cot[1])),i.rotate(Lx),i.scale(t,t);for(let u of[-1,1]){for(let p of[-12,12])f(u*24,p,9.4,9.4,"#7fa658"),f(u*24,p,6.8,6.8,"#efe5d2"),f(u*24,p,5.2,5.2,"#86ad5e"),f(u*24,p,2.2,2.2,"#dc8fb0");f(u*13,19,5,2.6,"#7fa658",u*.5),f(u*13,-19,5,2.6,"#7fa658",-u*.5),f(u*32.4,0,1.9,5,"#dc8fb0")}f(0,0,17,17,"#f0e6d4"),i.lineWidth=.8,i.strokeStyle="#d2a9a4";for(let u of[16.2,12.4])i.beginPath(),i.arc(0,0,u,0,7),i.stroke();for(let u=0;u<24;u++)i.save(),i.rotate(u/24*6.283),i.fillStyle=u%2?"#e2c9b4":"#e8a9b8",i.beginPath(),i.ellipse(0,-14.3,1,1.7,0,0,7),i.fill(),i.restore();f(0,0,9.6,9.6,"#d8c8aa"),f(0,0,8.4,8.4,"#7cc4d2"),f(0,0,6,6,"#efe7d6"),f(0,0,4.2,4.2,"#d2b98a"),i.restore()}m(l.hl,15,"#929a6d")},nen2({g:i,k:t,X:e,Y:n,path:s,E:r,spline:a}){let o=(c,m,f,u)=>{s(i,c),i.strokeStyle=f,i.lineWidth=m*t,i.lineCap="butt",u&&i.setLineDash(u.map(p=>p*t)),i.stroke(),i.setLineDash([]),i.lineCap="round"},l=a(r.sanho,!1);o(l,5.6,"#7ba457"),o(l,1.3,"#e9e1cf"),Rd(r).forEach(c=>{o(c,12,"#ddd2bd"),o(c,5,"#86ad5e"),o(c,1.2,"#f0e9da"),[-4.3,4.3].forEach(m=>{let[f,u]=c,p=Math.hypot(u[0]-f[0],u[1]-f[1]),M=[-(u[1]-f[1])/p*m,(u[0]-f[0])/p*m];o([[f[0]+M[0],f[1]+M[1]],[u[0]+M[0],u[1]+M[1]]],.5,"#b59a6a",[2.4,1.6])})});{let[c,m]=r.vx;for(let[f,u]of[[13.4,"#d3ccbc"],[11.8,"#62676b"],[7,"#d3ccbc"],[6.2,"#7ba457"],[2.8,"#d9a441"]])i.beginPath(),i.arc(e(c),n(m),f*t,0,7),i.fillStyle=u,i.fill()}let h=(c,m,f,u,p,M,_)=>{i.save(),i.translate(e(c),n(m)),i.beginPath(),i.arc(0,0,f*t,0,7),i.fillStyle=p,i.fill();for(let d=0;d<u;d++)i.save(),i.rotate(d/u*6.283),i.beginPath(),i.ellipse(0,-f*.55*t,f*.2*t,f*.42*t,0,0,7),i.fillStyle=d%2?M:_,i.fill(),i.restore();i.beginPath(),i.arc(0,0,f*.3*t,0,7),i.fillStyle="#9fd6de",i.fill(),i.restore()};h(...r.ktq,13,10,"#f1e6d6","#e39a5c","#c9d7da"),h(...r.hoa,11,12,"#efe6d2","#b9a27e","#d7c6a4");{let c=r.nk.find(m=>m[0]==="nhan");if(c){i.save(),i.translate(e(c[1]),n(c[2])),i.rotate(c[5]*Math.PI/180);let m=c[3]*t,f=c[4]*t;for(let u=0;u<10;u++)i.fillStyle=u%2?"#8fbb62":"#79a54f",i.fillRect(-m/2+m*u/10,-f/2,m/10+1,f);i.restore()}}},dem({n:i,nk:t,RX:e,RY:n,E:s}){i.shadowBlur=0;let r=(a,o)=>{i.beginPath(),a.forEach((l,h)=>i[h?"lineTo":"moveTo"]((l[0]-e)*t,(l[1]-n)*t)),i.closePath(),i.fillStyle=o,i.fill()};Object.entries(s.ranh).forEach(([a,o])=>r(o,a==="kt"||a==="ven"||a==="lhk"?"#9a5f26":"#1f2410"));for(let[a,o]of Object.entries(s.kn))["kt","ven","lhk"].includes(a)||o.forEach(l=>r(Ed(l[0],l[1],l[4]*Math.PI/180,l[2]+7,l[3]+7),"#74461b"));for(let a of Object.values(s.kn))a.forEach(o=>r(Ed(o[0],o[1],o[4]*Math.PI/180,o[2],o[3]),"#1c1108"));s.cv.forEach(a=>r(a,"#3c2c12")),s.ep.forEach(a=>r(a,"#2e2610")),r(s.qt,"#8a5a24"),i.lineWidth=12*t,i.strokeStyle="#8f5c26",i.beginPath(),s.kd.forEach((a,o)=>i[o?"lineTo":"moveTo"]((a[0]-e)*t,(a[1]-n)*t)),i.stroke()},chiem({op:i,o:t,rect:e,E:n}){Object.values(n.ranh).forEach(s=>{i(s,1),t.fill()}),n.nt.forEach(([s,r,a])=>{i(e(s,r,a*Math.PI/180,7,7),1),t.fill()}),n.dnt.forEach(s=>{i(s),t.lineWidth=6,t.stroke()}),i(n.qt,1),t.fill(),i(n.kd),t.lineWidth=12,t.stroke(),t.beginPath(),t.arc(n.vx[0]-Se.R[0],n.vx[1]-Se.R[1],14,0,7),t.fill();{let[s,r]=n.cauDT,a=Math.hypot(r[0]-s[0],r[1]-s[1]);i(e((s[0]+r[0])/2,(s[1]+r[1])/2,Math.atan2(r[1]-s[1],r[0]-s[0]),a+17,17),1),t.fill()}},cay({add:i,scat:t,inP:e,rnd:n,low:s,tp:r,pp:a,free:o,along:l,E:h}){let c=s?.55:1,m=(f,u,p=r,M=.7)=>{let _=f.map(g=>g[0]),d=f.map(g=>g[1]),x=Math.min(..._),S=Math.max(..._),y=Math.min(...d),R=Math.max(...d),w=(S-x)*(R-y)*u*c;for(let g=0;g<w;g++){let v=x+n()*(S-x),U=y+n()*(R-y);e(f,v,U)&&p.push([v,U,M+n()*.55])}};h.cv.forEach(f=>m(f,.035)),h.ep.forEach(f=>{m(f,.012),l([...f,f[0]],-2.4,s?9:5,(u,p)=>r.push([u,p,.85+n()*.4]))}),h.bl.forEach(([,f,,u])=>{if(f==="mall")return;let p=Ha(u,f==="med"?11:3);l([...p,p[0]],0,s?10:6,(M,_)=>r.push([M,_,.8+n()*.4]))}),h.xanh.forEach(([f,u])=>t(f,u)),h.lots.forEach(f=>{let u=f.reduce((_,d)=>_+d[0],0)/f.length,p=f.reduce((_,d)=>_+d[1],0)/f.length,M=f.map(_=>{let d=Math.hypot(_[0]-u,_[1]-p),x=Math.max(.2,1-3.4/d);return[u+(_[0]-u)*x,p+(_[1]-p)*x]});l([...M,M[0]],0,s?11:6,(_,d)=>n()<.8&&r.push([_,d,.8+n()*.45]))}),(h.lang||[]).forEach(f=>t(f,.03)),t(h.rw,.004);{let f=[...h.rw,h.rw[0]];l(f,3,s?9:5.5,(u,p)=>o(u,p)&&a.push([u,p,1+n()*.5])),l(f,-3,s?9:5.5,(u,p)=>o(u,p)&&a.push([u,p,1+n()*.5]))}l(h.sanho,0,s?11:6,(f,u)=>a.push([f+n()*2-1,u,1+n()*.35])),Rd(h).forEach(f=>{l(f,0,s?12:7,(u,p)=>a.push([u,p,1.05+n()*.25]));for(let u of[-5.4,5.4])l(f,u,s?12:7,(p,M)=>r.push([p,M,.62+n()*.2]))}),h.dnt.forEach(f=>[-2.6,2.6].forEach(u=>l(f,u,s?9:5,(p,M)=>a.push([p,M,.7+n()*.3]))))},async rieng({S:i,mat:t,low:e,night:n,Geo:s,col:r,box:a,rect:o,tex:l,mkc:h,rnd:c,E:m,along:f,inst:u,instA:p,spline:M,vm:_,o3:d,cT:x,tree:S}){let y=(A,F,V,D,C=0)=>(A.position.set(F-Fn,V,D-On),A.rotation.y=C,A.castShadow=!0,A.receiveShadow=!0,i.add(A),A),R=new s,w=A=>A.map(F=>[F[0]-Fn,F[1]-On]),g=(A,F,V,D,C,k,L,N,W)=>a(R,R,A-Fn,F-On,V,D,C,k,L,r(N),r(W||N));Me()&&await Xt();for(let A of["ven","lhk"]){let F=Wh(e),[V,D]=await Xh(A,m.kn[A],e),C=t(e,{map:F.map,roughnessMap:F.rough,roughness:1,metalness:.05,vertexColors:!0,emissive:16777215,emissiveMap:F.lit,emissiveIntensity:0});n.push([C,"emissiveIntensity",0,.95]);for(let[k,L]of[[V,C],[D,t(e,{vertexColors:!0,roughness:.85})]]){let N=new oe(k,L);N.castShadow=N.receiveShadow=!0,i.add(N)}}Me()&&await Xt();{let A=[];for(let[C,k]of Object.entries(m.kn)){let L=e?13:C==="kt"||C==="ven"?6.4:4.9;k.forEach(N=>{let W=N[4]*Math.PI/180,Z=Math.cos(W),lt=Math.sin(W);[[N[5],1],[N[6],-1]].forEach(([O,j])=>{if(!O)return;let tt=j*(N[3]/2+.55);for(let ut=-N[2]/2+1.2+c()*2;ut<N[2]/2-.6;ut+=L*(.8+c()*.4))A.push([N[0]+ut*Z-tt*lt,N[1]+ut*lt+tt*Z,.55+c()*.35,C==="kt"&&c()<.7])})})}m.qt.forEach((C,k)=>{let L=m.qt[(k+1)%4],N=m.cot,W=Math.hypot(L[0]-C[0],L[1]-C[1]);for(let Z of[.93,.84])for(let lt=2;lt<W;lt+=e?9:5){let O=C[0]+(L[0]-C[0])*lt/W,j=C[1]+(L[1]-C[1])*lt/W;Math.abs(lt-W/2)>5&&A.push([N[0]+(O-N[0])*Z,N[1]+(j-N[1])*Z,.7+c()*.3,k%2===0&&Z<.9])}});let F=new Ri(1.15,0),V=F.attributes.position,D=[];for(let C=0;C<V.count;C++){let k=(V.getY(C)+1.15)/2.3,L=.13+k*.24,N=.24+k*.27,W=.1+k*.1;D.push(L,N,W)}F.setAttribute("color",new we(D,3)),await p(F,_,A,(C,k,L)=>{d.position.set(C[0]-Fn,C[2]*1.9,C[1]-On),d.rotation.set(0,c()*6.28,0),d.scale.set(C[2],C[2]*1.25,C[2]),C[3]?L.setColorAt(k,x.setRGB(3.2+c()*.7,1.35+c()*.35,3.9+c()*.9)):L.setColorAt(k,x.setHSL(.19+c()*.11,.2+c()*.25,.66+c()*.3))})}if(Me()&&await Xt(),!e){let A=[];for(let[F,V]of Object.entries(m.kn))F!=="lhk"&&F!=="ven"&&V.forEach(D=>{let C=D[4]*Math.PI/180,k=Math.cos(C),L=Math.sin(C);[[D[5],1],[D[6],-1]].forEach(([N,W])=>{if(!N)return;let Z=W*(D[3]/2+1.75);for(let lt=-D[2]/2+2;lt<D[2]/2-2;lt+=2.1)c()<.13&&A.push([D[0]+lt*k-Z*L,D[1]+lt*L+Z*k,C])})});await p(ni([new _n(1.55,.42,.72).translate(0,.36,0),new _n(.85,.32,.64).translate(-.08,.72,0)]),t(e,{roughness:.4}),A,(F,V,D)=>{d.position.set(F[0]-Fn,0,F[1]-On),d.rotation.set(0,-F[2],0),d.scale.setScalar(1),D.setColorAt(V,x.set(["#f4f4f2","#2b2f33","#a8adb0","#b23a32","#2f5f93","#e8e6df"][c()*6|0]))})}Me()&&await Xt();let v=t(e,{color:11571046,roughness:.95,flatShading:!0}),U=t(e,{color:14724450,roughness:.7,emissive:16747050,emissiveIntensity:0});n.push([U,"emissiveIntensity",0,.5]),Me()&&await Xt();{let[A,F]=m.nui,V=(N,W,Z,lt)=>{let O=new oe(new Ri(Z,e?0:1),v);y(O,N,lt,W,c()*6),O.scale.set(1,.75+c()*.6,.8+c()*.4)};for(let N=0;N<(e?26:54);N++){let W=c()*6.283,Z=Math.sqrt(c());V(A+Math.cos(W)*Z*11.5,F+Math.sin(W)*Z*11,1.9+(1-Z)*3+c()*1.5,(1-Z)*3.6)}m.suon.forEach(([N,W])=>{let Z=e?4:7;for(let lt=0;lt<Z;lt++){let O=lt/(Z-1);V(N[0]+(W[0]-N[0])*O,N[1]+(W[1]-N[1])*O,2.1-O*1.1+c()*.5,.5-O*.3)}});let D=(N,W,Z,lt,O,j)=>{for(let ut=0;ut<lt;ut++){let ft=ut/lt*6.283+.5;y(new oe(new Xe(.48,.62,O,7),U),N+Math.cos(ft)*Z,j+O/2,W+Math.sin(ft)*Z)}let tt=new oe(new wr(Z,.55,4,lt).rotateX(Math.PI/2),U);y(tt,N,j+O,W,-.5)};D(A+2.2,F+1.5,2.9,5,8.2,5.2),D(A-4.6,F+3,2.2,4,5.2,4.4),y(new oe(new Xe(3.4,3.8,1,12),U),A+2.2,5.1,F+1.5);for(let[N,W]of[[-3,-6],[5,-5.4]])y(new oe(new Xe(.5,.65,4.6,7),U),A+N,5.4,F+W),y(new oe(new Xe(1.5,1.1,.6,9),U),A+N,7.9,F+W);let[C,k]=h(64,128);k.fillStyle="#bfe9f2",k.fillRect(0,0,64,128);for(let N=0;N<60;N++)k.fillStyle=`rgba(255,255,255,${.25+c()*.5})`,k.fillRect(c()*64,c()*60,1+c()*2,30+c()*90);let L=new oe(new bn(6.4,6),t(e,{map:l(C),roughness:.3,side:$e,emissive:6738175,emissiveIntensity:0}));n.push([L.material,"emissiveIntensity",0,.35]),L.position.set(m.thac[0]-Fn,2.9,m.thac[1]-On),L.rotation.set(-.25,Math.PI+m.thac[2],0,"YXZ"),i.add(L)}Me()&&await Xt();{let A=t(e,{color:11102524,roughness:.95}),F=t(e,{color:12883290,roughness:.95}),V=t(e,{color:15324072,emissive:16756810,emissiveIntensity:0});n.push([V,"emissiveIntensity",0,1]),m.la.forEach(([D,C,k,L],N)=>{if(y(new oe(new Xe(k*.8,k*.8,k*.42,14),V),D,k*.21,C),L){let W=y(new oe(new Ci(k*1.15,18,8,0,6.3,0,1.571),F),D,k*.34,C);W.scale.y=.78}else y(new oe(new xn(k*1.15,k*.95,14),N%3===1?F:A),D,k*.42+k*.47,C)})}Me()&&await Xt();let P=["#e2493c","#f08a2c","#f5cf3a","#4fae63","#2f95d3","#6a5bc0"],$=(A,F,V,D,C,k,L,N)=>{let W=F[0]-A[0],Z=F[1]-A[1],lt=Math.hypot(W,Z),O=Math.atan2(Z,W),j=8;for(let ut=0;ut<j;ut++){let ft=(ut+.5)/j,bt=V*Math.sin(Math.PI*ft)+.9;g(A[0]+W*ft,A[1]+Z*ft,O,lt/j+.25,D,bt-.5,bt,C,"#efe9dc")}let tt=[];for(let ut=0;ut<k;ut++){let ft=(ut+.5)/k,bt=V*Math.sin(Math.PI*ft)+.7,qt=L*(.62+.38*Math.abs(Math.sin(ft*Math.PI*2.5))),J=new wr(qt,.16,e?4:6,e?10:18,Math.PI).rotateY(Math.PI/2-O).translate(A[0]+W*ft-Fn,bt,A[1]+Z*ft-On),q=r(N[ut%N.length]),at=[];for(let _t=0;_t<J.attributes.position.count;_t++)at.push(...q);J.setAttribute("color",new we(at,3)),tt.push(J)}if(tt.length){let ut=t(e,{vertexColors:!0,roughness:.45,emissive:16777215,emissiveIntensity:0});ut.emissive.set(16754250),n.push([ut,"emissiveIntensity",0,.28]);let ft=new oe(ni(tt),ut);ft.castShadow=!0,i.add(ft)}};m.cau.forEach(([A,F],V)=>$(A,F,2.2,3.2,"#d8cfbd",V?9:20,V?2.3:3.6,V===1?["#f4efe2","#e7d7b4"]:V?["#f4f6f6","#9fd6de"]:P)),wd({S:i,low:e,night:n,mat:t,box:a},m.cauDT),$(...m.cauS,4,3.4,"#d6c7ae",16,3,P),m.cauV.forEach(([A,F])=>$(A,F,1.5,2,"#e8dcc4",0,0,P)),Me()&&await Xt();{let[A,F,V]=m.cong,D=Math.cos(V),C=Math.sin(V);for(let k of[-3.4,3.4])g(A+D*k,F+C*k,V,1.5,1.5,0,6,"#c9a26a","#a67f4c"),g(A+D*k,F+C*k,V,2.2,2.2,0,1.2,"#a67f4c");g(A,F,V,9,1,5.6,6.6,"#8a5f38","#a9763f")}Me()&&await Xt();{let A=t(e,{color:10119999,roughness:.9});m.truot.forEach(([F,V,D,C,k],L)=>{let N=[D-F,C-V],W=[-N[1]*.2,N[0]*.2],Z=[0,.1,.25,.4,.55,.7,.85,1].map(O=>{let j=Math.sin(O*6.283*(L%2?1:.5))*(L%3?1:-1);return new Y(F+N[0]*O+W[0]*j-Fn,k*(1-O)**1.2+.6,V+N[1]*O+W[1]*j-On)}),lt=new oe(new Ns(new ps(Z),e?12:26,.62,5),t(e,{color:["#2f74c9","#e23b34","#f2c32f","#2aa57a","#e8772e","#2f9ccf"][L%6],roughness:.35}));lt.castShadow=!0,i.add(lt),L%2===0&&(y(new oe(new _n(2.4,k,2.4),A),F,k/2,V,.4),y(new oe(new xn(2.4,2,4),t(e,{color:11102524})),F,k+1.4,V,.4+Math.PI/4))})}Me()&&await Xt();{let A=[];m.o.forEach(([F,V,D])=>{for(let C=0;C<(e?7:16);C++)A.push([F+(c()-.5)*D*2,V+(c()-.5)*D*1.4])}),u(new xn(1.15,.6,8).translate(0,1.5,0),t(e,{roughness:.8}),A,(F,V,D)=>{d.position.set(F[0]-Fn,0,F[1]-On),d.rotation.set(0,c()*6,0),d.scale.setScalar(.9+c()*.4),D.setColorAt(V,x.set(["#e8453c","#ffc42e","#2fa8d8","#ffffff","#f2792b","#3fae6a"][V%6]))})}Me()&&await Xt();{let A=t(e,{color:13120812,roughness:.7,emissive:16726560,emissiveIntensity:0}),F=[],V=new xn(2,1.3,8);n.push([A,"emissiveIntensity",0,.75]);let D=m.kn.lhk;for(let C=0;C+1<D.length;C+=2){let k=D[C],L=D[C+1],N=(k[4]+L[4])/2*Math.PI/180,W=Math.cos(N),Z=Math.sin(N),lt=(k[0]+L[0])/2,O=(k[1]+L[1])/2,j=Math.hypot(k[0]-L[0],k[1]-L[1])/2-2.6;for(let tt of[-.3,.05,.36]){let ut=lt+tt*k[2]*W,ft=O+tt*k[2]*Z;y(new oe(V,A),ut,3.1,ft),y(new oe(new Xe(1.3,1.4,2.5,8),U),ut,1.25,ft)}for(let tt=-k[2]/2+3;tt<k[2]/2-2;tt+=4)for(let ut=-j;ut<=j;ut+=1.3)F.push([lt+tt*W-ut*Z,O+tt*Z+ut*W,4.3+Math.abs(ut)/j*.7])}u(new Ci(.34,6,5),A,F,(C,k,L)=>{d.position.set(C[0]-Fn,C[2],C[1]-On),d.rotation.set(0,0,0),d.scale.set(1,1.2,1),L.setColorAt(k,x.set("#ffffff"))})}Me()&&await Xt();{let[A,F]=m.cot,V=t(e,{color:15326400,roughness:.5,emissive:16757575,emissiveIntensity:0}),D=t(e,{color:14066492,roughness:.35,metalness:.5,emissive:16757575,emissiveIntensity:0});n.push([V,"emissiveIntensity",0,.55],[D,"emissiveIntensity",0,1]),y(new oe(new Xe(3.6,4.4,1.6,8),V),A,.8,F),y(new oe(new Xe(.85,1.5,13.4,8),V),A,8.2,F);for(let C of[4,8,12])y(new oe(new Xe(1.75,1.75,.35,8),D),A,C,F);y(new oe(new Xe(1.9,.8,1.5,8),D),A,15.4,F),y(new oe(new xn(.5,2.6,6),D),A,17.4,F)}Me()&&await Xt();{let[A,F]=m.ktq,V=t(e,{color:9425884,roughness:.15,metalness:.3,emissive:5883864,emissiveIntensity:0}),D=t(e,{color:14707260,roughness:.6,side:$e,emissive:16742970,emissiveIntensity:0});n.push([V,"emissiveIntensity",0,.7],[D,"emissiveIntensity",0,.5]),y(new oe(new Xe(3.4,3.4,2,12),V),A,1,F),y(new oe(new xn(4.4,1.6,12,1,!0),D),A,2.9,F);let[C,k]=m.dong,L=t(e,{color:11818298,roughness:.8,emissive:16751178,emissiveIntensity:0}),N=t(e,{color:15918799,roughness:.7,emissive:16760938,emissiveIntensity:0});n.push([L,"emissiveIntensity",0,.28],[N,"emissiveIntensity",0,.6]),y(new oe(new _n(3.6,17,3.6),L),C,8.5,k,.4),y(new oe(new _n(4.2,4,4.2),N),C,19,k,.4),y(new oe(new _n(4.8,.6,4.8),N),C,21.2,k,.4),y(new oe(new xn(3,6,4),t(e,{color:4161394,roughness:.7})),C,24.5,k,.4+Math.PI/4)}Me()&&await Xt();{let A=m.bl.find(O=>O[1]==="mall")[3],F=10,V=A.reduce((O,j)=>[O[0]+j[0]/4,O[1]+j[1]/4],[0,0]);A.forEach((O,j)=>{let tt=A[(j+1)%4],ut=Math.hypot(tt[0]-O[0],tt[1]-O[1]),ft=Math.atan2(tt[1]-O[1],tt[0]-O[0]);for(let bt of[2.3,4.7])g((O[0]+tt[0])/2,(O[1]+tt[1])/2,ft,ut+.5,.7,bt,bt+.28,"#c9b28a");for(let bt=5;bt<ut-3;bt+=5)g(O[0]+(tt[0]-O[0])*bt/ut,O[1]+(tt[1]-O[1])*bt/ut,ft,.5,.6,0,7.1,"#e6dccb")});let D=Math.atan2(A[1][1]-A[0][1],A[1][0]-A[0][0]),C=Math.cos(D),k=Math.sin(D),L=(O,j)=>[V[0]+O*C-j*k,V[1]+O*k+j*C];for(let[O,j,tt,ut]of[[-20,21,16,4],[0,21,16,4],[20,21,16,4],[-20,-21,16,4],[20,-21,16,4]]){let ft=L(O,j);g(ft[0],ft[1],D,tt,ut,F,F+.8,"#9fc9d2","#bfe3ea")}for(let O=0;O<16;O++){let j=L(-29+O%8*8.2,O<8?-28.5:28.5);g(j[0],j[1],D,3,2.2,F,F+1.2,"#c4c8c9","#d6d9d9")}let N=t(e,{color:8830155,roughness:.12,metalness:.35,emissive:16765578,emissiveIntensity:0});n.push([N,"emissiveIntensity",0,.8]),y(new oe(new Xe(7.5,7.5,11,28),N),A[1][0]-2,5.5,A[1][1]+2),y(new oe(new Xe(8.2,8.2,.5,28),t(e,{color:15986144})),A[1][0]-2,11.2,A[1][1]+2);let[W,Z]=h(512,96);Z.fillStyle="#b3202a",Z.fillRect(0,0,512,96),Z.fillStyle="#fff",Z.font='700 58px "Be Vietnam Pro", Arial, sans-serif',Z.textAlign="center",Z.textBaseline="middle",Z.fillText("VINCOM MEGA MALL",256,51,480);let lt=new Sn({map:l(W)});[[2,3],[1,2],[0,1]].forEach(([O,j])=>{let tt=A[O],ut=A[j],ft=Math.hypot(ut[0]-tt[0],ut[1]-tt[1]),bt=(tt[0]+ut[0])/2,qt=(tt[1]+ut[1])/2,J=bt-V[0],q=qt-V[1],at=Math.hypot(J,q),_t=new oe(new bn(17,2.5),lt);_t.position.set(bt+J/at*.7-Fn,5.95,qt+q/at*.7-On),_t.rotation.y=Math.atan2(J,q),i.add(_t)})}Me()&&await Xt();{let[A,F]=m.kd,V=Math.atan2(F[1]-A[1],F[0]-A[0]);for(let D of[A,F])for(let C of[-6.4,6.4])g(D[0]-Math.sin(V)*C,D[1]+Math.cos(V)*C,V,1.6,1.6,0,6.4,"#eadfc8","#c9a24a")}Me()&&await Xt();{let A=[];(m.lang||[]).forEach(V=>{let D=V.map(lt=>lt[0]),C=V.map(lt=>lt[1]),k=Math.min(...D),L=Math.max(...D),N=Math.min(...C),W=Math.max(...C),Z=(L-k)*(W-N)/(e?90:42);for(let lt=0;lt<Z;lt++){let O=k+c()*(L-k),j=N+c()*(W-N),tt=V,ut=!1;for(let ft=0,bt=tt.length-1;ft<tt.length;bt=ft++)tt[ft][1]>j!=tt[bt][1]>j&&O<(tt[bt][0]-tt[ft][0])*(j-tt[ft][1])/(tt[bt][1]-tt[ft][1])+tt[ft][0]&&(ut=!ut);ut&&A.push([O,j,c()<.6?.25:1.8])}});let F=new gn(new _n(1,1,1).translate(0,.5,0),new ln,A.length);A.forEach((V,D)=>{d.position.set(V[0]-Fn,0,V[1]-On),d.rotation.set(0,V[2]+c()*.3,0),d.scale.set(2.6+c()*2.2,2+c()*2.6,2+c()*1.4),d.updateMatrix(),F.setMatrixAt(D,d.matrix),F.setColorAt(D,x.set(["#c6bda9","#b5ab98","#a5695a","#cfc6b6","#98a0a4","#b08a74","#8b5d50"][c()*7|0]))}),F.castShadow=F.receiveShadow=!0,i.add(F)}let K=new oe(R.build(),t(e,{vertexColors:!0,roughness:.8}));K.castShadow=K.receiveShadow=!0,i.add(K)},xq:{tam:[600,660],vanh:[640,470],mep:()=>!1,out:i=>{let t=[[-1448,804],[-696,711],[18,520]],e=[[832,269],[900,218],[975,145],[1093,39],[1196,-54]];return[[14,[[-3266,-3622],[-1295,-2382],[-752,-2152],[358,-1302],[700,-777],[924,-601],[957,-559],[1017,-428],[1207,-31],[1287,122],[1634,498],[2145,828],[3160,1274],[4634,1978]]],[16,i(t,2600)],[16,e],[11,[[534,420],[505,350],[452,222],[330,-72],[300,-160]]],[8,[[1156,960],[1320,1010],[1900,1180],[3600,1500]]]]},river:[[-4700,-4300],[-3568,-3041],[-2939,-1873],[-2222,-1335],[-1640,-796],[-2313,372],[-2582,998],[-2300,2200],[-2041,3779],[-1900,5200]],canal:[[-1916,-292],[-1420,-295],[-1302,-276],[-1176,-212],[-1053,-155],[-917,-136],[-848,-130],[-715,-151],[-574,-178],[-444,-202],[-320,-242],[-255,-270],[-181,-262],[-159,-194],[-130,-148],[7,-167],[80,-152],[216,-149],[285,-146],[354,-132],[425,-116],[493,-105],[558,-107],[615,-141],[680,-167],[747,-142],[805,-97],[855,-48],[905,-3],[960,47],[1007,98],[1044,157],[1138,258],[1239,354],[1322,470],[1353,606],[1389,735],[1456,851],[1529,962],[1684,1228],[2100,1900],[3e3,3400]],lanes:[[[-775,443],[-696,711],[-563,1053],[-300,1900],[-200,3600]],[[-1260,-418],[-1100,300],[-900,760]],[[1040,742],[1300,700],[1574,508]],[[345,1090],[420,1500],[380,2300],[700,3600]],[[880,1098],[1050,1400],[1600,1900]]],lang:[[-110,640,120],[-60,860,125],[40,1010,120],[-250,760,130],[180,1180,120],[420,1230,120],[700,1230,125],[960,1190,120],[1180,1110,105],[1130,760,110],[1160,560,110],[1080,420,95],[1030,300,90],[1300,880,120],[-130,380,110],[-260,520,110],[1290,640,100],[1180,180,100]],thua:(i,t)=>i>-300&&i<1100&&t>-500&&t<480,ecoCum:[[-250,-170,6],[-120,-250,5],[40,-190,6],[170,-80,6],[250,60,5],[120,110,5],[-40,20,5],[-190,60,5],[60,230,5],[200,240,4],[-120,210,4]],den:[-260,900,90,380],quang:[[Yh[0]-200,Yh[1],1150,160],[-1900,-2200,3e3,460]],cum:Td,tranh:(i,t)=>qh.some(e=>Px(e,i,t)),ve({g:i,k:t,X:e,Y:n,P:s,det:r}){let a=(o,l)=>{s(o,1),i.fillStyle=l,i.fill()};qh.forEach(o=>a(o,"#8f9484")),Ad.forEach(o=>a(o,"#4f97a5")),r&&ic.forEach(([o,l,h,c,m])=>{i.save(),i.translate(e(o),n(l)),i.rotate(m*Math.PI/180),i.fillStyle="#c9c2b2",i.fillRect(-(h/2+1.2)*t,-(c/2+1.2)*t,(h+2.4)*t,(c+2.4)*t),i.restore()})},veDem({g:i,k:t,X:e,Y:n,rnd:s,pick:r}){ic.forEach(([a,o,l,h,c])=>{let m=c*Math.PI/180,f=Math.cos(m),u=Math.sin(m);for(let p=-l/2;p<l/2;p+=5)for(let M of[-6,6])s()<.45||(i.globalAlpha=.4+s()*.5,i.fillStyle=r(["#ffca7a","#ffb65c","#ffe2b0"]),i.fillRect(e(a+p*f-M*u),n(o+p*u+M*f),Math.max(1,1.5*t),Math.max(1,1.5*t)))}),i.globalAlpha=1},them({S:i,night:t,low:e,rnd:n,o3:s,cT:r}){let a=ic,o=new _n(1,1,1).translate(0,.5,0),l=o.attributes.normal,h=[];for(let f=0;f<l.count;f++){let u=l.getY(f)>.5?[.42,.44,.47]:[.95,.92,.86];h.push(...u)}o.setAttribute("color",new we(h,3));let c=new ln({vertexColors:!0,emissive:16754784,emissiveIntensity:0});t.push([c,"emissiveIntensity",0,.03]);let m=new gn(o,c,a.length);a.forEach(([f,u,p,M,_],d)=>{s.position.set(f-Fn,-.6,u-On),s.rotation.set(0,-_*Math.PI/180,0),s.scale.set(p,5.6+n()*.8,M),s.updateMatrix(),m.setMatrixAt(d,s.matrix),m.setColorAt(d,r.set(["#ffffff","#fbf3e6","#f4eadc","#eef0f0"][n()*4|0]))}),m.castShadow=!e,i.add(m)}},TYPES:{a:"m\u1ECDi lo\u1EA1i",0:"Studio",1:"1PN v\xE0 1PN+1",2:"2PN v\xE0 2PN+1",3:"3PN tr\u1EDF l\xEAn",lk:"li\u1EC1n k\u1EC1",sh:"shophouse",bt:"bi\u1EC7t th\u1EF1"},HANG:[["a","M\u1ECDi lo\u1EA1i"],["0","Studio"],["1","1PN, 1PN+1"],["2","2PN, 2PN+1"],["3","3PN tr\u1EDF l\xEAn"]],HANGTT:[["lk","Li\u1EC1n k\u1EC1"],["sh","Shophouse"],["bt","Bi\u1EC7t th\u1EF1"]],gia:"gi\xE1 rao",dv:"n\u01A1i",khu2:!0,chung:()=>"c\u1EA3 d\u1EF1 \xE1n",ten:(i,t)=>i.replace("LUMI\xC8RE ","").replace(/^The /,"").replace("Masteri ","").replace(" Square",t?"":" Square"),bong:[640,500],gh:[590,460],toaEco:"TR-N3",nha:(i,t)=>i?[1500,[560,640],[.16,.62,.76]]:[t>1.6?930:990,[610,650],[-.16,.47,.86]],tam:{am:[[590,640],[620,650]],nk:[[600,640],[600,640]]},goc:{song:[[905,800,112],[806,566,6]],ngoc:[[1040,965,105],[890,790,2]],empire:[[552,905,92],[430,690,6]],kinhdo:[[662,842,30],[556,600,6]],venice:[[520,560,88],[660,345,4]]},land:["royal-wave","vincom","ho-ngoc-trai","the-venice","cau-dong-tay"],nkz:{ep:"tr"},marks:i=>[["Ecopark, c\xE1ch 4\u20135,5 km",i[0],i[1],74,2],["Royal Wave Park",821,600,22,1],["H\u1ED3 Ng\u1ECDc Trai",800,850,3,1],["Empire Park",441,690,3,1],["Silk Park",166,655,3],["The Venice",690,320,9,1],["Vincom Mega Mall",506,478,12,1],["Vinschool",200,545,9],["Vinmec",1107,961,14],["C\u1EA7u \u0110\xF4ng T\xE2y",616,394,17,1],["\u0110\u1EA1i l\u1ED9 Kinh \u0110\xF4 \xC1nh S\xE1ng",560,612,3,1],["V\xE0nh \u0111ai 3.5",268,470,3,2],["Cao t\u1ED1c H\xE0 N\u1ED9i \u2013 H\u1EA3i Ph\xF2ng",150,676,3,2],["\u0110\u1EA1i l\u1ED9 San H\xF4",617,610],["\u0110\u01B0\u1EDDng \u0110\u1EA1i D\u01B0\u01A1ng",560,846],["\u0110\u01B0\u1EDDng Bi\u1EC3n Xanh",333,602],["Ocean Park 3",470,170,8,1]],matnha:(i,t)=>Wh(t),async khoinha(i,t,e){let n=t.env,s=i.z,[r,a]=await Xh(s,[...n.kn[s]||[],...s==="san-ho"?n.kn["pho-bien"]||[]:[]],e,s==="ngoc-trai"?n.nt:null),[o,l]=bd(n.ranh[s]);return[r,a,7.5,[],o,l]}};var[Ji,Ki]=Se.O,Dx=1.45,an=Se.xq,jn=Se.eco,ws=11,ye=()=>(ws=ws*16807%2147483647)/2147483647,bs=(i,t)=>{let e=document.createElement("canvas");return e.width=i,e.height=t,[e,e.getContext("2d")]},Hs=i=>{let t=new Ei(i);return t.colorSpace=cn,t.anisotropy=8,t},Fi=i=>i[ye()*i.length|0],Nx=i=>{let t=16807n,e=BigInt(i),n=1n,s=2147483647n;for(;e;e>>=1n)e&1n&&(n=n*t%s),t=t*t%s;ws=Number(BigInt(ws)*n%s)},Ux=[.3,1.2].map(i=>[Math.cos(i),Math.sin(i)]);async function Cd(i,t,e,n,s,r,a,o){let c=an.tam,m=(At,Ft)=>{let z=At.length,Ct=At[0],Dt=At[Math.min(3,z-1)],Wt=At[z-1],Mt=At[Math.max(0,z-4)],wt=(Ut,Qt)=>{let I=Ut[0]-Qt[0],T=Ut[1]-Qt[1],Q=Math.hypot(I,T);return[Ut[0]+I/Q*Ft,Ut[1]+T/Q*Ft]};return[wt(Ct,Dt),...At,wt(Wt,Mt)]},f=m(s,5200),u=an.mep,p=an.out?an.out(m):r.filter(At=>At[0]>=6&&(u(At[1][0])||u(At[1][At[1].length-1]))).map(([At,Ft])=>[At,m(Ft,2600)]),{river:M,canal:_,lanes:d,thua:x=(At,Ft)=>At>c[0]+200&&Ft>c[1]}=an,S=[],y=(At,Ft,z)=>{a(o,At,Ft)||Math.hypot(At-jn[0],(Ft-jn[1])*1.3)<430||S.push([At,Ft,z,ye()*3])};an.lang.forEach(At=>y(...At));for(let At=0;At<260;At++){let Ft=ye()*6.283,z=900+ye()*3500,Ct=c[0]+Math.cos(Ft)*z,Dt=c[1]+Math.sin(Ft)*z;x(Ct,Dt)&&ye()<.45||y(Ct,Dt,90+ye()*190*(Ct<c[0]?1.35:1))}let R=["#97917f","#8a6354","#7f8280","#a39d8d","#737d82","#956f60","#aaa493"],w=async(At,Ft,z)=>{let Ct=At/(Ft*2),Dt=c[0]-Ft,Wt=c[1]-Ft,[Mt,wt]=bs(At,At),Ut=Tt=>(Tt-Dt)*Ct,Qt=Tt=>(Tt-Wt)*Ct,I=(Tt,It)=>{wt.beginPath(),Tt.forEach((ht,xt)=>wt[xt?"lineTo":"moveTo"](Ut(ht[0]),Qt(ht[1]))),It&&wt.closePath()},T=(Tt,It,ht)=>Tt+ht>Dt&&Tt-ht<Dt+2*Ft&&It+ht>Wt&&It-ht<Wt+2*Ft;wt.fillStyle="#73834f",wt.fillRect(0,0,At,At),wt.lineCap=wt.lineJoin="round",ws=23;let Q=z?62:190,Et=["#7f8d56","#8d9560","#6c7f49","#9a9a69","#5f7443","#87935a","#a19c72"];for(let Tt=Wt-Q;Tt<Wt+2*Ft+Q;Tt+=Q){Me()&&await Xt();for(let It=Dt-Q;It<Dt+2*Ft+Q;It+=Q*1.25){let ht=It+ye()*Q*.4,xt=Tt+ye()*Q*.4,kt=Math.sin(ht*.0017+xt*.0011)*1.2+(ye()-.5)*.25,zt=Math.cos(kt),H=Math.sin(kt);wt.setTransform(zt,H,-H,zt,Ut(ht),Qt(xt));let yt=Q*(1+ye()*.5)*Ct,Lt=Q*(.8+ye()*.4)*Ct,Gt=2+(ye()*4|0),ee=Fi(Et);for(let Jt=0;Jt<Gt;Jt++)wt.globalAlpha=.55+ye()*.35,wt.fillStyle=ye()<.55?ee:Fi(Et),wt.fillRect(-yt/2,-Lt/2+Lt*Jt/Gt,yt,Lt/Gt-(z?.8:.4))}}wt.setTransform(1,0,0,1,0,0),wt.globalAlpha=1,[[M,270,"#8f8b72"],[M,225,"#8a7f66"],[_,34,"#71805a"],[_,22,"#5f7a74"]].forEach(([Tt,It,ht])=>{I(Tt),wt.strokeStyle=ht,wt.lineWidth=It*Ct,wt.stroke()});{let[Tt,It]=jn;wt.save(),wt.translate(Ut(Tt),Qt(It)),wt.scale(1,.8);let ht=wt.createRadialGradient(0,0,60*Ct,0,0,420*Ct);ht.addColorStop(0,"#5a7646"),ht.addColorStop(.75,"rgba(96,122,74,.85)"),ht.addColorStop(1,"rgba(96,122,74,0)"),wt.fillStyle=ht,wt.beginPath(),wt.arc(0,0,420*Ct,0,7),wt.fill(),wt.restore(),[[-120,30,90,34],[90,-60,70,26],[140,110,100,30]].forEach(([xt,kt,zt,H])=>{wt.fillStyle="#50828a",wt.beginPath(),wt.ellipse(Ut(Tt+xt),Qt(It+kt),zt*Ct,H*Ct,.3,0,7),wt.fill()})}for(let[Tt,It,ht]of S){if(!T(Tt,It,ht*1.4))continue;for(let zt=0;zt<5;zt++)wt.globalAlpha=.5,wt.fillStyle=Fi(["#5b6d43","#66754b","#7c7f60"]),wt.beginPath(),wt.ellipse(Ut(Tt+(ye()-.5)*ht),Qt(It+(ye()-.5)*ht*.8),ht*(.5+ye()*.3)*Ct,ht*(.4+ye()*.3)*Ct,ye()*3,0,7),wt.fill();wt.globalAlpha=1;let xt=ht*ht/(z?40:420),kt=z?1:2.8;for(let zt=0;zt<xt;zt++){zt%48===0&&Me()&&await Xt();let H=ye()*6.283,yt=Math.sqrt(ye())*ht*(.8+.25*Math.sin(H*3+Tt)),[Lt,Gt]=Ux[Math.sin(H)>0?0:1];wt.setTransform(Lt,Gt,-Gt,Lt,Ut(Tt+Math.cos(H)*yt),Qt(It+Math.sin(H)*yt*.82)),wt.fillStyle=Fi(R),wt.fillRect(-2.4*kt*Ct,-1.5*kt*Ct,4.8*kt*Ct,3*kt*Ct),zt%3===0&&(wt.setTransform(1,0,0,1,0,0),wt.fillStyle="#4c613a",wt.beginPath(),wt.arc(Ut(Tt+Math.cos(H+.4)*yt),Qt(It+Math.sin(H+.4)*yt*.8),2.2*kt*Ct,0,7),wt.fill())}wt.setTransform(1,0,0,1,0,0)}Me()&&await Xt();let gt=(Tt,It,ht)=>{I(Tt),wt.strokeStyle=ht,wt.lineWidth=Math.max(z?.8:.9,It*Ct),wt.stroke()};return d.forEach(Tt=>{gt(Tt,11,"#8f8f7c"),gt(Tt,7,"#85857f")}),p.forEach(([Tt,It])=>{gt(It,Tt+4,"#a5a290"),gt(It,Tt,"#75787a")}),an.ve&&(await Xt(),an.ve({g:wt,k:Ct,X:Ut,Y:Qt,P:I,ln:gt,det:z,rnd:ye,pick:Fi})),gt(f,24,"#8a8f72"),gt(f,17,"#74787a"),gt(f,1.6,"#a9ada6"),Mt},g=async(At,Ft)=>{let z=At/(Ft*2),Ct=c[0]-Ft,Dt=c[1]-Ft,[Wt,Mt]=bs(At,At),wt=I=>(I-Ct)*z,Ut=I=>(I-Dt)*z;ws=41,Mt.fillStyle="#000",Mt.fillRect(0,0,At,At),Mt.lineCap="round";let Qt=(I,T,Q)=>{Mt.beginPath(),I.forEach(Et=>Et.forEach((gt,Tt)=>Mt[Tt?"lineTo":"moveTo"](wt(gt[0]),Ut(gt[1])))),Mt.strokeStyle=Q,Mt.lineWidth=Math.max(1,T*z),Mt.shadowColor="#ff9a3c",Mt.shadowBlur=16*z,Mt.stroke()};Qt(d,5,"#6e4a22"),new Set(p.map(I=>I[0])).forEach(I=>Qt(p.filter(T=>T[0]===I).map(T=>T[1]),I*.7,"#8f5e28")),Qt([f],13,"#a96a2c"),Mt.shadowBlur=0,an.veDem&&(await Xt(),an.veDem({g:Mt,k:z,X:wt,Y:Ut,rnd:ye,pick:Fi}));for(let[I,T,Q]of S){let Et=Math.ceil(Q*Q/150);if(I+Q<Ct-9||I-Q>Ct+2*Ft+9||T+Q<Dt-9||T-Q>Dt+2*Ft+9){Nx(Et*5);continue}for(let gt=0;gt<Et;gt++){gt%48===0&&Me()&&await Xt();let Tt=ye()*6.283,It=Math.sqrt(ye())*Q;Mt.globalAlpha=.35+ye()*.65,Mt.fillStyle=Fi(["#ffca7a","#ffb65c","#fff0cf","#cfe0ff"]);let ht=Math.max(1,(1+ye()*1.6)*z);Mt.fillRect(wt(I+Math.cos(Tt)*It),Ut(T+Math.sin(Tt)*It*.82),ht,ht)}}return Mt.globalAlpha=1,Wt},v=async(At,Ft,z,Ct,Dt)=>{let Wt=await w(At,Ft,z);await Xt();let Mt=await g(Dt,Ft);await Xt();let wt=new ln({map:Hs(Wt),emissive:16777215,emissiveMap:Hs(Mt),emissiveIntensity:0});n.push([wt,"emissiveIntensity",0,.85]);let Ut=new oe(new bn(Ft*2,Ft*2),wt);return Ut.rotation.x=-Math.PI/2,Ut.position.set(c[0]-Ji,Ct,c[1]-Ki),Ut.renderOrder=z?-.5:-1,i.add(Ut),wt};await v(e?1024:2048,4600,0,-2.2,e?1024:2048);{let At=await v(e?2048:3072,1350,1,-.7,e?1024:2048),[Ft,z]=bs(128,128),Ct=z.createImageData(128,128),Dt=Array.from({length:128},(Wt,Mt)=>{let wt=0;for(let Ut=16;Ut<112;Ut++)wt+=Math.exp(-((Mt-Ut)**2)/98);return wt/17.546});for(let Wt=0;Wt<16384;Wt++){let Mt=255*Dt[Wt&127]*Dt[Wt>>7];Ct.data.set([Mt,Mt,Mt,255],Wt*4)}z.putImageData(Ct,0,0),At.alphaMap=new Ei(Ft),At.transparent=!0,At.depthWrite=!1}let U=new en,P=new pe,$=(At,Ft)=>!a(o,At,Ft)&&!(an.tranh&&an.tranh(At,Ft)),K=(At,Ft,z)=>f.some((Ct,Dt)=>{let Wt=f[Dt+1];if(!Wt)return!1;let Mt=Wt[0]-Ct[0],wt=Wt[1]-Ct[1],Ut=Math.max(0,Math.min(1,((At-Ct[0])*Mt+(Ft-Ct[1])*wt)/(Mt*Mt+wt*wt)));return Math.hypot(Ct[0]+Mt*Ut-At,Ct[1]+wt*Ut-Ft)<z})||p.some(([Ct,Dt])=>Dt.some((Wt,Mt)=>{let wt=Dt[Mt+1];if(!wt)return!1;let Ut=wt[0]-Wt[0],Qt=wt[1]-Wt[1],I=Math.max(0,Math.min(1,((At-Wt[0])*Ut+(Ft-Wt[1])*Qt)/(Ut*Ut+Qt*Qt)));return Math.hypot(Wt[0]+Ut*I-At,Wt[1]+Qt*I-Ft)<z}));ws=77;let A=[],F=[];for(let[At,Ft,z]of S.slice(0,an.lang.length)){let Ct=z*z/(e?260:95);for(let Dt=0;Dt<Ct;Dt++){Dt%16===0&&Me()&&await Xt();let Wt=ye()*6.283,Mt=Math.sqrt(ye())*z*(.8+.25*Math.sin(Wt*3+At)),wt=At+Math.cos(Wt)*Mt,Ut=Ft+Math.sin(Wt)*Mt*.82;$(wt,Ut)&&!K(wt,Ut,19)&&(Dt%3?A:F).push([wt,Ut,Math.sin(Wt)>0?.3:1.2])}}for(let At=0;At<(e?420:1700);At++){At%16===0&&Me()&&await Xt();let Ft=ye()*6.283,z=1+ye()*.5,Ct=c[0]+Math.cos(Ft)*an.vanh[0]*z,Dt=c[1]+Math.sin(Ft)*an.vanh[1]*z;if($(Ct,Dt)&&!K(Ct,Dt,14))for(let Wt=0;Wt<3;Wt++)F.push([Ct+(ye()-.5)*26,Dt+(ye()-.5)*20,0])}let V=new _n(1,1,1).translate(0,.5,0),D=new gn(V,new ln,A.length);A.forEach(([At,Ft,z],Ct)=>{U.position.set(At-Ji,-.7,Ft-Ki),U.rotation.set(0,-z,0),U.scale.set(4+ye()*3,2.4+ye()*3.6,3+ye()*1.6),U.updateMatrix(),D.setMatrixAt(Ct,U.matrix),D.setColorAt(Ct,P.set(Fi(["#bdb5a5","#aea797","#9c7463","#c6bfb0","#94979a","#ab9a81"])))}),i.add(D),Me()&&await Xt();let C=new gn(new Ri(1,0),new ln,F.length);F.forEach(([At,Ft],z)=>{let Ct=1.7+ye()*1.9;U.position.set(At-Ji,Ct*.35,Ft-Ki),U.rotation.set(0,ye()*6,0),U.scale.set(Ct,Ct*.85,Ct),U.updateMatrix(),C.setMatrixAt(z,U.matrix),C.setColorAt(z,P.setHSL(.2+ye()*.08,.24+ye()*.12,.2+ye()*.1))}),i.add(C),await Xt(),ws=5;let k=[];(an.ecoCum||[[-210,-70,6],[-120,60,5],[-30,-90,6],[40,40,5],[130,-50,5],[200,70,5],[-10,150,4],[-190,160,3]]).forEach(([At,Ft,z])=>{let Ct=20+ye()*17,Dt=ye()*1.5;for(let Wt=0;Wt<z;Wt++)k.push([jn[0]+At+Math.cos(Dt)*(Wt-z/2)*21+(ye()-.5)*12,jn[1]+Ft+Math.sin(Dt)*(Wt-z/2)*21+(ye()-.5)*12,Math.max(16,Math.min(41,Ct+(ye()-.5)*13))*Dx,Dt+(ye()<.4?1.57:0)])}),(an.cum||[]).forEach(At=>k.push(At));let[N,W]=bs(64,128),[Z,lt]=bs(64,128);W.fillStyle="#bdb6aa",W.fillRect(0,0,64,128),lt.fillStyle="#3d2a17",lt.fillRect(0,0,64,128);for(let At=0;At<32;At++)for(let Ft=0;Ft<10;Ft++)W.fillStyle=Ft%5===2?"#a39a8c":"#6f7d86",W.fillRect(Ft*6.4+1,At*4+1,4,2.2),ye()<.5&&(lt.fillStyle=Fi(["#ffb14a","#ff9e35","#ffc56e","#d98428","#ffd9a0"]),lt.fillRect(Ft*6.4+1,At*4+1,4,2));let O=new ln({map:Hs(N),emissive:16777215,emissiveMap:Hs(Z),emissiveIntensity:0}),j=new gn(V,O,k.length);n.push([O,"emissiveIntensity",0,1.1]),n.push([O.color,"r",1,.62],[O.color,"g",1,.6],[O.color,"b",1,.74]),k.forEach(([At,Ft,z,Ct],Dt)=>{U.position.set(At-Ji,-2,Ft-Ki),U.rotation.set(0,-Ct,0),U.scale.set(17,z,9.5),U.updateMatrix(),j.setMatrixAt(Dt,U.matrix)}),i.add(j);let[tt,ut]=bs(128,64),ft=ut.createRadialGradient(64,64,0,64,64,64);[[0,"rgba(255,190,110,.8)"],[.5,"rgba(255,150,80,.25)"],[1,"rgba(255,130,70,0)"]].forEach(At=>ft.addColorStop(...At)),ut.fillStyle=ft,ut.fillRect(0,0,128,64);let bt=new Sn({map:Hs(tt),transparent:!0,opacity:0,depthWrite:!1,blending:ui,fog:!1});n.push([bt,"opacity",0,.5]),(an.quang||[[jn[0],jn[1]+260,1e3,150],[-2300,-500,2600,420]]).forEach(([At,Ft,z,Ct])=>{let Dt=new oe(new bn(z,Ct),bt);Dt.position.set(At-Ji,Ct/2-12,Ft-Ki),Dt.lookAt(0,Ct/2-12,0),Dt.renderOrder=1,i.add(Dt)}),await Xt();let qt=[],[J,q,at,_t]=an.den||[jn[0]-520,1040,1010,560],Yt=(At,Ft,z)=>{let Ct=0;for(let Dt=1;Dt<At.length;Dt++){let Wt=At[Dt-1],Mt=At[Dt],wt=Math.hypot(Mt[0]-Wt[0],Mt[1]-Wt[1]);for(Ct+=wt;Ct>=Ft;Ct-=Ft){let Ut=1-(Ct-Ft)/wt,Qt=Wt[0]+(Mt[0]-Wt[0])*Ut,I=Wt[1]+(Mt[1]-Wt[1])*Ut;Math.hypot(Qt-c[0],I-c[1])<3300&&!a(o,Qt,I)&&qt.push(Qt-Ji,z,I-Ki)}}};Yt(f,e?34:20,4),d.forEach(At=>Yt(At,e?60:34,3)),S.forEach(([At,Ft,z])=>{for(let Ct=0;Ct<(e?5:12);Ct++){let Dt=ye()*6.283,Wt=ye()*z;qt.push(At+Math.cos(Dt)*Wt-Ji,3,Ft+Math.sin(Dt)*Wt-Ki)}});for(let At=0;At<170;At++)qt.push(jn[0]+(ye()-.5)*640-Ji,2+ye()*3,jn[1]-190+ye()*380-Ki);for(let At=0;At<(e?90:170);At++)qt.push(J+ye()*q-Ji,2.5,at+ye()*_t-Ki);let[Zt,te]=bs(32,32),ue=te.createRadialGradient(16,16,0,16,16,16);[[0,"rgba(255,236,196,1)"],[.25,"rgba(255,200,120,.7)"],[1,"rgba(255,150,60,0)"]].forEach(At=>ue.addColorStop(...At)),te.fillStyle=ue,te.fillRect(0,0,32,32);let be=new Ye;be.setAttribute("position",new we(qt,3));let Te=new Ai({map:Hs(Zt),size:e?30:24,transparent:!0,opacity:0,depthWrite:!1,blending:ui,fog:!0});n.push([Te,"opacity",0,.8]);let ve=new qi(be,Te);ve.renderOrder=6,ve.frustumCulled=!1,i.add(ve),await Xt(),an.them&&an.them({S:i,night:n,low:e,rnd:ye,o3:U,cT:P,box:V,em:O,tex:Hs,mkc:bs,pick:Fi})}var[sn,rn]=Se.O,ts=1.45,sc=8.2,[ji,Qi,Bn,si]=Se.R,Id=7,xe=()=>(Id=Id*16807%2147483647)/2147483647,kn=(i,t)=>{let e=document.createElement("canvas");return e.width=i,e.height=t,[e,e.getContext("2d")]},Pn=(i,t,e=!0)=>{let n=new Ei(i);return t&&(n.wrapS=n.wrapT=Wi),e&&(n.colorSpace=cn),n.anisotropy=8,n},Fr=Se.STYLE,Ws=Se.SITE,tn=class{constructor(){this.p=[],this.n=[],this.u=[],this.c=[],this.i=[]}quad(t,e,n,s,r,a,o){let l=this.p.length/3;for(let h of[t,e,n,s])this.p.push(...h);for(let h=0;h<4;h++)this.n.push(...r),this.c.push(...o);this.u.push(...a),this.i.push(l,l+1,l+2,l,l+2,l+3)}ring(t,e,n,s=[1,1,1],r=12.8,a=8*ts,o){let l=0;t.forEach((h,c)=>{let m=t[(c+1)%t.length];l+=h[0]*m[1]-m[0]*h[1]}),l>0&&(t=[...t].reverse()),t.forEach((h,c)=>{let m=t[(c+1)%t.length],f=m[0]-h[0],u=m[1]-h[1],p=Math.hypot(f,u);if(p<.01)return;let M=Math.max(.25,Math.round(p/r*4)/4);if(this.quad([h[0],e,h[1]],[m[0],e,m[1]],[m[0],n,m[1]],[h[0],n,h[1]],[-u/p,0,f/p],[0,e/a,M,e/a,M,n/a,0,n/a],s),o){let _=this.c.length,d=x=>.5+.5*Math.min(1,x/22);[e,e,n,n].forEach((x,S)=>{for(let y=0;y<3;y++)this.c[_-12+S*3+y]*=d(x)})}})}cap(t,e,n=[1,1,1]){let s=0;t.forEach((a,o)=>{let l=t[(o+1)%t.length];s+=a[0]*l[1]-l[0]*a[1]}),s>0&&(t=[...t].reverse());let r=this.p.length/3;t.forEach(a=>{this.p.push(a[0],e,a[1]),this.n.push(0,1,0),this.c.push(...n),this.u.push(0,0)});for(let a=1;a<t.length-1;a++)this.i.push(r,r+a,r+a+1)}build(){let t=new Ye;return t.setAttribute("position",new we(this.p,3)),t.setAttribute("normal",new we(this.n,3)),t.setAttribute("uv",new we(this.u,2)),t.setAttribute("color",new we(this.c,3)),t.setIndex(this.i),t}},ii=(i,t,e)=>{let n=!1;for(let s=0,r=i.length-1;s<i.length;r=s++)i[s][1]>e!=i[r][1]>e&&t<(i[r][0]-i[s][0])*(e-i[s][1])/(i[r][1]-i[s][1])+i[s][0]&&(n=!n);return n};CanvasRenderingContext2D.prototype.roundRect||=function(i,t,e,n,s){s=Math.min(s,e/2,n/2),this.moveTo(i+s,t),this.arcTo(i+e,t,i+e,t+n,s),this.arcTo(i+e,t+n,i,t+n,s),this.arcTo(i,t+n,i,t,s),this.arcTo(i,t,i+e,t,s),this.closePath()};var Tn=(i,t,e,n,s)=>{let r=Math.cos(e),a=Math.sin(e),o=n/2,l=s/2;return[[-o,l],[o,l],[o,-l],[-o,-l]].map(([h,c])=>[i+h*r-c*a,t+h*a+c*r])},Le=i=>{let t=new pe(i);return[t.r,t.g,t.b]},An=(i,t,e,n,s,r,a,o,l,h,c)=>{let m=Tn(e,n,s,r,a);i!==t&&l>24?(i.ring(m,o,23.2,h,void 0,void 0,1),i.ring(m,23.2,l,h)):i.ring(m,o,l,h),t.cap(m,l,c||h)},Pd=()=>{let i=new tn,t=[1,1,1],e=[.8,.8,.8];return i.quad([-.5,0,1],[.5,0,1],[.5,.42,1],[-.5,.42,1],[0,0,1],new Array(8).fill(0),t),i.quad([-.5,.42,1],[.5,.42,1],[.5,.42,0],[-.5,.42,0],[0,1,0],new Array(8).fill(0),e),i.quad([-.5,0,0],[-.5,0,1],[-.5,.42,1],[-.5,.42,0],[-1,0,0],new Array(8).fill(0),e),i.quad([.5,0,1],[.5,0,0],[.5,.42,0],[.5,.42,1],[1,0,0],new Array(8).fill(0),e),i.build()};async function Jh([i,t,e,n],s,r){let h=y=>{let R=kn(512*y,512*y);return R[1].scale(y,y),R},c=r?1:2,[m,f]=h(2),[u,p]=r?kn(1,1):h(c),[M,_]=h(c),[d,x]=h(c);f.fillStyle=i,f.fillRect(0,0,512,512),p.fillStyle="#00e800",p.fillRect(0,0,512,512),_.fillStyle="#2b1905",_.fillRect(0,0,512,512),x.fillStyle="#05070d",x.fillRect(0,0,512,512);let S=(y,R,w,g)=>{let v=f.createLinearGradient(y,R,y+w,R+g);v.addColorStop(0,e),v.addColorStop(.45,"#86a3b5"),v.addColorStop(.52,e),v.addColorStop(1,"#222d35"),f.fillStyle=v,f.fillRect(y,R,w,g),f.fillStyle="rgba(255,255,255,.65)",f.fillRect(y+w/2-.7,R,1.4,g),p.fillStyle="#002400",p.fillRect(y,R,w,g);let U=xe();_.fillStyle=U<.78?["#ffd98c","#ffc25a","#ffeec4","#ffcf78"][U*40%4|0]:"#2a1a08",_.fillRect(y,R,w,g),xe()<.4&&(x.fillStyle=["#d9a65c","#ffd592","#a87a3c","#c7d3dc"][xe()*4|0],x.fillRect(y,R,w,g))};for(let y=0;y<8;y++)for(let R=0;R<4;R++){!R&&Me()&&await Xt();let w=R*128,g=y*64;if(R===1&&(f.fillStyle=t,f.fillRect(w,g,60,64)),R===3&&(f.fillStyle=t,f.fillRect(w+116,g,12,64)),s&&R%2?S(w+4,g+6,54,56):S(w+14,g+15,34,36),f.fillStyle="rgba(22,28,34,.72)",f.fillRect(w+60,g+9,56,55),S(w+64,g+13,48,42),f.fillStyle=s?"rgba(190,220,235,.75)":n,f.fillRect(w+57,g+44,62,14),!s){f.fillStyle="rgba(60,70,78,.4)";for(let v=0;v<14;v++)f.fillRect(w+59+v*4.4,g+47,1.3,9)}_.fillStyle="rgba(96,56,14,.75)",_.fillRect(w+57,g+44,62,14),x.fillStyle="rgba(8,10,16,.8)",x.fillRect(w+57,g+44,62,14),R%2===0&&(f.fillStyle=t,f.fillRect(w,g,5,64)),f.fillStyle="rgba(255,255,255,.6)",f.fillRect(w,g,128,3),f.fillStyle="rgba(0,0,0,.26)",f.fillRect(w,g+3,128,3)}return{map:Pn(m,1),rough:Pn(u,1,!1),lit:Pn(M,1),dim:Pn(d,1)}}var $h=Se.FIN;function Ld(i){let t=new tn,e=new tn,n=[],s=i.f*ts,r=Fr[i.z],a=Le(r[0]),o=Le(r[1]),l=Le(i.z==="zen"?"#dcd9d2":r[4]),h=Le(r[4]),c=Le("#b9b6ae"),m=Le("#d8cdba"),f=[1,1,1],u=i.b.length>1;return i.b.forEach((p,M)=>{let _=(p[0]+p[2])/2-sn,d=(p[1]+p[3])/2-rn,x=p[2]-p[0],S=p[3]-p[1],y=Math.atan2(S,x),R=p[4]||sc+1.5,w=Math.hypot(x,S)+(p[4]?-.1*M:u?sc*.8:0),g=Math.cos(y),v=Math.sin(y),U=s-(M%2?2*ts:0);An(t,e,_,d,y,w,R-2.9*Math.min(1,R/9.7),0,U,f,c),An(e,e,_,d,y,w+.1,R-2.8*Math.min(1,R/9.7),U,U+.9,l,c);let P=Math.max(2,Math.round(w/8.5)),$=w/P;for(let K=0;K<P;K++){let A=(K+.5)*$-w/2,F=U+((K+M)%2?1.2:3.4),V=_+g*A,D=d+v*A,C=$*.62;An(t,e,V,D,y,C,R,0,F-1.1,f,c);{let k=Math.max(1,Math.round(C/12.8*4));for(let L of[-1,1])for(let N=0;N<k;N++){let W=((N+.6875)/k-.5)*C*L,Z=L*R/2,lt=V+g*W-v*Z,O=D+v*W+g*Z;for(let j=4*ts;j<F-2;j+=ts)n.push(lt,j+ts*.2,O,y,L,C/k*.5)}}if(An(e,e,V,D,y,C+.5,R+.5,F-1.1,F,l,c),K%2===0&&An(e,e,V,D,y,C*.45,3,F,F+2.6,a,c),$h[i.z]&&K%2===0)for(let k of[-1,1])An(e,e,V+g*k*C/2,D+v*k*C/2,y,.55,R+1.2,3,F+($h[i.z]>1?3:.6),i.z==="zen"&&K%4===0?h:o,c);$h[i.z]>1&&An(e,e,V,D,y,C+.6,R+1.2,F+3,F+3.6,l,Le("#8b8680"))}for(let K of[-1,1])An(e,e,_+g*K*w/2,d+v*K*w/2,y,.7,2.6,0,U+1.6,i.z==="zen"?h:o,c);An(e,e,_,d,y,w+2.4,R+2.5,0,2.7,m,Le("#a9b48f")),An(e,e,_,d,y,w+3,R+3.1,2.7,3.1,l,Le("#9aa87f"))}),[t.build(),e.build(),s,n]}var Zh={river:1,silk:1},Xs=(i,t=!0,e=6)=>{let n=[],s=i.length;for(let r=0;r<(t?s:s-1);r++){let a=f=>t?i[(f+s)%s]:i[Math.max(0,Math.min(s-1,f))],o=a(r-1),l=a(r),h=a(r+1),c=a(r+2),m=.32;for(let f=0;f<e;f++){let u=f/e,p=u*u,M=p*u;n.push([0,1].map(_=>(2*M-3*p+1)*l[_]+(M-2*p+u)*(h[_]-o[_])*m+(-2*M+3*p)*h[_]+(M-p)*(c[_]-l[_])*m))}}return t||n.push(i[s-1]),n},Fx=["roughness","metalness","roughnessMap","normalMap","envMapIntensity"],yn=(i,t)=>{if(!i)return new Ma(t);let e={...t};return Fx.forEach(n=>delete e[n]),new ln(e)};function Ox(i){let t=new tn,e=new tn,n=new tn,s=new tn,r=Le("#f4f2ea"),a=1.75,o=5,l=a*o,h=["#f4f4f2","#2b2f33","#a8adb0","#b23a32","#2f5f93","#e8e6df"].map(Le),c=(u,p)=>{let M=p.includes("H\u1EA3i \xC2u"),_=M||p.includes("S1")||p.includes("CCTP"),d=Math.atan2(u[1][1]-u[0][1],u[1][0]-u[0][0]),x=Math.hypot(u[1][0]-u[0][0],u[1][1]-u[0][1]),S=Math.hypot(u[3][0]-u[0][0],u[3][1]-u[0][1]),y=(u[0][0]+u[2][0])/2,R=(u[0][1]+u[2][1])/2,w=Math.cos(d),g=Math.sin(d),v=(L,N)=>[y+L*w-N*g,R+L*g+N*w],U=["#1f5f4c","#2f9a5b","#54b04f","#a4cf3f","#f4b62c"],P=(L,N)=>{let W=x/2-L,Z=S/2-L,lt=[],O=i?3:5;return[[1,1,0],[-1,1,1],[-1,-1,2],[1,-1,3]].forEach(([j,tt,ut])=>{for(let ft=0;ft<=O;ft++){let bt=(ut+ft/O)*Math.PI/2;lt.push(v(j*(W-N)+Math.cos(bt)*N,tt*(Z-N)+Math.sin(bt)*N))}}),lt},$=P(0,3),K=P(1.1,2.2),A=(L,N,W,Z,lt,O,j,tt,ut)=>An(L,L,v(N,W)[0],v(N,W)[1],d,Z,lt,O,j,tt,ut||tt),F=(L,N,W,Z,lt,O,j)=>L.cap(Tn(...v(N,W),d,Z,lt),O,j);for(let L=0;L<o;L++){let N=L*a;L&&t.cap($,N+.1,r),e.ring(K,N,N+a,[1,1,1]),t.ring($,N+(L?.05:0),N+.9,Le(U[L])),t.ring($,N+.9,N+1.02,r)}let V=(L,N)=>{for(let Z=0;Z<L;Z++){let lt=(Z+.5)/L-.5;N(lt*(x-6),S/2,0),N(lt*(x-6),-S/2,0)}let W=Math.max(2,Math.round(L*S/x));for(let Z=0;Z<W;Z++){let lt=(Z+.5)/W-.5;N(x/2,lt*(S-6),1),N(-x/2,lt*(S-6),1)}};V(Math.round(x/4.2),(L,N)=>{let W=(Z,lt)=>Z-Math.sign(Z)*(Math.abs(Math.abs(Z)-lt)<.01?.35:0);A(t,W(L,x/2),W(N,S/2),.5,.5,0,l,r)});for(let L=1;L<o;L++)V(Math.round(x/(i?4.4:2.3)),(N,W,Z)=>{if(xe()<.3)return;let lt=Z?[N-Math.sign(N)*.95,W]:[N,W-Math.sign(W)*.95];A(s,lt[0],lt[1],Z?1:1.7,Z?1.7:1,L*a+.55,L*a+1.45,h[xe()*6|0])});t.ring($,l,l+.55,Le(U[4])),t.cap(P(.25,2.8),l+.3,Le(_?"#8fcf78":"#d9d5ca"));let D=(L,N,W)=>Array.from({length:i?14:22},(Z,lt)=>v(L+Math.cos(lt/(i?14:22)*6.283)*W,N+Math.sin(lt/(i?14:22)*6.283)*W)),C=(L,N)=>{for(let W=0;W<o;W++){let Z=D(L,N,4.6),lt=W*a;t.ring(Z,lt,lt+.95,Le(U[W])),e.ring(D(L,N,3.9),lt+.95,lt+a,[1,1,1]),t.cap(Z,lt+.5,r)}t.ring(D(L,N,4.6),l,l+.7,Le(U[4])),t.cap(D(L,N,4.6),l+.35,Le("#cfc9bb")),t.ring(D(L,N,1.5),l+.35,l+.9,r),t.cap(D(L,N,1.5),l+.9,Le("#8f958f"))};if(_?M&&[-1,1].forEach(L=>C(L*(x/2-1.5),-S/2+1.5)):C(x/2-1.5,-S/2+1.5),_){let L=(W,Z,lt)=>{F(t,-1,W,lt,3.3,l+.36,Le("#5fae4b"));for(let O=0;O<=Z;O++)F(t,-1-lt/2+O*lt/Z,W,.2,3.1,l+.42,r);for(let O=0;O<Z;O++)!M&&xe()<.55&&A(s,-1-lt/2+(O+.5)*lt/Z,W,.95,1.9,l+.42,l+1.2,h[xe()*6|0])},N=Math.round((x-7)/1.5);[-S/2+2.4,-S*.14,S*.14,S/2-2.4].forEach((W,Z)=>L(W,Z%3?N-3:N,(Z%3?N-3:N)*1.5)),A(t,x/2-2.2,1,2.6,S*.42,l+.3,l+2.6,r,Le("#7fa7cf"))}else{let L=x*.62,N=S*.46,W=-x*.06,Z=-S*.1,lt=i?8:14,O=N/2;A(t,W,Z,L,N,l+.3,l+1.9,r),n.cap(Tn(...v(W,Z),d,L*.86,N*.6),l+1.95,[.35,.85,.95]);for(let j=0;j<lt;j++){let tt=Math.PI*j/lt,ut=Math.PI*(j+1)/lt,ft=(J,q)=>{let at=v(W+q*L/2,Z+Math.cos(J)*O);return[at[0],l+1.9+Math.sin(J)*O*.62,at[1]]},bt=(tt+ut)/2,qt=[-g*Math.cos(bt),Math.sin(bt),w*Math.cos(bt)];n.quad(ft(tt,-1),ft(tt,1),ft(ut,1),ft(ut,-1),qt,new Array(8).fill(0),j%2?[.42,.8,.84]:[.33,.7,.76])}for(let j of[-1,1]){let tt=[];for(let ft=0;ft<=lt;ft++){let bt=Math.PI*ft/lt,qt=v(W+j*L/2,Z+Math.cos(bt)*O);tt.push([qt[0],l+1.9+Math.sin(bt)*O*.62,qt[1]])}let ut=v(W+j*L/2,Z);for(let ft=0;ft<lt;ft++)n.quad([ut[0],l+1.9,ut[1]],tt[ft],tt[ft+1],tt[ft+1],[j*w,0,j*g],new Array(8).fill(0),[.5,.8,.84])}for(let j=0;j<=7;j++){let tt=W+(j/7-.5)*L;for(let ut=0;ut<lt;ut++){let ft=Math.PI*ut/lt,bt=Math.PI*(ut+1)/lt,qt=(J,q)=>{let at=v(tt+q,Z+Math.cos(J)*(O+.12));return[at[0],l+1.95+Math.sin(J)*(O+.12)*.62,at[1]]};t.quad(qt(ft,-.16),qt(ft,.16),qt(bt,.16),qt(bt,-.16),[0,1,0],new Array(8).fill(0),r)}}F(t,W-1,S*.32,x*.72,S*.24,l+.36,Le("#62a84a")),[["#e8503a",-.3],["#ffd23f",-.12],["#3fa3d8",.08],["#f58fae",.24]].forEach(([j,tt])=>{A(t,tt*x,S*.32,1.5,1.5,l+.4,l+1.5,Le(j))}),A(t,x*.36,S*.28,x*.14,S*.26,l+.3,l+2,r)}let k=_?[-x/2+2,S/2-.4]:[-x/2+3.2,S/2-.2];A(t,k[0],k[1],.5,.5,l,l+2,Le("#d8dbe0")),m.push([...v(...k),l+4.4,d])},m=[],f=[];return{add:c,night:f,build(){let u=yn(i,{vertexColors:!0,roughness:.75,side:$e}),p=yn(i,{color:3095101,roughness:.9,side:$e,emissive:16768926,emissiveIntensity:0}),M=yn(i,{vertexColors:!0,roughness:.12,metalness:.25,side:$e,emissive:3126985,emissiveIntensity:0}),_=yn(i,{vertexColors:!0,roughness:.35}),[d,x]=kn(128,128);x.fillStyle="#1463c8",x.beginPath(),x.roundRect(2,2,124,124,22),x.fill(),x.lineWidth=7,x.strokeStyle="#fff",x.stroke(),x.fillStyle="#fff",x.font="800 92px Arial, sans-serif",x.textAlign="center",x.textBaseline="middle",x.fillText("P",66,69);let S=new Sn({map:Pn(d),transparent:!0,side:$e,toneMapped:!1});f.push([p,"emissiveIntensity",0,.8],[M,"emissiveIntensity",0,.55]);let y=[[t,u],[e,p],[n,M],[s,_]].map(([R,w])=>{let g=new oe(R.build(),w);return g.castShadow=R!==e,g.receiveShadow=!0,g});for(let[R,w,g,v]of m)for(let U of[0,Math.PI]){let P=new oe(new bn(5,5),S);S.side=0,P.position.set(R,g,w),P.rotation.y=-v+U,y.push(P)}return y}}}async function Dd(i,t,e,n){let s=e.env,r=s.water.map(([E,G,st])=>[E,Xs(G),(st||[]).map(mt=>Xs(mt))]),a=s.roads.map(([E,G])=>[E,Xs(G,!1)]).sort((E,G)=>E[0]-G[0]),o=Xs(s.hw,!1),l=[],h=Math.round(Math.min(n?2048:4096,Math.sqrt((n?338e4:135e5)*Bn/si))),c=h/Bn,m=Math.round(si*c),[f,u]=kn(h,m),p=E=>(E-ji)*c,M=E=>(E-Qi)*c,_=(E,G,st)=>{E.beginPath(),G.forEach((mt,pt)=>E[pt?"lineTo":"moveTo"](p(mt[0]),M(mt[1]))),st&&E.closePath()},d=async(E,G,st,mt,pt,nt)=>{for(let $t=0;$t<G;$t++)$t%64===0&&Me()&&await Xt(),E.globalAlpha=mt*(.4+xe()*.6),E.fillStyle=st[xe()*st.length|0],E.beginPath(),E.ellipse(xe()*h,xe()*m,(pt+xe()*(nt-pt))*c,(pt+xe()*(nt-pt))*c*.6,xe()*3,0,7),E.fill();E.globalAlpha=1};u.fillStyle="#71864f",u.fillRect(0,0,h,m),await d(u,900,["#5f7745","#84925f","#9c9a70","#53703f","#8b9163"],.16,5,26),await d(u,7e3,["#4c6638","#8b9a64","#5c7642"],.28,.4,1.6),u.lineJoin=u.lineCap="round";let x=(E,G)=>{_(u,E,1),u.fillStyle=G,u.fill()};s.lots.forEach(E=>{x(E,"#8f9c70"),_(u,E,1),u.strokeStyle="#d6cfbf",u.lineWidth=2.2*c,u.stroke()});let S={g:u,k:c,X:p,Y:M,path:_,fill:x,spline:Xs,rect:Tn,E:s,D:e,rnd:xe,low:n};await Xt(),Se.nen&&Se.nen(S),await Xt();let y={river:["#8c9a68",5,"#7c8f58"],lagoon:["#f6ead0",24,"#c9c08f"],canal:["#f6ead0",6,"#c9c08f"],pearl:["#d9dcc4",2.4,"#8fa46a"],silk:["#93a873",3,"#7d9460"],wave:["#f3e2bd",3.5,"#e8d6ae"]};r.forEach(([E,G,st])=>[G,...st].forEach((mt,pt)=>{_(u,mt,1);let nt=y[E]||["#f6ead0",11,"#c9c08f"];pt&&(u.fillStyle=E==="lagoon"?"#efe3c6":"#7d9a58",u.fill()),u.strokeStyle=nt[2],u.lineWidth=(nt[1]+3)*c,u.stroke(),u.strokeStyle=nt[0],u.lineWidth=nt[1]*c,u.stroke(),u.strokeStyle="rgba(120,150,130,.55)",u.lineWidth=2*c,u.stroke()})),Me()&&await Xt(),s.house.forEach(E=>{_(u,Tn(E[0],E[1],E[4]*Math.PI/180,E[2]+2.6,E[3]+3.4),1),u.fillStyle="#c4bdab",u.fill()}),s.house.forEach(E=>{_(u,Tn(E[0],E[1],E[4]*Math.PI/180,E[2]+1.2,E[3]+1.8),1),u.fillStyle="#7d9460",u.fill()});let R=Object.fromEntries(e.t.map(E=>[E.k,E.c])),w=E=>E.reduce((G,st)=>[G[0]+R[st][0]/E.length,G[1]+R[st][1]/E.length],[0,0]);Se.cl.forEach((E,G)=>{let[st,mt]=w(E),pt=G%2?-.6:.55;_(u,Tn(st,mt,pt,26,20),1),u.fillStyle="#789c57",u.fill()}),Me()&&await Xt();let v=s.nk;v.forEach(E=>{_(u,Tn(E[1],E[2],E[5]*Math.PI/180,E[3]+6,E[4]+6),1),u.strokeStyle=u.fillStyle="#789c57",u.lineWidth=3*c,u.stroke(),u.fill()}),u.strokeStyle="#ece3d0",u.lineWidth=1.5*c,v.forEach((E,G)=>v.map((st,mt)=>[Math.hypot(st[1]-E[1],st[2]-E[2]),mt]).filter(st=>st[1]!==G&&v[st[1]][7]===E[7]&&st[0]<34).sort((st,mt)=>st[0]-mt[0]).slice(0,2).forEach(([st,mt])=>{let pt=v[mt],nt=G%2?.16:-.16;u.beginPath(),u.moveTo(p(E[1]),M(E[2])),u.quadraticCurveTo(p((E[1]+pt[1])/2+(pt[2]-E[2])*nt),M((E[2]+pt[2])/2-(pt[1]-E[1])*nt),p(pt[1]),M(pt[2])),u.stroke()})),await Xt();let U=(E,G,st,mt)=>{_(u,E),u.strokeStyle=st,u.lineWidth=G*c,u.setLineDash(mt?mt.map(pt=>pt*c):[]),u.lineCap=mt?"butt":"round",u.stroke(),u.setLineDash([])};a.forEach(([E,G])=>U(G,E+3.6,"#d3ccbc")),U(o,21,"#9aa07f"),a.forEach(([E,G])=>U(G,E,"#62676b")),a.forEach(([E,G])=>{E>=7?(U(G,1.5,"#6b8449"),U(G,E*.55,"rgba(0,0,0,0)")):E>=4&&U(G,.35,"#eceae2",[2.4,2.8])}),Me()&&await Xt(),U(o,17,"#74797c"),U(o,15.6,"#63686c"),U(o,1.4,"#b9bdb8"),[-3.9,3.9,-7,7].forEach(E=>{let G=o.map((st,mt)=>{let pt=o[Math.max(0,mt-1)],nt=o[Math.min(o.length-1,mt+1)],$t=Math.hypot(nt[0]-pt[0],nt[1]-pt[1]);return[st[0]-(nt[1]-pt[1])/$t*E,st[1]+(nt[0]-pt[0])/$t*E]});U(G,.35,"#eceae2",Math.abs(E)<5?[4,5]:null)}),await Xt(),Se.nen2&&Se.nen2(S),await Xt(),u.shadowColor="rgba(20,28,24,.75)",u.shadowBlur=5*c,u.fillStyle="#8d8877",u.beginPath();for(let E of e.t)E.b.forEach(G=>{Tn((G[0]+G[2])/2,(G[1]+G[3])/2,Math.atan2(G[3]-G[1],G[2]-G[0]),Math.hypot(G[2]-G[0],G[3]-G[1])+(G[4]?4:9),G[4]?G[4]+4:sc+5).forEach((st,mt)=>u[mt?"lineTo":"moveTo"](p(st[0]),M(st[1]))),u.closePath()});u.fill(),u.shadowBlur=0,u.shadowColor="transparent",await Xt();let P=Xs(Ws,!0,5);u.globalCompositeOperation="destination-in",u.shadowColor="#000",u.shadowBlur=16*c,_(u,P,1),u.fillStyle="#000",u.fill(),u.shadowBlur=0,u.shadowColor="transparent",u.globalCompositeOperation="source-over",await Xt();let $=1024,K=$/Bn,[A,F]=kn($,Math.round(si*K)),V=(E,G,st,mt)=>{F.beginPath(),E.forEach(pt=>pt.forEach((nt,$t)=>F[$t?"lineTo":"moveTo"]((nt[0]-ji)*K,(nt[1]-Qi)*K))),F.strokeStyle=st,F.lineWidth=G*K,F.shadowColor="#ff9a3c",F.shadowBlur=mt*K,F.stroke()};F.fillStyle="#000",F.fillRect(0,0,$,A.height),F.lineCap="round";for(let E of new Set(a.map(G=>G[0])))Me()&&await Xt(),V(a.filter(G=>G[0]===E).map(G=>G[1]),E*.7,E>6?"#b8732c":"#6e4218",14);V([o],12,"#b0702f",18);for(let E of[!1,!0])F.fillStyle=F.shadowColor=E?"#1f8fa8":"#7a5a2a",F.shadowBlur=5*K,F.beginPath(),v.forEach(G=>{if(/pool|pond|yoga|splash|jap/.test(G[0])!==E)return;let st=Math.min(G[3],G[4])*.5*K,mt=(G[1]-ji)*K,pt=(G[2]-Qi)*K;F.moveTo(mt+st,pt),F.arc(mt,pt,st,0,7)}),F.fill();await Xt(),Se.dem&&Se.dem({n:F,nk:K,RX:ji,RY:Qi,E:s}),await Xt();let D=yn(n,{map:Pn(f),roughness:.95,transparent:!0,emissive:16777215,emissiveMap:Pn(A),emissiveIntensity:0});l.push([D,"emissiveIntensity",0,.62]);let C=new oe(new bn(Bn,si),D);C.rotation.x=-Math.PI/2,C.position.set(ji+Bn/2-sn,0,Qi+si/2-rn),C.receiveShadow=!0,i.add(C),await Xt(),await Cd(i,e,n,l,o,a,ii,Ws),await Xt();let[k,L]=kn(256,256),N=L.createImageData(256,256),W=new Float64Array(65536),Z=(E,G)=>W[(G&255)*256+(E&255)];for(let[E,G,st,mt]of[[2,3,1,0],[5,-2,.7,1],[-3,7,.5,2],[9,5,.35,3],[-11,8,.25,4],[6,-14,.2,5]]){let pt=Math.PI/128,nt=se=>Float64Array.from({length:256},(_e,De)=>se(De)),$t=nt(se=>Math.sin(E*se*pt+mt)),Kt=nt(se=>Math.cos(E*se*pt+mt)),de=nt(se=>Math.sin(G*se*pt)),ce=nt(se=>Math.cos(G*se*pt));Me()&&await Xt();for(let se=0,_e=0;se<256;se++)for(let De=0;De<256;De++,_e++)W[_e]+=st*($t[De]*ce[se]+Kt[De]*de[se])}for(let E=0;E<256;E++)for(let G=0;G<256;G++){!G&&Me()&&await Xt();let st=Z(G-1,E)-Z(G+1,E),mt=Z(G,E-1)-Z(G,E+1),pt=(E*256+G)*4;N.data[pt]=128+st*150,N.data[pt+1]=128+mt*150,N.data[pt+2]=235,N.data[pt+3]=255}L.putImageData(N,0,0);let lt=Pn(k,1,!1);lt.repeat.set(1/75,1/75);let[O,j]=kn(1024,Math.round(1024*si/Bn)),tt=1024/Bn,ut={lake:["#1d6480","#2f8696","#8fc4bd"],canal:["#246f83","#38909a","#8fc4bd"],sanho:["#25727a","#3b9190","#93c6b8"],river:["#3a6f66","#517f6f","#87a88d"],lagoon:["#1787a3","#2fadba","#a4ddd6"],pearl:["#237e97","#3f9fae","#9ad3cc"],silk:["#33808c","#4f9c9e","#a2cdbd"],wave:["#27b6cf","#5fd0dc","#d5f3f0"]};for(let[E,G]of r){Me()&&await Xt();let st=()=>{j.beginPath(),G.forEach((pt,nt)=>j[nt?"lineTo":"moveTo"]((pt[0]-ji)*tt,(pt[1]-Qi)*tt)),j.closePath()};j.save(),j.lineJoin="round",st(),j.fillStyle=ut[E][0],j.lineWidth=4,j.strokeStyle=ut[E][2],j.stroke(),j.fill(),j.clip();let mt=E==="lagoon"?34:18;for(let pt=0;pt<9;pt++)j.globalAlpha=.16,j.strokeStyle=ut[E][pt<5?1:2],j.lineWidth=mt*(1-pt/9.5)*2*tt,st(),j.stroke();j.restore()}let ft=Pn(O);ft.repeat.set(1/Bn,1/si),ft.offset.set((sn-ji)/Bn,1-(rn-Qi)/si);let bt=E=>{let G=yn(n,{color:E,map:ft,roughness:.1,metalness:.1,normalMap:lt,envMapIntensity:1});return n||G.normalScale.set(.13,.13),G},qt=bt(16777215);qt.emissive=new pe(11561612),l.push(...n?[]:[[qt,"envMapIntensity",.9,2.4]],[qt,"emissiveIntensity",0,.05]);for(let[,E,G]of r){Me()&&await Xt();let st=(nt,$t)=>($t.forEach((Kt,de)=>nt[de?"lineTo":"moveTo"](Kt[0]-sn,-(Kt[1]-rn))),nt),mt=st(new Sr,E);mt.holes=G.map(nt=>st(new Ls,nt));let pt=new oe(new va(mt),qt);pt.rotation.x=-Math.PI/2,pt.position.y=.22,pt.receiveShadow=!0,i.add(pt)}await Xt();let[J,q]=kn(Bn,si);q.fillStyle="#fff",q.strokeStyle="#fff";let at=(E,G)=>{q.beginPath(),E.forEach((st,mt)=>q[mt?"lineTo":"moveTo"](st[0]-ji,st[1]-Qi)),G&&q.closePath()};q.fillRect(0,0,Bn,si),q.globalCompositeOperation="destination-out",at(P,1),q.fill(),q.globalCompositeOperation="source-over",q.lineWidth=8,q.stroke(),r.forEach(([,E,G])=>{at(E,1),q.fill(),G.forEach(st=>{q.globalCompositeOperation="destination-out",at(st,1),q.fill(),q.globalCompositeOperation="source-over",q.lineWidth=3,q.stroke()}),at(E,1),q.lineWidth=3,q.stroke()}),a.forEach(([E,G])=>{at(G),q.lineWidth=E+2.2,q.stroke()}),at(o),q.lineWidth=21,q.stroke(),e.t.forEach(E=>E.b.forEach(G=>{at(Tn((G[0]+G[2])/2,(G[1]+G[3])/2,Math.atan2(G[3]-G[1],G[2]-G[0]),Math.hypot(G[2]-G[0],G[3]-G[1])+(G[4]?7:14),G[4]?G[4]+7:sc+8),1),q.fill()})),s.bl.forEach(E=>{at(E[3],1),q.fill(),q.lineWidth=4,q.stroke()}),s.house.forEach(E=>{at(Tn(E[0],E[1],E[4]*Math.PI/180,E[2]+1.6,E[3]+1.6),1),q.fill()}),v.forEach(E=>{at(Tn(E[1],E[2],E[5]*Math.PI/180,E[3]+4.5,E[4]+4.5),1),q.fill()}),Se.chiem&&Se.chiem({op:at,o:q,rect:Tn,E:s});let _t=q.getImageData(0,0,Bn,si).data,Yt=(E,G)=>{if(!ii(Ws,E,G))return!1;let st=Math.round(E-ji),mt=Math.round(G-Qi);return st<0||mt<0||st>=Bn||mt>=si||_t[(mt*Bn+st)*4+3]<60};await Xt();let Zt=(E,G,st)=>{let mt=E.attributes.position,pt=new pe(G),nt=new pe(st||G),$t=[];E.computeBoundingBox();let Kt=E.boundingBox.min.y,de=E.boundingBox.max.y;for(let ce=0;ce<mt.count;ce++){let se=pt.clone().lerp(nt,(mt.getY(ce)-Kt)/(de-Kt||1));$t.push(se.r,se.g,se.b)}return E.setAttribute("color",new we($t,3)),E.index?E.toNonIndexed():E},te=n?0:1,ue=(E,G,st,mt)=>{let pt=new Ri(E,te),nt=pt.attributes.position;for(let $t=0;$t<nt.count;$t++){let Kt=Math.sin(nt.getX($t)*9+nt.getZ($t)*7)*.09+1;nt.setXYZ($t,nt.getX($t)*Kt+G,nt.getY($t)*.85*Kt+st,nt.getZ($t)*Kt+mt)}return Zt(pt,"#1d351c","#6c8a45")},be=ni(n?[Zt(new Xe(.12,.2,1.3,3,1,!0).translate(0,.6,0),"#6b5540"),ue(1.5,0,2,0)]:[Zt(new Xe(.12,.2,1.3,5).translate(0,.6,0),"#6b5540"),ue(1.15,0,2.2,0),ue(.85,.7,1.75,.35),ue(.8,-.55,1.8,-.5)]);be.computeVertexNormals();let Te=[];for(let E=0;E<7;E++){let G=E/7*6.283,st=Math.cos(G),mt=Math.sin(G),pt=new Ye,nt=.28;pt.setAttribute("position",new we([0,3.9,0,st*1.1-mt*nt,4.15,mt*1.1+st*nt,st*1.1+mt*nt,4.15,mt*1.1-st*nt,st*1.1-mt*nt,4.15,mt*1.1+st*nt,st*2,3.3,mt*2,st*1.1+mt*nt,4.15,mt*1.1-st*nt],3)),pt.setAttribute("uv",new we(new Array(12).fill(0),2)),pt.computeVertexNormals(),Te.push(Zt(pt,"#3a6330","#7f9d50"))}let ve=ni([Zt(new Xe(.11,.19,4,5).translate(0,2,0),"#8a745a"),...Te]),At=[],Ft=[],z=(E,G,st)=>{Yt(E,G)&&At.push([E,G,st])},Ct=(E,G,st,mt)=>{let pt=0;for(let nt=1;nt<E.length;nt++){let $t=E[nt-1],Kt=E[nt],de=Math.hypot(Kt[0]-$t[0],Kt[1]-$t[1]);if(de)for(pt+=de;pt>=st;pt-=st){let ce=1-(pt-st)/de,se=-(Kt[1]-$t[1])/de,_e=(Kt[0]-$t[0])/de;mt($t[0]+(Kt[0]-$t[0])*ce+se*G,$t[1]+(Kt[1]-$t[1])*ce+_e*G,Math.atan2(Kt[1]-$t[1],Kt[0]-$t[0]))}}},Dt=n?1.7:1;for(let[E,G]of a)Me()&&await Xt(),[-1,1].forEach(st=>Ct(G,st*(E/2+2.7),5.4*Dt,(mt,pt)=>z(mt+xe()-.5,pt+xe()-.5,.95+xe()*.55)));Ct(o,13,6*Dt,(E,G)=>z(E,G,1.1+xe()*.5)),Ct(o,-13,6*Dt,(E,G)=>z(E,G,1.1+xe()*.5));for(let[E,G]of r){Me()&&await Xt();let st=[...G,G[0]];[-1,1].forEach(mt=>Ct(st,mt*(E==="canal"?5:E==="lagoon"?9:6),8.5*Dt,(pt,nt)=>{Yt(pt,nt)&&(Zh[E]?At:Ft).push([pt,nt,.95+xe()*.5])}))}let Wt=(E,G)=>{let st=E.map(ce=>ce[0]),mt=E.map(ce=>ce[1]),pt=Math.min(...st),nt=Math.max(...st),$t=Math.min(...mt),Kt=Math.max(...mt),de=(nt-pt)*(Kt-$t)*G/Dt;for(let ce=0;ce<de;ce++){let se=pt+xe()*(nt-pt),_e=$t+xe()*(Kt-$t);ii(E,se,_e)&&z(se,_e,.8+xe()*.7)}};for(let E of s.lots)Me()&&await Xt(),Wt(E,.017);s.uni&&Wt(s.uni,.03),s.house.forEach(E=>{xe()<.7/Dt&&z(E[0]+(xe()-.5)*7,E[1]+(xe()-.5)*7,.5+xe()*.35)});let Mt=[];await Xt(),Se.cay({add:z,scat:Wt,inP:ii,rnd:xe,low:n,tp:At,pp:Ft,free:Yt,along:Ct,roads:a,E:s});let wt=new en,Ut=new pe,Qt=(E,G,st,mt)=>{let pt=new gn(E,G,st.length);return st.forEach((nt,$t)=>{mt(nt,$t,pt),wt.updateMatrix(),pt.setMatrixAt($t,wt.matrix)}),pt.castShadow=!0,pt.receiveShadow=!n,i.add(pt),pt},I=async(E,G,st,mt)=>{let pt=new gn(E,G,st.length);for(let nt=0;nt<st.length;nt++)nt%64===0&&Me()&&await Xt(),mt(st[nt],nt,pt),wt.updateMatrix(),pt.setMatrixAt(nt,wt.matrix);return pt.castShadow=!0,pt.receiveShadow=!n,i.add(pt),pt},T=new ln({vertexColors:!0,side:$e}),Q=new ln({vertexColors:!0}),Et=(E,G,st)=>{wt.position.set(E[0]-sn,0,E[1]-rn),wt.rotation.set(0,xe()*6.28,0),wt.scale.setScalar(E[2]*1.25),st.setColorAt(G,Ut.setHSL(.17+xe()*.13,.16+xe()*.26,.62+xe()*.32))};await Xt();let gt=await Md(v,tn,sn,rn,n);gt.meshes.forEach(E=>i.add(E)),l.push(...gt.night),gt.palms.forEach(([E,G,st])=>{(!n||xe()<.6)&&Ft.push([E+sn,G+rn,st])}),await I(be,Q,At,Et),await I(ve,T,Ft,Et),await Xt();let Tt=new tn,It=Tn(0,0,0,1,1),ht=Le("#f1e9dc");Tt.ring(It,0,.62,ht);let xt=Tn(0,0,0,1.12,1.16),kt=Le("#ffffff");[[0,1],[1,2],[2,3],[3,0]].forEach(([E,G])=>{let st=xt[E],mt=xt[G],pt=[[-.22,0],[.22,0],[.22,0],[-.22,0]],nt=pt[G],$t=pt[E],Kt=mt[0]-st[0],de=mt[1]-st[1],ce=Math.hypot(Kt,de),se=[-de/ce*.6,.8,Kt/ce*.6];Tt.quad([st[0],.6,st[1]],[mt[0],.6,mt[1]],[nt[0],1,nt[1]],[$t[0],1,$t[1]],se,[0,0,0,0,0,0,0,0],[.999,.999,.999])});let zt=Tt.build(),H=["#9aa3aa","#8b949c","#a9a59d","#b98a72","#7f8a94"],yt=new tn;yt.ring(It,0,.62,ht);let Lt=zt.clone();Lt.setIndex([...zt.index.array].slice(24));let Gt=new ln({vertexColors:!0,side:$e}),ee=(E,G,st)=>{wt.position.set(E[0]-sn,0,E[1]-rn),wt.rotation.set(0,-E[4]*Math.PI/180,0),wt.scale.set(E[2],5.4*(E[5]||1),E[3]),st.setColorAt(G,Ut.set(st.userData.r?E[5]?["#b0674c","#a35a44","#8b949c","#c0b7a8"][xe()*4|0]:H[(E[0]/90+E[1]/120|0)%5]:"#ffffff").multiplyScalar(.92+xe()*.14))};if(s.house.length){let E=[...s.house,...Mt],G=new gn(yt.build(),Gt,E.length),st=new gn(Lt,Gt,E.length);st.userData.r=1;for(let mt of[G,st]){for(let pt=0;pt<E.length;pt++)pt%64===0&&Me()&&await Xt(),ee(E[pt],pt,mt),wt.updateMatrix(),mt.setMatrixAt(pt,wt.matrix);mt.castShadow=!0,mt.receiveShadow=!n,i.add(mt)}}await Xt();let Jt=await Jh(["#f3efe6","#cfc8ba","#4f6473","#f3efe6"],!1,n),ge=new tn,Pt=new tn,me=new tn,le=[1,1,1],re=E=>E.map(G=>[G[0]-sn,G[1]-rn]),Ce=(E,G)=>{let st=E.reduce((mt,pt)=>[mt[0]+pt[0]/E.length,mt[1]+pt[1]/E.length],[0,0]);return E.map(mt=>{let pt=Math.hypot(mt[0]-st[0],mt[1]-st[1]);return[st[0]+(mt[0]-st[0])*(1-G/pt),st[1]+(mt[1]-st[1])*(1-G/pt)]})},qe=[],pn=Ox(n),$s=([E,G,st,mt,pt=-.72])=>{let nt=re(mt),$t=st*ts*1.15;if(G==="school"||G==="uni"){let Kt=G==="uni"?Le("#b9bcbb"):[Le("#e07b3a"),Le("#4a7fb5"),Le("#d9d4c8")][E.length%3],de=nt.reduce((ce,se)=>[ce[0]+se[0]/4,ce[1]+se[1]/4],[0,0]);if(nt.forEach((ce,se)=>{if(se===3&&G==="school")return;let _e=nt[(se+1)%4],De=_e[0]-ce[0],Re=_e[1]-ce[1],Ze=Math.hypot(De,Re),mn=Math.atan2(Re,De),He=(ce[0]+_e[0])/2,Ke=(ce[1]+_e[1])/2,Hn=Math.hypot(de[0]-He,de[1]-Ke),qa=Math.min(6.5,Ze*.3);An(ge,Pt,He+(de[0]-He)/Hn*3.6,Ke+(de[1]-Ke)/Hn*3.6,mn,Ze-5,qa,0,$t,le,Kt)}),E==="VinUni"){let ce=Le("#f7f3ea"),se=Le("#cfd0cb");[[17,0,11],[13,11,15],[9.5,15,23],[7,23,29],[4.6,29,34]].forEach(([_e,De,Re])=>{An(_e>9?ge:Pt,Pt,de[0],de[1],.5,_e,_e,De,Re,_e>9?le:ce,se),An(Pt,Pt,de[0],de[1],.5,_e+.8,_e+.8,Re-.5,Re,ce,se)}),qe.push(["cone",de[0],39,de[1],2.2,10,"#f3ead6"],["cone",de[0],45.5,de[1],.7,5,"#e0b04a"])}}else if(G==="park")pn.add(nt,E);else if(G==="office"){let Kt=(se,_e,De)=>[se[0]+(_e[0]-se[0])*De,se[1]+(_e[1]-se[1])*De],de=[nt[0],Kt(nt[0],nt[1],.5),Kt(nt[3],nt[2],.5),nt[3]],ce=[Kt(nt[0],nt[1],.56),nt[1],nt[2],Kt(nt[3],nt[2],.56)];[[de,$t],[ce,$t*.8]].forEach(([se,_e])=>{me.ring(se,0,_e,le,12,12),Pt.cap(se,_e,Le("#8fa6b5")),me.ring(Ce(se,1.6),_e,_e+3.5,le,12,12),Pt.cap(Ce(se,1.6),_e+3.5,Le("#b9cbd6"))})}else if(G==="mall")Pt.ring(nt,0,$t*.72,Le("#f6f3ec")),me.ring(Ce(nt,2.5),$t*.72,$t,le),Pt.cap(nt,$t*.72,Le("#dcd8cd")),Pt.cap(Ce(nt,2.5),$t,Le("#e9ecec")),qe.push(["vault",(nt[0][0]+nt[2][0])/2,$t,(nt[0][1]+nt[2][1])/2,50,12,pt]);else{if(G==="shop"||G==="med"){let Kt=nt,de=(se,_e)=>[0,1].map(De=>(Kt[0][De]*(1-se)+Kt[1][De]*se)*(1-_e)+(Kt[3][De]*(1-se)+Kt[2][De]*se)*_e),ce=Math.atan2(Kt[1][1]-Kt[0][1],Kt[1][0]-Kt[0][0]);for(let se=0;se<9;se++){let _e=de(.16+se%3*.34,.18+(se/3|0)*.32),De=se%4===1;An(Pt,Pt,_e[0],_e[1],ce,6+xe()*5,4+xe()*3,$t,$t+(De?.5:1.8),Le(De?"#7fb35a":"#e9e6de"),Le(De?"#7fb35a":se%3?"#4f86ad":"#f3f1ea"))}}ge.ring(nt,0,$t),Pt.cap(nt,$t,Le(G==="shop"?"#a9b0b3":"#d9d4c8"))}};for(let E of s.bl)Me()&&await Xt(),$s(E);await Xt();let is=yn(n,{map:Jt.map,roughnessMap:Jt.rough,roughness:1,vertexColors:!0,emissive:16777215,emissiveMap:Jt.dim,emissiveIntensity:0}),Zs=yn(n,{vertexColors:!0,roughness:.8}),[Ts,Ln]=kn(128,128),Dn=yn(n,{map:(()=>{for(let E=0;E<8;E++)for(let G=0;G<8;G++)Ln.fillStyle=["#3f78a6","#2f6592","#5590bb","#285a86"][xe()*4|0],Ln.fillRect(E*16,G*16,16,16),Ln.fillStyle="rgba(205,225,238,.5)",Ln.fillRect(E*16,G*16,16,2),Ln.fillRect(E*16,G*16,1.5,16);return Pn(Ts,1)})(),roughness:.1,metalness:.5,emissive:16777215,emissiveMap:(()=>{let[E,G]=kn(128,128);G.fillStyle="#0b1626",G.fillRect(0,0,128,128);for(let st=0;st<64;st++)xe()<.3&&(G.fillStyle=xe()<.7?"#ffcf86":"#cfe3ff",G.fillRect(st%8*16+2,(st>>3)*16+4,12,8));return Pn(E,1)})(),emissiveIntensity:0});l.push([is,"emissiveIntensity",0,1.2],[Dn,"emissiveIntensity",0,.8]);for(let[E,G]of[[ge,is],[Pt,Zs],[me,Dn]]){Me()&&await Xt();let st=new oe(E.build(),G);st.castShadow=st.receiveShadow=!0,i.add(st)}Me()&&await Xt(),pn.build().forEach(E=>i.add(E)),l.push(...pn.night);let ss=yn(n,{color:6737872,roughness:.12,metalness:.3,side:$e});qe.forEach(E=>{let G;E[0]==="cone"?(G=new oe(new xn(E[4],E[5],4),new ln({color:E[6]})),G.position.set(E[1],E[2],E[3]),G.rotation.y=.5+Math.PI/4):(G=new oe(new Xe(1,1,1,18,1,!1,0,Math.PI),ss),G.scale.set(E[5]*.35,E[4],E[5]/2),G.rotation.set(0,E[6],Math.PI/2,"YXZ"),G.position.set(E[1],E[2],E[3])),G.castShadow=!0,i.add(G)}),await Xt();let rs=[];[...a.filter(E=>E[0]>=5),[16,o],[16,o]].forEach(([E,G])=>[-1,1].forEach(st=>Ct(G,st*E*.27,13,(mt,pt,nt)=>{xe()<.55&&ii(Ws,mt,pt)&&rs.push([mt,pt,nt])})));let gi=ni([new Xe(.71,.71,.5,4,1).rotateY(Math.PI/4).scale(1.6,1,.75).translate(0,.45,0),new Xe(.5,.66,.42,4,1).rotateY(Math.PI/4).scale(1,1,.75).translate(-.1,.9,0)]);Qt(gi,yn(n,{roughness:.4}),rs,(E,G,st)=>{wt.position.set(E[0]-sn,0,E[1]-rn),wt.rotation.set(0,-E[2],0),wt.scale.setScalar(1),st.setColorAt(G,Ut.set(["#f4f4f2","#2b2f33","#a8adb0","#b23a32","#2f5f93","#e8e6df"][xe()*6|0]))}),await Xt();{let E=Se.thuyen.map((G,st)=>[...G,st*1.7]);Qt(ni([new Xe(.9,.5,.8,6).scale(2.2,1,1),new xn(1.5,5,3).scale(1,1,.12).translate(0,3,0)]),yn(n,{roughness:.5}),E,(G,st,mt)=>{wt.position.set(G[0]-sn,.5,G[1]-rn),wt.rotation.set(0,G[2],0),wt.scale.setScalar(1.15),mt.setColorAt(st,Ut.set(["#ffffff","#ffd23f","#ff7f50","#ffffff"][st%4]))})}let Vn=[];r.forEach(([E,G])=>{Zh[E]||E==="pearl"||(Ct([...G,G[0]],E==="lagoon"?5.5:3,E==="lagoon"?8:16,(st,mt)=>{!ii(G,st,mt)&&ii(Ws,st,mt)&&Vn.push([st,mt])}),Ct([...G,G[0]],E==="lagoon"?-5.5:-3,E==="lagoon"?8:16,(st,mt)=>{!ii(G,st,mt)&&ii(Ws,st,mt)&&Vn.push([st,mt])}))}),Qt(ni([Zt(new xn(1.35,.9,8).translate(0,1.9,0),"#8a6a40","#c79f62"),Zt(new Xe(.09,.09,1.6,4).translate(0,.8,0),"#7a5f40")]),Q,Vn,(E,G,st)=>{wt.position.set(E[0]-sn,.15,E[1]-rn),wt.rotation.set(0,xe()*6,0),wt.scale.setScalar(.9+xe()*.35),st.setColorAt(G,Ut.set("#ffffff"))}),await Xt(),Se.rieng&&await Se.rieng({S:i,water:r,instA:I,mat:yn,low:n,night:l,Geo:tn,col:Le,box:An,rect:Tn,tex:Pn,mkc:kn,rnd:xe,E:s,along:Ct,inst:Qt,spline:Xs,vm:Q,o3:wt,cT:Ut,free:Yt,tree:be}),await Xt();let Qn=[],Oi=(E,G,st)=>ii(Ws,E,G)&&Qn.push(E-sn,st,G-rn);a.forEach(([E,G])=>Ct(G,E/2+1.4,n?13:8.5,(st,mt)=>Oi(st,mt,3.2))),[-10,10].forEach(E=>Ct(o,E,13,(G,st)=>Oi(G,st,4))),r.forEach(([E,G])=>{Zh[E]||[-7,7].forEach(st=>Ct([...G,G[0]],st,E==="lagoon"?7:10,(mt,pt)=>{ii(G,mt,pt)||Oi(mt,pt,1.6)}))}),gt.lamps.forEach(([E,G,st])=>Qn.push(E,st,G));let[_i,B]=kn(64,64),et=B.createRadialGradient(32,32,0,32,32,32);[[0,"rgba(255,244,214,1)"],[.14,"rgba(255,214,140,.9)"],[.4,"rgba(255,160,60,.28)"],[1,"rgba(255,140,40,0)"]].forEach(E=>et.addColorStop(...E)),B.fillStyle=et,B.fillRect(0,0,64,64);let dt=new Ye;dt.setAttribute("position",new we(Qn,3));let Nt=new Ai({map:Pn(_i),size:n?40:30,transparent:!0,opacity:0,depthWrite:!1,blending:ui,fog:!1}),Ot=new qi(dt,Nt);Ot.renderOrder=6,Ot.frustumCulled=!1,i.add(Ot),l.push([Nt,"opacity",0,.85]),await Xt();let fe=async(E,G)=>{let[st,mt]=kn(2048,1024),pt=mt.createLinearGradient(0,0,0,1024);E.forEach(([de,ce])=>pt.addColorStop(de,ce)),mt.fillStyle=pt,mt.fillRect(0,0,2048,1024);let nt=(de,ce,se,_e,De,Re)=>{for(let Ze of[de,de-2048,de+2048]){if(Ze+se<0||Ze-se>2048)continue;mt.save(),mt.translate(Ze,ce),mt.scale(1,_e);let mn=mt.createRadialGradient(0,0,0,0,0,se);mn.addColorStop(0,`rgba(${De},${Re})`),mn.addColorStop(1,`rgba(${De},0)`),mt.fillStyle=mn,mt.fillRect(-se,-se,2*se,2*se),mt.restore()}};if(((de,ce,se,_e)=>nt(de,ce,se,.7,G?"255,244,214":"255,170,90",_e))(600,G?380:505,420,G?.5:.45),G)for(let de=0;de<44;de++){Me()&&await Xt();let ce=xe()*2048,se=395+xe()*88,_e=.35+(490-se)/130;for(let De=0;De<16;De++){let Re=xe()-.5;nt(ce+Re*150*_e,se-(1-Re*Re*4)*xe()*26*_e,(9+xe()*17)*_e,.75,"255,255,255",.3)}nt(ce,se+5*_e,62*_e,.16,"150,172,196",.22)}else for(let de=0;de<70;de++){Me()&&await Xt();let ce=xe()*2048,se=300+xe()*190;for(let _e=0;_e<7;_e++)nt(ce+(xe()-.5)*260,se+(xe()-.5)*16,60+xe()*90,.13,["120,130,175","170,140,160","90,105,155","210,160,140"][xe()*4|0],.1)}let Kt=Pn(st);return Kt.wrapS=Wi,Kt},Fe=await fe([[0,"#1f66b4"],[.34,"#3f8fd6"],[.43,"#7fbbea"],[.485,"#d6e8f2"],[.5,"#f3ead8"],[1,"#b9c7a6"]],1),b=await fe([[0,"#0a1230"],[.25,"#14234c"],[.4,"#16254e"],[.455,"#243566"],[.482,"#4d5682"],[.499,"#bd8870"],[.506,"#46506f"],[1,"#141d38"]]);await Xt();let X=new Ci(4200,32,24),ct=new oe(X,new Sn({map:Fe,side:hn,fog:!1,toneMapped:!1,depthWrite:!1})),ot=new oe(X,new Sn({map:b,side:hn,fog:!1,toneMapped:!1,transparent:!0,opacity:0,depthWrite:!1}));ct.renderOrder=-2,ot.renderOrder=-1,i.add(ct,ot),l.push([ot.material,"opacity",0,1]);for(let E of[ct,ot])await Xt(),t.initTexture(E.material.map);await Xt();let rt=new us;rt.add(new oe(X,ct.material));let Bt=new Lr(t),ne=Bt.fromScene(rt,0,1,9e3).texture;await Xt();let it=new us,vt=new Sn({map:ot.material.map,side:hn});it.add(new oe(X,vt));let Rt=Bt.fromScene(it,0,1,9e3).texture;Bt.dispose(),i.environment=ne;let[Vt,ie]=kn(128,128),Ht=ie.createRadialGradient(64,64,0,64,64,64);return[[0,"rgba(255,190,80,.95)"],[.45,"rgba(255,170,60,.5)"],[1,"rgba(255,150,40,0)"]].forEach(E=>Ht.addColorStop(...E)),ie.fillStyle=Ht,ie.fillRect(0,0,128,128),{night:l,halo:Pn(Vt),e1:ne,e2:Rt,water:lt,trees:At.length+Ft.length}}var he=i=>document.querySelector(i),zr=i=>[...document.querySelectorAll(i)],Gn=(i,t=1)=>i.toFixed(t).replace(".",","),ze=i=>String(i).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),Or=Se.TYPES,Bx=Object.keys(Or).filter(i=>i!=="a"),Nd=i=>{let t=i.filter(n=>n.th).length,e=i.length-t;return[e||!t?e+" t\xF2a":"",t?t+" khu th\u1EA5p t\u1EA7ng":""].filter(Boolean).join(" v\xE0 ")},ri=matchMedia("(prefers-reduced-motion: reduce)").matches,St={type:"a",lo:null,hi:null,view:!1,vc:[],sel:null,dusk:null},Be,Ue=null;fetch("data.json").then(i=>{if(!i.ok)throw 0;return i.json()}).then(async i=>{Be=i,Be.by=Object.fromEntries(Be.t.map(s=>[s.k,s])),Xx(),es();try{Ue=await $x(),he("#stage").classList.add("ready"),Ue.sync()}catch{he("#stage").classList.add("nogl"),he("#stage-msg").textContent="Tr\xECnh duy\u1EC7t n\xE0y kh\xF4ng m\u1EDF \u0111\u01B0\u1EE3c b\u1EA3n \u0111\u1ED3 3D. B\u1ED9 l\u1ECDc v\xE0 danh s\xE1ch t\xF2a b\xEAn d\u01B0\u1EDBi v\u1EABn d\xF9ng b\xECnh th\u01B0\u1EDDng."}let t=new URLSearchParams(location.search),e=t.get("toa"),n=t.get("goc");e&&Be.by[e]&&Xa(e,!0),n&&Ue?Ue.view(n):e&&Be.by[e]&&Ue&&Ue.canh(e,t.get("canh"))}).catch(()=>{he("#stage-msg").textContent="Ch\u01B0a t\u1EA3i \u0111\u01B0\u1EE3c d\u1EEF li\u1EC7u b\u1EA3n \u0111\u1ED3. Anh/Ch\u1ECB th\u1EED t\u1EA3i l\u1EA1i trang, ho\u1EB7c xem b\u1EA3ng gi\xE1 theo t\xF2a b\xEAn d\u01B0\u1EDBi."});var Ys=i=>i.p[St.type],zn=()=>St.lo!=null||St.hi!=null||St.view,qs=()=>St.dusk??zn(),Bd=i=>(St.lo==null||i>=St.lo)&&(St.hi==null||i<=St.hi),kd=i=>i[1]==="k"?(St.lo==null||i[4]>=St.lo)&&(St.hi==null||i[3]<=St.hi):Bd(i[0]),Vr=["b\u1EAFc","\u0111\xF4ng b\u1EAFc","\u0111\xF4ng","\u0111\xF4ng nam","nam","t\xE2y nam","t\xE2y","t\xE2y b\u1EAFc"],zd=["","nh\xECn xa","nh\xECn r\xF5","nh\xECn g\u1EA7n"],Gd=["eco","boi","cv"],Gr=(i,t)=>i.vl.find(e=>e[0]===t),Wa=i=>Be.vc.find(t=>t[0]===i),rc=i=>i.length>1?i.slice(0,-1).join(", ")+" v\xE0 "+i[i.length-1]:i[0]||"",kx=i=>/^(Hồ|Công|Pháo|Bể|Nhánh|Biển|Kênh|Sông|Vườn|Khuôn|Điểm) /.test(i)?i[0].toLowerCase()+i.slice(1):i,Vd=i=>i[0].toUpperCase()+i.slice(1),Qh=i=>kx(Wa(i)[2]||Wa(i)[1]),tu=i=>i<5?"g\u1EA7n nh\u01B0 m\u1ECDi t\u1EA7ng":"t\u1EEB kho\u1EA3ng t\u1EA7ng "+i,Hd=i=>i?i<15?", ngay s\xE1t":`, c\xE1ch kho\u1EA3ng ${i<995?Math.round(i/10)*10+" m":Gn(i/1e3)+" km"}`:"",zx=i=>i?". T\u1EEB xa th\u1EA5y th\xE1p tr\u01B0\u1EE3t, m\xE1i v\xF2m tr\u01B0\u1EDBc; m\u1EB7t h\u1ED3 "+(i>90?"g\u1EA7n nh\u01B0 b\u1ECB m\xE1i nh\xE0 ph\xEDa tr\u01B0\u1EDBc che":"ch\u1EC9 l\u1ED9 m\u1ED9t ph\u1EA7n, t\u1EEB kho\u1EA3ng t\u1EA7ng "+i):"",Wd=i=>(typeof i[3]=="string"?i[3]:i[3].map(([t,e])=>`m\u1EB7t ${rc(t.map(n=>Vr[n]))} ${tu(e)}`).join("; "))+Hd(i[2])+zx(i[5]),Ud=" L\u1ECBch b\u1EAFn \u0111\u1ED5i theo t\u1EEBng \u0111\u1EE3t, n\xEAn h\u1ECFi l\u1EA1i tr\u01B0\u1EDBc khi \u0111i xem.",Gx={eco:" \u0110\u1EB9p nh\u1EA5t l\xFAc l\xEAn \u0111\xE8n, tr\u1EDDi m\xF9 th\xEC kh\xF3 th\u1EA5y.",phao:Ud,phao2:Ud},Fd=i=>i==="phao"||i==="phao2",Vx={phao2:10},Kh=(i,t,e)=>{let n=Gr(i,t),s=n&&typeof n[3]!="string"&&n[3].find(r=>r[0].includes(e));return s?s[1]:99},Xd=(i,t)=>Vr.map((e,n)=>[n,Math.max(...t.map(s=>Kh(i,s,n)))]).sort((e,n)=>e[1]-n[1]).find(e=>e[1]<99),Hx=i=>{let t=i.vl.map(e=>e[0]).filter(e=>!Gd.includes(e));return Vr.map((e,n)=>{let s=t.filter(r=>Kh(i,r,n)<99);return{i:n,L:s,n:Math.max(0,...s.map(r=>Kh(i,r,n)))}}).sort((e,n)=>n.L.length-e.L.length||e.n-n.n)[0]},qd=i=>!St.view||(St.vc.length?St.vc.every(t=>Gr(i,t)):i.vr===2),Yd=i=>{let t=Ys(i);return t?kd(t):St.lo==null&&St.hi==null&&(!i.th||St.type==="a")},$d=i=>Yd(i)&&qd(i),Wx=i=>i.l.filter(([t,e])=>(St.type==="a"||String(e)===St.type)&&Bd(t)).length,Od=i=>Gn(i,i%1?1:0),ns=i=>i?i[1]==="k"?(i[3]===i[4]?"":Od(i[3])+"\u2013")+Od(i[4])+" t\u1EF7":(i[1]==="o"?"":"\u2248")+Gn(i[0])+" t\u1EF7":"ch\u01B0a c\xF3 gi\xE1";function jh(){let i=St.lo,t=St.hi,e=n=>Gn(n,n%1?1:0);return i==null&&t==null?"":i==null?`d\u01B0\u1EDBi ${e(t)} t\u1EF7`:t==null?`t\u1EEB ${e(i)} t\u1EF7`:`${e(i)}\u2013${e(t)} t\u1EF7`}function Xx(){let i=he("#amdlg");he("#amx").onclick=()=>i.close(),i.addEventListener("click",s=>{s.target===i&&i.close()}),i.addEventListener("click",s=>{performance.now()-Jd<450&&(s.stopPropagation(),s.preventDefault())},!0),he("#amprev").onclick=()=>kr(Br-1),he("#amnext").onclick=()=>kr(Br+1),he("#amsee").onclick=()=>{i.close(),he("#stage").scrollIntoView({block:"center",behavior:ri?"auto":"smooth"}),St.amk=Br,Ue.mode("am"),Ue.see(Br)},zr("[data-type]").forEach(s=>s.onclick=()=>{St.type=s.dataset.type,es()}),zr("[data-r]").forEach(s=>s.onclick=()=>{let r=s.getAttribute("aria-pressed")==="true",[a,o]=s.dataset.r.split("-");St.lo=r||!a?null:+a,St.hi=r||!o?null:+o,he("#lo").value=St.lo??"",he("#hi").value=St.hi??"",es()});let t=s=>{let r=parseFloat(String(s).replace(",","."));return r>0?r:null},e=()=>{St.lo=t(he("#lo").value),St.hi=t(he("#hi").value),St.lo!=null&&St.hi!=null&&St.lo>St.hi&&([St.lo,St.hi]=[St.hi,St.lo]),es()},n;["lo","hi"].forEach(s=>he("#"+s).oninput=()=>{clearTimeout(n),n=setTimeout(e,350)}),he("#fview").onchange=s=>{St.view=s.target.checked,St.vc=[],es()},he("#vcs").innerHTML=Be.vc.map(([s,r,a])=>`<button type="button" class="fc" data-vc="${s}">${ze(a||r)} <small></small></button>`).join(""),zr("[data-vc]").forEach(s=>s.onclick=()=>{let r=s.dataset.vc;St.vc=St.vc.includes(r)?St.vc.filter(a=>a!==r):[...St.vc,r],es()}),he("#reset").onclick=()=>{St.type="a",St.lo=St.hi=St.dusk=null,St.view=!1,St.vc=[],he("#lo").value=he("#hi").value="",he("#fview").checked=!1,es(),Ue&&Ue.home()},document.addEventListener("click",s=>{let r=s.target.closest("[data-am]");if(r){kr(+r.dataset.am);return}let a=s.target.closest("[data-toa]");if(a){he("#amdlg").open&&he("#amdlg").close(),s.preventDefault(),Xa(a.dataset.toa,!0),a.closest(".belowmap")&&he("#ban-do").scrollIntoView({behavior:ri?"auto":"smooth"});return}let o=s.target.closest("[data-goc]");if(o&&Ue){Ue.view(o.dataset.goc);let u=he("#stage").getBoundingClientRect();(u.top<0||u.bottom>innerHeight)&&he("#stage").scrollIntoView({block:"center",behavior:ri?"auto":"smooth"});return}let l=s.target.closest("[data-canh]");if(l&&Ue){l.dataset.tu!==St.sel&&Xa(l.dataset.tu,!1),Ue.canh(l.dataset.tu,l.dataset.canh);let u=he("#stage").getBoundingClientRect();(u.top<0||u.bottom>innerHeight)&&he("#stage").scrollIntoView({block:"center",behavior:ri?"auto":"smooth"});return}let h=s.target.closest("[data-loc]");if(h){St.view=!0,St.vc=[h.dataset.loc],he("#fview").checked=!0,St.sel&&(St.sel=null),es(),Ue&&Ue.home(),he("#ban-do").scrollIntoView({behavior:ri?"auto":"smooth"});return}let c=s.target.closest("[data-settype]");if(c){St.type=c.dataset.settype,es();return}let m=s.target.closest("[data-xe]");if(m){kr(+m.dataset.xe);return}let f=s.target.closest("[data-ask]");if(f){let u=document.querySelector('[name="ghi-chu"]');u&&(u.value="Quan t\xE2m "+(Be.by[f.dataset.ask].th?"":"t\xF2a ")+Be.by[f.dataset.ask].n+(jh()?", t\u1EA7m ti\u1EC1n "+jh():"")+(St.type!=="a"?", "+Or[St.type]:""))}s.target.closest("#pclose")&&(St.sel=null,eu(),Ue&&Ue.sync(),matchMedia("(max-width: 1000px)").matches&&he("#stage").scrollIntoView({block:"center",behavior:ri?"auto":"smooth"}))}),he("#mini").onclick=()=>he("#panel").scrollIntoView({behavior:ri?"auto":"smooth",block:"start"})}function es(){zr("[data-type]").forEach(o=>o.setAttribute("aria-pressed",o.dataset.type===St.type)),zr("[data-r]").forEach(o=>{let[l,h]=o.dataset.r.split("-");o.setAttribute("aria-pressed",(l?+l:null)===St.lo&&(h?+h:null)===St.hi)});let i=o=>{let l=Ys(o);return l?l[1]==="k"?l[3]:l[0]:99},t=o=>Math.min(...St.vc.map(l=>Gr(o,l)[1]))+(St.vc.length>1&&Xd(o,St.vc)?9:0),e=Be.t.filter($d).sort((o,l)=>(St.vc.length?t(l)-t(o):0)||i(o)-i(l));he("#fvc").hidden=!St.view,St.view&&zr("[data-vc]").forEach(o=>{let l=o.dataset.vc,h=St.vc.includes(l),c=h?St.vc:[...St.vc,l],m=Be.t.filter(f=>Yd(f)&&c.every(u=>Gr(f,u))).length;o.setAttribute("aria-pressed",h),o.disabled=!m&&!h,o.lastElementChild.textContent=m});let n=zn(),s=jh();n&&(St.nk||St.am)&&Ue&&Ue.mode("apt");let r=Be.t.filter(o=>o.p[St.type]||St.type==="a");he("#count").innerHTML=n?`<b>${Se.khu2?Nd(e):e.length+"/"+Be.t.length+" t\xF2a"}</b> ph\xF9 h\u1EE3p: ${[s&&Se.gia+" "+Or[St.type]+" "+s,St.vc.length?"nh\xECn ra "+rc(St.vc.map(Qh)):St.view&&"c\xF3 m\u1EB7t nh\xECn g\u1EA7n ho\u1EB7c nh\xECn r\xF5 c\u1EA3nh \u0111\u1EB9p"].filter(Boolean).join(", ")}${St.view&&!St.vc.length?". Ch\u1ECDn c\u1EA3nh \u1EDF tr\xEAn \u0111\u1EC3 l\u1ECDc k\u1EF9 h\u01A1n, t\xEDnh c\u1EA3 n\u01A1i nh\xECn xa.":""}`:`<b>${Nd(Se.khu2?r:Be.t)}</b>, \u0111ang xem ${Se.gia} ${Or[St.type]}`;let a="";if(s&&e.length<8){let o=Bx.filter(l=>l!==St.type).map(l=>[l,Be.t.filter(h=>h.p[l]&&kd(h.p[l])&&qd(h)).length]).filter(l=>l[1]);o.length?a=(e.length?"Mu\u1ED1n th\xEAm l\u1EF1a ch\u1ECDn? ":`Kh\xF4ng ${Se.dv} n\xE0o c\xF3 ${Se.gia} ${Or[St.type]} ${s}. `)+`V\u1EDBi t\u1EA7m n\xE0y, th\u1EED xem: ${o.map(([l,h])=>`<button type="button" class="lk" data-settype="${l}">${Or[l]} (${h} ${Se.dv})</button>`).join(" ")}`:e.length||(a="Ch\u01B0a c\xF3 t\xF2a n\xE0o kh\u1EDBp. Anh/Ch\u1ECB n\u1EDBi kho\u1EA3ng gi\xE1 ho\u1EB7c b\u1ECF l\u1ECDc h\u01B0\u1EDBng nh\xECn.")}he("#hint").innerHTML=a,he("#hint").hidden=!a,he("#list").innerHTML=n?e.map(o=>{let l=Ys(o),h=s?Wx(o):0;return`<li><button type="button" data-toa="${o.k}"><b>${ze(o.n)}</b><span class="lp">${ns(l)}</span><small>${ze(Be.z[o.z].e||Be.z[o.z].n)}${s?` \xB7 ${o.l.length?h+" tin rao trong t\u1EA7m":l&&l[1]==="k"?"kho\u1EA3ng tham kh\u1EA3o":"ch\u01B0a c\xF3 tin ri\xEAng"}`:""}</small>${St.view?`<small class="lv">${ze(qx(o))}</small>`:""}</button></li>`}).join(""):"",he("#listbox h2").textContent=`${Se.khu2?"N\u01A1i":"T\xF2a"} ph\xF9 h\u1EE3p, ${St.vc.length?"nh\xECn g\u1EA7n x\u1EBFp tr\u01B0\u1EDBc":"gi\xE1 t\u1EEB th\u1EA5p \u0111\u1EBFn cao"}`,he("#listbox").hidden=!n||!e.length,eu(),Ue&&Ue.sync()}function qx(i){if(St.vc.length>1){let e=Xd(i,St.vc);return e?`M\u1EB7t ${Vr[e[0]]} th\u1EA5y c\u1EA3 ${St.vc.length} c\u1EA3nh, ${tu(e[1])}`:i.th?"M\u1ED7i c\u1EA3nh \u1EDF m\u1ED9t d\xE3y kh\xE1c nhau":"M\u1ED7i c\u1EA3nh \u1EDF m\u1ED9t m\u1EB7t kh\xE1c nhau c\u1EE7a t\xF2a"}let t=St.vc.length&&Gr(i,St.vc[0]);return t?Vd((t[1]?zd[t[1]]+", ":"")+Wd(t)):"Th\u1EA5y "+rc(i.vl.filter(e=>e[1]>1&&!Gd.includes(e[0])).map(e=>Qh(e[0])))}function Xa(i,t){St.sel=i,eu(),Ue&&(Ue.sync(),t&&Ue.fly(i))}function eu(){let i=he("#panel"),t=Be.by[St.sel],e=he("#mini");if(e.hidden=!t,i.parentNode.classList.toggle("co-toa",!!t),!t){i.innerHTML=he("#ptpl").innerHTML;return}let n=Be.z[t.z],s=Ys(t);e.innerHTML=`<b>${ze(t.n)}</b> ${ns(s)} <span>Xem \u01B0u, nh\u01B0\u1EE3c \u0111i\u1EC3m \u2193</span>`;let r=Se.chung(n),a=(M,_)=>{let d=t.p[M];return d?d[1]==="k"?`<tr${M===St.type?' class="on"':""}><th>${_}</th><td><b>${ns(d)}</b></td><td><small>${ze(d[5]||"kho\u1EA3ng tham kh\u1EA3o")}</small></td></tr>`:`<tr${M===St.type?' class="on"':""}><th>${_}</th><td><b>${ns(d)}</b></td><td>${Gn(d[3])===Gn(d[4])?Gn(d[3]):Gn(d[3])+"\u2013"+Gn(d[4])} t\u1EF7<small>${d[1]==="o"?d[2]+" tin c\u1EE7a t\xF2a":d[2]+" tin "+r}</small></td></tr>`:`<tr><th>${_}</th><td colspan="2">Ch\u01B0a c\xF3 d\u1EEF li\u1EC7u</td></tr>`},o=(M,_)=>{let d=t.p[M];return d?`<tr${M===St.type?' class="on"':""}><th>${_}</th><td colspan="2"><b>${ns(d)}</b><small>${ze(d[5]||"")}</small></td></tr>`:""},l=M=>"<ul>"+M.map(_=>`<li>${ze(_)}</li>`).join("")+"</ul>",h=M=>Math.max(1,Math.round(M*75/1e3/20*60)),c=Object.entries(t.w).sort((M,_)=>M[1]-_[1]).map(([M,_])=>`<li><span>${M}</span><b>${_<=15?`${_} ph\xFAt \u0111i b\u1ED9`:`${h(_)} ph\xFAt \u0111i xe`}</b></li>`).join(""),m=t.th?null:Hx(t),f=m&&m.L.length>1?`M\u1EB7t ${Vr[m.i]}, ${tu(m.n)}, th\u1EA5y c\xF9ng l\xFAc ${ze(rc(m.L.map(Qh)))}.`:"",u=t.p.a&&t.p.a[1]==="o",p=Be.am.map((M,_)=>[_,M.xe&&!M.cho?Zd(t,M):1e9]).sort((M,_)=>M[1]-_[1])[0];i.innerHTML=`<div class="ph1"><div><p class="eyebrow">${ze(n.e||n.n)}</p><h2>${ze(t.n)}</h2></div><button type="button" id="pclose" aria-label="\u0110\xF3ng">\xD7</button></div>
  <p class="pmeta">${t.mo?ze(t.mo):`${t.f} t\u1EA7ng${t.u?` \xB7 ${t.u.toLocaleString("vi-VN")} c\u0103n`:""}`} \xB7 ${ze(n.h)}</p>
  ${t.ap?`<p class="warn">${ze(typeof t.ap=="string"?t.ap:"V\u1ECB tr\xED t\xF2a n\xE0y tr\xEAn b\u1EA3n \u0111\u1ED3 l\xE0 g\u1EA7n \u0111\xFAng: t\xE0i li\u1EC7u em c\xF3 ch\u1EC9 r\xF5 l\xF4 \u0111\u1EA5t, ch\u01B0a r\xF5 t\xF2a n\xE0o \u0111\u1EE9ng tr\u01B0\u1EDBc, t\xF2a n\xE0o \u0111\u1EE9ng sau.")}</p>`:""}
  ${t.th?`<table class="ptab ptk"><caption>Kho\u1EA3ng ${Se.gia}</caption><tbody>${Se.HANGTT.map(M=>o(...M)).join("")}</tbody></table>`:`<table class="ptab"><caption>${t.p.a&&t.p.a[1]==="k"?"M\u1EE9c gi\xE1 d\u1EF1 ki\u1EBFn":"Gi\xE1 rao trung b\xECnh"}</caption><tbody>${Se.HANG.map(M=>a(...M)).join("")}</tbody></table>`}
  ${n.gia?`<p class="warn">${ze(n.gia)}</p>`:u||t.th?"":t.p.a?`<p class="warn">D\u1EA5u \u2248: t\xF2a n\xE0y qu\xE1 \xEDt tin rao n\xEAn d\xF9ng s\u1ED1 c\u1EE7a ${r}.</p>`:'<p class="warn">Ch\u1EE7 \u0111\u1EA7u t\u01B0 ch\u01B0a c\xF4ng b\u1ED1 t\xEAn t\xF2a n\xE0y n\xEAn em ch\u01B0a g\u1EAFn gi\xE1.</p>'}
  <h3>${t.th?"V\u1ECB tr\xED":"H\u01B0\u1EDBng nh\xECn"} ${t.vr===2?'<span class="tag2">H\u01B0\u1EDBng \u0111\u1EB9p</span>':""}</h3><p>${ze(t.v)}${t.th?"":` <small>${t.vs==="r"?"Theo ghi ch\xFA trong tin rao.":"Suy t\u1EEB v\u1ECB tr\xED tr\xEAn b\u1EA3n \u0111\u1ED3, ch\u01B0a ki\u1EC3m t\u1EA1i c\u0103n."}</small>`}</p>
  ${t.vl.length?`<h3>C\u1EA3nh nh\xECn th\u1EA5y${t.th?"":", theo m\u1EB7t v\xE0 t\u1EA7ng"}</h3>${f?`<p class="nc">${f}</p>`:""}<ul class="vls">${t.vl.map(M=>`<li><b>${ze(Wa(M[0])[1])}</b>${M[1]?` <span class="muc m${M[1]}">${zd[M[1]]}</span>`:""}<span class="vx">${ze(Vd(Wd(M)))}.${Gx[M[0]]||""}${M[4]?` <button type="button" class="lk" data-canh="${M[0]}" data-tu="${t.k}" aria-label="Xem th\u1EED t\u1EEB ban c\xF4ng: ${ze(Wa(M[0])[1])}">Xem th\u1EED</button>`:""}</span></li>`).join("")}</ul><p class="tiny">Em t\xEDnh t\u1EEB v\u1ECB tr\xED v\xE0 chi\u1EC1u cao nh\xE0 tr\xEAn b\u1EA3n \u0111\u1ED3, c\xF3 th\u1EC3 l\u1EC7ch v\xE0i t\u1EA7ng. C\xE2y l\u1EDBn ho\u1EB7c nh\xE0 x\xE2y sau c\xF3 th\u1EC3 che b\u1EDBt, n\xEAn l\xEAn \u0111\xFAng c\u0103n \u0111\u1EC3 xem.</p>`:""}
  <h3>V\xEC sao c\xF3 gi\xE1 n\xE0y</h3><p>${ze(n.why)}</p>
  <div class="pc"><div class="pro"><h3>\u01AFu \u0111i\u1EC3m</h3>${l(n.pro)}</div><div class="con"><h3>Nh\u01B0\u1EE3c \u0111i\u1EC3m</h3>${l(n.con)}</div></div>
  <h3>Ch\u1ED7 \u0111\u1EC3 \xF4 t\xF4</h3><p class="oto">${n.xe?ze(n.xe):`${n.ham?`<b>${n.ham} t\u1EA7ng h\u1EA7m.</b>`:"<b>Em ch\u01B0a c\xF3 t\xE0i li\u1EC7u ghi s\u1ED1 t\u1EA7ng h\u1EA7m.</b>"} Nh\xE0 \u0111\u1EC3 xe nhi\u1EC1u t\u1EA7ng g\u1EA7n nh\u1EA5t: <button type="button" class="lk" data-xe="${p[0]}">${ze(Be.am[p[0]].n)}</button>, kho\u1EA3ng ${p[1]} ph\xFAt \u0111i b\u1ED9. ${n.ham===1?"Nh\xE0 c\xF3 \xF4 t\xF4 n\xEAn h\u1ECFi ban qu\u1EA3n l\xFD c\xF2n su\u1EA5t g\u1EEDi th\xE1ng kh\xF4ng, r\u1ED3i m\u1EDBi \u0111\u1EB7t c\u1ECDc.":"Su\u1EA5t g\u1EEDi th\xE1ng v\xE0 m\u1EE9c ph\xED c\u1EA7n h\u1ECFi ban qu\u1EA3n l\xFD t\u1EA1i th\u1EDDi \u0111i\u1EC3m mua."}${n.xeq?" "+ze(n.xeq):""}`}</p>
  <h3>C\u01B0 d\xE2n \u0111\u01B0\u1EE3c d\xF9ng</h3>${l(n.am)}
  <h3>\u0110i l\u1EA1i trong khu</h3><ul class="walk">${c}</ul><p class="tiny">\u01AF\u1EDBc t\xEDnh t\u1EEB b\u1EA3n \u0111\u1ED3: \u0111i b\u1ED9 4,5 km/gi\u1EDD, xe 20 km/gi\u1EDD, ch\u01B0a t\xEDnh th\u1EDDi gian ch\u1EDD thang m\xE1y v\xE0 g\u1EEDi xe.</p>
  <div class="pcta"><a class="btn btn-primary" href="#lien-he" data-ask="${t.k}">H\u1ECFi c\u0103n ${t.th?"":"t\xF2a "}${ze(t.n)}</a>${n.u?`<a class="btn btn-ghost" href="${n.u}">Trang ${ze(n.n)}</a>`:""}</div>`,i.scrollTop=0}var Zd=(i,t)=>Math.max(1,Math.round(Math.hypot(i.c[0]-t.x,i.c[1]-t.y)*2.95*1.35/75)),Yx=i=>Be.t.map(t=>[t,Zd(t,i)]).sort((t,e)=>t[1]-e[1]).slice(0,4),Br=0,Jd=-999,Kd=".webp?v=2";function kr(i){Br=(i+Be.am.length)%Be.am.length;let t=Be.am[Br],e=he("#amdlg");he("#amimg").src=`ti/${t.k}${Kd}`,he("#amimg").alt=t.n,he("#amname").textContent=t.n,he("#amkind").textContent={c:"\u1EA2nh ch\u1EE5p",p:"\u1EA2nh ph\u1ED1i c\u1EA3nh",m:"\u1EA2nh minh h\u1ECDa",b:"H\xECnh d\u1EF1ng tr\xEAn b\u1EA3n \u0111\u1ED3 n\xE0y"}[t.l]+(t.ng?" \xB7 "+t.ng:""),he("#amtext").textContent=t.d,he("#amnear").innerHTML=Yx(t).map(([n,s])=>`<button type="button" class="fc" data-toa="${n.k}">${ze(n.s||n.n)} <small>${s} ph\xFAt</small></button>`).join(""),he("#amsee").hidden=!Ue,e.open||e.showModal(),e.scrollTop=0}async function $x(){let i=he("#stage"),t=he("#gl"),e=he("#labels"),n=he("#lines"),s=i.clientWidth<700||matchMedia("(pointer: coarse)").matches,r=new Jl({canvas:t,antialias:!0,powerPreference:"high-performance"}),a=Math.min(devicePixelRatio||1,s?1.75:2);r.setPixelRatio(a),r.toneMapping=Ca,r.toneMappingExposure=1.06,r.shadowMap.enabled=!0,r.shadowMap.type=Us,r.shadowMap.autoUpdate=!1,r.shadowMap.needsUpdate=!0;let o=new us,l=new En(34,1,6,9500);o.fog=new ra(14674150,1100,4700);let h=new wa(13624309,9212528,1),c=new Ea(16770751,3.6);c.position.set(-560,470,330),c.castShadow=!0;{let B=c.shadow.camera;[B.right,B.top]=Se.bong,B.left=-B.right,B.bottom=-B.top,B.near=50,B.far=1700,c.shadow.mapSize.setScalar(s?2048:4096),c.shadow.bias=-6e-4,c.shadow.normalBias=.9}o.add(h,c);let m=(B,et,dt=0)=>new Y(B-sn,dt,et-rn);await Xt();let f=await Dd(o,r,Be,s),u={},p=[],M=[],_={},d=Pd(),x=new bn(1,1).rotateX(-Math.PI/2),S=new en,y=new Sn({color:14042437,side:2,transparent:!0,opacity:.9});for(let B of Be.t){(!_[B.z]||B.th||Me())&&await Xt();let et=_[B.z]||(_[B.z]=B.th?Se.matnha(B,s):await Jh(Fr[B.z],B.z==="lop",s)),[dt,Nt,Ot,fe,Fe,b]=B.th?await Se.khoinha(B,Be,s):Ld(B),X=yn(s,{map:et.map,roughnessMap:et.rough,roughness:1,metalness:.05,vertexColors:!0,emissive:16777215,emissiveMap:et.dim,emissiveIntensity:0}),ct=yn(s,{vertexColors:!0,roughness:.85,emissive:16755002,emissiveIntensity:0});[[dt,X],[Nt,ct]].forEach(([it,vt])=>{let Rt=new oe(it,vt);Rt.castShadow=Rt.receiveShadow=!0,Rt.userData.k=B.k,o.add(Rt),B.th||(p.push(Rt),M.push(Rt))});let ot=null;if(B.th){let it=new oe(Fe,y);it.visible=!1,it.userData.k=B.k,o.add(it),p.push(it),ot=new oe(b,y),ot.visible=!1,o.add(ot)}let rt=yn(s,{color:Fr[B.z][3],vertexColors:!0,roughness:.8,emissive:16755002,emissiveIntensity:0});if(!s&&!B.th){let it=new gn(d,rt,fe.length/6);for(let vt=0;vt<fe.length;vt+=6)S.position.set(fe[vt],fe[vt+1],fe[vt+2]),S.rotation.y=-fe[vt+3]+(fe[vt+4]<0?Math.PI:0),S.scale.set(fe[vt+5],ts,.95),S.updateMatrix(),it.setMatrixAt(vt/6,S.matrix);it.receiveShadow=!0,o.add(it),M.push(it)}let Bt=new oe(x,new Sn({map:f.halo,transparent:!0,opacity:0,depthWrite:!1,blending:ui,fog:!1}));Bt.position.set(B.c[0]-sn,.9,B.c[1]-rn),Bt.scale.set(78,1,78),Bt.renderOrder=5,Bt.visible=!1,o.add(Bt);let ne=document.createElement("button");ne.type="button",ne.className="gtag",ne.tabIndex=-1,ne.dataset.toa=B.k,e.appendChild(ne),u[B.k]={t:B,m:X,top:ct,bm:rt,bc:new pe(Fr[B.z][3]),halo:Bt,fx:et,e:ne,vien:ot,a:m(B.c[0],B.c[1],Ot+7),hy:Ot,cur:0,dim:0,w:0}}await Xt();let R=new oe(new ya(24,28,48),y);R.rotation.x=-Math.PI/2,R.visible=!1,o.add(R);let w=!1,g=Se.marks(jn).map(([B,et,dt,Nt=3,Ot=0])=>{let fe=document.createElement("span");return fe.className="mk",fe.textContent=B,e.appendChild(fe),{e:fe,n:B,k:Ot,a:m(et,dt,Nt)}}),v={e:document.createElement("span"),n:"",k:3,a:new Y};v.e.className="mk mkc",e.appendChild(v.e),g.push(v);let U=he("#cap"),P=null,$=null,K=(()=>{let B=[],et=[],dt=new pe,Nt=52;[[-27,27,4,16761946],[-10,39,-6,16738908],[8,30,6,7326719],[25,37,-3,16770976],[0,21,9,13208575]].forEach(([Fe,b,X,ct],ot)=>{let rt=9+ot%3*2.4;for(let Bt=0;Bt<Nt;Bt++){let ne=1-2*(Bt+.5)/Nt,it=Bt*2.39996,vt=Math.sqrt(1-ne*ne);for(let Rt=3;Rt<10;Rt++){let Vt=Rt/9;B.push(Fe+Math.cos(it)*vt*rt*Vt,b+ne*rt*Vt-Vt*Vt*2,X+Math.sin(it)*vt*rt*Vt),dt.set(ct).multiplyScalar(.2+Vt*.8),et.push(dt.r,dt.g,dt.b)}}});let Ot=new Ye;Ot.setAttribute("position",new we(B,3)),Ot.setAttribute("color",new we(et,3));let fe=new qi(Ot,new Ai({size:2.1,map:f.halo,vertexColors:!0,transparent:!0,depthWrite:!1,blending:ui,fog:!1}));return fe.visible=!1,fe.frustumCulled=!1,fe.renderOrder=6,o.add(fe),fe})();await Xt();let A=Be.am.map((B,et)=>{let dt=document.createElement("button");return dt.type="button",dt.className="am",dt.tabIndex=-1,dt.innerHTML=`<img src="ti/${B.k}-nho${Kd}" width="228" height="152" alt="" decoding="async"><span>${ze(B.n)}</span>`,dt.onclick=()=>kr(et),e.appendChild(dt),{e:dt,q:B,a:m(B.x,B.y,B.h)}}),F=Be.env.nk.filter(B=>B[6]).map(B=>{let et=document.createElement("span");return et.className="nk nk-"+({ten:"s",bad:"s",bas:"s",foot:"s",gym:"s",pool:"w",poolr:"w",pond:"w",splash:"w",jap:"g",yoga:"g",play:"k",gard:"g",lawn:"g",gazebo:"g",petal:"g",bbq:"k"}[B[0]]||"p"),et.textContent=B[6],e.appendChild(et),{e:et,z:Se.nkz[B[7]]||B[7],a:m(B[1],B[2],{light:13,clock:15,eiffel:13}[B[0]]||3.5)}}),V=Be.am.map((B,et)=>({q:B,i:et})).filter(B=>B.q.xe).map(({q:B,i:et})=>{let dt=document.createElement("button");return dt.type="button",dt.className=B.cho?"xe cho":"xe",dt.tabIndex=-1,dt.innerHTML=`<b>P</b><span>${ze(B.n)}</span>`,dt.setAttribute("aria-label",B.n),dt.title=B.n,dt.onclick=()=>kr(et),e.appendChild(dt),{e:dt,q:B,a:m(B.x,B.y,B.h)}});await Xt();let D=new tc(l,t);t.style.touchAction="pan-y";let C=0;t.addEventListener("touchend",()=>{C=0}),t.addEventListener("touchmove",B=>{if(B.touches.length<2||(B.cancelable&&B.preventDefault(),!P))return;let[et,dt]=B.touches,Nt=Math.hypot(et.clientX-dt.clientX,et.clientY-dt.clientY);C&&Yt(C/Nt),C=Nt},{passive:!1}),t.addEventListener("pointercancel",()=>{Dt=null,D.enableDamping=!1,D.update(),D.enableDamping=!ri}),D.enableDamping=!ri,D.dampingFactor=s?.09:.12;let k=D.rotateSpeed=s?.75:1;D.maxPolarAngle=1.5,D.minPolarAngle=.12,D.minDistance=130,D.maxDistance=1900,D.enableZoom=!0,D.zoomSpeed=.9;let L=!1;t.addEventListener("pointerdown",()=>{L=!0}),i.addEventListener("pointerleave",B=>{B.pointerType==="mouse"&&(L=!1)}),t.addEventListener("wheel",B=>{let et=L||B.ctrlKey;P&&et&&(B.preventDefault(),Yt(B.deltaY>0?1.07:.93)),(P||!et)&&B.stopImmediatePropagation()},{capture:!0,passive:!1});let N=0,W=0,Z=0,lt=0,O=!0,j=0,tt=null,ut=0,ft=()=>{let[B,et,dt]=Se.nha(W<700,W/Z),Nt=m(...et);return[Nt.clone().add(new Y(...dt).multiplyScalar(B)),Nt]},bt=[130,1.5],qt=B=>{[D.minDistance,D.maxPolarAngle]=B},J=B=>{B!==l.fov&&(l.fov=B,l.updateProjectionMatrix())},q=[0,0],at=-1,_t=()=>{D.rotateSpeed=-l.fov/250},Yt=B=>{J(Math.max(16,Math.min(72,l.fov*B))),_t(),O=!0},Zt=B=>{l.near=B,l.updateProjectionMatrix()},te=()=>{let B=D.target.clone().sub(l.position).setLength(.1);D.target.copy(l.position).add(B),D.minDistance=.09,D.maxDistance=.11,D.minPolarAngle=.5,D.maxPolarAngle=2.1,[D.minAzimuthAngle,D.maxAzimuthAngle]=q,D.enablePan=!1,_t(),Zt(1.5),O=!0},ue=()=>{if(D.maxDistance>1)return;let B=D.target.clone().sub(l.position).setLength(150);D.target.copy(l.position).add(B),D.maxDistance=1900,D.minPolarAngle=.12,D.minAzimuthAngle=-1/0,D.maxAzimuthAngle=1/0,D.enablePan=!0,D.rotateSpeed=k,Zt(6)},be=()=>{let B=D.target.clone().sub(l.position).normalize(),[et,dt]=q,Nt=(et+dt)/2,Ot=Math.atan2(-B.x,-B.z)-Nt,fe=Nt+Math.atan2(Math.sin(Ot),Math.cos(Ot)),Fe=Math.hypot(B.x,B.z);(fe+at*.2<et||fe+at*.2>dt)&&(at=-at);let b=Math.max(et,Math.min(dt,fe+at*Math.PI/4));ve(l.position.clone(),l.position.clone().add(new Y(-Math.sin(b)*Fe,B.y,-Math.cos(b)*Fe).multiplyScalar(150)),l.fov,Te)},Te=[20,2.1],ve=(B,et,dt=34,Nt)=>{if(ue(),Nt||(P=null),Nt=Nt||bt,ri){qt(Nt),J(dt),l.position.copy(B),D.target.copy(et),D.update(),Nt===Te&&te(),O=!0;return}Nt[0]<D.minDistance&&qt(Nt),tt={t0:performance.now(),a:l.position.clone(),b:B,c:D.target.clone(),d:et,f:[l.fov,dt],l:Nt},O=!0},At=()=>{let B=i.getBoundingClientRect();if(!B.width)return;let et=!W;W=B.width,Z=B.height;let dt=innerWidth>1e3&&he(".qc-dock")?.getBoundingClientRect();if(lt=dt&&dt.width?Math.max(0,B.right-dt.left+8):0,r.setSize(W,Z,!1),l.aspect=W/Z,l.updateProjectionMatrix(),et){let[Nt,Ot]=ft();l.position.copy(Nt),D.target.copy(Ot),D.update()}O=!0};new ResizeObserver(At).observe(i),At(),D.addEventListener("change",()=>{O=!0;let B=D.target,[et,dt]=Se.gh;B.x=Math.max(-et,Math.min(et,B.x)),B.z=Math.max(-dt,Math.min(dt,B.z))}),D.addEventListener("start",()=>{if(P){tt&&(l.position.copy(tt.b),D.target.copy(tt.d),J(tt.f[1]),tt=null,te());return}tt=null,H=!1}),D.addEventListener("end",()=>{let B=It[zt];B&&(Math.hypot(D.target.x-B.a.x,D.target.z-B.a.z)>B.r*1.7+20||l.position.distanceTo(D.target)>760)&&(zt=null,O=!0)}),s&&e.classList.add("touch");let Ft=B=>{if(!s)return null;let et=t.getBoundingClientRect(),dt=B.clientX-et.left,Nt=B.clientY-et.top,Ot=null;for(let fe of ge)if(fe.e.onclick||fe.e.dataset.toa){let Fe=fe.x-5,b=fe.y-5;if(dt>=Fe&&dt<=Fe+fe.w+10&&Nt>=b&&Nt<=b+fe.h+10){let X=Math.hypot(dt-fe.x-fe.w/2,Nt-fe.y-fe.h/2);(!Ot||X<Ot.d)&&(Ot={e:fe.e,d:X})}}return Ot&&Ot.e},z=new Ar,Ct=new jt,Dt=null,Wt=B=>{let et=t.getBoundingClientRect();Ct.set((B.clientX-et.left)/et.width*2-1,-(B.clientY-et.top)/et.height*2+1),z.setFromCamera(Ct,l);let dt=z.intersectObjects(p)[0];return dt&&dt.object.userData.k};t.addEventListener("pointerdown",B=>Dt=[B.clientX,B.clientY]),t.addEventListener("pointerup",B=>{if(Dt&&Math.hypot(B.clientX-Dt[0],B.clientY-Dt[1])<(s?10:6)){let et=Ft(B);if(et){Jd=performance.now(),et.click(),Dt=null;return}let dt=Wt(B);dt&&Xa(dt,!1)}Dt=null}),t.addEventListener("pointermove",B=>{B.pointerType==="mouse"&&!B.buttons&&(t.style.cursor=Wt(B)?"pointer":"grab")});let Mt=B=>{if(P){Yt(B);return}let et=l.position.clone().sub(D.target).multiplyScalar(B),dt=et.length();et.setLength(Math.max(D.minDistance,Math.min(D.maxDistance,dt))),H=!1,ve(D.target.clone().add(et),D.target.clone())};he("#zin").onclick=()=>Mt(.7),he("#zout").onclick=()=>Mt(1.4),he("#rot").onclick=()=>{if(P){tt||be();return}let B=l.position.clone().sub(D.target).applyAxisAngle(new Y(0,1,0),Math.PI/4);H=!1,ve(D.target.clone().add(B),D.target.clone())},he("#capx").onclick=()=>Ue.fly($),he("#sun").onclick=()=>{let B=!qs();xt=!1,St.dusk=B===zn()?null:B,Ue&&Ue.sync()},he("#apt").onclick=()=>Ue.mode("apt"),he("#amb").onclick=()=>{St.amk=null,Ue.mode("am")},he("#nkb").onclick=()=>Ue.mode("nk"),he("#home").onclick=()=>{zt=null,H=!1,kt();let[B,et]=ft();ve(B,et)},await Xt();let wt=new pe(14411240),Ut=new pe(1780560),Qt=new pe(16768948),I=new pe(10335487),T=new pe(14083829),Q=new pe(7637172),Et=new pe(16777215),gt=new pe(5988224),Tt=new pe(16767428),It={};Object.values(u).forEach(B=>{(It[B.t.z]||(It[B.t.z]={z:B.t.z,L:[],a:new Y})).L.push(B)}),Object.values(It).forEach(B=>{B.L.forEach(dt=>B.a.add(dt.a)),B.a.divideScalar(B.L.length),B.r=Math.max(26,...B.L.map(dt=>Math.hypot(dt.a.x-B.a.x,dt.a.z-B.a.z)+(dt.t.r||12))),B.hy=Math.max(...B.L.map(dt=>dt.hy)),B.a.y=B.hy+7;let et=B.e=document.createElement("button");et.type="button",et.className="gz",et.tabIndex=-1,e.appendChild(et),et.onclick=()=>{if(B.L[0].t.th&&!St.nk){zt=B.z,Xa(B.L[0].t.k,!0);return}zt=B.z;let dt=ht(St.nk||St.am?1.15:.8).setLength(St.nk?Math.min(W<700?480:340,Math.max(150,B.r*(W<700?5.4:3.9))):W<700?600:500),Nt=B.a.clone();Nt.y=St.nk?0:20,ve(Nt.clone().add(dt),Nt)}});let ht=B=>{let et=l.position.clone().sub(D.target),dt=Math.hypot(et.x,et.z)||1;return et.y=Math.max(et.y,dt*B),et},xt=!1,kt=()=>{xt&&(xt=!1,St.dusk=null,Ue.sync())},zt=null,H=!1,yt=(B,et)=>B.flatMap(dt=>et.map(Nt=>[Nt,dt])).sort((dt,Nt)=>Math.hypot(dt[0],dt[1]*1.2)-Math.hypot(Nt[0],Nt[1]*1.2)),Lt=[[0,6],[0,24],[0,42],[0,60]],Gt=yt([-26,-14,-5,4,14,24,34],[0,-14,14,-26,26,-38,38]),ee=yt([6,28,50,72,94,116],[0,-40,40,-80,80]),Jt=[];for(let B of[6,24,42,60,80,105,130])for(let et of[0,-35,35,-65,65,-95,95])Jt.push([et,B]);for(let B of[-14,-36])for(let et of[-60,60,-95,95])Jt.push([et,B]);Jt.sort((B,et)=>Math.hypot(B[0],B[1])-Math.hypot(et[0],et[1]));for(let B of[-140,140,-185,185])for(let et of[0,30,60,-30])Jt.push([B,et]);for(let B of[-16,-38,-60])for(let et of[0,30,-30,55,-55,80,-80,110,-110])Jt.push([et,B]);let ge=[],Pt=(B,et,dt,Nt,Ot,fe,Fe,b)=>{B.style.transform=`translate3d(${et.toFixed(1)}px,${dt.toFixed(1)}px,0)`,ge.push({e:B,x:et,y:dt,a:Nt,dx:et-Ot,dy:dt-fe,w:Fe,h:b})},me=(B,et)=>{B._v!==et&&(B._v=et,B.style.visibility=et?"visible":"hidden")},le=new Y;function re(){for(let B of ge){le.copy(B.a).project(l),B.x=(le.x+1)/2*W+B.dx,B.y=(1-le.y)/2*Z+B.dy;let et=le.z<1&&B.x>-B.w*.5&&B.x<W-B.w*.5&&B.y>(W<700?58:0)&&B.y<Z-8;me(B.e,et),et&&(B.e.style.transform=`translate3d(${B.x.toFixed(1)}px,${B.y.toFixed(1)}px,0)`)}}let Ce=Se.land,qe=he(".mctl").offsetWidth+22;function pn(){ge.length=0;let B="",et=new Y,dt=[[0,0,W<=700?W:qe,62]],Nt=(it,vt,Rt,Vt)=>dt.some(ie=>it<ie[2]&&Rt>ie[0]&&vt<ie[3]&&Vt>ie[1])?!1:(dt.push([it,vt,Rt,Vt]),!0),Ot=()=>{let it=W<700,vt=it?40:58,Rt=it?26:34,Vt=it?76:96,ie=it?23:27,Ht=St.amk==null?A:[A[St.amk],...A.filter((pt,nt)=>nt!==St.amk)],E=[];for(let pt of Ht){if(pt.on=!1,!St.am){me(pt.e,!1);continue}et.copy(pt.a).project(l);let nt=(et.x+1)/2*W,$t=(1-et.y)/2*Z;if(et.z>1||nt<14||nt>W-14||$t<60||$t>Z-6){me(pt.e,!1);continue}E.push([pt,nt,$t])}let G=(pt,nt,$t,Kt)=>{let de=Kt===1?Vt:Kt===2?Rt:14,ce=Kt===1?vt+7:Kt===2?Rt+6:7,se=Kt===1?ce+ie:Kt===2?ce:14;return Kt===1&&(nt<de/2||nt>W-de/2||$t+ie>Z)||Kt<3&&!Ce.includes(pt.q.k)&&E.some(([_e,De,Re])=>_e!==pt&&De>nt-de/2-6&&De<nt+de/2+6&&Re>$t-ce-6&&Re<$t-ce+se+6)||!Nt(nt-de/2-2,$t-ce-2,nt+de/2+2,$t-ce+se+1)?!1:(pt.on=!0,pt.lv=Kt,pt.e.dataset.lv=Kt,Pt(pt.e,nt-de/2,$t-ce,pt.a,nt,$t,de,se),me(pt.e,!0),!0)};E.filter(([pt,nt,$t])=>!G(pt,nt,$t,1)).filter(([pt,nt,$t])=>!G(pt,nt,$t,2)).forEach(([pt,nt,$t])=>[[0,0],[18,0],[-18,0],[0,18],[0,-18],[30,14],[-30,14]].some(([Kt,de])=>G(pt,nt+Kt,$t+de,3))||me(pt.e,!1))},fe=[];for(let it of V){if(H||St.am){me(it.e,!1);continue}it.ws||(it.ws=[0,1].map(Ht=>(it.e.classList.toggle("gon",!Ht),it.e.offsetWidth)),it.k=1),et.copy(it.a).project(l);let vt=(et.x+1)/2*W,Rt=(1-et.y)/2*Z,Vt=it.ws[0]/2+1,ie=et.z<1&&vt>Vt&&vt<W-Vt&&Rt>84&&Rt<Z+4?[4,16,30].find(Ht=>Nt(vt-Vt,Rt-Ht-22,vt+Vt,Rt-Ht)):0;ie?fe.push([it,vt,Rt,ie,dt[dt.length-1]]):me(it.e,!1)}let Fe=W>=700||l.position.distanceTo(D.target)<620;for(let[it,vt,Rt,Vt,ie]of fe){let Ht=it.ws[1]/2+1,E=Fe&&vt>Ht&&vt<W-Ht&&!dt.some(G=>G!==ie&&vt-Ht<G[2]&&vt+Ht>G[0]&&Rt-Vt-22<G[3]&&Rt-Vt>G[1])?1:0;E&&(ie[0]=vt-Ht,ie[2]=vt+Ht),it.k!==E&&(it.k=E,it.e.classList.toggle("gon",!E)),Pt(it.e,vt-it.ws[E]/2,Rt-Vt-22,it.a,vt,Rt,it.ws[E],22),me(it.e,!0)}St.am&&Ot();let b=l.position.distanceTo(D.target)>(W<700?760:660),X=Object.values(u).filter(it=>it.on).length,ct=Object.values(It);for(let it of ct)it.on=!1;let ot=()=>{if(b)for(let it of ct.filter(vt=>!zn()||vt.n).map(vt=>(et.copy(vt.a).project(l),vt.sy=-et.y,vt)).sort((vt,Rt)=>vt.sy-Rt.sy)){et.copy(it.a).project(l);let vt=(et.x+1)/2*W,Rt=(1-et.y)/2*Z;if(et.z>1||vt<0||vt>W||Rt<0||Rt>Z)continue;let Vt=!1;for(let[ie,Ht]of Jt){if(W<700&&Math.abs(ie)>130)continue;let E=Math.max(it.w/2+3,Math.min(W-it.w/2-3-lt,vt+ie));if(Rt-Ht-it.h>1&&Nt(E-it.w/2-3,Rt-Ht-it.h-1,E+it.w/2+3,Rt-Ht+1)&&(Vt=!0,it.on=!0,Pt(it.e,E-it.w/2,Rt-Ht-it.h,it.a,vt,Rt,it.w,it.h),Ht>0&&(B+=`M${E.toFixed(1)} ${(Rt-Ht).toFixed(1)}L${vt.toFixed(1)} ${(Rt+6).toFixed(1)}`)),Vt)break}}},rt=()=>{let it=F.filter(Rt=>{let Vt=!zt||Rt.z===zt;return Vt||me(Rt.e,!1),Vt}),vt=l.position.distanceTo(D.target);for(let Rt of it){let Vt=!1;if(St.nk&&vt<(W<700?560:640)){let ie=Rt.w||(Rt.w=Rt.e.offsetWidth),Ht=19;et.copy(Rt.a).project(l);let E=(et.x+1)/2*W,G=(1-et.y)/2*Z;if(et.z<1&&E>ie/2&&E<W-ie/2&&G>60&&G<Z-4){for(let st of[4,16,28])if(Nt(E-ie/2-1,G-st-Ht,E+ie/2+1,G-st)){Vt=!0,Pt(Rt.e,E-ie/2,G-st-Ht,Rt.a,E,G,ie,Ht);break}}}me(Rt.e,Vt)}},Bt=!0;W<700&&Bt&&ot(),St.nk&&rt();let ne=Object.values(u).map(it=>(et.copy(it.a).project(l),{o:it,x:(et.x+1)/2*W,y:(1-et.y)/2*Z,z:et.z,pr:(it.t.k===St.sel?100:0)+(it.on&&zn()?10:0)+(it.t.z===zt?5:0)+(it.t.vr===2?.3:0)-et.z})).sort((it,vt)=>vt.pr-it.pr);for(let it of ne){let{o:vt}=it,Rt=vt.t.k===St.sel,Vt=(b||St.nk||zt&&vt.t.z!==zt&&!zn())&&!Rt,ie=(Vt?vt.wm:vt.w)||60,Ht=Rt?32:Vt?16:21,E=!1,G=0,st=0,mt=!H&&!(b&&!Rt&&(!zn()||X>12))&&!(St.am&&!Rt)&&!(St.nk&&!Rt&&(b||zt&&vt.t.z!==zt))&&it.z<1&&it.x>ie/2&&it.x<W-ie/2&&it.y>40&&it.y<Z+10;if(vt.e.classList.toggle("nm",Vt),vt.e.classList.toggle("gt-cur",!b&&!St.nk&&vt.t.z===zt),mt&&!(zn()&&!vt.on&&!Rt))for([st,G]of Vt?Gt:vt.t.z===zt?ee:Lt){let pt=it.x+st;if(pt>ie/2&&pt<W-ie/2&&it.y-G-Ht>1&&Nt(pt-ie/2-1,it.y-G-Ht,pt+ie/2+1,it.y-G)){E=!0;break}}me(vt.e,E),E&&(Pt(vt.e,it.x+st-ie/2,it.y-G-Ht,vt.a,it.x,it.y,ie,Ht),G>0&&(B+=`M${(it.x+st).toFixed(1)} ${(it.y-G-2).toFixed(1)}L${it.x.toFixed(1)} ${it.y.toFixed(1)}`))}W>=700&&Bt&&ot(),St.nk||rt(),St.am||Ot();for(let it of ct)me(it.e,it.on);n.setAttribute("d",B),U.hidden=!H||!P;for(let it of g){if(H?it.k!==H:it.k===3||b&&!it.k||A.some(Ht=>Ht.on&&Ht.q.n.includes(it.n))){me(it.e,!1);continue}et.copy(it.a).project(l);let vt=(et.x+1)/2*W,Rt=(1-et.y)/2*Z,Vt=it.w||(it.w=it.e.offsetWidth),ie=et.z<1&&vt>Vt/2&&vt<W-Vt/2&&Rt>20&&Rt<Z-10&&Nt(vt-Vt/2,Rt-9,vt+Vt/2,Rt+9);me(it.e,ie),ie&&Pt(it.e,vt-Vt/2,Rt-9,it.a,vt,Rt,Vt,18)}}function $s(){let B=j;o.fog.color.copy(wt).lerp(Ut,B),c.color.copy(Qt).lerp(I,B),c.intensity=4.1-B*3.2,h.color.copy(T).lerp(Q,B),h.intensity=s?1.75-B*.75:.8+B*.05,o.environmentIntensity=.55-B*.3,o.environment=B>.5?f.e2:f.e1;let et=!zn();f.night.forEach(([dt,Nt,Ot,fe])=>{dt[Nt]=Ot+(fe-Ot)*B});for(let dt of Object.values(u)){let Nt=dt.cur>.02,Ot=dt.t.k===St.sel;dt.m.emissiveMap=Nt||et?dt.fx.lit:dt.fx.dim,dt.m.emissiveIntensity=Nt?Math.max(B*.8,dt.cur*(.5+B*1.5)):B*(et?.8:.4),dt.top.emissiveIntensity=dt.cur*.3,dt.m.color.copy(Et).lerp(gt,dt.dim),Ot&&!Nt&&dt.m.color.copy(Tt),dt.top.color.copy(dt.m.color),dt.bm.color.copy(dt.bc).multiply(dt.m.color),dt.bm.emissiveIntensity=Nt?dt.cur*.3:0,dt.halo.visible=Nt&&!dt.t.th,dt.halo.material.opacity=dt.cur*.85}}let is=!s&&!ri,Zs=0,Ts=!0,Ln=!1,Dn=0,ss=0,rs=0,gi=0,Vn=0,Qn=null,Oi=!1;new IntersectionObserver(B=>{let et=B[B.length-1];Ts=et.isIntersecting,document.body.classList.toggle("xem-bd",et.intersectionRatio>.5)},{threshold:[0,.02,.5,.55]}).observe(i);function _i(B){if(requestAnimationFrame(_i),!Ts)return;let et=Math.min(.05,(B-ut)/1e3||.016);if(ut=B,tt){let b=Math.min(1,(B-tt.t0)/700),X=1-Math.pow(1-b,3);if(l.position.lerpVectors(tt.a,tt.b,X),D.target.lerpVectors(tt.c,tt.d,X),J(tt.f[0]+(tt.f[1]-tt.f[0])*X),b>=1){let ct=tt.l;qt(ct),tt=null,ct===Te&&te()}O=!0}D.update();let dt=zn()?1:0,Nt=(b,X)=>ri||Math.abs(b-X)<.01?X:b+(X-b)*Math.min(1,et*7),Ot=Nt(j,qs()?1:0);Ot!==j&&(j=Ot,O=!0);let fe=Nt(N,St.nk?1:0);if(fe!==N){N=fe;let b=1-N*.93;M.forEach(X=>X.scale.y=b);for(let X of Object.values(u))X.a.y=X.hy*b+7-N*4;for(let X of Object.values(It))X.a.y=X.hy*b+7;(!s||N===0||N===1)&&(r.shadowMap.needsUpdate=!0),O=!0}for(let b of Object.values(u)){let X=Nt(b.cur,dt&&b.on?1:0),ct=Nt(b.dim,dt&&!b.on?1:0);(X!==b.cur||ct!==b.dim)&&(b.cur=X,b.dim=ct,O=!0)}if(!O&&Ln&&B-Dn>140&&(Ln=!1,e.classList.remove("mv"),pn()),!O){Vn=0,gi=0,is&&B-Zs>50&&!Gh()&&(Zs=B,f.water.offset.set(B*6e-6,B*4e-6),r.render(o,l));return}O=!1;let Fe=B-Dn<500;if(Dn=B,$s(),K.visible=Fd(P)&&qs(),R.visible=w&&!P,r.render(o,l),Fe&&(gi++,Vn+=Math.min(120,B-rs),gi>=14)){let b=Vn/gi,X=ct=>{a=ct,r.setPixelRatio(ct),r.setSize(W,Z,!1),r.render(o,l)};gi=Vn=0,Qn&&b>Qn[0]*.88?(X(Qn[1]),Oi=!0):!Oi&&b>23&&a>1?(Qn=[b,a],X(Math.max(1,a-(b>40?.5:.25)))):Qn=null}rs=B,Fe&&!Ln&&(Ln=!0,e.classList.add("mv")),Ln&&B-ss<330?re():(ss=B,pn())}{let B=new Set;o.traverse(et=>{let dt=et.material;if(dt)for(let Nt of["map","emissiveMap"])dt[Nt]&&B.add(dt[Nt])}),Object.values(_).forEach(et=>B.add(et.lit));for(let et of B)r.initTexture(et),await Xt()}t.addEventListener("webglcontextrestored",()=>{r.shadowMap.needsUpdate=!0,O=!0});{let B=Object.values(u);B.forEach(et=>et.halo.visible=!et.t.th),R.visible=!0;{let et=new Set,dt=[];o.traverse(Nt=>{Nt.material&&!et.has(Nt.material)&&(et.add(Nt.material),dt.push(Nt))});for(let Nt of dt)r.compile(Nt,l,o),Me()&&await Xt()}await Promise.race([r.compileAsync(o,l),new Promise(et=>setTimeout(et,5e3))]);{let et=l.clone(),dt=[];et.layers.set(1);for(let Nt of[h,c])Nt.layers.enable(1);for(o.traverseVisible(Nt=>{Nt.geometry&&dt.push(Nt)}),await Xt(),r.setScissorTest(!0),r.setScissor(0,0,1,1);dt.length;){let Nt=dt.splice(0,5).map(Ot=>[Ot,Ot.frustumCulled]);for(let[Ot]of Nt)Ot.layers.enable(1),Ot.frustumCulled=!1;r.shadowMap.needsUpdate=!0,r.render(o,et);for(let[Ot,fe]of Nt)Ot.layers.disable(1),Ot.frustumCulled=fe;Me()&&await Xt()}r.setScissorTest(!1),r.shadowMap.needsUpdate=!0}B.forEach(et=>et.halo.visible=!1),R.visible=!1}return requestAnimationFrame(_i),typeof THU<"u"&&THU&&(window.__m={cam(B,et,dt,Nt,Ot,fe){St.dusk=fe,Ue.sync();let Fe=m(B,et);ve(Fe.clone().add(new Y(Math.sin(Ot)*Math.cos(Nt),Math.sin(Nt),Math.cos(Ot)*Math.cos(Nt)).multiplyScalar(dt)),Fe)}}),{sync(){let B=qs(),et=he("#sun");i.classList.toggle("dusk",B),et.setAttribute("aria-pressed",B),et.setAttribute("aria-label",B?"T\u1EAFt \u0111\xE8n, v\u1EC1 c\u1EA3nh ban ng\xE0y":"L\xEAn \u0111\xE8n, xem c\u1EA3nh ban \u0111\xEAm"),et.querySelector("span").textContent=B?"T\u1EAFt \u0111\xE8n":"L\xEAn \u0111\xE8n";for(let Ot of Object.values(u)){Ot.on=$d(Ot.t);let fe=Ys(Ot.t);Ot.e.innerHTML=`<b>${ze(Ot.t.s||Ot.t.n)}</b><s>${ze(Ot.t.s||Ot.t.k)}</s> <i>${fe?ns(fe):"ch\u01B0a c\xF3 gi\xE1"}</i>`,Ot.e.className="gtag"+(zn()&&Ot.on?" lit":"")+(Ot.t.k===St.sel?" sel":""),Ot.e.setAttribute("aria-label",`${Ot.t.n}, ${ns(fe)}`)}let dt=Object.values(u);dt.forEach(Ot=>{Ot.w=Ot.e.offsetWidth}),dt.forEach(Ot=>Ot.e.classList.add("nm")),dt.forEach(Ot=>{Ot.wm=Ot.e.offsetWidth}),dt.forEach(Ot=>Ot.e.classList.remove("nm"));for(let Ot of Object.values(It)){let fe=zn()?Ot.L.filter(rt=>rt.on):Ot.L,Fe=fe.map(rt=>Ys(rt.t)).filter(Boolean),b=Fe.map(rt=>rt[0]),X=Math.min(...b),ct=Math.max(...b),ot=Fe.length&&Fe.every(rt=>rt[1]!=="o")?"\u2248":"";Ot.n=fe.length,Ot.e.className="gz"+(zn()?" lit":""),Ot.e.innerHTML=`<u style="background:${Fr[Ot.z][4]}"></u><i>${ze(Se.ten(Be.z[Ot.z].n,W<700))}</i><b>${Ot.L[0].t.th?ns(Ys(Ot.L[0].t)):Fe.length&&Fe.every(rt=>rt[1]==="k")?ns(["","k",0,Math.min(...Fe.map(rt=>rt[3])),Math.max(...Fe.map(rt=>rt[4]))]):Fe.length?ot+(Gn(X)===Gn(ct)?Gn(X):Gn(X)+"\u2013"+Gn(ct))+" t\u1EF7":"ch\u01B0a c\xF3 gi\xE1"}</b>${zn()&&!Ot.L[0].t.th?`<small>${fe.length} t\xF2a</small>`:""}`}for(let Ot of Object.values(It))Ot.w=Ot.e.offsetWidth,Ot.h=Ot.e.offsetHeight;let Nt=u[St.sel];w=!!Nt&&!Nt.t.th,Nt&&R.position.set(Nt.a.x,2,Nt.a.z);for(let Ot of Object.values(u))Ot.vien&&(Ot.vien.visible=Ot===Nt);O=!0},view(B){if((St.am||St.nk)&&Ue.mode("apt"),zt=null,H=!1,B==="ecopark"){let Ot=u[Se.toaEco],fe=m(...jn),Fe=fe.sub(Ot.a).setY(0).normalize(),b=new Y(Ot.a.x,Ot.hy*.86,Ot.a.z).addScaledVector(Fe,30),X=b.clone().addScaledVector(Fe,150);X.y-=13,qs()||(St.dusk=xt=!0,Ue.sync()),ve(b,X),H=2;return}kt();let et=Se.goc[B];if(!et){Ue.home();return}let[dt,Nt]=et.map(Ot=>m(...Ot));W<700&&(dt=Nt.clone().add(dt.sub(Nt).multiplyScalar(1.25))),ve(dt,Nt),H=1,O=!0},canh(B,et){let dt=Be.by[B],Nt=dt&&Gr(dt,et),Ot=Nt&&Nt[4];if(!Ot)return;let[fe,Fe,b,X,ct,ot]=Ot,rt=Fd(et),Bt=Vx[et]||0,ne=rt||et==="eco",[,it,vt]=Wa(et);(St.am||St.nk)&&Ue.mode("apt"),zt=null,(ne?!qs():qs()&&(xt||St.dusk===null))&&(St.dusk=ne,xt=!0,Ue.sync());let Rt=m(fe,Fe,(6+(b-2)*3.25)/2.95),Vt=m(ct,ot,rt?38+Bt:2),ie=Vt.clone().sub(Rt).setY(0).normalize();Rt.addScaledVector(ie,1.5);let Ht=Math.atan2(-ie.x,-ie.z),E=p.filter(mt=>mt.userData.k===B).map(mt=>new oe(mt.geometry,mt.material)),G=new Ar;G.far=9;let st=mt=>(G.set(Rt,new Y(-Math.sin(mt),0,-Math.cos(mt))),!G.intersectObjects(E).length);if(q=[-1,1].map(mt=>{let pt=.12;for(;pt<2.6&&st(Ht+mt*pt);)pt+=.12;return Ht+mt*(pt-.12)}),et==="eco"){let[mt,pt]=Se.gh,nt=150;do Vt.copy(Rt).addScaledVector(ie,nt);while((Math.abs(Vt.x)>mt||Math.abs(Vt.z)>pt)&&(nt-=15)>30);Vt.y=Rt.y-nt*.07}at=-1,$=B,ve(Rt,Vt,W<Z*1.1?62:50,Te),P=et,H=et==="eco"?2:3,v.e.textContent=(vt||it)+Hd(Nt[2]),v.w=0,v.a.copy(m(ct,ot,rt?51+Bt+Math.hypot(Vt.x-Rt.x,Vt.z-Rt.z)*.036:et==="song"?17:8)),K.position.copy(m(ct,ot,Bt)),U.firstChild.textContent=`\u0110\u1EE9ng \u1EDF t\u1EA7ng ${b}, m\u1EB7t ${Vr[X]}, t\xF2a ${dt.s||dt.n}.${rt?" Ph\xE1o hoa v\u1EBD minh h\u1ECDa.":""} K\xE9o \u0111\u1EC3 nh\xECn quanh.`},fly(B){H=!1,kt();let et=u[B],dt=(P?ht(.62):l.position.clone().sub(D.target)).setLength(et.t.r?Math.max(W<700?420:330,et.t.r*(W<700?4.6:3.1)):W<700?420:380);et.t.r&&dt.copy(ht(.75).setLength(dt.length()));let Nt=et.a.clone();Nt.y=St.nk?0:et.a.y*.5,ve(Nt.clone().add(dt),Nt)},mode(B){St.am=B==="am",St.nk=B==="nk",[["#apt",B==="apt"],["#amb",St.am],["#nkb",St.nk]].forEach(([et,dt])=>he(et).setAttribute("aria-pressed",dt)),e.classList.toggle("noi",St.nk),e.classList.toggle("amon",St.am);for(let et of Object.values(u).filter(dt=>!dt.t.th))for(let[dt,Nt]of[[et.m,.34],[et.top,.5],[et.bm,.12]])dt.transparent=St.am,dt.opacity=St.am?Nt:1,dt.needsUpdate=!0;if(r.shadowMap.needsUpdate=!0,Ue.sync(),St.am&&!zt&&St.amk==null&&l.position.distanceTo(D.target)>700){let et=m(...Se.tam.am[W<700?0:1]);ve(et.clone().add(ht(1.05).setLength(W<700?1640:1180)),et)}if(St.nk){H=!1;let et=l.position.distanceTo(D.target)>700,dt=et?m(...Se.tam.nk[W<700?0:1]):D.target.clone();dt.y=0;let Nt=ht(1.15);et?Nt.setLength(W<700?900:700):P&&Nt.setLength(W<700?480:340),ve(dt.clone().add(Nt),dt)}},home(){zt=null,H=!1,xt=!1;let[B,et]=ft();ve(B,et)},see(B){H=!1;let et=A[B],dt=l.position.clone().sub(D.target);dt.y=Math.max(dt.y,dt.length()*.55),dt.setLength(W<700?470:430),ve(et.a.clone().add(dt),et.a.clone())}}}})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
