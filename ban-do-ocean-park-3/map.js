(()=>{var _s={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},xs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Xu=0,Kc=1,qu=2;var Us=1,Yu=2,Ir=3,ys=0,hn=1,Xe=2,Fs=0,Pr=1,ci=2,jc=3,Qc=4,$u=5;var Os=100,Zu=101,Ju=102,Ku=103,ju=104,Qu=200,tf=201,ef=202,nf=203,th=204,eh=205,sf=206,rf=207,af=208,of=209,lf=210,cf=211,hf=212,uf=213,ff=214,Io=0,Po=1,Lo=2,pr=3,Do=4,No=5,Uo=6,Fo=7,cl=0,df=1,pf=2,Ci=0,nh=1,ih=2,sh=3,La=4,rh=5,ah=6,oh=7;var lh=300,Yi=301,vs=302,Da=303,Na=304,Vi=1e3,yi=1001,Oo=1002,en=1003,hl=1004;var ch=1005;var Rn=1006,mf=1007;var Bs=1008;var Un=1009,hh=1010,uh=1011,Lr=1012,ul=1013,hi=1014,In=1015,ui=1016,fl=1017,dl=1018,zs=1020,fh=35902,dh=35899,ph=1021,mh=1022,fi=1023,Si=1026,Ii=1027,pl=1028,ml=1029,Ms=1030,gl=1031;var _l=1033,Ua=33776,Fa=33777,Oa=33778,Ba=33779,xl=35840,yl=35841,vl=35842,Ml=35843,Sl=36196,bl=37492,wl=37496,Tl=37488,El=37489,za=37490,Al=37491,Rl=37808,Cl=37809,Il=37810,Pl=37811,Ll=37812,Dl=37813,Nl=37814,Ul=37815,Fl=37816,Ol=37817,Bl=37818,zl=37819,kl=37820,Gl=37821,Vl=36492,Hl=36494,Wl=36495,Xl=36283,ql=36284,ka=36285,Yl=36286;var ia=2300,Bo=2301,Ro=2302,Bc=2303,zc=2400,kc=2401,Gc=2402;var gf=3200;var Ga=0,_f=1,$i="",ln="srgb",sa="srgb-linear",ra="linear",Ge="srgb";var Co=7680;var xf=519,yf=512,vf=513,Mf=514,gh=515,Sf=516,bf=517,_h=518,xh=519,wf=35044;var yh="300 es",ei=2e3,mr=2001;function gp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var _p={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(_p.Float16Array=Float16Array);function xp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function aa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Tf(){let i=aa("canvas");return i.style.display="block",i}var au={},gr=null;function vh(...i){let t="THREE."+i.shift();gr?gr("log",t,...i):console.log(t,...i)}function Ef(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Te(...i){i=Ef(i);let t="THREE."+i.shift();if(gr)gr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function we(...i){i=Ef(i);let t="THREE."+i.shift();if(gr)gr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function vi(...i){let t=i.join(" ");t in au||(au[t]=!0,Te(...i))}function Af(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Rf={[Io]:Io,[Lo]:Uo,[Do]:Do,[pr]:No,[Po]:Po,[Uo]:Lo,[Fo]:Fo,[No]:pr},li=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ou=1234567,Qr=Math.PI/180,_r=180/Math.PI;function ks(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(vn[i&255]+vn[i>>8&255]+vn[i>>16&255]+vn[i>>24&255]+"-"+vn[t&255]+vn[t>>8&255]+"-"+vn[t>>16&15|64]+vn[t>>24&255]+"-"+vn[e&63|128]+vn[e>>8&255]+"-"+vn[e>>16&255]+vn[e>>24&255]+vn[n&255]+vn[n>>8&255]+vn[n>>16&255]+vn[n>>24&255]).toLowerCase()}function Pe(i,t,e){return Math.max(t,Math.min(e,i))}function Mh(i,t){return(i%t+t)%t}function yp(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function vp(i,t,e){return i!==t?(e-i)/(t-i):0}function ta(i,t,e){return(1-e)*i+e*t}function Mp(i,t,e,n){return ta(i,t,1-Math.exp(-e*n))}function Sp(i,t=1){return t-Math.abs(Mh(i,t*2)-t)}function bp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function wp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Tp(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Ep(i,t){return i+Math.random()*(t-i)}function Ap(i){return i*(.5-Math.random())}function Rp(i){i!==void 0&&(ou=i);let t=ou+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Cp(i){return i*Qr}function Ip(i){return i*_r}function Pp(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Lp(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Va(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Dp(i,t,e,n,s){let r=Math.cos,a=Math.sin,l=r(e/2),o=a(e/2),h=r((t+n)/2),c=a((t+n)/2),g=r((t-n)/2),d=a((t-n)/2),u=r((n-t)/2),_=a((n-t)/2);switch(s){case"XYX":i.set(l*c,o*g,o*d,l*h);break;case"YZY":i.set(o*d,l*c,o*g,l*h);break;case"ZXZ":i.set(o*g,o*d,l*c,l*h);break;case"XZX":i.set(l*c,o*_,o*u,l*h);break;case"YXY":i.set(o*u,l*c,o*_,l*h);break;case"ZYZ":i.set(o*_,o*u,l*c,l*h);break;default:Te("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Sh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Cf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Sh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function If(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Sh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var $l={DEG2RAD:Qr,RAD2DEG:_r,generateUUID:ks,clamp:Pe,euclideanModulo:Mh,mapLinear:yp,inverseLerp:vp,lerp:ta,damp:Mp,pingpong:Sp,smoothstep:bp,smootherstep:wp,randInt:Tp,randFloat:Ep,randFloatSpread:Ap,seededRandom:Rp,degToRad:Cp,radToDeg:Ip,isPowerOfTwo:Pp,ceilPowerOfTwo:Lp,floorPowerOfTwo:Va,setQuaternionFromProperEuler:Dp,normalize:If,denormalize:Cf},Qt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Pe(this.x,t.x,e.x),this.y=Pe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Pe(this.x,t,e),this.y=Pe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Pe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Pe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Yn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,l){let o=n[s+0],h=n[s+1],c=n[s+2],g=n[s+3],d=r[a+0],u=r[a+1],_=r[a+2],v=r[a+3];if(g!==v||o!==d||h!==u||c!==_){let m=o*d+h*u+c*_+g*v;m<0&&(d=-d,u=-u,_=-_,v=-v,m=-m);let p=1-l;if(m<.9995){let y=Math.acos(m),M=Math.sin(y);p=Math.sin(p*y)/M,l=Math.sin(l*y)/M,o=o*p+d*l,h=h*p+u*l,c=c*p+_*l,g=g*p+v*l}else{o=o*p+d*l,h=h*p+u*l,c=c*p+_*l,g=g*p+v*l;let y=1/Math.sqrt(o*o+h*h+c*c+g*g);o*=y,h*=y,c*=y,g*=y}}t[e]=o,t[e+1]=h,t[e+2]=c,t[e+3]=g}static multiplyQuaternionsFlat(t,e,n,s,r,a){let l=n[s],o=n[s+1],h=n[s+2],c=n[s+3],g=r[a],d=r[a+1],u=r[a+2],_=r[a+3];return t[e]=l*_+c*g+o*u-h*d,t[e+1]=o*_+c*d+h*g-l*u,t[e+2]=h*_+c*u+l*d-o*g,t[e+3]=c*_-l*g-o*d-h*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,l=Math.cos,o=Math.sin,h=l(n/2),c=l(s/2),g=l(r/2),d=o(n/2),u=o(s/2),_=o(r/2);switch(a){case"XYZ":this._x=d*c*g+h*u*_,this._y=h*u*g-d*c*_,this._z=h*c*_+d*u*g,this._w=h*c*g-d*u*_;break;case"YXZ":this._x=d*c*g+h*u*_,this._y=h*u*g-d*c*_,this._z=h*c*_-d*u*g,this._w=h*c*g+d*u*_;break;case"ZXY":this._x=d*c*g-h*u*_,this._y=h*u*g+d*c*_,this._z=h*c*_+d*u*g,this._w=h*c*g-d*u*_;break;case"ZYX":this._x=d*c*g-h*u*_,this._y=h*u*g+d*c*_,this._z=h*c*_-d*u*g,this._w=h*c*g+d*u*_;break;case"YZX":this._x=d*c*g+h*u*_,this._y=h*u*g+d*c*_,this._z=h*c*_-d*u*g,this._w=h*c*g-d*u*_;break;case"XZY":this._x=d*c*g-h*u*_,this._y=h*u*g-d*c*_,this._z=h*c*_+d*u*g,this._w=h*c*g+d*u*_;break;default:Te("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],l=e[5],o=e[9],h=e[2],c=e[6],g=e[10],d=n+l+g;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(c-o)*u,this._y=(r-h)*u,this._z=(a-s)*u}else if(n>l&&n>g){let u=2*Math.sqrt(1+n-l-g);this._w=(c-o)/u,this._x=.25*u,this._y=(s+a)/u,this._z=(r+h)/u}else if(l>g){let u=2*Math.sqrt(1+l-n-g);this._w=(r-h)/u,this._x=(s+a)/u,this._y=.25*u,this._z=(o+c)/u}else{let u=2*Math.sqrt(1+g-n-l);this._w=(a-s)/u,this._x=(r+h)/u,this._y=(o+c)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Pe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,l=e._x,o=e._y,h=e._z,c=e._w;return this._x=n*c+a*l+s*h-r*o,this._y=s*c+a*o+r*l-n*h,this._z=r*c+a*h+n*o-s*l,this._w=a*c-n*l-s*o-r*h,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,l=this.dot(t);l<0&&(n=-n,s=-s,r=-r,a=-a,l=-l);let o=1-e;if(l<.9995){let h=Math.acos(l),c=Math.sin(h);o=Math.sin(o*h)/c,e=Math.sin(e*h)/c,this._x=this._x*o+n*e,this._y=this._y*o+s*e,this._z=this._z*o+r*e,this._w=this._w*o+a*e,this._onChangeCallback()}else this._x=this._x*o+n*e,this._y=this._y*o+s*e,this._z=this._z*o+r*e,this._w=this._w*o+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},j=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(lu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(lu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,l=t.z,o=t.w,h=2*(a*s-l*n),c=2*(l*e-r*s),g=2*(r*n-a*e);return this.x=e+o*h+a*g-l*c,this.y=n+o*c+l*h-r*g,this.z=s+o*g+r*c-a*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Pe(this.x,t.x,e.x),this.y=Pe(this.y,t.y,e.y),this.z=Pe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Pe(this.x,t,e),this.y=Pe(this.y,t,e),this.z=Pe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Pe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,l=e.y,o=e.z;return this.x=s*o-r*l,this.y=r*a-n*o,this.z=n*l-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return dc.copy(this).projectOnVector(t),this.sub(dc)}reflect(t){return this.sub(dc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Pe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},dc=new j,lu=new Yn,Ie=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,l,o,h){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,l,o,h)}set(t,e,n,s,r,a,l,o,h){let c=this.elements;return c[0]=t,c[1]=s,c[2]=l,c[3]=e,c[4]=r,c[5]=o,c[6]=n,c[7]=a,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],l=n[3],o=n[6],h=n[1],c=n[4],g=n[7],d=n[2],u=n[5],_=n[8],v=s[0],m=s[3],p=s[6],y=s[1],M=s[4],S=s[7],E=s[2],b=s[5],f=s[8];return r[0]=a*v+l*y+o*E,r[3]=a*m+l*M+o*b,r[6]=a*p+l*S+o*f,r[1]=h*v+c*y+g*E,r[4]=h*m+c*M+g*b,r[7]=h*p+c*S+g*f,r[2]=d*v+u*y+_*E,r[5]=d*m+u*M+_*b,r[8]=d*p+u*S+_*f,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],o=t[6],h=t[7],c=t[8];return e*a*c-e*l*h-n*r*c+n*l*o+s*r*h-s*a*o}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],o=t[6],h=t[7],c=t[8],g=c*a-l*h,d=l*o-c*r,u=h*r-a*o,_=e*g+n*d+s*u;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/_;return t[0]=g*v,t[1]=(s*h-c*n)*v,t[2]=(l*n-s*a)*v,t[3]=d*v,t[4]=(c*e-s*o)*v,t[5]=(s*r-l*e)*v,t[6]=u*v,t[7]=(n*o-h*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,l){let o=Math.cos(r),h=Math.sin(r);return this.set(n*o,n*h,-n*(o*a+h*l)+a+t,-s*h,s*o,-s*(-h*a+o*l)+l+e,0,0,1),this}scale(t,e){return vi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(pc.makeScale(t,e)),this}rotate(t){return vi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(pc.makeRotation(-t)),this}translate(t,e){return vi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(pc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},pc=new Ie,cu=new Ie().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hu=new Ie().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Np(){let i={enabled:!0,workingColorSpace:sa,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ge&&(s.r=Gi(s.r),s.g=Gi(s.g),s.b=Gi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ge&&(s.r=dr(s.r),s.g=dr(s.g),s.b=dr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===$i?ra:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[sa]:{primaries:t,whitePoint:n,transfer:ra,toXYZ:cu,fromXYZ:hu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ln},outputColorSpaceConfig:{drawingBufferColorSpace:ln}},[ln]:{primaries:t,whitePoint:n,transfer:Ge,toXYZ:cu,fromXYZ:hu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ln}}}),i}var Oe=Np();function Gi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function dr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Qs,zo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Qs===void 0&&(Qs=aa("canvas")),Qs.width=t.width,Qs.height=t.height;let s=Qs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Qs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=aa("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Gi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Gi(e[n]/255)*255):e[n]=Gi(e[n]);return{data:e,width:t.width,height:t.height}}else return Te("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Up=0,xr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Up++}),this.uuid=ks(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,l=s.length;a<l;a++)s[a].isDataTexture?r.push(mc(s[a].image)):r.push(mc(s[a]))}else r=mc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function mc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?zo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Te("Texture: Unable to serialize Texture."),{})}var Fp=0,gc=new j,Cn=class i extends li{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=yi,s=yi,r=Rn,a=Bs,l=fi,o=Un,h=i.DEFAULT_ANISOTROPY,c=$i){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Fp++}),this.uuid=ks(),this.name="",this.source=new xr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=l,this.internalFormat=null,this.type=o,this.offset=new Qt(0,0),this.repeat=new Qt(1,1),this.center=new Qt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ie,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(gc).x}get height(){return this.source.getSize(gc).y}get depth(){return this.source.getSize(gc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Te(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Te(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==lh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Vi:t.x=t.x-Math.floor(t.x);break;case yi:t.x=t.x<0?0:1;break;case Oo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Vi:t.y=t.y-Math.floor(t.y);break;case yi:t.y=t.y<0?0:1;break;case Oo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Cn.DEFAULT_IMAGE=null;Cn.DEFAULT_MAPPING=lh;Cn.DEFAULT_ANISOTROPY=1;var We=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Pe(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,o=t.elements,h=o[0],c=o[4],g=o[8],d=o[1],u=o[5],_=o[9],v=o[2],m=o[6],p=o[10];if(Math.abs(c-d)<.01&&Math.abs(g-v)<.01&&Math.abs(_-m)<.01){if(Math.abs(c+d)<.1&&Math.abs(g+v)<.1&&Math.abs(_+m)<.1&&Math.abs(h+u+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(h+1)/2,S=(u+1)/2,E=(p+1)/2,b=(c+d)/4,f=(g+v)/4,x=(_+m)/4;return M>S&&M>E?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=b/n,r=f/n):S>E?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=b/s,r=x/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=f/r,s=x/r),this.set(n,s,r,e),this}let y=Math.sqrt((m-_)*(m-_)+(g-v)*(g-v)+(d-c)*(d-c));return Math.abs(y)<.001&&(y=1),this.x=(m-_)/y,this.y=(g-v)/y,this.z=(d-c)/y,this.w=Math.acos((h+u+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Pe(this.x,t.x,e.x),this.y=Pe(this.y,t.y,e.y),this.z=Pe(this.z,t.z,e.z),this.w=Pe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Pe(this.x,t,e),this.y=Pe(this.y,t,e),this.z=Pe(this.z,t,e),this.w=Pe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Pe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ko=class extends li{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Rn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new We(0,0,t,e),this.scissorTest=!1,this.viewport=new We(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Cn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Rn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let l=this.textures[r],o=l.images?l.images[0]:l.image;o.width=t,o.height=e,o.depth=n,l.isData3DTexture!==!0&&(l.isArrayTexture=o.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new xr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},$n=class extends ko{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},oa=class extends Cn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=en,this.minFilter=en,this.wrapR=yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Go=class extends Cn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=en,this.minFilter=en,this.wrapR=yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ve=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,l,o,h,c,g,d,u,_,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,l,o,h,c,g,d,u,_,v,m)}set(t,e,n,s,r,a,l,o,h,c,g,d,u,_,v,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=l,p[13]=o,p[2]=h,p[6]=c,p[10]=g,p[14]=d,p[3]=u,p[7]=_,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/tr.setFromMatrixColumn(t,0).length(),r=1/tr.setFromMatrixColumn(t,1).length(),a=1/tr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),l=Math.sin(n),o=Math.cos(s),h=Math.sin(s),c=Math.cos(r),g=Math.sin(r);if(t.order==="XYZ"){let d=a*c,u=a*g,_=l*c,v=l*g;e[0]=o*c,e[4]=-o*g,e[8]=h,e[1]=u+_*h,e[5]=d-v*h,e[9]=-l*o,e[2]=v-d*h,e[6]=_+u*h,e[10]=a*o}else if(t.order==="YXZ"){let d=o*c,u=o*g,_=h*c,v=h*g;e[0]=d+v*l,e[4]=_*l-u,e[8]=a*h,e[1]=a*g,e[5]=a*c,e[9]=-l,e[2]=u*l-_,e[6]=v+d*l,e[10]=a*o}else if(t.order==="ZXY"){let d=o*c,u=o*g,_=h*c,v=h*g;e[0]=d-v*l,e[4]=-a*g,e[8]=_+u*l,e[1]=u+_*l,e[5]=a*c,e[9]=v-d*l,e[2]=-a*h,e[6]=l,e[10]=a*o}else if(t.order==="ZYX"){let d=a*c,u=a*g,_=l*c,v=l*g;e[0]=o*c,e[4]=_*h-u,e[8]=d*h+v,e[1]=o*g,e[5]=v*h+d,e[9]=u*h-_,e[2]=-h,e[6]=l*o,e[10]=a*o}else if(t.order==="YZX"){let d=a*o,u=a*h,_=l*o,v=l*h;e[0]=o*c,e[4]=v-d*g,e[8]=_*g+u,e[1]=g,e[5]=a*c,e[9]=-l*c,e[2]=-h*c,e[6]=u*g+_,e[10]=d-v*g}else if(t.order==="XZY"){let d=a*o,u=a*h,_=l*o,v=l*h;e[0]=o*c,e[4]=-g,e[8]=h*c,e[1]=d*g+v,e[5]=a*c,e[9]=u*g-_,e[2]=_*g-u,e[6]=l*c,e[10]=v*g+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Op,t,Bp)}lookAt(t,e,n){let s=this.elements;return Hn.subVectors(t,e),Hn.lengthSq()===0&&(Hn.z=1),Hn.normalize(),as.crossVectors(n,Hn),as.lengthSq()===0&&(Math.abs(n.z)===1?Hn.x+=1e-4:Hn.z+=1e-4,Hn.normalize(),as.crossVectors(n,Hn)),as.normalize(),Ka.crossVectors(Hn,as),s[0]=as.x,s[4]=Ka.x,s[8]=Hn.x,s[1]=as.y,s[5]=Ka.y,s[9]=Hn.y,s[2]=as.z,s[6]=Ka.z,s[10]=Hn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],l=n[4],o=n[8],h=n[12],c=n[1],g=n[5],d=n[9],u=n[13],_=n[2],v=n[6],m=n[10],p=n[14],y=n[3],M=n[7],S=n[11],E=n[15],b=s[0],f=s[4],x=s[8],C=s[12],R=s[1],k=s[5],H=s[9],P=s[13],X=s[2],$=s[6],U=s[10],O=s[14],q=s[3],B=s[7],V=s[11],K=s[15];return r[0]=a*b+l*R+o*X+h*q,r[4]=a*f+l*k+o*$+h*B,r[8]=a*x+l*H+o*U+h*V,r[12]=a*C+l*P+o*O+h*K,r[1]=c*b+g*R+d*X+u*q,r[5]=c*f+g*k+d*$+u*B,r[9]=c*x+g*H+d*U+u*V,r[13]=c*C+g*P+d*O+u*K,r[2]=_*b+v*R+m*X+p*q,r[6]=_*f+v*k+m*$+p*B,r[10]=_*x+v*H+m*U+p*V,r[14]=_*C+v*P+m*O+p*K,r[3]=y*b+M*R+S*X+E*q,r[7]=y*f+M*k+S*$+E*B,r[11]=y*x+M*H+S*U+E*V,r[15]=y*C+M*P+S*O+E*K,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],l=t[5],o=t[9],h=t[13],c=t[2],g=t[6],d=t[10],u=t[14],_=t[3],v=t[7],m=t[11],p=t[15],y=o*u-h*d,M=l*u-h*g,S=l*d-o*g,E=a*u-h*c,b=a*d-o*c,f=a*g-l*c;return e*(v*y-m*M+p*S)-n*(_*y-m*E+p*b)+s*(_*M-v*E+p*f)-r*(_*S-v*b+m*f)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],l=t[9],o=t[2],h=t[6],c=t[10];return e*(a*c-l*h)-n*(r*c-l*o)+s*(r*h-a*o)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],o=t[6],h=t[7],c=t[8],g=t[9],d=t[10],u=t[11],_=t[12],v=t[13],m=t[14],p=t[15],y=e*l-n*a,M=e*o-s*a,S=e*h-r*a,E=n*o-s*l,b=n*h-r*l,f=s*h-r*o,x=c*v-g*_,C=c*m-d*_,R=c*p-u*_,k=g*m-d*v,H=g*p-u*v,P=d*p-u*m,X=y*P-M*H+S*k+E*R-b*C+f*x;if(X===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let $=1/X;return t[0]=(l*P-o*H+h*k)*$,t[1]=(s*H-n*P-r*k)*$,t[2]=(v*f-m*b+p*E)*$,t[3]=(d*b-g*f-u*E)*$,t[4]=(o*R-a*P-h*C)*$,t[5]=(e*P-s*R+r*C)*$,t[6]=(m*S-_*f-p*M)*$,t[7]=(c*f-d*S+u*M)*$,t[8]=(a*H-l*R+h*x)*$,t[9]=(n*R-e*H-r*x)*$,t[10]=(_*b-v*S+p*y)*$,t[11]=(g*S-c*b-u*y)*$,t[12]=(l*C-a*k-o*x)*$,t[13]=(e*k-n*C+s*x)*$,t[14]=(v*M-_*E-m*y)*$,t[15]=(c*E-g*M+d*y)*$,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,l=t.y,o=t.z,h=r*a,c=r*l;return this.set(h*a+n,h*l-s*o,h*o+s*l,0,h*l+s*o,c*l+n,c*o-s*a,0,h*o-s*l,c*o+s*a,r*o*o+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,l=e._z,o=e._w,h=r+r,c=a+a,g=l+l,d=r*h,u=r*c,_=r*g,v=a*c,m=a*g,p=l*g,y=o*h,M=o*c,S=o*g,E=n.x,b=n.y,f=n.z;return s[0]=(1-(v+p))*E,s[1]=(u+S)*E,s[2]=(_-M)*E,s[3]=0,s[4]=(u-S)*b,s[5]=(1-(d+p))*b,s[6]=(m+y)*b,s[7]=0,s[8]=(_+M)*f,s[9]=(m-y)*f,s[10]=(1-(d+v))*f,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=tr.set(s[0],s[1],s[2]).length(),l=tr.set(s[4],s[5],s[6]).length(),o=tr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),si.copy(this);let h=1/a,c=1/l,g=1/o;return si.elements[0]*=h,si.elements[1]*=h,si.elements[2]*=h,si.elements[4]*=c,si.elements[5]*=c,si.elements[6]*=c,si.elements[8]*=g,si.elements[9]*=g,si.elements[10]*=g,e.setFromRotationMatrix(si),n.x=a,n.y=l,n.z=o,this}makePerspective(t,e,n,s,r,a,l=ei,o=!1){let h=this.elements,c=2*r/(e-t),g=2*r/(n-s),d=(e+t)/(e-t),u=(n+s)/(n-s),_,v;if(o)_=r/(a-r),v=a*r/(a-r);else if(l===ei)_=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(l===mr)_=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return h[0]=c,h[4]=0,h[8]=d,h[12]=0,h[1]=0,h[5]=g,h[9]=u,h[13]=0,h[2]=0,h[6]=0,h[10]=_,h[14]=v,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,e,n,s,r,a,l=ei,o=!1){let h=this.elements,c=2/(e-t),g=2/(n-s),d=-(e+t)/(e-t),u=-(n+s)/(n-s),_,v;if(o)_=1/(a-r),v=a/(a-r);else if(l===ei)_=-2/(a-r),v=-(a+r)/(a-r);else if(l===mr)_=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return h[0]=c,h[4]=0,h[8]=0,h[12]=d,h[1]=0,h[5]=g,h[9]=0,h[13]=u,h[2]=0,h[6]=0,h[10]=_,h[14]=v,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},tr=new j,si=new Ve,Op=new j(0,0,0),Bp=new j(1,1,1),as=new j,Ka=new j,Hn=new j,uu=new Ve,fu=new Yn,bi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],l=s[8],o=s[1],h=s[5],c=s[9],g=s[2],d=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(Pe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Pe(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(l,u),this._z=Math.atan2(o,h)):(this._y=Math.atan2(-g,r),this._z=0);break;case"ZXY":this._x=Math.asin(Pe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-g,u),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(o,r));break;case"ZYX":this._y=Math.asin(-Pe(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(o,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(Pe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-g,r)):(this._x=0,this._y=Math.atan2(l,u));break;case"XZY":this._z=Math.asin(-Pe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-c,u),this._y=0);break;default:Te("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return uu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(uu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return fu.setFromEuler(this),this.setFromQuaternion(fu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};bi.DEFAULT_ORDER="XYZ";var yr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},zp=0,du=new j,er=new Yn,Fi=new Ve,ja=new j,qr=new j,kp=new j,Gp=new Yn,pu=new j(1,0,0),mu=new j(0,1,0),gu=new j(0,0,1),_u={type:"added"},Vp={type:"removed"},nr={type:"childadded",child:null},_c={type:"childremoved",child:null},xc=!0,yc=!0,nn=class i extends li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:zp++}),this.uuid=ks(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new j,e=new bi,n=new Yn,s=new j(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ve},normalMatrix:{value:new Ie}}),this.matrix=new Ve,this.matrixWorld=new Ve,this.matrixAutoUpdate=xc,this.matrixWorldAutoUpdate=yc,this.matrixWorldNeedsUpdate=!1,this.layers=new yr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return er.setFromAxisAngle(t,e),this.quaternion.multiply(er),this}rotateOnWorldAxis(t,e){return er.setFromAxisAngle(t,e),this.quaternion.premultiply(er),this}rotateX(t){return this.rotateOnAxis(pu,t)}rotateY(t){return this.rotateOnAxis(mu,t)}rotateZ(t){return this.rotateOnAxis(gu,t)}translateOnAxis(t,e){return du.copy(t).applyQuaternion(this.quaternion),this.position.add(du.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(pu,t)}translateY(t){return this.translateOnAxis(mu,t)}translateZ(t){return this.translateOnAxis(gu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Fi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ja.copy(t):ja.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),qr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fi.lookAt(qr,ja,this.up):Fi.lookAt(ja,qr,this.up),this.quaternion.setFromRotationMatrix(Fi),s&&(Fi.extractRotation(s.matrixWorld),er.setFromRotationMatrix(Fi),this.quaternion.premultiply(er.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(we("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(_u),nr.child=t,this.dispatchEvent(nr),nr.child=null):we("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Vp),_c.child=t,this.dispatchEvent(_c),_c.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Fi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Fi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Fi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(_u),nr.child=t,this.dispatchEvent(nr),nr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qr,t,kp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qr,Gp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,o){return l[o.uuid]===void 0&&(l[o.uuid]=o.toJSON(t)),o.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let o=l.shapes;if(Array.isArray(o))for(let h=0,c=o.length;h<c;h++){let g=o[h];r(t.shapes,g)}else r(t.shapes,o)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let o=0,h=this.material.length;o<h;o++)l.push(r(t.materials,this.material[o]));s.material=l}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let o=this.animations[l];s.animations.push(r(t.animations,o))}}if(e){let l=a(t.geometries),o=a(t.materials),h=a(t.textures),c=a(t.images),g=a(t.shapes),d=a(t.skeletons),u=a(t.animations),_=a(t.nodes);l.length>0&&(n.geometries=l),o.length>0&&(n.materials=o),h.length>0&&(n.textures=h),c.length>0&&(n.images=c),g.length>0&&(n.shapes=g),d.length>0&&(n.skeletons=d),u.length>0&&(n.animations=u),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(l){let o=[];for(let h in l){let c=l[h];delete c.metadata,o.push(c)}return o}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return vi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),xc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){vi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),xc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return vi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),yc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){vi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),yc=t}};nn.DEFAULT_UP=new j(0,1,0);var Is=class extends nn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Hp={type:"move"},vr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Is,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Is,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new j,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new j),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Is,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new j,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new j,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,l=this._targetRay,o=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){a=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,n),p=this._getHandJoint(h,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let c=h.joints["index-finger-tip"],g=h.joints["thumb-tip"],d=c.position.distanceTo(g.position),u=.02,_=.005;h.inputState.pinching&&d>u+_?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&d<=u-_&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else o!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:t,target:this})));l!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(Hp)))}return l!==null&&(l.visible=s!==null),o!==null&&(o.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Is;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Pf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ri={h:0,s:0,l:0},Ts={h:0,s:0,l:0};function vc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var fe=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ln){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Oe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Oe.workingColorSpace){return this.r=t,this.g=e,this.b=n,Oe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Oe.workingColorSpace){if(t=Mh(t,1),e=Pe(e,0,1),n=Pe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=vc(a,r,t+1/3),this.g=vc(a,r,t),this.b=vc(a,r,t-1/3)}return Oe.colorSpaceToWorking(this,s),this}setStyle(t,e=ln){function n(r){r!==void 0&&parseFloat(r)<1&&Te("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],l=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Te("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Te("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ln){let n=Pf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Te("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Gi(t.r),this.g=Gi(t.g),this.b=Gi(t.b),this}copyLinearToSRGB(t){return this.r=dr(t.r),this.g=dr(t.g),this.b=dr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ln){return Oe.workingToColorSpace(Mn.copy(this),t),Math.round(Pe(Mn.r*255,0,255))*65536+Math.round(Pe(Mn.g*255,0,255))*256+Math.round(Pe(Mn.b*255,0,255))}getHexString(t=ln){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Oe.workingColorSpace){Oe.workingToColorSpace(Mn.copy(this),e);let n=Mn.r,s=Mn.g,r=Mn.b,a=Math.max(n,s,r),l=Math.min(n,s,r),o,h,c=(l+a)/2;if(l===a)o=0,h=0;else{let g=a-l;switch(h=c<=.5?g/(a+l):g/(2-a-l),a){case n:o=(s-r)/g+(s<r?6:0);break;case s:o=(r-n)/g+2;break;case r:o=(n-s)/g+4;break}o/=6}return t.h=o,t.s=h,t.l=c,t}getRGB(t,e=Oe.workingColorSpace){return Oe.workingToColorSpace(Mn.copy(this),e),t.r=Mn.r,t.g=Mn.g,t.b=Mn.b,t}getStyle(t=ln){Oe.workingToColorSpace(Mn.copy(this),t);let e=Mn.r,n=Mn.g,s=Mn.b;return t!==ln?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ri),this.setHSL(ri.h+t,ri.s+e,ri.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ri),t.getHSL(Ts),ri.s===0&&(ri.h=Ts.h),Ts.s===0&&(Ts.h=ri.h);let n=ta(ri.h,Ts.h,e),s=ta(ri.s,Ts.s,e),r=ta(ri.l,Ts.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Mn=new fe;fe.NAMES=Pf;var la=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new fe(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},hs=class extends nn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bi,this.environmentIntensity=1,this.environmentRotation=new bi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ai=new j,Oi=new j,Mc=new j,Bi=new j,ir=new j,sr=new j,xu=new j,Sc=new j,bc=new j,wc=new j,Tc=new We,Ec=new We,Ac=new We,ca=class i{constructor(t=new j,e=new j,n=new j){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ai.subVectors(t,e),s.cross(ai);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ai.subVectors(s,e),Oi.subVectors(n,e),Mc.subVectors(t,e);let a=ai.dot(ai),l=ai.dot(Oi),o=ai.dot(Mc),h=Oi.dot(Oi),c=Oi.dot(Mc),g=a*h-l*l;if(g===0)return r.set(0,0,0),null;let d=1/g,u=(h*o-l*c)*d,_=(a*c-l*o)*d;return r.set(1-u-_,_,u)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Bi)===null?!1:Bi.x>=0&&Bi.y>=0&&Bi.x+Bi.y<=1}static getInterpolation(t,e,n,s,r,a,l,o){return this.getBarycoord(t,e,n,s,Bi)===null?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(r,Bi.x),o.addScaledVector(a,Bi.y),o.addScaledVector(l,Bi.z),o)}static getInterpolatedAttribute(t,e,n,s,r,a){return Tc.setScalar(0),Ec.setScalar(0),Ac.setScalar(0),Tc.fromBufferAttribute(t,e),Ec.fromBufferAttribute(t,n),Ac.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Tc,r.x),a.addScaledVector(Ec,r.y),a.addScaledVector(Ac,r.z),a}static isFrontFacing(t,e,n,s){return ai.subVectors(n,e),Oi.subVectors(t,e),ai.cross(Oi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ai.subVectors(this.c,this.b),Oi.subVectors(this.a,this.b),ai.cross(Oi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,l;ir.subVectors(s,n),sr.subVectors(r,n),Sc.subVectors(t,n);let o=ir.dot(Sc),h=sr.dot(Sc);if(o<=0&&h<=0)return e.copy(n);bc.subVectors(t,s);let c=ir.dot(bc),g=sr.dot(bc);if(c>=0&&g<=c)return e.copy(s);let d=o*g-c*h;if(d<=0&&o>=0&&c<=0&&o-c>0)return a=o/(o-c),e.copy(n).addScaledVector(ir,a);wc.subVectors(t,r);let u=ir.dot(wc),_=sr.dot(wc);if(_>=0&&u<=_)return e.copy(r);let v=u*h-o*_;if(v<=0&&h>=0&&_<=0)return l=h/(h-_),e.copy(n).addScaledVector(sr,l);let m=c*_-u*g;if(m<=0&&g-c>=0&&u-_>=0)return xu.subVectors(r,s),l=(g-c)/(g-c+(u-_)),e.copy(s).addScaledVector(xu,l);let p=1/(m+v+d);return a=v*p,l=d*p,e.copy(n).addScaledVector(ir,a).addScaledVector(sr,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},wi=class{constructor(t=new j(1/0,1/0,1/0),e=new j(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(oi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(oi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=oi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,l=r.count;a<l;a++)t.isMesh===!0?t.getVertexPosition(a,oi):oi.fromBufferAttribute(r,a),oi.applyMatrix4(t.matrixWorld),this.expandByPoint(oi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Qa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Qa.copy(n.boundingBox)),Qa.applyMatrix4(t.matrixWorld),this.union(Qa)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,oi),oi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Yr),to.subVectors(this.max,Yr),rr.subVectors(t.a,Yr),ar.subVectors(t.b,Yr),or.subVectors(t.c,Yr),!Rc(Wp,rr,ar,or,to)))return!1;os.subVectors(ar,rr),ls.subVectors(or,ar),Es.subVectors(rr,or);let e=[0,-os.z,os.y,0,-ls.z,ls.y,0,-Es.z,Es.y,os.z,0,-os.x,ls.z,0,-ls.x,Es.z,0,-Es.x,-os.y,os.x,0,-ls.y,ls.x,0,-Es.y,Es.x,0];return Rc(e,rr,ar,or,to)?(eo.crossVectors(os,ls),e=[eo.x,eo.y,eo.z],Rc(e,rr,ar,or,to)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,oi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(oi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(zi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},zi=[new j,new j,new j,new j,new j,new j,new j,new j],oi=new j,Qa=new wi,rr=new j,ar=new j,or=new j,os=new j,ls=new j,Es=new j,Yr=new j,to=new j,eo=new j,As=new j,Wp=[1,0,0,0,1,0,0,0,1];function Rc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){As.fromArray(i,r);let l=s.x*Math.abs(As.x)+s.y*Math.abs(As.y)+s.z*Math.abs(As.z),o=t.dot(As),h=e.dot(As),c=n.dot(As);if(Math.max(-Math.max(o,h,c),Math.min(o,h,c))>l)return!1}return!0}var an=new j,no=new Qt,Xp=0,qn=class extends li{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Xp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=wf,this.updateRanges=[],this.gpuType=In,this.version=0,this._normalizationScale=t!==void 0?Sh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)no.fromBufferAttribute(this,e),no.applyMatrix3(t),this.setXY(e,no.x,no.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)an.fromBufferAttribute(this,e),an.applyMatrix3(t),this.setXYZ(e,an.x,an.y,an.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)an.fromBufferAttribute(this,e),an.applyMatrix4(t),this.setXYZ(e,an.x,an.y,an.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)an.fromBufferAttribute(this,e),an.applyNormalMatrix(t),this.setXYZ(e,an.x,an.y,an.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)an.fromBufferAttribute(this,e),an.transformDirection(t),this.setXYZ(e,an.x,an.y,an.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Cf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):If(t,this.array)}};var Mr=class extends qn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Sr=class extends qn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ae=class extends qn{constructor(t,e,n){super(new Float32Array(t),e,n)}},qp=new wi,$r=new j,Cc=new j,Hi=class{constructor(t=new j,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):qp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;$r.subVectors(t,this.center);let e=$r.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector($r,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Cc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint($r.copy(t.center).add(Cc)),this.expandByPoint($r.copy(t.center).sub(Cc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Yp=0,ti=new Ve,Ic=new nn,lr=new j,Wn=new wi,Zr=new wi,_i=new j,io=new j,so=new j,Je=class i extends li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Yp++}),this.uuid=ks(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(gp(t)?Sr:Mr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ie().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ti.makeRotationFromQuaternion(t),this.applyMatrix4(ti),this}rotateX(t){return ti.makeRotationX(t),this.applyMatrix4(ti),this}rotateY(t){return ti.makeRotationY(t),this.applyMatrix4(ti),this}rotateZ(t){return ti.makeRotationZ(t),this.applyMatrix4(ti),this}translate(t,e,n){return ti.makeTranslation(t,e,n),this.applyMatrix4(ti),this}scale(t,e,n){return ti.makeScale(t,e,n),this.applyMatrix4(ti),this}lookAt(t){return Ic.lookAt(t),Ic.updateMatrix(),this.applyMatrix4(Ic.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(lr).negate(),this.translate(lr.x,lr.y,lr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ae(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Te("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){we("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new j(-1/0,-1/0,-1/0),new j(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Wn.setFromBufferAttribute(r),this.morphTargetsRelative?(io.addVectors(this.boundingBox.min,Wn.min),so.addVectors(this.boundingBox.max,Wn.max),this.boundingBox.expandByPoint(io),this.boundingBox.expandByPoint(so)):(this.boundingBox.expandByPoint(Wn.min),this.boundingBox.expandByPoint(Wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&we('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Hi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){we("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new j,1/0);return}if(t){let n=this.boundingSphere.center;if(Wn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let l=e[r];Zr.setFromBufferAttribute(l),this.morphTargetsRelative?(io.addVectors(Wn.min,Zr.min),so.addVectors(Wn.max,Zr.max),Wn.expandByPoint(io),Wn.expandByPoint(so)):(Wn.expandByPoint(Zr.min),Wn.expandByPoint(Zr.max))}Wn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)_i.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(_i));if(e)for(let r=0,a=e.length;r<a;r++){let l=e[r],o=this.morphTargetsRelative;for(let h=0,c=l.count;h<c;h++)_i.fromBufferAttribute(l,h),o&&(lr.fromBufferAttribute(t,h),_i.add(lr)),s=Math.max(s,n.distanceToSquared(_i))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&we('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){we("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new qn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let l=[],o=[],h=new Uint8Array(n.count);for(let C=0;C<n.count;C++)l[C]=new j,o[C]=new j;let c=new j,g=new j,d=new j,u=new Qt,_=new Qt,v=new Qt,m=new j,p=new j;function y(C,R,k){h[C]=h[R]=h[k]=1,c.fromBufferAttribute(n,C),g.fromBufferAttribute(n,R),d.fromBufferAttribute(n,k),u.fromBufferAttribute(r,C),_.fromBufferAttribute(r,R),v.fromBufferAttribute(r,k),g.sub(c),d.sub(c),_.sub(u),v.sub(u);let H=1/(_.x*v.y-v.x*_.y);isFinite(H)&&(m.copy(g).multiplyScalar(v.y).addScaledVector(d,-_.y).multiplyScalar(H),p.copy(d).multiplyScalar(_.x).addScaledVector(g,-v.x).multiplyScalar(H),l[C].add(m),l[R].add(m),l[k].add(m),o[C].add(p),o[R].add(p),o[k].add(p))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let C=0,R=M.length;C<R;++C){let k=M[C],H=k.start,P=k.count;for(let X=H,$=Math.min(t.count,H+P);X<$;X+=3)y(t.getX(X+0),t.getX(X+1),t.getX(X+2))}let S=new j,E=new j,b=new j,f=new j;function x(C){b.fromBufferAttribute(s,C),f.copy(b);let R=l[C];S.copy(R),S.sub(b.multiplyScalar(b.dot(R))).normalize(),S.lengthSq()===0&&(Math.abs(f.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(f,S).normalize()),E.crossVectors(f,R);let H=E.dot(o[C])<0?-1:1;a.setXYZW(C,S.x,S.y,S.z,H)}for(let C=0,R=n.count;C<R;++C)h[C]&&x(C);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new qn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);let s=new j,r=new j,a=new j,l=new j,o=new j,h=new j,c=new j,g=new j;if(t)for(let d=0,u=t.count;d<u;d+=3){let _=t.getX(d+0),v=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,m),c.subVectors(a,r),g.subVectors(s,r),c.cross(g),l.fromBufferAttribute(n,_),o.fromBufferAttribute(n,v),h.fromBufferAttribute(n,m),l.add(c),o.add(c),h.add(c),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(v,o.x,o.y,o.z),n.setXYZ(m,h.x,h.y,h.z)}else for(let d=0,u=e.count;d<u;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),c.subVectors(a,r),g.subVectors(s,r),c.cross(g),n.setXYZ(d+0,c.x,c.y,c.z),n.setXYZ(d+1,c.x,c.y,c.z),n.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)_i.fromBufferAttribute(t,e),_i.normalize(),t.setXYZ(e,_i.x,_i.y,_i.z)}toNonIndexed(){function t(l,o){let h=l.array,c=l.itemSize,g=l.normalized,d=new h.constructor(o.length*c),u=0,_=0;for(let v=0,m=o.length;v<m;v++){l.isInterleavedBufferAttribute?u=o[v]*l.data.stride+l.offset:u=o[v]*c;for(let p=0;p<c;p++)d[_++]=h[u++]}return new qn(d,c,g)}if(this.index===null)return Te("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let l in s){let o=s[l],h=t(o,n);e.setAttribute(l,h)}let r=this.morphAttributes;for(let l in r){let o=[],h=r[l];for(let c=0,g=h.length;c<g;c++){let d=h[c],u=t(d,n);o.push(u)}e.morphAttributes[l]=o}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,o=a.length;l<o;l++){let h=a[l];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let h in o)o[h]!==void 0&&(t[h]=o[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let o in n){let h=n[o];t.data.attributes[o]=h.toJSON(t.data)}let s={},r=!1;for(let o in this.morphAttributes){let h=this.morphAttributes[o],c=[];for(let g=0,d=h.length;g<d;g++){let u=h[g];c.push(u.toJSON(t.data))}c.length>0&&(s[o]=c,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let h in s){let c=s[h];this.setAttribute(h,c.clone(e))}let r=t.morphAttributes;for(let h in r){let c=[],g=r[h];for(let d=0,u=g.length;d<u;d++)c.push(g[d].clone(e));this.morphAttributes[h]=c}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let h=0,c=a.length;h<c;h++){let g=a[h];this.addGroup(g.start,g.count,g.materialIndex)}let l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());let o=t.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Pc=new j,$p=new j,Zp=new Ie,Xn=class{constructor(t=new j(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Pc.subVectors(n,e).cross($p.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Pc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Zp.getNormalMatrix(t),s=this.coplanarPoint(Pc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Jp=0,Ti=class extends li{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Jp++}),this.uuid=ks(),this.name="",this.type="Material",this.blending=Pr,this.side=ys,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=th,this.blendDst=eh,this.blendEquation=Os,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new fe(0,0,0),this.blendAlpha=0,this.depthFunc=pr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Co,this.stencilZFail=Co,this.stencilZPass=Co,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Te(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Te(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let l in r){let o=r[l];delete o.metadata,a.push(o)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new fe().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Xn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Qt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Qt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ki=new j,Lc=new j,ro=new j,ao=new j,us=class{constructor(t=new j,e=new j(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ki)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ki.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ki.copy(this.origin).addScaledVector(this.direction,e),ki.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Lc.copy(t).add(e).multiplyScalar(.5),ro.copy(e).sub(t).normalize(),ao.copy(this.origin).sub(Lc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(ro),l=ao.dot(this.direction),o=-ao.dot(ro),h=ao.lengthSq(),c=Math.abs(1-a*a),g,d,u,_;if(c>0)if(g=a*o-l,d=a*l-o,_=r*c,g>=0)if(d>=-_)if(d<=_){let v=1/c;g*=v,d*=v,u=g*(g+a*d+2*l)+d*(a*g+d+2*o)+h}else d=r,g=Math.max(0,-(a*d+l)),u=-g*g+d*(d+2*o)+h;else d=-r,g=Math.max(0,-(a*d+l)),u=-g*g+d*(d+2*o)+h;else d<=-_?(g=Math.max(0,-(-a*r+l)),d=g>0?-r:Math.min(Math.max(-r,-o),r),u=-g*g+d*(d+2*o)+h):d<=_?(g=0,d=Math.min(Math.max(-r,-o),r),u=d*(d+2*o)+h):(g=Math.max(0,-(a*r+l)),d=g>0?r:Math.min(Math.max(-r,-o),r),u=-g*g+d*(d+2*o)+h);else d=a>0?-r:r,g=Math.max(0,-(a*d+l)),u=-g*g+d*(d+2*o)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,g),s&&s.copy(Lc).addScaledVector(ro,d),u}intersectSphere(t,e){if(t.radius<0)return null;ki.subVectors(t.center,this.origin);let n=ki.dot(this.direction),s=ki.dot(ki)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),l=n-a,o=n+a;return o<0?null:l<0?this.at(o,e):this.at(l,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,l,o,h=1/this.direction.x,c=1/this.direction.y,g=1/this.direction.z,d=this.origin;return h>=0?(n=(t.min.x-d.x)*h,s=(t.max.x-d.x)*h):(n=(t.max.x-d.x)*h,s=(t.min.x-d.x)*h),c>=0?(r=(t.min.y-d.y)*c,a=(t.max.y-d.y)*c):(r=(t.max.y-d.y)*c,a=(t.min.y-d.y)*c),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),g>=0?(l=(t.min.z-d.z)*g,o=(t.max.z-d.z)*g):(l=(t.max.z-d.z)*g,o=(t.min.z-d.z)*g),n>o||l>s)||((l>n||n!==n)&&(n=l),(o<s||s!==s)&&(s=o),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ki)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,l=this.direction,o=l.x,h=l.y,c=l.z,g=t.x-a.x,d=t.y-a.y,u=t.z-a.z,_=e.x-a.x,v=e.y-a.y,m=e.z-a.z,p=n.x-a.x,y=n.y-a.y,M=n.z-a.z,S=Math.abs(o),E=Math.abs(h),b=Math.abs(c),f,x,C,R,k,H,P,X,$,U,O,q;if(S>=E&&S>=b?(C=o,H=g,$=_,q=p,o>=0?(f=h,x=c,R=d,k=u,P=v,X=m,U=y,O=M):(f=c,x=h,R=u,k=d,P=m,X=v,U=M,O=y)):E>=b?(C=h,H=d,$=v,q=y,h>=0?(f=c,x=o,R=u,k=g,P=m,X=_,U=M,O=p):(f=o,x=c,R=g,k=u,P=_,X=m,U=p,O=M)):(C=c,H=u,$=m,q=M,c>=0?(f=o,x=h,R=g,k=d,P=_,X=v,U=p,O=y):(f=h,x=o,R=d,k=g,P=v,X=_,U=y,O=p)),C===0)return null;let B=f/C,V=x/C,K=1/C,Q=R-B*H,bt=k-V*H,J=P-B*$,ht=X-V*$,lt=U-B*q,Z=O-V*q,tt=lt*ht-Z*J,gt=Q*Z-bt*lt,wt=J*bt-ht*Q;if(s){if(tt<0||gt<0||wt<0)return null}else if((tt<0||gt<0||wt<0)&&(tt>0||gt>0||wt>0))return null;let W=tt+gt+wt;if(W===0)return null;let D=K*(tt*H+gt*$+wt*q);return(W>0?D<0:D>0)?null:this.at(D/W,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Sn=class extends Ti{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bi,this.combine=cl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},yu=new Ve,Rs=new us,oo=new Hi,vu=new j,lo=new j,co=new j,ho=new j,Mu=new j,Su=new j,bu=new j,uo=new Qt,fo=new Qt,po=new Qt,Dc=new We,mo=new We,wu=new j,go=new j,ye=class extends nn{constructor(t=new Je,e=new Sn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],l=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(a&&o){mo.setScalar(0);for(let h=0,c=a.length;h<c;h++){let g=o[h];g!==0&&(Dc.fromBufferAttribute(a[h],e),l?mo.addScaledVector(Dc,g):mo.addScaledVector(Dc.sub(n),g))}n.add(mo)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),oo.copy(n.boundingSphere),oo.applyMatrix4(r),Rs.copy(t.ray).recast(t.near),!(oo.containsPoint(Rs.origin)===!1&&(Rs.intersectSphere(oo,vu)===null||Rs.origin.distanceToSquared(vu)>(t.far-t.near)**2))&&(yu.copy(r).invert(),Rs.copy(t.ray).applyMatrix4(yu),!(n.boundingBox!==null&&Rs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Rs)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,l=r.index,o=r.attributes.position,h=r.attributes.uv,c=r.attributes.uv1,g=r.attributes.normal,d=r.groups,u=r.drawRange;if(l!==null)if(Array.isArray(a))for(let _=0,v=d.length;_<v;_++){let m=d[_],p=a[m.materialIndex],y=Math.max(m.start,u.start),M=Math.min(l.count,Math.min(m.start+m.count,u.start+u.count));for(let S=y,E=M;S<E;S+=3){let b=l.getX(S),f=l.getX(S+1),x=l.getX(S+2);s=_o(this,p,t,n,h,c,g,b,f,x),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let _=Math.max(0,u.start),v=Math.min(l.count,u.start+u.count);for(let m=_,p=v;m<p;m+=3){let y=l.getX(m),M=l.getX(m+1),S=l.getX(m+2);s=_o(this,a,t,n,h,c,g,y,M,S),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(o!==void 0)if(Array.isArray(a))for(let _=0,v=d.length;_<v;_++){let m=d[_],p=a[m.materialIndex],y=Math.max(m.start,u.start),M=Math.min(o.count,Math.min(m.start+m.count,u.start+u.count));for(let S=y,E=M;S<E;S+=3){let b=S,f=S+1,x=S+2;s=_o(this,p,t,n,h,c,g,b,f,x),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let _=Math.max(0,u.start),v=Math.min(o.count,u.start+u.count);for(let m=_,p=v;m<p;m+=3){let y=m,M=m+1,S=m+2;s=_o(this,a,t,n,h,c,g,y,M,S),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Kp(i,t,e,n,s,r,a,l){let o;if(t.side===hn?o=n.intersectTriangle(a,r,s,!0,l):o=n.intersectTriangle(s,r,a,t.side===ys,l),o===null)return null;go.copy(l),go.applyMatrix4(i.matrixWorld);let h=e.ray.origin.distanceTo(go);return h<e.near||h>e.far?null:{distance:h,point:go.clone(),object:i}}function _o(i,t,e,n,s,r,a,l,o,h){i.getVertexAttribute("position",l,lo),i.getVertexAttribute("position",o,co),i.getVertexAttribute("position",h,ho);let c=Kp(i,t,e,n,lo,co,ho,wu);if(c){let g=new j;ca.getBarycoord(wu,lo,co,ho,g),s&&(i.getVertexAttribute("uv",l,uo),i.getVertexAttribute("uv",o,fo),i.getVertexAttribute("uv",h,po),c.uv=new Qt().addScaledVector(uo,g.x).addScaledVector(fo,g.y).addScaledVector(po,g.z)),r&&(i.getVertexAttribute("uv1",l,uo),i.getVertexAttribute("uv1",o,fo),i.getVertexAttribute("uv1",h,po),c.uv1=new Qt().addScaledVector(uo,g.x).addScaledVector(fo,g.y).addScaledVector(po,g.z)),a&&(i.getVertexAttribute("normal",l,Mu),i.getVertexAttribute("normal",o,Su),i.getVertexAttribute("normal",h,bu),c.normal=new j().addScaledVector(Mu,g.x).addScaledVector(Su,g.y).addScaledVector(bu,g.z),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));let d={a:l,b:o,c:h,normal:new j,materialIndex:0};ca.getNormal(lo,co,ho,d.normal),c.face=d,c.barycoord=g}return c}var ha=class extends Cn{constructor(t=null,e=1,n=1,s,r,a,l,o,h=en,c=en,g,d){super(null,a,l,o,h,c,s,r,g,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var br=class extends qn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},cr=new Ve,Tu=new Ve,xo=[],Eu=new wi,jp=new Ve,Jr=new ye,Kr=new Hi,_n=class extends ye{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new br(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,jp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new wi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,cr),Eu.copy(t.boundingBox).applyMatrix4(cr),this.boundingBox.union(Eu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Hi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,cr),Kr.copy(t.boundingSphere).applyMatrix4(cr),this.boundingSphere.union(Kr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let l=0;l<n.length;l++)n[l]=s[a+l]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Jr.geometry=this.geometry,Jr.material=this.material,Jr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Kr.copy(this.boundingSphere),Kr.applyMatrix4(n),t.ray.intersectsSphere(Kr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,cr),Tu.multiplyMatrices(n,cr),Jr.matrixWorld=Tu,Jr.raycast(t,xo);for(let a=0,l=xo.length;a<l;a++){let o=xo[a];o.instanceId=r,o.object=this,e.push(o)}xo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new br(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ha(new Float32Array(s*this.count),s,this.count,pl,In));let r=this.morphTexture.source.data.data,a=0;for(let h=0;h<n.length;h++)a+=n[h];let l=this.geometry.morphTargetsRelative?1:1-a,o=s*t;return r[o]=l,r.set(n,o+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Cs=new Hi,Qp=new Qt(.5,.5),yo=new j,fs=class{constructor(t=new Xn,e=new Xn,n=new Xn,s=new Xn,r=new Xn,a=new Xn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ei,n=!1){let s=this.planes,r=t.elements,a=r[0],l=r[1],o=r[2],h=r[3],c=r[4],g=r[5],d=r[6],u=r[7],_=r[8],v=r[9],m=r[10],p=r[11],y=r[12],M=r[13],S=r[14],E=r[15];if(s[0].setComponents(h-a,u-c,p-_,E-y).normalize(),s[1].setComponents(h+a,u+c,p+_,E+y).normalize(),s[2].setComponents(h+l,u+g,p+v,E+M).normalize(),s[3].setComponents(h-l,u-g,p-v,E-M).normalize(),n)s[4].setComponents(o,d,m,S).normalize(),s[5].setComponents(h-o,u-d,p-m,E-S).normalize();else if(s[4].setComponents(h-o,u-d,p-m,E-S).normalize(),e===ei)s[5].setComponents(h+o,u+d,p+m,E+S).normalize();else if(e===mr)s[5].setComponents(o,d,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Cs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Cs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Cs)}intersectsSprite(t){Cs.center.set(0,0,0);let e=Qp.distanceTo(t.center);return Cs.radius=.7071067811865476+e,Cs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Cs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(yo.x=s.normal.x>0?t.max.x:t.min.x,yo.y=s.normal.y>0?t.max.y:t.min.y,yo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(yo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Au=new Ve,Vo=class i{constructor(){this.coordinateSystem=ei,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Au.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new fs),n[s].setFromProjectionMatrix(Au,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new fs),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Ei=class extends Ti{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new fe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ru=new Ve,Vc=new us,vo=new Hi,Mo=new j,Wi=class extends nn{constructor(t=new Je,e=new Ei){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),vo.copy(n.boundingSphere),vo.applyMatrix4(s),vo.radius+=r,t.ray.intersectsSphere(vo)===!1)return;Ru.copy(s).invert(),Vc.copy(t.ray).applyMatrix4(Ru);let l=r/s.getMaxScaleOnAxis(),o=l*l,h=n.index,g=n.attributes.position;if(h!==null){let d=Math.max(0,a.start),u=Math.min(h.count,a.start+a.count);for(let _=d,v=u;_<v;_++){let m=h.getX(_);Mo.fromBufferAttribute(g,m),Cu(Mo,m,o,s,t,e,this)}}else{let d=Math.max(0,a.start),u=Math.min(g.count,a.start+a.count);for(let _=d,v=u;_<v;_++)Mo.fromBufferAttribute(g,_),Cu(Mo,_,o,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function Cu(i,t,e,n,s,r,a){let l=Vc.distanceSqToPoint(i);if(l<e){let o=new j;Vc.closestPointToPoint(i,o),o.applyMatrix4(n);let h=s.ray.origin.distanceTo(o);if(h<s.near||h>s.far)return;r.push({distance:h,distanceToRay:Math.sqrt(l),point:o,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var ua=class extends Cn{constructor(t=[],e=Yi,n,s,r,a,l,o,h,c){super(t,e,n,s,r,a,l,o,h,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ai=class extends Cn{constructor(t,e,n,s,r,a,l,o,h){super(t,e,n,s,r,a,l,o,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Xi=class extends Cn{constructor(t,e,n=hi,s,r,a,l=en,o=en,h,c=Si,g=1){if(c!==Si&&c!==Ii)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:g};super(d,s,r,a,l,o,c,n,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new xr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},fa=class extends Xi{constructor(t,e=hi,n=Yi,s,r,a=en,l=en,o,h=Si){let c={width:t,height:t,depth:1},g=[c,c,c,c,c,c];super(t,t,e,n,s,r,a,l,o,h),this.image=g,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},da=class extends Cn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},xn=class i extends Je{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let l=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let o=[],h=[],c=[],g=[],d=0,u=0;_("z","y","x",-1,-1,n,e,t,a,r,0),_("z","y","x",1,-1,n,e,-t,a,r,1),_("x","z","y",1,1,t,n,e,s,a,2),_("x","z","y",1,-1,t,n,-e,s,a,3),_("x","y","z",1,-1,t,e,n,s,r,4),_("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(o),this.setAttribute("position",new Ae(h,3)),this.setAttribute("normal",new Ae(c,3)),this.setAttribute("uv",new Ae(g,2));function _(v,m,p,y,M,S,E,b,f,x,C){let R=S/f,k=E/x,H=S/2,P=E/2,X=b/2,$=f+1,U=x+1,O=0,q=0,B=new j;for(let V=0;V<U;V++){let K=V*k-P;for(let Q=0;Q<$;Q++){let bt=Q*R-H;B[v]=bt*y,B[m]=K*M,B[p]=X,h.push(B.x,B.y,B.z),B[v]=0,B[m]=0,B[p]=b>0?1:-1,c.push(B.x,B.y,B.z),g.push(Q/f),g.push(1-V/x),O+=1}}for(let V=0;V<x;V++)for(let K=0;K<f;K++){let Q=d+K+$*V,bt=d+K+$*(V+1),J=d+(K+1)+$*(V+1),ht=d+(K+1)+$*V;o.push(Q,bt,ht),o.push(bt,J,ht),q+=6}l.addGroup(u,q,C),u+=q,d+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var cn=class i extends Je{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,l=0,o=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:l,thetaLength:o};let h=this;s=Math.floor(s),r=Math.floor(r);let c=[],g=[],d=[],u=[],_=0,v=[],m=n/2,p=0;y(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(c),this.setAttribute("position",new Ae(g,3)),this.setAttribute("normal",new Ae(d,3)),this.setAttribute("uv",new Ae(u,2));function y(){let S=new j,E=new j,b=0,f=(e-t)/n;for(let x=0;x<=r;x++){let C=[],R=x/r,k=R*(e-t)+t;for(let H=0;H<=s;H++){let P=H/s,X=P*o+l,$=Math.sin(X),U=Math.cos(X);E.x=k*$,E.y=-R*n+m,E.z=k*U,g.push(E.x,E.y,E.z),S.set($,f,U).normalize(),d.push(S.x,S.y,S.z),u.push(P,1-R),C.push(_++)}v.push(C)}for(let x=0;x<s;x++)for(let C=0;C<r;C++){let R=v[C][x],k=v[C+1][x],H=v[C+1][x+1],P=v[C][x+1];(t>0||C!==0)&&(c.push(R,k,P),b+=3),(e>0||C!==r-1)&&(c.push(k,H,P),b+=3)}h.addGroup(p,b,0),p+=b}function M(S){let E=_,b=new Qt,f=new j,x=0,C=S===!0?t:e,R=S===!0?1:-1;for(let H=1;H<=s;H++)g.push(0,m*R,0),d.push(0,R,0),u.push(.5,.5),_++;let k=_;for(let H=0;H<=s;H++){let X=H/s*o+l,$=Math.cos(X),U=Math.sin(X);f.x=C*U,f.y=m*R,f.z=C*$,g.push(f.x,f.y,f.z),d.push(0,R,0),b.x=$*.5+.5,b.y=U*.5*R+.5,u.push(b.x,b.y),_++}for(let H=0;H<s;H++){let P=E+H,X=k+H;S===!0?c.push(X,X+1,P):c.push(X+1,X,P),x+=3}h.addGroup(p,x,S===!0?1:2),p+=x}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Nn=class i extends cn{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,l=Math.PI*2){super(0,t,e,n,s,r,a,l),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:l}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ho=class i extends Je{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];l(s),h(n),c(),this.setAttribute("position",new Ae(r,3)),this.setAttribute("normal",new Ae(r.slice(),3)),this.setAttribute("uv",new Ae(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function l(y){let M=new j,S=new j,E=new j;for(let b=0;b<e.length;b+=3)u(e[b+0],M),u(e[b+1],S),u(e[b+2],E),o(M,S,E,y)}function o(y,M,S,E){let b=E+1,f=[];for(let x=0;x<=b;x++){f[x]=[];let C=y.clone().lerp(S,x/b),R=M.clone().lerp(S,x/b),k=b-x;for(let H=0;H<=k;H++)H===0&&x===b?f[x][H]=C:f[x][H]=C.clone().lerp(R,H/k)}for(let x=0;x<b;x++)for(let C=0;C<2*(b-x)-1;C++){let R=Math.floor(C/2);C%2===0?(d(f[x][R+1]),d(f[x+1][R]),d(f[x][R])):(d(f[x][R+1]),d(f[x+1][R+1]),d(f[x+1][R]))}}function h(y){let M=new j;for(let S=0;S<r.length;S+=3)M.x=r[S+0],M.y=r[S+1],M.z=r[S+2],M.normalize().multiplyScalar(y),r[S+0]=M.x,r[S+1]=M.y,r[S+2]=M.z}function c(){let y=new j;for(let M=0;M<r.length;M+=3){y.x=r[M+0],y.y=r[M+1],y.z=r[M+2];let S=m(y)/2/Math.PI+.5,E=p(y)/Math.PI+.5;a.push(S,1-E)}_(),g()}function g(){for(let y=0;y<a.length;y+=6){let M=a[y+0],S=a[y+2],E=a[y+4],b=Math.max(M,S,E),f=Math.min(M,S,E);b>.9&&f<.1&&(M<.2&&(a[y+0]+=1),S<.2&&(a[y+2]+=1),E<.2&&(a[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function u(y,M){let S=y*3;M.x=t[S+0],M.y=t[S+1],M.z=t[S+2]}function _(){let y=new j,M=new j,S=new j,E=new j,b=new Qt,f=new Qt,x=new Qt;for(let C=0,R=0;C<r.length;C+=9,R+=6){y.set(r[C+0],r[C+1],r[C+2]),M.set(r[C+3],r[C+4],r[C+5]),S.set(r[C+6],r[C+7],r[C+8]),b.set(a[R+0],a[R+1]),f.set(a[R+2],a[R+3]),x.set(a[R+4],a[R+5]),E.copy(y).add(M).add(S).divideScalar(3);let k=m(E);v(b,R+0,y,k),v(f,R+2,M,k),v(x,R+4,S,k)}}function v(y,M,S,E){E<0&&y.x===1&&(a[M]=y.x-1),S.x===0&&S.z===0&&(a[M]=E/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Zn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Te("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let l=0,o=r-1,h;for(;l<=o;)if(s=Math.floor(l+(o-l)/2),h=n[s]-a,h<0)l=s+1;else if(h>0)o=s-1;else{o=s;break}if(s=o,n[s]===a)return s/(r-1);let c=n[s],d=n[s+1]-c,u=(a-c)/d;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),l=this.getPoint(r),o=e||(a.isVector2?new Qt:new j);return o.copy(l).sub(a).normalize(),o}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new j,s=[],r=[],a=[],l=new j,o=new Ve;for(let u=0;u<=t;u++){let _=u/t;s[u]=this.getTangentAt(_,new j)}r[0]=new j,a[0]=new j;let h=Number.MAX_VALUE,c=Math.abs(s[0].x),g=Math.abs(s[0].y),d=Math.abs(s[0].z);c<=h&&(h=c,n.set(1,0,0)),g<=h&&(h=g,n.set(0,1,0)),d<=h&&n.set(0,0,1),l.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],l),a[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),a[u]=a[u-1].clone(),l.crossVectors(s[u-1],s[u]),l.length()>Number.EPSILON){l.normalize();let _=Math.acos(Pe(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(o.makeRotationAxis(l,_))}a[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(Pe(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(l.crossVectors(r[0],r[t]))>0&&(u=-u);for(let _=1;_<=t;_++)r[_].applyMatrix4(o.makeRotationAxis(s[_],u*_)),a[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},wr=class extends Zn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,l=!1,o=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=l,this.aRotation=o}getPoint(t,e=new Qt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let l=this.aStartAngle+t*r,o=this.aX+this.xRadius*Math.cos(l),h=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){let c=Math.cos(this.aRotation),g=Math.sin(this.aRotation),d=o-this.aX,u=h-this.aY;o=d*c-u*g+this.aX,h=d*g+u*c+this.aY}return n.set(o,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Wo=class extends wr{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function bh(){let i=0,t=0,e=0,n=0;function s(r,a,l,o){i=r,t=l,e=-3*r+3*a-2*l-o,n=2*r-2*a+l+o}return{initCatmullRom:function(r,a,l,o,h){s(a,l,h*(l-r),h*(o-a))},initNonuniformCatmullRom:function(r,a,l,o,h,c,g){let d=(a-r)/h-(l-r)/(h+c)+(l-a)/c,u=(l-a)/c-(o-a)/(c+g)+(o-l)/g;d*=c,u*=c,s(a,l,d,u)},calc:function(r){let a=r*r,l=a*r;return i+t*r+e*a+n*l}}}var Iu=new j,Pu=new j,Nc=new bh,Uc=new bh,Fc=new bh,ds=class extends Zn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new j){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,l=Math.floor(a),o=a-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/r)+1)*r:o===0&&l===r-1&&(l=r-2,o=1);let h,c;this.closed||l>0?h=s[(l-1)%r]:(Pu.subVectors(s[0],s[1]).add(s[0]),h=Pu);let g=s[l%r],d=s[(l+1)%r];if(this.closed||l+2<r?c=s[(l+2)%r]:(Iu.subVectors(s[r-1],s[r-2]).add(s[r-1]),c=Iu),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,_=Math.pow(h.distanceToSquared(g),u),v=Math.pow(g.distanceToSquared(d),u),m=Math.pow(d.distanceToSquared(c),u);v<1e-4&&(v=1),_<1e-4&&(_=v),m<1e-4&&(m=v),Nc.initNonuniformCatmullRom(h.x,g.x,d.x,c.x,_,v,m),Uc.initNonuniformCatmullRom(h.y,g.y,d.y,c.y,_,v,m),Fc.initNonuniformCatmullRom(h.z,g.z,d.z,c.z,_,v,m)}else this.curveType==="catmullrom"&&(Nc.initCatmullRom(h.x,g.x,d.x,c.x,this.tension),Uc.initCatmullRom(h.y,g.y,d.y,c.y,this.tension),Fc.initCatmullRom(h.z,g.z,d.z,c.z,this.tension));return n.set(Nc.calc(o),Uc.calc(o),Fc.calc(o)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new j().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Lu(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,l=i*i,o=i*l;return(2*e-2*n+r+a)*o+(-3*e+3*n-2*r-a)*l+r*i+e}function tm(i,t){let e=1-i;return e*e*t}function em(i,t){return 2*(1-i)*i*t}function nm(i,t){return i*i*t}function ea(i,t,e,n){return tm(i,t)+em(i,e)+nm(i,n)}function im(i,t){let e=1-i;return e*e*e*t}function sm(i,t){let e=1-i;return 3*e*e*i*t}function rm(i,t){return 3*(1-i)*i*i*t}function am(i,t){return i*i*i*t}function na(i,t,e,n,s){return im(i,t)+sm(i,e)+rm(i,n)+am(i,s)}var pa=class extends Zn{constructor(t=new Qt,e=new Qt,n=new Qt,s=new Qt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Qt){let n=e,s=this.v0,r=this.v1,a=this.v2,l=this.v3;return n.set(na(t,s.x,r.x,a.x,l.x),na(t,s.y,r.y,a.y,l.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Xo=class extends Zn{constructor(t=new j,e=new j,n=new j,s=new j){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new j){let n=e,s=this.v0,r=this.v1,a=this.v2,l=this.v3;return n.set(na(t,s.x,r.x,a.x,l.x),na(t,s.y,r.y,a.y,l.y),na(t,s.z,r.z,a.z,l.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ma=class extends Zn{constructor(t=new Qt,e=new Qt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Qt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Qt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},qo=class extends Zn{constructor(t=new j,e=new j){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new j){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new j){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ga=class extends Zn{constructor(t=new Qt,e=new Qt,n=new Qt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Qt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(ea(t,s.x,r.x,a.x),ea(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},_a=class extends Zn{constructor(t=new j,e=new j,n=new j){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new j){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(ea(t,s.x,r.x,a.x),ea(t,s.y,r.y,a.y),ea(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},xa=class extends Zn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Qt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),l=r-a,o=s[a===0?a:a-1],h=s[a],c=s[a>s.length-2?s.length-1:a+1],g=s[a>s.length-3?s.length-1:a+2];return n.set(Lu(l,o.x,h.x,c.x,g.x),Lu(l,o.y,h.y,c.y,g.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Qt().fromArray(s))}return this}},Hc=Object.freeze({__proto__:null,ArcCurve:Wo,CatmullRomCurve3:ds,CubicBezierCurve:pa,CubicBezierCurve3:Xo,EllipseCurve:wr,LineCurve:ma,LineCurve3:qo,QuadraticBezierCurve:ga,QuadraticBezierCurve3:_a,SplineCurve:xa}),Yo=class extends Zn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Hc[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,l=this.curves[r],o=l.getLength(),h=o===0?0:1-a/o;return l.getPointAt(h,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],l=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,o=a.getPoints(l);for(let h=0;h<o.length;h++){let c=o[h];n&&n.equals(c)||(e.push(c),n=c)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Hc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Ps=class extends Yo{constructor(t){super(),this.type="Path",this.currentPoint=new Qt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new ma(this.currentPoint.clone(),new Qt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new ga(this.currentPoint.clone(),new Qt(t,e),new Qt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let l=new pa(this.currentPoint.clone(),new Qt(t,e),new Qt(n,s),new Qt(r,a));return this.curves.push(l),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new xa(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let l=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(t+l,e+o,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,l,o){let h=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(t+h,e+c,n,s,r,a,l,o),this}absellipse(t,e,n,s,r,a,l,o){let h=new wr(t,e,n,s,r,a,l,o);if(this.curves.length>0){let g=h.getPoint(0);g.equals(this.currentPoint)||this.lineTo(g.x,g.y)}this.curves.push(h);let c=h.getPoint(1);return this.currentPoint.copy(c),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Tr=class extends Ps{constructor(t){super(t),this.uuid=ks(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Ps().fromJSON(s))}return this}};function om(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Lf(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let l,o,h;if(n&&(r=fm(i,t,r,e)),i.length>80*e){l=i[0],o=i[1];let c=l,g=o;for(let d=e;d<s;d+=e){let u=i[d],_=i[d+1];u<l&&(l=u),_<o&&(o=_),u>c&&(c=u),_>g&&(g=_)}h=Math.max(c-l,g-o),h=h!==0?32767/h:0}return ya(r,a,e,l,o,h,0),a}function Lf(i,t,e,n,s){let r;if(s===bm(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=Du(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Du(a/n|0,i[a],i[a+1],r);return r&&Er(r,r.next)&&(Ma(r),r=r.next),r}function Ls(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Er(e,e.next)||tn(e.prev,e,e.next)===0)){if(Ma(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ya(i,t,e,n,s,r,a){if(!i)return;!a&&r&&_m(i,n,s,r);let l=i;for(;i.prev!==i.next;){let o=i.prev,h=i.next;if(r?cm(i,n,s,r):lm(i)){t.push(o.i,i.i,h.i),Ma(i),i=h.next,l=h.next;continue}if(i=h,i===l){a?a===1?(i=hm(Ls(i),t),ya(i,t,e,n,s,r,2)):a===2&&um(i,t,e,n,s,r):ya(Ls(i),t,e,n,s,r,1);break}}}function lm(i){let t=i.prev,e=i,n=i.next;if(tn(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,l=t.y,o=e.y,h=n.y,c=Math.min(s,r,a),g=Math.min(l,o,h),d=Math.max(s,r,a),u=Math.max(l,o,h),_=n.next;for(;_!==t;){if(_.x>=c&&_.x<=d&&_.y>=g&&_.y<=u&&jr(s,l,r,o,a,h,_.x,_.y)&&tn(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function cm(i,t,e,n){let s=i.prev,r=i,a=i.next;if(tn(s,r,a)>=0)return!1;let l=s.x,o=r.x,h=a.x,c=s.y,g=r.y,d=a.y,u=Math.min(l,o,h),_=Math.min(c,g,d),v=Math.max(l,o,h),m=Math.max(c,g,d),p=Wc(u,_,t,e,n),y=Wc(v,m,t,e,n),M=i.prevZ,S=i.nextZ;for(;M&&M.z>=p&&S&&S.z<=y;){if(M.x>=u&&M.x<=v&&M.y>=_&&M.y<=m&&M!==s&&M!==a&&jr(l,c,o,g,h,d,M.x,M.y)&&tn(M.prev,M,M.next)>=0||(M=M.prevZ,S.x>=u&&S.x<=v&&S.y>=_&&S.y<=m&&S!==s&&S!==a&&jr(l,c,o,g,h,d,S.x,S.y)&&tn(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;M&&M.z>=p;){if(M.x>=u&&M.x<=v&&M.y>=_&&M.y<=m&&M!==s&&M!==a&&jr(l,c,o,g,h,d,M.x,M.y)&&tn(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;S&&S.z<=y;){if(S.x>=u&&S.x<=v&&S.y>=_&&S.y<=m&&S!==s&&S!==a&&jr(l,c,o,g,h,d,S.x,S.y)&&tn(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function hm(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Er(n,s)&&Nf(n,e,e.next,s)&&va(n,s)&&va(s,n)&&(t.push(n.i,e.i,s.i),Ma(e),Ma(e.next),e=i=s),e=e.next}while(e!==i);return Ls(e)}function um(i,t,e,n,s,r){let a=i;do{let l=a.next.next;for(;l!==a.prev;){if(a.i!==l.i&&vm(a,l)){let o=Uf(a,l);a=Ls(a,a.next),o=Ls(o,o.next),ya(a,t,e,n,s,r,0),ya(o,t,e,n,s,r,0);return}l=l.next}a=a.next}while(a!==i)}function fm(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let l=t[r]*n,o=r<a-1?t[r+1]*n:i.length,h=Lf(i,l,o,n,!1);h===h.next&&(h.steiner=!0),s.push(ym(h))}s.sort(dm);for(let r=0;r<s.length;r++)e=pm(s[r],e);return e}function dm(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function pm(i,t){let e=mm(i,t);if(!e)return t;let n=Uf(e,i);return Ls(n,n.next),Ls(e,e.next)}function mm(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(Er(i,e))return e;do{if(Er(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let g=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(g<=n&&g>r&&(r=g,a=e.x<e.next.x?e:e.next,g===n))return a}e=e.next}while(e!==t);if(!a)return null;let l=a,o=a.x,h=a.y,c=1/0;e=a;do{if(n>=e.x&&e.x>=o&&n!==e.x&&Df(s<h?n:r,s,o,h,s<h?r:n,s,e.x,e.y)){let g=Math.abs(s-e.y)/(n-e.x);va(e,i)&&(g<c||g===c&&(e.x>a.x||e.x===a.x&&gm(a,e)))&&(a=e,c=g)}e=e.next}while(e!==l);return a}function gm(i,t){return tn(i.prev,i,t.prev)<0&&tn(t.next,i,i.next)<0}function _m(i,t,e,n){let s=i;do s.z===0&&(s.z=Wc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,xm(s)}function xm(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,l=0;for(let h=0;h<e&&(l++,a=a.nextZ,!!a);h++);let o=e;for(;l>0||o>0&&a;)l!==0&&(o===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,l--):(s=a,a=a.nextZ,o--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Wc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function ym(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Df(i,t,e,n,s,r,a,l){return(s-a)*(t-l)>=(i-a)*(r-l)&&(i-a)*(n-l)>=(e-a)*(t-l)&&(e-a)*(r-l)>=(s-a)*(n-l)}function jr(i,t,e,n,s,r,a,l){return!(i===a&&t===l)&&Df(i,t,e,n,s,r,a,l)}function vm(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Mm(i,t)&&(va(i,t)&&va(t,i)&&Sm(i,t)&&(tn(i.prev,i,t.prev)||tn(i,t.prev,t))||Er(i,t)&&tn(i.prev,i,i.next)>0&&tn(t.prev,t,t.next)>0)}function tn(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Er(i,t){return i.x===t.x&&i.y===t.y}function Nf(i,t,e,n){let s=bo(tn(i,t,e)),r=bo(tn(i,t,n)),a=bo(tn(e,n,i)),l=bo(tn(e,n,t));return!!(s!==r&&a!==l||s===0&&So(i,e,t)||r===0&&So(i,n,t)||a===0&&So(e,i,n)||l===0&&So(e,t,n))}function So(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function bo(i){return i>0?1:i<0?-1:0}function Mm(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Nf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function va(i,t){return tn(i.prev,i,i.next)<0?tn(i,t,i.next)>=0&&tn(i,i.prev,t)>=0:tn(i,t,i.prev)<0||tn(i,i.next,t)<0}function Sm(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Uf(i,t){let e=Xc(i.i,i.x,i.y),n=Xc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Du(i,t,e,n){let s=Xc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ma(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Xc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function bm(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var qc=class{static triangulate(t,e,n=2){return om(t,e,n)}},Mi=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Nu(t),Uu(n,t);let a=t.length;e.forEach(Nu);for(let o=0;o<e.length;o++)s.push(a),a+=e[o].length,Uu(n,e[o]);let l=qc.triangulate(n,s);for(let o=0;o<l.length;o+=3)r.push(l.slice(o,o+3));return r}};function Nu(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Uu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var qi=class i extends Ho{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Jn=class i extends Je{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,l=Math.floor(n),o=Math.floor(s),h=l+1,c=o+1,g=t/l,d=e/o,u=[],_=[],v=[],m=[];for(let p=0;p<c;p++){let y=p*d-a;for(let M=0;M<h;M++){let S=M*g-r;_.push(S,-y,0),v.push(0,0,1),m.push(M/l),m.push(1-p/o)}}for(let p=0;p<o;p++)for(let y=0;y<l;y++){let M=y+h*p,S=y+h*(p+1),E=y+1+h*(p+1),b=y+1+h*p;u.push(M,S,b),u.push(S,E,b)}this.setIndex(u),this.setAttribute("position",new Ae(_,3)),this.setAttribute("normal",new Ae(v,3)),this.setAttribute("uv",new Ae(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Sa=class i extends Je{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let l=[],o=[],h=[],c=[],g=t,d=(e-t)/s,u=new j,_=new Qt;for(let v=0;v<=s;v++){for(let m=0;m<=n;m++){let p=r+m/n*a;u.x=g*Math.cos(p),u.y=g*Math.sin(p),o.push(u.x,u.y,u.z),h.push(0,0,1),_.x=(u.x/e+1)/2,_.y=(u.y/e+1)/2,c.push(_.x,_.y)}g+=d}for(let v=0;v<s;v++){let m=v*(n+1);for(let p=0;p<n;p++){let y=p+m,M=y,S=y+n+1,E=y+n+2,b=y+1;l.push(M,S,b),l.push(S,E,b)}}this.setIndex(l),this.setAttribute("position",new Ae(o,3)),this.setAttribute("normal",new Ae(h,3)),this.setAttribute("uv",new Ae(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},ba=class i extends Je{constructor(t=new Tr([new Qt(0,.5),new Qt(-.5,-.5),new Qt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],a=[],l=0,o=0;if(Array.isArray(t)===!1)h(t);else for(let c=0;c<t.length;c++)h(t[c]),this.addGroup(l,o,c),l+=o,o=0;this.setIndex(n),this.setAttribute("position",new Ae(s,3)),this.setAttribute("normal",new Ae(r,3)),this.setAttribute("uv",new Ae(a,2));function h(c){let g=s.length/3,d=c.extractPoints(e),u=d.shape,_=d.holes;Mi.isClockWise(u)===!1&&(u=u.reverse());for(let m=0,p=_.length;m<p;m++){let y=_[m];Mi.isClockWise(y)===!0&&(_[m]=y.reverse())}let v=Mi.triangulateShape(u,_);for(let m=0,p=_.length;m<p;m++){let y=_[m];u=u.concat(y)}for(let m=0,p=u.length;m<p;m++){let y=u[m];s.push(y.x,y.y,0),r.push(0,0,1),a.push(y.x,y.y)}for(let m=0,p=v.length;m<p;m++){let y=v[m],M=y[0]+g,S=y[1]+g,E=y[2]+g;n.push(M,S,E),o+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return wm(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}return new i(n,t.curveSegments)}};function wm(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Ds=class i extends Je{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:l},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let o=Math.min(a+l,Math.PI),h=0,c=[],g=new j,d=new j,u=[],_=[],v=[],m=[];for(let p=0;p<=n;p++){let y=[],M=p/n,S=a+M*l,E=t*Math.cos(S),b=Math.sqrt(t*t-E*E),f=0;p===0&&a===0?f=.5/e:p===n&&o===Math.PI&&(f=-.5/e);for(let x=0;x<=e;x++){let C=x/e,R=s+C*r;g.x=-b*Math.cos(R),g.y=E,g.z=b*Math.sin(R),_.push(g.x,g.y,g.z),d.copy(g).normalize(),v.push(d.x,d.y,d.z),m.push(C+f,1-M),y.push(h++)}c.push(y)}for(let p=0;p<n;p++)for(let y=0;y<e;y++){let M=c[p][y+1],S=c[p][y],E=c[p+1][y],b=c[p+1][y+1];(p!==0||a>0)&&u.push(M,S,b),(p!==n-1||o<Math.PI)&&u.push(S,E,b)}this.setIndex(u),this.setAttribute("position",new Ae(_,3)),this.setAttribute("normal",new Ae(v,3)),this.setAttribute("uv",new Ae(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ns=class i extends Je{constructor(t=new _a(new j(-1,-1,0),new j(-1,1,0),new j(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let l=new j,o=new j,h=new Qt,c=new j,g=[],d=[],u=[],_=[];v(),this.setIndex(_),this.setAttribute("position",new Ae(g,3)),this.setAttribute("normal",new Ae(d,3)),this.setAttribute("uv",new Ae(u,2));function v(){for(let M=0;M<e;M++)m(M);m(r===!1?e:0),y(),p()}function m(M){c=t.getPointAt(M/e,c);let S=a.normals[M],E=a.binormals[M];for(let b=0;b<=s;b++){let f=b/s*Math.PI*2,x=Math.sin(f),C=-Math.cos(f);o.x=C*S.x+x*E.x,o.y=C*S.y+x*E.y,o.z=C*S.z+x*E.z,o.normalize(),d.push(o.x,o.y,o.z),l.x=c.x+n*o.x,l.y=c.y+n*o.y,l.z=c.z+n*o.z,g.push(l.x,l.y,l.z)}}function p(){for(let M=1;M<=e;M++)for(let S=1;S<=s;S++){let E=(s+1)*(M-1)+(S-1),b=(s+1)*M+(S-1),f=(s+1)*M+S,x=(s+1)*(M-1)+S;_.push(E,b,x),_.push(b,f,x)}}function y(){for(let M=0;M<=e;M++)for(let S=0;S<=s;S++)h.x=M/e,h.y=S/s,u.push(h.x,h.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Hc[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Gs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Fu(s))s.isRenderTargetTexture?(Te("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Fu(s[0])){let r=[];for(let a=0,l=s.length;a<l;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function bn(i){let t={};for(let e=0;e<i.length;e++){let n=Gs(i[e]);for(let s in n)t[s]=n[s]}return t}function Fu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Tm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function wh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Oe.workingColorSpace}var Ff={clone:Gs,merge:bn},Em=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Am=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ri=class extends Ti{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Em,this.fragmentShader=Am,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Gs(t.uniforms),this.uniformsGroups=Tm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new fe().setHex(s.value);break;case"v2":this.uniforms[n].value=new Qt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new j().fromArray(s.value);break;case"v4":this.uniforms[n].value=new We().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ie().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ve().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},$o=class extends Ri{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},wa=class extends Ti{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new fe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ga,this.normalScale=new Qt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var on=class extends Ti{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ga,this.normalScale=new Qt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bi,this.combine=cl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Zo=class extends Ti{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=gf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Jo=class extends Ti{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function hr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function wo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ps=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let l=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let l=e[1];t<l&&(n=2,r=l);for(let o=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let l=n+a>>>1;t<e[l]?a=l:n=l+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ko=class extends ps{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:zc,endingEnd:zc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,l=s[r],o=s[a];if(l===void 0)switch(this.getSettings_().endingStart){case kc:r=t,l=2*e-n;break;case Gc:r=s.length-2,l=e+s[r]-s[r+1];break;default:r=t,l=n}if(o===void 0)switch(this.getSettings_().endingEnd){case kc:a=t,o=2*n-e;break;case Gc:a=1,o=n+s[1]-s[0];break;default:a=t-1,o=e}let h=(n-e)*.5,c=this.valueSize;this._weightPrev=h/(e-l),this._weightNext=h/(o-n),this._offsetPrev=r*c,this._offsetNext=a*c}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=t*l,h=o-l,c=this._offsetPrev,g=this._offsetNext,d=this._weightPrev,u=this._weightNext,_=(n-e)/(s-e),v=_*_,m=v*_,p=-d*m+2*d*v-d*_,y=(1+d)*m+(-1.5-2*d)*v+(-.5+d)*_+1,M=(-1-u)*m+(1.5+u)*v+.5*_,S=u*m-u*v;for(let E=0;E!==l;++E)r[E]=p*a[c+E]+y*a[h+E]+M*a[o+E]+S*a[g+E];return r}},jo=class extends ps{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=t*l,h=o-l,c=(n-e)/(s-e),g=1-c;for(let d=0;d!==l;++d)r[d]=a[h+d]*g+a[o+d]*c;return r}},Qo=class extends ps{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},tl=class extends ps{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=t*l,h=o-l,c=this.inTangents,g=this.outTangents;if(!c||!g){let _=(n-e)/(s-e),v=1-_;for(let m=0;m!==l;++m)r[m]=a[h+m]*v+a[o+m]*_;return r}let d=l*2,u=t-1;for(let _=0;_!==l;++_){let v=a[h+_],m=a[o+_],p=u*d+_*2,y=g[p],M=g[p+1],S=t*d+_*2,E=c[S],b=c[S+1],f=Cm(n,e,y,E,s);r[_]=Of(f,v,M,b,m)}return r}};function Of(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Rm(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Cm(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let l=Of(r,t,e,n,s)-i;if(Math.abs(l)<1e-10)break;let o=Rm(r,t,e,n,s);if(Math.abs(o)<1e-10)break;r=Math.max(0,Math.min(1,r-l/o))}return r}var Kn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=hr(e,this.TimeBufferType),this.values=hr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:hr(t.times,Array),values:hr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),wo(t.settings)&&(n.settings={inTangents:hr(t.settings.inTangents,Array),outTangents:hr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Qo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new jo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ko(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new tl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ia:e=this.InterpolantFactoryMethodDiscrete;break;case Bo:e=this.InterpolantFactoryMethodLinear;break;case Ro:e=this.InterpolantFactoryMethodSmooth;break;case Bc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Te("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ia;case this.InterpolantFactoryMethodLinear:return Bo;case this.InterpolantFactoryMethodSmooth:return Ro;case this.InterpolantFactoryMethodBezier:return Bc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;wo(this.settings)&&(Ou(this.settings.inTangents,t),Ou(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;wo(this.settings)&&(Bu(this.settings.inTangents,t),Bu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let l=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*l,a*l)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(we("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(we("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let l=0;l!==r;l++){let o=n[l];if(typeof o=="number"&&isNaN(o)){we("KeyframeTrack: Time is not a valid number.",this,l,o),t=!1;break}if(a!==null&&a>o){we("KeyframeTrack: Out of order keys.",this,l,o,a),t=!1;break}a=o}if(s!==void 0&&xp(s))for(let l=0,o=s.length;l!==o;++l){let h=s[l];if(isNaN(h)){we("KeyframeTrack: Value is not a valid number.",this,l,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ro,r=t.length-1,a=1;for(let l=1;l<r;++l){let o=!1,h=t[l],c=t[l+1];if(h!==c&&(l!==1||h!==t[0]))if(s)o=!0;else{let g=l*n,d=g-n,u=g+n;for(let _=0;_!==n;++_){let v=e[g+_];if(v!==e[d+_]||v!==e[u+_]){o=!0;break}}}if(o){if(l!==a){t[a]=t[l];let g=l*n,d=a*n;for(let u=0;u!==n;++u)e[d+u]=e[g+u]}++a}}if(r>0){t[a]=t[r];for(let l=r*n,o=a*n,h=0;h!==n;++h)e[o+h]=e[l+h];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,wo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Ou(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Bu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Kn.prototype.ValueTypeName="";Kn.prototype.TimeBufferType=Float32Array;Kn.prototype.ValueBufferType=Float32Array;Kn.prototype.DefaultInterpolation=Bo;var ms=class extends Kn{constructor(t,e,n){super(t,e,n)}};ms.prototype.ValueTypeName="bool";ms.prototype.ValueBufferType=Array;ms.prototype.DefaultInterpolation=ia;ms.prototype.InterpolantFactoryMethodLinear=void 0;ms.prototype.InterpolantFactoryMethodSmooth=void 0;var el=class extends Kn{constructor(t,e,n,s){super(t,e,n,s)}};el.prototype.ValueTypeName="color";var nl=class extends Kn{constructor(t,e,n,s){super(t,e,n,s)}};nl.prototype.ValueTypeName="number";var il=class extends ps{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=(n-e)/(s-e),h=t*l;for(let c=h+l;h!==c;h+=4)Yn.slerpFlat(r,0,a,h-l,a,h,o);return r}},Ta=class extends Kn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new il(this.times,this.values,this.getValueSize(),t)}};Ta.prototype.ValueTypeName="quaternion";Ta.prototype.InterpolantFactoryMethodSmooth=void 0;var gs=class extends Kn{constructor(t,e,n){super(t,e,n)}};gs.prototype.ValueTypeName="string";gs.prototype.ValueBufferType=Array;gs.prototype.DefaultInterpolation=ia;gs.prototype.InterpolantFactoryMethodLinear=void 0;gs.prototype.InterpolantFactoryMethodSmooth=void 0;var sl=class extends Kn{constructor(t,e,n,s){super(t,e,n,s)}};sl.prototype.ValueTypeName="vector";var rl=class{constructor(t,e,n){let s=this,r=!1,a=0,l=0,o,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(c){l++,r===!1&&s.onStart!==void 0&&s.onStart(c,a,l),r=!0},this.itemEnd=function(c){a++,s.onProgress!==void 0&&s.onProgress(c,a,l),a===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return c=c.normalize("NFC"),o?o(c):c},this.setURLModifier=function(c){return o=c,this},this.addHandler=function(c,g){return h.push(c,g),this},this.removeHandler=function(c){let g=h.indexOf(c);return g!==-1&&h.splice(g,2),this},this.getHandler=function(c){for(let g=0,d=h.length;g<d;g+=2){let u=h[g],_=h[g+1];if(u.global&&(u.lastIndex=0),u.test(c))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Bf=new rl,al=class{constructor(t){this.manager=t!==void 0?t:Bf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};al.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ea=class extends nn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new fe(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Aa=class extends Ea{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(nn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new fe(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Oc=new Ve,zu=new j,ku=new j,ol=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Qt(512,512),this.mapType=Un,this.map=null,this.mapPass=null,this.matrix=new Ve,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new fs,this._frameExtents=new Qt(1,1),this._viewportCount=1,this._viewports=[new We(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;zu.setFromMatrixPosition(t.matrixWorld),e.position.copy(zu),ku.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ku),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Oc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Oc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,l=s?s.w/r.y:1,o=s?s.x/r.x:0,h=s?s.y/r.y:0;t.coordinateSystem===mr||t.reversedDepth?e.set(.5*a,0,0,.5*a+o,0,.5*l,0,.5*l+h,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+o,0,.5*l,0,.5*l+h,0,0,.5,.5,0,0,0,1),e.multiply(Oc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},To=new j,Eo=new Yn,xi=new j,Ra=class extends nn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ve,this.projectionMatrix=new Ve,this.projectionMatrixInverse=new Ve,this.coordinateSystem=ei,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(To,Eo,xi),xi.x===1&&xi.y===1&&xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(To,Eo,xi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(To,Eo,xi),xi.x===1&&xi.y===1&&xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(To,Eo,xi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},cs=new j,Gu=new Qt,Vu=new Qt,An=class extends Ra{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=_r*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Qr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return _r*2*Math.atan(Math.tan(Qr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){cs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(cs.x,cs.y).multiplyScalar(-t/cs.z),cs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(cs.x,cs.y).multiplyScalar(-t/cs.z)}getViewSize(t,e){return this.getViewBounds(t,Gu,Vu),e.subVectors(Vu,Gu)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Qr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let o=a.fullWidth,h=a.fullHeight;r+=a.offsetX*s/o,e-=a.offsetY*n/h,s*=a.width/o,n*=a.height/h}let l=this.filmOffset;l!==0&&(r+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ca=class extends Ra{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,l=s+e,o=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,l-=c*this.view.offsetY,o=l-c*this.view.height}this.projectionMatrix.makeOrthographic(r,a,l,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Yc=class extends ol{constructor(){super(new Ca(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ia=class extends Ea{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(nn.DEFAULT_UP),this.updateMatrix(),this.target=new nn,this.shadow=new Yc}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var ur=-90,fr=1,Ar=class extends nn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new An(ur,fr,t,e);s.layers=this.layers,this.add(s);let r=new An(ur,fr,t,e);r.layers=this.layers,this.add(r);let a=new An(ur,fr,t,e);a.layers=this.layers,this.add(a);let l=new An(ur,fr,t,e);l.layers=this.layers,this.add(l);let o=new An(ur,fr,t,e);o.layers=this.layers,this.add(o);let h=new An(ur,fr,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,l,o]=e;for(let h of e)this.remove(h);if(t===ei)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(t===mr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,l,o,h,c]=this.children,g=t.getRenderTarget(),d=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(g,d,u),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},ll=class extends An{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Th="\\[\\]\\.:\\/",Im=new RegExp("["+Th+"]","g"),Eh="[^"+Th+"]",Pm="[^"+Th.replace("\\.","")+"]",Lm=/((?:WC+[\/:])*)/.source.replace("WC",Eh),Dm=/(WCOD+)?/.source.replace("WCOD",Pm),Nm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Eh),Um=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Eh),Fm=new RegExp("^"+Lm+Dm+Nm+Um+"$"),Om=["material","materials","bones","map"],Ao=["__proto__","constructor","prototype"],$c=class{constructor(t,e,n){let s=n||Ze.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ze=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Im,"")}static parseTrackName(t){let e=Fm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Om.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let l=r[a];if(l.name===e||l.uuid===e)return l;let o=n(l.children);if(o)return o}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Te("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ao.includes(n)||Ao.includes(e.objectIndex)||Ao.includes(s)||Ao.includes(r)){we("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let h=e.objectIndex;switch(n){case"materials":if(!t.material){we("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){we("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){we("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===h){h=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){we("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){we("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){we("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(h!==void 0){if(t[h]===void 0){we("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let a=t[s];if(a===void 0){let h=e.nodeName;we("PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let o=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){we("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){we("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){we("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}o=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(o=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(o=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ze.Composite=$c;Ze.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ze.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ze.prototype.GetterByBindingType=[Ze.prototype._getValue_direct,Ze.prototype._getValue_array,Ze.prototype._getValue_arrayElement,Ze.prototype._getValue_toArray];Ze.prototype.SetterByBindingTypeAndVersioning=[[Ze.prototype._setValue_direct,Ze.prototype._setValue_direct_setNeedsUpdate,Ze.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ze.prototype._setValue_array,Ze.prototype._setValue_array_setNeedsUpdate,Ze.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ze.prototype._setValue_arrayElement,Ze.prototype._setValue_arrayElement_setNeedsUpdate,Ze.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ze.prototype._setValue_fromArray,Ze.prototype._setValue_fromArray_setNeedsUpdate,Ze.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var xy=new Float32Array(1);var Hu=new Ve,Rr=class{constructor(t,e,n=0,s=1/0){this.ray=new us(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new yr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):we("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Hu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Hu),this}intersectObject(t,e=!0,n=[]){return Zc(t,this,n,e),n.sort(Wu),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Zc(t[s],this,n,e);return n.sort(Wu),n}};function Wu(i,t){return i.distance-t.distance}function Zc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,l=r.length;a<l;a++)Zc(r[a],t,e,!0)}}var Cr=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Pe(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Pe(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Jc=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};var Pa=class extends li{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function Ah(i,t,e,n){let s=Bm(n);switch(e){case ph:return i*t;case pl:return i*t/s.components*s.byteLength;case ml:return i*t/s.components*s.byteLength;case Ms:return i*t*2/s.components*s.byteLength;case gl:return i*t*2/s.components*s.byteLength;case mh:return i*t*3/s.components*s.byteLength;case fi:return i*t*4/s.components*s.byteLength;case _l:return i*t*4/s.components*s.byteLength;case Ua:case Fa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Oa:case Ba:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case yl:case Ml:return Math.max(i,16)*Math.max(t,8)/4;case xl:case vl:return Math.max(i,8)*Math.max(t,8)/2;case Sl:case bl:case Tl:case El:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case wl:case za:case Al:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Rl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Cl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Il:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Pl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ll:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Dl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Nl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ul:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Fl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ol:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Bl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case zl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case kl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Gl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Vl:case Hl:case Wl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Xl:case ql:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ka:case Yl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Bm(i){switch(i){case Un:case hh:return{byteLength:1,components:1};case Lr:case uh:case ui:return{byteLength:2,components:1};case fl:case dl:return{byteLength:2,components:4};case hi:case ul:case In:return{byteLength:4,components:1};case fh:case dh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Te("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function ad(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Xm(i){let t=new WeakMap;function e(o,h){let c=o.array,g=o.usage,d=c.byteLength,u=i.createBuffer();i.bindBuffer(h,u),i.bufferData(h,c,g),o.onUploadCallback();let _;if(c instanceof Float32Array)_=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)_=i.HALF_FLOAT;else if(c instanceof Uint16Array)_=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)_=i.SHORT;else if(c instanceof Uint32Array)_=i.UNSIGNED_INT;else if(c instanceof Int32Array)_=i.INT;else if(c instanceof Int8Array)_=i.BYTE;else if(c instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:_,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,h,c){let g=h.array,d=h.updateRanges;if(i.bindBuffer(c,o),d.length===0)i.bufferSubData(c,0,g);else{d.sort(s);let u=0;for(let _=1;_<d.length;_++){let v=d[u],m=d[_];m.start<=v.start+v.count+1?v.count=Math.max(v.count,m.start+m.count-v.start):(++u,d[u]=m)}d.length=u+1;for(let _=0,v=d.length;_<v;_++){let m=d[_];i.bufferSubData(c,m.start*g.BYTES_PER_ELEMENT,g,m.start,m.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(o,h){return o.start-h.start}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let h=t.get(o);h&&(i.deleteBuffer(h.buffer),t.delete(o))}function l(o,h){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let g=t.get(o);(!g||g.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,h));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,h),c.version=o.version}}return{get:r,remove:a,update:l}}var qm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ym=`#ifdef USE_ALPHAHASH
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
#endif`,$m=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Zm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Jm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Km=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,jm=`#ifdef USE_AOMAP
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
#endif`,Qm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,t0=`#ifdef USE_BATCHING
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
#endif`,e0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,n0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,i0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,s0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,r0=`#ifdef USE_IRIDESCENCE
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
#endif`,a0=`#ifdef USE_BUMPMAP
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
#endif`,o0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,l0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,c0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,h0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,u0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,f0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,d0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,p0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,m0=`#define PI 3.141592653589793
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
} // validated`,g0=`vec3 transformedNormal = objectNormal;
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
#endif`,_0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,x0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,y0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,v0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,M0="gl_FragColor = linearToOutputTexel( gl_FragColor );",S0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,b0=`#ifdef USE_ENVMAP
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
#endif`,w0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,T0=`#ifdef USE_ENVMAP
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
#endif`,E0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,A0=`#ifdef USE_ENVMAP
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
#endif`,R0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,C0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,I0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,P0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,L0=`#ifdef USE_GRADIENTMAP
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
}`,D0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,N0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,U0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,F0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,O0=`#ifdef USE_ANISOTROPY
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
#endif`,B0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,z0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,k0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,G0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,V0=`PhysicalMaterial material;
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
#endif`,H0=`uniform sampler2D dfgLUT;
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
}`,W0=`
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
#endif`,X0=`#if defined( RE_IndirectDiffuse )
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
#endif`,q0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Y0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,$0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Z0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,J0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,K0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,j0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Q0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,tg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,eg=`#if defined( USE_POINTS_UV )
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
#endif`,ng=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ig=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,sg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,rg=`#if defined( USE_MORPHCOLORS )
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
#endif`,ag=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,og=`#ifdef USE_MORPHTARGETS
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
#endif`,lg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,hg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ug=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,pg=`#ifdef USE_NORMALMAP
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
#endif`,mg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,gg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,_g=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,xg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,yg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,vg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Mg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Sg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,bg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,wg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Tg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Eg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ag=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Rg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Cg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ig=`float getShadowMask() {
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
}`,Pg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Lg=`#ifdef USE_SKINNING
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
#endif`,Dg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ng=`#ifdef USE_SKINNING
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
#endif`,Ug=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Fg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Og=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Bg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,zg=`#ifdef USE_TRANSMISSION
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
#endif`,kg=`#ifdef USE_TRANSMISSION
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
#endif`,Gg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Xg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,qg=`uniform sampler2D t2D;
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
}`,Yg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$g=`uniform float backgroundBlurriness;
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
}`,Zg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kg=`#include <common>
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
}`,jg=`#if DEPTH_PACKING == 3200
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
}`,Qg=`#define DISTANCE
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
}`,t1=`#define DISTANCE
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
}`,e1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,n1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,i1=`uniform float scale;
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
}`,s1=`uniform vec3 diffuse;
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
}`,r1=`#include <common>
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
}`,a1=`uniform vec3 diffuse;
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
}`,o1=`#define LAMBERT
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
}`,l1=`#define LAMBERT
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
}`,c1=`#define MATCAP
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
}`,h1=`#define MATCAP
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
}`,u1=`#define NORMAL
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
}`,f1=`#define NORMAL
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
}`,d1=`#define PHONG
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
}`,p1=`#define PHONG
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
}`,m1=`#define STANDARD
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
}`,g1=`#define STANDARD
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
}`,_1=`#define TOON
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
}`,x1=`#define TOON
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
}`,y1=`uniform float size;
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
}`,v1=`uniform vec3 diffuse;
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
}`,M1=`#include <common>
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
}`,S1=`uniform vec3 color;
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
}`,b1=`uniform float rotation;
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
}`,w1=`uniform vec3 diffuse;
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
}`,Ne={alphahash_fragment:qm,alphahash_pars_fragment:Ym,alphamap_fragment:$m,alphamap_pars_fragment:Zm,alphatest_fragment:Jm,alphatest_pars_fragment:Km,aomap_fragment:jm,aomap_pars_fragment:Qm,batching_pars_vertex:t0,batching_vertex:e0,begin_vertex:n0,beginnormal_vertex:i0,bsdfs:s0,iridescence_fragment:r0,bumpmap_pars_fragment:a0,clipping_planes_fragment:o0,clipping_planes_pars_fragment:l0,clipping_planes_pars_vertex:c0,clipping_planes_vertex:h0,color_fragment:u0,color_pars_fragment:f0,color_pars_vertex:d0,color_vertex:p0,common:m0,defaultnormal_vertex:g0,displacementmap_pars_vertex:_0,displacementmap_vertex:x0,emissivemap_fragment:y0,emissivemap_pars_fragment:v0,colorspace_fragment:M0,colorspace_pars_fragment:S0,envmap_fragment:b0,envmap_common_pars_fragment:w0,envmap_pars_fragment:T0,envmap_pars_vertex:E0,envmap_physical_pars_fragment:O0,envmap_vertex:A0,fog_vertex:R0,fog_pars_vertex:C0,fog_fragment:I0,fog_pars_fragment:P0,gradientmap_pars_fragment:L0,lightmap_pars_fragment:D0,lights_lambert_fragment:N0,lights_lambert_pars_fragment:U0,lights_pars_begin:F0,lights_toon_fragment:B0,lights_toon_pars_fragment:z0,lights_phong_fragment:k0,lights_phong_pars_fragment:G0,lights_physical_fragment:V0,lights_physical_pars_fragment:H0,lights_fragment_begin:W0,lights_fragment_maps:X0,lights_fragment_end:q0,lightprobes_pars_fragment:Y0,logdepthbuf_fragment:$0,logdepthbuf_pars_fragment:Z0,logdepthbuf_pars_vertex:J0,logdepthbuf_vertex:K0,map_fragment:j0,map_pars_fragment:Q0,map_particle_fragment:tg,map_particle_pars_fragment:eg,metalnessmap_fragment:ng,metalnessmap_pars_fragment:ig,morphinstance_vertex:sg,morphcolor_vertex:rg,morphnormal_vertex:ag,morphtarget_pars_vertex:og,morphtarget_vertex:lg,normal_fragment_begin:cg,normal_fragment_maps:hg,normal_pars_fragment:ug,normal_pars_vertex:fg,normal_vertex:dg,normalmap_pars_fragment:pg,clearcoat_normal_fragment_begin:mg,clearcoat_normal_fragment_maps:gg,clearcoat_pars_fragment:_g,iridescence_pars_fragment:xg,opaque_fragment:yg,packing:vg,premultiplied_alpha_fragment:Mg,project_vertex:Sg,dithering_fragment:bg,dithering_pars_fragment:wg,roughnessmap_fragment:Tg,roughnessmap_pars_fragment:Eg,shadowmap_pars_fragment:Ag,shadowmap_pars_vertex:Rg,shadowmap_vertex:Cg,shadowmask_pars_fragment:Ig,skinbase_vertex:Pg,skinning_pars_vertex:Lg,skinning_vertex:Dg,skinnormal_vertex:Ng,specularmap_fragment:Ug,specularmap_pars_fragment:Fg,tonemapping_fragment:Og,tonemapping_pars_fragment:Bg,transmission_fragment:zg,transmission_pars_fragment:kg,uv_pars_fragment:Gg,uv_pars_vertex:Vg,uv_vertex:Hg,worldpos_vertex:Wg,background_vert:Xg,background_frag:qg,backgroundCube_vert:Yg,backgroundCube_frag:$g,cube_vert:Zg,cube_frag:Jg,depth_vert:Kg,depth_frag:jg,distance_vert:Qg,distance_frag:t1,equirect_vert:e1,equirect_frag:n1,linedashed_vert:i1,linedashed_frag:s1,meshbasic_vert:r1,meshbasic_frag:a1,meshlambert_vert:o1,meshlambert_frag:l1,meshmatcap_vert:c1,meshmatcap_frag:h1,meshnormal_vert:u1,meshnormal_frag:f1,meshphong_vert:d1,meshphong_frag:p1,meshphysical_vert:m1,meshphysical_frag:g1,meshtoon_vert:_1,meshtoon_frag:x1,points_vert:y1,points_frag:v1,shadow_vert:M1,shadow_frag:S1,sprite_vert:b1,sprite_frag:w1},Xa=class extends $n{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ua(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new xn(5,5,5),r=new Ri({name:"CubemapFromEquirect",uniforms:Gs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:hn,blending:Fs});r.uniforms.tEquirect.value=e;let a=new ye(s,r),l=e.minFilter;return e.minFilter===Bs&&(e.minFilter=Rn),new Ar(1,10,this).update(t,a),e.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Kl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Ar(1,10,null),this._boxMesh=new ye(new xn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Yi||t.mapping===vs?(this._cubemapMaterial===null&&(this._cubemapMaterial=kf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=zf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=kf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function jl(i,t,e){return new Xa(i,{minFilter:Bs,generateMipmaps:t,type:ui,colorSpace:sa,depthBuffer:e})}function Ur(i,t,e){return new Ri({name:i,uniforms:t,vertexShader:Ne.cube_vert,fragmentShader:e,side:hn,blending:Fs,depthTest:!1,depthWrite:!1})}function zf(i){return Ur(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function kf(i){return Ur(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var T1=256,Gf=256,E1=512,Ih=class{constructor(t){this._cubeMapGenerator=new Kl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Va(6/r),16),T1),l=Math.min(2*a,Gf),o=2/l,h=2/a,c=Math.max(Math.sqrt(Math.max(r*r-h*h/3-o*o/6,0)),.25*h);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=jl(a,!1,!1),n.texture.minFilter=Rn);let g=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=A1());let d=this._blurMaterial.uniforms;return d.envMap.value=g.texture,d.falloff.value=-.5/(c*c),d.level.value=Math.log2(g.width/l),d.sourceSize.value=l,d.radius.value=a>16?Math.ceil(4*c/o):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Yi||t.mapping===vs?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Va(s),Gf),E1);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=jl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function A1(){return Ur("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var ae={common:{diffuse:{value:new fe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ie},alphaMap:{value:null},alphaMapTransform:{value:new Ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ie}},envmap:{envMap:{value:null},envMapRotation:{value:new Ie},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ie},normalScale:{value:new Qt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new fe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new fe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ie},alphaTest:{value:0},uvTransform:{value:new Ie}},sprite:{diffuse:{value:new fe(16777215)},opacity:{value:1},center:{value:new Qt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ie},alphaMap:{value:null},alphaMapTransform:{value:new Ie},alphaTest:{value:0}}},Li={basic:{uniforms:bn([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.fog]),vertexShader:Ne.meshbasic_vert,fragmentShader:Ne.meshbasic_frag},lambert:{uniforms:bn([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,ae.lights,{emissive:{value:new fe(0)},envMapIntensity:{value:1}}]),vertexShader:Ne.meshlambert_vert,fragmentShader:Ne.meshlambert_frag},phong:{uniforms:bn([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,ae.lights,{emissive:{value:new fe(0)},specular:{value:new fe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ne.meshphong_vert,fragmentShader:Ne.meshphong_frag},standard:{uniforms:bn([ae.common,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.roughnessmap,ae.metalnessmap,ae.fog,ae.lights,{emissive:{value:new fe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ne.meshphysical_vert,fragmentShader:Ne.meshphysical_frag},toon:{uniforms:bn([ae.common,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.gradientmap,ae.fog,ae.lights,{emissive:{value:new fe(0)}}]),vertexShader:Ne.meshtoon_vert,fragmentShader:Ne.meshtoon_frag},matcap:{uniforms:bn([ae.common,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,{matcap:{value:null}}]),vertexShader:Ne.meshmatcap_vert,fragmentShader:Ne.meshmatcap_frag},points:{uniforms:bn([ae.points,ae.fog]),vertexShader:Ne.points_vert,fragmentShader:Ne.points_frag},dashed:{uniforms:bn([ae.common,ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ne.linedashed_vert,fragmentShader:Ne.linedashed_frag},depth:{uniforms:bn([ae.common,ae.displacementmap]),vertexShader:Ne.depth_vert,fragmentShader:Ne.depth_frag},normal:{uniforms:bn([ae.common,ae.bumpmap,ae.normalmap,ae.displacementmap,{opacity:{value:1}}]),vertexShader:Ne.meshnormal_vert,fragmentShader:Ne.meshnormal_frag},sprite:{uniforms:bn([ae.sprite,ae.fog]),vertexShader:Ne.sprite_vert,fragmentShader:Ne.sprite_frag},background:{uniforms:{uvTransform:{value:new Ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ne.background_vert,fragmentShader:Ne.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ie}},vertexShader:Ne.backgroundCube_vert,fragmentShader:Ne.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ne.cube_vert,fragmentShader:Ne.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ne.equirect_vert,fragmentShader:Ne.equirect_frag},distance:{uniforms:bn([ae.common,ae.displacementmap,{referencePosition:{value:new j},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ne.distance_vert,fragmentShader:Ne.distance_frag},shadow:{uniforms:bn([ae.lights,ae.fog,{color:{value:new fe(0)},opacity:{value:1}}]),vertexShader:Ne.shadow_vert,fragmentShader:Ne.shadow_frag}};Li.physical={uniforms:bn([Li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ie},clearcoatNormalScale:{value:new Qt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ie},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ie},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ie},sheen:{value:0},sheenColor:{value:new fe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ie},transmissionSamplerSize:{value:new Qt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ie},attenuationDistance:{value:0},attenuationColor:{value:new fe(0)},specularColor:{value:new fe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ie},anisotropyVector:{value:new Qt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ie}}]),vertexShader:Ne.meshphysical_vert,fragmentShader:Ne.meshphysical_frag};var Zl={r:0,b:0,g:0},R1=new Ve,od=new Ie;od.set(-1,0,0,0,1,0,0,0,1);function C1(i,t,e,n,s,r){let a=new fe(0),l=s===!0?0:1,o,h,c=null,g=0,d=null,u=new WeakMap,_=null;function v(E){let b=E.isScene===!0?E.background:null;if(b&&b.isTexture){let f=b.mapping;(f===Yi||f===vs||f===Da||f===Na)&&E.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=m(E):b=t.get(b)}return b}function m(E){let b=E.background,f=u.get(E);f===void 0&&(f={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){f.texture.removeEventListener("dispose",f.onTextureDispose),f.texture=null,f.renderTarget.dispose(),f.renderTarget=null}},u.set(E,f));let x=E.backgroundBlurriness;if(f.texture!==b||f.version!==b.pmremVersion||f.blurriness!==x){let C=b.image;if(!(C&&(b.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;_===null&&(_=new Ih(i)),f.renderTarget=_.fromTexture(b,x,f.renderTarget),f.texture!==b&&(f.texture!==null&&f.texture.removeEventListener("dispose",f.onTextureDispose),b.addEventListener("dispose",f.onTextureDispose),f.texture=b),f.version=b.pmremVersion,f.blurriness=x}return f.renderTarget.texture}function p(E){let b=!1,f=v(E);f===null?M(a,l):f&&f.isColor&&(M(f,1),b=!0);let x=i.xr.getEnvironmentBlendMode();x==="additive"?e.buffers.color.setClear(0,0,0,1,r):x==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(E,b){let f=v(b);f&&f.isCubeTexture?(h===void 0&&(h=new ye(new xn(1,1,1),new Ri({name:"BackgroundCubeMaterial",uniforms:Gs(Li.backgroundCube.uniforms),vertexShader:Li.backgroundCube.vertexShader,fragmentShader:Li.backgroundCube.fragmentShader,side:hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(x,C,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),h.material.uniforms.envMap.value=f,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(R1.makeRotationFromEuler(b.backgroundRotation)).transpose(),f.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(od),h.material.toneMapped=Oe.getTransfer(f.colorSpace)!==Ge,(c!==f||g!==f.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,c=f,g=f.version,d=i.toneMapping),h.layers.enableAll(),E.unshift(h,h.geometry,h.material,0,0,null)):f&&f.isTexture&&(o===void 0&&(o=new ye(new Jn(2,2),new Ri({name:"BackgroundMaterial",uniforms:Gs(Li.background.uniforms),vertexShader:Li.background.vertexShader,fragmentShader:Li.background.fragmentShader,side:ys,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(o)),o.material.uniforms.t2D.value=f,o.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,o.material.toneMapped=Oe.getTransfer(f.colorSpace)!==Ge,f.matrixAutoUpdate===!0&&f.updateMatrix(),o.material.uniforms.uvTransform.value.copy(f.matrix),(c!==f||g!==f.version||d!==i.toneMapping)&&(o.material.needsUpdate=!0,c=f,g=f.version,d=i.toneMapping),o.layers.enableAll(),E.unshift(o,o.geometry,o.material,0,0,null))}function M(E,b){E.getRGB(Zl,wh(i)),e.buffers.color.setClear(Zl.r,Zl.g,Zl.b,b,r)}function S(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),u=new WeakMap,_!==null&&(_.dispose(),_=null)}return{getClearColor:function(){return a},setClearColor:function(E,b=1){a.set(E),l=b,M(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(E){l=E,M(a,l)},render:p,addToRenderList:y,dispose:S}}function I1(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function l(k,H,P,X,$){let U=!1,O=g(k,X,P,H);r!==O&&(r=O,h(r.object)),U=u(k,X,P,$),U&&_(k,X,P,$),$!==null&&t.update($,i.ELEMENT_ARRAY_BUFFER),(U||a)&&(a=!1,S(k,H,P,X),$!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get($).buffer))}function o(){return i.createVertexArray()}function h(k){return i.bindVertexArray(k)}function c(k){return i.deleteVertexArray(k)}function g(k,H,P,X){let $=X.wireframe===!0,U=n[H.id];U===void 0&&(U={},n[H.id]=U);let O=k.isInstancedMesh===!0?k.id:0,q=U[O];q===void 0&&(q={},U[O]=q);let B=q[P.id];B===void 0&&(B={},q[P.id]=B);let V=B[$];return V===void 0&&(V=d(o()),B[$]=V),V}function d(k){let H=[],P=[],X=[];for(let $=0;$<e;$++)H[$]=0,P[$]=0,X[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:P,attributeDivisors:X,object:k,attributes:{},index:null}}function u(k,H,P,X){let $=r.attributes,U=H.attributes,O=0,q=P.getAttributes();for(let B in q)if(q[B].location>=0){let K=$[B],Q=U[B];if(Q===void 0&&(B==="instanceMatrix"&&k.instanceMatrix&&(Q=k.instanceMatrix),B==="instanceColor"&&k.instanceColor&&(Q=k.instanceColor)),K===void 0||K.attribute!==Q||Q&&K.data!==Q.data)return!0;O++}return r.attributesNum!==O||r.index!==X}function _(k,H,P,X){let $={},U=H.attributes,O=0,q=P.getAttributes();for(let B in q)if(q[B].location>=0){let K=U[B];K===void 0&&(B==="instanceMatrix"&&k.instanceMatrix&&(K=k.instanceMatrix),B==="instanceColor"&&k.instanceColor&&(K=k.instanceColor));let Q={};Q.attribute=K,K&&K.data&&(Q.data=K.data),$[B]=Q,O++}r.attributes=$,r.attributesNum=O,r.index=X}function v(){let k=r.newAttributes;for(let H=0,P=k.length;H<P;H++)k[H]=0}function m(k){p(k,0)}function p(k,H){let P=r.newAttributes,X=r.enabledAttributes,$=r.attributeDivisors;P[k]=1,X[k]===0&&(i.enableVertexAttribArray(k),X[k]=1),$[k]!==H&&(i.vertexAttribDivisor(k,H),$[k]=H)}function y(){let k=r.newAttributes,H=r.enabledAttributes;for(let P=0,X=H.length;P<X;P++)H[P]!==k[P]&&(i.disableVertexAttribArray(P),H[P]=0)}function M(k,H,P,X,$,U,O){O===!0?i.vertexAttribIPointer(k,H,P,$,U):i.vertexAttribPointer(k,H,P,X,$,U)}function S(k,H,P,X){v();let $=X.attributes,U=P.getAttributes(),O=H.defaultAttributeValues;for(let q in U){let B=U[q];if(B.location>=0){let V=$[q];if(V===void 0&&(q==="instanceMatrix"&&k.instanceMatrix&&(V=k.instanceMatrix),q==="instanceColor"&&k.instanceColor&&(V=k.instanceColor)),V!==void 0){let K=V.normalized,Q=V.itemSize,bt=t.get(V);if(bt===void 0)continue;let J=bt.buffer,ht=bt.type,lt=bt.bytesPerElement,Z=ht===i.INT||ht===i.UNSIGNED_INT||V.gpuType===ul;if(V.isInterleavedBufferAttribute){let tt=V.data,gt=tt.isInterleavedBuffer===!0?tt.stride:tt.itemSize,wt=V.offset;if(tt.isInstancedInterleavedBuffer||tt.isInstancedBufferAttribute){for(let W=0;W<B.locationSize;W++)p(B.location+W,tt.meshPerAttribute);k.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let W=0;W<B.locationSize;W++)m(B.location+W);i.bindBuffer(i.ARRAY_BUFFER,J);for(let W=0;W<B.locationSize;W++)M(B.location+W,Q/B.locationSize,ht,K,gt*lt,(wt+Q/B.locationSize*W)*lt,Z)}else{if(V.isInstancedBufferAttribute){for(let tt=0;tt<B.locationSize;tt++)p(B.location+tt,V.meshPerAttribute);k.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let tt=0;tt<B.locationSize;tt++)m(B.location+tt);i.bindBuffer(i.ARRAY_BUFFER,J);for(let tt=0;tt<B.locationSize;tt++)M(B.location+tt,Q/B.locationSize,ht,K,Q*lt,Q/B.locationSize*tt*lt,Z)}}else if(O!==void 0){let K=O[q];if(K!==void 0)switch(K.length){case 2:i.vertexAttrib2fv(B.location,K);break;case 3:i.vertexAttrib3fv(B.location,K);break;case 4:i.vertexAttrib4fv(B.location,K);break;default:i.vertexAttrib1fv(B.location,K)}}}}y()}function E(){C();for(let k in n){let H=n[k];for(let P in H){let X=H[P];for(let $ in X){let U=X[$];for(let O in U)c(U[O].object),delete U[O];delete X[$]}}delete n[k]}}function b(k){if(n[k.id]===void 0)return;let H=n[k.id];for(let P in H){let X=H[P];for(let $ in X){let U=X[$];for(let O in U)c(U[O].object),delete U[O];delete X[$]}}delete n[k.id]}function f(k){for(let H in n){let P=n[H];for(let X in P){let $=P[X];if($[k.id]===void 0)continue;let U=$[k.id];for(let O in U)c(U[O].object),delete U[O];delete $[k.id]}}}function x(k){for(let H in n){let P=n[H],X=k.isInstancedMesh===!0?k.id:0,$=P[X];if($!==void 0){for(let U in $){let O=$[U];for(let q in O)c(O[q].object),delete O[q];delete $[U]}delete P[X],Object.keys(P).length===0&&delete n[H]}}}function C(){R(),a=!0,r!==s&&(r=s,h(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:C,resetDefaultState:R,dispose:E,releaseStatesOfGeometry:b,releaseStatesOfObject:x,releaseStatesOfProgram:f,initAttributes:v,enableAttribute:m,disableUnusedAttributes:y}}function P1(i,t,e){let n;function s(o){n=o}function r(o,h){i.drawArrays(n,o,h),e.update(h,n,1)}function a(o,h,c){c!==0&&(i.drawArraysInstanced(n,o,h,c),e.update(h,n,c))}function l(o,h,c){if(c===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,o,0,h,0,c);let d=0;for(let u=0;u<c;u++)d+=h[u];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=l}function L1(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let f=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(f.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(f){return!(f!==fi&&n.convert(f)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(f){let x=f===ui&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(f!==Un&&f!==In&&!x&&n.convert(f)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function o(f){if(f==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";f="mediump"}return f==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",c=o(h);c!==h&&(Te("WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);let g=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&g===!1;e.reversedDepthBuffer===!0&&g===!1&&Te("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&g===!0&&Te("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:o,textureFormatReadable:a,textureTypeReadable:l,precision:h,logarithmicDepthBuffer:d,reversedDepthBuffer:g,maxTextures:u,maxVertexTextures:_,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:S,maxSamples:E,samples:b}}function D1(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Xn,l=new Ie,o={value:null,needsUpdate:!1};this.uniform=o,this.numPlanes=0,this.numIntersection=0,this.init=function(g,d){let u=g.length!==0||d||n!==0||s;return s=d,n=g.length,u},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(g,d){e=c(g,d,0)},this.setState=function(g,d,u){let _=g.clippingPlanes,v=g.clipIntersection,m=g.clipShadows,p=i.get(g);if(!s||_===null||_.length===0||r&&!m)r?c(null):h();else{let y=r?0:n,M=y*4,S=p.clippingState||null;o.value=S,S=c(_,d,M,u);for(let E=0;E!==M;++E)S[E]=e[E];p.clippingState=S,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function h(){o.value!==e&&(o.value=e,o.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function c(g,d,u,_){let v=g!==null?g.length:0,m=null;if(v!==0){if(m=o.value,_!==!0||m===null){let p=u+v*4,y=d.matrixWorldInverse;l.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,S=u;M!==v;++M,S+=4)a.copy(g[M]).applyMatrix4(y,l),a.normal.toArray(m,S),m[S+3]=a.constant}o.value=m,o.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}var Vf=256,N1=3,U1=20,ld=256,cd=16,F1=3,O1=new j,B1=new fe,Nr=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Kl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:l=O1}=r,o=this._renderer;this._setSize(a);let h=this._allocateTarget(),c=this._getSourceTarget(!0);e>0&&(c.texture.mipmapsAutoUpdate=!1);let g=o.autoClear,d=o.autoClearColor,u=o.autoClearDepth,_=o.autoClearStencil,v=t.background;o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,v===null&&(t.background=o.getClearColor(B1));let m=new Ar(n,s,c);return m.position.copy(l),m.update(o,t),o.autoClear=g,o.autoClearColor=d,o.autoClearDepth=u,o.autoClearStencil=_,t.background=v,e>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(h,e)),this._applyPMREM(h),h}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Vf,Va(t))}_fromTexture(t,e){t.mapping===Yi||t.mapping===vs?this._setSize(t.image.length===0?Vf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=jl(t,!1,!1),n=Math.log2(t)-N1;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=jl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=z1(),this._integrationMaterial=k1());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/cd);for(let a=0;a<=n;a++){let l=i.lodToRoughness(a,n);if(a>n-F1)r.roughness.value=l,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let o=l>0?Math.log2(e)+.5*Math.log2(6/(ld*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=o,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=G1());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function z1(){return Ur("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ld}u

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
	`)}function k1(){return Ur("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:cd}},`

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
	`)}function G1(){return Ur("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${U1}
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
	`)}function V1(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,u=!1){return d==null?null:u?a(d):r(d)}function r(d){if(d&&d.isTexture){let u=d.mapping;if(u===Da||u===Na)if(t.has(d)){let _=t.get(d).texture;return l(_,d.mapping)}else{let _=d.image;if(_&&_.height>0){let v=new Xa(_.height);return v.fromEquirectangularTexture(i,d),t.set(d,v),d.addEventListener("dispose",h),l(v.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let u=d.mapping,_=u===Da||u===Na,v=u===Yi||u===vs;if(_||v){let m=e.get(d),p=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return n===null&&(n=new Nr(i)),m=_?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{let y=d.image;return _&&y&&y.height>0||v&&y&&o(y)?(n===null&&(n=new Nr(i)),m=_?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",c),m.texture):null}}}return d}function l(d,u){return u===Da?d.mapping=Yi:u===Na&&(d.mapping=vs),d}function o(d){let u=0,_=6;for(let v=0;v<_;v++)d[v]!==void 0&&u++;return u===_}function h(d){let u=d.target;u.removeEventListener("dispose",h);let _=t.get(u);_!==void 0&&(t.delete(u),_.dispose())}function c(d){let u=d.target;u.removeEventListener("dispose",c);let _=e.get(u);_!==void 0&&(e.delete(u),_.dispose())}function g(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:g}}function H1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&vi("WebGLRenderer: "+n+" extension not supported."),s}}}function W1(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(_=>delete s[_]);function l(_){o(_.target)}function o(_){_.index!==null&&t.remove(_.index);for(let m in _.attributes)t.remove(_.attributes[m]);_.removeEventListener("dispose",l),delete s[_.id],a.unregister(_);let v=r.get(_);v&&(t.remove(v),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,e.memory.geometries--}function h(_,v){return s[v.id]!==void 0||(v.addEventListener("dispose",l),s[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function c(_){let v=_.attributes;for(let m in v)t.update(v[m],i.ARRAY_BUFFER)}function g(_){let v=_.index,m=_.attributes.position,p=0;if(m===void 0)return;let y=v!==null?v.count:m.count-1,M=m.count>=65535?Sr:Mr,S=new M(Math.ceil(y/3)*6,1),E=S.array;if(v!==null){let f=v.array;p=v.version;for(let x=0,C=0;x<y;x+=3){let R=f[x+0],k=f[x+1],H=f[x+2];E[C++]=R,E[C++]=k,E[C++]=k,E[C++]=H,E[C++]=H,E[C++]=R}}else{p=m.version;for(let f=0,x=0;f<y;f+=3){let C=f+0,R=f+1,k=f+2;E[x++]=C,E[x++]=R,E[x++]=R,E[x++]=k,E[x++]=k,E[x++]=C}}S.version=p;let b=r.get(_);b&&t.remove(b),r.set(_,S)}function d(_){let v=r.get(_);if(v){let m=_.index;m!==null&&v.version<m.version&&g(_)}else g(_);return r.get(_)}function u(){for(let _ in s){let v=s[_].deref();v!==void 0&&o(v)}}return{get:h,update:c,getWireframeAttribute:d,dispose:u}}function X1(i,t,e){let n;function s(g){n=g}let r,a;function l(g){r=g.type,a=g.bytesPerElement}function o(g,d){i.drawElements(n,d,r,g*a),e.update(d,n,1)}function h(g,d,u){u!==0&&(i.drawElementsInstanced(n,d,r,g*a,u),e.update(d,n,u))}function c(g,d,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,g,0,u);let v=0;for(let m=0;m<u;m++)v+=d[m];e.update(v,n,1)}this.setMode=s,this.setIndex=l,this.render=o,this.renderInstances=h,this.renderMultiDraw=c}function q1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,l){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=l*(r/3);break;case i.LINES:e.lines+=l*(r/2);break;case i.LINE_STRIP:e.lines+=l*(r-1);break;case i.LINE_LOOP:e.lines+=l*r;break;case i.POINTS:e.points+=l*r;break;default:we("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Y1(i,t,e){let n=new WeakMap,s=new We;function r(a,l,o){let h=a.morphTargetInfluences,c=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,g=c!==void 0?c.length:0,d=n.get(l);if(d===void 0||d.count!==g){let C=function(){f.dispose(),n.delete(l),l.removeEventListener("dispose",C)};d!==void 0&&d.texture.dispose();let u=l.morphAttributes.position!==void 0,_=l.morphAttributes.normal!==void 0,v=l.morphAttributes.color!==void 0,m=l.morphAttributes.position||[],p=l.morphAttributes.normal||[],y=l.morphAttributes.color||[],M=0;u===!0&&(M=1),_===!0&&(M=2),v===!0&&(M=3);let S=l.attributes.position.count*M,E=1;S>t.maxTextureSize&&(E=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let b=new Float32Array(S*E*4*g),f=new oa(b,S,E,g);f.type=In,f.needsUpdate=!0;let x=M*4;for(let R=0;R<g;R++){let k=m[R],H=p[R],P=y[R],X=S*E*4*R;for(let $=0;$<k.count;$++){let U=$*x;u===!0&&(s.fromBufferAttribute(k,$),b[X+U+0]=s.x,b[X+U+1]=s.y,b[X+U+2]=s.z,b[X+U+3]=0),_===!0&&(s.fromBufferAttribute(H,$),b[X+U+4]=s.x,b[X+U+5]=s.y,b[X+U+6]=s.z,b[X+U+7]=0),v===!0&&(s.fromBufferAttribute(P,$),b[X+U+8]=s.x,b[X+U+9]=s.y,b[X+U+10]=s.z,b[X+U+11]=P.itemSize===4?s.w:1)}}d={count:g,texture:f,size:new Qt(S,E)},n.set(l,d),l.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)o.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let u=0;for(let v=0;v<h.length;v++)u+=h[v];let _=l.morphTargetsRelative?1:1-u;o.getUniforms().setValue(i,"morphTargetBaseInfluence",_),o.getUniforms().setValue(i,"morphTargetInfluences",h)}o.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),o.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function $1(i,t,e,n,s){let r=new WeakMap;function a(h){let c=s.render.frame,g=h.geometry,d=t.get(h,g);if(r.get(d)!==c&&(t.update(d),r.set(d,c)),h.isInstancedMesh&&(h.hasEventListener("dispose",o)===!1&&h.addEventListener("dispose",o),r.get(h)!==c&&(e.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&e.update(h.instanceColor,i.ARRAY_BUFFER),r.set(h,c))),h.isSkinnedMesh){let u=h.skeleton;r.get(u)!==c&&(u.update(),r.set(u,c))}return d}function l(){r=new WeakMap}function o(h){let c=h.target;c.removeEventListener("dispose",o),n.releaseStatesOfObject(c),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:a,dispose:l}}var Z1={[nh]:"LINEAR_TONE_MAPPING",[ih]:"REINHARD_TONE_MAPPING",[sh]:"CINEON_TONE_MAPPING",[La]:"ACES_FILMIC_TONE_MAPPING",[ah]:"AGX_TONE_MAPPING",[oh]:"NEUTRAL_TONE_MAPPING",[rh]:"CUSTOM_TONE_MAPPING"};function J1(i,t,e,n,s,r){let a=new $n(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,o=null,h=null,c=new Je;c.setAttribute("position",new Ae([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new Ae([0,2,0,0,2,0],2));let g=new $o({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new ye(c,g),u=new Ca(-1,1,1,-1,0,1),_=null,v=null,m=!1,p,y=null,M=[],S=!1,E=performance.now();this.setSize=function(b,f){a.setSize(b,f),l!==null&&l.setSize(b,f),o!==null&&o.setSize(b,f);for(let x=0;x<M.length;x++){let C=M[x];C.setSize&&C.setSize(b,f)}},this.setEffects=function(b){M=b,S=M.length>0&&M[0].isRenderPass===!0;let f=a.width,x=a.height;M.length>0&&l===null&&(l=new $n(f,x,{type:ui,depthBuffer:!1,stencilBuffer:!1}),o=new $n(f,x,{type:ui,depthBuffer:!1,stencilBuffer:!1}));let C=s===!0&&M.some(R=>R.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&h===null&&(h=new Xi(f,x),r===!0&&(h.format=Ii,h.type=zs)),a.dispose(),a.depthTexture=C?h:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let R=0;R<M.length;R++){let k=M[R];k.setSize&&k.setSize(f,x),C&&k.needsDepthTexture===!0&&k.setDepthTexture&&k.setDepthTexture(h)}},this.begin=function(b,f){if(m||b.toneMapping===Ci&&M.length===0)return!1;if(y=f,f!==null){let x=f.width,C=f.height;(a.width!==x||a.height!==C)&&this.setSize(x,C)}return S===!1&&b.setRenderTarget(a),p=b.toneMapping,b.toneMapping=Ci,!0},this.hasRenderPass=function(){return S},this.end=function(b){b.toneMapping=p,m=!0;let f=performance.now(),x=(f-E)/1e3;E=f;let C=a,R=l;for(let k=0;k<M.length;k++){let H=M[k];H.enabled!==!1&&(H.render(b,R,C,x),H.needsSwap!==!1&&(C=R,R=R===l?o:l))}if(_!==b.outputColorSpace||v!==b.toneMapping){_=b.outputColorSpace,v=b.toneMapping,g.defines={},Oe.getTransfer(_)===Ge&&(g.defines.SRGB_TRANSFER="");let k=Z1[v];k&&(g.defines[k]=""),g.needsUpdate=!0}g.uniforms.tDiffuse.value=C.texture,b.setRenderTarget(y),b.render(d,u),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),o!==null&&o.dispose(),h!==null&&h.dispose(),c.dispose(),g.dispose()}}var hd=new Cn,ud=new Xi(1,1),fd=new fa(1),dd=new oa,pd=new Go,md=new ua,Hf=[],Wf=[],Xf=new Float32Array(16),qf=new Float32Array(9),Yf=new Float32Array(4);function Fr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Hf[s];if(r===void 0&&(r=new Float32Array(s),Hf[s]=r),t!==0){n.toArray(r,0);for(let a=1,l=0;a!==t;++a)l+=e,i[a].toArray(r,l)}return r}function un(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function fn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function tc(i,t){let e=Wf[t];e===void 0&&(e=new Int32Array(t),Wf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function K1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function j1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(un(e,t))return;i.uniform2fv(this.addr,t),fn(e,t)}}function Q1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(un(e,t))return;i.uniform3fv(this.addr,t),fn(e,t)}}function t_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(un(e,t))return;i.uniform4fv(this.addr,t),fn(e,t)}}function e_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(un(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),fn(e,t)}else{if(un(e,n))return;Yf.set(n),i.uniformMatrix2fv(this.addr,!1,Yf),fn(e,n)}}function n_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(un(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),fn(e,t)}else{if(un(e,n))return;qf.set(n),i.uniformMatrix3fv(this.addr,!1,qf),fn(e,n)}}function i_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(un(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),fn(e,t)}else{if(un(e,n))return;Xf.set(n),i.uniformMatrix4fv(this.addr,!1,Xf),fn(e,n)}}function s_(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function r_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(un(e,t))return;i.uniform2iv(this.addr,t),fn(e,t)}}function a_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(un(e,t))return;i.uniform3iv(this.addr,t),fn(e,t)}}function o_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(un(e,t))return;i.uniform4iv(this.addr,t),fn(e,t)}}function l_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function c_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(un(e,t))return;i.uniform2uiv(this.addr,t),fn(e,t)}}function h_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(un(e,t))return;i.uniform3uiv(this.addr,t),fn(e,t)}}function u_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(un(e,t))return;i.uniform4uiv(this.addr,t),fn(e,t)}}function ec(i){return i.version===0&&(i.compareFunction=xh,i.needsUpdate=!0),i}function f_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=ec(ud):r=hd,e.setTexture2D(t||r,s)}function d_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||pd,s)}function p_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=ec(fd):r=md,e.setTextureCube(t||r,s)}function m_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||dd,s)}function g_(i){switch(i){case 5126:return K1;case 35664:return j1;case 35665:return Q1;case 35666:return t_;case 35674:return e_;case 35675:return n_;case 35676:return i_;case 5124:case 35670:return s_;case 35667:case 35671:return r_;case 35668:case 35672:return a_;case 35669:case 35673:return o_;case 5125:return l_;case 36294:return c_;case 36295:return h_;case 36296:return u_;case 35678:case 36198:case 36298:case 36306:case 35682:return f_;case 35679:case 36299:case 36307:return d_;case 35680:case 36300:case 36308:case 36293:return p_;case 36289:case 36303:case 36311:case 36292:return m_}}function __(i,t){i.uniform1fv(this.addr,t)}function x_(i,t){let e=Fr(t,this.size,2);i.uniform2fv(this.addr,e)}function y_(i,t){let e=Fr(t,this.size,3);i.uniform3fv(this.addr,e)}function v_(i,t){let e=Fr(t,this.size,4);i.uniform4fv(this.addr,e)}function M_(i,t){let e=Fr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function S_(i,t){let e=Fr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function b_(i,t){let e=Fr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function w_(i,t){i.uniform1iv(this.addr,t)}function T_(i,t){i.uniform2iv(this.addr,t)}function E_(i,t){i.uniform3iv(this.addr,t)}function A_(i,t){i.uniform4iv(this.addr,t)}function R_(i,t){i.uniform1uiv(this.addr,t)}function C_(i,t){i.uniform2uiv(this.addr,t)}function I_(i,t){i.uniform3uiv(this.addr,t)}function P_(i,t){i.uniform4uiv(this.addr,t)}function L_(i,t,e){let n=this.cache,s=t.length,r=tc(e,s);un(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=ec(ud):a=hd;for(let l=0;l!==s;++l)e.setTexture2D(t[l]||a,r[l])}function D_(i,t,e){let n=this.cache,s=t.length,r=tc(e,s);un(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||pd,r[a])}function N_(i,t,e){let n=this.cache,s=t.length,r=tc(e,s);un(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=ec(fd):a=md;for(let l=0;l!==s;++l)e.setTextureCube(t[l]||a,r[l])}function U_(i,t,e){let n=this.cache,s=t.length,r=tc(e,s);un(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||dd,r[a])}function F_(i){switch(i){case 5126:return __;case 35664:return x_;case 35665:return y_;case 35666:return v_;case 35674:return M_;case 35675:return S_;case 35676:return b_;case 5124:case 35670:return w_;case 35667:case 35671:return T_;case 35668:case 35672:return E_;case 35669:case 35673:return A_;case 5125:return R_;case 36294:return C_;case 36295:return I_;case 36296:return P_;case 35678:case 36198:case 36298:case 36306:case 35682:return L_;case 35679:case 36299:case 36307:return D_;case 35680:case 36300:case 36308:case 36293:return N_;case 36289:case 36303:case 36311:case 36292:return U_}}var Ph=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=g_(e.type)}},Lh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=F_(e.type)}},Dh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let l=s[r];l.setValue(t,e[l.id],n)}}},Rh=/(\w+)(\])?(\[|\.)?/g;function $f(i,t){i.seq.push(t),i.map[t.id]=t}function O_(i,t,e){let n=i.name,s=n.length;for(Rh.lastIndex=0;;){let r=Rh.exec(n),a=Rh.lastIndex,l=r[1],o=r[2]==="]",h=r[3];if(o&&(l=l|0),h===void 0||h==="["&&a+2===s){$f(e,h===void 0?new Ph(l,i,t):new Lh(l,i,t));break}else{let g=e.map[l];g===void 0&&(g=new Dh(l),$f(e,g)),e=g}}}var Dr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let l=t.getActiveUniform(e,a),o=t.getUniformLocation(e,l.name);O_(l,o,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let l=e[r],o=n[l.id];o.needsUpdate!==!1&&l.setValue(t,o.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Zf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var B_=37297,z_=0;function k_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let l=a+1;n.push(`${l===t?">":" "} ${l}: ${e[a]}`)}return n.join(`
`)}var Jf=new Ie;function G_(i){Oe._getMatrix(Jf,Oe.workingColorSpace,i);let t=`mat3( ${Jf.elements.map(e=>e.toFixed(4))} )`;switch(Oe.getTransfer(i)){case ra:return[t,"LinearTransferOETF"];case Ge:return[t,"sRGBTransferOETF"];default:return Te("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Kf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let l=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+k_(i.getShaderSource(t),l)}else return r}function V_(i,t){let e=G_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var H_={[nh]:"Linear",[ih]:"Reinhard",[sh]:"Cineon",[La]:"ACESFilmic",[ah]:"AgX",[oh]:"Neutral",[rh]:"Custom"};function W_(i,t){let e=H_[t];return e===void 0?(Te("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Jl=new j;function X_(){Oe.getLuminanceCoefficients(Jl);let i=Jl.x.toFixed(4),t=Jl.y.toFixed(4),e=Jl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function q_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Wa).join(`
`)}function Y_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function $_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:l}}return e}function Wa(i){return i!==""}function jf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Qf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Z_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Nh(i){return i.replace(Z_,J_)}function J_(i,t){let e=Ne[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Nh(e)}var K_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function td(i){return i.replace(K_,j_)}function j_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ed(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Q_={[Us]:"SHADOWMAP_TYPE_PCF",[Ir]:"SHADOWMAP_TYPE_VSM"};function tx(i){return Q_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var ex={[vs]:"ENVMAP_MODE_REFRACTION"};function nx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":ex[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var ix={[cl]:"ENVMAP_BLENDING_MULTIPLY",[df]:"ENVMAP_BLENDING_MIX",[pf]:"ENVMAP_BLENDING_ADD"};function sx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":ix[i.combine]||"ENVMAP_BLENDING_NONE"}function rx(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,l=e.fragmentShader,o=tx(e),h=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=nx(e),g=sx(e),d=q_(e),u=Y_(r),_=s.createProgram(),v,m,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Wa).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Wa).join(`
`),m.length>0&&(m+=`
`)):(v=[ed(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+o:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Wa).join(`
`),m=[ed(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+c:"",e.envMap?"#define "+g:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+o:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ci?"#define TONE_MAPPING":"",e.toneMapping!==Ci?Ne.tonemapping_pars_fragment:"",e.toneMapping!==Ci?W_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ne.colorspace_pars_fragment,V_("linearToOutputTexel",e.outputColorSpace),X_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Wa).join(`
`)),a=Nh(a),a=jf(a,e),a=Qf(a,e),l=Nh(l),l=jf(l,e),l=Qf(l,e),a=td(a),l=td(l),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",e.glslVersion===yh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===yh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=p+v+a,M=p+m+l,S=Zf(s,s.VERTEX_SHADER,y),E=Zf(s,s.FRAGMENT_SHADER,M);s.attachShader(_,S),s.attachShader(_,E),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function b(R){if(i.debug.checkShaderErrors){let k=s.getProgramInfoLog(_)||"",H=s.getShaderInfoLog(S)||"",P=s.getShaderInfoLog(E)||"",X=k.trim(),$=H.trim(),U=P.trim(),O=!0,q=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,S,E);else{let B=Kf(s,S,"vertex"),V=Kf(s,E,"fragment");we("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+X+`
`+B+`
`+V)}else X!==""?Te("WebGLProgram: Program Info Log:",X):($===""||U==="")&&(q=!1);q&&(R.diagnostics={runnable:O,programLog:X,vertexShader:{log:$,prefix:v},fragmentShader:{log:U,prefix:m}})}s.deleteShader(S),s.deleteShader(E),f=new Dr(s,_),x=$_(s,_)}let f;this.getUniforms=function(){return f===void 0&&b(this),f};let x;this.getAttributes=function(){return x===void 0&&b(this),x};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(_,B_)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=z_++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=S,this.fragmentShader=E,this}var ax=0,Uh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Fh(t),e.set(t,n)),n}},Fh=class{constructor(t){this.id=ax++,this.code=t,this.usedTimes=0}};function ox(i){return i===Ms||i===za||i===ka}function lx(i,t,e,n,s,r){let a=new yr,l=new Uh,o=new Set,h=[],c=new Map,g=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(f){return o.add(f),f===0?"uv":`uv${f}`}function _(f,x,C,R,k,H){let P=R.fog,X=k.geometry,$=f.isMeshStandardMaterial||f.isMeshLambertMaterial||f.isMeshPhongMaterial?R.environment:null,U=f.isMeshStandardMaterial||f.isMeshLambertMaterial&&!f.envMap||f.isMeshPhongMaterial&&!f.envMap,O=t.get(f.envMap||$,U),q=d[f.type],B=n.precision;f.precision!==null&&(B=n.getMaxPrecision(f.precision),B!==f.precision&&Te("WebGLProgram.getParameters:",f.precision,"not supported, using",B,"instead."));let V=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,K=V!==void 0?V.length:0,Q=0;X.morphAttributes.position!==void 0&&(Q=1),X.morphAttributes.normal!==void 0&&(Q=2),X.morphAttributes.color!==void 0&&(Q=3);let bt,J,ht,lt;if(q){let re=Li[q];bt=re.vertexShader,J=re.fragmentShader}else{bt=f.vertexShader,J=f.fragmentShader;let re=l.getVertexShaderStage(f),Ce=l.getFragmentShaderStage(f);l.update(f,re,Ce),ht=re.id,lt=Ce.id}let Z=i.getRenderTarget(),tt=i.state.buffers.depth.getReversed(),gt=k.isInstancedMesh===!0,wt=k.isBatchedMesh===!0,W=!!f.map,D=!!f.matcap,Y=!!O,st=Y&&O.isPMREMTexture===!0,Nt=!!f.aoMap,Ot=!!f.lightMap,Wt=!!f.bumpMap&&f.wireframe===!1,oe=!!f.normalMap,Me=!!f.displacementMap,Se=!!f.emissiveMap,_e=!!f.metalnessMap,Rt=!!f.roughnessMap,zt=f.anisotropy>0,F=f.clearcoat>0,It=f.diffuseRoughness>0,Ut=f.dispersion>0,Zt=f.retroreflectivity>0,St=f.iridescence>0,Tt=f.sheen>0,Bt=f.transmission>0,ee=zt&&!!f.anisotropyMap,I=F&&!!f.clearcoatMap,T=F&&!!f.clearcoatNormalMap,et=F&&!!f.clearcoatRoughnessMap,Ct=It&&!!f.diffuseRoughnessMap,_t=St&&!!f.iridescenceMap,Et=St&&!!f.iridescenceThicknessMap,Pt=Tt&&!!f.sheenColorMap,ft=Tt&&!!f.sheenRoughnessMap,vt=!!f.specularMap,Ht=!!f.specularColorMap,Xt=!!f.specularIntensityMap,z=Bt&&!!f.transmissionMap,Mt=Bt&&!!f.thicknessMap,Dt=!!f.gradientMap,qt=!!f.alphaMap,ne=f.alphaTest>0,Kt=!!f.alphaHash,me=!!f.extensions,Lt=Ci;f.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(Lt=i.toneMapping);let pe=st?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,le={shaderID:q,shaderType:f.type,shaderName:f.name,vertexShader:bt,fragmentShader:J,defines:f.defines,customVertexShaderID:ht,customFragmentShaderID:lt,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:B,batching:wt,batchingColor:wt&&k._colorsTexture!==null,instancing:gt,instancingColor:gt&&k.instanceColor!==null,instancingMorph:gt&&k.morphTexture!==null,outputColorSpace:Z===null?i.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:Oe.workingColorSpace,alphaToCoverage:!!f.alphaToCoverage,map:W,matcap:D,envMap:Y,envMapMode:Y&&O.mapping,envMapPMREM:st,envMapMaxLod:st?pe.length-1:null,envMapSize:st?pe[0].width:null,aoMap:Nt,lightMap:Ot,bumpMap:Wt,normalMap:oe,displacementMap:Me,emissiveMap:Se,normalMapObjectSpace:oe&&f.normalMapType===_f,normalMapTangentSpace:oe&&f.normalMapType===Ga,packedNormalMap:oe&&f.normalMapType===Ga&&ox(f.normalMap.format),metalnessMap:_e,roughnessMap:Rt,anisotropy:zt,anisotropyMap:ee,clearcoat:F,clearcoatMap:I,clearcoatNormalMap:T,clearcoatRoughnessMap:et,diffuseRoughness:It,diffuseRoughnessMap:Ct,dispersion:Ut,retroreflection:Zt,iridescence:St,iridescenceMap:_t,iridescenceThicknessMap:Et,sheen:Tt,sheenColorMap:Pt,sheenRoughnessMap:ft,specularMap:vt,specularColorMap:Ht,specularIntensityMap:Xt,transmission:Bt,transmissionMap:z,thicknessMap:Mt,gradientMap:Dt,opaque:f.transparent===!1&&f.blending===Pr&&f.alphaToCoverage===!1,alphaMap:qt,alphaTest:ne,alphaHash:Kt,combine:f.combine,mapUv:W&&u(f.map.channel),aoMapUv:Nt&&u(f.aoMap.channel),lightMapUv:Ot&&u(f.lightMap.channel),bumpMapUv:Wt&&u(f.bumpMap.channel),normalMapUv:oe&&u(f.normalMap.channel),displacementMapUv:Me&&u(f.displacementMap.channel),emissiveMapUv:Se&&u(f.emissiveMap.channel),metalnessMapUv:_e&&u(f.metalnessMap.channel),roughnessMapUv:Rt&&u(f.roughnessMap.channel),anisotropyMapUv:ee&&u(f.anisotropyMap.channel),clearcoatMapUv:I&&u(f.clearcoatMap.channel),clearcoatNormalMapUv:T&&u(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:et&&u(f.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ct&&u(f.diffuseRoughnessMap.channel),iridescenceMapUv:_t&&u(f.iridescenceMap.channel),iridescenceThicknessMapUv:Et&&u(f.iridescenceThicknessMap.channel),sheenColorMapUv:Pt&&u(f.sheenColorMap.channel),sheenRoughnessMapUv:ft&&u(f.sheenRoughnessMap.channel),specularMapUv:vt&&u(f.specularMap.channel),specularColorMapUv:Ht&&u(f.specularColorMap.channel),specularIntensityMapUv:Xt&&u(f.specularIntensityMap.channel),transmissionMapUv:z&&u(f.transmissionMap.channel),thicknessMapUv:Mt&&u(f.thicknessMap.channel),alphaMapUv:qt&&u(f.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(oe||zt),vertexNormals:!!X.attributes.normal,vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!X.attributes.uv&&(W||qt),fog:!!P,useFog:f.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:f.wireframe===!1&&(f.flatShading===!0||X.attributes.normal===void 0&&oe===!1&&(f.isMeshLambertMaterial||f.isMeshPhongMaterial||f.isMeshStandardMaterial||f.isMeshPhysicalMaterial)),sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:g,reversedDepthBuffer:tt,skinning:k.isSkinnedMesh===!0,hasPositionAttribute:X.attributes.position!==void 0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:Q,numSunLights:x.sun.length,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numSunLightShadows:x.sunShadowMap.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbeGrids:H.filter(re=>re.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:f.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:Lt,decodeVideoTexture:W&&f.map.isVideoTexture===!0&&Oe.getTransfer(f.map.colorSpace)===Ge,decodeVideoTextureEmissive:Se&&f.emissiveMap.isVideoTexture===!0&&Oe.getTransfer(f.emissiveMap.colorSpace)===Ge,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===Xe,flipSided:f.side===hn,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:me&&f.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(me&&f.extensions.multiDraw===!0||wt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return le.vertexUv1s=o.has(1),le.vertexUv2s=o.has(2),le.vertexUv3s=o.has(3),o.clear(),le}function v(f){let x=[];if(f.shaderID?x.push(f.shaderID):(x.push(f.customVertexShaderID),x.push(f.customFragmentShaderID)),f.defines!==void 0)for(let C in f.defines)x.push(C),x.push(f.defines[C]);return f.isRawShaderMaterial===!1&&(m(x,f),p(x,f)),x.push(f.customProgramCacheKey),x.join()}function m(f,x){f.push(x.precision),f.push(x.outputColorSpace),f.push(x.envMapMode),f.push(x.envMapPMREM),f.push(x.envMapMaxLod),f.push(x.envMapSize),f.push(x.mapUv),f.push(x.alphaMapUv),f.push(x.lightMapUv),f.push(x.aoMapUv),f.push(x.bumpMapUv),f.push(x.normalMapUv),f.push(x.displacementMapUv),f.push(x.emissiveMapUv),f.push(x.metalnessMapUv),f.push(x.roughnessMapUv),f.push(x.anisotropyMapUv),f.push(x.clearcoatMapUv),f.push(x.clearcoatNormalMapUv),f.push(x.clearcoatRoughnessMapUv),f.push(x.diffuseRoughnessMapUv),f.push(x.iridescenceMapUv),f.push(x.iridescenceThicknessMapUv),f.push(x.sheenColorMapUv),f.push(x.sheenRoughnessMapUv),f.push(x.specularMapUv),f.push(x.specularColorMapUv),f.push(x.specularIntensityMapUv),f.push(x.transmissionMapUv),f.push(x.thicknessMapUv),f.push(x.combine),f.push(x.fogExp2),f.push(x.sizeAttenuation),f.push(x.morphTargetsCount),f.push(x.numSunLights),f.push(x.numDirLights),f.push(x.numPointLights),f.push(x.numSpotLights),f.push(x.numSpotLightMaps),f.push(x.numHemiLights),f.push(x.numRectAreaLights),f.push(x.numSunLightShadows),f.push(x.numDirLightShadows),f.push(x.numPointLightShadows),f.push(x.numSpotLightShadows),f.push(x.numSpotLightShadowsWithMaps),f.push(x.numLightProbeGrids),f.push(x.shadowMapType),f.push(x.toneMapping),f.push(x.numClippingPlanes),f.push(x.numClipIntersection),f.push(x.depthPacking)}function p(f,x){a.disableAll(),x.instancing&&a.enable(0),x.instancingColor&&a.enable(1),x.instancingMorph&&a.enable(2),x.matcap&&a.enable(3),x.envMap&&a.enable(4),x.normalMapObjectSpace&&a.enable(5),x.normalMapTangentSpace&&a.enable(6),x.clearcoat&&a.enable(7),x.iridescence&&a.enable(8),x.alphaTest&&a.enable(9),x.vertexColors&&a.enable(10),x.vertexAlphas&&a.enable(11),x.vertexUv1s&&a.enable(12),x.vertexUv2s&&a.enable(13),x.vertexUv3s&&a.enable(14),x.vertexTangents&&a.enable(15),x.anisotropy&&a.enable(16),x.alphaHash&&a.enable(17),x.batching&&a.enable(18),x.dispersion&&a.enable(19),x.retroreflection&&a.enable(24),x.diffuseRoughness&&a.enable(25),x.batchingColor&&a.enable(20),x.gradientMap&&a.enable(21),x.packedNormalMap&&a.enable(22),x.vertexNormals&&a.enable(23),f.push(a.mask),a.disableAll(),x.fog&&a.enable(0),x.useFog&&a.enable(1),x.flatShading&&a.enable(2),x.logarithmicDepthBuffer&&a.enable(3),x.reversedDepthBuffer&&a.enable(4),x.skinning&&a.enable(5),x.morphTargets&&a.enable(6),x.morphNormals&&a.enable(7),x.morphColors&&a.enable(8),x.premultipliedAlpha&&a.enable(9),x.shadowMapEnabled&&a.enable(10),x.doubleSided&&a.enable(11),x.flipSided&&a.enable(12),x.useDepthPacking&&a.enable(13),x.dithering&&a.enable(14),x.transmission&&a.enable(15),x.sheen&&a.enable(16),x.opaque&&a.enable(17),x.pointsUvs&&a.enable(18),x.decodeVideoTexture&&a.enable(19),x.decodeVideoTextureEmissive&&a.enable(20),x.alphaToCoverage&&a.enable(21),x.numLightProbeGrids>0&&a.enable(22),x.hasPositionAttribute&&a.enable(23),f.push(a.mask)}function y(f){let x=d[f.type],C;if(x){let R=Li[x];C=Ff.clone(R.uniforms)}else C=f.uniforms;return C}function M(f,x){let C=c.get(x);return C!==void 0?++C.usedTimes:(C=new rx(i,x,f,s),h.push(C),c.set(x,C)),C}function S(f){if(--f.usedTimes===0){let x=h.indexOf(f);h[x]=h[h.length-1],h.pop(),c.delete(f.cacheKey),f.destroy()}}function E(f){l.remove(f)}function b(){l.dispose()}return{getParameters:_,getProgramCacheKey:v,getUniforms:y,acquireProgram:M,releaseProgram:S,releaseShaderCache:E,programs:h,dispose:b}}function cx(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let l=i.get(a);return l===void 0&&(l={},i.set(a,l)),l}function n(a){i.delete(a)}function s(a,l,o){i.get(a)[l]=o}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function hx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function nd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function id(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d){let u=0;return d.isInstancedMesh&&(u+=2),d.isSkinnedMesh&&(u+=1),u}function l(d,u,_,v,m,p){let y=i[t];return y===void 0?(y={id:d.id,object:d,geometry:u,material:_,materialVariant:a(d),groupOrder:v,renderOrder:d.renderOrder,z:m,group:p},i[t]=y):(y.id=d.id,y.object=d,y.geometry=u,y.material=_,y.materialVariant=a(d),y.groupOrder=v,y.renderOrder=d.renderOrder,y.z=m,y.group=p),t++,y}function o(d,u,_,v,m,p,y){y.reversedDepth===!0&&(m=-m);let M=l(d,u,_,v,m,p);_.transmission>0?n.push(M):_.transparent===!0?s.push(M):e.push(M)}function h(d,u,_,v,m,p){let y=l(d,u,_,v,m,p);_.transmission>0?n.unshift(y):_.transparent===!0?s.unshift(y):e.unshift(y)}function c(d,u){e.length>1&&e.sort(d||hx),n.length>1&&n.sort(u||nd),s.length>1&&s.sort(u||nd)}function g(){for(let d=t,u=i.length;d<u;d++){let _=i[d];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:h,finish:g,sort:c}}function ux(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new id,i.set(n,[a])):s>=r.length?(a=new id,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function fx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new j,color:new fe};break;case"SpotLight":e={position:new j,direction:new j,color:new fe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new j,color:new fe,distance:0,decay:0};break;case"HemisphereLight":e={direction:new j,skyColor:new fe,groundColor:new fe};break;case"RectAreaLight":e={color:new fe,position:new j,halfWidth:new j,halfHeight:new j};break}return i[t.id]=e,e}}}function dx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var px=0;function mx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function gx(i){let t=new fx,e=dx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new j,r=new Ve,a=new Ve;function l(h){let c=0,g=0,d=0,u=0,_=0,v=0,m=0,p=0,y=0,M=0,S=0,E=0,b=0,f=0,x=0,C=0;h.sort(mx);for(let k=0,H=h.length;k<H;k++){let P=h[k],X=P.color,$=P.intensity,U=P.distance,O=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Ms?O=P.shadow.map.texture:O=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)c+=X.r*$,g+=X.g*$,d+=X.b*$;else if(P.isSunLight){let q=t.get(P);if(q.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let B=P.shadow,V=e.get(P);V.shadowIntensity=B.intensity,V.shadowBias=B.bias,V.shadowNormalBias=B.normalBias,V.shadowRadius=B.radius,V.shadowMapSize.copy(B.mapSize).multiply(B.getFrameExtents()),n.sunShadow[_]=V,n.sunShadowMap[_]=O;let K=B.getViewportCount();for(let Q=0;Q<K;Q++)n.sunShadowMatrix[v+Q]=B.getMatrix(Q),n.sunShadowCascade[v+Q]=B._cascadeData[Q];v+=K,_++}n.sun[u]=q,u++}else if(P.isDirectionalLight){let q=t.get(P);if(q.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let B=P.shadow,V=e.get(P);V.shadowIntensity=B.intensity,V.shadowBias=B.bias,V.shadowNormalBias=B.normalBias,V.shadowRadius=B.radius,V.shadowMapSize=B.mapSize,n.directionalShadow[m]=V,n.directionalShadowMap[m]=O,n.directionalShadowMatrix[m]=P.shadow.matrix,E++}n.directional[m]=q,m++}else if(P.isSpotLight){let q=t.get(P);q.position.setFromMatrixPosition(P.matrixWorld),q.color.copy(X).multiplyScalar($),q.distance=U,q.coneCos=Math.cos(P.angle),q.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),q.decay=P.decay,n.spot[y]=q;let B=P.shadow;if(P.map&&(n.spotLightMap[x]=P.map,x++,B.updateMatrices(P),P.castShadow&&C++),n.spotLightMatrix[y]=B.matrix,P.castShadow){let V=e.get(P);V.shadowIntensity=B.intensity,V.shadowBias=B.bias,V.shadowNormalBias=B.normalBias,V.shadowRadius=B.radius,V.shadowMapSize=B.mapSize,n.spotShadow[y]=V,n.spotShadowMap[y]=O,f++}y++}else if(P.isRectAreaLight){let q=t.get(P);q.color.copy(X).multiplyScalar($),q.halfWidth.set(P.width*.5,0,0),q.halfHeight.set(0,P.height*.5,0),n.rectArea[M]=q,M++}else if(P.isPointLight){let q=t.get(P);if(q.color.copy(P.color).multiplyScalar(P.intensity),q.distance=P.distance,q.decay=P.decay,P.castShadow){let B=P.shadow,V=e.get(P);V.shadowIntensity=B.intensity,V.shadowBias=B.bias,V.shadowNormalBias=B.normalBias,V.shadowRadius=B.radius,V.shadowMapSize=B.mapSize,V.shadowCameraNear=B.camera.near,V.shadowCameraFar=B.camera.far,n.pointShadow[p]=V,n.pointShadowMap[p]=O,n.pointShadowMatrix[p]=P.shadow.matrix,b++}n.point[p]=q,p++}else if(P.isHemisphereLight){let q=t.get(P);q.skyColor.copy(P.color).multiplyScalar($),q.groundColor.copy(P.groundColor).multiplyScalar($),n.hemi[S]=q,S++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ae.LTC_FLOAT_1,n.rectAreaLTC2=ae.LTC_FLOAT_2):(n.rectAreaLTC1=ae.LTC_HALF_1,n.rectAreaLTC2=ae.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=g,n.ambient[2]=d;let R=n.hash;(R.sunLength!==u||R.directionalLength!==m||R.pointLength!==p||R.spotLength!==y||R.rectAreaLength!==M||R.hemiLength!==S||R.numSunShadows!==_||R.numDirectionalShadows!==E||R.numPointShadows!==b||R.numSpotShadows!==f||R.numSpotMaps!==x)&&(n.sun.length=u,n.directional.length=m,n.spot.length=y,n.rectArea.length=M,n.point.length=p,n.hemi.length=S,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=f,n.spotShadowMap.length=f,n.spotLightMatrix.length=f+x-C,n.spotLightMap.length=x,n.numSpotLightShadowsWithMaps=C,R.sunLength=u,R.directionalLength=m,R.pointLength=p,R.spotLength=y,R.rectAreaLength=M,R.hemiLength=S,R.numSunShadows=_,R.numDirectionalShadows=E,R.numPointShadows=b,R.numSpotShadows=f,R.numSpotMaps=x,n.version=px++)}function o(h,c){let g=0,d=0,u=0,_=0,v=0,m=0,p=c.matrixWorldInverse;for(let y=0,M=h.length;y<M;y++){let S=h[y];if(S.isSunLight){let E=n.sun[g];E.direction.setFromMatrixPosition(S.matrixWorld),E.direction.transformDirection(p),g++}else if(S.isDirectionalLight){let E=n.directional[d];E.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(p),d++}else if(S.isSpotLight){let E=n.spot[_];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(p),E.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(p),_++}else if(S.isRectAreaLight){let E=n.rectArea[v];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(p),a.identity(),r.copy(S.matrixWorld),r.premultiply(p),a.extractRotation(r),E.halfWidth.set(S.width*.5,0,0),E.halfHeight.set(0,S.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),v++}else if(S.isPointLight){let E=n.point[u];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(p),u++}else if(S.isHemisphereLight){let E=n.hemi[m];E.direction.setFromMatrixPosition(S.matrixWorld),E.direction.transformDirection(p),m++}}}return{setup:l,setupView:o,state:n}}function sd(i){let t=new gx(i),e=[],n=[],s=[];function r(g){c.camera=g,e.length=0,n.length=0,s.length=0}function a(g){g.isLightProbeGrid?s.push(g):e.push(g)}function l(g){n.push(g)}function o(){t.setup(e),s.sort((g,d)=>g.priority-d.priority||g.id-d.id)}function h(g){t.setupView(e,g)}let c={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:c,setupLights:o,setupLightsView:h,pushLight:a,pushShadow:l}}function _x(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),l;return a===void 0?(l=new sd(i),t.set(s,[l])):r>=a.length?(l=new sd(i),a.push(l)):l=a[r],l}function n(){t=new WeakMap}return{get:e,dispose:n}}var xx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,yx=`uniform sampler2D shadow_pass;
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
}`,vx=[new j(1,0,0),new j(-1,0,0),new j(0,1,0),new j(0,-1,0),new j(0,0,1),new j(0,0,-1)],Mx=[new j(0,-1,0),new j(0,-1,0),new j(0,0,1),new j(0,0,-1),new j(0,-1,0),new j(0,-1,0)],rd=new Ve,Ha=new j,Ch=new j;function Sx(i,t,e){let n=new fs,s=new Qt,r=new Qt,a=new We,l=new Zo,o=new Jo,h={},c=e.maxTextureSize,g={[ys]:hn,[hn]:ys,[Xe]:Xe},d=new Ri({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Qt},radius:{value:4}},vertexShader:xx,fragmentShader:yx}),u=d.clone();u.defines.HORIZONTAL_PASS=1;let _=new Je;_.setAttribute("position",new qn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new ye(_,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Us;let p=this.type;this.render=function(b,f,x){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===Yu&&(Te("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Us);let C=i.getRenderTarget(),R=i.getActiveCubeFace(),k=i.getActiveMipmapLevel(),H=i.state;H.setBlending(Fs),H.buffers.depth.getReversed()===!0?H.buffers.color.setClear(0,0,0,0):H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let P=p!==this.type;P&&f.traverse(function(X){X.material&&(Array.isArray(X.material)?X.material.forEach($=>$.needsUpdate=!0):X.material.needsUpdate=!0)});for(let X=0,$=b.length;X<$;X++){let U=b[X],O=U.shadow;if(O===void 0){Te("WebGLShadowMap:",U,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let q=O.getFrameExtents();s.multiply(q),r.copy(O.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/q.x),s.x=r.x*q.x,O.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/q.y),s.y=r.y*q.y,O.mapSize.y=r.y));let B=i.state.buffers.depth.getReversed();if(O.camera._reversedDepth=B,O.map===null||P===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===Ir){if(U.isPointLight){Te("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new $n(s.x,s.y,{format:Ms,type:ui,minFilter:Rn,magFilter:Rn,generateMipmaps:!1}),O.map.texture.name=U.name+".shadowMap",O.map.depthTexture=new Xi(s.x,s.y,In),O.map.depthTexture.name=U.name+".shadowMapDepth",O.map.depthTexture.format=Si,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=en,O.map.depthTexture.magFilter=en}else U.isPointLight?(O.map=new Xa(s.x),O.map.depthTexture=new fa(s.x,hi)):(O.map=new $n(s.x,s.y),O.map.depthTexture=new Xi(s.x,s.y,hi)),O.map.depthTexture.name=U.name+".shadowMap",O.map.depthTexture.format=Si,this.type===Us?(O.map.depthTexture.compareFunction=B?_h:gh,O.map.depthTexture.minFilter=Rn,O.map.depthTexture.magFilter=Rn):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=en,O.map.depthTexture.magFilter=en);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==s.x||O.map.height!==s.y)&&O.map.setSize(s.x,s.y);let V=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();U.isPointLight!==!0&&O.updateMatrices(U,x);let K=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:x.layers;for(let Q=0;Q<V;Q++){let bt=O.getCamera(Q);if(U.isPointLight){let J=O.camera,ht=O.matrix,lt=U.distance||J.far;lt!==J.far&&(J.far=lt,J.updateProjectionMatrix()),Ha.setFromMatrixPosition(U.matrixWorld),J.position.copy(Ha),Ch.copy(J.position),Ch.add(vx[Q]),J.up.copy(Mx[Q]),J.lookAt(Ch),J.updateMatrixWorld(),ht.makeTranslation(-Ha.x,-Ha.y,-Ha.z),rd.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),O._frustum.setFromProjectionMatrix(rd,J.coordinateSystem,J.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)i.setRenderTarget(O.map,Q),i.clear();else{Q===0&&(i.setRenderTarget(O.map),i.clear());let J=O.getViewport(Q);a.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),H.viewport(a)}n=O.getFrustum(Q),S(f,x,bt,U,K,this.type)}O.isPointLightShadow!==!0&&this.type===Ir&&y(O,x),O.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(C,R,k)};function y(b,f){let x=t.update(v);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,u.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),b.mapPass===null?b.mapPass=new $n(s.x,s.y,{format:Ms,type:ui}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),d.uniforms.shadow_pass.value=b.map.depthTexture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(f,null,x,d,v,null),u.uniforms.shadow_pass.value=b.mapPass.texture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(f,null,x,u,v,null)}function M(b,f,x,C){let R=null,k=x.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(k!==void 0)R=k;else if(R=x.isPointLight===!0?o:l,i.localClippingEnabled&&f.clipShadows===!0&&Array.isArray(f.clippingPlanes)&&f.clippingPlanes.length!==0||f.displacementMap&&f.displacementScale!==0||f.alphaMap&&f.alphaTest>0||f.map&&f.alphaTest>0||f.alphaToCoverage===!0){let H=R.uuid,P=f.uuid,X=h[H];X===void 0&&(X={},h[H]=X);let $=X[P];$===void 0&&($=R.clone(),X[P]=$,f.addEventListener("dispose",E)),R=$}if(R.visible=f.visible,R.wireframe=f.wireframe,C===Ir?R.side=f.shadowSide!==null?f.shadowSide:f.side:R.side=f.shadowSide!==null?f.shadowSide:g[f.side],R.alphaMap=f.alphaMap,R.alphaTest=f.alphaToCoverage===!0?.5:f.alphaTest,R.map=f.map,R.clipShadows=f.clipShadows,R.clippingPlanes=f.clippingPlanes,R.clipIntersection=f.clipIntersection,R.displacementMap=f.displacementMap,R.displacementScale=f.displacementScale,R.displacementBias=f.displacementBias,R.wireframeLinewidth=f.wireframeLinewidth,R.linewidth=f.linewidth,x.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let H=i.properties.get(R);H.light=x}return R}function S(b,f,x,C,R,k){if(b.visible===!1)return;if(b.layers.test(R)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&k===Ir)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,b.matrixWorld);let X=t.update(b),$=b.material;if(Array.isArray($)){let U=X.groups;for(let O=0,q=U.length;O<q;O++){let B=U[O],V=$[B.materialIndex];if(V&&V.visible){let K=M(b,V,C,k);b.onBeforeShadow(i,b,f,x,X,K,B),i.renderBufferDirect(x,null,X,K,b,B),b.onAfterShadow(i,b,f,x,X,K,B)}}}else if($.visible){let U=M(b,$,C,k);b.onBeforeShadow(i,b,f,x,X,U,null),i.renderBufferDirect(x,null,X,U,b,null),b.onAfterShadow(i,b,f,x,X,U,null)}}let P=b.children;for(let X=0,$=P.length;X<$;X++)S(P[X],f,x,C,R,k)}function E(b){b.target.removeEventListener("dispose",E);for(let x in h){let C=h[x],R=b.target.uuid;R in C&&(C[R].dispose(),delete C[R])}}}function bx(i,t){function e(){let z=!1,Mt=new We,Dt=null,qt=new We(0,0,0,0);return{setMask:function(ne){Dt!==ne&&!z&&(i.colorMask(ne,ne,ne,ne),Dt=ne)},setLocked:function(ne){z=ne},setClear:function(ne,Kt,me,Lt,pe){pe===!0&&(ne*=Lt,Kt*=Lt,me*=Lt),Mt.set(ne,Kt,me,Lt),qt.equals(Mt)===!1&&(i.clearColor(ne,Kt,me,Lt),qt.copy(Mt))},reset:function(){z=!1,Dt=null,qt.set(-1,0,0,0)}}}function n(){let z=!1,Mt=!1,Dt=null,qt=null,ne=null;return{setReversed:function(Kt){if(Mt!==Kt){let me=t.get("EXT_clip_control");Kt?me.clipControlEXT(me.LOWER_LEFT_EXT,me.ZERO_TO_ONE_EXT):me.clipControlEXT(me.LOWER_LEFT_EXT,me.NEGATIVE_ONE_TO_ONE_EXT),Mt=Kt;let Lt=ne;ne=null,this.setClear(Lt)}},getReversed:function(){return Mt},setTest:function(Kt){Kt?tt(i.DEPTH_TEST):gt(i.DEPTH_TEST)},setMask:function(Kt){Dt!==Kt&&!z&&(i.depthMask(Kt),Dt=Kt)},setFunc:function(Kt){if(Mt&&(Kt=Rf[Kt]),qt!==Kt){switch(Kt){case Io:i.depthFunc(i.NEVER);break;case Po:i.depthFunc(i.ALWAYS);break;case Lo:i.depthFunc(i.LESS);break;case pr:i.depthFunc(i.LEQUAL);break;case Do:i.depthFunc(i.EQUAL);break;case No:i.depthFunc(i.GEQUAL);break;case Uo:i.depthFunc(i.GREATER);break;case Fo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}qt=Kt}},setLocked:function(Kt){z=Kt},setClear:function(Kt){ne!==Kt&&(ne=Kt,Mt&&(Kt=1-Kt),i.clearDepth(Kt))},reset:function(){z=!1,Dt=null,qt=null,ne=null,Mt=!1}}}function s(){let z=!1,Mt=null,Dt=null,qt=null,ne=null,Kt=null,me=null,Lt=null,pe=null;return{setTest:function(le){z||(le?tt(i.STENCIL_TEST):gt(i.STENCIL_TEST))},setMask:function(le){Mt!==le&&!z&&(i.stencilMask(le),Mt=le)},setFunc:function(le,re,Ce){(Dt!==le||qt!==re||ne!==Ce)&&(i.stencilFunc(le,re,Ce),Dt=le,qt=re,ne=Ce)},setOp:function(le,re,Ce){(Kt!==le||me!==re||Lt!==Ce)&&(i.stencilOp(le,re,Ce),Kt=le,me=re,Lt=Ce)},setLocked:function(le){z=le},setClear:function(le){pe!==le&&(i.clearStencil(le),pe=le)},reset:function(){z=!1,Mt=null,Dt=null,qt=null,ne=null,Kt=null,me=null,Lt=null,pe=null}}}let r=new e,a=new n,l=new s,o={},h=new WeakMap,c={},g={},d={},u=new WeakMap,_=[],v=null,m=!1,p=null,y=null,M=null,S=null,E=null,b=null,f=null,x=new fe(0,0,0),C=0,R=!1,k=null,H=null,P=null,X=null,$=null,U=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,q=0,B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(B)[1]),O=q>=1):B.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),O=q>=2);let V=null,K={},Q=i.getParameter(i.SCISSOR_BOX),bt=i.getParameter(i.VIEWPORT),J=new We().fromArray(Q),ht=new We().fromArray(bt);function lt(z,Mt,Dt,qt){let ne=new Uint8Array(4),Kt=i.createTexture();i.bindTexture(z,Kt),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let me=0;me<Dt;me++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(Mt,0,i.RGBA,1,1,qt,0,i.RGBA,i.UNSIGNED_BYTE,ne):i.texImage2D(Mt+me,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ne);return Kt}let Z={};Z[i.TEXTURE_2D]=lt(i.TEXTURE_2D,i.TEXTURE_2D,1),Z[i.TEXTURE_CUBE_MAP]=lt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[i.TEXTURE_2D_ARRAY]=lt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Z[i.TEXTURE_3D]=lt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),l.setClear(0),tt(i.DEPTH_TEST),a.setFunc(pr),oe(!1),Me(Kc),tt(i.CULL_FACE),Ot(Fs);function tt(z){c[z]!==!0&&(i.enable(z),c[z]=!0)}function gt(z){c[z]!==!1&&(i.disable(z),c[z]=!1)}function wt(z,Mt){return z===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===Mt&&d[i.READ_FRAMEBUFFER]===Mt?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Mt),d[i.DRAW_FRAMEBUFFER]=Mt,d[i.READ_FRAMEBUFFER]=Mt,!0):d[z]===Mt?!1:(i.bindFramebuffer(z,Mt),d[z]=Mt,!0)}function W(z){return z===i.FRAMEBUFFER&&(z=i.DRAW_FRAMEBUFFER),d[z]||null}function D(z,Mt){let Dt=_,qt=!1;if(z){Dt=u.get(Mt),Dt===void 0&&(Dt=[],u.set(Mt,Dt));let ne=z.textures;if(Dt.length!==ne.length||Dt[0]!==i.COLOR_ATTACHMENT0){for(let Kt=0,me=ne.length;Kt<me;Kt++)Dt[Kt]=i.COLOR_ATTACHMENT0+Kt;Dt.length=ne.length,qt=!0}}else Dt[0]!==i.BACK&&(Dt[0]=i.BACK,qt=!0);qt&&i.drawBuffers(Dt)}function Y(z){return v!==z?(i.useProgram(z),v=z,!0):!1}let st={[Os]:i.FUNC_ADD,[Zu]:i.FUNC_SUBTRACT,[Ju]:i.FUNC_REVERSE_SUBTRACT};st[Ku]=i.MIN,st[ju]=i.MAX;let Nt={[Qu]:i.ZERO,[tf]:i.ONE,[ef]:i.SRC_COLOR,[th]:i.SRC_ALPHA,[lf]:i.SRC_ALPHA_SATURATE,[af]:i.DST_COLOR,[sf]:i.DST_ALPHA,[nf]:i.ONE_MINUS_SRC_COLOR,[eh]:i.ONE_MINUS_SRC_ALPHA,[of]:i.ONE_MINUS_DST_COLOR,[rf]:i.ONE_MINUS_DST_ALPHA,[cf]:i.CONSTANT_COLOR,[hf]:i.ONE_MINUS_CONSTANT_COLOR,[uf]:i.CONSTANT_ALPHA,[ff]:i.ONE_MINUS_CONSTANT_ALPHA};function Ot(z,Mt,Dt,qt,ne,Kt,me,Lt,pe,le){if(z===Fs){m===!0&&(gt(i.BLEND),m=!1);return}if(m===!1&&(tt(i.BLEND),m=!0),z!==$u){if(z!==p||le!==R){if((y!==Os||E!==Os)&&(i.blendEquation(i.FUNC_ADD),y=Os,E=Os),le)switch(z){case Pr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ci:i.blendFunc(i.ONE,i.ONE);break;case jc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Qc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:we("WebGLState: Invalid blending: ",z);break}else switch(z){case Pr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ci:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case jc:we("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Qc:we("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:we("WebGLState: Invalid blending: ",z);break}M=null,S=null,b=null,f=null,x.set(0,0,0),C=0,p=z,R=le}return}ne=ne||Mt,Kt=Kt||Dt,me=me||qt,(Mt!==y||ne!==E)&&(i.blendEquationSeparate(st[Mt],st[ne]),y=Mt,E=ne),(Dt!==M||qt!==S||Kt!==b||me!==f)&&(i.blendFuncSeparate(Nt[Dt],Nt[qt],Nt[Kt],Nt[me]),M=Dt,S=qt,b=Kt,f=me),(Lt.equals(x)===!1||pe!==C)&&(i.blendColor(Lt.r,Lt.g,Lt.b,pe),x.copy(Lt),C=pe),p=z,R=!1}function Wt(z,Mt){z.side===Xe?gt(i.CULL_FACE):tt(i.CULL_FACE);let Dt=z.side===hn;Mt&&(Dt=!Dt),oe(Dt),z.blending===Pr&&z.transparent===!1?Ot(Fs):Ot(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),a.setFunc(z.depthFunc),a.setTest(z.depthTest),a.setMask(z.depthWrite),r.setMask(z.colorWrite);let qt=z.stencilWrite;l.setTest(qt),qt&&(l.setMask(z.stencilWriteMask),l.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),l.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),_e(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?tt(i.SAMPLE_ALPHA_TO_COVERAGE):gt(i.SAMPLE_ALPHA_TO_COVERAGE)}function oe(z){k!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),k=z)}function Me(z){z!==Xu?(tt(i.CULL_FACE),z!==H&&(z===Kc?i.cullFace(i.BACK):z===qu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):gt(i.CULL_FACE),H=z}function Se(z){z!==P&&(O&&i.lineWidth(z),P=z)}function _e(z,Mt,Dt){z?(tt(i.POLYGON_OFFSET_FILL),(X!==Mt||$!==Dt)&&(X=Mt,$=Dt,a.getReversed()&&(Mt=-Mt,Dt=-Dt),i.polygonOffset(Mt,Dt))):gt(i.POLYGON_OFFSET_FILL)}function Rt(z){z?tt(i.SCISSOR_TEST):gt(i.SCISSOR_TEST)}function zt(z){z===void 0&&(z=i.TEXTURE0+U-1),V!==z&&(i.activeTexture(z),V=z)}function F(z,Mt,Dt){Dt===void 0&&(V===null?Dt=i.TEXTURE0+U-1:Dt=V);let qt=K[Dt];qt===void 0&&(qt={type:void 0,texture:void 0},K[Dt]=qt),(qt.type!==z||qt.texture!==Mt)&&(V!==Dt&&(i.activeTexture(Dt),V=Dt),i.bindTexture(z,Mt||Z[z]),qt.type=z,qt.texture=Mt)}function It(){let z=K[V];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function Ut(){try{i.compressedTexImage2D(...arguments)}catch(z){we("WebGLState:",z)}}function Zt(){try{i.compressedTexImage3D(...arguments)}catch(z){we("WebGLState:",z)}}function St(){try{i.texSubImage2D(...arguments)}catch(z){we("WebGLState:",z)}}function Tt(){try{i.texSubImage3D(...arguments)}catch(z){we("WebGLState:",z)}}function Bt(){try{i.compressedTexSubImage2D(...arguments)}catch(z){we("WebGLState:",z)}}function ee(){try{i.compressedTexSubImage3D(...arguments)}catch(z){we("WebGLState:",z)}}function I(){try{i.texStorage2D(...arguments)}catch(z){we("WebGLState:",z)}}function T(){try{i.texStorage3D(...arguments)}catch(z){we("WebGLState:",z)}}function et(){try{i.texImage2D(...arguments)}catch(z){we("WebGLState:",z)}}function Ct(){try{i.texImage3D(...arguments)}catch(z){we("WebGLState:",z)}}function _t(z){return g[z]!==void 0?g[z]:i.getParameter(z)}function Et(z,Mt){g[z]!==Mt&&(i.pixelStorei(z,Mt),g[z]=Mt)}function Pt(z){J.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),J.copy(z))}function ft(z){ht.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),ht.copy(z))}function vt(z,Mt){let Dt=h.get(Mt);Dt===void 0&&(Dt=new WeakMap,h.set(Mt,Dt));let qt=Dt.get(z);qt===void 0&&(qt=i.getUniformBlockIndex(Mt,z.name),i.uniformBlockBinding(Mt,qt,qt),Dt.set(z,qt))}function Ht(z,Mt,Dt){let ne=h.get(Mt).get(z);o[ne]!==Dt&&(i.bindBufferBase(i.UNIFORM_BUFFER,ne,Dt),o[ne]=Dt)}function Xt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),c={},g={},V=null,K={},d={},o={},u=new WeakMap,_=[],v=null,m=!1,p=null,y=null,M=null,S=null,E=null,b=null,f=null,x=new fe(0,0,0),C=0,R=!1,k=null,H=null,P=null,X=null,$=null,J.set(0,0,i.canvas.width,i.canvas.height),ht.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),l.reset()}return{buffers:{color:r,depth:a,stencil:l},enable:tt,disable:gt,bindFramebuffer:wt,getBoundFramebuffer:W,drawBuffers:D,useProgram:Y,setBlending:Ot,setMaterial:Wt,setFlipSided:oe,setCullFace:Me,setLineWidth:Se,setPolygonOffset:_e,setScissorTest:Rt,activeTexture:zt,bindTexture:F,unbindTexture:It,compressedTexImage2D:Ut,compressedTexImage3D:Zt,texImage2D:et,texImage3D:Ct,pixelStorei:Et,getParameter:_t,updateUBOMapping:vt,uniformBlockBinding:Ht,texStorage2D:I,texStorage3D:T,texSubImage2D:St,texSubImage3D:Tt,compressedTexSubImage2D:Bt,compressedTexSubImage3D:ee,scissor:Pt,viewport:ft,reset:Xt}}function wx(i,t,e,n,s,r,a){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Qt,c=new WeakMap,g=new Set,d,u=new WeakMap,_=new Set,v=new FinalizationRegistry(I=>_.delete(I)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(I,T){return m?new OffscreenCanvas(I,T):aa("canvas")}function y(I,T,et){let Ct=1,_t=ee(I);if((_t.width>et||_t.height>et)&&(Ct=et/Math.max(_t.width,_t.height)),Ct<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let Et=Math.floor(Ct*_t.width),Pt=Math.floor(Ct*_t.height);d===void 0&&(d=p(Et,Pt));let ft=T?p(Et,Pt):d;return ft.width=Et,ft.height=Pt,ft.getContext("2d").drawImage(I,0,0,Et,Pt),Te("WebGLRenderer: Texture has been resized from ("+_t.width+"x"+_t.height+") to ("+Et+"x"+Pt+")."),ft}else return"data"in I&&Te("WebGLRenderer: Image in DataTexture is too big ("+_t.width+"x"+_t.height+")."),I;return I}function M(I){return I.type===In&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function S(I){i.generateMipmap(I)}function E(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(I,T,et,Ct,_t,Et=!1){if(I!==null){if(i[I]!==void 0)return i[I];Te("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Pt;Ct&&(Pt=t.get("EXT_texture_norm16"),Pt||Te("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ft=T;if(T===i.RED&&(et===i.FLOAT&&(ft=i.R32F),et===i.HALF_FLOAT&&(ft=i.R16F),et===i.UNSIGNED_BYTE&&(ft=i.R8),et===i.UNSIGNED_SHORT&&Pt&&(ft=Pt.R16_EXT),et===i.SHORT&&Pt&&(ft=Pt.R16_SNORM_EXT)),T===i.RED_INTEGER&&(et===i.UNSIGNED_BYTE&&(ft=i.R8UI),et===i.UNSIGNED_SHORT&&(ft=i.R16UI),et===i.UNSIGNED_INT&&(ft=i.R32UI),et===i.BYTE&&(ft=i.R8I),et===i.SHORT&&(ft=i.R16I),et===i.INT&&(ft=i.R32I)),T===i.RG&&(et===i.FLOAT&&(ft=i.RG32F),et===i.HALF_FLOAT&&(ft=i.RG16F),et===i.UNSIGNED_BYTE&&(ft=i.RG8),et===i.UNSIGNED_SHORT&&Pt&&(ft=Pt.RG16_EXT),et===i.SHORT&&Pt&&(ft=Pt.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(et===i.UNSIGNED_BYTE&&(ft=i.RG8UI),et===i.UNSIGNED_SHORT&&(ft=i.RG16UI),et===i.UNSIGNED_INT&&(ft=i.RG32UI),et===i.BYTE&&(ft=i.RG8I),et===i.SHORT&&(ft=i.RG16I),et===i.INT&&(ft=i.RG32I)),T===i.RGB_INTEGER&&(et===i.UNSIGNED_BYTE&&(ft=i.RGB8UI),et===i.UNSIGNED_SHORT&&(ft=i.RGB16UI),et===i.UNSIGNED_INT&&(ft=i.RGB32UI),et===i.BYTE&&(ft=i.RGB8I),et===i.SHORT&&(ft=i.RGB16I),et===i.INT&&(ft=i.RGB32I)),T===i.RGBA_INTEGER&&(et===i.UNSIGNED_BYTE&&(ft=i.RGBA8UI),et===i.UNSIGNED_SHORT&&(ft=i.RGBA16UI),et===i.UNSIGNED_INT&&(ft=i.RGBA32UI),et===i.BYTE&&(ft=i.RGBA8I),et===i.SHORT&&(ft=i.RGBA16I),et===i.INT&&(ft=i.RGBA32I)),T===i.RGB&&(et===i.UNSIGNED_SHORT&&Pt&&(ft=Pt.RGB16_EXT),et===i.SHORT&&Pt&&(ft=Pt.RGB16_SNORM_EXT),et===i.UNSIGNED_INT_5_9_9_9_REV&&(ft=i.RGB9_E5),et===i.UNSIGNED_INT_10F_11F_11F_REV&&(ft=i.R11F_G11F_B10F)),T===i.RGBA){let vt=Et?ra:Oe.getTransfer(_t);et===i.FLOAT&&(ft=i.RGBA32F),et===i.HALF_FLOAT&&(ft=i.RGBA16F),et===i.UNSIGNED_BYTE&&(ft=vt===Ge?i.SRGB8_ALPHA8:i.RGBA8),et===i.UNSIGNED_SHORT&&Pt&&(ft=Pt.RGBA16_EXT),et===i.SHORT&&Pt&&(ft=Pt.RGBA16_SNORM_EXT),et===i.UNSIGNED_SHORT_4_4_4_4&&(ft=i.RGBA4),et===i.UNSIGNED_SHORT_5_5_5_1&&(ft=i.RGB5_A1)}return(ft===i.R16F||ft===i.R32F||ft===i.RG16F||ft===i.RG32F||ft===i.RGBA16F||ft===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ft}function f(I,T){let et;return I?T===null||T===hi||T===zs?et=i.DEPTH24_STENCIL8:T===In?et=i.DEPTH32F_STENCIL8:T===Lr&&(et=i.DEPTH24_STENCIL8,Te("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===hi||T===zs?et=i.DEPTH_COMPONENT24:T===In?et=i.DEPTH_COMPONENT32F:T===Lr&&(et=i.DEPTH_COMPONENT16),et}function x(I,T){return M(I)===!0||I.isFramebufferTexture&&I.minFilter!==en&&I.minFilter!==Rn?Math.log2(Math.max(T.width,T.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?T.mipmaps.length:1}function C(I){let T=new WeakRef(I);n.get(I).__ref=T,_.add(T),v.register(I,T,T)}function R(I){let T=n.get(I).__ref;T!==void 0&&(_.delete(T),v.unregister(T))}function k(I){P(I.target)}function H(I){X(I.target)}function P(I){I.removeEventListener("dispose",k),R(I),U(I),I.isVideoTexture&&c.delete(I),I.isHTMLTexture&&g.delete(I)}function X(I){I.removeEventListener("dispose",H),R(I),q(I)}function $(){for(let I of _){let T=I.deref();T!==void 0&&(T.isRenderTarget===!0?X(T):P(T))}_.clear(),g.clear()}function U(I){let T=n.get(I);if(T.__webglInit===void 0)return;let et=I.source,Ct=u.get(et);if(Ct){let _t=Ct[T.__cacheKey];_t.usedTimes--,_t.usedTimes===0&&O(I),Object.keys(Ct).length===0&&u.delete(et)}n.remove(I)}function O(I){let T=n.get(I);i.deleteTexture(T.__webglTexture);let et=I.source,Ct=u.get(et);delete Ct[T.__cacheKey],a.memory.textures--}function q(I){let T=n.get(I);T.__depthDisposeCallback&&T.__depthDisposeCallback();let et=I.depthTexture;if(et&&et.renderTarget===I&&P(et),I.isWebGLCubeRenderTarget)for(let _t=0;_t<6;_t++){if(Array.isArray(T.__webglFramebuffer[_t]))for(let Et=0;Et<T.__webglFramebuffer[_t].length;Et++)i.deleteFramebuffer(T.__webglFramebuffer[_t][Et]);else i.deleteFramebuffer(T.__webglFramebuffer[_t]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[_t])}else{if(Array.isArray(T.__webglFramebuffer))for(let _t=0;_t<T.__webglFramebuffer.length;_t++)i.deleteFramebuffer(T.__webglFramebuffer[_t]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let _t=0;_t<T.__webglColorRenderbuffer.length;_t++)T.__webglColorRenderbuffer[_t]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[_t]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let Ct=I.textures;for(let _t=0,Et=Ct.length;_t<Et;_t++){let Pt=n.get(Ct[_t]);Pt.__webglTexture&&(i.deleteTexture(Pt.__webglTexture),a.memory.textures--),n.remove(Ct[_t])}n.remove(I)}let B=0;function V(){B=0}function K(){return B}function Q(I){B=I}function bt(){let I=B;return I>=s.maxTextures&&Te("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),B+=1,I}function J(I){let T=[];return T.push(I.wrapS),T.push(I.wrapT),T.push(I.wrapR||0),T.push(I.magFilter),T.push(I.minFilter),T.push(I.anisotropy),T.push(I.internalFormat),T.push(I.format),T.push(I.type),T.push(I.generateMipmaps),T.push(I.mipmapsAutoUpdate),T.push(I.premultiplyAlpha),T.push(I.flipY),T.push(I.unpackAlignment),T.push(I.colorSpace),T.join()}function ht(I,T){let et=n.get(I);if(I.isVideoTexture&&Tt(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&et.__version!==I.version){let Ct=I.image;if(Ct===null)Te("WebGLRenderer: Texture marked for update but no image data found.");else if(Ct.complete===!1)Te("WebGLRenderer: Texture marked for update but image is incomplete");else{Ot(et,I,T);return}}else I.isExternalTexture&&(et.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,et.__webglTexture,i.TEXTURE0+T)}function lt(I,T){let et=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&et.__version!==I.version){Ot(et,I,T);return}else I.isExternalTexture&&(et.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,et.__webglTexture,i.TEXTURE0+T)}function Z(I,T){let et=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&et.__version!==I.version){Ot(et,I,T);return}e.bindTexture(i.TEXTURE_3D,et.__webglTexture,i.TEXTURE0+T)}function tt(I,T){let et=n.get(I);if(I.version>0&&et.__version!==I.version){Wt(et,I,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,et.__webglTexture,i.TEXTURE0+T)}let gt={[Vi]:i.REPEAT,[yi]:i.CLAMP_TO_EDGE,[Oo]:i.MIRRORED_REPEAT},wt={[en]:i.NEAREST,[hl]:i.NEAREST_MIPMAP_NEAREST,[ch]:i.NEAREST_MIPMAP_LINEAR,[Rn]:i.LINEAR,[mf]:i.LINEAR_MIPMAP_NEAREST,[Bs]:i.LINEAR_MIPMAP_LINEAR},W={[yf]:i.NEVER,[xh]:i.ALWAYS,[vf]:i.LESS,[gh]:i.LEQUAL,[Mf]:i.EQUAL,[_h]:i.GEQUAL,[Sf]:i.GREATER,[bf]:i.NOTEQUAL};function D(I,T){let et=T.magFilter,Ct=T.minFilter;if(T.type===In&&T.format!==Si&&T.format!==Ii&&t.has("OES_texture_float_linear")===!1&&((et!==en||Ct!==en&&Ct!==hl)&&vi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),et=en,Ct=Ct!==en&&Ct!==Rn&&T.mipmaps.length>0?hl:en),i.texParameteri(I,i.TEXTURE_WRAP_S,gt[T.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,gt[T.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,gt[T.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,wt[et]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,wt[Ct]),T.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,W[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===en||T.minFilter!==ch&&T.minFilter!==Bs||T.type===In&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let _t=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,_t.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function Y(I,T){let et=!1;I.__webglInit===void 0&&(I.__webglInit=!0,T.addEventListener("dispose",k),C(T));let Ct=T.source,_t=u.get(Ct);_t===void 0&&(_t={},u.set(Ct,_t));let Et=J(T);if(Et!==I.__cacheKey){_t[Et]===void 0&&(_t[Et]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,et=!0),_t[Et].usedTimes++;let Pt=_t[I.__cacheKey];Pt!==void 0&&(_t[I.__cacheKey].usedTimes--,Pt.usedTimes===0&&O(T)),I.__cacheKey=Et,I.__webglTexture=_t[Et].texture}return et}function st(I,T,et){return Math.floor(Math.floor(I/et)/T)}function Nt(I,T,et,Ct){let Et=I.updateRanges;if(Et.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,et,Ct,T.data);else{Et.sort((Xt,z)=>Xt.start-z.start);let Pt=0;for(let Xt=1;Xt<Et.length;Xt++){let z=Et[Pt],Mt=Et[Xt],Dt=z.start+z.count,qt=st(Mt.start,T.width,4),ne=st(z.start,T.width,4);Mt.start<=Dt+1&&qt===ne&&st(Mt.start+Mt.count-1,T.width,4)===qt?z.count=Math.max(z.count,Mt.start+Mt.count-z.start):(++Pt,Et[Pt]=Mt)}Et.length=Pt+1;let ft=e.getParameter(i.UNPACK_ROW_LENGTH),vt=e.getParameter(i.UNPACK_SKIP_PIXELS),Ht=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let Xt=0,z=Et.length;Xt<z;Xt++){let Mt=Et[Xt],Dt=Math.floor(Mt.start/4),qt=Math.ceil(Mt.count/4),ne=Dt%T.width,Kt=Math.floor(Dt/T.width),me=qt,Lt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,ne),e.pixelStorei(i.UNPACK_SKIP_ROWS,Kt),e.texSubImage2D(i.TEXTURE_2D,0,ne,Kt,me,Lt,et,Ct,T.data)}I.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,ft),e.pixelStorei(i.UNPACK_SKIP_PIXELS,vt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Ht)}}function Ot(I,T,et){let Ct=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(Ct=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(Ct=i.TEXTURE_3D);let _t=Y(I,T),Et=T.source;e.bindTexture(Ct,I.__webglTexture,i.TEXTURE0+et);let Pt=n.get(Et);if(Et.version!==Pt.__version||_t===!0){if(e.activeTexture(i.TEXTURE0+et),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let Lt=Oe.getPrimaries(Oe.workingColorSpace),pe=T.colorSpace===$i?null:Oe.getPrimaries(T.colorSpace),le=T.colorSpace===$i||Lt===pe?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,le)}e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let vt=y(T.image,!1,s.maxTextureSize);vt=Bt(T,vt);let Ht=r.convert(T.format,T.colorSpace),Xt=r.convert(T.type),z=b(T.internalFormat,Ht,Xt,T.normalized,T.colorSpace,T.isVideoTexture);D(Ct,T);let Mt,Dt=T.mipmaps,qt=T.isVideoTexture!==!0,ne=Pt.__version===void 0||_t===!0,Kt=Et.dataReady,me=x(T,vt);if(T.isDepthTexture)z=f(T.format===Ii,T.type),ne&&(qt?e.texStorage2D(i.TEXTURE_2D,1,z,vt.width,vt.height):e.texImage2D(i.TEXTURE_2D,0,z,vt.width,vt.height,0,Ht,Xt,null));else if(T.isDataTexture)if(Dt.length>0){qt&&ne&&e.texStorage2D(i.TEXTURE_2D,me,z,Dt[0].width,Dt[0].height);for(let Lt=0,pe=Dt.length;Lt<pe;Lt++)Mt=Dt[Lt],qt?Kt&&e.texSubImage2D(i.TEXTURE_2D,Lt,0,0,Mt.width,Mt.height,Ht,Xt,Mt.data):e.texImage2D(i.TEXTURE_2D,Lt,z,Mt.width,Mt.height,0,Ht,Xt,Mt.data);T.generateMipmaps=!1}else qt?(ne&&e.texStorage2D(i.TEXTURE_2D,me,z,vt.width,vt.height),Kt&&Nt(T,vt,Ht,Xt)):e.texImage2D(i.TEXTURE_2D,0,z,vt.width,vt.height,0,Ht,Xt,vt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){qt&&ne&&e.texStorage3D(i.TEXTURE_2D_ARRAY,me,z,Dt[0].width,Dt[0].height,vt.depth);for(let Lt=0,pe=Dt.length;Lt<pe;Lt++)if(Mt=Dt[Lt],T.format!==fi)if(Ht!==null)if(qt){if(Kt)if(T.layerUpdates.size>0){let le=Ah(Mt.width,Mt.height,T.format,T.type);for(let re of T.layerUpdates){let Ce=Mt.data.subarray(re*le/Mt.data.BYTES_PER_ELEMENT,(re+1)*le/Mt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Lt,0,0,re,Mt.width,Mt.height,1,Ht,Ce)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Lt,0,0,0,Mt.width,Mt.height,vt.depth,Ht,Mt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Lt,z,Mt.width,Mt.height,vt.depth,0,Mt.data,0,0);else Te("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else qt?Kt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Lt,0,0,0,Mt.width,Mt.height,vt.depth,Ht,Xt,Mt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Lt,z,Mt.width,Mt.height,vt.depth,0,Ht,Xt,Mt.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{qt&&ne&&e.texStorage2D(i.TEXTURE_2D,me,z,Dt[0].width,Dt[0].height);for(let Lt=0,pe=Dt.length;Lt<pe;Lt++)Mt=Dt[Lt],T.format!==fi?Ht!==null?qt?Kt&&e.compressedTexSubImage2D(i.TEXTURE_2D,Lt,0,0,Mt.width,Mt.height,Ht,Mt.data):e.compressedTexImage2D(i.TEXTURE_2D,Lt,z,Mt.width,Mt.height,0,Mt.data):Te("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):qt?Kt&&e.texSubImage2D(i.TEXTURE_2D,Lt,0,0,Mt.width,Mt.height,Ht,Xt,Mt.data):e.texImage2D(i.TEXTURE_2D,Lt,z,Mt.width,Mt.height,0,Ht,Xt,Mt.data)}else if(T.isDataArrayTexture)if(qt){if(ne&&e.texStorage3D(i.TEXTURE_2D_ARRAY,me,z,vt.width,vt.height,vt.depth),Kt)if(T.layerUpdates.size>0){let Lt=Ah(vt.width,vt.height,T.format,T.type);for(let pe of T.layerUpdates){let le=vt.data.subarray(pe*Lt/vt.data.BYTES_PER_ELEMENT,(pe+1)*Lt/vt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,pe,vt.width,vt.height,1,Ht,Xt,le)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,vt.width,vt.height,vt.depth,Ht,Xt,vt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,z,vt.width,vt.height,vt.depth,0,Ht,Xt,vt.data);else if(T.isData3DTexture)qt?(ne&&e.texStorage3D(i.TEXTURE_3D,me,z,vt.width,vt.height,vt.depth),Kt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,vt.width,vt.height,vt.depth,Ht,Xt,vt.data)):e.texImage3D(i.TEXTURE_3D,0,z,vt.width,vt.height,vt.depth,0,Ht,Xt,vt.data);else if(T.isFramebufferTexture){if(ne)if(qt)e.texStorage2D(i.TEXTURE_2D,me,z,vt.width,vt.height);else{let Lt=vt.width,pe=vt.height;for(let le=0;le<me;le++)e.texImage2D(i.TEXTURE_2D,le,z,Lt,pe,0,Ht,Xt,null),Lt>>=1,pe>>=1}}else if(T.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let Lt=i.canvas;if(Lt.getAttribute("content")!=="drawable"&&Lt.setAttribute("content","drawable"),vt.hasAttribute("drawable")||vt.setAttribute("drawable",""),vt.parentNode!==Lt){Lt.appendChild(vt),g.add(T),Lt.onpaint=Ce=>{let qe=Ce.changedElements;for(let pn of g)qe.includes(pn.image)&&(pn.needsUpdate=!0)},Lt.requestPaint();return}let pe;try{pe=Lt.getElementImageDefaultSize(vt)}catch(Ce){if(Ce.name!=="InvalidStateError")throw Ce;Lt.requestPaint();return}let le=Math.ceil(pe.width),re=Math.ceil(pe.height);if(le===0||re===0)return;(ne||I.__width!==le||I.__height!==re)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,le,re,0,i.RGBA,i.UNSIGNED_BYTE,null),I.__width=le,I.__height=re),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,vt,{width:le,height:re}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Dt.length>0){if(qt&&ne){let Lt=ee(Dt[0]);e.texStorage2D(i.TEXTURE_2D,me,z,Lt.width,Lt.height)}for(let Lt=0,pe=Dt.length;Lt<pe;Lt++)Mt=Dt[Lt],qt?Kt&&e.texSubImage2D(i.TEXTURE_2D,Lt,0,0,Ht,Xt,Mt):e.texImage2D(i.TEXTURE_2D,Lt,z,Ht,Xt,Mt);T.generateMipmaps=!1}else if(qt){if(ne){let Lt=ee(vt);e.texStorage2D(i.TEXTURE_2D,me,z,Lt.width,Lt.height)}Kt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Ht,Xt,vt)}else e.texImage2D(i.TEXTURE_2D,0,z,Ht,Xt,vt);M(T)&&T.mipmapsAutoUpdate===!0&&S(Ct),Pt.__version=Et.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function Wt(I,T,et){if(T.image.length!==6)return;let Ct=Y(I,T),_t=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+et);let Et=n.get(_t);if(_t.version!==Et.__version||Ct===!0){e.activeTexture(i.TEXTURE0+et);let Pt=Oe.getPrimaries(Oe.workingColorSpace),ft=T.colorSpace===$i?null:Oe.getPrimaries(T.colorSpace),vt=T.colorSpace===$i||Pt===ft?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,vt);let Ht=T.isCompressedTexture||T.image[0].isCompressedTexture,Xt=T.image[0]&&T.image[0].isDataTexture,z=[];for(let re=0;re<6;re++)!Ht&&!Xt?z[re]=y(T.image[re],!0,s.maxCubemapSize):z[re]=Xt?T.image[re].image:T.image[re],z[re]=Bt(T,z[re]);let Mt=z[0],Dt=r.convert(T.format,T.colorSpace),qt=r.convert(T.type),ne=b(T.internalFormat,Dt,qt,T.normalized,T.colorSpace),Kt=T.isVideoTexture!==!0,me=Et.__version===void 0||Ct===!0,Lt=_t.dataReady,pe=x(T,Mt);D(i.TEXTURE_CUBE_MAP,T);let le;if(T.isDepthTexture){if(ne=f(T.format===Ii,T.type),me)if(Kt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,ne,Mt.width,Mt.height);else for(let re=0;re<6;re++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,ne,Mt.width,Mt.height,0,Dt,qt,null)}else if(Ht){Kt&&me&&e.texStorage2D(i.TEXTURE_CUBE_MAP,pe,ne,Mt.width,Mt.height);for(let re=0;re<6;re++){le=z[re].mipmaps;for(let Ce=0;Ce<le.length;Ce++){let qe=le[Ce];T.format!==fi?Dt!==null?Kt?Lt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ce,0,0,qe.width,qe.height,Dt,qe.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ce,ne,qe.width,qe.height,0,qe.data):Te("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Kt?Lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ce,0,0,qe.width,qe.height,Dt,qt,qe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ce,ne,qe.width,qe.height,0,Dt,qt,qe.data)}}}else{if(le=T.mipmaps,Kt&&me){le.length>0&&pe++;let re=ee(z[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,pe,ne,re.width,re.height)}for(let re=0;re<6;re++)if(Xt){Kt?Lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,z[re].width,z[re].height,Dt,qt,z[re].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,ne,z[re].width,z[re].height,0,Dt,qt,z[re].data);for(let Ce=0;Ce<le.length;Ce++){let pn=le[Ce].image[re].image;Kt?Lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ce+1,0,0,pn.width,pn.height,Dt,qt,pn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ce+1,ne,pn.width,pn.height,0,Dt,qt,pn.data)}}else{Kt?Lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,Dt,qt,z[re]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,ne,Dt,qt,z[re]);for(let Ce=0;Ce<le.length;Ce++){let qe=le[Ce];Kt?Lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ce+1,0,0,Dt,qt,qe.image[re]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ce+1,ne,Dt,qt,qe.image[re])}}}M(T)&&T.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),Et.__version=_t.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function oe(I,T,et,Ct,_t,Et){let Pt=r.convert(et.format,et.colorSpace),ft=r.convert(et.type),vt=b(et.internalFormat,Pt,ft,et.normalized,et.colorSpace),Ht=n.get(T),Xt=n.get(et);if(Xt.__renderTarget=T,!Ht.__hasExternalTextures){let z=Math.max(1,T.width>>Et),Mt=Math.max(1,T.height>>Et);_t===i.TEXTURE_3D||_t===i.TEXTURE_2D_ARRAY?e.texImage3D(_t,Et,vt,z,Mt,T.depth,0,Pt,ft,null):e.texImage2D(_t,Et,vt,z,Mt,0,Pt,ft,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),St(T)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ct,_t,Xt.__webglTexture,0,Zt(T)):(_t===i.TEXTURE_2D||_t>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&_t<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Ct,_t,Xt.__webglTexture,Et),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Me(I,T,et){if(i.bindRenderbuffer(i.RENDERBUFFER,I),T.depthBuffer){let Ct=T.depthTexture,_t=Ct&&Ct.isDepthTexture?Ct.type:null,Et=f(T.stencilBuffer,_t),Pt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;St(T)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Zt(T),Et,T.width,T.height):et?i.renderbufferStorageMultisample(i.RENDERBUFFER,Zt(T),Et,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,Et,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Pt,i.RENDERBUFFER,I)}else{let Ct=T.textures;for(let _t=0;_t<Ct.length;_t++){let Et=Ct[_t],Pt=r.convert(Et.format,Et.colorSpace),ft=r.convert(Et.type),vt=b(Et.internalFormat,Pt,ft,Et.normalized,Et.colorSpace);St(T)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Zt(T),vt,T.width,T.height):et?i.renderbufferStorageMultisample(i.RENDERBUFFER,Zt(T),vt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,vt,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Se(I,T,et){let Ct=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let _t=n.get(T.depthTexture);_t.__renderTarget=T;let Et=Ct?T.depthTexture.image[0]:T.depthTexture.image;(!_t.__webglTexture||Et.width!==T.width||Et.height!==T.height)&&(Et.width=T.width,Et.height=T.height,T.depthTexture.needsUpdate=!0),Ct?tt(T.depthTexture,0):ht(T.depthTexture,0);let Pt=_t.__webglTexture,ft=Zt(T),vt=Ct?i.TEXTURE_CUBE_MAP_POSITIVE_X+et:i.TEXTURE_2D,Ht=T.depthTexture.format===Ii?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===Si)St(T)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ht,vt,Pt,0,ft):i.framebufferTexture2D(i.FRAMEBUFFER,Ht,vt,Pt,0);else if(T.depthTexture.format===Ii)St(T)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ht,vt,Pt,0,ft):i.framebufferTexture2D(i.FRAMEBUFFER,Ht,vt,Pt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function _e(I){let T=n.get(I),et=I.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==I.depthTexture){let Ct=I.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),Ct){let _t=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,Ct.removeEventListener("dispose",_t)};Ct.addEventListener("dispose",_t),T.__depthDisposeCallback=_t}T.__boundDepthTexture=Ct}if(I.depthTexture&&!T.__autoAllocateDepthBuffer)if(et)for(let Ct=0;Ct<6;Ct++)Se(T.__webglFramebuffer[Ct],I,Ct);else I.texture.mipmaps.length>0?Se(T.__webglFramebuffer[0],I,0):Se(T.__webglFramebuffer,I,0);else if(et){T.__webglDepthbuffer=[];for(let Ct=0;Ct<6;Ct++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[Ct]),T.__webglDepthbuffer[Ct]===void 0)T.__webglDepthbuffer[Ct]=i.createRenderbuffer(),Me(T.__webglDepthbuffer[Ct],I,!1);else{let _t=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Et=T.__webglDepthbuffer[Ct];i.bindRenderbuffer(i.RENDERBUFFER,Et),i.framebufferRenderbuffer(i.FRAMEBUFFER,_t,i.RENDERBUFFER,Et)}}else if(I.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),Me(T.__webglDepthbuffer,I,!1);else{let _t=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Et=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Et),i.framebufferRenderbuffer(i.FRAMEBUFFER,_t,i.RENDERBUFFER,Et)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Rt(I,T,et){let Ct=n.get(I);T!==void 0&&oe(Ct.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),et!==void 0&&_e(I)}function zt(I){let T=I.texture,et=n.get(I),Ct=n.get(T);I.addEventListener("dispose",H),C(I);let _t=I.textures,Et=I.isWebGLCubeRenderTarget===!0,Pt=_t.length>1;if(Pt||(Ct.__webglTexture===void 0&&(Ct.__webglTexture=i.createTexture()),Ct.__version=T.version,a.memory.textures++),Et){et.__webglFramebuffer=[];for(let ft=0;ft<6;ft++)if(T.mipmaps.length>0){et.__webglFramebuffer[ft]=[];for(let vt=0;vt<T.mipmaps.length;vt++)et.__webglFramebuffer[ft][vt]=i.createFramebuffer()}else et.__webglFramebuffer[ft]=i.createFramebuffer()}else{if(T.mipmaps.length>0){et.__webglFramebuffer=[];for(let ft=0;ft<T.mipmaps.length;ft++)et.__webglFramebuffer[ft]=i.createFramebuffer()}else et.__webglFramebuffer=i.createFramebuffer();if(Pt)for(let ft=0,vt=_t.length;ft<vt;ft++){let Ht=n.get(_t[ft]);Ht.__webglTexture===void 0&&(Ht.__webglTexture=i.createTexture(),a.memory.textures++)}if(I.samples>0&&St(I)===!1){et.__webglMultisampledFramebuffer=i.createFramebuffer(),et.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,et.__webglMultisampledFramebuffer);for(let ft=0;ft<_t.length;ft++){let vt=_t[ft];et.__webglColorRenderbuffer[ft]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,et.__webglColorRenderbuffer[ft]);let Ht=r.convert(vt.format,vt.colorSpace),Xt=r.convert(vt.type),z=b(vt.internalFormat,Ht,Xt,vt.normalized,vt.colorSpace,I.isXRRenderTarget===!0),Mt=Zt(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,Mt,z,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,et.__webglColorRenderbuffer[ft])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(et.__webglDepthRenderbuffer=i.createRenderbuffer(),Me(et.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Et){e.bindTexture(i.TEXTURE_CUBE_MAP,Ct.__webglTexture),D(i.TEXTURE_CUBE_MAP,T);for(let ft=0;ft<6;ft++)if(T.mipmaps.length>0)for(let vt=0;vt<T.mipmaps.length;vt++)oe(et.__webglFramebuffer[ft][vt],I,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,vt);else oe(et.__webglFramebuffer[ft],I,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0);M(T)?S(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(Pt){for(let ft=0,vt=_t.length;ft<vt;ft++){let Ht=_t[ft],Xt=n.get(Ht),z=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(z=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(z,Xt.__webglTexture),D(z,Ht),oe(et.__webglFramebuffer,I,Ht,i.COLOR_ATTACHMENT0+ft,z,0),M(Ht)&&S(z)}e.unbindTexture()}else{let ft=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ft=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ft,Ct.__webglTexture),D(ft,T),T.mipmaps.length>0)for(let vt=0;vt<T.mipmaps.length;vt++)oe(et.__webglFramebuffer[vt],I,T,i.COLOR_ATTACHMENT0,ft,vt);else oe(et.__webglFramebuffer,I,T,i.COLOR_ATTACHMENT0,ft,0);M(T)?S(ft):T.mipmaps.length>0&&i.texParameteri(ft,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}I.depthBuffer&&_e(I)}function F(I){let T=I.textures;for(let et=0,Ct=T.length;et<Ct;et++){let _t=T[et];if(M(_t)&&_t.mipmapsAutoUpdate===!0){let Et=E(I),Pt=n.get(_t).__webglTexture;e.bindTexture(Et,Pt),S(Et),e.unbindTexture()}}}let It=[];function Ut(I){if(I.samples>0){if(St(I)===!1){let T=I.textures,et=I.width,Ct=I.height,_t=i.COLOR_BUFFER_BIT,Et=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pt=n.get(I),ft=T.length>1;if(ft)for(let Ht=0;Ht<T.length;Ht++)e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ht,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ht,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer);for(let Ht=0;Ht<T.length;Ht++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(_t|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(_t|=i.STENCIL_BUFFER_BIT)),ft){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Pt.__webglColorRenderbuffer[Ht]);let Xt=n.get(T[Ht]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Xt,0)}i.blitFramebuffer(0,0,et,Ct,0,0,et,Ct,_t,i.NEAREST),o===!0&&(It.length=0,It.push(i.COLOR_ATTACHMENT0+Ht),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&It.push(Et),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,It))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ft)for(let Ht=0;Ht<T.length;Ht++){e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ht,i.RENDERBUFFER,Pt.__webglColorRenderbuffer[Ht]);let Xt=n.get(T[Ht]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ht,i.TEXTURE_2D,Xt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&o){let T=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function Zt(I){return Math.min(s.maxSamples,I.samples)}function St(I){let T=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Tt(I){let T=a.render.frame;c.get(I)!==T&&(c.set(I,T),I.update())}function Bt(I,T){let et=I.colorSpace,Ct=I.format,_t=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||et!==sa&&et!==$i&&(Oe.getTransfer(et)===Ge?(Ct!==fi||_t!==Un)&&Te("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):we("WebGLTextures: Unsupported texture color space:",et)),T}function ee(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(h.width=I.naturalWidth||I.width,h.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(h.width=I.displayWidth,h.height=I.displayHeight):(h.width=I.width,h.height=I.height),h}this.allocateTextureUnit=bt,this.resetTextureUnits=V,this.getTextureUnits=K,this.setTextureUnits=Q,this.setTexture2D=ht,this.setTexture2DArray=lt,this.setTexture3D=Z,this.setTextureCube=tt,this.rebindTextures=Rt,this.setupRenderTarget=zt,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=Ut,this.setupDepthRenderbuffer=_e,this.setupFrameBufferTexture=oe,this.useMultisampledRTT=St,this.dispose=$}function Tx(i,t){function e(n,s=$i){let r,a=Oe.getTransfer(s);if(n===Un)return i.UNSIGNED_BYTE;if(n===fl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===dl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===fh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===dh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===hh)return i.BYTE;if(n===uh)return i.SHORT;if(n===Lr)return i.UNSIGNED_SHORT;if(n===ul)return i.INT;if(n===hi)return i.UNSIGNED_INT;if(n===In)return i.FLOAT;if(n===ui)return i.HALF_FLOAT;if(n===ph)return i.ALPHA;if(n===mh)return i.RGB;if(n===fi)return i.RGBA;if(n===Si)return i.DEPTH_COMPONENT;if(n===Ii)return i.DEPTH_STENCIL;if(n===pl)return i.RED;if(n===ml)return i.RED_INTEGER;if(n===Ms)return i.RG;if(n===gl)return i.RG_INTEGER;if(n===_l)return i.RGBA_INTEGER;if(n===Ua||n===Fa||n===Oa||n===Ba)if(a===Ge)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ua)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ua)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Fa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Oa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ba)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===xl||n===yl||n===vl||n===Ml)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===xl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===yl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===vl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ml)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Sl||n===bl||n===wl||n===Tl||n===El||n===za||n===Al)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Sl||n===bl)return a===Ge?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===wl)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Tl)return r.COMPRESSED_R11_EAC;if(n===El)return r.COMPRESSED_SIGNED_R11_EAC;if(n===za)return r.COMPRESSED_RG11_EAC;if(n===Al)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Rl||n===Cl||n===Il||n===Pl||n===Ll||n===Dl||n===Nl||n===Ul||n===Fl||n===Ol||n===Bl||n===zl||n===kl||n===Gl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Rl)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Cl)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Il)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Pl)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ll)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Dl)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Nl)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ul)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Fl)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ol)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Bl)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===zl)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===kl)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Gl)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Vl||n===Hl||n===Wl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Vl)return a===Ge?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Hl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Wl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Xl||n===ql||n===ka||n===Yl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Xl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ql)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ka)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Yl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===zs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Ex=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ax=`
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

}`,Oh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new da(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ri({vertexShader:Ex,fragmentShader:Ax,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ye(new Jn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Bh=class extends li{constructor(t,e){super();let n=this,s=null,r=1,a=null,l="local-floor",o=1,h=null,c=null,g=null,d=null,u=null,_=null,v=typeof XRWebGLBinding<"u",m=new Oh,p={},y=e.getContextAttributes(),M=null,S=null,E=[],b=[],f=new Qt,x=null,C=null,R=new An;R.viewport=new We;let k=new An;k.viewport=new We;let H=[R,k],P=new ll,X=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let ht=E[J];return ht===void 0&&(ht=new vr,E[J]=ht),ht.getTargetRaySpace()},this.getControllerGrip=function(J){let ht=E[J];return ht===void 0&&(ht=new vr,E[J]=ht),ht.getGripSpace()},this.getHand=function(J){let ht=E[J];return ht===void 0&&(ht=new vr,E[J]=ht),ht.getHandSpace()};function U(J){let ht=b.indexOf(J.inputSource);if(ht===-1)return;let lt=E[ht];lt!==void 0&&(lt.update(J.inputSource,J.frame,h||a),lt.dispatchEvent({type:J.type,data:J.inputSource}))}function O(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",q);for(let J=0;J<E.length;J++){let ht=b[J];ht!==null&&(b[J]=null,E[J].disconnect(ht))}X=null,$=null,m.reset();for(let J in p)delete p[J];if(t.setRenderTarget(M),u=null,d=null,g=null,s=null,S=null,bt.stop(),n.isPresenting=!1,t.setPixelRatio(x),t.setSize(f.width,f.height,!1),C!==null){let J=C.camera;J.fov=C.fov,J.zoom=C.zoom,J.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&Te("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){l=J,n.isPresenting===!0&&Te("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(J){h=J},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return g===null&&v&&(g=new XRWebGLBinding(s,e)),g},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",O),s.addEventListener("inputsourceschange",q),y.xrCompatible!==!0&&await e.makeXRCompatible(),x=t.getPixelRatio(),t.getSize(f),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let lt=null,Z=null,tt=null;y.depth&&(tt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,lt=y.stencil?Ii:Si,Z=y.stencil?zs:hi);let gt={colorFormat:e.RGBA8,depthFormat:tt,scaleFactor:r};g=this.getBinding(),d=g.createProjectionLayer(gt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),S=new $n(d.textureWidth,d.textureHeight,{format:fi,type:Un,depthTexture:new Xi(d.textureWidth,d.textureHeight,Z,void 0,void 0,void 0,void 0,void 0,void 0,lt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let lt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,lt),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),S=new $n(u.framebufferWidth,u.framebufferHeight,{format:fi,type:Un,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(o),h=null,a=await s.requestReferenceSpace(l),bt.setContext(s),bt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function q(J){for(let ht=0;ht<J.removed.length;ht++){let lt=J.removed[ht],Z=b.indexOf(lt);Z>=0&&(b[Z]=null,E[Z].disconnect(lt))}for(let ht=0;ht<J.added.length;ht++){let lt=J.added[ht],Z=b.indexOf(lt);if(Z===-1){for(let gt=0;gt<E.length;gt++)if(gt>=b.length){b.push(lt),Z=gt;break}else if(b[gt]===null){b[gt]=lt,Z=gt;break}if(Z===-1)break}let tt=E[Z];tt&&tt.connect(lt)}}function B(J,ht){ht===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(ht.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let ht=J.near,lt=J.far;m.texture!==null&&(m.depthNear>0&&(ht=m.depthNear),m.depthFar>0&&(lt=m.depthFar)),P.near=k.near=R.near=ht,P.far=k.far=R.far=lt,(X!==P.near||$!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),X=P.near,$=P.far),P.layers.mask=J.layers.mask|6,R.layers.mask=P.layers.mask&-5,k.layers.mask=P.layers.mask&-3;let Z=J.parent,tt=P.cameras;B(P,Z);for(let gt=0;gt<tt.length;gt++)B(tt[gt],Z);P.projectionMatrix.copy(R.projectionMatrix),P.projectionMatrixInverse.copy(R.projectionMatrixInverse),C===null&&J.isPerspectiveCamera&&(C={camera:J,fov:J.fov,zoom:J.zoom}),V(J,P,Z)};function V(J,ht,lt){lt===null?J.matrix.copy(ht.matrixWorld):(J.matrix.copy(lt.matrixWorld),J.matrix.invert(),J.matrix.multiply(ht.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(ht.projectionMatrix),J.projectionMatrixInverse.copy(ht.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=_r*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(d===null&&u===null))return o},this.setFoveation=function(J){o=J,d!==null&&(d.fixedFoveation=J),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=J)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(P)},this.getCameraTexture=function(J){return p[J]};let K=null;function Q(J,ht){if(c=ht.getViewerPose(h||a),_=ht,c!==null){let lt=c.views;u!==null&&(t.setRenderTargetFramebuffer(S,u.framebuffer),t.setRenderTarget(S));let Z=!1;lt.length!==P.cameras.length&&(P.cameras.length=0,Z=!0);for(let W=0;W<lt.length;W++){let D=lt[W],Y=null;if(u!==null)Y=u.getViewport(D);else{let Nt=g.getViewSubImage(d,D);Y=Nt.viewport,W===0&&(t.setRenderTargetTextures(S,Nt.colorTexture,Nt.depthStencilTexture),t.setRenderTarget(S))}let st=H[W];st===void 0&&(st=new An,st.layers.enable(W),st.viewport=new We,H[W]=st),st.matrix.fromArray(D.transform.matrix),st.matrix.decompose(st.position,st.quaternion,st.scale),st.projectionMatrix.fromArray(D.projectionMatrix),st.projectionMatrixInverse.copy(st.projectionMatrix).invert(),st.viewport.set(Y.x,Y.y,Y.width,Y.height),W===0&&(P.matrix.copy(st.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Z===!0&&P.cameras.push(st)}let tt=s.enabledFeatures;if(tt&&tt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){g=n.getBinding();let W=g.getDepthInformation(lt[0]);W&&W.isValid&&W.texture&&m.init(W,s.renderState)}if(tt&&tt.includes("camera-access")&&v){t.state.unbindTexture(),g=n.getBinding();for(let W=0;W<lt.length;W++){let D=lt[W].camera;if(D){let Y=p[D];Y||(Y=new da,p[D]=Y);let st=g.getCameraImage(D);Y.sourceTexture=st}}}}for(let lt=0;lt<E.length;lt++){let Z=b[lt],tt=E[lt];Z!==null&&tt!==void 0&&tt.update(Z,ht,h||a)}K&&K(J,ht),ht.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ht}),_=null}let bt=new ad;bt.setAnimationLoop(Q),this.setAnimationLoop=function(J){K=J},this.dispose=function(){}}},Rx=new Ve,gd=new Ie;gd.set(-1,0,0,0,1,0,0,0,1);function Cx(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,wh(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,y,M,S){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),g(m,p)):p.isMeshPhongMaterial?(r(m,p),c(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&u(m,p,S)):p.isMeshMatcapMaterial?(r(m,p),_(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&l(m,p)):p.isPointsMaterial?o(m,p,y,M):p.isSpriteMaterial?h(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===hn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===hn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let y=t.get(p),M=y.envMap,S=y.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(Rx.makeRotationFromEuler(S)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(gd),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function l(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function o(m,p,y,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=M*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function g(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function u(m,p,y){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===hn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){let y=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Ix(i,t,e,n){let s={},r={};function a(y,M){let S=M.program;n.uniformBlockBinding(y,S,s[y.id])}function l(y,M){let S=s[y.id];S===void 0&&(_(y),S=o(y),s[y.id]=S,y.addEventListener("dispose",m));let E=M.program;n.updateUBOMapping(y,E);let b=t.render.frame;r[y.id]!==b&&(h(y),r[y.id]=b)}function o(y){let M=i.createBuffer(),S=y.__size,E=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,S,E),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function h(y){let M=s[y.id],S=y.uniforms,E=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let b=0,f=S.length;b<f;b++){let x=S[b];if(Array.isArray(x))for(let C=0,R=x.length;C<R;C++)c(x[C],b,C,E);else c(x,b,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function c(y,M,S,E){if(d(y,M,S,E)===!0){let b=y.__offset,f=y.value;if(Array.isArray(f)){let x=0;for(let C=0;C<f.length;C++){let R=f[C],k=v(R,!0);g(R,y.__data,x),x+=k.storage/Float32Array.BYTES_PER_ELEMENT}}else g(f,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,y.__data)}}function g(y,M,S){typeof y=="number"||typeof y=="boolean"?M[S]=y:y.isMatrix3?(M[S]=y.elements[0],M[S+1]=y.elements[1],M[S+2]=y.elements[2],M[S+3]=0,M[S+4]=y.elements[3],M[S+5]=y.elements[4],M[S+6]=y.elements[5],M[S+7]=0,M[S+8]=y.elements[6],M[S+9]=y.elements[7],M[S+10]=y.elements[8],M[S+11]=0):ArrayBuffer.isView(y)?M.set(y.subarray(0,M.length-S),S):y.toArray(M,S)}function d(y,M,S,E){let b=y.value,f=M+"_"+S;if(Array.isArray(b)){E[f]===void 0&&(E[f]=[]);let x=E[f],C=!1;for(let R=0;R<b.length;R++)u(b[R],x,R)===!0&&(C=!0);return C}return u(b,E,f)}function u(y,M,S){if(M[S]===void 0)return typeof y=="number"||typeof y=="boolean"?M[S]=y:ArrayBuffer.isView(y)?M[S]=y.slice():M[S]=y.clone(),!0;{let E=M[S];if(typeof y=="number"||typeof y=="boolean"){if(E!==y)return M[S]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(E.equals(y)===!1)return E.copy(y),!0}}return!1}function _(y){let M=y.uniforms,S=0,E=16;for(let f=0,x=M.length;f<x;f++){let C=Array.isArray(M[f])?M[f]:[M[f]];for(let R=0,k=C.length;R<k;R++){let H=C[R],P=Array.isArray(H.value)?H.value:[H.value],X=Array.isArray(M[f])||Array.isArray(H.value),$=S;for(let O=0,q=P.length;O<q;O++){let B=P[O],V=v(B,X),K=S%E,Q=K%V.boundary,bt=K+Q;S+=Q,bt!==0&&E-bt<V.storage&&(S+=E-bt),O===0&&($=S),S+=V.storage}let U=H.type==="int"?Int32Array:H.type==="uint"?Uint32Array:Float32Array;H.__data=new U((S-$)/Float32Array.BYTES_PER_ELEMENT),H.__offset=$}}let b=S%E;return b>0&&(S+=E-b),y.__size=S,y.__cache={},this}function v(y,M){let S={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(S.boundary=4,S.storage=4):y.isVector2?(S.boundary=8,S.storage=8):y.isVector3||y.isColor?(S.boundary=16,S.storage=12):y.isVector4?(S.boundary=16,S.storage=16):y.isMatrix3?(S.boundary=16,S.storage=48):y.isMatrix4?(S.boundary=16,S.storage=64):y.isTexture?Te("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(S.boundary=16,S.storage=y.byteLength):Te("WebGLRenderer: Unsupported uniform value type.",y),M===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function m(y){let M=y.target;M.removeEventListener("dispose",m),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function p(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:l,dispose:p}}var Px=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Pi=null;function Lx(){return Pi===null&&(Pi=new ha(Px,16,16,Ms,ui),Pi.name="DFG_LUT",Pi.minFilter=Rn,Pi.magFilter=Rn,Pi.wrapS=yi,Pi.wrapT=yi,Pi.generateMipmaps=!1,Pi.needsUpdate=!0),Pi}var Ql=class{constructor(t={}){let{canvas:e=Tf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:h=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:g=!1,reversedDepthBuffer:d=!1,outputBufferType:u=Un}=t;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=a;let v=u,m=new Set([_l,gl,ml]),p=new Set([Un,hi,Lr,zs,fl,dl]),y=new Uint32Array(4),M=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,b=null,f=[],x=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ci,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,k=!1,H=null,P=null,X=null,$=null;this._outputColorSpace=ln;let U=0,O=0,q=null,B=-1,V=null,K=new We,Q=new We,bt=null,J=new fe(0),ht=0,lt=e.width,Z=e.height,tt=1,gt=null,wt=null,W=new We(0,0,lt,Z),D=new We(0,0,lt,Z),Y=!1,st=new fs,Nt=new Vo,Ot=!1,Wt=!1,oe=new Ve,Me=new j,Se=new We,_e={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Rt=!1;function zt(){return q===null?tt:1}let F=n;function It(w,G){return e.getContext(w,G)}let Ut,Zt,St,Tt,Bt,ee,I,T,et,Ct,_t,Et,Pt,ft,vt,Ht,Xt,z,Mt,Dt,qt,ne,Kt;try{let w={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:o,preserveDrawingBuffer:h,powerPreference:c,failIfMajorPerformanceCaveat:g};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",pe,!1),e.addEventListener("webglcontextrestored",le,!1),e.addEventListener("webglcontextcreationerror",re,!1),F===null){let G="webgl2";if(F=It(G,w),F===null)throw It(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}me()}catch(w){throw e.removeEventListener("webglcontextlost",pe,!1),e.removeEventListener("webglcontextrestored",le,!1),e.removeEventListener("webglcontextcreationerror",re,!1),we("WebGLRenderer: "+w.message),w}function me(){Ut=new H1(F),Ut.init(),qt=new Tx(F,Ut),Zt=new L1(F,Ut,t,qt),St=new bx(F,Ut),Zt.reversedDepthBuffer&&d&&St.buffers.depth.setReversed(!0),P=F.createFramebuffer(),X=F.createFramebuffer(),$=F.createFramebuffer(),Tt=new q1(F),Bt=new cx,ee=new wx(F,Ut,St,Bt,Zt,qt,Tt),I=new V1(R),T=new Xm(F),ne=new I1(F,T),et=new W1(F,T,Tt,ne),Ct=new $1(F,et,T,ne,Tt),z=new Y1(F,Zt,ee),vt=new D1(Bt),_t=new lx(R,I,Ut,Zt,ne,vt),Et=new Cx(R,Bt),Pt=new ux,ft=new _x(Ut),Xt=new C1(R,I,St,Ct,_,o),Ht=new Sx(R,Ct,Zt),Kt=new Ix(F,Tt,Zt,St),Mt=new P1(F,Ut,Tt),Dt=new X1(F,Ut,Tt),Tt.programs=_t.programs,R.capabilities=Zt,R.extensions=Ut,R.properties=Bt,R.renderLists=Pt,R.shadowMap=Ht,R.state=St,R.info=Tt}v!==Un&&(C=new J1(v,e.width,e.height,l,s,r));let Lt=new Bh(R,F);this.xr=Lt,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let w=Ut.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Ut.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return tt},this.setPixelRatio=function(w){w===void 0||w===tt||(tt=w,this.setSize(lt,Z,!1))},this.getSize=function(w){return w.set(lt,Z)},this.setSize=function(w,G,ut=!0){if(Lt.isPresenting){Te("WebGLRenderer: Can't change size while VR device is presenting.");return}lt=w,Z=G,e.width=Math.floor(w*tt),e.height=Math.floor(G*tt),ut===!0&&(e.style.width=w+"px",e.style.height=G+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,w,G)},this.getDrawingBufferSize=function(w){return w.set(lt*tt,Z*tt).floor()},this.setDrawingBufferSize=function(w,G,ut){lt=w,Z=G,tt=ut,e.width=Math.floor(w*ut),e.height=Math.floor(G*ut),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,w,G)},this.setEffects=function(w){if(v===Un){we("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let G=0;G<w.length;G++)if(w[G].isOutputPass===!0){Te("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(K)},this.getViewport=function(w){return w.copy(W)},this.setViewport=function(w,G,ut,ot){w.isVector4?W.set(w.x,w.y,w.z,w.w):W.set(w,G,ut,ot),St.viewport(K.copy(W).multiplyScalar(zt()).round())},this.getScissor=function(w){return w.copy(D)},this.setScissor=function(w,G,ut,ot){w.isVector4?D.set(w.x,w.y,w.z,w.w):D.set(w,G,ut,ot),St.scissor(Q.copy(D).multiplyScalar(zt()).round())},this.getScissorTest=function(){return Y},this.setScissorTest=function(w){St.setScissorTest(Y=w)},this.setOpaqueSort=function(w){gt=w},this.setTransparentSort=function(w){wt=w},this.getClearColor=function(w){return w.copy(Xt.getClearColor())},this.setClearColor=function(){Xt.setClearColor(...arguments)},this.getClearAlpha=function(){return Xt.getClearAlpha()},this.setClearAlpha=function(){Xt.setClearAlpha(...arguments)},this.clear=function(w=!0,G=!0,ut=!0){let ot=0;if(w){let ct=!1;if(q!==null){let Gt=q.texture.format;ct=m.has(Gt)}if(ct){let Gt=q.texture.type,$t=p.has(Gt),it=Xt.getClearColor(),xt=Xt.getClearAlpha(),At=it.r,Yt=it.g,ie=it.b;$t?(y[0]=At,y[1]=Yt,y[2]=ie,y[3]=xt,F.clearBufferuiv(F.COLOR,0,y)):(M[0]=At,M[1]=Yt,M[2]=ie,M[3]=xt,F.clearBufferiv(F.COLOR,0,M))}else ot|=F.COLOR_BUFFER_BIT}G&&(ot|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ut&&(ot|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ot!==0&&F.clear(ot)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),H=w},this.dispose=function(){e.removeEventListener("webglcontextlost",pe,!1),e.removeEventListener("webglcontextrestored",le,!1),e.removeEventListener("webglcontextcreationerror",re,!1),C!==null&&C.dispose(),Xt.dispose(),Pt.dispose(),ft.dispose(),ee.dispose(),Bt.dispose(),I.dispose(),Ct.dispose(),et.dispose(),ne.dispose(),Kt.dispose(),_t.dispose(),Lt.dispose(),Lt.removeEventListener("sessionstart",ws),Lt.removeEventListener("sessionend",Ln),Dn.stop()};function pe(w){w.preventDefault(),vh("WebGLRenderer: Context Lost."),k=!0}function le(){vh("WebGLRenderer: Context Restored."),k=!1;let w=Tt.autoReset,G=Ht.enabled,ut=Ht.autoUpdate,ot=Ht.needsUpdate,ct=Ht.type;me(),Tt.autoReset=w,Ht.enabled=G,Ht.autoUpdate=ut,Ht.needsUpdate=ot,Ht.type=ct}function re(w){we("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Ce(w){let G=w.target;G.removeEventListener("dispose",Ce),qe(G)}function qe(w){pn(w),Bt.remove(w)}function pn(w){let G=Bt.get(w).programs;G!==void 0&&(G.forEach(function(ut){_t.releaseProgram(ut)}),(w.isShaderMaterial||w.isNodeMaterial)&&_t.releaseShaderCache(w))}this.renderBufferDirect=function(w,G,ut,ot,ct,Gt){G===null&&(G=_e);let $t=ct.isMesh&&ct.matrixWorld.determinantAffine()<0,it=Ft(w,G,ut,ot,ct);St.setMaterial(ot,$t);let xt=ut.index,At=1;if(ot.wireframe===!0){if(xt=et.getWireframeAttribute(ut),xt===void 0)return;At=2}let Yt=ut.drawRange,ie=ut.attributes.position,Vt=Yt.start*At,A=(Yt.start+Yt.count)*At;Gt!==null&&(Vt=Math.max(Vt,Gt.start*At),A=Math.min(A,(Gt.start+Gt.count)*At)),xt!==null?(Vt=Math.max(Vt,0),A=Math.min(A,xt.count)):ie!=null&&(Vt=Math.max(Vt,0),A=Math.min(A,ie.count));let N=A-Vt;if(N<0||N===1/0)return;ne.setup(ct,ot,it,ut,xt);let at,mt=Mt;if(xt!==null&&(at=T.get(xt),mt=Dt,mt.setIndex(at)),ct.isMesh)ot.wireframe===!0?(St.setLineWidth(ot.wireframeLinewidth*zt()),mt.setMode(F.LINES)):mt.setMode(F.TRIANGLES);else if(ct.isLine){let dt=ot.linewidth;dt===void 0&&(dt=1),St.setLineWidth(dt*zt()),ct.isLineSegments?mt.setMode(F.LINES):ct.isLineLoop?mt.setMode(F.LINE_LOOP):mt.setMode(F.LINE_STRIP)}else ct.isPoints?mt.setMode(F.POINTS):ct.isSprite&&mt.setMode(F.TRIANGLES);if(ct.isBatchedMesh)if(Ut.get("WEBGL_multi_draw"))mt.renderMultiDraw(ct._multiDrawStarts,ct._multiDrawCounts,ct._multiDrawCount);else{let dt=ct._multiDrawStarts,rt=ct._multiDrawCounts,Jt=ct._multiDrawCount,jt=xt?T.get(xt).bytesPerElement:1,ue=Bt.get(ot).currentProgram.getUniforms();for(let ce=0;ce<Jt;ce++)ue.setValue(F,"_gl_DrawID",ce),mt.render(dt[ce]/jt,rt[ce])}else if(ct.isInstancedMesh)mt.renderInstances(Vt,N,ct.count);else if(ut.isInstancedBufferGeometry){let dt=ut._maxInstanceCount!==void 0?ut._maxInstanceCount:1/0,rt=Math.min(ut.instanceCount,dt);mt.renderInstances(Vt,N,rt)}else mt.render(Vt,N)};function Ks(w,G,ut,ot){H!==null&&w.isNodeMaterial&&H.setObject(ot,w),Ot===!0&&vt.setState(w,ut,!1),w.transparent===!0&&w.side===Xe&&w.forceSinglePass===!1?(w.side=hn,w.needsUpdate=!0,gi(w,G,ot),w.side=ys,w.needsUpdate=!0,gi(w,G,ot),w.side=Xe):gi(w,G,ot)}this.compile=function(w,G,ut=null){ut===null&&(ut=w),H!==null&&H.renderStart(w,G,ut),b=ft.get(ut),b.init(G),x.push(b),ut.traverseVisible(function(ct){ct.isLight&&ct.layers.test(G.layers)&&(b.pushLight(ct),ct.castShadow&&b.pushShadow(ct))}),w!==ut&&w.traverseVisible(function(ct){ct.isLight&&ct.layers.test(G.layers)&&(b.pushLight(ct),ct.castShadow&&b.pushShadow(ct))}),b.setupLights(),H!==null&&H.updateLights(b.state.lightsArray),Wt=this.localClippingEnabled,Ot=vt.init(this.clippingPlanes,Wt),Ot===!0&&vt.setGlobalState(this.clippingPlanes,G),H!==null&&Ht.render(b.state.shadowsArray,ut,G);let ot=new Set;return w.traverse(function(ct){if(!(ct.isMesh||ct.isPoints||ct.isLine||ct.isSprite))return;let Gt=ct.material;if(Gt)if(Array.isArray(Gt))for(let $t=0;$t<Gt.length;$t++){let it=Gt[$t];Ks(it,ut,G,ct),ot.add(it)}else Ks(Gt,ut,G,ct),ot.add(Gt)}),b=x.pop(),H!==null&&H.renderEnd(),ot},this.compileAsync=function(w,G,ut=null){let ot=this.compile(w,G,ut);return new Promise(ct=>{function Gt(){if(ot.forEach(function($t){let xt=Bt.get($t).currentProgram;(xt===void 0||xt.isReady())&&ot.delete($t)}),ot.size===0){ct(w);return}setTimeout(Gt,10)}Ut.get("KHR_parallel_shader_compile")!==null?Gt():setTimeout(Gt,10)})};let is=null;function js(w){is&&is(w)}function ws(){Dn.stop()}function Ln(){Dn.start()}let Dn=new ad;Dn.setAnimationLoop(js),typeof self<"u"&&Dn.setContext(self),this.setAnimationLoop=function(w){is=w,Lt.setAnimationLoop(w),w===null?Dn.stop():Dn.start()},Lt.addEventListener("sessionstart",ws),Lt.addEventListener("sessionend",Ln),this.render=function(w,G){if(G!==void 0&&G.isCamera!==!0){we("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(k===!0)return;H!==null&&H.renderStart(w,G);let ut=Lt.enabled===!0&&Lt.isPresenting===!0,ot=C!==null&&(q===null||ut)&&C.begin(R,q);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),Lt.enabled===!0&&Lt.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(Lt.cameraAutoUpdate===!0&&Lt.updateCamera(G),G=Lt.getCamera()),w.isScene===!0&&w.onBeforeRender(R,w,G,q),b=ft.get(w,x.length),b.init(G),b.state.textureUnits=ee.getTextureUnits(),x.push(b),oe.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),G.isArrayCamera?Nt.setFromArrayCamera(G):st.setFromProjectionMatrix(oe,ei,G.reversedDepth),Wt=this.localClippingEnabled,Ot=vt.init(this.clippingPlanes,Wt),E=Pt.get(w,f.length),E.init(),f.push(E),this.info.render.frame++,Lt.enabled===!0&&Lt.isPresenting===!0){let $t=R.xr.getDepthSensingMesh();$t!==null&&ss($t,G,-1/0,R.sortObjects)}ss(w,G,0,R.sortObjects),E.finish(),H!==null&&H.updateLights(b.state.lightsArray),R.sortObjects===!0&&E.sort(gt,wt),Rt=Lt.enabled===!1||Lt.isPresenting===!1||Lt.hasDepthSensing()===!1,Rt&&Xt.addToRenderList(E,w),this.info.autoReset===!0&&this.info.reset(),Ot===!0&&vt.beginShadows();let ct=b.state.shadowsArray;if(Ht.render(ct,w,G),Ot===!0&&vt.endShadows(),(ot&&C.hasRenderPass())===!1){let $t=E.opaque,it=E.transmissive;if(b.setupLights(),G.isArrayCamera){let xt=G.cameras;if(it.length>0)for(let At=0,Yt=xt.length;At<Yt;At++){let ie=xt[At];mi($t,it,w,ie)}Rt&&Xt.render(w);for(let At=0,Yt=xt.length;At<Yt;At++){let ie=xt[At];rs(E,w,ie,ie.viewport)}}else it.length>0&&mi($t,it,w,G),Rt&&Xt.render(w),rs(E,w,G)}q!==null&&O===0&&(ee.updateMultisampleRenderTarget(q),ee.updateRenderTargetMipmap(q)),ot&&C.end(R),w.isScene===!0&&w.onAfterRender(R,w,G),ne.resetDefaultState(),B=-1,V=null,x.pop(),x.length>0?(b=x[x.length-1],ee.setTextureUnits(b.state.textureUnits),Ot===!0&&vt.setGlobalState(R.clippingPlanes,b.state.camera)):b=null,f.pop(),f.length>0?E=f[f.length-1]:E=null,H!==null&&H.renderEnd()};function ss(w,G,ut,ot){if(w.visible===!1)return;if(w.layers.test(G.layers)){if(w.isGroup)ut=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(G);else if(w.isLight)b.pushLight(w),w.castShadow&&b.pushShadow(w);else if(w.isSprite){let $t=G.isArrayCamera?Nt:st;if(!w.frustumCulled||w.intersectsFrustum($t)){ot&&Se.setFromMatrixPosition(w.matrixWorld).applyMatrix4(oe);let it=Ct.update(w),xt=w.material;xt.visible&&E.push(w,it,xt,ut,Se.z,null,G)}}else if(w.isMesh||w.isLine||w.isPoints){let $t=G.isArrayCamera?Nt:st;if(!w.frustumCulled||w.intersectsFrustum($t)){let it=Ct.update(w),xt=w.material;if(ot&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Se.copy(w.boundingSphere.center)):(it.boundingSphere===null&&it.computeBoundingSphere(),Se.copy(it.boundingSphere.center)),Se.applyMatrix4(w.matrixWorld).applyMatrix4(oe)),Array.isArray(xt)){let At=it.groups;for(let Yt=0,ie=At.length;Yt<ie;Yt++){let Vt=At[Yt],A=xt[Vt.materialIndex];A&&A.visible&&E.push(w,it,A,ut,Se.z,Vt,G)}}else xt.visible&&E.push(w,it,xt,ut,Se.z,null,G)}}}let Gt=w.children;for(let $t=0,it=Gt.length;$t<it;$t++)ss(Gt[$t],G,ut,ot)}function rs(w,G,ut,ot){let{opaque:ct,transmissive:Gt,transparent:$t}=w;b.setupLightsView(ut),Ot===!0&&vt.setGlobalState(R.clippingPlanes,ut),ot&&St.viewport(K.copy(ot)),ct.length>0&&Gn(ct,G,ut),Gt.length>0&&Gn(Gt,G,ut),$t.length>0&&Gn($t,G,ut),St.buffers.depth.setTest(!0),St.buffers.depth.setMask(!0),St.buffers.color.setMask(!0),St.setPolygonOffset(!1)}function mi(w,G,ut,ot){if((ut.isScene===!0?ut.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[ot.id]===void 0){let Vt=Ut.has("EXT_color_buffer_half_float")||Ut.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[ot.id]=new $n(1,1,{generateMipmaps:!0,type:Vt?ui:Un,minFilter:Bs,samples:Math.max(4,Zt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Oe.workingColorSpace})}let Gt=b.state.transmissionRenderTarget[ot.id],$t=ot.viewport||K;Gt.setSize($t.z*R.transmissionResolutionScale,$t.w*R.transmissionResolutionScale);let it=R.getRenderTarget(),xt=R.getActiveCubeFace(),At=R.getActiveMipmapLevel();R.setRenderTarget(Gt),R.getClearColor(J),ht=R.getClearAlpha(),ht<1&&R.setClearColor(16777215,.5),R.clear(),Rt&&Xt.render(ut);let Yt=R.toneMapping;R.toneMapping=Ci;let ie=ot.viewport;if(ot.viewport!==void 0&&(ot.viewport=void 0),b.setupLightsView(ot),Ot===!0&&vt.setGlobalState(R.clippingPlanes,ot),Gn(w,ut,ot),ee.updateMultisampleRenderTarget(Gt),ee.updateRenderTargetMipmap(Gt),Ut.has("WEBGL_multisampled_render_to_texture")===!1){let Vt=!1;for(let A=0,N=G.length;A<N;A++){let at=G[A],{object:mt,geometry:dt,material:rt,group:Jt}=at;if(rt.side===Xe&&mt.layers.test(ot.layers)){let jt=rt.side;rt.side=hn,rt.needsUpdate=!0,Qn(mt,ut,ot,dt,rt,Jt),rt.side=jt,rt.needsUpdate=!0,Vt=!0}}Vt===!0&&(ee.updateMultisampleRenderTarget(Gt),ee.updateRenderTargetMipmap(Gt))}R.setRenderTarget(it,xt,At),R.setClearColor(J,ht),ie!==void 0&&(ot.viewport=ie),R.toneMapping=Yt}function Gn(w,G,ut){let ot=G.isScene===!0?G.overrideMaterial:null;for(let ct=0,Gt=w.length;ct<Gt;ct++){let $t=w[ct],{object:it,geometry:xt,group:At}=$t,Yt=$t.material;Yt.allowOverride===!0&&ot!==null&&(Yt=ot),it.layers.test(ut.layers)&&Qn(it,G,ut,xt,Yt,At)}}function Qn(w,G,ut,ot,ct,Gt){H!==null&&ct.isNodeMaterial&&H.setObject(w,ct),w.onBeforeRender(R,G,ut,ot,ct,Gt),w.modelViewMatrix.multiplyMatrices(ut.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),ct.onBeforeRender(R,G,ut,ot,w,Gt),ct.transparent===!0&&ct.side===Xe&&ct.forceSinglePass===!1?(ct.side=hn,ct.needsUpdate=!0,R.renderBufferDirect(ut,G,ot,ct,w,Gt),ct.side=ys,ct.needsUpdate=!0,R.renderBufferDirect(ut,G,ot,ct,w,Gt),ct.side=Xe):R.renderBufferDirect(ut,G,ot,ct,w,Gt),w.onAfterRender(R,G,ut,ot,ct,Gt)}function Ui(w){let G=0;for(let ut of w)ut.texture!==null&&G++;return G}function gi(w,G,ut){G.isScene!==!0&&(G=_e);let ot=Bt.get(w),ct=b.state.lights,Gt=b.state.shadowsArray,$t=ct.state.version,it=_t.getParameters(w,ct.state,Gt,G,ut,b.state.lightProbeGridArray),xt=_t.getProgramCacheKey(it),At=ot.programs;ot.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?G.environment:null,ot.fog=G.fog;let Yt=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;ot.envMap=I.get(w.envMap||ot.environment,Yt),ot.envMapRotation=ot.environment!==null&&w.envMap===null?G.environmentRotation:w.envMapRotation,At===void 0&&(w.addEventListener("dispose",Ce),At=new Map,ot.programs=At,ot.programVariants=new Map);let ie=At.get(xt);if(ie!==void 0){if(ot.currentProgram===ie&&ot.lightsStateVersion===$t)return pt(w,it),ie}else it.uniforms=_t.getUniforms(w),H!==null&&w.isNodeMaterial&&H.build(w,ut,it),w.onBeforeCompile(it,R),ie=_t.acquireProgram(it,xt),At.set(xt,ie),ot.uniforms=it.uniforms;let Vt=ot.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Vt.clippingPlanes=vt.uniform),pt(w,it),ot.needsLights=de(w),ot.lightsStateVersion=$t,ot.needsLights&&(Vt.ambientLightColor.value=ct.state.ambient,Vt.sunLights.value=ct.state.sun,Vt.sunLightShadows.value=ct.state.sunShadow,Vt.directionalLights.value=ct.state.directional,Vt.directionalLightShadows.value=ct.state.directionalShadow,Vt.spotLights.value=ct.state.spot,Vt.spotLightShadows.value=ct.state.spotShadow,Vt.rectAreaLights.value=ct.state.rectArea,Vt.ltc_1.value=ct.state.rectAreaLTC1,Vt.ltc_2.value=ct.state.rectAreaLTC2,Vt.pointLights.value=ct.state.point,Vt.pointLightShadows.value=ct.state.pointShadow,Vt.hemisphereLights.value=ct.state.hemi,Vt.sunShadowMatrix.value=ct.state.sunShadowMatrix,Vt.sunShadowCascade.value=ct.state.sunShadowCascade,Vt.directionalShadowMatrix.value=ct.state.directionalShadowMatrix,Vt.spotLightMatrix.value=ct.state.spotLightMatrix,Vt.spotLightMap.value=ct.state.spotLightMap,Vt.pointShadowMatrix.value=ct.state.pointShadowMatrix),ot.numLightProbeGrids=Ui(b.state.lightProbeGridArray),ot.currentProgram=ie,ot.uniformsList=null,ie}function L(w,G,ut,ot,ct){let Gt=Bt.get(w),$t=Gt.currentProgram.id+","+ot+","+ct,it=Gt.programVariants.get($t);return it===void 0?(it=gi(w,G,ut),Gt.programVariants.set($t,it)):(Gt.currentProgram=it,Gt.uniformsList=null,Gt.outputColorSpace=ot,Gt.toneMapping=ct),it}function nt(w){if(w.uniformsList===null){let G=w.currentProgram.getUniforms();w.uniformsList=Dr.seqWithValue(G.seq,w.uniforms)}return w.uniformsList}function pt(w,G){let ut=Bt.get(w);ut.outputColorSpace=G.outputColorSpace,ut.batching=G.batching,ut.batchingColor=G.batchingColor,ut.instancing=G.instancing,ut.instancingColor=G.instancingColor,ut.instancingMorph=G.instancingMorph,ut.skinning=G.skinning,ut.morphTargets=G.morphTargets,ut.morphNormals=G.morphNormals,ut.morphColors=G.morphColors,ut.morphTargetsCount=G.morphTargetsCount,ut.numClippingPlanes=G.numClippingPlanes,ut.numIntersection=G.numClipIntersection,ut.vertexAlphas=G.vertexAlphas,ut.vertexTangents=G.vertexTangents,ut.toneMapping=G.toneMapping}function Ft(w,G,ut,ot,ct){G.isScene!==!0&&(G=_e),ee.resetTextureUnits();let Gt=G.fog,$t=ot.isMeshStandardMaterial||ot.isMeshLambertMaterial||ot.isMeshPhongMaterial?G.environment:null,it=q===null?R.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:Oe.workingColorSpace,xt=ot.isMeshStandardMaterial||ot.isMeshLambertMaterial&&!ot.envMap||ot.isMeshPhongMaterial&&!ot.envMap,At=I.get(ot.envMap||$t,xt),Yt=ot.vertexColors===!0&&!!ut.attributes.color&&ut.attributes.color.itemSize===4,ie=!!ut.attributes.tangent&&(!!ot.normalMap||ot.anisotropy>0),Vt=!!ut.morphAttributes.position,A=!!ut.morphAttributes.normal,N=!!ut.morphAttributes.color,at=Ci;ot.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(at=R.toneMapping);let mt=ut.morphAttributes.position||ut.morphAttributes.normal||ut.morphAttributes.color,dt=mt!==void 0?mt.length:0,rt=Bt.get(ot),Jt=b.state.lights;if(Ot===!0&&(Wt===!0||w!==V)){let He=w===V&&ot.id===B;vt.setState(ot,w,He)}let jt=!1,ue=!1;ot.version===rt.__version?rt.needsLights&&rt.lightsStateVersion!==Jt.state.version||ct.isBatchedMesh&&rt.batching===!1||!ct.isBatchedMesh&&rt.batching===!0||ct.isBatchedMesh&&rt.batchingColor===!0&&ct._colorsTexture===null||ct.isBatchedMesh&&rt.batchingColor===!1&&ct._colorsTexture!==null||ct.isInstancedMesh&&rt.instancing===!1||!ct.isInstancedMesh&&rt.instancing===!0||ct.isSkinnedMesh&&rt.skinning===!1||!ct.isSkinnedMesh&&rt.skinning===!0||ct.isInstancedMesh&&rt.instancingColor===!0&&ct.instanceColor===null||ct.isInstancedMesh&&rt.instancingColor===!1&&ct.instanceColor!==null||ct.isInstancedMesh&&rt.instancingMorph===!0&&ct.morphTexture===null||ct.isInstancedMesh&&rt.instancingMorph===!1&&ct.morphTexture!==null||rt.envMap!==At||ot.fog===!0&&rt.fog!==Gt||rt.numClippingPlanes!==void 0&&(rt.numClippingPlanes!==vt.numPlanes||rt.numIntersection!==vt.numIntersection)||rt.vertexAlphas!==Yt||rt.vertexTangents!==ie||rt.morphTargets!==Vt||rt.morphNormals!==A||rt.morphColors!==N||rt.morphTargetsCount!==dt||rt.numLightProbeGrids!==Ui(b.state.lightProbeGridArray)?jt=!0:(rt.outputColorSpace!==it||rt.toneMapping!==at)&&(ue=!0):(jt=!0,rt.__version=ot.version);let ce=rt.currentProgram;(jt===!0||ue===!0)&&(ce=ue===!0?L(ot,G,ct,it,at):gi(ot,G,ct),H&&ot.isNodeMaterial&&H.onUpdateProgram(ot,ce,rt));let se=!1,ge=!1,De=!1,Ee=ce.getUniforms(),$e=rt.uniforms;if(St.useProgram(ce.program)&&(se=!0,ge=!0,De=!0),ot.id!==B&&(B=ot.id,ge=!0),se||V!==w){St.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),Ee.setValue(F,"projectionMatrix",w.projectionMatrix),Ee.setValue(F,"viewMatrix",w.matrixWorldInverse);let Qe=Ee.map.cameraPosition;Qe!==void 0&&Qe.setValue(F,Me.setFromMatrixPosition(w.matrixWorld)),Zt.logarithmicDepthBuffer&&Ee.setValue(F,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(ot.isMeshPhongMaterial||ot.isMeshToonMaterial||ot.isMeshLambertMaterial||ot.isMeshBasicMaterial||ot.isMeshStandardMaterial||ot.isShaderMaterial)&&Ee.setValue(F,"isOrthographic",w.isOrthographicCamera===!0),V!==w&&(V=w,ge=!0,De=!0)}if(rt.needsLights&&(Jt.state.sunShadowMap.length>0&&Ee.setValue(F,"sunShadowMap",Jt.state.sunShadowMap,ee),Jt.state.directionalShadowMap.length>0&&Ee.setValue(F,"directionalShadowMap",Jt.state.directionalShadowMap,ee),Jt.state.spotShadowMap.length>0&&Ee.setValue(F,"spotShadowMap",Jt.state.spotShadowMap,ee),Jt.state.pointShadowMap.length>0&&Ee.setValue(F,"pointShadowMap",Jt.state.pointShadowMap,ee)),ct.isSkinnedMesh){Ee.setOptional(F,ct,"bindMatrix"),Ee.setOptional(F,ct,"bindMatrixInverse");let He=ct.skeleton;He&&(He.boneTexture===null&&He.computeBoneTexture(),Ee.setValue(F,"boneTexture",He.boneTexture,ee))}ct.isBatchedMesh&&(Ee.setOptional(F,ct,"batchingTexture"),Ee.setValue(F,"batchingTexture",ct._matricesTexture,ee),Ee.setOptional(F,ct,"batchingIdTexture"),Ee.setValue(F,"batchingIdTexture",ct._indirectTexture,ee),Ee.setOptional(F,ct,"batchingColorTexture"),ct._colorsTexture!==null&&Ee.setValue(F,"batchingColorTexture",ct._colorsTexture,ee));let gn=ut.morphAttributes;if((gn.position!==void 0||gn.normal!==void 0||gn.color!==void 0)&&z.update(ct,ut,ce),(ge||rt.receiveShadow!==ct.receiveShadow)&&(rt.receiveShadow=ct.receiveShadow,Ee.setValue(F,"receiveShadow",ct.receiveShadow)),(ot.isMeshStandardMaterial||ot.isMeshLambertMaterial||ot.isMeshPhongMaterial)&&ot.envMap===null&&G.environment!==null&&($e.envMapIntensity.value=G.environmentIntensity),$e.dfgLUT!==void 0&&($e.dfgLUT.value=Lx()),ge){if(Ee.setValue(F,"toneMappingExposure",R.toneMappingExposure),rt.needsLights&&kt($e,De),Gt&&ot.fog===!0&&Et.refreshFogUniforms($e,Gt),Et.refreshMaterialUniforms($e,ot,tt,Z,b.state.transmissionRenderTarget[w.id]),rt.needsLights&&rt.numLightProbeGrids>0){let He=S,Qe=0;for(let Vn of b.state.lightProbeGridArray)Vn.texture!==null&&(He.textures[Qe]=Vn.texture,He.min[Qe]=Vn.boundingBox.min,He.max[Qe]=Vn.boundingBox.max,He.resolution[Qe]=Vn.resolution,He.intensity[Qe]=Vn.intensity,Qe++);for(let Vn in He)He[Vn].length=Qe;$e.probesSH.value=He.textures,$e.probesMin.value=He.min,$e.probesMax.value=He.max,$e.probesResolution.value=He.resolution,$e.probesIntensity.value=He.intensity}Dr.upload(F,nt(rt),$e,ee)}if(ot.isShaderMaterial&&ot.uniformsNeedUpdate===!0&&(Dr.upload(F,nt(rt),$e,ee),ot.uniformsNeedUpdate=!1),ot.isSpriteMaterial&&Ee.setValue(F,"center",ct.center),Ee.setValue(F,"modelViewMatrix",ct.modelViewMatrix),Ee.setValue(F,"normalMatrix",ct.normalMatrix),Ee.setValue(F,"modelMatrix",ct.matrixWorld),ot.uniformsGroups!==void 0){let He=ot.uniformsGroups;for(let Qe=0,Vn=He.length;Qe<Vn;Qe++){let Ja=He[Qe];Kt.update(Ja,ce),Kt.bind(Ja,ce)}}return ce}function kt(w,G){w.ambientLightColor.needsUpdate=G,w.sunLights.needsUpdate=G,w.sunLightShadows.needsUpdate=G,w.directionalLights.needsUpdate=G,w.directionalLightShadows.needsUpdate=G,w.pointLights.needsUpdate=G,w.pointLightShadows.needsUpdate=G,w.spotLights.needsUpdate=G,w.spotLightShadows.needsUpdate=G,w.rectAreaLights.needsUpdate=G,w.hemisphereLights.needsUpdate=G}function de(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return q},this.setRenderTargetTextures=function(w,G,ut){let ot=Bt.get(w);ot.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,ot.__autoAllocateDepthBuffer===!1&&(ot.__useRenderToTexture=!1),Bt.get(w.texture).__webglTexture=G,Bt.get(w.depthTexture).__webglTexture=ot.__autoAllocateDepthBuffer?void 0:ut,ot.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,G){let ut=Bt.get(w);ut.__webglFramebuffer=G,ut.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(w,G=0,ut=0){q=w,U=G,O=ut;let ot=null,ct=!1,Gt=!1;if(w){let it=Bt.get(w);if(it.__useDefaultFramebuffer!==void 0){St.bindFramebuffer(F.FRAMEBUFFER,it.__webglFramebuffer),K.copy(w.viewport),Q.copy(w.scissor),bt=w.scissorTest,St.viewport(K),St.scissor(Q),St.setScissorTest(bt),B=-1;return}else if(it.__webglFramebuffer===void 0)ee.setupRenderTarget(w);else if(it.__hasExternalTextures)ee.rebindTextures(w,Bt.get(w.texture).__webglTexture,Bt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Yt=w.depthTexture;if(it.__boundDepthTexture!==Yt){if(Yt!==null&&Bt.has(Yt)&&(w.width!==Yt.image.width||w.height!==Yt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ee.setupDepthRenderbuffer(w)}}let xt=w.texture;(xt.isData3DTexture||xt.isDataArrayTexture||xt.isCompressedArrayTexture)&&(Gt=!0);let At=Bt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(At[G])?ot=At[G][ut]:ot=At[G],ct=!0):w.samples>0&&ee.useMultisampledRTT(w)===!1?ot=Bt.get(w).__webglMultisampledFramebuffer:Array.isArray(At)?ot=At[ut]:ot=At,K.copy(w.viewport),Q.copy(w.scissor),bt=w.scissorTest}else K.copy(W).multiplyScalar(tt).round(),Q.copy(D).multiplyScalar(tt).round(),bt=Y;if(ut!==0&&(ot=P),St.bindFramebuffer(F.FRAMEBUFFER,ot)&&St.drawBuffers(w,ot),St.viewport(K),St.scissor(Q),St.setScissorTest(bt),ct){let it=Bt.get(w.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+G,it.__webglTexture,ut)}else if(Gt){let it=G;for(let xt=0;xt<w.textures.length;xt++){let At=Bt.get(w.textures[xt]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+xt,At.__webglTexture,ut,it)}}else if(w!==null&&ut!==0){let it=Bt.get(w.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,it.__webglTexture,ut)}B=-1};function Fe(w){let G=Bt.get(w);return(G.__readFormat!==w.format||G.__readType!==w.type)&&(G.__readFormat=w.format,G.__readType=w.type,G.__formatReadable=Zt.textureFormatReadable(w.format),G.__typeReadable=Zt.textureTypeReadable(w.type)),G}this.readRenderTargetPixels=function(w,G,ut,ot,ct,Gt,$t,it=0){if(!(w&&w.isWebGLRenderTarget)){we("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xt=Bt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&$t!==void 0&&(xt=xt[$t]),Array.isArray(xt)&&(xt=xt[0]),xt){let At=St.getBoundFramebuffer(F.READ_FRAMEBUFFER);St.bindFramebuffer(F.READ_FRAMEBUFFER,xt);try{let Yt=w.textures[it],ie=Yt.format,Vt=Yt.type;w.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+it);let A=Fe(Yt);if(A.__formatReadable===!1){we("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(A.__typeReadable===!1){we("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=w.width-ot&&ut>=0&&ut<=w.height-ct&&F.readPixels(G,ut,ot,ct,qt.convert(ie),qt.convert(Vt),Gt)}finally{St.bindFramebuffer(F.READ_FRAMEBUFFER,At)}}},this.readRenderTargetPixelsAsync=async function(w,G,ut,ot,ct,Gt,$t,it=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xt=Bt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&$t!==void 0&&(xt=xt[$t]),Array.isArray(xt)&&(xt=xt[0]),xt)if(G>=0&&G<=w.width-ot&&ut>=0&&ut<=w.height-ct){let At=St.getBoundFramebuffer(F.READ_FRAMEBUFFER);St.bindFramebuffer(F.READ_FRAMEBUFFER,xt);let Yt=w.textures[it],ie=Yt.format,Vt=Yt.type;w.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+it);let A=Fe(Yt);if(A.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(A.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let N=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,N),F.bufferData(F.PIXEL_PACK_BUFFER,Gt.byteLength,F.STREAM_READ),F.readPixels(G,ut,ot,ct,qt.convert(ie),qt.convert(Vt),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),St.bindFramebuffer(F.READ_FRAMEBUFFER,At);let at=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Af(F,at,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,N),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,Gt),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(N),F.deleteSync(at),Gt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,G=null,ut=0){let ot=Math.pow(2,-ut),ct=Math.floor(w.image.width*ot),Gt=Math.floor(w.image.height*ot),$t=G!==null?G.x:0,it=G!==null?G.y:0;ee.setTexture2D(w,0),St.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,ut,0,0,$t,it,ct,Gt),St.unbindTexture()},this.copyTextureToTexture=function(w,G,ut=null,ot=null,ct=0,Gt=0){let $t,it,xt,At,Yt,ie,Vt,A,N,at=w.isCompressedTexture?w.mipmaps[Gt]:w.image;if(ut!==null)$t=ut.max.x-ut.min.x,it=ut.max.y-ut.min.y,xt=ut.isBox3?ut.max.z-ut.min.z:1,At=ut.min.x,Yt=ut.min.y,ie=ut.isBox3?ut.min.z:0;else{let Ee=Math.pow(2,-ct);$t=Math.floor(w.width*Ee),it=Math.floor(w.height*Ee),w.isDataArrayTexture?xt=at.depth:w.isData3DTexture?xt=Math.floor(at.depth*Ee):xt=1,At=0,Yt=0,ie=0}ot!==null?(Vt=ot.x,A=ot.y,N=ot.z):(Vt=0,A=0,N=0);let mt=qt.convert(G.format),dt=qt.convert(G.type),rt;G.isData3DTexture?(ee.setTexture3D(G,0),rt=F.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(ee.setTexture2DArray(G,0),rt=F.TEXTURE_2D_ARRAY):(ee.setTexture2D(G,0),rt=F.TEXTURE_2D),St.activeTexture(F.TEXTURE0),St.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,G.flipY),St.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),St.pixelStorei(F.UNPACK_ALIGNMENT,G.unpackAlignment);let Jt=St.getParameter(F.UNPACK_ROW_LENGTH),jt=St.getParameter(F.UNPACK_IMAGE_HEIGHT),ue=St.getParameter(F.UNPACK_SKIP_PIXELS),ce=St.getParameter(F.UNPACK_SKIP_ROWS),se=St.getParameter(F.UNPACK_SKIP_IMAGES);St.pixelStorei(F.UNPACK_ROW_LENGTH,at.width),St.pixelStorei(F.UNPACK_IMAGE_HEIGHT,at.height),St.pixelStorei(F.UNPACK_SKIP_PIXELS,At),St.pixelStorei(F.UNPACK_SKIP_ROWS,Yt),St.pixelStorei(F.UNPACK_SKIP_IMAGES,ie);let ge=w.isDataArrayTexture||w.isData3DTexture,De=G.isDataArrayTexture||G.isData3DTexture;if(w.isDepthTexture){let Ee=Bt.get(w),$e=Bt.get(G),gn=Bt.get(Ee.__renderTarget),He=Bt.get($e.__renderTarget);St.bindFramebuffer(F.READ_FRAMEBUFFER,gn.__webglFramebuffer),St.bindFramebuffer(F.DRAW_FRAMEBUFFER,He.__webglFramebuffer);for(let Qe=0;Qe<xt;Qe++)ge&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Bt.get(w).__webglTexture,ct,ie+Qe),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Bt.get(G).__webglTexture,Gt,N+Qe)),F.blitFramebuffer(At,Yt,At+$t,Yt+it,Vt,A,Vt+$t,A+it,F.DEPTH_BUFFER_BIT,F.NEAREST);St.bindFramebuffer(F.READ_FRAMEBUFFER,null),St.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(ct!==0||w.isRenderTargetTexture||Bt.has(w)){let Ee=Bt.get(w),$e=Bt.get(G);St.bindFramebuffer(F.READ_FRAMEBUFFER,X),St.bindFramebuffer(F.DRAW_FRAMEBUFFER,$);for(let gn=0;gn<xt;gn++)ge?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ee.__webglTexture,ct,ie+gn):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Ee.__webglTexture,ct),De?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,$e.__webglTexture,Gt,N+gn):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,$e.__webglTexture,Gt),ct!==0?F.blitFramebuffer(At,Yt,At+$t,Yt+it,Vt,A,Vt+$t,A+it,F.COLOR_BUFFER_BIT,F.NEAREST):De?F.copyTexSubImage3D(rt,Gt,Vt,A,N+gn,At,Yt,$t,it):F.copyTexSubImage2D(rt,Gt,Vt,A,At,Yt,$t,it);St.bindFramebuffer(F.READ_FRAMEBUFFER,null),St.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else De?w.isDataTexture||w.isData3DTexture?F.texSubImage3D(rt,Gt,Vt,A,N,$t,it,xt,mt,dt,at.data):G.isCompressedArrayTexture?F.compressedTexSubImage3D(rt,Gt,Vt,A,N,at.width,at.height,xt,mt,at.data):F.texSubImage3D(rt,Gt,Vt,A,N,$t,it,xt,mt,dt,at):w.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,Gt,Vt,A,$t,it,mt,dt,at.data):w.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,Gt,Vt,A,at.width,at.height,mt,at.data):F.texSubImage2D(F.TEXTURE_2D,Gt,Vt,A,$t,it,mt,dt,at);St.pixelStorei(F.UNPACK_ROW_LENGTH,Jt),St.pixelStorei(F.UNPACK_IMAGE_HEIGHT,jt),St.pixelStorei(F.UNPACK_SKIP_PIXELS,ue),St.pixelStorei(F.UNPACK_SKIP_ROWS,ce),St.pixelStorei(F.UNPACK_SKIP_IMAGES,se),Gt===0&&G.generateMipmaps===!0&&G.mipmapsAutoUpdate===!0&&F.generateMipmap(rt),St.unbindTexture()},this.initRenderTarget=function(w){Bt.get(w).__webglFramebuffer===void 0&&ee.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?ee.setTextureCube(w,0):w.isData3DTexture?ee.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?ee.setTexture2DArray(w,0):ee.setTexture2D(w,0),St.unbindTexture()},this.resetState=function(){U=0,O=0,q=null,St.reset(),ne.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Oe._getDrawingBufferColorSpace(t),e.unpackColorSpace=Oe._getUnpackColorSpace()}};var _d={type:"change"},kh={type:"start"},yd={type:"end"},nc=new us,xd=new Xn,Dx=Math.cos(70*$l.DEG2RAD),dn=new j,Fn=2*Math.PI,ke={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},zh=1e-6,ic=class extends Pa{constructor(t,e=null){super(t,e),this.state=ke.NONE,this.target=new j,this.cursor=new j,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:_s.ROTATE,MIDDLE:_s.DOLLY,RIGHT:_s.PAN},this.touches={ONE:xs.ROTATE,TWO:xs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new j,this._lastQuaternion=new Yn,this._lastTargetPosition=new j,this._quat=new Yn().setFromUnitVectors(t.up,new j(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Cr,this._sphericalDelta=new Cr,this._scale=1,this._panOffset=new j,this._rotateStart=new Qt,this._rotateEnd=new Qt,this._rotateDelta=new Qt,this._panStart=new Qt,this._panEnd=new Qt,this._panDelta=new Qt,this._dollyStart=new Qt,this._dollyEnd=new Qt,this._dollyDelta=new Qt,this._dollyDirection=new j,this._mouse=new Qt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Ux.bind(this),this._onPointerDown=Nx.bind(this),this._onPointerUp=Fx.bind(this),this._onContextMenu=Hx.bind(this),this._onMouseWheel=zx.bind(this),this._onKeyDown=kx.bind(this),this._onTouchStart=Gx.bind(this),this._onTouchMove=Vx.bind(this),this._onMouseDown=Ox.bind(this),this._onMouseMove=Bx.bind(this),this._interceptControlDown=Wx.bind(this),this._interceptControlUp=Xx.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=ke.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(_d),this.update(),this.state=ke.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;dn.copy(e).sub(this.target),dn.applyQuaternion(this._quat),this._spherical.setFromVector3(dn),this.autoRotate&&this.state===ke.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Fn:n>Math.PI&&(n-=Fn),s<-Math.PI?s+=Fn:s>Math.PI&&(s-=Fn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(dn.setFromSpherical(this._spherical),dn.applyQuaternion(this._quatInverse),e.copy(this.target).add(dn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let l=dn.length();a=this._clampDistance(l*this._scale);let o=l-a;this.object.position.addScaledVector(this._dollyDirection,o),this.object.updateMatrixWorld(),r=!!o}else if(this.object.isOrthographicCamera){let l=new j(this._mouse.x,this._mouse.y,0);l.unproject(this.object);let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=o!==this.object.zoom;let h=new j(this._mouse.x,this._mouse.y,0);h.unproject(this.object),this.object.position.sub(h).add(l),this.object.updateMatrixWorld(),a=dn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(nc.origin.copy(this.object.position),nc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(nc.direction))<Dx?this.object.lookAt(this.target):(xd.setFromNormalAndCoplanarPoint(this.object.up,this.target),nc.intersectPlane(xd,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>zh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>zh||this._lastTargetPosition.distanceToSquared(this.target)>zh?(this.dispatchEvent(_d),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Fn/60*this.autoRotateSpeed*t:Fn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){dn.setFromMatrixColumn(e,0),dn.multiplyScalar(-t),this._panOffset.add(dn)}_panUp(t,e){this.screenSpacePanning===!0?dn.setFromMatrixColumn(e,1):(dn.setFromMatrixColumn(e,0),dn.crossVectors(this.object.up,dn)),dn.multiplyScalar(t),this._panOffset.add(dn)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;dn.copy(s).sub(this.target);let r=dn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,a=n.width,l=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/l)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Fn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Fn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Fn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Fn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Fn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Fn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Fn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Fn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(t.pageX+e.x)*.5,l=(t.pageY+e.y)*.5;this._updateZoomParameters(a,l)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Qt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function Nx(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function Ux(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Fx(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(yd),this.state=ke.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Ox(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case _s.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=ke.DOLLY;break;case _s.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ke.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ke.ROTATE}break;case _s.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ke.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ke.PAN}break;default:this.state=ke.NONE}this.state!==ke.NONE&&this.dispatchEvent(kh)}function Bx(i){switch(this.state){case ke.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case ke.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case ke.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function zx(i){this.enabled===!1||this.enableZoom===!1||this.state!==ke.NONE||(i.preventDefault(),this.dispatchEvent(kh),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(yd))}function kx(i){this.enabled!==!1&&this._handleKeyDown(i)}function Gx(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case xs.ROTATE:if(this.enableRotate===!1){this.state=ke.NONE;break}this._handleTouchStartRotate(i),this.state=ke.TOUCH_ROTATE;break;case xs.PAN:if(this.enablePan===!1){this.state=ke.NONE;break}this._handleTouchStartPan(i),this.state=ke.TOUCH_PAN;break;default:this.state=ke.NONE}break;case 2:switch(this.touches.TWO){case xs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=ke.TOUCH_DOLLY_PAN;break;case xs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=ke.TOUCH_DOLLY_ROTATE;break;default:this.state=ke.NONE}break;default:this.state=ke.NONE}this.state!==ke.NONE&&this.dispatchEvent(kh)}function Vx(i){switch(this._trackPointer(i),this.state){case ke.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case ke.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case ke.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case ke.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=ke.NONE}}function Hx(i){this.enabled!==!1&&i.preventDefault()}function Wx(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Xx(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function di(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},l=i[0].morphTargetsRelative,o=new Je;o.morphTargetsRelative=l;let h=0;for(let c=0;c<i.length;++c){let g=i[c],d=0,u=0;if(e!==(g.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let _ in g.attributes){if(!n.has(_))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+_+'" attribute exists among all geometries, or in none of them.'),null;r[_]===void 0&&(r[_]=[]),r[_].push(g.attributes[_]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(l!==g.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let _ in g.morphAttributes){if(!s.has(_))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;if(g.morphAttributes[_].length!==i[0].morphAttributes[_].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have the same number of morph targets for the "'+_+'" morph attribute.'),null;a[_]===void 0&&(a[_]=[]),a[_].push(g.morphAttributes[_]),u++}if(u!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of morph attributes."),null;if(t){let _;if(e)_=g.index.count;else if(g.attributes.position!==void 0)_=g.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;o.addGroup(h,_,c),h+=_}}if(e){let c=0,g=[];for(let d=0;d<i.length;++d){let u=i[d].index;for(let _=0;_<u.count;++_)g.push(u.getX(_)+c);c+=i[d].attributes.position.count}o.setIndex(g)}for(let c in r){let g=vd(r[c]);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;o.setAttribute(c,g)}for(let c in a){let g=a[c][0].length;if(g!==0){o.morphAttributes=o.morphAttributes||{},o.morphAttributes[c]=[];for(let d=0;d<g;++d){let u=[];for(let v=0;v<a[c].length;++v)u.push(a[c][v][d]);let _=vd(u);if(!_)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;o.morphAttributes[c].push(_)}}}return o}function vd(i){let t,e,n,s=-1,r=0;for(let h=0;h<i.length;++h){let c=i[h];if(t===void 0&&(t=c.array.constructor),t!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=c.itemSize),e!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=c.normalized),n!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let g=c.isInterleavedBufferAttribute?In:c.gpuType;if(s===-1&&(s=g),s!==g)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=c.count*e}let a=new t(r),l=new qn(a,e,n),o=0;for(let h=0;h<i.length;++h){let c=i[h];if(c.isInterleavedBufferAttribute){let g=o/e;for(let d=0,u=c.count;d<u;d++)for(let _=0;_<e;_++){let v=c.getComponent(d,_);l.setComponent(d+g,_,v)}}else a.set(c.array,o);o+=c.count*e}return s!==void 0&&(l.gpuType=s),l}var qx=new Float64Array(1),vS=new Int32Array(qx.buffer);var Vh=performance.now(),Sd=-1e4,sc=8,Md=0;addEventListener("scroll",()=>{Sd=performance.now()},{passive:!0,capture:!0});var bd=new MessageChannel,wd=[],Gh=i=>{wd.push(i),bd.port2.postMessage(0)};bd.port1.onmessage=()=>wd.shift()();var Hh=()=>performance.now()-Sd<250,Re=()=>performance.now()-Vh>sc,te=()=>new Promise(i=>{let t=()=>{Vh=performance.now(),i()};if(!Hh()||document.hidden){sc=8,Gh(t);return}if(performance.now()-Vh<sc/2){Gh(i);return}requestAnimationFrame(e=>{let n=e-Md;Md=e,sc=n<250?Math.min(20,Math.max(8,n*.35)):8,Gh(t)})});var pi=i=>{let t=new fe(i);return[t.r,t.g,t.b]};async function Td(i,t,e,n,s){let r=new t,a=new t,l=[],o=[],h=s?10:18,c=Object.fromEntries(Object.entries({wood:"#b9793f",deck:"#d8b98c",white:"#ffffff",stone:"#e9dfcb",green:"#3f9a4e",blue:"#2f74c4",navy:"#1f5aa5",red:"#d2493a",org:"#f08a2c",yel:"#ffc930",pink:"#f58fae",grass:"#6cc04a",grass2:"#58ad3c",pur:"#8d6bd0",sky:"#4fc3ea",hedge:"#3d7a35",gold:"#d9a441",dark:"#5a4a3f",rub:"#f2b25a",mint:"#6fd0b4"}).map(([S,E])=>[S,pi(E)])),g=pi("#29c3e6"),d=pi("#8deaf2"),u=pi("#3fb8c4"),_=([S,E,b,f,x,C,R],k)=>{let H=C*Math.PI/180,P=Math.cos(H),X=Math.sin(H),$=(W,D)=>[E-e+W*P-D*X,b-n+W*X+D*P],U=(W,D,Y,st)=>{let Nt=D.reduce((Ot,Wt)=>[Ot[0]+Wt[0]/D.length,Ot[1]+Wt[1]/D.length],[0,0]);D.forEach((Ot,Wt)=>W.cap([Nt,Ot,D[(Wt+1)%D.length]],Y,st))},O=(W,D,Y,st)=>[$(W-Y/2,D-st/2),$(W+Y/2,D-st/2),$(W+Y/2,D+st/2),$(W-Y/2,D+st/2)],q=(W,D,Y,st,Nt,Ot,Wt,oe)=>{let Me=O(W,D,Y,st);r.ring(Me,Nt,Ot,Wt),r.cap(Me,Ot,oe||Wt)},B=(W,D,Y,st,Nt,Ot)=>r.cap(O(W,D,Y,st),Nt,Ot),V=(W,D,Y,st=Y,Nt=h)=>Array.from({length:Nt},(Ot,Wt)=>$(W+Math.cos(Wt/Nt*6.283)*Y,D+Math.sin(Wt/Nt*6.283)*st)),K=(W,D,Y,st,Nt,Ot,Wt)=>r.cap(V(W,D,Y,Ot,Wt),st,Nt),Q=(W,D,Y,st,Nt,Ot,Wt,oe=6)=>{let Me=V(W,D,Y,Y,oe);r.ring(Me,st,Nt,Ot),r.cap(Me,Nt,Wt||Ot)},bt=(W,D,Y,st,Nt,Ot,Wt=6)=>{let oe=V(W,D,Y,Y,Wt),Me=$(W,D);oe.forEach((Se,_e)=>{let Rt=oe[(_e+1)%Wt],zt=r.p.length/3,F=(Se[0]+Rt[0])/2-Me[0],It=(Se[1]+Rt[1])/2-Me[1],Ut=Math.hypot(F,It),Zt=_e%2?1:.88;r.p.push(Se[0],st,Se[1],Rt[0],st,Rt[1],Me[0],Nt,Me[1]);for(let St=0;St<3;St++)r.n.push(F/Ut*.6,.8,It/Ut*.6),r.c.push(...Ot.map(Tt=>Tt*Zt)),r.u.push(0,0);r.i.push(zt,zt+2,zt+1)})},J=(W,D,Y)=>{bt(W,D,1.05,1.5,2.2,Y,6),q(W,D,.14,.14,.3,1.6,c.white)},ht=(W,D)=>q(W,D,.6,1.5,.4,.75,c.white),lt=(W,D,Y,st)=>q(W,D,.22,.22,0,Y,st),Z=(W,D,Y,st,Nt,Ot,Wt=.24)=>{B(W,D-st/2,Y,Wt,Nt,Ot),B(W,D+st/2,Y,Wt,Nt,Ot),B(W-Y/2,D,Wt,st,Nt,Ot),B(W+Y/2,D,Wt,st,Nt,Ot)},tt=(W,D,Y)=>{for(let st of[-1,1])q(0,st*D/2,W,.12,.2,.95,Y),q(st*W/2,0,.12,D,.2,.95,Y)},gt=(W,D,Y)=>{let st=s?16:28;return Array.from({length:st},(Nt,Ot)=>{let Wt=Ot/st*6.283,oe=1+.16*Math.sin(2*Wt+k)+.09*Math.sin(3*Wt+k*2);return $(Math.cos(Wt)*W/2*oe*Y,Math.sin(Wt)*D/2*oe*Y)})},wt=(W,D)=>{let Y=W?st=>V(0,0,f/2*st,x/2*st,s?16:28):st=>gt(f,x,st);r.ring(Y(1.12),0,.42,D),U(r,Y(1.12),.42,D),U(a,Y(.94),.5,g),U(a,Y(.98),.46,d)};if(S==="pool"||S==="poolr"){wt(S==="poolr",S==="poolr"?c.wood:c.deck);let W=Math.max(2,Math.min(s?4:7,Math.round((f+x)/5)));for(let D=0;D<W;D++){let Y=(D+.5)/W*6.283+k,st=Math.cos(Y)*f*.58,Nt=Math.sin(Y)*x*.58;J(st,Nt,D%2?c.white:c.org),f>5&&(ht(st+.9,Nt),l.push([...$(Math.cos(Y+.4)*(f*.58+2),Math.sin(Y+.4)*(x*.58+2)),.62]))}o.push([...$(0,0),1.5])}else if(S==="pond"){wt(0,c.stone),[[.15,.1],[-.2,-.15]].forEach(([W,D],Y)=>Y||f>5?Q(W*f,D*x,.5,.5,.9,c.stone):bt(W*f,D*x,.5,.5,2.4,c.white,5));for(let W=0;W<3;W++)l.push([...$(Math.cos(W*2.1+k)*(f/2+1.6),Math.sin(W*2.1+k)*(x/2+1.6)),.55])}else if(S==="ten"||S==="bad"){let W=f<x,D=Math.max(f,x),Y=Math.min(f,x),st=(_e,Rt,zt,F,It,Ut)=>W?B(Rt,_e,F,zt,It,Ut):B(_e,Rt,zt,F,It,Ut),Nt=S==="ten"?c.green:k%3?c.mint:c.rub,Ot=S==="ten"?c.blue:k%3?c.navy:c.red;q(0,0,f,x,0,.3,Nt);let Wt=D*.72,oe=Y*.66;st(0,0,Wt,oe,.36,Ot);let Me=(_e,Rt,zt,F)=>st(_e,Rt,zt,F,.42,c.white),Se=Math.min(.26,Y*.06);Me(0,oe/2,Wt,Se),Me(0,-oe/2,Wt,Se),Me(Wt/2,0,Se,oe),Me(-Wt/2,0,Se,oe),Y>3&&(Me(0,oe*.37,Wt,Se*.8),Me(0,-oe*.37,Wt,Se*.8),Me(Wt*.26,0,Se*.8,oe*.74),Me(-Wt*.26,0,Se*.8,oe*.74),Me(0,0,Wt*.52,Se*.8)),W?q(0,0,oe*1.08,.12,.3,1.05,c.white):q(0,0,.12,oe*1.08,.3,1.05,c.white),S==="ten"&&!s&&tt(f,x,c.hedge)}else if(S==="bas"){let W=f<x,D=Math.max(f,x),Y=Math.min(f,x),st=(Ot,Wt)=>W?[Wt,Ot]:[Ot,Wt],Nt=(Ot,Wt)=>W?[Wt,Ot]:[Ot,Wt];q(0,0,f,x,0,.3,c.mint),B(0,0,...Nt(D*.9,Y*.86),.35,c.org),Z(0,0,...Nt(D*.86,Y*.8),.42,c.white),B(0,0,...Nt(.22,Y*.8),.42,c.white),K(0,0,Y*.17,.42,c.white,Y*.17,12),K(0,0,Y*.13,.46,c.red,Y*.13,12);for(let Ot of[-1,1])B(...st(Ot*D*.35,0),...Nt(D*.16,Y*.32),.4,c.red),q(...st(Ot*D*.44,0),.2,.2,.3,2.3,c.white),q(...st(Ot*D*.42,0),...Nt(.15,1.3),2,2.9,c.white)}else if(S==="foot"){q(0,0,f,x,0,.3,c.grass2);let W=f<x,D=Math.max(f,x),Y=Math.min(f,x);for(let st=0;st<6;st+=2){let Nt=-D/2+(st+.5)*D/6;W?B(0,Nt,f,D/6,.34,c.grass):B(Nt,0,D/6,x,.34,c.grass)}Z(0,0,f*.92,x*.9,.4,c.white,.28),W?B(0,0,f*.92,.28,.4,c.white):B(0,0,.28,x*.9,.4,c.white),K(0,0,Y*.17,.4,c.white,Y*.17,14),K(0,0,Y*.13,.44,c.grass2,Y*.13,14);for(let st of[-1,1])W?q(0,st*D*.46,Y*.3,.3,.3,1.5,c.white):q(st*D*.46,0,.3,Y*.3,.3,1.5,c.white);s||tt(f,x,c.hedge)}else if(S==="play"){let W=Math.min(f,x);U(r,gt(f,x,1),.3,c.rub),U(r,gt(f,x,.66),.36,c.sky),K(-f*.24,x*.2,W*.16,.42,c.pink,W*.16,8),K(f*.25,-x*.2,W*.14,.42,c.yel,W*.14,8);let D=Math.min(1.25,Math.max(.7,W/7));for(let st of[-1,1])Q(st*1.3*D,0,.75*D,.3,2.4*D,st<0?c.red:c.yel),bt(st*1.3*D,0,1.05*D,2.4*D,3.7*D,st<0?c.blue:c.red);q(0,0,2.2*D,.5*D,1.5*D,1.9*D,c.wood);let Y=[$(1.6*D,.6*D),$(1*D,.6*D),$(1*D,3*D),$(1.6*D,3*D)];r.quad([Y[0][0],1.9*D,Y[0][1]],[Y[1][0],1.9*D,Y[1][1]],[Y[2][0],.4,Y[2][1]],[Y[3][0],.4,Y[3][1]],[0,1,0],[0,0,0,0,0,0,0,0],c.sky),W>5&&(Q(-f*.28,-x*.18,.9,.3,.8,c.pur,c.pink),bt(f*.28,x*.2,.9,.3,1.7,c.mint,6))}else if(S==="splash")U(r,gt(f,x,1),.3,c.rub),U(a,gt(f,x,.8),.42,d),K(f*.15,0,Math.min(f,x)*.2,.5,c.sky,Math.min(f,x)*.2,8),[c.red,c.yel,c.pur].forEach((W,D)=>{let Y=(D-1)*f*.24,st=(D%2-.5)*x*.3;lt(Y,st,2,c.white),bt(Y,st,1,1.9,2.7,W,6)});else if(S==="lawn"||S==="gard"){if(U(r,gt(f,x,1),.24,c.stone),U(r,gt(f,x,.88),.3,c.grass),S==="gard")B(0,0,f*.8,.8,.36,c.stone),B(0,0,.8,x*.8,.36,c.stone),K(0,0,Math.min(f,x)*.2,.4,c.stone,void 0,10),[c.pink,c.yel,c.pur,c.red].forEach((W,D)=>K((D%2?.22:-.22)*f,(D>1?.22:-.22)*x,Math.min(f,x)*.1,.42,W,void 0,7));else if([c.pink,c.yel].forEach((W,D)=>K((D?.24:-.24)*f,(D?-.2:.2)*x,Math.min(f,x)*.13,.4,W,void 0,7)),R.includes("BBQ"))for(let W=0;W<6;W++){let D=(W%3-1)*f*.24,Y=(W>2?.2:-.2)*x;q(D,Y,1.5,.8,.3,1,c.wood),W%2&&J(D,Y,c.white)}}else if(S==="plaza"||S==="clock"||S==="bloom"||S==="gazebo"||S==="light"){let W=Math.min(f,x)/2;if(K(0,0,W,.26,c.stone),K(0,0,W*.8,.32,S==="bloom"?c.pink:S==="clock"?c.sky:c.rub),K(0,0,W*.62,.38,c.stone),K(0,0,W*.36,.44,S==="plaza"?d:c.grass),S==="plaza"&&W>2.4){a.cap(V(0,0,W*.33,W*.33,10),.56,g),bt(0,0,.45,.5,2.6,c.white,5);for(let D=0;D<6;D++)q(Math.cos(D*1.047)*W*.72,Math.sin(D*1.047)*W*.72,.9,.4,.3,.75,c.wood)}if(S==="gazebo"){for(let D=0;D<4;D++)lt((D%2-.5)*2,((D>>1)-.5)*2,2.2,c.wood);bt(0,0,2.1,2.1,3.7,c.red,6)}if(S==="clock"){q(0,0,2.2,2.2,.4,9,pi("#f3e6cf")),q(0,0,2.7,2.7,9,11.6,pi("#e8d3ae"));for(let D of[-1,1])q(D*1.4,0,.1,1.7,9.5,11.2,c.white),q(0,D*1.4,1.7,.1,9.5,11.2,c.white);bt(0,0,2.2,11.6,15.6,pi("#a5523c"),4),o.push([...$(0,0),11])}if(S==="light"){for(let D=0;D<5;D++)Q(0,0,1.7-D*.16,.4+D*2,2.4+D*2,D%2?c.white:c.red,c.white,10);Q(0,0,1.5,10.4,10.8,c.white,c.white,10),Q(0,0,.8,10.8,12.2,c.yel,c.yel,8),bt(0,0,1.25,12.2,13.7,c.red,8),o.push([...$(0,0),11.6])}if(S==="bloom")for(let D=0;D<5;D++){let Y=D*1.257,st=Math.cos(Y)*W*.5,Nt=Math.sin(Y)*W*.5;lt(st,Nt,2.6,c.white),bt(st,Nt,1.2,3.3,2.4,c.pink,7)}}else if(S==="yoga"){wt(1,c.deck),q(0,0,f*.4,x*.36,.5,.8,c.wood);for(let W=0;W<6;W++){let D=W*1.047;lt(Math.cos(D)*f*.15,Math.sin(D)*f*.15,2.7,c.white)}bt(0,0,f*.23,2.6,4.6,pi("#f2d9a8"),s?8:12),q(f*.34,0,f*.34,.9,.5,.75,c.wood);for(let W=0;W<5;W++)J(Math.cos(W*1.26+.6)*f*.58,Math.sin(W*1.26+.6)*x*.58,W%2?c.gold:c.white),l.push([...$(Math.cos(W*1.26)*f*.72,Math.sin(W*1.26)*x*.72),.62]);o.push([...$(0,0),3])}else if(S==="jap"){wt(0,pi("#a9b59a"));for(let W=0;W<6;W++){let D=(W-2.5)*f*.19,Y=.7+1.7*Math.sin((W+.5)/6*3.14);q(D,0,f*.2,1.5,Y-.35,Y,c.red);for(let st of[-1,1])q(D,st*.75,f*.2,.16,Y,Y+.55,c.red)}q(-f*.1,x*.3,1.9,1.9,.5,1.9,pi("#f5e9d6")),bt(-f*.1,x*.3,2,1.9,3.1,c.dark,4);for(let W=0;W<7;W++){let D=W*.9,Y=Math.cos(D)*f*.66,st=Math.sin(D)*x*.62;lt(Y,st,1.5,c.dark),bt(Y,st,1.35,1.2,2.9,c.pink,7),bt(Y,st,1,2.1,3.5,pi("#ffb3c8"),7)}o.push([...$(0,0),2])}else if(S==="eiffel"){q(0,0,f,x,0,.3,c.stone),Z(0,0,f*.86,x*.8,.36,c.gold,.35),B(0,0,f*.4,x*.5,.36,c.rub);let W=c.dark,D=x*.3;for(let Y of[-1,1])for(let st of[-1,1])for(let Nt=0;Nt<4;Nt++)q(Y*D*(.5-Nt*.1),st*D*(.5-Nt*.1),.55,.55,.3+Nt*1.5,1.9+Nt*1.5,W);q(0,0,D,D,3,3.4,W),q(0,0,D*.6,D*.6,6.1,6.5,W),bt(0,0,D*.32,6.5,13.5,W,4);for(let Y of[-1,1])for(let st=0;st<4;st++)q((st-1.5)*f*.24,Y*x*.46,f*.16,.7,.3,1.1,c.hedge);o.push([...$(0,0),7])}else if(S==="gym"){q(0,0,f,x,0,.28,c.stone),B(0,0,f*.92,x*.82,.33,c.org);let W=f<x,D=Math.max(f,x),Y=Math.max(2,Math.round(D/3));for(let st=0;st<Y;st++){let Nt=((st+.5)/Y-.5)*D*.9,Ot=W?[0,Nt]:[Nt,0],Wt=Ot[0],oe=Ot[1];lt(Wt-.6,oe,1.9,c.yel),lt(Wt+.6,oe,1.9,c.yel),q(Wt,oe,1.4,.2,1.8,2,c.red)}}else if(S==="bbq"){U(r,gt(f,x,1),.26,c.stone);for(let W=0;W<4;W++){let D=(W%2-.5)*f*.5,Y=((W>>1)-.5)*x*.5;q(D,Y,1.5,.9,.3,1,c.wood),J(D,Y,W%2?c.white:c.org)}}else if(S==="petal"){U(r,gt(f,x,1.05),.24,c.stone),U(r,gt(f,x,.92),.3,c.grass);for(let W=0;W<6;W++){let D=W*1.047,Y=Math.cos(D)*f*.24,st=Math.sin(D)*x*.24;lt(Y,st,3.2,c.white),bt(Y,st,2.1,4.2,3,c.white,9)}K(0,0,2.4,.4,c.rub)}};for(let S=0;S<i.length;S++)_(i[S],S),Re()&&await te();let v=(S,E)=>{let b=new ye(S.build(),E);return b.receiveShadow=!s,b},m=new on({vertexColors:!0,side:Xe,emissive:16767392,emissiveIntensity:0}),p=new on({vertexColors:!0,side:Xe,emissive:1620188,emissiveIntensity:.12}),y=v(r,m),M=v(a,p);return y.castShadow=!0,{meshes:[y,M],palms:l,lamps:o,night:[[p,"emissiveIntensity",.12,1],[m,"emissiveIntensity",0,.16]]}}var Ed=19,sn=()=>(Ed=Ed*16807%2147483647)/2147483647,Xh=i=>{let t=new fe(i);return[t.r,t.g,t.b]},Vs=1024,Or=1696,Di={A:[0,320],M:[320,80],N:[400,80],S:[480,352],X:[832,352],V:[1184,208],E:[1392,144],R:[1536,160]},rc=(i,t)=>1-(Di[i][0]+Di[i][1]*(1-t))/Or,Wh=null;function Ad(i){if(Wh)return Wh;let t=i?.5:1,e=m=>{let p=document.createElement("canvas");p.width=Vs*m,p.height=Or*m;let y=p.getContext("2d");return y.scale(m,m),[p,y]},[n,s]=e(t),[r,a]=e(t),[l,o]=e(t*.5),[h,c]=e(i?1/Vs:.5);s.fillStyle="#fff",s.fillRect(0,0,Vs,Or),c.fillStyle="#00e600",c.fillRect(0,0,Vs,Or),o.fillStyle="#05070c",o.fillRect(0,0,Vs,Or),a.fillStyle="#05070c",a.fillRect(0,0,Vs,Or);for(let m of["A","S","X","V","E"]){let[p,y]=Di[m],M=a.createLinearGradient(0,p+y,0,p);M.addColorStop(0,"#5c3c16"),M.addColorStop(.35,"#2c1d0c"),M.addColorStop(1,"#0c0a0c"),a.fillStyle=M,a.fillRect(0,p,Vs,y)}let g=["#ffd98c","#ffc769","#ffe9bd","#ffbf5c","#f6d9a4"],d=(m,p,y,M,S=.42,E)=>{s.save(),s.beginPath(),E?(s.moveTo(m,p+M),s.lineTo(m,p+y/2),s.arc(m+y/2,p+y/2,y/2,Math.PI,0),s.lineTo(m+y,p+M),s.closePath()):s.rect(m,p,y,M),s.lineWidth=4,s.strokeStyle="#fdfbf6",s.stroke();let b=s.createLinearGradient(m,p,m+y,p+M);if(b.addColorStop(0,"#4a5f6e"),b.addColorStop(.5,"#8fa9b8"),b.addColorStop(.56,"#50677a"),b.addColorStop(1,"#2c3a46"),s.fillStyle=b,s.fill(),s.clip(),s.fillStyle="rgba(255,255,255,.75)",s.fillRect(m+y/2-.8,p,1.6,M),s.fillRect(m,p+M*.34,y,1.4),s.restore(),c.fillStyle="#003000",c.fillRect(m,p,y,M),sn()<S){let f=g[sn()*5|0];a.fillStyle=f,a.fillRect(m,p,y,M),a.fillStyle="rgba(40,24,6,.55)",a.fillRect(m+y/2-1,p,2,M),sn()<.35&&(o.fillStyle="#8c6c3e",o.fillRect(m,p,y,M))}else a.fillStyle="#141a26",a.fillRect(m,p,y,M)},u=(m,p,y,M=5,S=.2)=>{s.fillStyle="#fffdf8",s.fillRect(m,p,y,M),s.fillStyle=`rgba(40,34,26,${S})`,s.fillRect(m,p+M,y,3.5)},_=(m,p,y,M)=>{s.fillStyle="rgba(70,64,56,.28)",s.fillRect(m,p,y,M),s.fillStyle="#fffdf7",s.fillRect(m,p,y,2.5),s.fillRect(m,p+M-2.5,y,2.5);for(let S=2;S<y;S+=6)s.fillRect(m+S,p,2.2,M)};for(let m=0;m<8;m++){let p=m*128,y=m%4;{let M=Di.A[0];s.fillStyle=["#ffffff","#f7f2e9","#fbf8f2","#f2ede4"][y],s.fillRect(p,M,128,320),s.fillStyle="rgba(70,60,48,.3)",s.fillRect(p,M,2,320),s.fillStyle="rgba(255,255,255,.9)",s.fillRect(p+3,M,7,320),s.fillRect(p+118,M,7,320),u(p,M,128,8,.3);for(let S of[86,168,246])u(p,M+S,128,5);y===1?(d(p+22,M+24,84,54,.5),d(p+22,M+104,84,56,.5),_(p+16,M+150,96,17)):y===3?(d(p+40,M+22,48,58,.5,1),d(p+40,M+102,48,60,.5,1),_(p+30,M+150,68,17)):(d(p+20,M+24,34,54),d(p+74,M+24,34,54),d(p+20,M+104,34,56),d(p+74,M+104,34,56),_(p+14,M+150,46,17),_(p+68,M+150,46,17)),d(p+20,M+184,34,54),d(p+74,M+184,34,54),s.fillStyle="#d9d0c0",s.fillRect(p+2,M+251,124,69),d(p+14,M+262,52,56,.6),s.fillStyle=y%2?"#5a4030":"#3f474d",s.fillRect(p+78,M+264,32,56),a.fillStyle="#ffdf9a",a.fillRect(p+70,M+262,5,9),a.fillRect(p+113,M+262,5,9)}for(let[M,S,E]of[["M","#566069","#434c54"],["N","#8f5f4b","#774c3b"]]){let b=Di[M][0],f=s.createLinearGradient(0,b,0,b+80);f.addColorStop(0,E),f.addColorStop(1,S),s.fillStyle=f,s.fillRect(p,b,128,80),s.fillStyle="rgba(0,0,0,.14)";for(let x=8;x<80;x+=9)s.fillRect(p,b+x,128,1.6);s.fillStyle="#e9e5dc",s.fillRect(p,b,128,4),s.fillStyle="rgba(20,20,20,.35)",s.fillRect(p,b,2,80);for(let x of y===1?[64]:[37,91])s.fillStyle="#f6f3ec",s.fillRect(p+x-15,b+20,30,54),d(p+x-9,b+30,18,40,.35)}{let M=Di.S[0],S=["#e9e3d8","#9c7360","#6f7276","#f4f1ea","#b08a72","#dcd6cb","#585c61","#c9a98c"][m];s.fillStyle=S,s.fillRect(p,M,128,352),s.fillStyle="rgba(0,0,0,.35)",s.fillRect(p,M,2,352);for(let b of[0,66,132,198,264])s.fillStyle="rgba(0,0,0,.28)",s.fillRect(p,M+b,128,4);for(let b of[14,80,146,212])if(d(p+14,M+b,y%2?100:60,46,.55),y%2===0){s.fillStyle="rgba(60,40,28,.55)";for(let f=0;f<6;f++)s.fillRect(p+84+f*6,M+b-4,3,54)}s.fillStyle="#2e3236",s.fillRect(p,M+268,128,84),d(p+8,M+296,112,54,.95);let E=["#c23b32","#e0a12c","#2f7d6b","#3b5f93","#b5482f","#7a4a8a","#d06a3a","#2f6f8f"][m];s.fillStyle=E,s.fillRect(p+10,M+276,108,15),a.fillStyle=E,a.fillRect(p+10,M+276,108,15),o.fillStyle=E,o.globalAlpha=.6,o.fillRect(p+10,M+276,108,15),o.globalAlpha=1}{let M=Di.X[0];s.fillStyle="#ffffff",s.fillRect(p,M,128,352),s.fillStyle="rgba(70,50,30,.35)",s.fillRect(p,M,2,352),u(p,M,128,10,.3);for(let S of[76,146,214])u(p,M+S,128,5);for(let S of[20,88,156])for(let E of y===2?[20,52,84]:[24,74])d(p+E,M+S,y===2?24:30,50,.5,1);_(p+12,M+130,104,15),s.fillStyle="#efe6d6",s.fillRect(p,M+222,128,130);for(let S of[12,70])d(p+S,M+238,46,112,.95,1)}{let M=Di.R[0];s.fillStyle=["#b9b5ab","#aaa79f","#c4bfb3","#b1aca2"][y],s.fillRect(p,M,128,160),s.strokeStyle="#ece8df",s.lineWidth=7,s.strokeRect(p+2,M+2,124,156),s.fillStyle="rgba(0,0,0,.25)",s.fillRect(p+24,M+74,58,62),s.fillStyle="#e4dfd4",s.fillRect(p+18,M+66,56,60),m%3===0&&(s.fillStyle="#6f9a55",s.fillRect(p+84,M+14,32,50)),s.fillStyle="#d7dde0",s.beginPath(),s.arc(p+100,M+104,11,0,7),s.fill(),s.fillStyle="#8d9296",s.fillRect(p+90,M+132,20,12),s.fillRect(p+24,M+22,22,13)}}for(let m=0;m<4;m++){let p=m*256;{let y=Di.V[0];s.fillStyle=["#ffffff","#faf6ee","#fdfbf6","#f5f0e6"][m],s.fillRect(p,y,256,208),u(p,y,256,7,.28),u(p,y+74,256),u(p,y+140,256);for(let M of[18,74,148,204])d(p+M,y+20,34,46),d(p+M,y+86,34,48);d(p+18,y+152,78,54,.6),d(p+160,y+152,78,54,.6),s.fillStyle="#4c3a2e",s.fillRect(p+112,y+150,32,58),s.fillStyle="#fff";for(let M of[104,146])s.fillRect(p+M,y+142,6,66);_(p+104,y+124,48,16),a.fillStyle="#ffdf9a",a.fillRect(p+98,y+156,5,9),a.fillRect(p+153,y+156,5,9)}{let y=Di.E[0];s.fillStyle="#fbf8f1",s.fillRect(p,y,256,144),u(p,y,256,5,.2),u(p,y+50,256,4,.12),u(p,y+98,256,4,.12);for(let M of[40,116,192])for(let S of[14,62,108])sn()<.7&&d(p+M,y+S,24,30,.4)}}let v=(m,p)=>{let y=new Ai(m);return y.wrapS=Vi,p&&(y.colorSpace=ln),y.anisotropy=8,y};return Wh={map:v(n,1),rough:v(h),lit:v(r,1),dim:v(l,1)}}var Yx={"san-ho":{w:["#ffffff","#f8f6f2","#f3f4f4"],m:"M",r:["#59646d","#4d5860"]},"ngoc-trai":{w:["#ffffff","#faf7f0"],m:"M",r:["#4b5660","#566069"]},"hai-au":{w:["#f6e3d2","#f3d8c4","#f8ebdd"],m:"N",r:["#8f5f4b","#7f5342"]},"dao-dua":{w:["#f2e2c8","#eed9b8","#f6ead6"],m:"N",r:["#96644c","#85573f"]},"co-xanh":{w:["#f9f2e2","#f4ead4","#fbf7ec"],m:"M",r:["#5d6870","#6b7478"]},"cha-la":{w:["#f7efe0","#fbf6ec","#f0e4cf"],m:"N",r:["#8c6450","#a07058"]},"sao-bien":{w:["#fbf6ea","#f3ecdc","#ffffff"],m:"M",r:["#55616b","#64707a"]},"kinh-do":{w:["#f5ecd8","#efe2c6","#faf4e6"],m:"M",r:["#4a545c","#566068"]},"pho-bien":{w:["#ffffff","#f6f1e6"],m:"M",r:["#59646d"]},kt:{w:["#f6e6d2","#ecd5ba","#fbf1e2","#e2c8aa"],s:"S",h:6.5},lhk:{w:["#fbf1dc","#f6e7ca","#fff8ea"],m:"M",r:["#4d565e","#5a646c"]},ven:{w:["#f3d27a","#e9a06c","#f4e7c8","#a9cfe0","#e7b9a4","#f0c987","#c9dcc4","#f6efe0","#d98f78","#9fc1d9"],s:"X",h:6.4},"vinh-xanh":{w:["#ffffff","#faf7f0","#f4f1ea"],m:"M",r:["#5a656e","#6a747c"]},"dao-ngoc":{lw:3.3,ld:4.6,w:["#fbf6ea","#ffffff","#f3ecdc"],m:"M",r:["#5b6a78","#6d7a86"]},"vinh-tay":{w:["#f5e3b8","#f0d8a4","#f8eccf"],m:"M",r:["#4f5a62"]},"thoi-dai":{w:["#f3dcae","#efe0c0","#f7ead0"],m:"N",r:["#85573f","#96644c"]},"anh-duong":{w:["#ffffff","#f2efe9","#e9e2d6","#dfe3e5"],m:"M",f:1,h:5.5,r:["#454f57","#525c64"]},"thien-duong":{w:["#ffffff","#efe9df","#e6ddcf","#f6f3ee"],m:"M",f:1,h:5.5,r:["#4b555d"]},bien:{w:["#ffffff","#eef1f2","#e4e0d8","#f4efe6"],m:"M",f:1,h:5.3,r:["#4b555d"]},"fullton-edition":{w:["#efe8dc","#e3d8c8","#f7f2ea"],m:"M",r:["#4a4f54","#5a5f64"]},"fullton-regal":{w:["#e9dfce","#f3ecdf","#dccfbb"],m:"M",r:["#4c443e","#5d544c"]}};async function Rd(i,t,e,n){let s=new Ye,r=new Ye,a=Yx[i],l=a.w.map(Xh),o=(a.r||["#555"]).map(Xh),h=e?3:1,c=(_,v,m,p,y,M,S,E,b,f,x,C)=>{if(s.quad(_,v,m,p,y,[S,rc(M,b),E,rc(M,b),E,rc(M,f),S,rc(M,f)],x),C){let R=s.c.length;for(let k=R-12;k<R-6;k++)s.c[k]*=C}},g=(_,v,m,p,y)=>{let M=r.p.length/3;for(let S of[_,v,m])r.p.push(...S),r.n.push(...p),r.c.push(...y),r.u.push(0,0);r.i.push(M,M+1,M+2)},d=([_,v,m,p,y,M,S])=>{let E=y*Math.PI/180,b=Math.cos(E),f=Math.sin(E),x=-f,C=b,R=_-Ke,k=v-je,H=M&&S,P=(X,$,U)=>[R+b*X+x*$,U,k+f*X+C*$];[[M,1],[S,-1]].forEach(([X,$])=>{if(!X)return;let U=a.s?.55:.75,O=$*(p/2-U),q=H?0:-$*(p/2-.5),B=[x*$,0,C*$],V=[-x*$,0,-C*$],K=X.reduce((ht,lt)=>ht+lt[1],0),Q=(ht,lt,Z,tt,gt,wt=Z)=>$>0?[P(ht,Z,tt),P(lt,Z,tt),P(lt,wt,gt),P(ht,wt,gt)]:[P(lt,Z,tt),P(ht,Z,tt),P(ht,wt,gt),P(lt,wt,gt)],bt=-m/2;X.forEach(([ht,lt])=>{let Z=lt*m/K,tt=bt;if(bt+=Z,ht===0||a.s){let gt=a.s==="X"?2.5:a.s?2:i==="kinh-do"?2.3:2.03,wt=Math.max(1,Math.round(Z/gt)),W=Z/wt,D=a.h||(i==="kinh-do"?5.3:4.9);for(let Y=0;Y<wt;Y+=h){let st=Math.min(h,wt-Y),Nt=tt+Y*W,Ot=Nt+st*W,Wt=D+(a.s?(sn()*3|0)*.45-.4:(Y%7===3||Y===0||Y+st>=wt?.32:0)+(sn()-.5)*.16),oe=l[a.s==="X"?(Y/2|0)*7%l.length:sn()*l.length|0],Me=.93+sn()*.1,Se=oe.map(It=>Math.min(1,It*Me)),_e=sn()*8|0,Rt=a.s||"A";c(...Q(Nt,Ot,O,.1,Wt),B,Rt,_e/8,(_e+st)/8,0,1,Se,.7),H||c(...Q(Ot,Nt,q,.1,Wt),V,Rt,_e/8,(_e+st)/8,0,1,Se,.7);let zt=O,F=Wt;if(!a.s&&!a.f){zt=O-$*.62,F=Wt+1.2;let It=[x*$*.88,.47,C*$*.88];c(...Q(Nt,Ot,O,Wt,F,zt),It,a.m,_e/8,(_e+st)/8,0,1,[1,1,1])}if(c(...Q(Nt,Ot,zt,F,F,q),[0,1,0],"R",_e/8,(_e+st)/8,0,1,[1,1,1]),!e&&!a.s&&sn()<.3){let It=(Nt+Ot)/2,Ut=q+(zt-q)*.35,Zt=F+.75,St=.42,Tt=[[It-St,Ut-St],[It+St,Ut-St],[It+St,Ut+St],[It-St,Ut+St]].map(Bt=>{let ee=P(Bt[0],Bt[1],0);return[ee[0],ee[2]]});r.ring(Tt,F,Zt,[.86,.84,.8]),r.cap(Tt,Zt,[.62,.6,.57])}for(let[It,Ut]of[[Nt,-1],[Ot,1]]){if(!(Ut<0&&Y===0)&&!(Ut>0&&Y+st>=wt))continue;let Zt=[b*Ut,0,f*Ut],St=P(It,O,.1),Tt=P(It,q,.1),Bt=P(It,O,Wt),ee=P(It,q,Wt),I=P(It,zt,F),T=P(It,q,F),et=$*Ut>0;c(...et?[St,Tt,ee,Bt]:[Tt,St,Bt,ee],Zt,"E",0,.5,0,1,Se,.72),F>Wt&&c(...et?[Bt,ee,T,I]:[ee,Bt,I,T],Zt,"E",0,.1,.9,1,[.5,.5,.52].map((Ct,_t)=>a.m==="N"?[.56,.4,.33][_t]:Ct))}}}else{let gt=ht===2,wt=Math.max(1,Math.round(Z/(gt?4.9:6.2))),W=Z/wt,D=Math.min(gt?3.9:5.3,W-.75),Y=Math.min(gt?3.6:3.3,Math.abs(O-q)-.6);for(let st=0;st<wt;st++){let Nt=tt+(st+.5)*W,Ot=O-$*.25,Wt=Ot-$*Y,oe=(gt?4.3:4.15)+sn()*.25;J(Nt,Ot,Wt,D,oe,$,gt)}}});function J(ht,lt,Z,tt,gt,wt,W){let D=l[sn()*l.length|0].map(et=>et*(.95+sn()*.05)),Y=o[sn()*o.length|0].map(et=>et*(.9+sn()*.2)),st=ht-tt/2,Nt=ht+tt/2,Ot=(sn()*4|0)/4,Wt=[b,0,f],oe=[-b,0,-f];c(...Q(st,Nt,lt,.1,gt),B,"V",Ot,Ot+.25,0,1,D,.74),c(...Q(Nt,st,Z,.1,gt),V,"E",Ot,Ot+.25,0,1,D,.7);for(let[et,Ct,_t]of[[st,-1,oe],[Nt,1,Wt]])c(...wt*Ct>0?[P(et,lt,.1),P(et,Z,.1),P(et,Z,gt),P(et,lt,gt)]:[P(et,Z,.1),P(et,lt,.1),P(et,lt,gt),P(et,Z,gt)],_t,"E",.3,.5,0,1,D,.7);let Me=.22,Se=gt+(W?1.7:1.55),_e=Math.abs(lt-Z)/2,Rt=(lt+Z)/2,zt=Math.max(.25,tt/2-_e*.8),F=P(st-Me,lt+wt*Me,gt),It=P(Nt+Me,lt+wt*Me,gt),Ut=P(Nt+Me,Z-wt*Me,gt),Zt=P(st-Me,Z-wt*Me,gt),St=P(ht-zt,Rt,Se),Tt=P(ht+zt,Rt,Se),Bt=_e/Math.hypot(_e,Se-gt),ee=[x*wt*.75,.66,C*wt*.75],I=[-x*wt*.75,.66,-C*wt*.75],T=(et,Ct,_t,Et,Pt)=>r.quad(...wt>0?[et,Ct,_t,Et]:[Ct,et,Et,_t],Pt,[0,0,0,0,0,0,0,0],Y);if(T(F,It,Tt,St,ee),T(Ut,Zt,St,Tt,I),wt>0?(g(It,Ut,Tt,[b*.75,.66,f*.75],Y),g(Zt,F,St,[-b*.75,.66,-f*.75],Y)):(g(Ut,It,Tt,[b*.75,.66,f*.75],Y),g(F,Zt,St,[-b*.75,.66,-f*.75],Y)),!e){let Ct=lt+wt*.32,_t=gt+.25,Et=D.map(Mt=>Math.min(1,Mt*1.03));c(...Q(ht-.75,ht+.75,Ct,.1,_t),B,"V",Ot+.0977,Ot+.1523,0,1,Et,.8);for(let Mt of[-1,1]){let Dt=ht+Mt*.75;c(...wt*Mt>0?[P(Dt,Ct,.1),P(Dt,lt,.1),P(Dt,lt,_t),P(Dt,Ct,_t)]:[P(Dt,lt,.1),P(Dt,Ct,.1),P(Dt,Ct,_t),P(Dt,lt,_t)],Mt>0?Wt:oe,"E",.02,.08,.5,.8,Et)}let Pt=P(ht-.75-.1,Ct,_t),ft=P(ht+.75+.1,Ct,_t),vt=P(ht,Ct,_t+.75),Ht=P(ht,Rt,_t+.75),Xt=P(ht-.75-.1,lt-wt*.5,_t),z=P(ht+.75+.1,lt-wt*.5,_t);wt>0?g(Pt,ft,vt,B,Et):g(ft,Pt,vt,B,Et),T(ft,z,Ht,vt,[b*.6,.8,f*.6]),T(Xt,Pt,vt,Ht,[-b*.6,.8,-f*.6])}}})};for(let _ of t)d(_),Re()&&await te();let u=([_,v,m,p,y])=>{let M=m*Math.PI/180,S=Math.cos(M),E=Math.sin(M),b=-E,f=S,x=_-Ke,C=v-je,R=p||a.lw||4.3,k=y||a.ld||3.7,H=4.2+sn()*.3,P=l[sn()*l.length|0],X=o[sn()*o.length|0].map(lt=>lt*(.9+sn()*.2)),$=(lt,Z,tt)=>[x+S*lt+b*Z,tt,C+E*lt+f*Z],U=(sn()*4|0)/4,O=[[-R/2,k/2],[R/2,k/2],[R/2,-k/2],[-R/2,-k/2]],q=[[b,0,f],[S,0,E],[-b,0,-f],[-S,0,-E]];for(let lt=0;lt<4;lt++){let Z=O[lt],tt=O[(lt+1)%4];c($(...Z,.1),$(...tt,.1),$(...tt,H),$(...Z,H),q[lt],lt%2?"E":"V",U,U+.25,0,1,P,.74)}let B=.25,V=H+1.8,K=p?Math.max(.3,(R-k)/2):.5,Q=O.map(([lt,Z])=>$(lt+Math.sign(lt)*B,Z+Math.sign(Z)*B,H)),bt=$(-K,0,V),J=$(K,0,V),ht=[0,0,0,0,0,0,0,0];if(r.quad(Q[0],Q[1],J,bt,[b*.7,.7,f*.7],ht,X),r.quad(Q[2],Q[3],bt,J,[-b*.7,.7,-f*.7],ht,X),g(Q[1],Q[2],J,[S*.7,.7,E*.7],X),g(Q[3],Q[0],bt,[-S*.7,.7,-E*.7],X),!e&&!a.lw&&!p){let lt=(tt,gt,wt,W)=>[[tt,W],[gt,W],[gt,wt],[tt,wt]].map(D=>{let Y=$(D[0],D[1],0);return[Y[0],Y[2]]}),Z=lt(R/2,R/2+1.1,-k/2+.3,k/2-.6);r.ring(Z,.1,1.9,P),r.cap(Z,1.9,[.8,.78,.73])}};for(let _ of n||[])u(_),Re()&&await te();return[s.build(),r.build()]}function Cd(i){let t=i.map(r=>[r[0]-Ke,r[1]-je]),e=new Ye,n=new Ye,s=t.reduce((r,a,l)=>{let o=t[(l+1)%t.length];return r+a[0]*o[1]-o[0]*a[1]},0);e.ring(t,0,5);{let r=e.p.length/3;t.forEach(a=>{e.p.push(a[0],5,a[1]),e.n.push(0,1,0),e.c.push(1,1,1),e.u.push(0,0)}),Mi.triangulateShape(t.map(a=>new Qt(...a)),[]).forEach(a=>{let[l,o,h]=a.map(g=>t[g]),c=(o[1]-l[1])*(h[0]-l[0])-(o[0]-l[0])*(h[1]-l[1])>0;e.i.push(...(c?a:[a[0],a[2],a[1]]).map(g=>r+g))})}return t.forEach((r,a)=>{let l=t[(a+1)%t.length],o=l[0]-r[0],h=l[1]-r[1],c=Math.hypot(o,h),g=-h/c,d=o/c,u=s>0?1.5:-1.5;n.quad([r[0],.55,r[1]],[l[0],.55,l[1]],[l[0]+g*u,.55,l[1]+d*u],[r[0]+g*u,.55,r[1]+d*u],[0,1,0],[0,0,0,0,0,0,0,0],[1,1,1]),n.quad([r[0],.1,r[1]],[l[0],.1,l[1]],[l[0],2.2,l[1]],[r[0],2.2,r[1]],[g,0,d],[0,0,0,0,0,0,0,0],[1,1,1])}),[e.build(),n.build()]}function Id({S:i,low:t,night:e,mat:n,box:s},[r,a]){let l=a[0]-r[0],o=a[1]-r[1],h=Math.hypot(l,o),c=Math.atan2(o,l),g=l/h,d=o/h,u=3.5,_=2.9,v=3.85,m=new Ye,p={},y="#f0e8d8",M="#b5382f",S="#d3cab9",E=O=>p[O]||(p[O]=Xh(O)),b=(O,q)=>[r[0]+g*O-d*q-Ke,r[1]+d*O+g*q-je],f=O=>_+.7*Math.sin(Math.PI*Math.max(0,Math.min(1,O/h))),x=(O,q,B,V,K,Q,bt,J)=>s(m,m,...b(O,q),c,B,V,K,Q,E(bt),E(J||bt)),C=(O,q,B,V,K)=>{let Q=O.map(bt=>b(...bt));m.ring(Q,q,B,E(V)),m.cap(Q,B,E(K||V))},R=(O,q,B,V=8)=>Array.from({length:V},(K,Q)=>[O+B*Math.cos((Q+.5)/V*6.2832),q+B*Math.sin((Q+.5)/V*6.2832)]),k=t?7:12,H=O=>f(h/2)+.9+(_+4.9-f(h/2)-.9)*(2*O/h-1)**2;for(let O=0;O<k;O++){let q=(O+.5)/k*h,B=f(q),V=h/k+.06;x(q,0,V,u*2,B-.7,B,M,S);for(let K of[-1,1])x(q,K*(u-.12),V,.24,B,B+.6,y),x(q,K*(u+.05),V,.14,B-.5,B-.08,["#d8463a","#efb73a","#3d8cc0","#5aa75c","#e0793a"][O%5]),q>2&&q<h-2&&x(q,K*(u+.22),.1,.1,B,H(q),M);O&&O<k-1&&x(q,0,V*.72,1.7,B,B+.5,y,"#6f8f45")}x(h/2,0,1.5,3.2,0,_,S);let P=[],X=[];for(let O of[0,h]){for(let bt of[-1,1]){let J=bt*(v+1.4);x(O,J,3.5,3.5,0,_,y),x(O,J,2.8,2.8,_,_+5,M);for(let Z of[-1,1])for(let tt of[-1,1])x(O+Z*1.25,J+tt*1.25,.8,.8,_,_+5,y);for(let Z of[-1,1])for(let[tt,gt,wt,W]of[[O+Z*1.42,J,.1,1],[O,J+Z*1.42,1,.1]])x(tt,gt,wt,W,_+.2,_+2.1,y),x(tt+(wt<W?Z*.05:0),gt+(wt<W?0:Z*.05),wt*.64,W*.64,_+.2,_+1.9,"#3a4a52"),x(tt,gt,wt,W*.9+.01,_+3.35,_+4.45,y);if(x(O,J,3.5,3.5,_+2.5,_+2.9,y),x(O,J,3.8,3.8,_+5,_+5.4,y),x(O,J,3.5,3.5,_+5.4,_+5.9,y,S),C(R(O,J,1.25),_+5.9,_+6.3,y),C(R(O,J,.98),_+6.3,_+7.7,M),C(R(O,J,1.22),_+7.7,_+8,y),C(R(O,J,.82),_+8,_+9.1,y),C(R(O,J,1.02),_+9.1,_+9.35,y),!t)for(let[Z,tt]of R(O,J,1.02))C(R(Z,tt,.16,4),_+6.3,_+7.7,y);let[ht,lt]=b(O,J);P.push(new Ds(.92,t?8:14,t?4:7,0,6.2832,0,1.5708).scale(1,1.3,1).translate(ht,_+9.35,lt)),X.push(new Nn(.13,1.9,5).translate(ht,_+11.4,lt))}let q=t?8:16,B=Array.from({length:q+1},(bt,J)=>[v*Math.cos(Math.PI*J/q),_+.9+3.4*Math.sin(Math.PI*J/q)]),V=1.1,K=[0,0,0,0,0,0,0,0],Q=(bt,J,ht)=>{let[lt,Z]=b(bt,J);return[lt,ht,Z]};for(let bt=0;bt<q;bt++){let[J,ht]=B[bt],[lt,Z]=B[bt+1];for(let gt of[-1,1])m.quad(Q(O+gt*V,J,ht),Q(O+gt*V,lt,Z),Q(O+gt*V,lt,_+5),Q(O+gt*V,J,_+5),[g*gt,0,d*gt],K,E(M));let tt=Math.hypot(J+lt,ht+Z-2*_-1.8)||1;m.quad(Q(O-V,J,ht),Q(O-V,lt,Z),Q(O+V,lt,Z),Q(O+V,J,ht),[d*(J+lt)/tt,-(ht+Z-2*_-1.8)/tt,-g*(J+lt)/tt],K,E("#8f2822"))}x(O,0,2.5,v*2,_+5,_+5.4,y);for(let bt of[-1,1])x(O+bt*1.1,0,.2,v*2,_+5.4,_+5.9,y)}let $=O=>Array.from({length:15},(q,B)=>[h+1+O*Math.cos((B/14-.5)*Math.PI),O*Math.sin((B/14-.5)*Math.PI)]);C($(5.2),0,_-.5,M),C($(6.9),_-.5,_,y,S),m.ring($(6.8).map(O=>b(...O)),_,_+.6,E(y)),$(6.4).forEach((O,q)=>q%2||C(R(...O,.3,6),0,_-.5,y)),x(-2.7,0,2.6,12.6,0,_,M,S),x(-3.9,0,.2,12.6,_,_+.6,y);for(let[O,q]of[[-2.7,6.3],[h+2.2,6.9]])for(let B of[-1,1])for(let V=0;V<5;V++)x(O,B*(q+.35+V*.7),2,.74,0,_*(1-(V+1)/6),y);let U=(O,q,B)=>{let V=n(t,{roughness:.7,emissive:16758903,emissiveIntensity:0,...q}),K=new ye(O,V);e.push([V,"emissiveIntensity",0,B]),K.castShadow=K.receiveShadow=!0,i.add(K)};U(m.build(),{vertexColors:!0,side:Xe},.11),U(di(P),{color:2574187,roughness:.4},.03),U(di(X),{color:14727258},.3);for(let O of[-1,1])U(new Ns(new ds(Array.from({length:13},(q,B)=>{let V=B/12*h,[K,Q]=b(V,O*(u+.22));return new j(K,H(V),Q)})),t?16:30,.15,5),{color:12595243},.1)}var qa=[[552.4,824,29,5.2,64],[574.6,831.8,26.4,5,-24],[486.2,1247.9,85.1,10.2,157],[491.8,1261.2,85.2,9.7,157],[508.8,1300.9,84.8,9.6,157],[480.9,1235.5,85,8.5,157],[560.5,1216.1,62.4,10.3,158],[424.9,1305.1,63.7,9.7,157],[419.4,1291.8,63.6,9.7,157],[413.9,1278.6,63.3,9.7,157],[431.6,1318,61.5,9.9,157],[564.4,1230.4,58.3,9.7,157],[567.9,1244.8,54.4,10.1,157],[408.6,1266.2,63.8,8.3,157],[571.7,1258.7,49.8,9.9,157],[575.3,1272.8,45.8,9.7,157],[578.9,1286.9,41.6,9.9,156],[441.2,1329.2,50.3,9.1,159],[463.4,1337.1,22.9,9.7,155],[513.3,1315.8,85.7,9.7,157],[523.1,1327.4,77.5,9.7,158],[583,1301.2,34.9,9.7,158],[441.8,1342,19.1,4.9,158],[473.8,1343.5,26,4.9,159],[533.4,1333.8,65.8,4.9,158],[586.7,1311.9,36.3,4.9,157],[489,1295.2,52.4,4.9,158],[602.5,1241.3,119.5,9.7,83],[595.4,972.7,86.2,8.9,66],[444.1,854.5,74.6,9.9,67],[416.9,864.4,73,9.8,67],[570.7,981.1,81.7,8.6,67],[430.2,858.9,73.2,9.5,67],[558.5,986.2,81.8,8.5,67],[403.4,869.7,72.3,9.5,67],[546.5,991.3,81.7,8.4,67],[582.6,976,81.8,8.3,67],[580.4,1071.2,77.7,8.5,67],[625.9,1043,65.6,9.8,67],[616.5,1055.9,77.6,8.3,67],[390.4,873.8,72.2,7.9,67],[630.9,1123.2,43.2,8.5,67],[606.7,1133.4,43,8.5,67],[642.9,1118.4,43.6,8.3,67],[618.7,1128.3,43,8.3,67],[658.1,1118.1,32.9,10.3,67],[536.5,1000.3,40.2,7.7,67],[595.8,1140.1,38.1,8,67],[566.1,1070.3,38.1,7.7,67],[524.9,972.7,20.2,8,67],[577.2,1096.5,19.2,7.5,67],[650.1,1099.4,10.3,8.3,157],[640.7,1076.7,9.5,8.3,157],[557,1048.5,9.7,7.7,67],[545.8,1022.3,9.7,7.7,67],[457,847.8,71.6,9.1,64],[471,849,49.8,5.5,65],[537.1,826.5,55.2,6.1,68],[503.6,921.2,65.9,5.5,66],[513.6,915.7,67.3,8.5,66],[549.8,897.7,73.7,8.5,68],[561.1,893.8,72.4,6.7,69],[483.2,844.9,56.7,9.1,68],[495.3,840.4,56.3,9.1,68],[509.9,834.9,56.2,9.1,68],[522.7,830,56.1,9.1,68],[490.5,923.6,69.7,5.5,69],[523.4,1000.9,79.4,5.5,68],[557.4,1081.8,74.5,5.5,67],[394.3,1048.1,71.1,9.7,157],[405.8,1074.4,71.6,9.5,157],[400,1061.2,71.6,9.4,157],[376.8,1006.1,71.5,9.1,157],[323.6,881.4,71.8,9,157],[351.4,946.8,71.7,9,157],[329,894,71.4,9,157],[333.8,1089.2,64,9.7,157],[339.3,1102.7,63.5,9.7,157],[316.8,1049.5,63.7,9.6,157],[328,1076.1,63.5,9.6,157],[334.6,906.7,71,8.5,157],[322.3,1062.8,63.2,9.6,157],[410.8,1086.9,71.9,7.9,157],[371.3,994.1,71.5,7.9,157],[310.5,1034.5,63.5,8.9,157],[356.6,959,71.1,7.9,157],[361.4,970.6,71.4,7.8,157],[366.6,982.4,71.3,7.7,157],[286.3,974.4,60.7,8.9,157],[275.1,946.6,59.5,9,157],[280.2,959.4,60.1,8.8,157],[265.1,921.2,58.7,9,157],[260,908.4,57.9,9.1,157],[344.6,1115.1,63.7,8.3,157],[270.1,934.1,59.1,8.6,157],[305.3,1022.2,63.2,8,157],[300.6,1010.4,62.7,8,157],[296.4,998.3,61,8.1,157],[291.5,986.5,60.6,8,157],[337.3,937.2,52.3,5.4,157],[410.3,976.9,36.9,5,67],[396.1,943,36.9,4.9,67],[392.9,1035.2,26.4,5.2,157],[445.6,1060,30.4,4.5,67],[374.9,1042.9,13.3,5.2,157],[369.4,878,37.9,5.5,66],[433.2,1139.7,71.4,8.9,157],[450.6,1181,71.8,8.9,157],[461.5,1206.3,71.4,8.8,157],[456.1,1193.7,71.2,8.7,157],[417.9,1103.1,71.5,8.5,157],[372.5,1180.7,63.2,9.6,157],[377.8,1194.1,63.7,9.4,157],[466.5,1218.7,71.9,8.3,157],[384.7,1209,63.5,9.4,158],[395.3,1234.4,63.5,9.2,157],[422.9,1115.2,71.3,8.1,157],[427.9,1127.3,71.3,8.1,157],[366.7,1167.8,63.6,9.1,157],[389.8,1221.8,63.4,9.1,157],[361.5,1155.4,64,8.6,157],[356.8,1143.5,63.2,8.6,157],[400.2,1246.7,64.3,8.3,157],[351.7,1131.4,63.4,8.4,157],[436.6,1171.4,52.2,5.3,157],[463.1,1095.5,27.6,4.9,68],[497.8,1182.9,46.2,5.5,69],[713.2,881.6,60.9,10.4,157],[718.7,894.9,61,10.3,157],[780.8,1041.4,61,10.3,157],[730,921.3,61.1,10.3,157],[724.5,908.1,61,10.3,157],[735.6,934.7,61,10.2,157],[741.1,947.8,60.9,9.9,157],[747.9,963.4,60.3,9.7,157],[753.2,976.1,60.8,9.3,157],[758.4,988.4,60.7,9.2,157],[706.8,866.6,61,9.1,157],[837.2,1017.8,53.4,10.2,156],[763.6,1000.8,60.4,8.8,157],[786.1,1054.2,60.9,8.7,157],[830.6,1002.1,53.3,9.9,157],[791.3,1066.2,61,8.6,157],[804.3,939.4,53.1,9.8,157],[797.8,924,53,9.6,157],[825.2,989.4,53.1,9.4,158],[814.7,964.7,52.9,9.2,157],[809.4,952.3,52.9,9.1,157],[819.9,977,52.8,9.1,157],[842.6,1030.2,53.6,8.8,157],[847.7,1042.3,53.2,8.7,157],[795.9,1077.5,61.5,7.2,157],[852.7,1053.5,53.6,7.7,157],[693.6,928.8,81.7,3.5,67],[785.4,1023.2,37.7,6.1,157],[722.1,996,49.6,3.5,67],[752.3,1067.5,12.2,3.5,68],[757,1078.4,12.3,3.4,67],[738.5,783,48.4,8.5,159],[743.4,795.8,52.7,9.7,158],[748.5,808.9,50.3,5.5,159],[753.4,820.4,50.7,5.5,157],[757.7,831.1,50.5,9.7,158],[762.8,843.3,51.1,9.7,158],[770.5,855.7,52.6,9.1,160],[687.4,833.5,70.7,5.5,158],[697.4,843.6,60,4.9,157],[701.7,853.6,60.9,9.7,158],[668.2,874.9,34.7,5.5,68],[691.9,800.1,37.4,4.9,158],[892.4,1336.1,64.1,9.4,111],[879.9,1331.4,64,9.4,111],[867,1326.6,64.1,9.3,111],[918.3,1346.1,64,9.2,111],[828.4,1311.6,64.5,9.1,111],[931.1,1350.8,64.1,9.1,111],[905.6,1341.2,64,9.1,111],[877.3,1260.9,56.8,9.5,111],[902.8,1270.8,56.9,9.4,111],[890.1,1266.1,56.8,9.4,111],[941.7,1285.8,56.4,9.4,111],[864.5,1256.1,56.8,9.3,111],[954.3,1290.7,57.1,9.2,111],[851.7,1251.2,56.5,9.3,111],[961.8,1233.3,46.9,9.6,111],[943,1355.5,63.7,6.9,111],[884.7,1203.6,47.1,9.3,111],[974.5,1238.2,46.9,9.3,111],[910.2,1213.5,47,9.3,111],[948.8,1228.3,46.7,9.3,111],[936.1,1223.5,46.9,9.2,111],[897.5,1208.8,46.7,9.2,111],[923.2,1218.2,46.9,9.1,111],[817.2,1307.5,64.3,6.1,111],[971.2,1203.7,61.1,6.4,21],[965.9,1295.2,56.5,6.6,111],[985.9,1242.5,46.9,6.3,111],[915,1182.3,50.8,5.8,21],[856,1202.5,28.4,3.7,111],[872.9,1167.4,10.1,7.2,21],[882.3,1170.4,10.2,6.3,22],[863.6,1182.7,14.3,3.9,110],[681.2,1101.6,45.2,8.9,67],[716.9,1086.2,44.6,8.7,67],[728.8,1081.4,45.1,8.1,67],[648.4,924.5,38,8.9,67],[665.3,964.6,38,8.8,66],[612.8,939.5,37.9,8.8,68],[629.8,979.8,38.1,8.7,67],[669.6,1106.1,44.7,7.4,67],[660.5,919.3,38.2,8.5,67],[631.4,884.4,34.5,8.7,67],[595.7,899.4,34.6,8.6,67],[643.3,879.4,34.6,8.3,67],[617.9,984.7,37.9,7.5,67],[584.3,904.4,34.5,7.4,67],[701.9,1050.2,24.6,8.9,67],[582.4,867.9,24.8,8.6,67],[666.1,1065.3,24.3,8.7,67],[618.1,853,24.6,8.6,67],[713.6,1045.1,24.3,8.3,68],[630,848,24.7,8,68],[570.8,873,24.9,7.4,68],[673.6,950.7,19.2,8.5,69],[680.8,968.2,19.4,8.5,65],[604.7,953.2,19.1,7.5,68],[597.5,935.9,19.2,7.4,65],[656.8,1075.8,12.4,7,68],[602,859.4,26.7,4.9,65],[588.2,865.8,26.7,4.9,65],[616.5,890.5,36.1,4.9,65],[602.8,896.9,36.1,4.9,65],[635,929.9,39.4,4.9,65],[621.2,936.4,39.4,4.9,65],[653.5,969.4,39.3,4.9,65],[639.7,975.8,39.3,4.9,65],[692.9,1053.6,25.9,4.9,65],[679.2,1060.1,25.9,4.9,65],[709.4,1088.9,46.1,4.9,65],[695.7,1095.3,46.1,4.9,65],[956.4,808,116,5.5,65],[988,881.3,38.2,5.5,68],[624.9,760.9,13.6,5,67],[646,753.4,36.6,5.7,-16],[642.4,760.7,23.3,4.6,-22],[661.2,755.6,11.4,5.5,-22],[668.7,748.1,13.6,6.4,67],[638.4,792.4,34.3,5.2,67],[642.3,790.7,34.3,3.9,67],[650.4,787.3,34.3,3.6,67],[655.6,785.1,34.3,3.6,67],[664.8,783.6,29.8,4.1,67],[670,781.4,29.8,4.1,67],[676.8,769.2,13.4,7.5,67],[688.1,779.6,20.4,6.1,-23],[691,786.3,20.4,4.8,-23],[707.3,736.7,13.1,6.1,67],[714.3,753.4,12.8,6.1,67],[725.4,726.8,31.1,5.2,-18],[728,732.9,30.9,4.6,-23],[731.8,741.8,30.9,5.5,-23],[734.7,748.7,30.9,5.2,-23],[714.8,768.3,20.4,6.1,-23],[718,774.8,19.6,4.8,-23],[741,756.9,27,5.7,-23],[743.9,763.7,27,5,-23],[762,734.8,43.2,4.6,67],[650.3,828.1,20.2,5.7,67],[659.7,824.1,20.2,3.9,67],[665.2,821.8,20.2,3.9,67],[672.5,818.7,20.2,5.7,67],[774.7,870.5,46.8,5,-21],[778.4,878.6,47.7,5,-22],[782,886.3,48.6,5,-22],[785.7,894.3,49.6,5,-22],[789.3,902,50.5,5,-22],[793,910,51.5,5,-22]],Pd=[[784.8,772,39,2.11],[784.2,783.6,39,1.21],[798.8,759,39,-.42],[809.1,752.9,39,-.46],[828.3,745.3,39,-.35],[839.2,739.8,39,-.17],[857.8,741.3,39,.09],[867.5,749.5,39,1.19],[915.6,760.5,39,.22],[925,769.6,39,1.22],[913.8,797.6,39,-.65],[920.8,792.1,39,-.43],[941.5,811.6,39,1.16],[941.5,823.5,39,2.03],[939.6,857,39,-.74],[946,850.9,39,-.55],[965.8,880.1,39,.27],[975,888.6,39,1.18],[962.8,911.8,39,-.74],[969.8,905.6,39,-.47],[988,919.3,39,1.23],[987.1,932.1,39,2.09],[959.8,973.2,39,1.26],[958.8,985.4,39,2.08],[943.3,1016.8,39,-.37],[951.5,1007.6,39,-1.39],[878.8,1006.7,39,1.14],[887.9,1015.2,39,.2],[909.8,1025.8,39,.48],[922.3,1025.2,39,-.57],[424.1,922.7,39,-1.26],[433.3,913.5,39,-.34],[444.9,971.3,39,.53],[455.8,972.6,39,-.3],[424.8,951.2,39,1.22],[447,1005.2,39,.98],[479.2,1019.5,39,1.06],[467.9,1053.8,39,1.22],[489.6,1078.8,39,-1.48],[496.3,1069.7,39,-.42],[512.4,1130.5,39,.52],[525.5,1131.2,39,-.36],[491.1,1107.4,39,1.23],[735,1247,51,-.09],[752.8,1262.9,51,1.45],[725.1,1271.1,51,1.45],[740.2,1290,51,-.26],[699.6,1319.8,51,-.22],[704.6,1342.9,51,-.22],[780.7,1312.8,51,.77],[760.8,1329.4,51,-.2],[733.1,1321.2,51,1.35]],Ld=[[[801.2,810.7],[811.5,800.4],[843.2,786.4],[861.4,782.7],[868.7,786.4],[900.4,837.5],[934.5,910.5],[940.6,942.8],[931.4,956.8],[887.6,975],[868.1,973.8],[861.4,967.1],[834.7,908.1],[824.9,864.9],[802.4,821.1]],[[849.9,871],[859,863.7],[882.7,858.8],[886.4,867.9],[883.3,888],[891.9,900.2],[875.4,904.4],[873.6,897.1],[855.4,886.2]],[[869.4,900.2],[881.5,920.3],[873.6,931.8],[868.7,908.1]],[[873.6,934.9],[893.7,924.5],[912,920.3],[904,934.9],[893.7,940.9],[875.4,939.7]],[[893.7,895.3],[898.6,895.9],[904.7,915.4],[893.7,902]],[[1079.6,1141.9],[1057.9,1103],[1044.3,1093.9],[1037.3,1102.8],[1011.6,1111.2],[978,1112.3],[975.6,1116.5],[1010.5,1121.2],[1047.1,1108.6],[1055.9,1116.7],[1050.7,1131],[1013.4,1142.2],[969.6,1137.8],[967.3,1142.5],[1016.6,1155.3],[1061.7,1139],[1073.2,1147.4],[1070,1161.7],[1016.2,1176.3],[960.8,1163.2],[955.5,1171.5],[1027.9,1197.8],[1037,1183.2],[1076.1,1162.9]],[[1023.6,1003.5],[859.2,1068.6],[862,1101.9],[879.4,1131.9],[879.1,1144.7],[947.7,1167.6],[949.1,1159.3],[897.5,1131.9],[866.8,1085.2],[872.4,1073],[885.9,1072.9],[910.3,1115.9],[959,1139.5],[959.3,1134.6],[925.6,1111.2],[913.2,1096.9],[900.1,1067.1],[906.2,1057.9],[916.7,1057.8],[934.8,1091.9],[966.4,1114.2],[967.8,1108.5],[941.9,1083.4],[928.1,1060.7],[928.7,1054],[933.1,1046.4],[949.1,1048.2],[959.4,1073],[976.3,1087.3],[978.4,1080.3],[964.4,1052.3],[970.4,1035.7],[982.6,1026.3],[1009.9,1027.7],[1020.4,1054.3],[1018,1070.3],[1008.3,1078],[987.6,1083.7],[985.4,1091.4],[1007,1090.8],[1030.6,1078.6],[1041.4,1084]],[[179.2,872.8],[394.6,1369.4],[592.4,1357.8],[616.8,1397.4],[629,1397.4],[617.4,1381],[615,1353],[596.7,1334.7],[529.8,1357.2],[461.6,1361.5],[423.9,1357.2],[395.3,1343.8],[375.8,1322.5],[187.7,872.8]],[[703.4,1363.9],[712.2,1360.8],[723.8,1366.5],[723.7,1384.8],[733.7,1395.9],[735.4,1405.2],[726.4,1415.8],[699.7,1403.5],[699,1397.2],[715.6,1390],[717,1384.3]]],qh=[[[207.2,846.6],[302.1,826.5],[319.2,868.5],[226.7,907.5],4],[[1100.6,1253.2],[1155.4,1274.5],[1142,1299.4],[1086,1277.5],7]];var Hs=[[535.3,501.8],[530.8,492.7],[529.3,491.2],[527.1,490],[525.2,489.4],[489.9,477.5],[485.2,476.9],[475.4,481.2],[474.7,481.2],[462.4,453.8],[462.5,453.2],[479,446],[480.6,447.7],[489.2,445.5],[496.3,444.7],[500.4,444.6],[505.5,445],[508.7,442.9],[511.4,441.9],[514.2,441.3],[517.1,441.3],[519.5,441.9],[521.4,442.6],[523.9,444],[526.6,446.7],[528.3,449.2],[529.8,452.9],[531.5,455.3],[535,458.1],[540.2,463.2],[542.9,467],[548.5,478.5],[553.3,487.7],[554.6,491.2],[554.3,492.6],[553.4,493.6]],Br=[16,26],Ya=[[473.2,483.2],[460.6,454],[458.8,452],[457,447],[457.3,445],[459.4,443.2],[461.9,442.6],[463.8,443.3],[476.8,440.3],[495.4,435.9],[512.9,431.8],[517.1,430.2],[526.2,428.1],[528.8,428.5],[530.9,430.9],[537.8,446.6],[545.7,464.5],[556.8,488.5],[557.1,492.1],[555.8,494.3],[539,501.8],[525.6,507.8],[522.4,499.9],[495.9,512.1],[484.6,487.6],[476.9,490.9]],Zx=[[474.6,483],[487,478.4],[526,490.6],[534.4,502.8],[525.6,507.4],[521.6,498.6],[514,493.6],[506,489.6],[496,489.6],[486,484.6],[477,489.6]],Nd=[[486.6,485],[496,490.2],[506,490.2],[514,494.2],[520.8,499],[520,502.3],[498,512]],Ud=[[[497.3,435.6],[503,433.8],[509,432.2],[514,431.4],[515,432.6],[512,435],[505,437],[499.5,437.4]],[[479.3,439.4],[485,437.8],[491,436.4],[494.6,436.6],[495.4,439],[492,440.5],[485,441.8],[479.5,441.6]],[[457.9,446],[460,444],[467,442.4],[474,441.4],[474.2,443.4],[468,445.6],[464.5,444.8],[461,446],[460.5,449.5],[458.4,449.6]],[[530.6,439.6],[533,439.2],[534.6,443.6],[532.4,444.2]],[[534.6,447.4],[537,448],[539.6,453],[536.4,453.4]]],ac=[[450.4,434.6],[523.4,418.4],[559.9,409.4],[601.3,396.8]],Fd=[[[543.4,435.5],[561.5,477.5],7.6],[[529,402.3],[518.4,379.5],9.4]],Od=[[517.1,410.9],[521,427.2],[527,427.4],[531.6,430],[552.6,423.6],[556.4,418.9],[552.2,402],[542.8,405.4],[521.3,411.5]],Dd=[[[459.5,457.1],[473.1,451.1],[483.4,473.2],[470.4,479.3]],[[528.4,485.1],[542.6,479.1],[547.7,491.8],[534,497.9]]],Yh=[[481.4,460.7],[482.7,456.6],[492.7,453.4],[501.3,453.6],[520.9,462.1],[525.6,465],[532.7,472.9],[530.6,478.6],[525.9,481.4],[486.3,468.6]],$h=[[501.3,454.4],[503.1,449.4],[506.3,448.6],[511,448.4],[516.3,449.6],[520,452.2],[522.4,455],[520.9,462.1],[507,458.6]],Jx=[[486.8,461.8,11],[494,462.1,14.6],[502.2,465,14.6],[513.2,469.8,14.2],[521.6,471.8,14.2],[527.9,475.2,9.4]];var oc=[[506.5,402],[481,410],[472,395.3],[491,385.6]],Bd=[[509,411.6],[482,417],[469.8,396],[490.8,382.6],[513.5,401]],zd=(i,t,e)=>i.map(n=>[n[0]+t,n[1]+e]),kd=(i,t)=>i.map((e,n)=>{let s=i[Math.max(0,n-1)],r=i[Math.min(i.length-1,n+1)],a=Math.hypot(r[0]-s[0],r[1]-s[1]);return[e[0]-(r[1]-s[1])/a*t,e[1]+(r[0]-s[0])/a*t]});function Gd({g:i,k:t,X:e,Y:n,path:s,fill:r,spline:a},l=0,o=0){let h=v=>zd(v,l,o),c=(v,m,p,y)=>{s(i,v),i.strokeStyle=p,i.lineWidth=m*t,i.lineCap=y?"butt":"round",y&&i.setLineDash(y.map(M=>M*t)),i.stroke(),i.setLineDash([]),i.lineCap="round"},g=h(Ya),[d,u]=[e(517+l),n(452+o)];r(g,"#dfd5c4"),i.save(),s(i,g,1),i.clip(),i.strokeStyle="rgba(176,156,126,.5)",i.lineWidth=.5*t;for(let v of[15,18.5,22,25.5])i.beginPath(),i.arc(d,u,v*t,0,7),i.stroke();i.restore(),s(i,g,1),i.strokeStyle="#c9bea9",i.lineWidth=.7*t,i.stroke(),r(h(Zx),"#7d8184"),r(h(Nd),"#83a860"),r(h([[494.5,497],[501,495.5],[505.4,499.6],[502,504.5],[496,504]]),"#dccfae"),c(h([[488.6,487.4],[493,499],[498.4,509.6]]),1,"#e9e1cf"),c(h([[518,501],[505,499.6]]),1,"#e9e1cf"),r(h(Bd),"#c8bb9f"),r(h(oc),"#a9a498"),Ud.forEach(v=>{r(h(v),"#79a154"),s(i,h(v),1),i.strokeStyle="#efe8da",i.lineWidth=.6*t,i.stroke()}),s(i,h(Hs),1),i.strokeStyle="rgba(60,62,58,.4)",i.lineWidth=2.4*t,i.stroke();let _=a(h(ac),!1);for(let v of[-2.85,2.85])c(kd(_,v),.3,"#eceae2",[2.4,2.8]);for(let[v,m,p]of Fd){let y=h([v,m]),M=[(v[0]+m[0])/2+1.6+l,(v[1]+m[1])/2-.7+o];c(y,p+1,"#d3ccbc"),c(y,p,"#7ba457"),c(a([y[0],M,y[1]],!1),1.5,"#ead9bd")}r(h(Od),"#62676b"),i.fillStyle="#e9e7df";for(let[v,m,p,y,M]of[[520.3,419.1,.217,.976,8.6],[553.6,411,.239,.971,8.6],[532.1,408.9,.906,-.423,9.6],[540.7,428.4,.919,-.395,8.4]]){i.save(),i.translate(e(v+l),n(m+o)),i.rotate(Math.atan2(y,p));for(let S=-M;S<=M;S+=1.25)i.fillRect((S-.32)*t,-1.25*t,.64*t,2.5*t);i.restore()}}function Vd({n:i,nk:t,RX:e,RY:n},s=0,r=0){i.beginPath(),Ya.forEach((a,l)=>i[l?"lineTo":"moveTo"]((a[0]+s-e)*t,(a[1]+r-n)*t)),i.closePath(),i.fillStyle="#7d5526",i.fill()}function Hd({op:i,o:t},e=0,n=0){for(let s of[Ya,Od,Bd])i(zd(s,e,n),1),t.fill(),t.lineWidth=2,t.stroke()}function Wd({tp:i,low:t,rnd:e,along:n},s=0,r=0){let a=t?1.7:1,l=(o,h,c)=>{let g=o.map(p=>p[0]),d=o.map(p=>p[1]),u=Math.min(...g),_=Math.max(...g),v=Math.min(...d),m=Math.max(...d);for(let p=0;p<h/a;p++){let y=u+e()*(_-u),M=v+e()*(m-v);wn(o,y,M)&&i.push([y+s,M+r,c+e()*.3])}};n([ac[0],[517,419.8]],0,4.4*a,(o,h)=>i.push([o+s,h+r,.5+e()*.3])),n([[555,410.6],ac[2],ac[3]],0,3*a,(o,h)=>i.push([o+s,h+r,.3+e()*.12])),Ud.forEach((o,h)=>l(o,h<3?22:6,.6)),l(Nd,46,.65);for(let[o,h,c]of Fd)for(let g of[-1,1])n([o,h],g*c*.36,4*a,(d,u)=>i.push([d+s+e()-.5,u+r+e()-.5,.75+e()*.35]))}function Xd({S:i,mat:t,low:e,night:n,col:s,tex:r,mkc:a,box:l,spline:o,rnd:h},c=0,g=0){let d=Z=>Z.map(tt=>[tt[0]+c-Ke,tt[1]+g-je]),u=new Ye,_=new Ye,v=new Array(8).fill(0),m=8.3,p=(Z,tt,gt,wt,W,D,Y,st,Nt)=>l(u,u,Z+c-Ke,tt+g-je,gt,wt,W,D,Y,s(st),s(Nt||st)),y=(Z,tt,gt)=>{let wt=d(Z),W=u.p.length/3;wt.forEach(D=>{u.p.push(D[0],tt,D[1]),u.n.push(0,1,0),u.c.push(...gt),u.u.push(0,0)}),Mi.triangulateShape(wt.map(D=>new Qt(...D)),[]).forEach(D=>{let[Y,st,Nt]=D.map(Wt=>wt[Wt]),Ot=(st[1]-Y[1])*(Nt[0]-Y[0])-(st[0]-Y[0])*(Nt[1]-Y[1])>0;u.i.push(...(Ot?D:[D[0],D[2],D[1]]).map(Wt=>W+Wt))})},M=(Z,tt,gt,wt,W,D,Y,st,Nt,Ot,Wt,oe)=>{let Me=gt[0]-tt[0],Se=gt[1]-tt[1],_e=Math.hypot(Me,Se)||1;Z.quad([gt[0],D,gt[1]],[tt[0],D,tt[1]],[wt[0],Y,wt[1]],[W[0],Y,W[1]],[Se/_e,0,-Me/_e],Z===_?[Nt,Ot,st,Ot,st,Wt,Nt,Wt]:v,oe||[1,1,1])},S=Hs.length,E=d(Hs),b=s("#eceae4"),f=0;Hs.forEach((Z,tt)=>{let gt=E[tt],wt=E[(tt+1)%S],W=Math.hypot(wt[0]-gt[0],wt[1]-gt[1])/12.8,D=f+W;tt<8?(M(u,gt,wt,gt,wt,0,2.3,0,0,0,0,s("#a5a7a6")),M(u,gt,wt,gt,wt,2.3,m,0,0,0,0,s("#d9d5cb"))):(tt<Br[0]||tt>=Br[1])&&(M(_,gt,wt,gt,wt,0,3.1,f,D,.5,.68),M(_,gt,wt,gt,wt,3.1,m,f,D,0,.5)),f=D,(tt<Br[0]||tt>=Br[1])&&M(u,gt,wt,gt,wt,m,m+.5,0,0,0,0,b)}),y(Hs,m,s("#b5aba4"));let x=o(d(Hs.slice(Br[0],Br[1]+1)),!1,e?1:2),C=Z=>kd(x,-Z),R=[0];x.forEach((Z,tt)=>{tt&&R.push(R[tt-1]+Math.hypot(Z[0]-x[tt-1][0],Z[1]-x[tt-1][1]))});let k=R[R.length-1],H=8.9,P=C(1.7),X=C(2.1),$=C(1.2),U=Z=>2.6+2*Math.sin(Math.PI*R[Z]/k)**1.5,O=s("#e2a93f"),q=Z=>C(1.7*U(Z)/H)[Z],B=Z=>C(1.7*U(Z)/H+.5)[Z];for(let Z=0;Z+1<x.length;Z++){let tt=R[Z]/12.8,gt=R[Z+1]/12.8;M(_,x[Z],x[Z+1],P[Z],P[Z+1],0,H,tt,gt,.5,1),M(u,X[Z],X[Z+1],X[Z],X[Z+1],H-.1,H+.45,0,0,0,0,b);let wt=B(Z),W=B(Z+1),D=q(Z),Y=q(Z+1),st=U(Z),Nt=U(Z+1),Ot=[W[1]-wt[1],0,wt[0]-W[0]],Wt=Math.hypot(...Ot);u.quad([W[0],Nt-.3,W[1]],[wt[0],st-.3,wt[1]],[wt[0],st+.3,wt[1]],[W[0],Nt+.3,W[1]],Ot.map(oe=>oe/Wt),v,O),u.quad([W[0],Nt+.3,W[1]],[wt[0],st+.3,wt[1]],[D[0],st+.3,D[1]],[Y[0],Nt+.3,Y[1]],[0,1,0],v,O)}{let Z=[...X,...[...x].reverse()].map(tt=>[tt[0]+Ke-c,tt[1]+je-g]);y(Z,H+.45,b);for(let tt=x.length-1;tt>0;tt--)M(u,x[tt],x[tt-1],x[tt],x[tt-1],m,H+.45,0,0,0,0,b)}{let Z=new Ye,tt=.2,gt=.8,wt=[];x.forEach((st,Nt)=>{let Ot=(R[Nt]/k-tt)/(gt-tt);Ot>-.06&&Ot<1.06&&wt.push([$[Nt],Ot])});for(let st=0;st+1<wt.length;st++){let[Nt,Ot]=wt[st],[Wt,oe]=wt[st+1];Z.quad([Nt[0],H+.55,Nt[1]],[Wt[0],H+.55,Wt[1]],[Wt[0],H+2.55,Wt[1]],[Nt[0],H+2.55,Nt[1]],[0,0,1],[1-Ot,0,1-oe,0,1-oe,1,1-Ot,1],[1,1,1])}let[W,D]=a(1024,112);D.font='700 104px "Times New Roman", "Noto Serif", Georgia, serif',D.textAlign="center",D.textBaseline="middle",D.fillStyle="#d3203c",D.fillText("VINCOM MEGA MALL",512,60,1012);let Y=new Sn({map:r(W),transparent:!0,side:Xe,toneMapped:!1,depthWrite:!1});i.add(new ye(Z.build(),Y))}{let Z=x.length>>1,tt=x[Z],gt=x[Z-1],wt=x[Z+1],W=Math.atan2(wt[1]-gt[1],wt[0]-gt[0]),D=C(.4)[Z];l(u,u,D[0],D[1],W,4.4,1.6,0,2.3,s("#c3c6c7"));let Y=C(1.25)[Z];l(u,u,Y[0],Y[1],W,3.4,.1,0,1.9,s("#33474d"))}for(let Z of Dd)u.ring(d(Z),m,10,s("#dedad1")),u.cap(d(Z),10,s("#f2f0e9"));u.ring(d(Yh),m,9.7,s("#dcd8cf")),y(Yh,9.7,s("#eeece5")),u.ring(d($h),m,10.4,s("#dcd8cf")),y($h,10.4,s("#f4f2ec"));{let Z=17.5*Math.PI/180,tt=Math.cos(Z),gt=Math.sin(Z);for(let[wt,W,D]of Jx)for(let Y of[-1,0,1])p(wt-gt*Y*D/3,W+tt*Y*D/3,Z,6.9,D/3-.45,9.7,9.95,"#55617a",Y?"#26344f":"#2c3b58")}for(let Z=0,tt=0;Z<500&&tt<(e?16:44);Z++){let gt=460+h()*94,wt=444+h()*56;[[2.2,0],[-2.2,0],[0,2.2],[0,-2.2]].every(([W,D])=>wn(Hs,gt+W,wt+D)&&![...Dd,Yh,$h].some(Y=>wn(Y,gt+W,wt+D)))&&(tt++,p(gt,wt,tt%3?.3:1.15,1.8+h()*1.2,1.3,m,m+.7+h()*.6,"#bfc2c3",tt%2?"#d6d8d8":"#a3a8aa"))}for(let Z=0;Z<5;Z++){let tt=.14+Z*.18,gt=525.2+(489.9-525.2)*tt,wt=489.4+(477.5-489.4)*tt;p(gt-.05,wt+.15,.325,3.2,.3,0,1.9,"#6f7679")}{let Z=oc.reduce((Y,st)=>[Y[0]+st[0]/4,Y[1]+st[1]/4],[0,0]),tt=Y=>d(oc.map(st=>{let Nt=Math.hypot(st[0]-Z[0],st[1]-Z[1]);return[st[0]+(st[0]-Z[0])/Nt*Y,st[1]+(st[1]-Z[1])/Nt*Y]})),gt=tt(-.5),wt=tt(0),W=tt(.5),D=(Y,st,Nt,Ot,Wt)=>M(u,Y[st],Y[(st+1)%4],Y[st],Y[(st+1)%4],Nt,Ot,0,0,0,0,s(Wt));for(let Y=0;Y<4;Y++){for(let st=0;st<5;st++)D(gt,Y,st*1.36,st*1.36+1,"#6f6d67"),D(wt,Y,st*1.36+1,st*1.36+1.36,"#cbc7bd");D(W,Y,3.9,7.7,"#5d9c84")}y(oc,6.8,s("#bfbab0")),p(489.5,398,-.47,8.6,6.2,6.8,9.4,"#a7a39a","#b9b5ac");for(let Y=-2;Y<3;Y++)for(let st=-1;st<2;st++)(Y||st)&&p(489.3+Y*5.1+st*2.9,398.2-Y*1.7+st*5.2,-.3,.5,.5,6.8,8,"#a8a095")}let V=e?1:2,[K,Q]=a(512*V,256*V),[bt,J]=a(256,128);Q.scale(V,V),J.scale(.5,.5),J.fillStyle="#05080c",J.fillRect(0,0,512,256);for(let Z=0;Z<16;Z++)for(let[tt,gt]of[[0,42],[42,42],[84,44]])Q.fillStyle=["#28626d","#2f6f79","#235863","#37808a"][h()*4|0],Q.fillRect(Z*32,tt,32,gt),Q.fillStyle="rgba(190,225,230,.16)",Q.beginPath(),Q.moveTo(Z*32,tt+gt),Q.lineTo(Z*32+20,tt),Q.lineTo(Z*32+30,tt),Q.lineTo(Z*32+10,tt+gt),Q.fill(),Q.fillStyle="#16434c",Q.fillRect(Z*32,tt,1.6,gt),Q.fillRect(Z*32,tt,32,1.4),J.fillStyle=tt>80?["#ffe2ad","#ffd28a","#fff0d0"][h()*3|0]:h()<.6?["#2b6f86","#3f8ba0","#d9a860"][h()*3|0]:"#10323d",J.fillRect(Z*32+1,tt+1,30,gt-2);Q.fillStyle="#878e91",Q.fillRect(0,128,512,128);for(let Z=-1;Z<5;Z++)for(let tt=-1;tt<17;tt++)for(let[gt,wt]of[[0,0],[16,16]]){let W=tt*32+gt,D=128+Z*32+wt;if(!(D+32<128))for(let[Y,st]of[[1.5,"#d9dcdc"],[30.5,"#b3b8ba"]])Q.fillStyle=st,Q.beginPath(),Q.moveTo(W+16,Math.max(128,D+1.5)),Q.lineTo(W+Y,Math.max(128,D+16)),Q.lineTo(W+16,Math.max(128,D+30.5)),Q.fill()}let ht=t(e,{map:r(K,1),roughness:.3,metalness:.2,side:Xe,emissive:16777215,emissiveMap:r(bt,1),emissiveIntensity:0}),lt=t(e,{vertexColors:!0,roughness:.75,side:Xe,emissive:16758903,emissiveIntensity:0});n.push([ht,"emissiveIntensity",0,.9],[lt,"emissiveIntensity",0,.02]);for(let[Z,tt]of[[_,ht],[u,lt]]){let gt=new ye(Z.build(),tt);gt.castShadow=gt.receiveShadow=!0,i.add(gt)}}var[Zi,Ji]=[600,480],Zh=[-874,372],jx=(i,t,e,n,s)=>{let r=Math.cos(e),a=Math.sin(e);return[[-n/2,s/2],[n/2,s/2],[n/2,-s/2],[-n/2,-s/2]].map(([l,o])=>[i+l*r-o*a,t+l*a+o*r])},qd=(i,t,e)=>{let n=!1;for(let s=0,r=i.length-1;s<i.length;r=s++)i[s][1]>e!=i[r][1]>e&&t<(i[r][0]-i[s][0])*(e-i[s][1])/(i[r][1]-i[s][1])+i[s][0]&&(n=!n);return n},Qx=(i,t)=>{let e=i.reduce((n,s)=>[n[0]+s[0]/i.length,n[1]+s[1]/i.length],[0,0]);return i.map(n=>{let s=Math.hypot(n[0]-e[0],n[1]-e[1]);return[e[0]+(n[0]-e[0])*(1+t/s),e[1]+(n[1]-e[1])*(1+t/s)]})},Ws=[66,322],mn=Math.PI/180,Yd=(i,t)=>t>745&&i>40&&i<1240&&t<1440,be={O:[Zi,Ji],R:[150,-290,900,1116],eco:Zh,STYLE:{mel:["#d9cfc2","#5b4b41","#41505b","#f0e8dc","#8a5f45"],cty:["#e6e4de","#56626a","#4a6472","#f6f4ee","#3a7ca5"],"vinh-xanh":["","","","#fff","#2f9a72"],"dao-ngoc":["","","","#fff","#2f8fa8"],"vinh-tay":["","","","#fff","#c98a3a"],"thoi-dai":["","","","#fff","#b0603c"],"anh-duong":["","","","#fff","#dba12c"],"thien-duong":["","","","#fff","#3f7fc0"],bien:["","","","#fff","#4a9ab5"],ven:["","","","#fff","#c2547a"],"fullton-edition":["","","","#fff","#7a5c8f"],"fullton-regal":["","","","#fff","#5c4a78"]},FIN:{mel:2,cty:2},SITE:[[172,420],[172,212],[176,140],[420,128],[545,96],[604,-44],[640,-150],[716,-262],[930,-262],[958,-70],[990,140],[1022,300],[1024,520],[960,630],[800,722],[712,762],[664,806],[500,806],[470,786],[400,778],[262,650],[200,520]],cl:[],thuyen:[[250,375],[226,408],[322,350],[400,345],[600,480],[622,520],[690,674],[760,648],[835,600],[560,250],[640,236]],nen({g:i,k:t,X:e,Y:n,path:s,fill:r,spline:a,rect:l,E:o}){let h=(c,g,d)=>{s(i,c),i.strokeStyle=d,i.lineWidth=g*t,i.stroke()};o.dx.forEach(c=>{h(c,3.4,"#a8a795"),h(c,2,"#8d8f8a")}),o.bl.forEach(([,,,c])=>r(Qx(c,7),"#cfc9bb")),r([[367,447],[402,531],[352,553],[316,470]].map(c=>c),"#8aa86a"),r([[443,614],[477,695],[430,715],[394,634]],"#8aa86a"),r([[403,534],[438,612],[366,642],[331,563]],"#8aa86a"),r(o.ttdat,"#a7a884"),s(i,o.ttdat,1),i.strokeStyle="#d6cfbf",i.lineWidth=2*t,i.stroke(),r([[719,436],[795,402],[812,440],[736,474]],"#8fae70"),Object.entries(o.ranh).forEach(([c,g])=>{r(g,{ven:"#d9cdb6","dao-ngoc":"#8fa873"}[c]||"#b9b5a4"),s(i,g,1),i.strokeStyle="#d3ccbc",i.lineWidth=2*t,i.stroke()}),o.dno.forEach(([c,g])=>h(g,c+2.2,"#d3ccbc")),o.dno.forEach(([c,g])=>h(g,c,"#7f8386"));for(let[c,g]of Object.entries(o.kn)){let d=c==="ven";d||g.forEach(u=>r(l(u[0],u[1],u[4]*mn,u[2]+2.6,u[3]+2.6),"#d0cabb")),g.forEach(u=>r(l(u[0],u[1],u[4]*mn,u[2]+.8,u[3]+.6),d?"#c8bfae":"#86a065"))}Object.values(o.nt).forEach(c=>c.forEach(([g,d,u])=>r(l(g,d,u*mn,5.2,7),"#86a86a"))),o.cv.forEach(c=>{r(c,"#7fa65a"),s(i,c,1),i.strokeStyle="#e6dfcf",i.lineWidth=1.4*t,i.stroke();let g=c.reduce((d,u)=>[d[0]+u[0]/c.length,d[1]+u[1]/c.length],[0,0]);s(i,a(c.map(d=>[g[0]+(d[0]-g[0])*.62,g[1]+(d[1]-g[1])*.62])),1),i.strokeStyle="#ece5d4",i.lineWidth=1.2*t,i.stroke()}),r(o.pb,"#6f9a52");{let c=o.water.find(d=>d[0]==="lake")[1],g=a(c);s(i,g,1),i.strokeStyle="#eadfc4",i.lineWidth=26*t,i.stroke(),i.strokeStyle="#f4ead0",i.lineWidth=20*t,i.stroke()}r(l(634,592,-23*mn,62,54),"#dcd0b6"),[[655,575,14],[610,575,9],[650,545,8]].forEach(([c,g,d])=>{i.beginPath(),i.arc(e(c),n(g),d*t,0,7),i.fillStyle="#6f9a52",i.fill()}),i.beginPath(),i.arc(e(o.vom[0]),n(o.vom[1]),17*t,0,7),i.fillStyle="#e9dfc9",i.fill(),r(o.qtv,"#e6dac4"),r(o.baixe,"#8b8f90");{let[c,g,d,u]=o.baixe;for(let _=1;_<9;_++){let v=_/9,m=(p,y)=>[p[0]+(y[0]-p[0])*v,p[1]+(y[1]-p[1])*v];h([m(c,g),m(u,d)],.4,"#dfe2e0")}}},nen2(i){let{g:t,k:e,X:n,Y:s,E:r}=i;Gd(i,...Ws);{let[a,l]=r.vx;for(let[o,h]of[[14,"#d3ccbc"],[12.4,"#62676b"],[7.6,"#d3ccbc"],[6.8,"#6f9d4d"],[2.6,"#d9a441"]])t.beginPath(),t.arc(n(a),s(l),o*e,0,7),t.fillStyle=h,t.fill()}{let[a,l]=r.hoa,o=8;t.save(),t.translate(n(a),s(l)),t.beginPath(),t.arc(0,0,o*e,0,7),t.fillStyle="#efe6d2",t.fill();for(let h=0;h<12;h++)t.save(),t.rotate(h/12*6.283),t.beginPath(),t.ellipse(0,-o*.55*e,o*.2*e,o*.42*e,0,0,7),t.fillStyle=h%2?"#b9a27e":"#d7c6a4",t.fill(),t.restore();t.restore()}},dem({n:i,nk:t,RX:e,RY:n,E:s}){i.shadowBlur=0;let r=(l,o)=>{i.beginPath(),l.forEach((h,c)=>i[c?"lineTo":"moveTo"]((h[0]-e)*t,(h[1]-n)*t)),i.closePath(),i.fillStyle=o,i.fill()},a=(l,o,h)=>{i.beginPath(),l.forEach((c,g)=>i[g?"lineTo":"moveTo"]((c[0]-e)*t,(c[1]-n)*t)),i.strokeStyle=h,i.lineWidth=o*t,i.stroke()};Object.entries(s.ranh).forEach(([l,o])=>r(o,l==="ven"?"#9a5f26":l==="dao-ngoc"?"#17200f":"#2a210f")),s.dno.forEach(([l,o])=>a(o,l+2,"#7d4d1e"));for(let l of Object.values(s.kn))l.forEach(o=>r(jx(o[0],o[1],o[4]*mn,o[2],o[3]),"#1c1108"));Vd({n:i,nk:t,RX:e,RY:n},...Ws),s.cv.forEach(l=>r(l,"#3c2c12")),r(s.pb,"#3a2c14"),r(s.qtv,"#8a5a24")},chiem({op:i,o:t,rect:e,E:n}){Object.entries(n.ranh).forEach(([s,r])=>{s!=="dao-ngoc"&&(i(r,1),t.fill())}),Object.values(n.nt).forEach(s=>s.forEach(([r,a,l])=>{i(e(r,a,l*mn,6.4,7),1),t.fill()})),n.kn["dao-ngoc"].forEach(s=>{i(e(s[0],s[1],s[4]*mn,s[2]+2,s[3]+2),1),t.fill()}),n.dno.forEach(([s,r])=>{i(r),t.lineWidth=s+1.6,t.stroke()}),n.dx.forEach(s=>{i(s),t.lineWidth=4,t.stroke()}),i(n.pb,1),t.fill(),i(n.baixe,1),t.fill(),i(n.qtv,1),t.fill(),n.xuong.forEach(s=>{i(s,1),t.fill()}),i(e(...n.sanh.slice(0,2),n.sanh[4]*mn,n.sanh[2]+8,n.sanh[3]+8),1),t.fill(),t.beginPath(),t.arc(n.vx[0]-be.R[0],n.vx[1]-be.R[1],14,0,7),t.fill(),Hd({op:i,o:t},...Ws),qa.forEach(s=>{i(e(s[0],s[1],s[4]*mn,s[2]+2,s[3]+2),1),t.fill()});{let[s,r]=n.cauDT,a=Math.hypot(r[0]-s[0],r[1]-s[1]);i(e((s[0]+r[0])/2,(s[1]+r[1])/2,Math.atan2(r[1]-s[1],r[0]-s[0]),a+17,17),1),t.fill()}},cay({add:i,scat:t,inP:e,rnd:n,low:s,tp:r,pp:a,free:l,along:o,E:h}){Wd({tp:r,low:s,rnd:n,along:o},...Ws);let c=s?.55:1,g=(v,m,p=r,y=.7,M=()=>!0)=>{let S=v.map(k=>k[0]),E=v.map(k=>k[1]),b=Math.min(...S),f=Math.max(...S),x=Math.min(...E),C=Math.max(...E),R=(f-b)*(C-x)*m*c;for(let k=0;k<R;k++){let H=b+n()*(f-b),P=x+n()*(C-x);e(v,H,P)&&M(H,P)&&p.push([H,P,y+n()*.55])}},d=(v,m)=>!h.nk.some(p=>Math.hypot(p[1]-v,p[2]-m)<Math.max(p[3],p[4])*.62+1.5),u=h.water.find(v=>v[0]==="lake")[1],_=(v,m)=>d(v,m)&&!e(u,v,m)&&!u.some(p=>Math.hypot(p[0]-v,p[1]-m)<11)&&Math.hypot(v-h.vom[0],m-h.vom[1])>17;h.cv.forEach(v=>g(v,.05,r,.65,d)),g(h.pb,.034,r,.8,_),g(h.pb,.016,a,.95,(v,m)=>d(v,m)&&!e(u,v,m)&&Math.hypot(v-h.vom[0],m-h.vom[1])>17),h.xanh.forEach(([v,m])=>m&&t(v,m)),h.lang.forEach(v=>t(v,.03)),h.lots.forEach(v=>t(v,.012)),o(h.roads[0][1],0,s?9:5,(v,m)=>Math.hypot(v-h.vx[0],m-h.vx[1])>15&&r.push([v,m,.75+n()*.3])),o([[462,375],[500,359],[541,341],[568,329]],1.6,s?7:3.4,(v,m)=>r.push([v,m+n()*2,.9+n()*.4]));for(let v=0;v<10;v++){let m=v*.628;a.push([h.vx[0]+Math.cos(m)*4.6,h.vx[1]+Math.sin(m)*4.6,.9])}},async rieng({S:i,mat:t,low:e,night:n,Geo:s,col:r,box:a,tex:l,mkc:o,rnd:h,E:c,inst:g,instA:d,spline:u,vm:_,o3:v,cT:m}){Xd({S:i,mat:t,low:e,night:n,col:r,tex:l,mkc:o,box:a,spline:u,rnd:h},...Ws),Re()&&await te();let p=(b,f,x,C,R=0)=>(b.position.set(f-Zi,x,C-Ji),b.rotation.y=R,b.castShadow=!0,b.receiveShadow=!0,i.add(b),b),y=new s,M=(b,f,x,C,R,k,H,P,X)=>a(y,y,b-Zi,f-Ji,x,C,R,k,H,r(P),r(X||P));Re()&&await te();{let b=[];for(let[R,k]of Object.entries(c.kn)){let H=e?15:R==="ven"?6.4:5.6;k.forEach(P=>{let X=P[4]*mn,$=Math.cos(X),U=Math.sin(X);[[P[5],1],[P[6],-1]].forEach(([O,q])=>{if(!O)return;let B=q*(P[3]/2+.75);for(let V=-P[2]/2+1.2+h()*2;V<P[2]/2-.6;V+=H*(.8+h()*.4))b.push([P[0]+V*$-B*U,P[1]+V*U+B*$,.55+h()*.35])})})}let f=new qi(1.15,0),x=f.attributes.position,C=[];for(let R=0;R<x.count;R++){let k=(x.getY(R)+1.15)/2.3;C.push(.13+k*.24,.24+k*.27,.1+k*.1)}f.setAttribute("color",new Ae(C,3)),await d(f,_,b,(R,k,H)=>{v.position.set(R[0]-Zi,R[2]*1.9,R[1]-Ji),v.rotation.set(0,h()*6.28,0),v.scale.set(R[2],R[2]*1.25,R[2]),H.setColorAt(k,m.setHSL(.19+h()*.11,.2+h()*.25,.66+h()*.3))})}if(Re()&&await te(),!e){let b=[];for(let[f,x]of Object.entries(c.kn))f!=="ven"&&f!=="fullton-regal"&&f!=="dao-ngoc"&&x.forEach(C=>{let R=C[4]*mn,k=Math.cos(R),H=Math.sin(R);[[C[5],1],[C[6],-1]].forEach(([P,X])=>{if(!P)return;let $=X*(C[3]/2+1.9);for(let U=-C[2]/2+2;U<C[2]/2-2;U+=2.1)h()<.09&&b.push([C[0]+U*k-$*H,C[1]+U*H+$*k,R])})});{let[f,x,,C]=c.baixe;for(let R=0;R<60;R++){let k=(R%12+.5)/12,H=(Math.floor(R/12)+.5)/5;h()<.6&&b.push([f[0]+(x[0]-f[0])*k+(C[0]-f[0])*H,f[1]+(x[1]-f[1])*k+(C[1]-f[1])*H,2.2])}}await d(di([new xn(1.55,.42,.72).translate(0,.36,0),new xn(.85,.32,.64).translate(-.08,.72,0)]),t(e,{roughness:.4}),b,(f,x,C)=>{v.position.set(f[0]-Zi,0,f[1]-Ji),v.rotation.set(0,-f[2],0),v.scale.setScalar(1),C.setColorAt(x,m.set(["#f4f4f2","#2b2f33","#a8adb0","#b23a32","#2f5f93","#e8e6df"][h()*6|0]))})}Re()&&await te();{let[b,f,x]=c.vom,C=t(e,{color:16184298,roughness:.55,emissive:16769192,emissiveIntensity:0}),R=t(e,{color:14275266,roughness:.7});n.push([C,"emissiveIntensity",0,.35]),p(new ye(new cn(x*.96,x*.96,2.4,28,1,!0),R),b,1.2,f);let k=p(new ye(new Nn(x+1.2,4.6,32),C),b,4.6,f);k.scale.y=1,p(new ye(new cn(1.6,2,1.4,12),C),b,7.2,f);let H=t(e,{color:10119999,roughness:.9}),P=t(e,{color:15182140,roughness:.7});[[612,583,618,592,6],[617,579,606,590,7.5],[661,556,652,560,6],[664,584,655,579,7],[652,585,648,578,5]].forEach(([U,O,q,B,V],K)=>{let Q=[q-U,B-O],bt=[-Q[1]*.45,Q[0]*.45],J=[0,.12,.28,.44,.6,.78,1].map(lt=>{let Z=Math.sin(lt*9)*(K%2?1:-1);return new j(U+Q[0]*lt+bt[0]*Z-Zi,V*(1-lt)**1.15+.6,O+Q[1]*lt+bt[1]*Z-Ji)}),ht=new ye(new Ns(new ds(J),e?14:30,.6,5),t(e,{color:["#f2c32f","#2f74c9","#e23b34","#2aa57a","#e8772e"][K],roughness:.35}));ht.castShadow=!0,i.add(ht),p(new ye(new xn(2.2,V,2.2),H),U,V/2,O,.4),p(new ye(new Nn(2.2,1.8,4),P),U,V+1.1,O,.4+Math.PI/4)});let X=c.water.find(U=>U[0]==="lake")[1],$=[];X.forEach((U,O)=>{let q=X[(O+1)%X.length],B=Math.hypot(q[0]-U[0],q[1]-U[1]);for(let V=0;V<B;V+=e?7:3.4){let K=-(q[1]-U[1])/B,Q=(q[0]-U[0])/B,bt=U[0]+(q[0]-U[0])*V/B,J=U[1]+(q[1]-U[1])*V/B;for(let ht of[-7.5,7.5]){let lt=bt+K*ht,Z=J+Q*ht;!qd(X,lt,Z)&&h()<.8&&$.push([lt+h()*2-1,Z+h()*2-1])}}}),await d(new Nn(1.15,.6,8).translate(0,1.5,0),t(e,{roughness:.8}),$,(U,O,q)=>{v.position.set(U[0]-Zi,0,U[1]-Ji),v.rotation.set(0,h()*6,0),v.scale.setScalar(.9+h()*.4),q.setColorAt(O,m.set(["#c98f4e","#b87d3f","#ffffff","#d8a765"][O%4]))})}Re()&&await te();let S=(b,f,x,C,R,k)=>{let H=f[0]-b[0],P=f[1]-b[1],X=Math.hypot(H,P),$=Math.atan2(P,H),U=k?14:8;for(let O=0;O<U;O++){let q=(O+.5)/U,B=x*(k?Math.min(1,Math.sin(Math.PI*q)*1.9):Math.sin(Math.PI*q))+.9,V=b[0]+H*q,K=b[1]+P*q;M(V,K,$,X/U+.25,C,B-.6,B,R,k===2?"#6a6f72":"#efe9dc");for(let Q of[-1,1])M(V-Math.sin($)*Q*(C/2-.15),K+Math.cos($)*Q*(C/2-.15),$,X/U+.25,.25,B,B+.8,"#f3eddf");k&&O%3===1&&M(V,K,$,.9,C*.7,0,B-.6,"#cfc8b8")}};c.cauV.forEach(([b,f])=>S(b,f,1.5,2.2,"#e8dcc4")),Id({S:i,low:e,night:n,mat:t,box:a},c.cauDT),S(...c.cauS,2.2,8,"#b9b5aa",2),Re()&&await te();{let[b,f]=c.dong,x=t(e,{color:11818298,roughness:.8,emissive:16751178,emissiveIntensity:0}),C=t(e,{color:15918799,roughness:.7,emissive:16760938,emissiveIntensity:0});n.push([x,"emissiveIntensity",0,.28],[C,"emissiveIntensity",0,.6]),p(new ye(new xn(3.6,17,3.6),x),b,8.5,f,.4),p(new ye(new xn(4.2,4,4.2),C),b,19,f,.4),p(new ye(new xn(4.8,.6,4.8),C),b,21.2,f,.4),p(new ye(new Nn(3,6,4),t(e,{color:4161394,roughness:.7})),b,24.5,f,.4+Math.PI/4)}Re()&&await te();for(let[b,f,x]of[[787,380,8.5],[803,380,10]]){let C=t(e,{color:15722973,roughness:.7,emissive:16763514,emissiveIntensity:0});n.push([C,"emissiveIntensity",0,.25]),p(new ye(new cn(x,x,4.6,26),C),b,2.3,f),p(new ye(new cn(x-.5,x-.5,.3,26),t(e,{color:13219517})),b,4.75,f),p(new ye(new cn(x*.34,x*.34,.4,16),t(e,{color:7314002})),b,4.95,f)}Re()&&await te(),c.xuong.forEach(()=>{[[309,478,66,30,13],[303,497,66,24,12],[318,528,66,34,16],[303,538,66,24,10]].forEach(([b,f,x,C,R])=>M(b,f,x*mn,C,R,0,3.4,"#b9bec4","#5f6fa0"))});{let[b,f,x,C,R]=c.sanh;M(b,f,R*mn,x-3,C-3,0,3.6,"#dfe3e4"),M(b,f,R*mn,x,C,3.6,4.4,"#f6f6f2","#ffffff")}Re()&&await te();{let b=[];c.lang.forEach(x=>{let C=x.map(U=>U[0]),R=x.map(U=>U[1]),k=Math.min(...C),H=Math.max(...C),P=Math.min(...R),X=Math.max(...R),$=(H-k)*(X-P)/(e?90:40);for(let U=0;U<$;U++){let O=k+h()*(H-k),q=P+h()*(X-P);qd(x,O,q)&&b.push([O,q,h()<.6?.25:1.8])}});let f=new _n(new xn(1,1,1).translate(0,.5,0),new on,b.length);b.forEach((x,C)=>{v.position.set(x[0]-Zi,0,x[1]-Ji),v.rotation.set(0,x[2]+h()*.3,0),v.scale.set(2.6+h()*2.2,2+h()*2.6,2+h()*1.4),v.updateMatrix(),f.setMatrixAt(C,v.matrix),f.setColorAt(C,m.set(["#c6bda9","#b5ab98","#a5695a","#cfc6b6","#98a0a4","#b08a74","#8b5d50"][h()*7|0]))}),f.castShadow=f.receiveShadow=!0,i.add(f)}let E=new ye(y.build(),t(e,{vertexColors:!0,roughness:.8}));E.castShadow=E.receiveShadow=!0,i.add(E)},xq:{tam:[600,480],vanh:[560,640],mep:()=>!1,tranh:(i,t)=>Yd(i,t),out:i=>[[14,i([[-1382,1126],[-630,1033],[60,842],[162,833],[215,828]],2600).slice(0,-1)],[14,[[985,500],[1060,430],[1159,361],[1262,268]]],[16,[[604.6,746.5],[631.2,808.3],[657.6,869.7]]],[13,[[657.6,869.7],[700,980],[755,1106]]],[7,[[884,-252],[893,-262]]],[14,[[-3200,-3300],[-1229,-2060],[-686,-1830],[424,-980],[766,-455],[990,-279],[1023,-237],[1083,-106],[1273,291],[1353,444],[1700,820],[2211,1150],[3226,1596],[4700,2300]]]],river:[[-4634,-3978],[-3502,-2719],[-2873,-1551],[-2156,-1013],[-1574,-474],[-2247,694],[-2516,1320],[-2234,2522],[-1975,4101],[-1834,5522]],canal:[[-1850,30],[-1354,27],[-1236,46],[-1110,110],[-987,167],[-851,186],[-782,192],[-649,171],[-508,144],[-378,120],[-254,80],[-189,52],[-115,60],[-93,128],[-64,174],[73,155],[146,170],[282,173],[351,176],[420,190],[491,206],[559,217],[624,215],[681,181],[746,155],[813,180],[871,225],[921,274],[971,319],[1026,369],[1073,420],[1110,479],[1204,580],[1305,676],[1388,792],[1419,928],[1455,1057],[1522,1173],[1595,1284],[1750,1550],[2166,2222],[3066,3722]],lanes:[[[-709,765],[-630,1033],[-497,1375],[-234,2222],[-134,3922]],[[-1194,-96],[-1034,622],[-834,1082]],[[1106,1064],[1366,1022],[1640,830]],[[655,-544],[702,-458],[851,-287],[952,-222],[1046,-177],[1619,-129],[2400,-140]]],lang:[[-60,320,110],[30,30,105],[-150,440,120],[140,20,110],[300,-60,120],[440,10,110],[420,-180,120],[520,-330,80],[610,-370,70],[1070,60,75],[1110,260,100],[1195,400,80],[1240,700,75],[1e3,-420,90],[-40,960,120],[-180,1080,125],[1246,1432,105],[1196,1082,90]],thua:Yd,ecoCum:[[-250,-170,6],[-120,-250,5],[40,-190,6],[170,-80,6],[250,60,5],[120,110,5],[-40,20,5],[-190,60,5],[60,230,5],[200,240,4],[-120,210,4]],den:[60,1100,780,620],quang:[[Zh[0]-200,Zh[1],1150,160],[-1834,-1878,3e3,460]],cum:Pd,ve({g:i,k:t,X:e,Y:n,P:s,ln:r,det:a}){{let o=[[-3200,-3250],[-1229,-2032],[-686,-1792],[424,-942],[715,-432],[864,-272],[1030,-177],[1638,-121],[2840,-487],[3904,-476],[4673,-101]];r(o,7,"#9a9482"),r(o,2,"#5d5851")}let l=(o,h)=>{s(o,1),i.fillStyle=h,i.fill()};l([[80,822],[330,772],[600,752],[760,700],[900,610],[950,690],[985,694],[1028,792],[1064,942],[1106,1064],[1138,1194],[1226,1286],[1056,1382],[946,1420],[411,1412],[328,1322],[184,1012]],"#8f9484"),Ld.forEach(o=>l(o,"#4f97a5")),[...qh,Ya.map(o=>[o[0]+Ws[0],o[1]+Ws[1]])].forEach(o=>l(o.filter(h=>h.length),"#d8d2c4")),a&&qa.forEach(([o,h,c,g,d])=>{i.save(),i.translate(e(o),n(h)),i.rotate(d*mn),i.fillStyle="#c9c2b2",i.fillRect(-(c/2+1.2)*t,-(g/2+1.2)*t,(c+2.4)*t,(g+2.4)*t),i.restore()})},veDem({g:i,k:t,X:e,Y:n,rnd:s,pick:r}){qa.forEach(([a,l,o,h,c])=>{let g=c*mn,d=Math.cos(g),u=Math.sin(g);for(let _=-o/2;_<o/2;_+=5)for(let v of[-6,6])s()<.45||(i.globalAlpha=.4+s()*.5,i.fillStyle=r(["#ffca7a","#ffb65c","#ffe2b0"]),i.fillRect(e(a+_*d-v*u),n(l+_*u+v*d),Math.max(1,1.5*t),Math.max(1,1.5*t)))}),i.globalAlpha=1},them({S:i,night:t,low:e,rnd:n,o3:s,cT:r}){let a=[...qa.map(d=>[...d,0]),...qh.map(d=>{let[u,_,v,m,p]=d;return[(u[0]+v[0])/2,(u[1]+v[1])/2,Math.hypot(_[0]-u[0],_[1]-u[1]),Math.hypot(m[0]-u[0],m[1]-u[1]),Math.atan2(_[1]-u[1],_[0]-u[0])/mn,p]})],l=new xn(1,1,1).translate(0,.5,0),o=l.attributes.normal,h=[];for(let d=0;d<o.count;d++)h.push(...o.getY(d)>.5?[.42,.44,.47]:[.95,.92,.86]);l.setAttribute("color",new Ae(h,3));let c=new on({vertexColors:!0,emissive:16754784,emissiveIntensity:0});t.push([c,"emissiveIntensity",0,.03]);let g=new _n(l,c,a.length);a.forEach(([d,u,_,v,m,p],y)=>{s.position.set(d-Zi,-.6,u-Ji),s.rotation.set(0,-m*mn,0),s.scale.set(_,p?p*1.6:5.6+n()*.8,v),s.updateMatrix(),g.setMatrixAt(y,s.matrix),g.setColorAt(y,r.set(["#ffffff","#fbf3e6","#f4eadc","#eef0f0"][n()*4|0]))}),g.castShadow=!e,i.add(g)}},TYPES:{a:"m\u1ECDi lo\u1EA1i",0:"Studio",1:"1PN+",2:"2PN v\xE0 2PN+",3:"3PN tr\u1EDF l\xEAn",lk:"li\u1EC1n k\u1EC1",sh:"shophouse",bt:"bi\u1EC7t th\u1EF1"},HANG:[["a","M\u1ECDi lo\u1EA1i"],["0","Studio"],["1","1PN+"],["2","2PN, 2PN+"],["3","3PN tr\u1EDF l\xEAn"]],HANGTT:[["lk","Li\u1EC1n k\u1EC1"],["sh","Shophouse"],["bt","Bi\u1EC7t th\u1EF1"]],gia:"gi\xE1 tham kh\u1EA3o",dv:"n\u01A1i",khu2:!0,chung:()=>"c\u1EA3 d\u1EF1 \xE1n",ten:(i,t)=>i.replace(/^The /,"").replace("Masteri ",""),bong:[560,560],gh:[430,640],toaEco:"ME-V1",nha:(i,t)=>i?[1480,[600,440],[.12,.66,.74]]:[t>1.6?860:930,[590,480],[-.12,.52,.84]],tam:{am:[[590,470],[600,470]],nk:[[560,500],[540,520]]},goc:{song:[[612,760,105],[610,520,4]],dao:[[300,560,120],[300,340,2]],masteri:[[235,640,110],[410,570,24]],venice:[[610,800,78],[730,655,4]],fullton:[[905,70,130],[800,-80,4]]},land:["paradise-bay","the-venice","ho-dao-ngoc","vinschool","k-town"],nkz:{},marks:i=>[["Ecopark, c\xE1ch kho\u1EA3ng 4 km",i[0],i[1],74,2],["Paradise Bay",612,512,14,1],["H\u1ED3 \u0110\u1EA3o Ng\u1ECDc",262,352,3],["The Venice",735,655,9,1],["C\u1EA7u \u0111i b\u1ED9 \u0110\xF4ng T\xE2y",682,716,17],["Vincom Mega Mall",574,789,13,1],["T\xF2a v\u0103n ph\xF2ng, \u0111ang x\xE2y",555,720,11],["Vinschool",778,394,10],["Ocean Park 2",800,900,30,1],["V\xE0nh \u0111ai 3.5",860,618,3,1],["\u0110\u1EA1i l\u1ED9 B\u1ED1n M\xF9a",515,548,3,1],["\u0110\u1EA1i l\u1ED9 H\u1EEBng \u0110\xF4ng",520,344,3],["S\xF4ng B\u1EAFc H\u01B0ng H\u1EA3i",480,212,3,1],["The CityOn, c\xE1c giai \u0111o\u1EA1n sau",830,500,3],["C\u1EA7u H\u1EEBng \u0110\xF4ng",731,152,6],["Qu\u1ED1c l\u1ED9 5",1e3,-265,3,1],["\u0110\u01B0\u1EDDng s\u1EAFt H\xE0 N\u1ED9i \u2013 H\u1EA3i Ph\xF2ng",905,-249,3]],matnha:(i,t)=>Ad(t),async khoinha(i,t,e){let n=t.env,s=i.z,[r,a]=await Rd(s,n.kn[s]||[],e,n.nt[s]),[l,o]=Cd(n.ranh[s]);return[r,a,7.5,[],l,o]}};var[Ki,ji]=be.O,ty=1.45,rn=be.xq,jn=be.eco,bs=11,ve=()=>(bs=bs*16807%2147483647)/2147483647,Ss=(i,t)=>{let e=document.createElement("canvas");return e.width=i,e.height=t,[e,e.getContext("2d")]},Xs=i=>{let t=new Ai(i);return t.colorSpace=ln,t.anisotropy=8,t},Ni=i=>i[ve()*i.length|0],ey=i=>{let t=16807n,e=BigInt(i),n=1n,s=2147483647n;for(;e;e>>=1n)e&1n&&(n=n*t%s),t=t*t%s;bs=Number(BigInt(bs)*n%s)},ny=[.3,1.2].map(i=>[Math.cos(i),Math.sin(i)]);async function $d(i,t,e,n,s,r,a,l){let c=rn.tam,g=(Rt,zt)=>{let F=Rt.length,It=Rt[0],Ut=Rt[Math.min(3,F-1)],Zt=Rt[F-1],St=Rt[Math.max(0,F-4)],Tt=(Bt,ee)=>{let I=Bt[0]-ee[0],T=Bt[1]-ee[1],et=Math.hypot(I,T);return[Bt[0]+I/et*zt,Bt[1]+T/et*zt]};return[Tt(It,Ut),...Rt,Tt(Zt,St)]},d=g(s,5200),u=rn.mep,_=rn.out?rn.out(g):r.filter(Rt=>Rt[0]>=6&&(u(Rt[1][0])||u(Rt[1][Rt[1].length-1]))).map(([Rt,zt])=>[Rt,g(zt,2600)]),{river:v,canal:m,lanes:p,thua:y=(Rt,zt)=>Rt>c[0]+200&&zt>c[1]}=rn,M=[],S=(Rt,zt,F)=>{a(l,Rt,zt)||Math.hypot(Rt-jn[0],(zt-jn[1])*1.3)<430||M.push([Rt,zt,F,ve()*3])};rn.lang.forEach(Rt=>S(...Rt));for(let Rt=0;Rt<260;Rt++){let zt=ve()*6.283,F=900+ve()*3500,It=c[0]+Math.cos(zt)*F,Ut=c[1]+Math.sin(zt)*F;y(It,Ut)&&ve()<.45||S(It,Ut,90+ve()*190*(It<c[0]?1.35:1))}let E=["#97917f","#8a6354","#7f8280","#a39d8d","#737d82","#956f60","#aaa493"],b=async(Rt,zt,F)=>{let It=Rt/(zt*2),Ut=c[0]-zt,Zt=c[1]-zt,[St,Tt]=Ss(Rt,Rt),Bt=Et=>(Et-Ut)*It,ee=Et=>(Et-Zt)*It,I=(Et,Pt)=>{Tt.beginPath(),Et.forEach((ft,vt)=>Tt[vt?"lineTo":"moveTo"](Bt(ft[0]),ee(ft[1]))),Pt&&Tt.closePath()},T=(Et,Pt,ft)=>Et+ft>Ut&&Et-ft<Ut+2*zt&&Pt+ft>Zt&&Pt-ft<Zt+2*zt;Tt.fillStyle="#73834f",Tt.fillRect(0,0,Rt,Rt),Tt.lineCap=Tt.lineJoin="round",bs=23;let et=F?62:190,Ct=["#7f8d56","#8d9560","#6c7f49","#9a9a69","#5f7443","#87935a","#a19c72"];for(let Et=Zt-et;Et<Zt+2*zt+et;Et+=et){Re()&&await te();for(let Pt=Ut-et;Pt<Ut+2*zt+et;Pt+=et*1.25){let ft=Pt+ve()*et*.4,vt=Et+ve()*et*.4,Ht=Math.sin(ft*.0017+vt*.0011)*1.2+(ve()-.5)*.25,Xt=Math.cos(Ht),z=Math.sin(Ht);Tt.setTransform(Xt,z,-z,Xt,Bt(ft),ee(vt));let Mt=et*(1+ve()*.5)*It,Dt=et*(.8+ve()*.4)*It,qt=2+(ve()*4|0),ne=Ni(Ct);for(let Kt=0;Kt<qt;Kt++)Tt.globalAlpha=.55+ve()*.35,Tt.fillStyle=ve()<.55?ne:Ni(Ct),Tt.fillRect(-Mt/2,-Dt/2+Dt*Kt/qt,Mt,Dt/qt-(F?.8:.4))}}Tt.setTransform(1,0,0,1,0,0),Tt.globalAlpha=1,[[v,270,"#8f8b72"],[v,225,"#8a7f66"],[m,34,"#71805a"],[m,22,"#5f7a74"]].forEach(([Et,Pt,ft])=>{I(Et),Tt.strokeStyle=ft,Tt.lineWidth=Pt*It,Tt.stroke()});{let[Et,Pt]=jn;Tt.save(),Tt.translate(Bt(Et),ee(Pt)),Tt.scale(1,.8);let ft=Tt.createRadialGradient(0,0,60*It,0,0,420*It);ft.addColorStop(0,"#5a7646"),ft.addColorStop(.75,"rgba(96,122,74,.85)"),ft.addColorStop(1,"rgba(96,122,74,0)"),Tt.fillStyle=ft,Tt.beginPath(),Tt.arc(0,0,420*It,0,7),Tt.fill(),Tt.restore(),[[-120,30,90,34],[90,-60,70,26],[140,110,100,30]].forEach(([vt,Ht,Xt,z])=>{Tt.fillStyle="#50828a",Tt.beginPath(),Tt.ellipse(Bt(Et+vt),ee(Pt+Ht),Xt*It,z*It,.3,0,7),Tt.fill()})}for(let[Et,Pt,ft]of M){if(!T(Et,Pt,ft*1.4))continue;for(let Xt=0;Xt<5;Xt++)Tt.globalAlpha=.5,Tt.fillStyle=Ni(["#5b6d43","#66754b","#7c7f60"]),Tt.beginPath(),Tt.ellipse(Bt(Et+(ve()-.5)*ft),ee(Pt+(ve()-.5)*ft*.8),ft*(.5+ve()*.3)*It,ft*(.4+ve()*.3)*It,ve()*3,0,7),Tt.fill();Tt.globalAlpha=1;let vt=ft*ft/(F?40:420),Ht=F?1:2.8;for(let Xt=0;Xt<vt;Xt++){Xt%48===0&&Re()&&await te();let z=ve()*6.283,Mt=Math.sqrt(ve())*ft*(.8+.25*Math.sin(z*3+Et)),[Dt,qt]=ny[Math.sin(z)>0?0:1];Tt.setTransform(Dt,qt,-qt,Dt,Bt(Et+Math.cos(z)*Mt),ee(Pt+Math.sin(z)*Mt*.82)),Tt.fillStyle=Ni(E),Tt.fillRect(-2.4*Ht*It,-1.5*Ht*It,4.8*Ht*It,3*Ht*It),Xt%3===0&&(Tt.setTransform(1,0,0,1,0,0),Tt.fillStyle="#4c613a",Tt.beginPath(),Tt.arc(Bt(Et+Math.cos(z+.4)*Mt),ee(Pt+Math.sin(z+.4)*Mt*.8),2.2*Ht*It,0,7),Tt.fill())}Tt.setTransform(1,0,0,1,0,0)}Re()&&await te();let _t=(Et,Pt,ft)=>{I(Et),Tt.strokeStyle=ft,Tt.lineWidth=Math.max(F?.8:.9,Pt*It),Tt.stroke()};return p.forEach(Et=>{_t(Et,11,"#8f8f7c"),_t(Et,7,"#85857f")}),_.forEach(([Et,Pt])=>{_t(Pt,Et+4,"#a5a290"),_t(Pt,Et,"#75787a")}),rn.ve&&(await te(),rn.ve({g:Tt,k:It,X:Bt,Y:ee,P:I,ln:_t,det:F,rnd:ve,pick:Ni})),_t(d,24,"#8a8f72"),_t(d,17,"#74787a"),_t(d,1.6,"#a9ada6"),St},f=async(Rt,zt)=>{let F=Rt/(zt*2),It=c[0]-zt,Ut=c[1]-zt,[Zt,St]=Ss(Rt,Rt),Tt=I=>(I-It)*F,Bt=I=>(I-Ut)*F;bs=41,St.fillStyle="#000",St.fillRect(0,0,Rt,Rt),St.lineCap="round";let ee=(I,T,et)=>{St.beginPath(),I.forEach(Ct=>Ct.forEach((_t,Et)=>St[Et?"lineTo":"moveTo"](Tt(_t[0]),Bt(_t[1])))),St.strokeStyle=et,St.lineWidth=Math.max(1,T*F),St.shadowColor="#ff9a3c",St.shadowBlur=16*F,St.stroke()};ee(p,5,"#6e4a22"),new Set(_.map(I=>I[0])).forEach(I=>ee(_.filter(T=>T[0]===I).map(T=>T[1]),I*.7,"#8f5e28")),ee([d],13,"#a96a2c"),St.shadowBlur=0,rn.veDem&&(await te(),rn.veDem({g:St,k:F,X:Tt,Y:Bt,rnd:ve,pick:Ni}));for(let[I,T,et]of M){let Ct=Math.ceil(et*et/150);if(I+et<It-9||I-et>It+2*zt+9||T+et<Ut-9||T-et>Ut+2*zt+9){ey(Ct*5);continue}for(let _t=0;_t<Ct;_t++){_t%48===0&&Re()&&await te();let Et=ve()*6.283,Pt=Math.sqrt(ve())*et;St.globalAlpha=.35+ve()*.65,St.fillStyle=Ni(["#ffca7a","#ffb65c","#fff0cf","#cfe0ff"]);let ft=Math.max(1,(1+ve()*1.6)*F);St.fillRect(Tt(I+Math.cos(Et)*Pt),Bt(T+Math.sin(Et)*Pt*.82),ft,ft)}}return St.globalAlpha=1,Zt},x=async(Rt,zt,F,It,Ut)=>{let Zt=await b(Rt,zt,F);await te();let St=await f(Ut,zt);await te();let Tt=new on({map:Xs(Zt),emissive:16777215,emissiveMap:Xs(St),emissiveIntensity:0});n.push([Tt,"emissiveIntensity",0,.85]);let Bt=new ye(new Jn(zt*2,zt*2),Tt);return Bt.rotation.x=-Math.PI/2,Bt.position.set(c[0]-Ki,It,c[1]-ji),Bt.renderOrder=F?-.5:-1,i.add(Bt),Tt};await x(e?1024:2048,4600,0,-2.2,e?1024:2048);{let Rt=await x(e?2048:3072,1350,1,-.7,e?1024:2048),[zt,F]=Ss(128,128),It=F.createImageData(128,128),Ut=Array.from({length:128},(Zt,St)=>{let Tt=0;for(let Bt=16;Bt<112;Bt++)Tt+=Math.exp(-((St-Bt)**2)/98);return Tt/17.546});for(let Zt=0;Zt<16384;Zt++){let St=255*Ut[Zt&127]*Ut[Zt>>7];It.data.set([St,St,St,255],Zt*4)}F.putImageData(It,0,0),Rt.alphaMap=new Ai(zt),Rt.transparent=!0,Rt.depthWrite=!1}let C=new nn,R=new fe,k=(Rt,zt)=>!a(l,Rt,zt)&&!(rn.tranh&&rn.tranh(Rt,zt)),H=(Rt,zt,F)=>d.some((It,Ut)=>{let Zt=d[Ut+1];if(!Zt)return!1;let St=Zt[0]-It[0],Tt=Zt[1]-It[1],Bt=Math.max(0,Math.min(1,((Rt-It[0])*St+(zt-It[1])*Tt)/(St*St+Tt*Tt)));return Math.hypot(It[0]+St*Bt-Rt,It[1]+Tt*Bt-zt)<F})||_.some(([It,Ut])=>Ut.some((Zt,St)=>{let Tt=Ut[St+1];if(!Tt)return!1;let Bt=Tt[0]-Zt[0],ee=Tt[1]-Zt[1],I=Math.max(0,Math.min(1,((Rt-Zt[0])*Bt+(zt-Zt[1])*ee)/(Bt*Bt+ee*ee)));return Math.hypot(Zt[0]+Bt*I-Rt,Zt[1]+ee*I-zt)<F}));bs=77;let P=[],X=[];for(let[Rt,zt,F]of M.slice(0,rn.lang.length)){let It=F*F/(e?260:95);for(let Ut=0;Ut<It;Ut++){Ut%16===0&&Re()&&await te();let Zt=ve()*6.283,St=Math.sqrt(ve())*F*(.8+.25*Math.sin(Zt*3+Rt)),Tt=Rt+Math.cos(Zt)*St,Bt=zt+Math.sin(Zt)*St*.82;k(Tt,Bt)&&!H(Tt,Bt,19)&&(Ut%3?P:X).push([Tt,Bt,Math.sin(Zt)>0?.3:1.2])}}for(let Rt=0;Rt<(e?420:1700);Rt++){Rt%16===0&&Re()&&await te();let zt=ve()*6.283,F=1+ve()*.5,It=c[0]+Math.cos(zt)*rn.vanh[0]*F,Ut=c[1]+Math.sin(zt)*rn.vanh[1]*F;if(k(It,Ut)&&!H(It,Ut,14))for(let Zt=0;Zt<3;Zt++)X.push([It+(ve()-.5)*26,Ut+(ve()-.5)*20,0])}let $=new xn(1,1,1).translate(0,.5,0),U=new _n($,new on,P.length);P.forEach(([Rt,zt,F],It)=>{C.position.set(Rt-Ki,-.7,zt-ji),C.rotation.set(0,-F,0),C.scale.set(4+ve()*3,2.4+ve()*3.6,3+ve()*1.6),C.updateMatrix(),U.setMatrixAt(It,C.matrix),U.setColorAt(It,R.set(Ni(["#bdb5a5","#aea797","#9c7463","#c6bfb0","#94979a","#ab9a81"])))}),i.add(U),Re()&&await te();let O=new _n(new qi(1,0),new on,X.length);X.forEach(([Rt,zt],F)=>{let It=1.7+ve()*1.9;C.position.set(Rt-Ki,It*.35,zt-ji),C.rotation.set(0,ve()*6,0),C.scale.set(It,It*.85,It),C.updateMatrix(),O.setMatrixAt(F,C.matrix),O.setColorAt(F,R.setHSL(.2+ve()*.08,.24+ve()*.12,.2+ve()*.1))}),i.add(O),await te(),bs=5;let q=[];(rn.ecoCum||[[-210,-70,6],[-120,60,5],[-30,-90,6],[40,40,5],[130,-50,5],[200,70,5],[-10,150,4],[-190,160,3]]).forEach(([Rt,zt,F])=>{let It=20+ve()*17,Ut=ve()*1.5;for(let Zt=0;Zt<F;Zt++)q.push([jn[0]+Rt+Math.cos(Ut)*(Zt-F/2)*21+(ve()-.5)*12,jn[1]+zt+Math.sin(Ut)*(Zt-F/2)*21+(ve()-.5)*12,Math.max(16,Math.min(41,It+(ve()-.5)*13))*ty,Ut+(ve()<.4?1.57:0)])}),(rn.cum||[]).forEach(Rt=>q.push(Rt));let[V,K]=Ss(64,128),[Q,bt]=Ss(64,128);K.fillStyle="#bdb6aa",K.fillRect(0,0,64,128),bt.fillStyle="#3d2a17",bt.fillRect(0,0,64,128);for(let Rt=0;Rt<32;Rt++)for(let zt=0;zt<10;zt++)K.fillStyle=zt%5===2?"#a39a8c":"#6f7d86",K.fillRect(zt*6.4+1,Rt*4+1,4,2.2),ve()<.5&&(bt.fillStyle=Ni(["#ffb14a","#ff9e35","#ffc56e","#d98428","#ffd9a0"]),bt.fillRect(zt*6.4+1,Rt*4+1,4,2));let J=new on({map:Xs(V),emissive:16777215,emissiveMap:Xs(Q),emissiveIntensity:0}),ht=new _n($,J,q.length);n.push([J,"emissiveIntensity",0,1.1]),n.push([J.color,"r",1,.62],[J.color,"g",1,.6],[J.color,"b",1,.74]),q.forEach(([Rt,zt,F,It],Ut)=>{C.position.set(Rt-Ki,-2,zt-ji),C.rotation.set(0,-It,0),C.scale.set(17,F,9.5),C.updateMatrix(),ht.setMatrixAt(Ut,C.matrix)}),i.add(ht);let[lt,Z]=Ss(128,64),tt=Z.createRadialGradient(64,64,0,64,64,64);[[0,"rgba(255,190,110,.8)"],[.5,"rgba(255,150,80,.25)"],[1,"rgba(255,130,70,0)"]].forEach(Rt=>tt.addColorStop(...Rt)),Z.fillStyle=tt,Z.fillRect(0,0,128,64);let gt=new Sn({map:Xs(lt),transparent:!0,opacity:0,depthWrite:!1,blending:ci,fog:!1});n.push([gt,"opacity",0,.5]),(rn.quang||[[jn[0],jn[1]+260,1e3,150],[-2300,-500,2600,420]]).forEach(([Rt,zt,F,It])=>{let Ut=new ye(new Jn(F,It),gt);Ut.position.set(Rt-Ki,It/2-12,zt-ji),Ut.lookAt(0,It/2-12,0),Ut.renderOrder=1,i.add(Ut)}),await te();let wt=[],[W,D,Y,st]=rn.den||[jn[0]-520,1040,1010,560],Nt=(Rt,zt,F)=>{let It=0;for(let Ut=1;Ut<Rt.length;Ut++){let Zt=Rt[Ut-1],St=Rt[Ut],Tt=Math.hypot(St[0]-Zt[0],St[1]-Zt[1]);for(It+=Tt;It>=zt;It-=zt){let Bt=1-(It-zt)/Tt,ee=Zt[0]+(St[0]-Zt[0])*Bt,I=Zt[1]+(St[1]-Zt[1])*Bt;Math.hypot(ee-c[0],I-c[1])<3300&&!a(l,ee,I)&&wt.push(ee-Ki,F,I-ji)}}};Nt(d,e?34:20,4),p.forEach(Rt=>Nt(Rt,e?60:34,3)),M.forEach(([Rt,zt,F])=>{for(let It=0;It<(e?5:12);It++){let Ut=ve()*6.283,Zt=ve()*F;wt.push(Rt+Math.cos(Ut)*Zt-Ki,3,zt+Math.sin(Ut)*Zt-ji)}});for(let Rt=0;Rt<170;Rt++)wt.push(jn[0]+(ve()-.5)*640-Ki,2+ve()*3,jn[1]-190+ve()*380-ji);for(let Rt=0;Rt<(e?90:170);Rt++)wt.push(W+ve()*D-Ki,2.5,Y+ve()*st-ji);let[Ot,Wt]=Ss(32,32),oe=Wt.createRadialGradient(16,16,0,16,16,16);[[0,"rgba(255,236,196,1)"],[.25,"rgba(255,200,120,.7)"],[1,"rgba(255,150,60,0)"]].forEach(Rt=>oe.addColorStop(...Rt)),Wt.fillStyle=oe,Wt.fillRect(0,0,32,32);let Me=new Je;Me.setAttribute("position",new Ae(wt,3));let Se=new Ei({map:Xs(Ot),size:e?30:24,transparent:!0,opacity:0,depthWrite:!1,blending:ci,fog:!0});n.push([Se,"opacity",0,.8]);let _e=new Wi(Me,Se);_e.renderOrder=6,_e.frustumCulled=!1,i.add(_e),await te(),rn.them&&rn.them({S:i,night:n,low:e,rnd:ve,o3:C,cT:R,box:$,em:J,tex:Xs,mkc:Ss,pick:Ni})}var[Ke,je]=be.O,es=1.45,lc=8.2,[Qi,ts,On,ni]=be.R,Zd=7,xe=()=>(Zd=Zd*16807%2147483647)/2147483647,Bn=(i,t)=>{let e=document.createElement("canvas");return e.width=i,e.height=t,[e,e.getContext("2d")]},Pn=(i,t,e=!0)=>{let n=new Ai(i);return t&&(n.wrapS=n.wrapT=Vi),e&&(n.colorSpace=ln),n.anisotropy=8,n},$s=be.STYLE,qs=be.SITE,Ye=class{constructor(){this.p=[],this.n=[],this.u=[],this.c=[],this.i=[]}quad(t,e,n,s,r,a,l){let o=this.p.length/3;for(let h of[t,e,n,s])this.p.push(...h);for(let h=0;h<4;h++)this.n.push(...r),this.c.push(...l);this.u.push(...a),this.i.push(o,o+1,o+2,o,o+2,o+3)}ring(t,e,n,s=[1,1,1],r=12.8,a=8*es,l){let o=0;t.forEach((h,c)=>{let g=t[(c+1)%t.length];o+=h[0]*g[1]-g[0]*h[1]}),o>0&&(t=[...t].reverse()),t.forEach((h,c)=>{let g=t[(c+1)%t.length],d=g[0]-h[0],u=g[1]-h[1],_=Math.hypot(d,u);if(_<.01)return;let v=Math.max(.25,Math.round(_/r*4)/4);if(this.quad([h[0],e,h[1]],[g[0],e,g[1]],[g[0],n,g[1]],[h[0],n,h[1]],[-u/_,0,d/_],[0,e/a,v,e/a,v,n/a,0,n/a],s),l){let m=this.c.length,p=y=>.5+.5*Math.min(1,y/22);[e,e,n,n].forEach((y,M)=>{for(let S=0;S<3;S++)this.c[m-12+M*3+S]*=p(y)})}})}cap(t,e,n=[1,1,1]){let s=0;t.forEach((a,l)=>{let o=t[(l+1)%t.length];s+=a[0]*o[1]-o[0]*a[1]}),s>0&&(t=[...t].reverse());let r=this.p.length/3;t.forEach(a=>{this.p.push(a[0],e,a[1]),this.n.push(0,1,0),this.c.push(...n),this.u.push(0,0)});for(let a=1;a<t.length-1;a++)this.i.push(r,r+a,r+a+1)}build(){let t=new Je;return t.setAttribute("position",new Ae(this.p,3)),t.setAttribute("normal",new Ae(this.n,3)),t.setAttribute("uv",new Ae(this.u,2)),t.setAttribute("color",new Ae(this.c,3)),t.setIndex(this.i),t}},wn=(i,t,e)=>{let n=!1;for(let s=0,r=i.length-1;s<i.length;r=s++)i[s][1]>e!=i[r][1]>e&&t<(i[r][0]-i[s][0])*(e-i[s][1])/(i[r][1]-i[s][1])+i[s][0]&&(n=!n);return n};CanvasRenderingContext2D.prototype.roundRect||=function(i,t,e,n,s){s=Math.min(s,e/2,n/2),this.moveTo(i+s,t),this.arcTo(i+e,t,i+e,t+n,s),this.arcTo(i+e,t+n,i,t+n,s),this.arcTo(i,t+n,i,t,s),this.arcTo(i,t,i+e,t,s),this.closePath()};var Tn=(i,t,e,n,s)=>{let r=Math.cos(e),a=Math.sin(e),l=n/2,o=s/2;return[[-l,o],[l,o],[l,-o],[-l,-o]].map(([h,c])=>[i+h*r-c*a,t+h*a+c*r])},Le=i=>{let t=new fe(i);return[t.r,t.g,t.b]},En=(i,t,e,n,s,r,a,l,o,h,c)=>{let g=Tn(e,n,s,r,a);i!==t&&o>24?(i.ring(g,l,23.2,h,void 0,void 0,1),i.ring(g,23.2,o,h)):i.ring(g,l,o,h),t.cap(g,o,c||h)},Jd=()=>{let i=new Ye,t=[1,1,1],e=[.8,.8,.8];return i.quad([-.5,0,1],[.5,0,1],[.5,.42,1],[-.5,.42,1],[0,0,1],new Array(8).fill(0),t),i.quad([-.5,.42,1],[.5,.42,1],[.5,.42,0],[-.5,.42,0],[0,1,0],new Array(8).fill(0),e),i.quad([-.5,0,0],[-.5,0,1],[-.5,.42,1],[-.5,.42,0],[-1,0,0],new Array(8).fill(0),e),i.quad([.5,0,1],[.5,0,0],[.5,.42,0],[.5,.42,1],[1,0,0],new Array(8).fill(0),e),i.build()};async function jh([i,t,e,n],s,r){let h=S=>{let E=Bn(512*S,512*S);return E[1].scale(S,S),E},c=r?1:2,[g,d]=h(2),[u,_]=r?Bn(1,1):h(c),[v,m]=h(c),[p,y]=h(c);d.fillStyle=i,d.fillRect(0,0,512,512),_.fillStyle="#00e800",_.fillRect(0,0,512,512),m.fillStyle="#2b1905",m.fillRect(0,0,512,512),y.fillStyle="#05070d",y.fillRect(0,0,512,512);let M=(S,E,b,f)=>{let x=d.createLinearGradient(S,E,S+b,E+f);x.addColorStop(0,e),x.addColorStop(.45,"#86a3b5"),x.addColorStop(.52,e),x.addColorStop(1,"#222d35"),d.fillStyle=x,d.fillRect(S,E,b,f),d.fillStyle="rgba(255,255,255,.65)",d.fillRect(S+b/2-.7,E,1.4,f),_.fillStyle="#002400",_.fillRect(S,E,b,f);let C=xe();m.fillStyle=C<.78?["#ffd98c","#ffc25a","#ffeec4","#ffcf78"][C*40%4|0]:"#2a1a08",m.fillRect(S,E,b,f),xe()<.4&&(y.fillStyle=["#d9a65c","#ffd592","#a87a3c","#c7d3dc"][xe()*4|0],y.fillRect(S,E,b,f))};for(let S=0;S<8;S++)for(let E=0;E<4;E++){!E&&Re()&&await te();let b=E*128,f=S*64;if(E===1&&(d.fillStyle=t,d.fillRect(b,f,60,64)),E===3&&(d.fillStyle=t,d.fillRect(b+116,f,12,64)),s&&E%2?M(b+4,f+6,54,56):M(b+14,f+15,34,36),d.fillStyle="rgba(22,28,34,.72)",d.fillRect(b+60,f+9,56,55),M(b+64,f+13,48,42),d.fillStyle=s?"rgba(190,220,235,.75)":n,d.fillRect(b+57,f+44,62,14),!s){d.fillStyle="rgba(60,70,78,.4)";for(let x=0;x<14;x++)d.fillRect(b+59+x*4.4,f+47,1.3,9)}m.fillStyle="rgba(96,56,14,.75)",m.fillRect(b+57,f+44,62,14),y.fillStyle="rgba(8,10,16,.8)",y.fillRect(b+57,f+44,62,14),E%2===0&&(d.fillStyle=t,d.fillRect(b,f,5,64)),d.fillStyle="rgba(255,255,255,.6)",d.fillRect(b,f,128,3),d.fillStyle="rgba(0,0,0,.26)",d.fillRect(b,f+3,128,3)}return{map:Pn(g,1),rough:Pn(u,1,!1),lit:Pn(v,1),dim:Pn(p,1)}}var Jh=be.FIN;function Kd(i){let t=new Ye,e=new Ye,n=[],s=i.f*es,r=$s[i.z],a=Le(r[0]),l=Le(r[1]),o=Le(i.z==="zen"?"#dcd9d2":r[4]),h=Le(r[4]),c=Le("#b9b6ae"),g=Le("#d8cdba"),d=[1,1,1],u=i.b.length>1;return i.b.forEach((_,v)=>{let m=(_[0]+_[2])/2-Ke,p=(_[1]+_[3])/2-je,y=_[2]-_[0],M=_[3]-_[1],S=Math.atan2(M,y),E=_[4]||lc+1.5,b=Math.hypot(y,M)+(_[4]?-.1*v:u?lc*.8:0),f=Math.cos(S),x=Math.sin(S),C=s-(v%2?2*es:0);En(t,e,m,p,S,b,E-2.9*Math.min(1,E/9.7),0,C,d,c),En(e,e,m,p,S,b+.1,E-2.8*Math.min(1,E/9.7),C,C+.9,o,c);let R=Math.max(2,Math.round(b/8.5)),k=b/R;for(let H=0;H<R;H++){let P=(H+.5)*k-b/2,X=C+((H+v)%2?1.2:3.4),$=m+f*P,U=p+x*P,O=k*.62;En(t,e,$,U,S,O,E,0,X-1.1,d,c);{let q=Math.max(1,Math.round(O/12.8*4));for(let B of[-1,1])for(let V=0;V<q;V++){let K=((V+.6875)/q-.5)*O*B,Q=B*E/2,bt=$+f*K-x*Q,J=U+x*K+f*Q;for(let ht=4*es;ht<X-2;ht+=es)n.push(bt,ht+es*.2,J,S,B,O/q*.5)}}if(En(e,e,$,U,S,O+.5,E+.5,X-1.1,X,o,c),H%2===0&&En(e,e,$,U,S,O*.45,3,X,X+2.6,a,c),Jh[i.z]&&H%2===0)for(let q of[-1,1])En(e,e,$+f*q*O/2,U+x*q*O/2,S,.55,E+1.2,3,X+(Jh[i.z]>1?3:.6),i.z==="zen"&&H%4===0?h:l,c);Jh[i.z]>1&&En(e,e,$,U,S,O+.6,E+1.2,X+3,X+3.6,o,Le("#8b8680"))}for(let H of[-1,1])En(e,e,m+f*H*b/2,p+x*H*b/2,S,.7,2.6,0,C+1.6,i.z==="zen"?h:l,c);En(e,e,m,p,S,b+2.4,E+2.5,0,2.7,g,Le("#a9b48f")),En(e,e,m,p,S,b+3,E+3.1,2.7,3.1,o,Le("#9aa87f"))}),[t.build(),e.build(),s,n]}var Kh={river:1,silk:1},Ys=(i,t=!0,e=6)=>{let n=[],s=i.length;for(let r=0;r<(t?s:s-1);r++){let a=d=>t?i[(d+s)%s]:i[Math.max(0,Math.min(s-1,d))],l=a(r-1),o=a(r),h=a(r+1),c=a(r+2),g=.32;for(let d=0;d<e;d++){let u=d/e,_=u*u,v=_*u;n.push([0,1].map(m=>(2*v-3*_+1)*o[m]+(v-2*_+u)*(h[m]-l[m])*g+(-2*v+3*_)*h[m]+(v-_)*(c[m]-o[m])*g))}}return t||n.push(i[s-1]),n},iy=["roughness","metalness","roughnessMap","normalMap","envMapIntensity"],yn=(i,t)=>{if(!i)return new wa(t);let e={...t};return iy.forEach(n=>delete e[n]),new on(e)};function sy(i){let t=new Ye,e=new Ye,n=new Ye,s=new Ye,r=Le("#f4f2ea"),a=1.75,l=5,o=a*l,h=["#f4f4f2","#2b2f33","#a8adb0","#b23a32","#2f5f93","#e8e6df"].map(Le),c=(u,_)=>{let v=_.includes("H\u1EA3i \xC2u"),m=v||_.includes("S1")||_.includes("CCTP"),p=Math.atan2(u[1][1]-u[0][1],u[1][0]-u[0][0]),y=Math.hypot(u[1][0]-u[0][0],u[1][1]-u[0][1]),M=Math.hypot(u[3][0]-u[0][0],u[3][1]-u[0][1]),S=(u[0][0]+u[2][0])/2,E=(u[0][1]+u[2][1])/2,b=Math.cos(p),f=Math.sin(p),x=(B,V)=>[S+B*b-V*f,E+B*f+V*b],C=["#1f5f4c","#2f9a5b","#54b04f","#a4cf3f","#f4b62c"],R=(B,V)=>{let K=y/2-B,Q=M/2-B,bt=[],J=i?3:5;return[[1,1,0],[-1,1,1],[-1,-1,2],[1,-1,3]].forEach(([ht,lt,Z])=>{for(let tt=0;tt<=J;tt++){let gt=(Z+tt/J)*Math.PI/2;bt.push(x(ht*(K-V)+Math.cos(gt)*V,lt*(Q-V)+Math.sin(gt)*V))}}),bt},k=R(0,3),H=R(1.1,2.2),P=(B,V,K,Q,bt,J,ht,lt,Z)=>En(B,B,x(V,K)[0],x(V,K)[1],p,Q,bt,J,ht,lt,Z||lt),X=(B,V,K,Q,bt,J,ht)=>B.cap(Tn(...x(V,K),p,Q,bt),J,ht);for(let B=0;B<l;B++){let V=B*a;B&&t.cap(k,V+.1,r),e.ring(H,V,V+a,[1,1,1]),t.ring(k,V+(B?.05:0),V+.9,Le(C[B])),t.ring(k,V+.9,V+1.02,r)}let $=(B,V)=>{for(let Q=0;Q<B;Q++){let bt=(Q+.5)/B-.5;V(bt*(y-6),M/2,0),V(bt*(y-6),-M/2,0)}let K=Math.max(2,Math.round(B*M/y));for(let Q=0;Q<K;Q++){let bt=(Q+.5)/K-.5;V(y/2,bt*(M-6),1),V(-y/2,bt*(M-6),1)}};$(Math.round(y/4.2),(B,V)=>{let K=(Q,bt)=>Q-Math.sign(Q)*(Math.abs(Math.abs(Q)-bt)<.01?.35:0);P(t,K(B,y/2),K(V,M/2),.5,.5,0,o,r)});for(let B=1;B<l;B++)$(Math.round(y/(i?4.4:2.3)),(V,K,Q)=>{if(xe()<.3)return;let bt=Q?[V-Math.sign(V)*.95,K]:[V,K-Math.sign(K)*.95];P(s,bt[0],bt[1],Q?1:1.7,Q?1.7:1,B*a+.55,B*a+1.45,h[xe()*6|0])});t.ring(k,o,o+.55,Le(C[4])),t.cap(R(.25,2.8),o+.3,Le(m?"#8fcf78":"#d9d5ca"));let U=(B,V,K)=>Array.from({length:i?14:22},(Q,bt)=>x(B+Math.cos(bt/(i?14:22)*6.283)*K,V+Math.sin(bt/(i?14:22)*6.283)*K)),O=(B,V)=>{for(let K=0;K<l;K++){let Q=U(B,V,4.6),bt=K*a;t.ring(Q,bt,bt+.95,Le(C[K])),e.ring(U(B,V,3.9),bt+.95,bt+a,[1,1,1]),t.cap(Q,bt+.5,r)}t.ring(U(B,V,4.6),o,o+.7,Le(C[4])),t.cap(U(B,V,4.6),o+.35,Le("#cfc9bb")),t.ring(U(B,V,1.5),o+.35,o+.9,r),t.cap(U(B,V,1.5),o+.9,Le("#8f958f"))};if(m?v&&[-1,1].forEach(B=>O(B*(y/2-1.5),-M/2+1.5)):O(y/2-1.5,-M/2+1.5),m){let B=(K,Q,bt)=>{X(t,-1,K,bt,3.3,o+.36,Le("#5fae4b"));for(let J=0;J<=Q;J++)X(t,-1-bt/2+J*bt/Q,K,.2,3.1,o+.42,r);for(let J=0;J<Q;J++)!v&&xe()<.55&&P(s,-1-bt/2+(J+.5)*bt/Q,K,.95,1.9,o+.42,o+1.2,h[xe()*6|0])},V=Math.round((y-7)/1.5);[-M/2+2.4,-M*.14,M*.14,M/2-2.4].forEach((K,Q)=>B(K,Q%3?V-3:V,(Q%3?V-3:V)*1.5)),P(t,y/2-2.2,1,2.6,M*.42,o+.3,o+2.6,r,Le("#7fa7cf"))}else{let B=y*.62,V=M*.46,K=-y*.06,Q=-M*.1,bt=i?8:14,J=V/2;P(t,K,Q,B,V,o+.3,o+1.9,r),n.cap(Tn(...x(K,Q),p,B*.86,V*.6),o+1.95,[.35,.85,.95]);for(let ht=0;ht<bt;ht++){let lt=Math.PI*ht/bt,Z=Math.PI*(ht+1)/bt,tt=(W,D)=>{let Y=x(K+D*B/2,Q+Math.cos(W)*J);return[Y[0],o+1.9+Math.sin(W)*J*.62,Y[1]]},gt=(lt+Z)/2,wt=[-f*Math.cos(gt),Math.sin(gt),b*Math.cos(gt)];n.quad(tt(lt,-1),tt(lt,1),tt(Z,1),tt(Z,-1),wt,new Array(8).fill(0),ht%2?[.42,.8,.84]:[.33,.7,.76])}for(let ht of[-1,1]){let lt=[];for(let tt=0;tt<=bt;tt++){let gt=Math.PI*tt/bt,wt=x(K+ht*B/2,Q+Math.cos(gt)*J);lt.push([wt[0],o+1.9+Math.sin(gt)*J*.62,wt[1]])}let Z=x(K+ht*B/2,Q);for(let tt=0;tt<bt;tt++)n.quad([Z[0],o+1.9,Z[1]],lt[tt],lt[tt+1],lt[tt+1],[ht*b,0,ht*f],new Array(8).fill(0),[.5,.8,.84])}for(let ht=0;ht<=7;ht++){let lt=K+(ht/7-.5)*B;for(let Z=0;Z<bt;Z++){let tt=Math.PI*Z/bt,gt=Math.PI*(Z+1)/bt,wt=(W,D)=>{let Y=x(lt+D,Q+Math.cos(W)*(J+.12));return[Y[0],o+1.95+Math.sin(W)*(J+.12)*.62,Y[1]]};t.quad(wt(tt,-.16),wt(tt,.16),wt(gt,.16),wt(gt,-.16),[0,1,0],new Array(8).fill(0),r)}}X(t,K-1,M*.32,y*.72,M*.24,o+.36,Le("#62a84a")),[["#e8503a",-.3],["#ffd23f",-.12],["#3fa3d8",.08],["#f58fae",.24]].forEach(([ht,lt])=>{P(t,lt*y,M*.32,1.5,1.5,o+.4,o+1.5,Le(ht))}),P(t,y*.36,M*.28,y*.14,M*.26,o+.3,o+2,r)}let q=m?[-y/2+2,M/2-.4]:[-y/2+3.2,M/2-.2];P(t,q[0],q[1],.5,.5,o,o+2,Le("#d8dbe0")),g.push([...x(...q),o+4.4,p])},g=[],d=[];return{add:c,night:d,build(){let u=yn(i,{vertexColors:!0,roughness:.75,side:Xe}),_=yn(i,{color:3095101,roughness:.9,side:Xe,emissive:16768926,emissiveIntensity:0}),v=yn(i,{vertexColors:!0,roughness:.12,metalness:.25,side:Xe,emissive:3126985,emissiveIntensity:0}),m=yn(i,{vertexColors:!0,roughness:.35}),[p,y]=Bn(128,128);y.fillStyle="#1463c8",y.beginPath(),y.roundRect(2,2,124,124,22),y.fill(),y.lineWidth=7,y.strokeStyle="#fff",y.stroke(),y.fillStyle="#fff",y.font="800 92px Arial, sans-serif",y.textAlign="center",y.textBaseline="middle",y.fillText("P",66,69);let M=new Sn({map:Pn(p),transparent:!0,side:Xe,toneMapped:!1});d.push([_,"emissiveIntensity",0,.8],[v,"emissiveIntensity",0,.55]);let S=[[t,u],[e,_],[n,v],[s,m]].map(([E,b])=>{let f=new ye(E.build(),b);return f.castShadow=E!==e,f.receiveShadow=!0,f});for(let[E,b,f,x]of g)for(let C of[0,Math.PI]){let R=new ye(new Jn(5,5),M);M.side=0,R.position.set(E,f,b),R.rotation.y=-x+C,S.push(R)}return S}}}async function jd(i,t,e,n){let s=e.env,r=s.water.map(([A,N,at])=>[A,Ys(N),(at||[]).map(mt=>Ys(mt))]),a=s.roads.map(([A,N,at])=>[A,Ys(N,!1),at]).sort((A,N)=>A[0]-N[0]),l=Ys(s.hw,!1),o=[],h=Math.round(Math.min(n?2048:4096,Math.sqrt((n?338e4:135e5)*On/ni))),c=h/On,g=Math.round(ni*c),[d,u]=Bn(h,g),_=A=>(A-Qi)*c,v=A=>(A-ts)*c,m=(A,N,at)=>{A.beginPath(),N.forEach((mt,dt)=>A[dt?"lineTo":"moveTo"](_(mt[0]),v(mt[1]))),at&&A.closePath()},p=async(A,N,at,mt,dt,rt)=>{for(let Jt=0;Jt<N;Jt++)Jt%64===0&&Re()&&await te(),A.globalAlpha=mt*(.4+xe()*.6),A.fillStyle=at[xe()*at.length|0],A.beginPath(),A.ellipse(xe()*h,xe()*g,(dt+xe()*(rt-dt))*c,(dt+xe()*(rt-dt))*c*.6,xe()*3,0,7),A.fill();A.globalAlpha=1};u.fillStyle="#71864f",u.fillRect(0,0,h,g),await p(u,900,["#5f7745","#84925f","#9c9a70","#53703f","#8b9163"],.16,5,26),await p(u,7e3,["#4c6638","#8b9a64","#5c7642"],.28,.4,1.6),u.lineJoin=u.lineCap="round";let y=(A,N)=>{m(u,A,1),u.fillStyle=N,u.fill()};s.lots.forEach(A=>{y(A,"#8f9c70"),m(u,A,1),u.strokeStyle="#d6cfbf",u.lineWidth=2.2*c,u.stroke()});let M={g:u,k:c,X:_,Y:v,path:m,fill:y,spline:Ys,rect:Tn,E:s,D:e,rnd:xe,low:n};await te(),be.nen&&be.nen(M),await te();let S={river:["#8c9a68",5,"#7c8f58"],lagoon:["#f6ead0",24,"#c9c08f"],canal:["#f6ead0",6,"#c9c08f"],pearl:["#d9dcc4",2.4,"#8fa46a"],silk:["#93a873",3,"#7d9460"],wave:["#f3e2bd",3.5,"#e8d6ae"]};r.forEach(([A,N,at])=>[N,...at].forEach((mt,dt)=>{m(u,mt,1);let rt=S[A]||["#f6ead0",11,"#c9c08f"];dt&&(u.fillStyle=A==="lagoon"?"#efe3c6":"#7d9a58",u.fill()),u.strokeStyle=rt[2],u.lineWidth=(rt[1]+3)*c,u.stroke(),u.strokeStyle=rt[0],u.lineWidth=rt[1]*c,u.stroke(),u.strokeStyle="rgba(120,150,130,.55)",u.lineWidth=2*c,u.stroke()})),Re()&&await te(),s.house.forEach(A=>{m(u,Tn(A[0],A[1],A[4]*Math.PI/180,A[2]+2.6,A[3]+3.4),1),u.fillStyle="#c4bdab",u.fill()}),s.house.forEach(A=>{m(u,Tn(A[0],A[1],A[4]*Math.PI/180,A[2]+1.2,A[3]+1.8),1),u.fillStyle="#7d9460",u.fill()});let E=Object.fromEntries(e.t.map(A=>[A.k,A.c])),b=A=>A.reduce((N,at)=>[N[0]+E[at][0]/A.length,N[1]+E[at][1]/A.length],[0,0]);be.cl.forEach((A,N)=>{let[at,mt]=b(A),dt=N%2?-.6:.55;m(u,Tn(at,mt,dt,26,20),1),u.fillStyle="#789c57",u.fill()}),Re()&&await te();let x=s.nk;x.forEach(A=>{m(u,Tn(A[1],A[2],A[5]*Math.PI/180,A[3]+6,A[4]+6),1),u.strokeStyle=u.fillStyle="#789c57",u.lineWidth=3*c,u.stroke(),u.fill()}),u.strokeStyle="#ece3d0",u.lineWidth=1.5*c,x.forEach((A,N)=>x.map((at,mt)=>[Math.hypot(at[1]-A[1],at[2]-A[2]),mt]).filter(at=>at[1]!==N&&x[at[1]][7]===A[7]&&at[0]<34).sort((at,mt)=>at[0]-mt[0]).slice(0,2).forEach(([at,mt])=>{let dt=x[mt],rt=N%2?.16:-.16;u.beginPath(),u.moveTo(_(A[1]),v(A[2])),u.quadraticCurveTo(_((A[1]+dt[1])/2+(dt[2]-A[2])*rt),v((A[2]+dt[2])/2-(dt[1]-A[1])*rt),_(dt[1]),v(dt[2])),u.stroke()})),await te();let C=(A,N,at,mt)=>{m(u,A),u.strokeStyle=at,u.lineWidth=N*c,u.setLineDash(mt?mt.map(dt=>dt*c):[]),u.lineCap=mt?"butt":"round",u.stroke(),u.setLineDash([])};a.forEach(([A,N])=>C(N,A+3.6,"#d3ccbc")),C(l,21,"#9aa07f"),a.forEach(([A,N])=>C(N,A,"#62676b")),a.forEach(([A,N])=>{A>=7?(C(N,1.5,"#6b8449"),C(N,A*.55,"rgba(0,0,0,0)")):A>=4&&C(N,.35,"#eceae2",[2.4,2.8])}),Re()&&await te(),C(l,17,"#74797c"),C(l,15.6,"#63686c"),C(l,1.4,"#b9bdb8"),[-3.9,3.9,-7,7].forEach(A=>{let N=l.map((at,mt)=>{let dt=l[Math.max(0,mt-1)],rt=l[Math.min(l.length-1,mt+1)],Jt=Math.hypot(rt[0]-dt[0],rt[1]-dt[1]);return[at[0]-(rt[1]-dt[1])/Jt*A,at[1]+(rt[0]-dt[0])/Jt*A]});C(N,.35,"#eceae2",Math.abs(A)<5?[4,5]:null)}),await te(),be.nen2&&be.nen2(M),await te(),u.shadowColor="rgba(20,28,24,.75)",u.shadowBlur=5*c,u.fillStyle="#8d8877",u.beginPath();for(let A of e.t)A.b.forEach(N=>{Tn((N[0]+N[2])/2,(N[1]+N[3])/2,Math.atan2(N[3]-N[1],N[2]-N[0]),Math.hypot(N[2]-N[0],N[3]-N[1])+(N[4]?4:9),N[4]?N[4]+4:lc+5).forEach((at,mt)=>u[mt?"lineTo":"moveTo"](_(at[0]),v(at[1]))),u.closePath()});u.fill(),u.shadowBlur=0,u.shadowColor="transparent",await te();let R=Ys(qs,!0,5);u.globalCompositeOperation="destination-in",u.shadowColor="#000",u.shadowBlur=16*c,m(u,R,1),u.fillStyle="#000",u.fill(),u.shadowBlur=0,u.shadowColor="transparent",u.globalCompositeOperation="source-over",await te();let k=1024,H=k/On,[P,X]=Bn(k,Math.round(ni*H)),$=(A,N,at,mt)=>{X.beginPath(),A.forEach(dt=>dt.forEach((rt,Jt)=>X[Jt?"lineTo":"moveTo"]((rt[0]-Qi)*H,(rt[1]-ts)*H))),X.strokeStyle=at,X.lineWidth=N*H,X.shadowColor="#ff9a3c",X.shadowBlur=mt*H,X.stroke()};X.fillStyle="#000",X.fillRect(0,0,k,P.height),X.lineCap="round";for(let A of new Set(a.map(N=>N[0])))Re()&&await te(),$(a.filter(N=>N[0]===A).map(N=>N[1]),A*.7,A>6?"#b8732c":"#6e4218",14);$([l],12,"#b0702f",18);for(let A of[!1,!0])X.fillStyle=X.shadowColor=A?"#1f8fa8":"#7a5a2a",X.shadowBlur=5*H,X.beginPath(),x.forEach(N=>{if(/pool|pond|yoga|splash|jap/.test(N[0])!==A)return;let at=Math.min(N[3],N[4])*.5*H,mt=(N[1]-Qi)*H,dt=(N[2]-ts)*H;X.moveTo(mt+at,dt),X.arc(mt,dt,at,0,7)}),X.fill();await te(),be.dem&&be.dem({n:X,nk:H,RX:Qi,RY:ts,E:s}),await te();let U=yn(n,{map:Pn(d),roughness:.95,transparent:!0,emissive:16777215,emissiveMap:Pn(P),emissiveIntensity:0});o.push([U,"emissiveIntensity",0,.62]);let O=new ye(new Jn(On,ni),U);O.rotation.x=-Math.PI/2,O.position.set(Qi+On/2-Ke,0,ts+ni/2-je),O.receiveShadow=!0,i.add(O),await te(),await $d(i,e,n,o,l,a,wn,qs),await te();let[q,B]=Bn(256,256),V=B.createImageData(256,256),K=new Float64Array(65536),Q=(A,N)=>K[(N&255)*256+(A&255)];for(let[A,N,at,mt]of[[2,3,1,0],[5,-2,.7,1],[-3,7,.5,2],[9,5,.35,3],[-11,8,.25,4],[6,-14,.2,5]]){let dt=Math.PI/128,rt=se=>Float64Array.from({length:256},(ge,De)=>se(De)),Jt=rt(se=>Math.sin(A*se*dt+mt)),jt=rt(se=>Math.cos(A*se*dt+mt)),ue=rt(se=>Math.sin(N*se*dt)),ce=rt(se=>Math.cos(N*se*dt));Re()&&await te();for(let se=0,ge=0;se<256;se++)for(let De=0;De<256;De++,ge++)K[ge]+=at*(Jt[De]*ce[se]+jt[De]*ue[se])}for(let A=0;A<256;A++)for(let N=0;N<256;N++){!N&&Re()&&await te();let at=Q(N-1,A)-Q(N+1,A),mt=Q(N,A-1)-Q(N,A+1),dt=(A*256+N)*4;V.data[dt]=128+at*150,V.data[dt+1]=128+mt*150,V.data[dt+2]=235,V.data[dt+3]=255}B.putImageData(V,0,0);let bt=Pn(q,1,!1);bt.repeat.set(1/75,1/75);let[J,ht]=Bn(1024,Math.round(1024*ni/On)),lt=1024/On,Z={lake:["#1d6480","#2f8696","#8fc4bd"],canal:["#246f83","#38909a","#8fc4bd"],sanho:["#25727a","#3b9190","#93c6b8"],river:["#3a6f66","#517f6f","#87a88d"],lagoon:["#1787a3","#2fadba","#a4ddd6"],pearl:["#237e97","#3f9fae","#9ad3cc"],silk:["#33808c","#4f9c9e","#a2cdbd"],wave:["#27b6cf","#5fd0dc","#d5f3f0"]};for(let[A,N]of r){Re()&&await te();let at=()=>{ht.beginPath(),N.forEach((dt,rt)=>ht[rt?"lineTo":"moveTo"]((dt[0]-Qi)*lt,(dt[1]-ts)*lt)),ht.closePath()};ht.save(),ht.lineJoin="round",at(),ht.fillStyle=Z[A][0],ht.lineWidth=4,ht.strokeStyle=Z[A][2],ht.stroke(),ht.fill(),ht.clip();let mt=A==="lagoon"?34:18;for(let dt=0;dt<9;dt++)ht.globalAlpha=.16,ht.strokeStyle=Z[A][dt<5?1:2],ht.lineWidth=mt*(1-dt/9.5)*2*lt,at(),ht.stroke();ht.restore()}let tt=Pn(J);tt.repeat.set(1/On,1/ni),tt.offset.set((Ke-Qi)/On,1-(je-ts)/ni);let gt=A=>{let N=yn(n,{color:A,map:tt,roughness:.1,metalness:.1,normalMap:bt,envMapIntensity:1});return n||N.normalScale.set(.13,.13),N},wt=gt(16777215);wt.emissive=new fe(11561612),o.push(...n?[]:[[wt,"envMapIntensity",.9,2.4]],[wt,"emissiveIntensity",0,.05]);for(let[,A,N]of r){Re()&&await te();let at=(rt,Jt)=>(Jt.forEach((jt,ue)=>rt[ue?"lineTo":"moveTo"](jt[0]-Ke,-(jt[1]-je))),rt),mt=at(new Tr,A);mt.holes=N.map(rt=>at(new Ps,rt));let dt=new ye(new ba(mt),wt);dt.rotation.x=-Math.PI/2,dt.position.y=.22,dt.receiveShadow=!0,i.add(dt)}await te();let[W,D]=Bn(On,ni);D.fillStyle="#fff",D.strokeStyle="#fff";let Y=(A,N)=>{D.beginPath(),A.forEach((at,mt)=>D[mt?"lineTo":"moveTo"](at[0]-Qi,at[1]-ts)),N&&D.closePath()};D.fillRect(0,0,On,ni),D.globalCompositeOperation="destination-out",Y(R,1),D.fill(),D.globalCompositeOperation="source-over",D.lineWidth=8,D.stroke(),r.forEach(([,A,N])=>{Y(A,1),D.fill(),N.forEach(at=>{D.globalCompositeOperation="destination-out",Y(at,1),D.fill(),D.globalCompositeOperation="source-over",D.lineWidth=3,D.stroke()}),Y(A,1),D.lineWidth=3,D.stroke()}),a.forEach(([A,N])=>{Y(N),D.lineWidth=A+2.2,D.stroke()}),Y(l),D.lineWidth=21,D.stroke(),e.t.forEach(A=>A.b.forEach(N=>{Y(Tn((N[0]+N[2])/2,(N[1]+N[3])/2,Math.atan2(N[3]-N[1],N[2]-N[0]),Math.hypot(N[2]-N[0],N[3]-N[1])+(N[4]?7:14),N[4]?N[4]+7:lc+8),1),D.fill()})),s.bl.forEach(A=>{Y(A[3],1),D.fill(),D.lineWidth=4,D.stroke()}),s.house.forEach(A=>{Y(Tn(A[0],A[1],A[4]*Math.PI/180,A[2]+1.6,A[3]+1.6),1),D.fill()}),x.forEach(A=>{Y(Tn(A[1],A[2],A[5]*Math.PI/180,A[3]+4.5,A[4]+4.5),1),D.fill()}),be.chiem&&be.chiem({op:Y,o:D,rect:Tn,E:s});let st=D.getImageData(0,0,On,ni).data,Nt=(A,N)=>{if(!wn(qs,A,N))return!1;let at=Math.round(A-Qi),mt=Math.round(N-ts);return at<0||mt<0||at>=On||mt>=ni||st[(mt*On+at)*4+3]<60};await te();let Ot=(A,N,at)=>{let mt=A.attributes.position,dt=new fe(N),rt=new fe(at||N),Jt=[];A.computeBoundingBox();let jt=A.boundingBox.min.y,ue=A.boundingBox.max.y;for(let ce=0;ce<mt.count;ce++){let se=dt.clone().lerp(rt,(mt.getY(ce)-jt)/(ue-jt||1));Jt.push(se.r,se.g,se.b)}return A.setAttribute("color",new Ae(Jt,3)),A.index?A.toNonIndexed():A},Wt=n?0:1,oe=(A,N,at,mt)=>{let dt=new qi(A,Wt),rt=dt.attributes.position;for(let Jt=0;Jt<rt.count;Jt++){let jt=Math.sin(rt.getX(Jt)*9+rt.getZ(Jt)*7)*.09+1;rt.setXYZ(Jt,rt.getX(Jt)*jt+N,rt.getY(Jt)*.85*jt+at,rt.getZ(Jt)*jt+mt)}return Ot(dt,"#1d351c","#6c8a45")},Me=di(n?[Ot(new cn(.12,.2,1.3,3,1,!0).translate(0,.6,0),"#6b5540"),oe(1.5,0,2,0)]:[Ot(new cn(.12,.2,1.3,5).translate(0,.6,0),"#6b5540"),oe(1.15,0,2.2,0),oe(.85,.7,1.75,.35),oe(.8,-.55,1.8,-.5)]);Me.computeVertexNormals();let Se=[];for(let A=0;A<7;A++){let N=A/7*6.283,at=Math.cos(N),mt=Math.sin(N),dt=new Je,rt=.28;dt.setAttribute("position",new Ae([0,3.9,0,at*1.1-mt*rt,4.15,mt*1.1+at*rt,at*1.1+mt*rt,4.15,mt*1.1-at*rt,at*1.1-mt*rt,4.15,mt*1.1+at*rt,at*2,3.3,mt*2,at*1.1+mt*rt,4.15,mt*1.1-at*rt],3)),dt.setAttribute("uv",new Ae(new Array(12).fill(0),2)),dt.computeVertexNormals(),Se.push(Ot(dt,"#3a6330","#7f9d50"))}let _e=di([Ot(new cn(.11,.19,4,5).translate(0,2,0),"#8a745a"),...Se]),Rt=[],zt=[],F=(A,N,at)=>{Nt(A,N)&&Rt.push([A,N,at])},It=(A,N,at,mt)=>{let dt=0;for(let rt=1;rt<A.length;rt++){let Jt=A[rt-1],jt=A[rt],ue=Math.hypot(jt[0]-Jt[0],jt[1]-Jt[1]);if(ue)for(dt+=ue;dt>=at;dt-=at){let ce=1-(dt-at)/ue,se=-(jt[1]-Jt[1])/ue,ge=(jt[0]-Jt[0])/ue;mt(Jt[0]+(jt[0]-Jt[0])*ce+se*N,Jt[1]+(jt[1]-Jt[1])*ce+ge*N,Math.atan2(jt[1]-Jt[1],jt[0]-Jt[0]))}}},Ut=n?1.7:1;for(let[A,N]of a)Re()&&await te(),[-1,1].forEach(at=>It(N,at*(A/2+2.7),5.4*Ut,(mt,dt)=>F(mt+xe()-.5,dt+xe()-.5,.95+xe()*.55)));It(l,13,6*Ut,(A,N)=>F(A,N,1.1+xe()*.5)),It(l,-13,6*Ut,(A,N)=>F(A,N,1.1+xe()*.5));for(let[A,N]of r){Re()&&await te();let at=[...N,N[0]];[-1,1].forEach(mt=>It(at,mt*(A==="canal"?5:A==="lagoon"?9:6),8.5*Ut,(dt,rt)=>{Nt(dt,rt)&&(Kh[A]?Rt:zt).push([dt,rt,.95+xe()*.5])}))}let Zt=(A,N)=>{let at=A.map(ce=>ce[0]),mt=A.map(ce=>ce[1]),dt=Math.min(...at),rt=Math.max(...at),Jt=Math.min(...mt),jt=Math.max(...mt),ue=(rt-dt)*(jt-Jt)*N/Ut;for(let ce=0;ce<ue;ce++){let se=dt+xe()*(rt-dt),ge=Jt+xe()*(jt-Jt);wn(A,se,ge)&&F(se,ge,.8+xe()*.7)}};for(let A of s.lots)Re()&&await te(),Zt(A,.017);s.uni&&Zt(s.uni,.03),s.house.forEach(A=>{xe()<.7/Ut&&F(A[0]+(xe()-.5)*7,A[1]+(xe()-.5)*7,.5+xe()*.35)});let St=[];await te(),be.cay({add:F,scat:Zt,inP:wn,rnd:xe,low:n,tp:Rt,pp:zt,free:Nt,along:It,roads:a,E:s});let Tt=new nn,Bt=new fe,ee=(A,N,at,mt)=>{let dt=new _n(A,N,at.length);return at.forEach((rt,Jt)=>{mt(rt,Jt,dt),Tt.updateMatrix(),dt.setMatrixAt(Jt,Tt.matrix)}),dt.castShadow=!0,dt.receiveShadow=!n,i.add(dt),dt},I=async(A,N,at,mt)=>{let dt=new _n(A,N,at.length);for(let rt=0;rt<at.length;rt++)rt%64===0&&Re()&&await te(),mt(at[rt],rt,dt),Tt.updateMatrix(),dt.setMatrixAt(rt,Tt.matrix);return dt.castShadow=!0,dt.receiveShadow=!n,i.add(dt),dt},T=new on({vertexColors:!0,side:Xe}),et=new on({vertexColors:!0}),Ct=(A,N,at)=>{Tt.position.set(A[0]-Ke,0,A[1]-je),Tt.rotation.set(0,xe()*6.28,0),Tt.scale.setScalar(A[2]*1.25),at.setColorAt(N,Bt.setHSL(.17+xe()*.13,.16+xe()*.26,.62+xe()*.32))};await te();let _t=await Td(x,Ye,Ke,je,n);_t.meshes.forEach(A=>i.add(A)),o.push(..._t.night),_t.palms.forEach(([A,N,at])=>{(!n||xe()<.6)&&zt.push([A+Ke,N+je,at])}),await I(Me,et,Rt,Ct),await I(_e,T,zt,Ct),await te();let Et=new Ye,Pt=Tn(0,0,0,1,1),ft=Le("#f1e9dc");Et.ring(Pt,0,.62,ft);let vt=Tn(0,0,0,1.12,1.16),Ht=Le("#ffffff");[[0,1],[1,2],[2,3],[3,0]].forEach(([A,N])=>{let at=vt[A],mt=vt[N],dt=[[-.22,0],[.22,0],[.22,0],[-.22,0]],rt=dt[N],Jt=dt[A],jt=mt[0]-at[0],ue=mt[1]-at[1],ce=Math.hypot(jt,ue),se=[-ue/ce*.6,.8,jt/ce*.6];Et.quad([at[0],.6,at[1]],[mt[0],.6,mt[1]],[rt[0],1,rt[1]],[Jt[0],1,Jt[1]],se,[0,0,0,0,0,0,0,0],[.999,.999,.999])});let Xt=Et.build(),z=["#9aa3aa","#8b949c","#a9a59d","#b98a72","#7f8a94"],Mt=new Ye;Mt.ring(Pt,0,.62,ft);let Dt=Xt.clone();Dt.setIndex([...Xt.index.array].slice(24));let qt=new on({vertexColors:!0,side:Xe}),ne=(A,N,at)=>{Tt.position.set(A[0]-Ke,0,A[1]-je),Tt.rotation.set(0,-A[4]*Math.PI/180,0),Tt.scale.set(A[2],5.4*(A[5]||1),A[3]),at.setColorAt(N,Bt.set(at.userData.r?A[5]?["#b0674c","#a35a44","#8b949c","#c0b7a8"][xe()*4|0]:z[(A[0]/90+A[1]/120|0)%5]:"#ffffff").multiplyScalar(.92+xe()*.14))};if(s.house.length){let A=[...s.house,...St],N=new _n(Mt.build(),qt,A.length),at=new _n(Dt,qt,A.length);at.userData.r=1;for(let mt of[N,at]){for(let dt=0;dt<A.length;dt++)dt%64===0&&Re()&&await te(),ne(A[dt],dt,mt),Tt.updateMatrix(),mt.setMatrixAt(dt,Tt.matrix);mt.castShadow=!0,mt.receiveShadow=!n,i.add(mt)}}await te();let Kt=await jh(["#f3efe6","#cfc8ba","#4f6473","#f3efe6"],!1,n),me=new Ye,Lt=new Ye,pe=new Ye,le=[1,1,1],re=A=>A.map(N=>[N[0]-Ke,N[1]-je]),Ce=(A,N)=>{let at=A.reduce((mt,dt)=>[mt[0]+dt[0]/A.length,mt[1]+dt[1]/A.length],[0,0]);return A.map(mt=>{let dt=Math.hypot(mt[0]-at[0],mt[1]-at[1]);return[at[0]+(mt[0]-at[0])*(1-N/dt),at[1]+(mt[1]-at[1])*(1-N/dt)]})},qe=[],pn=sy(n),Ks=([A,N,at,mt,dt=-.72])=>{if(N==="rieng")return;let rt=re(mt),Jt=at*es*1.15;if(N==="school"||N==="uni"){let jt=N==="uni"?Le("#b9bcbb"):[Le("#e07b3a"),Le("#4a7fb5"),Le("#d9d4c8")][A.length%3],ue=rt.reduce((ce,se)=>[ce[0]+se[0]/4,ce[1]+se[1]/4],[0,0]);if(rt.forEach((ce,se)=>{if(se===3&&N==="school")return;let ge=rt[(se+1)%4],De=ge[0]-ce[0],Ee=ge[1]-ce[1],$e=Math.hypot(De,Ee),gn=Math.atan2(Ee,De),He=(ce[0]+ge[0])/2,Qe=(ce[1]+ge[1])/2,Vn=Math.hypot(ue[0]-He,ue[1]-Qe),Ja=Math.min(6.5,$e*.3);En(me,Lt,He+(ue[0]-He)/Vn*3.6,Qe+(ue[1]-Qe)/Vn*3.6,gn,$e-5,Ja,0,Jt,le,jt)}),A==="VinUni"){let ce=Le("#f7f3ea"),se=Le("#cfd0cb");[[17,0,11],[13,11,15],[9.5,15,23],[7,23,29],[4.6,29,34]].forEach(([ge,De,Ee])=>{En(ge>9?me:Lt,Lt,ue[0],ue[1],.5,ge,ge,De,Ee,ge>9?le:ce,se),En(Lt,Lt,ue[0],ue[1],.5,ge+.8,ge+.8,Ee-.5,Ee,ce,se)}),qe.push(["cone",ue[0],39,ue[1],2.2,10,"#f3ead6"],["cone",ue[0],45.5,ue[1],.7,5,"#e0b04a"])}}else if(N==="park")pn.add(rt,A);else if(N==="office"){let jt=(se,ge,De)=>[se[0]+(ge[0]-se[0])*De,se[1]+(ge[1]-se[1])*De],ue=[rt[0],jt(rt[0],rt[1],.5),jt(rt[3],rt[2],.5),rt[3]],ce=[jt(rt[0],rt[1],.56),rt[1],rt[2],jt(rt[3],rt[2],.56)];[[ue,Jt],[ce,Jt*.8]].forEach(([se,ge])=>{pe.ring(se,0,ge,le,12,12),Lt.cap(se,ge,Le("#8fa6b5")),pe.ring(Ce(se,1.6),ge,ge+3.5,le,12,12),Lt.cap(Ce(se,1.6),ge+3.5,Le("#b9cbd6"))})}else if(N==="mall")Lt.ring(rt,0,Jt*.72,Le("#f6f3ec")),pe.ring(Ce(rt,2.5),Jt*.72,Jt,le),Lt.cap(rt,Jt*.72,Le("#dcd8cd")),Lt.cap(Ce(rt,2.5),Jt,Le("#e9ecec")),qe.push(["vault",(rt[0][0]+rt[2][0])/2,Jt,(rt[0][1]+rt[2][1])/2,50,12,dt]);else{if(N==="shop"||N==="med"){let jt=rt,ue=(se,ge)=>[0,1].map(De=>(jt[0][De]*(1-se)+jt[1][De]*se)*(1-ge)+(jt[3][De]*(1-se)+jt[2][De]*se)*ge),ce=Math.atan2(jt[1][1]-jt[0][1],jt[1][0]-jt[0][0]);for(let se=0;se<9;se++){let ge=ue(.16+se%3*.34,.18+(se/3|0)*.32),De=se%4===1;En(Lt,Lt,ge[0],ge[1],ce,6+xe()*5,4+xe()*3,Jt,Jt+(De?.5:1.8),Le(De?"#7fb35a":"#e9e6de"),Le(De?"#7fb35a":se%3?"#4f86ad":"#f3f1ea"))}}me.ring(rt,0,Jt),Lt.cap(rt,Jt,Le(N==="shop"?"#a9b0b3":"#d9d4c8"))}};for(let A of s.bl)Re()&&await te(),Ks(A);await te();let is=yn(n,{map:Kt.map,roughnessMap:Kt.rough,roughness:1,vertexColors:!0,emissive:16777215,emissiveMap:Kt.dim,emissiveIntensity:0}),js=yn(n,{vertexColors:!0,roughness:.8}),[ws,Ln]=Bn(128,128),Dn=yn(n,{map:(()=>{for(let A=0;A<8;A++)for(let N=0;N<8;N++)Ln.fillStyle=["#3f78a6","#2f6592","#5590bb","#285a86"][xe()*4|0],Ln.fillRect(A*16,N*16,16,16),Ln.fillStyle="rgba(205,225,238,.5)",Ln.fillRect(A*16,N*16,16,2),Ln.fillRect(A*16,N*16,1.5,16);return Pn(ws,1)})(),roughness:.1,metalness:.5,emissive:16777215,emissiveMap:(()=>{let[A,N]=Bn(128,128);N.fillStyle="#0b1626",N.fillRect(0,0,128,128);for(let at=0;at<64;at++)xe()<.3&&(N.fillStyle=xe()<.7?"#ffcf86":"#cfe3ff",N.fillRect(at%8*16+2,(at>>3)*16+4,12,8));return Pn(A,1)})(),emissiveIntensity:0});o.push([is,"emissiveIntensity",0,1.2],[Dn,"emissiveIntensity",0,.8]);for(let[A,N]of[[me,is],[Lt,js],[pe,Dn]]){Re()&&await te();let at=new ye(A.build(),N);at.castShadow=at.receiveShadow=!0,i.add(at)}Re()&&await te(),pn.build().forEach(A=>i.add(A)),o.push(...pn.night);let ss=yn(n,{color:6737872,roughness:.12,metalness:.3,side:Xe});qe.forEach(A=>{let N;A[0]==="cone"?(N=new ye(new Nn(A[4],A[5],4),new on({color:A[6]})),N.position.set(A[1],A[2],A[3]),N.rotation.y=.5+Math.PI/4):(N=new ye(new cn(1,1,1,18,1,!1,0,Math.PI),ss),N.scale.set(A[5]*.35,A[4],A[5]/2),N.rotation.set(0,A[6],Math.PI/2,"YXZ"),N.position.set(A[1],A[2],A[3])),N.castShadow=!0,i.add(N)}),await te();let rs=[];[...a.filter(A=>A[0]>=5),[16,l],[16,l]].forEach(([A,N])=>[-1,1].forEach(at=>It(N,at*A*.27,13,(mt,dt,rt)=>{xe()<.55&&wn(qs,mt,dt)&&rs.push([mt,dt,rt])})));let mi=di([new cn(.71,.71,.5,4,1).rotateY(Math.PI/4).scale(1.6,1,.75).translate(0,.45,0),new cn(.5,.66,.42,4,1).rotateY(Math.PI/4).scale(1,1,.75).translate(-.1,.9,0)]);ee(mi,yn(n,{roughness:.4}),rs,(A,N,at)=>{Tt.position.set(A[0]-Ke,0,A[1]-je),Tt.rotation.set(0,-A[2],0),Tt.scale.setScalar(1),at.setColorAt(N,Bt.set(["#f4f4f2","#2b2f33","#a8adb0","#b23a32","#2f5f93","#e8e6df"][xe()*6|0]))}),await te();{let A=be.thuyen.map((N,at)=>[...N,at*1.7]);ee(di([new cn(.9,.5,.8,6).scale(2.2,1,1),new Nn(1.5,5,3).scale(1,1,.12).translate(0,3,0)]),yn(n,{roughness:.5}),A,(N,at,mt)=>{Tt.position.set(N[0]-Ke,.5,N[1]-je),Tt.rotation.set(0,N[2],0),Tt.scale.setScalar(1.15),mt.setColorAt(at,Bt.set(["#ffffff","#ffd23f","#ff7f50","#ffffff"][at%4]))})}let Gn=[];r.forEach(([A,N])=>{Kh[A]||A==="pearl"||(It([...N,N[0]],A==="lagoon"?5.5:3,A==="lagoon"?8:16,(at,mt)=>{!wn(N,at,mt)&&wn(qs,at,mt)&&Gn.push([at,mt])}),It([...N,N[0]],A==="lagoon"?-5.5:-3,A==="lagoon"?8:16,(at,mt)=>{!wn(N,at,mt)&&wn(qs,at,mt)&&Gn.push([at,mt])}))}),ee(di([Ot(new Nn(1.35,.9,8).translate(0,1.9,0),"#8a6a40","#c79f62"),Ot(new cn(.09,.09,1.6,4).translate(0,.8,0),"#7a5f40")]),et,Gn,(A,N,at)=>{Tt.position.set(A[0]-Ke,.15,A[1]-je),Tt.rotation.set(0,xe()*6,0),Tt.scale.setScalar(.9+xe()*.35),at.setColorAt(N,Bt.set("#ffffff"))}),await te(),be.rieng&&await be.rieng({S:i,water:r,instA:I,mat:yn,low:n,night:o,Geo:Ye,col:Le,box:En,rect:Tn,tex:Pn,mkc:Bn,rnd:xe,E:s,along:It,inst:ee,spline:Ys,vm:et,o3:Tt,cT:Bt,free:Nt,tree:Me}),await te();let Qn=[],Ui=(A,N,at)=>wn(qs,A,N)&&Qn.push(A-Ke,at,N-je);a.forEach(([A,N,at])=>at||It(N,A/2+1.4,n?13:8.5,(mt,dt)=>Ui(mt,dt,3.2))),[-10,10].forEach(A=>It(l,A,13,(N,at)=>Ui(N,at,4))),r.forEach(([A,N])=>{Kh[A]||[-7,7].forEach(at=>It([...N,N[0]],at,A==="lagoon"?7:10,(mt,dt)=>{wn(N,mt,dt)||Ui(mt,dt,1.6)}))}),_t.lamps.forEach(([A,N,at])=>Qn.push(A,at,N));let[gi,L]=Bn(64,64),nt=L.createRadialGradient(32,32,0,32,32,32);[[0,"rgba(255,244,214,1)"],[.14,"rgba(255,214,140,.9)"],[.4,"rgba(255,160,60,.28)"],[1,"rgba(255,140,40,0)"]].forEach(A=>nt.addColorStop(...A)),L.fillStyle=nt,L.fillRect(0,0,64,64);let pt=new Je;pt.setAttribute("position",new Ae(Qn,3));let Ft=new Ei({map:Pn(gi),size:n?40:30,transparent:!0,opacity:0,depthWrite:!1,blending:ci,fog:!1}),kt=new Wi(pt,Ft);kt.renderOrder=6,kt.frustumCulled=!1,i.add(kt),o.push([Ft,"opacity",0,.85]),await te();let de=async(A,N)=>{let[at,mt]=Bn(2048,1024),dt=mt.createLinearGradient(0,0,0,1024);A.forEach(([ue,ce])=>dt.addColorStop(ue,ce)),mt.fillStyle=dt,mt.fillRect(0,0,2048,1024);let rt=(ue,ce,se,ge,De,Ee)=>{for(let $e of[ue,ue-2048,ue+2048]){if($e+se<0||$e-se>2048)continue;mt.save(),mt.translate($e,ce),mt.scale(1,ge);let gn=mt.createRadialGradient(0,0,0,0,0,se);gn.addColorStop(0,`rgba(${De},${Ee})`),gn.addColorStop(1,`rgba(${De},0)`),mt.fillStyle=gn,mt.fillRect(-se,-se,2*se,2*se),mt.restore()}};if(((ue,ce,se,ge)=>rt(ue,ce,se,.7,N?"255,244,214":"255,170,90",ge))(600,N?380:505,420,N?.5:.45),N)for(let ue=0;ue<44;ue++){Re()&&await te();let ce=xe()*2048,se=395+xe()*88,ge=.35+(490-se)/130;for(let De=0;De<16;De++){let Ee=xe()-.5;rt(ce+Ee*150*ge,se-(1-Ee*Ee*4)*xe()*26*ge,(9+xe()*17)*ge,.75,"255,255,255",.3)}rt(ce,se+5*ge,62*ge,.16,"150,172,196",.22)}else for(let ue=0;ue<70;ue++){Re()&&await te();let ce=xe()*2048,se=300+xe()*190;for(let ge=0;ge<7;ge++)rt(ce+(xe()-.5)*260,se+(xe()-.5)*16,60+xe()*90,.13,["120,130,175","170,140,160","90,105,155","210,160,140"][xe()*4|0],.1)}let jt=Pn(at);return jt.wrapS=Vi,jt},Fe=await de([[0,"#1f66b4"],[.34,"#3f8fd6"],[.43,"#7fbbea"],[.485,"#d6e8f2"],[.5,"#f3ead8"],[1,"#b9c7a6"]],1),w=await de([[0,"#0a1230"],[.25,"#14234c"],[.4,"#16254e"],[.455,"#243566"],[.482,"#4d5682"],[.499,"#bd8870"],[.506,"#46506f"],[1,"#141d38"]]);await te();let G=new Ds(4200,32,24),ut=new ye(G,new Sn({map:Fe,side:hn,fog:!1,toneMapped:!1,depthWrite:!1})),ot=new ye(G,new Sn({map:w,side:hn,fog:!1,toneMapped:!1,transparent:!0,opacity:0,depthWrite:!1}));ut.renderOrder=-2,ot.renderOrder=-1,i.add(ut,ot),o.push([ot.material,"opacity",0,1]);for(let A of[ut,ot])await te(),t.initTexture(A.material.map);await te();let ct=new hs;ct.add(new ye(G,ut.material));let Gt=new Nr(t),$t=Gt.fromScene(ct,0,1,9e3).texture;await te();let it=new hs,xt=new Sn({map:ot.material.map,side:hn});it.add(new ye(G,xt));let At=Gt.fromScene(it,0,1,9e3).texture;Gt.dispose(),i.environment=$t;let[Yt,ie]=Bn(128,128),Vt=ie.createRadialGradient(64,64,0,64,64,64);return[[0,"rgba(255,190,80,.95)"],[.45,"rgba(255,170,60,.5)"],[1,"rgba(255,150,40,0)"]].forEach(A=>Vt.addColorStop(...A)),ie.fillStyle=Vt,ie.fillRect(0,0,128,128),{night:o,halo:Pn(Yt),e1:$t,e2:At,water:bt,trees:Rt.length+zt.length}}var he=i=>document.querySelector(i),Vr=i=>[...document.querySelectorAll(i)],kn=(i,t=1)=>i.toFixed(t).replace(".",","),ze=i=>String(i).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),zr=be.TYPES,ry=Object.keys(zr).filter(i=>i!=="a"),Qd=i=>{let t=i.filter(n=>n.th).length,e=i.length-t;return[e||!t?e+" t\xF2a":"",t?t+" khu th\u1EA5p t\u1EA7ng":""].filter(Boolean).join(" v\xE0 ")},ii=matchMedia("(prefers-reduced-motion: reduce)").matches,yt={type:"a",lo:null,hi:null,view:!1,vc:[],sel:null,dusk:null},Be,Ue=null;fetch("data.json").then(i=>{if(!i.ok)throw 0;return i.json()}).then(async i=>{Be=i,Be.by=Object.fromEntries(Be.t.map(s=>[s.k,s])),py(),ns();try{Ue=await _y(),he("#stage").classList.add("ready"),Ue.sync()}catch{he("#stage").classList.add("nogl"),he("#stage-msg").textContent="Tr\xECnh duy\u1EC7t n\xE0y kh\xF4ng m\u1EDF \u0111\u01B0\u1EE3c b\u1EA3n \u0111\u1ED3 3D. B\u1ED9 l\u1ECDc v\xE0 danh s\xE1ch t\xF2a b\xEAn d\u01B0\u1EDBi v\u1EABn d\xF9ng b\xECnh th\u01B0\u1EDDng."}let t=new URLSearchParams(location.search),e=t.get("toa"),n=t.get("goc");e&&Be.by[e]&&Za(e,!0),n&&Ue?Ue.view(n):e&&Be.by[e]&&Ue&&Ue.canh(e,t.get("canh"))}).catch(()=>{he("#stage-msg").textContent="Ch\u01B0a t\u1EA3i \u0111\u01B0\u1EE3c d\u1EEF li\u1EC7u b\u1EA3n \u0111\u1ED3. Anh/Ch\u1ECB th\u1EED t\u1EA3i l\u1EA1i trang, ho\u1EB7c xem b\u1EA3ng gi\xE1 theo t\xF2a b\xEAn d\u01B0\u1EDBi."});var Js=i=>i.p[yt.type],zn=()=>yt.lo!=null||yt.hi!=null||yt.view,Zs=()=>yt.dusk??zn(),ep=i=>(yt.lo==null||i>=yt.lo)&&(yt.hi==null||i<=yt.hi),tu=i=>i[1]==="k"?(yt.lo==null||i[4]>=yt.lo)&&(yt.hi==null||i[3]<=yt.hi):ep(i[0]),Xr=["b\u1EAFc","\u0111\xF4ng b\u1EAFc","\u0111\xF4ng","\u0111\xF4ng nam","nam","t\xE2y nam","t\xE2y","t\xE2y b\u1EAFc"],ay=["","nh\xECn xa","nh\xECn r\xF5","nh\xECn g\u1EA7n"],np=["eco","boi","cv"],Wr=(i,t)=>i.vl.find(e=>e[0]===t),$a=i=>Be.vc.find(t=>t[0]===i),fc=i=>i.length>1?i.slice(0,-1).join(", ")+" v\xE0 "+i[i.length-1]:i[0]||"",oy=i=>/^(Hồ|Công|Pháo|Bể|Nhánh|Biển|Kênh|Sông|Vườn|Khuôn|Điểm) /.test(i)?i[0].toLowerCase()+i.slice(1):i,ip=i=>i[0].toUpperCase()+i.slice(1),iu=i=>oy($a(i)[2]||$a(i)[1]),su=i=>i<5?"g\u1EA7n nh\u01B0 m\u1ECDi t\u1EA7ng":"t\u1EEB kho\u1EA3ng t\u1EA7ng "+i,sp=i=>i?i<15?", ngay s\xE1t":`, c\xE1ch kho\u1EA3ng ${i<995?Math.round(i/10)*10+" m":kn(i/1e3)+" km"}`:"",ly=i=>i?". T\u1EEB xa th\u1EA5y th\xE1p tr\u01B0\u1EE3t, m\xE1i v\xF2m tr\u01B0\u1EDBc; m\u1EB7t h\u1ED3 "+(i>90?"g\u1EA7n nh\u01B0 b\u1ECB m\xE1i nh\xE0 ph\xEDa tr\u01B0\u1EDBc che":"ch\u1EC9 l\u1ED9 m\u1ED9t ph\u1EA7n, t\u1EEB kho\u1EA3ng t\u1EA7ng "+i):"",rp=i=>(typeof i[3]=="string"?i[3]:i[3].map(([t,e])=>`m\u1EB7t ${fc(t.map(n=>Xr[n]))} ${su(e)}`).join("; "))+sp(i[2])+ly(i[5]),Qh=" L\u1ECBch b\u1EAFn ph\xE1o hoa \u0111\u1ED5i theo t\u1EEBng \u0111\u1EE3t, n\xEAn h\u1ECFi l\u1EA1i tr\u01B0\u1EDBc khi \u0111i xem.",cy={eco:" \u0110\u1EB9p nh\u1EA5t l\xFAc l\xEAn \u0111\xE8n, tr\u1EDDi m\xF9 th\xEC kh\xF3 th\u1EA5y.",phao:Qh,phao2:Qh,phao3:Qh},cc=i=>/^phao\d?$/.test(i),hy={phao2:10},ap={1:["qua khe"," Ch\u1EC9 th\u1EA5y qua khe gi\u1EEFa c\xE1c t\xF2a, ch\u1ED7 b\u1EAFn l\u1EC7ch v\xE0i ch\u1EE5c m\xE9t l\xE0 khu\u1EA5t."],2:["s\u1EAFp b\u1ECB che"," T\xF2a v\u0103n ph\xF2ng \u0111ang x\xE2y s\xE1t \u0111i\u1EC3m b\u1EAFn, l\xEAn cao l\xE0 che m\u1EA5t h\u01B0\u1EDBng n\xE0y."],3:[""," T\xF2a v\u0103n ph\xF2ng \u0111ang x\xE2y s\xE1t \u0111i\u1EC3m b\u1EAFn, l\xEAn cao l\xE0 che m\u1EB7t \u0111\xF4ng b\u1EAFc."]},op=i=>i[6]&&ap[i[6]][0]||ay[i[1]],eu=(i,t,e)=>{let n=Wr(i,t),s=n&&typeof n[3]!="string"&&n[3].find(r=>r[0].includes(e));return s?s[1]:99},lp=(i,t)=>Xr.map((e,n)=>[n,Math.max(...t.map(s=>eu(i,s,n)))]).sort((e,n)=>e[1]-n[1]).find(e=>e[1]<99),uy=i=>{let t=i.vl.map(e=>e[0]).filter(e=>!np.includes(e));return Xr.map((e,n)=>{let s=t.filter(r=>eu(i,r,n)<99);return{i:n,L:s,n:Math.max(0,...s.map(r=>eu(i,r,n)))}}).sort((e,n)=>n.L.length-e.L.length||e.n-n.n)[0]},cp=i=>!yt.view||(yt.vc.length?yt.vc.every(t=>Wr(i,t)):i.vr===2),fy=["lk","sh","bt"],hp=i=>{let t=Js(i);return t&&i.th&&yt.type==="a"?fy.some(e=>i.p[e]&&tu(i.p[e])):t?tu(t):yt.lo==null&&yt.hi==null&&(!i.th||yt.type==="a")},up=i=>hp(i)&&cp(i),dy=i=>i.l.filter(([t,e])=>(yt.type==="a"||String(e)===yt.type)&&ep(t)).length,hc=i=>kn(i,i%1?1:0),Hr=i=>i?i[1]==="k"?(i[3]===i[4]?"":hc(i[3])+"\u2013")+hc(i[4])+" t\u1EF7":(i[1]==="o"?"":"\u2248")+kn(i[0])+" t\u1EF7":"ch\u01B0a c\xF3 gi\xE1",fp=i=>{let t=n=>hc(Math.min(...n.map(s=>s[3])))+"\u2013"+hc(Math.max(...n.map(s=>s[4]))),e=[i.p.lk,i.p.bt].filter(Boolean);return[e.length&&[i.nh||"Nh\xE0 \u1EDF",t(e)],i.p.sh&&["Shop",t([i.p.sh])]].filter(Boolean)},tp=i=>yt.type!=="a"&&!i.p[yt.type]&&["lk","sh","bt"].includes(yt.type)!==!!i.th||!!i.th&&yt.type!=="a"&&!i.p[yt.type]&&!!i.p.a,uc=i=>i.th&&yt.type==="a"&&i.p.a?fp(i).map(t=>t.join(" ")).join(" \xB7 ")+" t\u1EF7":Hr(Js(i));function nu(){let i=yt.lo,t=yt.hi,e=n=>kn(n,n%1?1:0);return i==null&&t==null?"":i==null?`d\u01B0\u1EDBi ${e(t)} t\u1EF7`:t==null?`t\u1EEB ${e(i)} t\u1EF7`:`${e(i)}\u2013${e(t)} t\u1EF7`}function py(){let i=he("#amdlg");he("#amx").onclick=()=>i.close(),i.addEventListener("click",s=>{s.target===i&&i.close()}),i.addEventListener("click",s=>{performance.now()-pp<450&&(s.stopPropagation(),s.preventDefault())},!0),he("#amprev").onclick=()=>Gr(kr-1),he("#amnext").onclick=()=>Gr(kr+1),he("#amsee").onclick=()=>{i.close(),he("#stage").scrollIntoView({block:"center",behavior:ii?"auto":"smooth"}),yt.amk=kr,Ue.mode("am"),Ue.see(kr)},Vr("[data-type]").forEach(s=>s.onclick=()=>{yt.type=s.dataset.type,ns()}),Vr("[data-r]").forEach(s=>s.onclick=()=>{let r=s.getAttribute("aria-pressed")==="true",[a,l]=s.dataset.r.split("-");yt.lo=r||!a?null:+a,yt.hi=r||!l?null:+l,he("#lo").value=yt.lo??"",he("#hi").value=yt.hi??"",ns()});let t=s=>{let r=parseFloat(String(s).replace(",","."));return r>0?r:null},e=()=>{yt.lo=t(he("#lo").value),yt.hi=t(he("#hi").value),yt.lo!=null&&yt.hi!=null&&yt.lo>yt.hi&&([yt.lo,yt.hi]=[yt.hi,yt.lo]),ns()},n;["lo","hi"].forEach(s=>he("#"+s).oninput=()=>{clearTimeout(n),n=setTimeout(e,350)}),he("#fview").onchange=s=>{yt.view=s.target.checked,yt.vc=[],ns()},he("#vcs").innerHTML=Be.vc.map(([s,r,a])=>`<button type="button" class="fc" data-vc="${s}">${ze(a||r)} <small></small></button>`).join(""),Vr("[data-vc]").forEach(s=>s.onclick=()=>{let r=s.dataset.vc;yt.vc=yt.vc.includes(r)?yt.vc.filter(a=>a!==r):[...yt.vc,r],ns()}),he("#reset").onclick=()=>{yt.type="a",yt.lo=yt.hi=yt.dusk=null,yt.view=!1,yt.vc=[],he("#lo").value=he("#hi").value="",he("#fview").checked=!1,ns(),Ue&&Ue.home()},document.addEventListener("click",s=>{let r=s.target.closest("[data-am]");if(r){Gr(+r.dataset.am);return}let a=s.target.closest("[data-toa]");if(a){he("#amdlg").open&&he("#amdlg").close(),s.preventDefault(),Za(a.dataset.toa,!0),a.closest(".belowmap")&&he("#ban-do").scrollIntoView({behavior:ii?"auto":"smooth"});return}let l=s.target.closest("[data-goc]");if(l&&Ue){Ue.view(l.dataset.goc);let u=he("#stage").getBoundingClientRect();(u.top<0||u.bottom>innerHeight)&&he("#stage").scrollIntoView({block:"center",behavior:ii?"auto":"smooth"});return}let o=s.target.closest("[data-canh]");if(o&&Ue){o.dataset.tu!==yt.sel&&Za(o.dataset.tu,!1),Ue.canh(o.dataset.tu,o.dataset.canh);let u=he("#stage").getBoundingClientRect();(u.top<0||u.bottom>innerHeight)&&he("#stage").scrollIntoView({block:"center",behavior:ii?"auto":"smooth"});return}let h=s.target.closest("[data-loc]");if(h){yt.view=!0,yt.vc=[h.dataset.loc],he("#fview").checked=!0,yt.sel&&(yt.sel=null),ns(),Ue&&Ue.home(),he("#ban-do").scrollIntoView({behavior:ii?"auto":"smooth"});return}let c=s.target.closest("[data-settype]");if(c){yt.type=c.dataset.settype,ns();return}let g=s.target.closest("[data-xe]");if(g){Gr(+g.dataset.xe);return}let d=s.target.closest("[data-ask]");if(d){let u=document.querySelector('[name="ghi-chu"]');u&&(u.value="Quan t\xE2m "+(Be.by[d.dataset.ask].th?"":"t\xF2a ")+Be.by[d.dataset.ask].n+(nu()?", t\u1EA7m ti\u1EC1n "+nu():"")+(yt.type!=="a"?", "+zr[yt.type]:""))}s.target.closest("#pclose")&&(yt.sel=null,ru(),Ue&&Ue.sync(),matchMedia("(max-width: 1000px)").matches&&he("#stage").scrollIntoView({block:"center",behavior:ii?"auto":"smooth"}))}),he("#mini").onclick=()=>he("#panel").scrollIntoView({behavior:ii?"auto":"smooth",block:"start"})}function ns(){Vr("[data-type]").forEach(l=>l.setAttribute("aria-pressed",l.dataset.type===yt.type)),Vr("[data-r]").forEach(l=>{let[o,h]=l.dataset.r.split("-");l.setAttribute("aria-pressed",(o?+o:null)===yt.lo&&(h?+h:null)===yt.hi)});let i=l=>{let o=Js(l);return o?o[1]==="k"?o[3]:o[0]:99},t=l=>Math.min(...yt.vc.map(o=>Wr(l,o)[1]))+(yt.vc.length>1&&lp(l,yt.vc)?9:0),e=Be.t.filter(up).sort((l,o)=>(yt.vc.length?t(o)-t(l):0)||i(l)-i(o));he("#fvc").hidden=!yt.view,yt.view&&Vr("[data-vc]").forEach(l=>{let o=l.dataset.vc,h=yt.vc.includes(o),c=h?yt.vc:[...yt.vc,o],g=Be.t.filter(d=>hp(d)&&c.every(u=>Wr(d,u))).length;l.setAttribute("aria-pressed",h),l.disabled=!g&&!h,l.lastElementChild.textContent=g});let n=zn(),s=nu();n&&(yt.nk||yt.am)&&Ue&&Ue.mode("apt");let r=Be.t.filter(l=>l.p[yt.type]||yt.type==="a");he("#count").innerHTML=n?`<b>${be.khu2?Qd(e):e.length+"/"+Be.t.length+" t\xF2a"}</b> ph\xF9 h\u1EE3p: ${[s&&be.gia+" "+zr[yt.type]+" "+s,yt.vc.length?"nh\xECn ra "+fc(yt.vc.map(iu)):yt.view&&"c\xF3 m\u1EB7t nh\xECn g\u1EA7n ho\u1EB7c nh\xECn r\xF5 c\u1EA3nh \u0111\u1EB9p"].filter(Boolean).join(", ")}${yt.view&&!yt.vc.length?". Ch\u1ECDn c\u1EA3nh \u1EDF tr\xEAn \u0111\u1EC3 l\u1ECDc k\u1EF9 h\u01A1n, t\xEDnh c\u1EA3 n\u01A1i nh\xECn xa.":""}`:`<b>${Qd(be.khu2?r:Be.t)}</b>, \u0111ang xem ${be.gia} ${zr[yt.type]}`;let a="";if(s&&e.length<8){let l=ry.filter(o=>o!==yt.type).map(o=>[o,Be.t.filter(h=>h.p[o]&&tu(h.p[o])&&cp(h)).length]).filter(o=>o[1]);l.length?a=(e.length?"Mu\u1ED1n th\xEAm l\u1EF1a ch\u1ECDn? ":`Kh\xF4ng ${be.dv} n\xE0o c\xF3 ${be.gia} ${zr[yt.type]} ${s}. `)+`V\u1EDBi t\u1EA7m n\xE0y, th\u1EED xem: ${l.map(([o,h])=>`<button type="button" class="lk" data-settype="${o}">${zr[o]} (${h} ${be.dv})</button>`).join(" ")}`:e.length||(a="Ch\u01B0a c\xF3 t\xF2a n\xE0o kh\u1EDBp. Anh/Ch\u1ECB n\u1EDBi kho\u1EA3ng gi\xE1 ho\u1EB7c b\u1ECF l\u1ECDc h\u01B0\u1EDBng nh\xECn.")}he("#hint").innerHTML=a,he("#hint").hidden=!a,he("#list").innerHTML=n?e.map(l=>{let o=Js(l),h=s?dy(l):0;return`<li><button type="button" data-toa="${l.k}"><b>${ze(l.n)}</b><span class="lp">${uc(l)}</span><small>${ze(Be.z[l.z].e||Be.z[l.z].n)}${s?` \xB7 ${l.l.length?h+" tin rao trong t\u1EA7m":o&&o[1]==="k"?"kho\u1EA3ng tham kh\u1EA3o":"ch\u01B0a c\xF3 tin ri\xEAng"}`:""}</small>${yt.view?`<small class="lv">${ze(my(l))}</small>`:""}</button></li>`}).join(""):"",he("#listbox h2").textContent=`${be.khu2?"N\u01A1i":"T\xF2a"} ph\xF9 h\u1EE3p, ${yt.vc.length?"nh\xECn g\u1EA7n x\u1EBFp tr\u01B0\u1EDBc":"gi\xE1 t\u1EEB th\u1EA5p \u0111\u1EBFn cao"}`,he("#listbox").hidden=!n||!e.length,ru(),Ue&&Ue.sync()}function my(i){if(yt.vc.length>1){let e=lp(i,yt.vc);return e?`M\u1EB7t ${Xr[e[0]]} th\u1EA5y c\u1EA3 ${yt.vc.length} c\u1EA3nh, ${su(e[1])}`:i.th?"M\u1ED7i c\u1EA3nh \u1EDF m\u1ED9t d\xE3y kh\xE1c nhau":"M\u1ED7i c\u1EA3nh \u1EDF m\u1ED9t m\u1EB7t kh\xE1c nhau c\u1EE7a t\xF2a"}let t=yt.vc.length&&Wr(i,yt.vc[0]);return t?ip((t[1]?op(t)+", ":"")+rp(t)):"Th\u1EA5y "+fc(i.vl.filter(e=>e[1]>1&&!np.includes(e[0])).map(e=>iu(e[0])))}function Za(i,t){yt.sel=i,ru(),Ue&&(Ue.sync(),t&&Ue.fly(i))}function ru(){let i=he("#panel"),t=Be.by[yt.sel],e=he("#mini");if(e.hidden=!t,i.parentNode.classList.toggle("co-toa",!!t),!t){i.innerHTML=he("#ptpl").innerHTML;return}let n=Be.z[t.z],s=Js(t);e.innerHTML=`<b>${ze(t.n)}</b> ${uc(t).split(" \xB7 ").map(v=>`<i>${v}</i>`).join(" \xB7 ")} <span>Xem \u01B0u, nh\u01B0\u1EE3c \u0111i\u1EC3m \u2193</span>`;let r=be.chung(n),a=(v,m)=>{let p=t.p[v];return p?p[1]==="k"?`<tr${v===yt.type?' class="on"':""}><th>${m}</th><td><b>${Hr(p)}</b></td><td><small>${ze(p[5]||"kho\u1EA3ng tham kh\u1EA3o")}</small></td></tr>`:`<tr${v===yt.type?' class="on"':""}><th>${m}</th><td><b>${Hr(p)}</b></td><td>${kn(p[3])===kn(p[4])?kn(p[3]):kn(p[3])+"\u2013"+kn(p[4])} t\u1EF7<small>${p[1]==="o"?p[2]+" tin c\u1EE7a t\xF2a":p[2]+" tin "+r}</small></td></tr>`:`<tr><th>${m}</th><td colspan="2">Ch\u01B0a c\xF3 d\u1EEF li\u1EC7u</td></tr>`},l=(v,m)=>{let p=t.p[v];return p?`<tr${v===yt.type?' class="on"':""}><th>${m}</th><td colspan="2"><b>${Hr(p)}</b><small>${ze(p[5]||"")}</small></td></tr>`:""},o=v=>"<ul>"+v.map(m=>`<li>${ze(m)}</li>`).join("")+"</ul>",h=v=>Math.max(1,Math.round(v*75/1e3/20*60)),c=Object.entries(t.w).sort((v,m)=>v[1]-m[1]).map(([v,m])=>`<li><span>${v}</span><b>${m<=15?`${m} ph\xFAt \u0111i b\u1ED9`:`${h(m)} ph\xFAt \u0111i xe`}</b></li>`).join(""),g=t.th?null:uy(t),d=g&&g.L.length>1?`M\u1EB7t ${Xr[g.i]}, ${su(g.n)}, th\u1EA5y c\xF9ng l\xFAc ${ze(fc(g.L.map(iu)))}.`:"",u=t.p.a&&t.p.a[1]==="o",_=Be.am.map((v,m)=>[m,v.xe&&!v.cho?dp(t,v):1e9]).sort((v,m)=>v[1]-m[1])[0];i.innerHTML=`<div class="ph1"><div><p class="eyebrow">${ze(n.e||n.n)}</p><h2>${ze(t.n)}</h2></div><button type="button" id="pclose" aria-label="\u0110\xF3ng">\xD7</button></div>
  <p class="pmeta">${t.mo?ze(t.mo):`${t.f} t\u1EA7ng${t.u?` \xB7 ${t.u.toLocaleString("vi-VN")} c\u0103n`:""}`} \xB7 ${ze(n.h)}</p>
  ${t.ap?`<p class="warn">${ze(typeof t.ap=="string"?t.ap:"V\u1ECB tr\xED t\xF2a n\xE0y tr\xEAn b\u1EA3n \u0111\u1ED3 l\xE0 g\u1EA7n \u0111\xFAng: t\xE0i li\u1EC7u em c\xF3 ch\u1EC9 r\xF5 l\xF4 \u0111\u1EA5t, ch\u01B0a r\xF5 t\xF2a n\xE0o \u0111\u1EE9ng tr\u01B0\u1EDBc, t\xF2a n\xE0o \u0111\u1EE9ng sau.")}</p>`:""}
  ${t.th?`<table class="ptab ptk"><caption>Kho\u1EA3ng ${be.gia}</caption><tbody>${be.HANGTT.map(v=>l(...v)).join("")}</tbody></table>`:`<table class="ptab"><caption>${t.p.a&&t.p.a[1]==="k"?"M\u1EE9c gi\xE1 d\u1EF1 ki\u1EBFn":"Gi\xE1 rao trung b\xECnh"}</caption><tbody>${be.HANG.map(v=>a(...v)).join("")}</tbody></table>`}
  ${n.gia?`<p class="warn">${ze(n.gia)}</p>`:u||t.th?"":t.p.a?`<p class="warn">D\u1EA5u \u2248: t\xF2a n\xE0y qu\xE1 \xEDt tin rao n\xEAn d\xF9ng s\u1ED1 c\u1EE7a ${r}.</p>`:'<p class="warn">Ch\u1EE7 \u0111\u1EA7u t\u01B0 ch\u01B0a c\xF4ng b\u1ED1 t\xEAn t\xF2a n\xE0y n\xEAn em ch\u01B0a g\u1EAFn gi\xE1.</p>'}
  <h3>${t.th?"V\u1ECB tr\xED":"H\u01B0\u1EDBng nh\xECn"} ${t.vr===2?'<span class="tag2">H\u01B0\u1EDBng \u0111\u1EB9p</span>':""}</h3><p>${ze(t.v)}${t.th?"":` <small>${t.vs==="r"?"Theo ghi ch\xFA trong tin rao.":"Suy t\u1EEB v\u1ECB tr\xED tr\xEAn b\u1EA3n \u0111\u1ED3, ch\u01B0a ki\u1EC3m t\u1EA1i c\u0103n."}</small>`}</p>
  ${t.vl.length?`<h3>C\u1EA3nh nh\xECn th\u1EA5y${t.th?"":", theo m\u1EB7t v\xE0 t\u1EA7ng"}</h3>${d?`<p class="nc">${d}</p>`:""}<ul class="vls">${t.vl.map((v,m)=>`<li><b>${ze($a(v[0])[1])}</b>${v[1]?` <span class="muc m${v[1]}">${op(v)}</span>`:""}<span class="vx">${ze(ip(rp(v)))}.${v[6]?ap[v[6]][1]:""}${cc(v[0])&&t.vl.slice(0,m).some(p=>cc(p[0]))?"":cy[v[0]]||""}${v[4]?` <button type="button" class="lk" data-canh="${v[0]}" data-tu="${t.k}" aria-label="Xem th\u1EED t\u1EEB ban c\xF4ng: ${ze($a(v[0])[1])}">Xem th\u1EED</button>`:""}</span></li>`).join("")}</ul><p class="tiny">Em t\xEDnh t\u1EEB v\u1ECB tr\xED v\xE0 chi\u1EC1u cao nh\xE0 tr\xEAn b\u1EA3n \u0111\u1ED3, c\xF3 th\u1EC3 l\u1EC7ch v\xE0i t\u1EA7ng. C\xE2y l\u1EDBn ho\u1EB7c nh\xE0 x\xE2y sau c\xF3 th\u1EC3 che b\u1EDBt, n\xEAn l\xEAn \u0111\xFAng c\u0103n \u0111\u1EC3 xem.</p>`:""}
  <h3>V\xEC sao c\xF3 gi\xE1 n\xE0y</h3><p>${ze(n.why)}</p>
  <div class="pc"><div class="pro"><h3>\u01AFu \u0111i\u1EC3m</h3>${o(n.pro)}</div><div class="con"><h3>Nh\u01B0\u1EE3c \u0111i\u1EC3m</h3>${o(n.con)}</div></div>
  <h3>Ch\u1ED7 \u0111\u1EC3 \xF4 t\xF4</h3><p class="oto">${n.xe?ze(n.xe):`${n.ham?`<b>${n.ham} t\u1EA7ng h\u1EA7m.</b>`:"<b>Em ch\u01B0a c\xF3 t\xE0i li\u1EC7u ghi s\u1ED1 t\u1EA7ng h\u1EA7m.</b>"} Nh\xE0 \u0111\u1EC3 xe nhi\u1EC1u t\u1EA7ng g\u1EA7n nh\u1EA5t: <button type="button" class="lk" data-xe="${_[0]}">${ze(Be.am[_[0]].n)}</button>, kho\u1EA3ng ${_[1]} ph\xFAt \u0111i b\u1ED9. ${n.ham===1?"Nh\xE0 c\xF3 \xF4 t\xF4 n\xEAn h\u1ECFi ban qu\u1EA3n l\xFD c\xF2n su\u1EA5t g\u1EEDi th\xE1ng kh\xF4ng, r\u1ED3i m\u1EDBi \u0111\u1EB7t c\u1ECDc.":"Su\u1EA5t g\u1EEDi th\xE1ng v\xE0 m\u1EE9c ph\xED c\u1EA7n h\u1ECFi ban qu\u1EA3n l\xFD t\u1EA1i th\u1EDDi \u0111i\u1EC3m mua."}${n.xeq?" "+ze(n.xeq):""}`}</p>
  <h3>C\u01B0 d\xE2n \u0111\u01B0\u1EE3c d\xF9ng</h3>${o(n.am)}
  <h3>\u0110i l\u1EA1i trong khu</h3><ul class="walk">${c}</ul><p class="tiny">\u01AF\u1EDBc t\xEDnh t\u1EEB b\u1EA3n \u0111\u1ED3: \u0111i b\u1ED9 4,5 km/gi\u1EDD, xe 20 km/gi\u1EDD, ch\u01B0a t\xEDnh th\u1EDDi gian ch\u1EDD thang m\xE1y v\xE0 g\u1EEDi xe.</p>
  <div class="pcta"><a class="btn btn-primary" href="#lien-he" data-ask="${t.k}">H\u1ECFi c\u0103n ${t.th?"":"t\xF2a "}${ze(t.n)}</a>${n.u?`<a class="btn btn-ghost" href="${n.u}">Trang ${ze(n.n)}</a>`:""}</div>`,i.scrollTop=0}var dp=(i,t)=>Math.max(1,Math.round(Math.hypot(i.c[0]-t.x,i.c[1]-t.y)*2.95*1.35/75)),gy=i=>Be.t.map(t=>[t,dp(t,i)]).sort((t,e)=>t[1]-e[1]).slice(0,4),kr=0,pp=-999,mp=".webp?v=2";function Gr(i){kr=(i+Be.am.length)%Be.am.length;let t=Be.am[kr],e=he("#amdlg");he("#amimg").src=`ti/${t.k}${mp}`,he("#amimg").alt=t.n,he("#amname").textContent=t.n,he("#amkind").textContent={c:"\u1EA2nh ch\u1EE5p",p:"\u1EA2nh ph\u1ED1i c\u1EA3nh",m:"\u1EA2nh minh h\u1ECDa",b:"H\xECnh d\u1EF1ng tr\xEAn b\u1EA3n \u0111\u1ED3 n\xE0y"}[t.l]+(t.ng?" \xB7 "+t.ng:""),he("#amtext").textContent=t.d,he("#amnear").innerHTML=gy(t).map(([n,s])=>`<button type="button" class="fc" data-toa="${n.k}">${ze(n.s||n.n)} <small>${s} ph\xFAt</small></button>`).join(""),he("#amsee").hidden=!Ue,e.open||e.showModal(),e.scrollTop=0}async function _y(){let i=he("#stage"),t=he("#gl"),e=he("#labels"),n=he("#lines"),s=i.clientWidth<700||matchMedia("(pointer: coarse)").matches,r=new Ql({canvas:t,antialias:!0,powerPreference:"high-performance"}),a=Math.min(devicePixelRatio||1,s?1.75:2);r.setPixelRatio(a),r.toneMapping=La,r.toneMappingExposure=1.06,r.shadowMap.enabled=!0,r.shadowMap.type=Us,r.shadowMap.autoUpdate=!1,r.shadowMap.needsUpdate=!0;let l=new hs,o=new An(34,1,6,9500);l.fog=new la(14674150,1100,4700);let h=new Aa(13624309,9212528,1),c=new Ia(16770751,3.6);c.position.set(-560,470,330),c.castShadow=!0;{let L=c.shadow.camera;[L.right,L.top]=be.bong,L.left=-L.right,L.bottom=-L.top,L.near=50,L.far=1700,c.shadow.mapSize.setScalar(s?2048:4096),c.shadow.bias=-6e-4,c.shadow.normalBias=.9}l.add(h,c);let g=(L,nt,pt=0)=>new j(L-Ke,pt,nt-je);await te();let d=await jd(l,r,Be,s),u={},_=[],v=[],m={},p=Jd(),y=new Jn(1,1).rotateX(-Math.PI/2),M=new nn,S=new Sn({color:14042437,side:2,transparent:!0,opacity:.9});for(let L of Be.t){(!m[L.z]||L.th||Re())&&await te();let nt=m[L.z]||(m[L.z]=L.th?be.matnha(L,s):await jh($s[L.z],L.z==="lop",s)),[pt,Ft,kt,de,Fe,w]=L.th?await be.khoinha(L,Be,s):Kd(L),G=yn(s,{map:nt.map,roughnessMap:nt.rough,roughness:1,metalness:.05,vertexColors:!0,emissive:16777215,emissiveMap:nt.dim,emissiveIntensity:0}),ut=yn(s,{vertexColors:!0,roughness:.85,emissive:16755002,emissiveIntensity:0});[[pt,G],[Ft,ut]].forEach(([it,xt])=>{let At=new ye(it,xt);At.castShadow=At.receiveShadow=!0,At.userData.k=L.k,l.add(At),L.th||(_.push(At),v.push(At))});let ot=null;if(L.th){let it=new ye(Fe,S);it.visible=!1,it.userData.k=L.k,l.add(it),_.push(it),ot=new ye(w,S),ot.visible=!1,l.add(ot)}let ct=yn(s,{color:$s[L.z][3],vertexColors:!0,roughness:.8,emissive:16755002,emissiveIntensity:0});if(!s&&!L.th){let it=new _n(p,ct,de.length/6);for(let xt=0;xt<de.length;xt+=6)M.position.set(de[xt],de[xt+1],de[xt+2]),M.rotation.y=-de[xt+3]+(de[xt+4]<0?Math.PI:0),M.scale.set(de[xt+5],es,.95),M.updateMatrix(),it.setMatrixAt(xt/6,M.matrix);it.receiveShadow=!0,l.add(it),v.push(it)}let Gt=new ye(y,new Sn({map:d.halo,transparent:!0,opacity:0,depthWrite:!1,blending:ci,fog:!1}));Gt.position.set(L.c[0]-Ke,.9,L.c[1]-je),Gt.scale.set(78,1,78),Gt.renderOrder=5,Gt.visible=!1,l.add(Gt);let $t=document.createElement("button");$t.type="button",$t.className="gtag",$t.tabIndex=-1,$t.dataset.toa=L.k,e.appendChild($t),u[L.k]={t:L,m:G,top:ut,bm:ct,bc:new fe($s[L.z][3]),halo:Gt,fx:nt,e:$t,vien:ot,a:g(L.c[0],L.c[1],kt+7),hy:kt,cur:0,dim:0,w:0}}await te();let E=new ye(new Sa(24,28,48),S);E.rotation.x=-Math.PI/2,E.visible=!1,l.add(E);let b=!1,f=be.marks(jn).map(([L,nt,pt,Ft=3,kt=0])=>{let de=document.createElement("span");return de.className="mk",de.textContent=L,e.appendChild(de),{e:de,n:L,k:kt,a:g(nt,pt,Ft)}}),x={e:document.createElement("span"),n:"",k:3,a:new j};x.e.className="mk mkc",e.appendChild(x.e),f.push(x);let C=he("#cap"),R=null,k=null,H=(()=>{let L=[],nt=[],pt=new fe,Ft=52;[[-27,27,4,16761946],[-10,39,-6,16738908],[8,30,6,7326719],[25,37,-3,16770976],[0,21,9,13208575]].forEach(([Fe,w,G,ut],ot)=>{let ct=9+ot%3*2.4;for(let Gt=0;Gt<Ft;Gt++){let $t=1-2*(Gt+.5)/Ft,it=Gt*2.39996,xt=Math.sqrt(1-$t*$t);for(let At=3;At<10;At++){let Yt=At/9;L.push(Fe+Math.cos(it)*xt*ct*Yt,w+$t*ct*Yt-Yt*Yt*2,G+Math.sin(it)*xt*ct*Yt),pt.set(ut).multiplyScalar(.2+Yt*.8),nt.push(pt.r,pt.g,pt.b)}}});let kt=new Je;kt.setAttribute("position",new Ae(L,3)),kt.setAttribute("color",new Ae(nt,3));let de=new Wi(kt,new Ei({size:2.1,map:d.halo,vertexColors:!0,transparent:!0,depthWrite:!1,blending:ci,fog:!1}));return de.visible=!1,de.frustumCulled=!1,de.renderOrder=6,l.add(de),de})();await te();let P=Be.am.map((L,nt)=>{let pt=document.createElement("button");return pt.type="button",pt.className="am",pt.tabIndex=-1,pt.innerHTML=`<img src="ti/${L.k}-nho${mp}" width="228" height="152" alt="" decoding="async"><span>${ze(L.n)}</span>`,pt.onclick=()=>Gr(nt),e.appendChild(pt),{e:pt,q:L,a:g(L.x,L.y,L.h)}}),X=Be.env.nk.filter(L=>L[6]).map(L=>{let nt=document.createElement("span");return nt.className="nk nk-"+({ten:"s",bad:"s",bas:"s",foot:"s",gym:"s",pool:"w",poolr:"w",pond:"w",splash:"w",jap:"g",yoga:"g",play:"k",gard:"g",lawn:"g",gazebo:"g",petal:"g",bbq:"k"}[L[0]]||"p"),nt.textContent=L[6],e.appendChild(nt),{e:nt,z:be.nkz[L[7]]||L[7],a:g(L[1],L[2],{light:13,clock:15,eiffel:13}[L[0]]||3.5)}}),$=Be.am.map((L,nt)=>({q:L,i:nt})).filter(L=>L.q.xe).map(({q:L,i:nt})=>{let pt=document.createElement("button");return pt.type="button",pt.className=L.cho?"xe cho":"xe",pt.tabIndex=-1,pt.innerHTML=`<b>P</b><span>${ze(L.n)}</span>`,pt.setAttribute("aria-label",L.n),pt.title=L.n,pt.onclick=()=>Gr(nt),e.appendChild(pt),{e:pt,q:L,a:g(L.x,L.y,L.h)}});await te();let U=new ic(o,t);t.style.touchAction="pan-y";let O=0;t.addEventListener("touchend",()=>{O=0}),t.addEventListener("touchmove",L=>{if(L.touches.length<2||(L.cancelable&&L.preventDefault(),!R))return;let[nt,pt]=L.touches,Ft=Math.hypot(nt.clientX-pt.clientX,nt.clientY-pt.clientY);O&&Nt(O/Ft),O=Ft},{passive:!1}),t.addEventListener("pointercancel",()=>{Ut=null,U.enableDamping=!1,U.update(),U.enableDamping=!ii}),U.enableDamping=!ii,U.dampingFactor=s?.09:.12;let q=U.rotateSpeed=s?.75:1;U.maxPolarAngle=1.5,U.minPolarAngle=.12,U.minDistance=130,U.maxDistance=1900,U.enableZoom=!0,U.zoomSpeed=.9;let B=!1;t.addEventListener("pointerdown",()=>{B=!0}),i.addEventListener("pointerleave",L=>{L.pointerType==="mouse"&&(B=!1)}),t.addEventListener("wheel",L=>{let nt=B||L.ctrlKey;R&&nt&&(L.preventDefault(),Nt(L.deltaY>0?1.07:.93)),(R||!nt)&&L.stopImmediatePropagation()},{capture:!0,passive:!1});let V=0,K=0,Q=0,bt=0,J=!0,ht=0,lt=null,Z=0,tt=()=>{let[L,nt,pt]=be.nha(K<700,K/Q),Ft=g(...nt);return[Ft.clone().add(new j(...pt).multiplyScalar(L)),Ft]},gt=[130,1.5],wt=L=>{[U.minDistance,U.maxPolarAngle]=L},W=L=>{L!==o.fov&&(o.fov=L,o.updateProjectionMatrix())},D=[0,0],Y=-1,st=()=>{U.rotateSpeed=-o.fov/250},Nt=L=>{W(Math.max(16,Math.min(72,o.fov*L))),st(),J=!0},Ot=L=>{o.near=L,o.updateProjectionMatrix()},Wt=()=>{let L=U.target.clone().sub(o.position).setLength(.1);U.target.copy(o.position).add(L),U.minDistance=.09,U.maxDistance=.11,U.minPolarAngle=.5,U.maxPolarAngle=2.1,[U.minAzimuthAngle,U.maxAzimuthAngle]=D,U.enablePan=!1,st(),Ot(1.5),J=!0},oe=()=>{if(U.maxDistance>1)return;let L=U.target.clone().sub(o.position).setLength(150);U.target.copy(o.position).add(L),U.maxDistance=1900,U.minPolarAngle=.12,U.minAzimuthAngle=-1/0,U.maxAzimuthAngle=1/0,U.enablePan=!0,U.rotateSpeed=q,Ot(6)},Me=()=>{let L=U.target.clone().sub(o.position).normalize(),[nt,pt]=D,Ft=(nt+pt)/2,kt=Math.atan2(-L.x,-L.z)-Ft,de=Ft+Math.atan2(Math.sin(kt),Math.cos(kt)),Fe=Math.hypot(L.x,L.z);(de+Y*.2<nt||de+Y*.2>pt)&&(Y=-Y);let w=Math.max(nt,Math.min(pt,de+Y*Math.PI/4));_e(o.position.clone(),o.position.clone().add(new j(-Math.sin(w)*Fe,L.y,-Math.cos(w)*Fe).multiplyScalar(150)),o.fov,Se)},Se=[20,2.1],_e=(L,nt,pt=34,Ft)=>{if(oe(),Ft||(R=null),Ft=Ft||gt,ii){wt(Ft),W(pt),o.position.copy(L),U.target.copy(nt),U.update(),Ft===Se&&Wt(),J=!0;return}Ft[0]<U.minDistance&&wt(Ft),lt={t0:performance.now(),a:o.position.clone(),b:L,c:U.target.clone(),d:nt,f:[o.fov,pt],l:Ft},J=!0},Rt=()=>{let L=i.getBoundingClientRect();if(!L.width)return;let nt=!K;K=L.width,Q=L.height;let pt=innerWidth>1e3&&he(".qc-dock")?.getBoundingClientRect();if(bt=pt&&pt.width?Math.max(0,L.right-pt.left+8):0,r.setSize(K,Q,!1),o.aspect=K/Q,o.updateProjectionMatrix(),nt){let[Ft,kt]=tt();o.position.copy(Ft),U.target.copy(kt),U.update()}J=!0};new ResizeObserver(Rt).observe(i),Rt(),U.addEventListener("change",()=>{J=!0;let L=U.target,[nt,pt]=be.gh;L.x=Math.max(-nt,Math.min(nt,L.x)),L.z=Math.max(-pt,Math.min(pt,L.z))}),U.addEventListener("start",()=>{if(R){lt&&(o.position.copy(lt.b),U.target.copy(lt.d),W(lt.f[1]),lt=null,Wt());return}lt=null,z=!1}),U.addEventListener("end",()=>{let L=Pt[Xt];L&&(Math.hypot(U.target.x-L.a.x,U.target.z-L.a.z)>L.r*1.7+20||o.position.distanceTo(U.target)>760)&&(Xt=null,J=!0)}),s&&e.classList.add("touch");let zt=L=>{if(!s)return null;let nt=t.getBoundingClientRect(),pt=L.clientX-nt.left,Ft=L.clientY-nt.top,kt=null;for(let de of me)if(de.e.onclick||de.e.dataset.toa){let Fe=de.x-5,w=de.y-5;if(pt>=Fe&&pt<=Fe+de.w+10&&Ft>=w&&Ft<=w+de.h+10){let G=Math.hypot(pt-de.x-de.w/2,Ft-de.y-de.h/2);(!kt||G<kt.d)&&(kt={e:de.e,d:G})}}return kt&&kt.e},F=new Rr,It=new Qt,Ut=null,Zt=L=>{let nt=t.getBoundingClientRect();It.set((L.clientX-nt.left)/nt.width*2-1,-(L.clientY-nt.top)/nt.height*2+1),F.setFromCamera(It,o);let pt=F.intersectObjects(_)[0];return pt&&pt.object.userData.k};t.addEventListener("pointerdown",L=>Ut=[L.clientX,L.clientY]),t.addEventListener("pointerup",L=>{if(Ut&&Math.hypot(L.clientX-Ut[0],L.clientY-Ut[1])<(s?10:6)){let nt=zt(L);if(nt){pp=performance.now(),nt.click(),Ut=null;return}let pt=Zt(L);pt&&Za(pt,!1)}Ut=null}),t.addEventListener("pointermove",L=>{L.pointerType==="mouse"&&!L.buttons&&(t.style.cursor=Zt(L)?"pointer":"grab")});let St=L=>{if(R){Nt(L);return}let nt=o.position.clone().sub(U.target).multiplyScalar(L),pt=nt.length();nt.setLength(Math.max(U.minDistance,Math.min(U.maxDistance,pt))),z=!1,_e(U.target.clone().add(nt),U.target.clone())};he("#zin").onclick=()=>St(.7),he("#zout").onclick=()=>St(1.4),he("#rot").onclick=()=>{if(R){lt||Me();return}let L=o.position.clone().sub(U.target).applyAxisAngle(new j(0,1,0),Math.PI/4);z=!1,_e(U.target.clone().add(L),U.target.clone())},he("#capx").onclick=()=>Ue.fly(k),he("#sun").onclick=()=>{let L=!Zs();vt=!1,yt.dusk=L===zn()?null:L,Ue&&Ue.sync()},he("#apt").onclick=()=>Ue.mode("apt"),he("#amb").onclick=()=>{yt.amk=null,Ue.mode("am")},he("#nkb").onclick=()=>Ue.mode("nk"),he("#home").onclick=()=>{Xt=null,z=!1,Ht();let[L,nt]=tt();_e(L,nt)},await te();let Tt=new fe(14411240),Bt=new fe(1780560),ee=new fe(16768948),I=new fe(10335487),T=new fe(14083829),et=new fe(7637172),Ct=new fe(16777215),_t=new fe(5988224),Et=new fe(16767428),Pt={};Object.values(u).forEach(L=>{(Pt[L.t.z]||(Pt[L.t.z]={z:L.t.z,L:[],a:new j})).L.push(L)}),Object.values(Pt).forEach(L=>{L.L.forEach(pt=>L.a.add(pt.a)),L.a.divideScalar(L.L.length),L.r=Math.max(26,...L.L.map(pt=>Math.hypot(pt.a.x-L.a.x,pt.a.z-L.a.z)+(pt.t.r||12))),L.hy=Math.max(...L.L.map(pt=>pt.hy)),L.a.y=L.hy+7;let nt=L.e=document.createElement("button");nt.type="button",nt.className="gz",nt.tabIndex=-1,e.appendChild(nt),nt.onclick=()=>{if(L.L[0].t.th&&!yt.nk){Xt=L.z,Za(L.L[0].t.k,!0);return}Xt=L.z;let pt=ft(yt.nk||yt.am?1.15:.8).setLength(yt.nk?Math.min(K<700?480:340,Math.max(150,L.r*(K<700?5.4:3.9))):K<700?600:500),Ft=L.a.clone();Ft.y=yt.nk?0:20,_e(Ft.clone().add(pt),Ft)}});let ft=L=>{let nt=o.position.clone().sub(U.target),pt=Math.hypot(nt.x,nt.z)||1;return nt.y=Math.max(nt.y,pt*L),nt},vt=!1,Ht=()=>{vt&&(vt=!1,yt.dusk=null,Ue.sync())},Xt=null,z=!1,Mt=(L,nt)=>L.flatMap(pt=>nt.map(Ft=>[Ft,pt])).sort((pt,Ft)=>Math.hypot(pt[0],pt[1]*1.2)-Math.hypot(Ft[0],Ft[1]*1.2)),Dt=[[0,6],[0,24],[0,42],[0,60]],qt=Mt([-26,-14,-5,4,14,24,34],[0,-14,14,-26,26,-38,38]),ne=Mt([6,28,50,72,94,116],[0,-40,40,-80,80]),Kt=[];for(let L of[6,24,42,60,80,105,130])for(let nt of[0,-35,35,-65,65,-95,95])Kt.push([nt,L]);for(let L of[-14,-36])for(let nt of[-60,60,-95,95])Kt.push([nt,L]);Kt.sort((L,nt)=>Math.hypot(L[0],L[1])-Math.hypot(nt[0],nt[1]));for(let L of[-140,140,-185,185])for(let nt of[0,30,60,-30])Kt.push([L,nt]);for(let L of[-16,-38,-60])for(let nt of[0,30,-30,55,-55,80,-80,110,-110])Kt.push([nt,L]);for(let L of[-90,-115,-140])for(let nt of[0,45,-45,90,-90])Kt.push([nt,L]);let me=[],Lt=(L,nt,pt,Ft,kt,de,Fe,w)=>{L.style.transform=`translate3d(${nt.toFixed(1)}px,${pt.toFixed(1)}px,0)`,me.push({e:L,x:nt,y:pt,a:Ft,dx:nt-kt,dy:pt-de,w:Fe,h:w})},pe=(L,nt)=>{L._v!==nt&&(L._v=nt,L.style.visibility=nt?"visible":"hidden")},le=new j;function re(){for(let L of me){le.copy(L.a).project(o),L.x=(le.x+1)/2*K+L.dx,L.y=(1-le.y)/2*Q+L.dy;let nt=le.z<1&&L.x>-L.w*.5&&L.x<K-L.w*.5&&L.y>(K<700?58:0)&&L.y<Q-8;pe(L.e,nt),nt&&(L.e.style.transform=`translate3d(${L.x.toFixed(1)}px,${L.y.toFixed(1)}px,0)`)}}let Ce=be.land,qe=he(".mctl").offsetWidth+22;function pn(){me.length=0;let L="",nt=new j,pt=[[0,0,K<=700?K:qe,62]],Ft=(it,xt,At,Yt)=>pt.some(ie=>it<ie[2]&&At>ie[0]&&xt<ie[3]&&Yt>ie[1])?!1:(pt.push([it,xt,At,Yt]),!0),kt=()=>{let it=K<700,xt=it?40:58,At=it?26:34,Yt=it?76:96,ie=it?23:27,Vt=yt.amk==null?P:[P[yt.amk],...P.filter((dt,rt)=>rt!==yt.amk)],A=[];for(let dt of Vt){if(dt.on=!1,!yt.am){pe(dt.e,!1);continue}nt.copy(dt.a).project(o);let rt=(nt.x+1)/2*K,Jt=(1-nt.y)/2*Q;if(nt.z>1||rt<14||rt>K-14||Jt<60||Jt>Q-6){pe(dt.e,!1);continue}A.push([dt,rt,Jt])}let N=(dt,rt,Jt,jt)=>{let ue=jt===1?Yt:jt===2?At:14,ce=jt===1?xt+7:jt===2?At+6:7,se=jt===1?ce+ie:jt===2?ce:14;return jt===1&&(rt<ue/2||rt>K-ue/2||Jt+ie>Q)||jt<3&&!Ce.includes(dt.q.k)&&A.some(([ge,De,Ee])=>ge!==dt&&De>rt-ue/2-6&&De<rt+ue/2+6&&Ee>Jt-ce-6&&Ee<Jt-ce+se+6)||!Ft(rt-ue/2-2,Jt-ce-2,rt+ue/2+2,Jt-ce+se+1)?!1:(dt.on=!0,dt.lv=jt,dt.e.dataset.lv=jt,Lt(dt.e,rt-ue/2,Jt-ce,dt.a,rt,Jt,ue,se),pe(dt.e,!0),!0)};A.filter(([dt,rt,Jt])=>!N(dt,rt,Jt,1)).filter(([dt,rt,Jt])=>!N(dt,rt,Jt,2)).forEach(([dt,rt,Jt])=>[[0,0],[18,0],[-18,0],[0,18],[0,-18],[30,14],[-30,14]].some(([jt,ue])=>N(dt,rt+jt,Jt+ue,3))||pe(dt.e,!1))},de=[];for(let it of $){if(z||yt.am){pe(it.e,!1);continue}it.ws||(it.ws=[0,1].map(Vt=>(it.e.classList.toggle("gon",!Vt),it.e.offsetWidth)),it.k=1),nt.copy(it.a).project(o);let xt=(nt.x+1)/2*K,At=(1-nt.y)/2*Q,Yt=it.ws[0]/2+1,ie=nt.z<1&&xt>Yt&&xt<K-Yt&&At>84&&At<Q+4?[4,16,30].find(Vt=>Ft(xt-Yt,At-Vt-22,xt+Yt,At-Vt)):0;ie?de.push([it,xt,At,ie,pt[pt.length-1]]):pe(it.e,!1)}let Fe=K>=700||o.position.distanceTo(U.target)<620;for(let[it,xt,At,Yt,ie]of de){let Vt=it.ws[1]/2+1,A=Fe&&xt>Vt&&xt<K-Vt&&!pt.some(N=>N!==ie&&xt-Vt<N[2]&&xt+Vt>N[0]&&At-Yt-22<N[3]&&At-Yt>N[1])?1:0;A&&(ie[0]=xt-Vt,ie[2]=xt+Vt),it.k!==A&&(it.k=A,it.e.classList.toggle("gon",!A)),Lt(it.e,xt-it.ws[A]/2,At-Yt-22,it.a,xt,At,it.ws[A],22),pe(it.e,!0)}yt.am&&kt();let w=o.position.distanceTo(U.target)>(K<700?760:660),G=Object.values(u).filter(it=>it.on).length,ut=Object.values(Pt);for(let it of ut)it.on=!1;let ot=()=>{if(w)for(let it of ut.filter(xt=>(!zn()||xt.n)&&!tp(xt.L[0].t)).map(xt=>(nt.copy(xt.a).project(o),xt.sy=-nt.y,xt)).sort((xt,At)=>xt.sy-At.sy)){nt.copy(it.a).project(o);let xt=(nt.x+1)/2*K,At=(1-nt.y)/2*Q;if(nt.z>1||xt<0||xt>K||At<0||At>Q)continue;let Yt=!1;for(let[ie,Vt]of Kt){if(K<700&&Math.abs(ie)>130)continue;let A=Math.max(it.w/2+3,Math.min(K-it.w/2-3-bt,xt+ie));if(At-Vt-it.h>1&&At-Vt<Q-4&&Ft(A-it.w/2-3,At-Vt-it.h-1,A+it.w/2+3,At-Vt+1)&&(Yt=!0,it.on=!0,Lt(it.e,A-it.w/2,At-Vt-it.h,it.a,xt,At,it.w,it.h),(Vt>0||Vt<=-90)&&(L+=`M${A.toFixed(1)} ${(Vt>0?At-Vt:At-Vt-it.h).toFixed(1)}L${xt.toFixed(1)} ${(At+6).toFixed(1)}`)),Yt)break}}},ct=()=>{let it=X.filter(At=>{let Yt=!Xt||At.z===Xt;return Yt||pe(At.e,!1),Yt}),xt=o.position.distanceTo(U.target);for(let At of it){let Yt=!1;if(yt.nk&&xt<(K<700?560:640)){let ie=At.w||(At.w=At.e.offsetWidth),Vt=19;nt.copy(At.a).project(o);let A=(nt.x+1)/2*K,N=(1-nt.y)/2*Q;if(nt.z<1&&A>ie/2&&A<K-ie/2&&N>60&&N<Q-4){for(let at of[4,16,28])if(Ft(A-ie/2-1,N-at-Vt,A+ie/2+1,N-at)){Yt=!0,Lt(At.e,A-ie/2,N-at-Vt,At.a,A,N,ie,Vt);break}}}pe(At.e,Yt)}},Gt=!0;K<700&&Gt&&ot(),yt.nk&&ct();let $t=Object.values(u).map(it=>(nt.copy(it.a).project(o),{o:it,x:(nt.x+1)/2*K,y:(1-nt.y)/2*Q,z:nt.z,pr:(it.t.k===yt.sel?100:0)+(it.on&&zn()?10:0)+(it.t.z===Xt?5:0)+(it.t.vr===2?.3:0)-nt.z})).sort((it,xt)=>xt.pr-it.pr);for(let it of $t){let{o:xt}=it,At=xt.t.k===yt.sel,Yt=(w||yt.nk||Xt&&xt.t.z!==Xt&&!zn())&&!At,ie=(Yt?xt.wm:xt.w)||60,Vt=At?32:Yt?16:21,A=!1,N=0,at=0,mt=!z&&!(w&&!At&&(!zn()||G>12))&&!(yt.am&&!At)&&!(yt.nk&&!At&&(w||Xt&&xt.t.z!==Xt))&&it.z<1&&it.x>ie/2&&it.x<K-ie/2&&it.y>40&&it.y<Q+10;if(xt.e.classList.toggle("nm",Yt),xt.e.classList.toggle("gt-cur",!w&&!yt.nk&&xt.t.z===Xt),mt&&!(zn()&&!xt.on&&!At)&&!((tp(xt.t)||w&&xt.t.th)&&!At))for([at,N]of Yt?qt:xt.t.z===Xt?ne:Dt){let dt=it.x+at;if(dt>ie/2&&dt<K-ie/2&&it.y-N-Vt>1&&Ft(dt-ie/2-1,it.y-N-Vt,dt+ie/2+1,it.y-N)){A=!0;break}}pe(xt.e,A),A&&(Lt(xt.e,it.x+at-ie/2,it.y-N-Vt,xt.a,it.x,it.y,ie,Vt),N>0&&(L+=`M${(it.x+at).toFixed(1)} ${(it.y-N-2).toFixed(1)}L${it.x.toFixed(1)} ${it.y.toFixed(1)}`))}K>=700&&Gt&&ot(),yt.nk||ct(),yt.am||kt();for(let it of ut)pe(it.e,it.on);n.setAttribute("d",L),C.hidden=!z||!R;for(let it of f){if(z?it.k!==z:it.k===3||w&&!it.k||P.some(Vt=>Vt.on&&Vt.q.n.includes(it.n))){pe(it.e,!1);continue}nt.copy(it.a).project(o);let xt=(nt.x+1)/2*K,At=(1-nt.y)/2*Q,Yt=it.w||(it.w=it.e.offsetWidth),ie=nt.z<1&&xt>Yt/2&&xt<K-Yt/2&&At>20&&At<Q-10&&Ft(xt-Yt/2,At-9,xt+Yt/2,At+9);pe(it.e,ie),ie&&Lt(it.e,xt-Yt/2,At-9,it.a,xt,At,Yt,18)}}function Ks(){let L=ht;l.fog.color.copy(Tt).lerp(Bt,L),c.color.copy(ee).lerp(I,L),c.intensity=4.1-L*3.2,h.color.copy(T).lerp(et,L),h.intensity=s?1.75-L*.75:.8+L*.05,l.environmentIntensity=.55-L*.3,l.environment=L>.5?d.e2:d.e1;let nt=!zn();d.night.forEach(([pt,Ft,kt,de])=>{pt[Ft]=kt+(de-kt)*L});for(let pt of Object.values(u)){let Ft=pt.cur>.02,kt=pt.t.k===yt.sel;pt.m.emissiveMap=Ft||nt?pt.fx.lit:pt.fx.dim,pt.m.emissiveIntensity=Ft?Math.max(L*.8,pt.cur*(.5+L*1.5)):L*(nt?.8:.4),pt.top.emissiveIntensity=pt.cur*.3,pt.m.color.copy(Ct).lerp(_t,pt.dim),kt&&!Ft&&pt.m.color.copy(Et),pt.top.color.copy(pt.m.color),pt.bm.color.copy(pt.bc).multiply(pt.m.color),pt.bm.emissiveIntensity=Ft?pt.cur*.3:0,pt.halo.visible=Ft&&!pt.t.th,pt.halo.material.opacity=pt.cur*.85}}let is=!s&&!ii,js=0,ws=!0,Ln=!1,Dn=0,ss=0,rs=0,mi=0,Gn=0,Qn=null,Ui=!1;new IntersectionObserver(L=>{let nt=L[L.length-1];ws=nt.isIntersecting,document.body.classList.toggle("xem-bd",nt.intersectionRatio>.5)},{threshold:[0,.02,.5,.55]}).observe(i);function gi(L){if(requestAnimationFrame(gi),!ws)return;let nt=Math.min(.05,(L-Z)/1e3||.016);if(Z=L,lt){let w=Math.min(1,(L-lt.t0)/700),G=1-Math.pow(1-w,3);if(o.position.lerpVectors(lt.a,lt.b,G),U.target.lerpVectors(lt.c,lt.d,G),W(lt.f[0]+(lt.f[1]-lt.f[0])*G),w>=1){let ut=lt.l;wt(ut),lt=null,ut===Se&&Wt()}J=!0}U.update();let pt=zn()?1:0,Ft=(w,G)=>ii||Math.abs(w-G)<.01?G:w+(G-w)*Math.min(1,nt*7),kt=Ft(ht,Zs()?1:0);kt!==ht&&(ht=kt,J=!0);let de=Ft(V,yt.nk?1:0);if(de!==V){V=de;let w=1-V*.93;v.forEach(G=>G.scale.y=w);for(let G of Object.values(u))G.a.y=G.hy*w+7-V*4;for(let G of Object.values(Pt))G.a.y=G.hy*w+7;(!s||V===0||V===1)&&(r.shadowMap.needsUpdate=!0),J=!0}for(let w of Object.values(u)){let G=Ft(w.cur,pt&&w.on?1:0),ut=Ft(w.dim,pt&&!w.on?1:0);(G!==w.cur||ut!==w.dim)&&(w.cur=G,w.dim=ut,J=!0)}if(!J&&Ln&&L-Dn>140&&(Ln=!1,e.classList.remove("mv"),pn()),!J){Gn=0,mi=0,is&&L-js>50&&!Hh()&&(js=L,d.water.offset.set(L*6e-6,L*4e-6),r.render(l,o));return}J=!1;let Fe=L-Dn<500;if(Dn=L,Ks(),H.visible=cc(R)&&Zs(),E.visible=b&&!R,r.render(l,o),Fe&&(mi++,Gn+=Math.min(120,L-rs),mi>=14)){let w=Gn/mi,G=ut=>{a=ut,r.setPixelRatio(ut),r.setSize(K,Q,!1),r.render(l,o)};mi=Gn=0,Qn&&w>Qn[0]*.88?(G(Qn[1]),Ui=!0):!Ui&&w>23&&a>1?(Qn=[w,a],G(Math.max(1,a-(w>40?.5:.25)))):Qn=null}rs=L,Fe&&!Ln&&(Ln=!0,e.classList.add("mv")),Ln&&L-ss<330?re():(ss=L,pn())}{let L=new Set;l.traverse(nt=>{let pt=nt.material;if(pt)for(let Ft of["map","emissiveMap"])pt[Ft]&&L.add(pt[Ft])}),Object.values(m).forEach(nt=>L.add(nt.lit));for(let nt of L)r.initTexture(nt),await te()}t.addEventListener("webglcontextrestored",()=>{r.shadowMap.needsUpdate=!0,J=!0});{let L=Object.values(u);L.forEach(nt=>nt.halo.visible=!nt.t.th),E.visible=!0;{let nt=new Set,pt=[];l.traverse(Ft=>{Ft.material&&!nt.has(Ft.material)&&(nt.add(Ft.material),pt.push(Ft))});for(let Ft of pt)r.compile(Ft,o,l),Re()&&await te()}await Promise.race([r.compileAsync(l,o),new Promise(nt=>setTimeout(nt,5e3))]);{let nt=o.clone(),pt=[];nt.layers.set(1);for(let Ft of[h,c])Ft.layers.enable(1);for(l.traverseVisible(Ft=>{Ft.geometry&&pt.push(Ft)}),await te(),r.setScissorTest(!0),r.setScissor(0,0,1,1);pt.length;){let Ft=pt.splice(0,5).map(kt=>[kt,kt.frustumCulled]);for(let[kt]of Ft)kt.layers.enable(1),kt.frustumCulled=!1;r.shadowMap.needsUpdate=!0,r.render(l,nt);for(let[kt,de]of Ft)kt.layers.disable(1),kt.frustumCulled=de;Re()&&await te()}r.setScissorTest(!1),r.shadowMap.needsUpdate=!0}L.forEach(nt=>nt.halo.visible=!1),E.visible=!1}return requestAnimationFrame(gi),typeof THU<"u"&&THU&&(window.__m={cam(L,nt,pt,Ft,kt,de){yt.dusk=de,Ue.sync();let Fe=g(L,nt);_e(Fe.clone().add(new j(Math.sin(kt)*Math.cos(Ft),Math.sin(Ft),Math.cos(kt)*Math.cos(Ft)).multiplyScalar(pt)),Fe)}}),{sync(){let L=Zs(),nt=he("#sun");i.classList.toggle("dusk",L),nt.setAttribute("aria-pressed",L),nt.setAttribute("aria-label",L?"T\u1EAFt \u0111\xE8n, v\u1EC1 c\u1EA3nh ban ng\xE0y":"L\xEAn \u0111\xE8n, xem c\u1EA3nh ban \u0111\xEAm"),nt.querySelector("span").textContent=L?"T\u1EAFt \u0111\xE8n":"L\xEAn \u0111\xE8n";for(let kt of Object.values(u))kt.on=up(kt.t),kt.e.innerHTML=`<b>${ze(kt.t.s||kt.t.n)}</b><s>${ze(kt.t.s||kt.t.k)}</s> <i>${uc(kt.t)}</i>`,kt.e.className="gtag"+(zn()&&kt.on?" lit":"")+(kt.t.k===yt.sel?" sel":""),kt.e.setAttribute("aria-label",`${kt.t.n}, ${uc(kt.t)}`);let pt=Object.values(u);pt.forEach(kt=>{kt.w=kt.e.offsetWidth}),pt.forEach(kt=>kt.e.classList.add("nm")),pt.forEach(kt=>{kt.wm=kt.e.offsetWidth}),pt.forEach(kt=>kt.e.classList.remove("nm"));for(let kt of Object.values(Pt)){let de=zn()?kt.L.filter($t=>$t.on):kt.L,Fe=de.map($t=>Js($t.t)).filter(Boolean),w=Fe.map($t=>$t[0]),G=Math.min(...w),ut=Math.max(...w),ot=Fe.length&&Fe.every($t=>$t[1]!=="o")?"\u2248":"";kt.n=de.length;let ct=kt.L[0].t,Gt=ct.th&&yt.type==="a"&&ct.p.a;kt.e.className="gz"+(zn()?" lit":"")+(Gt?" hai":""),kt.e.innerHTML=Gt?`<i><u style="background:${$s[kt.z][4]}"></u>${ze(be.ten(Be.z[kt.z].n,K<700))}</i><b>${fp(ct).map(($t,it,xt)=>`<span>${$t[0]} ${$t[1]}${it===xt.length-1?" t\u1EF7":""}</span>`).join("")}</b>`:`<u style="background:${$s[kt.z][4]}"></u><i>${ze(be.ten(Be.z[kt.z].n,K<700))}</i><b>${kt.L[0].t.th?Hr(Js(kt.L[0].t)):Fe.length&&Fe.every($t=>$t[1]==="k")?Hr(["","k",0,Math.min(...Fe.map($t=>$t[3])),Math.max(...Fe.map($t=>$t[4]))]):Fe.length?ot+(kn(G)===kn(ut)?kn(G):kn(G)+"\u2013"+kn(ut))+" t\u1EF7":"ch\u01B0a c\xF3 gi\xE1"}</b>${zn()&&!kt.L[0].t.th?`<small>${de.length} t\xF2a</small>`:""}`}for(let kt of Object.values(Pt))kt.w=kt.e.offsetWidth,kt.h=kt.e.offsetHeight;let Ft=u[yt.sel];b=!!Ft&&!Ft.t.th,Ft&&E.position.set(Ft.a.x,2,Ft.a.z);for(let kt of Object.values(u))kt.vien&&(kt.vien.visible=kt===Ft);J=!0},view(L){if((yt.am||yt.nk)&&Ue.mode("apt"),Xt=null,z=!1,L==="ecopark"){let kt=u[be.toaEco],de=g(...jn),Fe=de.sub(kt.a).setY(0).normalize(),w=new j(kt.a.x,kt.hy*.86,kt.a.z).addScaledVector(Fe,30),G=w.clone().addScaledVector(Fe,150);G.y-=13,Zs()||(yt.dusk=vt=!0,Ue.sync()),_e(w,G),z=2;return}Ht();let nt=be.goc[L];if(!nt){Ue.home();return}let[pt,Ft]=nt.map(kt=>g(...kt));K<700&&(pt=Ft.clone().add(pt.sub(Ft).multiplyScalar(1.25))),_e(pt,Ft),z=1,J=!0},canh(L,nt){let pt=Be.by[L],Ft=pt&&Wr(pt,nt),kt=Ft&&Ft[4];if(!kt)return;let[de,Fe,w,G,ut,ot]=kt,ct=cc(nt),Gt=hy[nt]||0,$t=ct||nt==="eco",[,it,xt]=$a(nt);(yt.am||yt.nk)&&Ue.mode("apt"),Xt=null,($t?!Zs():Zs()&&(vt||yt.dusk===null))&&(yt.dusk=$t,vt=!0,Ue.sync());let At=g(de,Fe,(6+(w-2)*3.25)/2.95),Yt=g(ut,ot,ct?38+Gt:2),ie=Yt.clone().sub(At).setY(0).normalize();At.addScaledVector(ie,1.5);let Vt=Math.atan2(-ie.x,-ie.z),A=_.filter(mt=>mt.userData.k===L).map(mt=>new ye(mt.geometry,mt.material)),N=new Rr;N.far=9;let at=mt=>(N.set(At,new j(-Math.sin(mt),0,-Math.cos(mt))),!N.intersectObjects(A).length);if(D=[-1,1].map(mt=>{let dt=.12;for(;dt<2.6&&at(Vt+mt*dt);)dt+=.12;return Vt+mt*(dt-.12)}),nt==="eco"){let[mt,dt]=be.gh,rt=150;do Yt.copy(At).addScaledVector(ie,rt);while((Math.abs(Yt.x)>mt||Math.abs(Yt.z)>dt)&&(rt-=15)>30);Yt.y=At.y-rt*.07}Y=-1,k=L,_e(At,Yt,K<Q*1.1?62:50,Se),R=nt,z=nt==="eco"?2:3,x.e.textContent=(xt||it)+sp(Ft[2]),x.w=0,x.a.copy(g(ut,ot,ct?51+Gt+Math.hypot(Yt.x-At.x,Yt.z-At.z)*.036:nt==="song"?17:8)),H.position.copy(g(ut,ot,Gt)),C.firstChild.textContent=`\u0110\u1EE9ng \u1EDF t\u1EA7ng ${w}, m\u1EB7t ${Xr[G]}, t\xF2a ${pt.s||pt.n}.${ct?" Ph\xE1o hoa v\u1EBD minh h\u1ECDa.":""} K\xE9o \u0111\u1EC3 nh\xECn quanh.`},fly(L){z=!1,Ht();let nt=u[L],pt=(R?ft(.62):o.position.clone().sub(U.target)).setLength(nt.t.r?Math.max(K<700?420:330,nt.t.r*(K<700?4.6:3.1)):K<700?420:380);nt.t.r&&pt.copy(ft(.75).setLength(pt.length()));let Ft=nt.a.clone();Ft.y=yt.nk?0:nt.a.y*.5,_e(Ft.clone().add(pt),Ft)},mode(L){yt.am=L==="am",yt.nk=L==="nk",[["#apt",L==="apt"],["#amb",yt.am],["#nkb",yt.nk]].forEach(([nt,pt])=>he(nt).setAttribute("aria-pressed",pt)),e.classList.toggle("noi",yt.nk),e.classList.toggle("amon",yt.am);for(let nt of Object.values(u).filter(pt=>!pt.t.th))for(let[pt,Ft]of[[nt.m,.34],[nt.top,.5],[nt.bm,.12]])pt.transparent=yt.am,pt.opacity=yt.am?Ft:1,pt.needsUpdate=!0;if(r.shadowMap.needsUpdate=!0,Ue.sync(),yt.am&&!Xt&&yt.amk==null&&o.position.distanceTo(U.target)>700){let nt=g(...be.tam.am[K<700?0:1]);_e(nt.clone().add(ft(1.05).setLength(K<700?1640:1180)),nt)}if(yt.nk){z=!1;let nt=o.position.distanceTo(U.target)>700,pt=nt?g(...be.tam.nk[K<700?0:1]):U.target.clone();pt.y=0;let Ft=ft(1.15);nt?Ft.setLength(K<700?900:700):R&&Ft.setLength(K<700?480:340),_e(pt.clone().add(Ft),pt)}},home(){Xt=null,z=!1,vt=!1;let[L,nt]=tt();_e(L,nt)},see(L){z=!1;let nt=P[L],pt=o.position.clone().sub(U.target);pt.y=Math.max(pt.y,pt.length()*.55),pt.setLength(K<700?470:430),_e(nt.a.clone().add(pt),nt.a.clone())}}}})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
